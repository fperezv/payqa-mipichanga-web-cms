import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {LocationsComponentView} from './locations.component.view';
import {LocationsDataSource} from './locations.data-source';
import {LocationService} from '../../../core/data-access/_services/location.service';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {ActivatedRoute, Router} from '@angular/router';
import {tap} from 'rxjs/operators';
import {merge, Subscription} from 'rxjs';
import {LayoutUtilsService, PreferencesUtilsService} from '../../../core/_base/utils';
import {LocationsComponentPresenter} from './locations.component.presenter';
import {MessageType} from '../../../core/_base/utils/layout-utils.service';
import {LocationModel} from '../../../core/data-access/_models/location.model';
import {Store} from '@ngrx/store';

@Component({
    selector: 'kt-locations',
    templateUrl: './locations.component.html',
    providers: [LocationsComponentPresenter]
})
export class LocationsComponent implements LocationsComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
    @ViewChild(MatSort, {static: true}) sort: MatSort;

    actionLoading: boolean = false;
    filter: string = '';
    pageSize: number;

    dataSource: LocationsDataSource;
    displayedColumns = ['name', 'district', 'address', 'updateDate', 'fields', 'actions'];

    constructor(private locationService: LocationService,
                private presenter: LocationsComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private store: Store,
                private layoutUtilsService: LayoutUtilsService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.presenter.view = this;
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.dataSource = new LocationsDataSource(this.store, this.locationService, this.preferencesUtilsService);
    }

    ngOnInit() {
        this.unsubscribe.push(
            merge(this.sort.sortChange, this.paginator.page).pipe(
                tap(() => this.loadLocations())
            ).subscribe()
        );
        this.unsubscribe.push(
            this.sort.sortChange.subscribe(() => {
                this.paginator.pageIndex = 0;
            })
        );
        this.loadLocations();
    }

    ngOnDestroy() {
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

    onLocationCopied(location: LocationModel) {
        this.layoutUtilsService.showActionNotification(
            `El complejo fue copiado con el nombre: ${location.name}`,
            MessageType.Create
        );
        this.loadLocations();
    }

    onLocationDeleted(id: number) {
        this.layoutUtilsService.showActionNotification('El complejo fue eliminado correctamente', MessageType.Delete);
        this.loadLocations();
    }

    private loadLocations() {
        this.dataSource.loadItems(
            this.paginator.pageIndex,
            this.paginator.pageSize || this.pageSize,
            this.filter,
            this.sort.direction ? this.sort.active : null,
            this.sort.direction
        );
    }

    newLocation() {
        this.router.navigate(['/location/add'], {relativeTo: this.activatedRoute});
    }

    editLocation(id: number) {
        this.router.navigate(['/location/edit', id], {relativeTo: this.activatedRoute});
    }

    copyLocation(location: LocationModel) {
        this.layoutUtilsService.showConfirmMessage(
            'Copiar Complejo',
            `¿Seguro que desea realizar una copia del complejo ${location.name}?`,
            `Copiando el complejo ${location.name}`,
            'Confirmar'
        ).afterClosed().subscribe(result => {
            if (result) {
                const newLocation = Object.assign({}, location);
                newLocation.name = `Copia de ${location.name}`;
                this.presenter.copyLocation(newLocation);
            }
        })
    }

    deleteLocation(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Eliminar Complejo',
            '¿Seguro que desea eliminar el complejo?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.deleteLocation(id);
            }
        })
    }

    applyFilter() {
        this.loadLocations();
    }

}
