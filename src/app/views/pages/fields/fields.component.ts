import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {FieldsDataSource} from './fields.data-source';
import {FieldService} from '../../../core/data-access/_services/field.service';
import {ActivatedRoute, Router} from '@angular/router';
import {merge, Subscription} from 'rxjs';
import {tap} from 'rxjs/operators';
import {FieldsComponentPresenter} from './fields.component.presenter';
import {FieldsComponentView} from './fields.component.view';
import {LayoutUtilsService, PreferencesUtilsService} from '../../../core/_base/utils';
import {MessageType} from '../../../core/_base/utils/layout-utils.service';
import {FieldModel} from '../../../core/data-access/_models/field.model';
import {Store} from '@ngrx/store';

@Component({
    selector: 'kt-fields',
    templateUrl: './fields.component.html',
    providers: [FieldsComponentPresenter]
})
export class FieldsComponent implements FieldsComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
    @ViewChild(MatSort, {static: true}) sort: MatSort;

    actionLoading: boolean = false;
    filter: string = '';
    pageSize: number;

    dataSource: FieldsDataSource;
    displayedColumns = ['name', 'location', 'district', 'updateDate', 'actions'];

    constructor(private fieldService: FieldService,
                private presenter: FieldsComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private store: Store,
                private layoutUtilsService: LayoutUtilsService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.presenter.view = this;
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.dataSource = new FieldsDataSource(this.store, this.fieldService, this.preferencesUtilsService);
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            merge(this.sort.sortChange, this.paginator.page).pipe(
                tap(() => this.loadFields())
            ).subscribe()
        );
        this.unsubscribe.push(
            this.sort.sortChange.subscribe(() => {
                this.paginator.pageIndex = 0;
            })
        );
        this.loadFields();
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    startLoading() {
        this.actionLoading = true;
    }

    endLoading() {
        this.actionLoading = false;
    }

    showError(message: string) {
    }

    onFieldCopied(field: FieldModel) {
        this.layoutUtilsService.showActionNotification(
            'La cancha fue copiada correctamente.',
            MessageType.Create
        );
        this.loadFields();
    }

    onFieldDeleted(id: number) {
        this.layoutUtilsService.showActionNotification('La cancha fue eliminada correctamente', MessageType.Delete);
        this.loadFields();
    }

    onImageUpdated() {
        this.layoutUtilsService.showActionNotification('La imagen fue actualizada correctamente', MessageType.Update)
    }

    newField() {
        this.router.navigate(['/field/add'], {relativeTo: this.activatedRoute});
    }

    editField(id: number) {
        this.router.navigate(['/field/edit', id], {relativeTo: this.activatedRoute});
    }

    copyField(field: FieldModel) {
        this.layoutUtilsService.showConfirmMessage(
            'Copiar Cancha',
            `¿Seguro que desea realizar una copia de la cancha ${field.name}?`,
            `Copiando la cancha ${field.name}`,
            'Confirmar'
        ).afterClosed().subscribe(result => {
            if (result) {
                const newField = Object.assign({}, field);
                newField.name = `Copia de ${field.name}`;
                this.presenter.copyField(newField);
            }
        });
    }

    deleteField(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Eliminar Cancha',
            '¿Seguro que desea eliminar la cancha?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.deleteField(id);
            }
        })
    }

    private loadFields() {
        this.dataSource.loadItems(
            this.paginator.pageIndex,
            this.paginator.pageSize || this.pageSize,
            this.filter,
            this.sort.direction ? this.sort.active : null,
            this.sort.direction
        );
    }

    applyFilter() {
        this.loadFields();
    }

}
