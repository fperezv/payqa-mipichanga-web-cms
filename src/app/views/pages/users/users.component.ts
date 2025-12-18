import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {merge, Subscription} from 'rxjs';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {ActivatedRoute, Router} from '@angular/router';
import {tap} from 'rxjs/operators';
import {UsersDataSource} from './users.data-source';
import {UserService} from '../../../core/security/_services/user.service';
import {UsersComponentPresenter} from './users.component.presenter';
import {UsersComponentView} from './users.component.view';
import {MatDialog} from '@angular/material/dialog';
import {UserChangePasswordComponent} from './change-password/user-change-password.component';
import {UserModel} from '../../../core/security/_models/user.model';
import {LayoutUtilsService, PreferencesUtilsService} from '../../../core/_base/utils';
import {MessageType} from '../../../core/_base/utils/layout-utils.service';

@Component({
    selector: 'kt-users',
    templateUrl: './users.component.html',
    providers: [UsersComponentPresenter]
})
export class UsersComponent implements UsersComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
    @ViewChild(MatSort, {static: true}) sort: MatSort;

    pageSize: number;
    filter: string = '';

    dataSource: UsersDataSource;
    displayedColumns = ['name', 'email', 'role', 'actions'];

    constructor(private userService: UserService,
                private presenter: UsersComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private dialog: MatDialog,
                private layoutUtilsService: LayoutUtilsService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.presenter.view = this;
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.dataSource = new UsersDataSource(userService, preferencesUtilsService);
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            this.sort.sortChange.subscribe(
                () => this.paginator.pageIndex = 0
            )
        );
        this.unsubscribe.push(
            merge(this.sort.sortChange, this.paginator.page).pipe(
                tap(() => this.loadUsers())
            ).subscribe()
        );
        this.loadUsers()
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onUserDeleted() {
        this.layoutUtilsService.showActionNotification('El usuario fue eliminado correctamente', MessageType.Delete);
        this.loadUsers();
    }

    showError(message: string) {
    }

    private loadUsers() {
        this.dataSource.loadItems(
            this.paginator.pageIndex,
            this.paginator.pageSize || this.pageSize,
            this.filter,
            this.sort.direction ? this.sort.active : null,
            this.sort.direction
        );
    }

    newUser() {
        this.router.navigate(['/user/add'], {relativeTo: this.activatedRoute});
    }

    editUser(id: number) {
        this.router.navigate(['/user/edit', id], {relativeTo: this.activatedRoute});
    }

    changePassword(user: UserModel) {
        const dialog = this.dialog.open(UserChangePasswordComponent, {
            width: '300px',
            data: user
        });
        dialog.afterClosed().subscribe(result => {
            if (result) {
                this.layoutUtilsService.showActionNotification('La contraseña fue cambiada correctamente', MessageType.Update)
            }
        })
    }

    deleteUser(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Eliminar Usuario',
            '¿Seguro que desea eliminar el usuario?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.deleteUser(id);
            }
        })
    }

    applyFilter() {
        this.loadUsers();
    }

}
