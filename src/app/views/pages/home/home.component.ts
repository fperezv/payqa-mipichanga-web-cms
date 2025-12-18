import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Subscription} from 'rxjs';
import {MatPaginator} from '@angular/material/paginator';
import {LocationsDataSource} from '../locations/locations.data-source';
import {FieldsDataSource} from '../fields/fields.data-source';
import {ReservesDataSource} from '../reserves/reserves.data-source';
import {UsersDataSource} from '../users/users.data-source';
import {LocationService} from '../../../core/data-access/_services/location.service';
import {FieldService} from '../../../core/data-access/_services/field.service';
import {ReserveService} from '../../../core/reserve/_services/reserve.service';
import {UserService} from '../../../core/security/_services/user.service';
import {tap} from 'rxjs/operators';
import {ReserveStatus} from '../../../core/reserve/_models/reserve.model';
import {PreferencesUtilsService} from '../../../core/_base/utils';
import {Store} from '@ngrx/store';

@Component({
    selector: 'kt-dashboard',
    templateUrl: './home.component.html',
    styleUrls: ['home.component.scss'],
})
export class HomeComponent implements OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild('locationPaginator', {static: true}) locationPaginator: MatPaginator;
    @ViewChild('fieldPaginator', {static: true}) fieldPaginator: MatPaginator;
    @ViewChild('reservePaginator', {static: true}) reservePaginator: MatPaginator;
    @ViewChild('userPaginator', {static: true}) userPaginator: MatPaginator;

    pageSize: number;

    locationDatasource: LocationsDataSource;
    fieldDatasource: FieldsDataSource;
    reserveDatasource: ReservesDataSource;
    userDatasource: UsersDataSource

    locationDisplayedColumns = ['name', 'district', 'address', 'updateDate'];
    fieldDisplayedColumns = ['name', 'location', 'district', 'updateDate'];
    reserveDisplayedColumns = ['field', 'date', 'hour', 'cost', 'user', 'status', 'createDate'];
    userDisplayedColumns = ['name', 'email', 'profile'];

    constructor(private locationService: LocationService,
                private fieldService: FieldService,
                private reserveService: ReserveService,
                private userService: UserService,
                private router: Router,
                private store: Store,
                private activatedRoute: ActivatedRoute,
                private preferencesUtilsService: PreferencesUtilsService
    ) {
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.locationDatasource = new LocationsDataSource(this.store, this.locationService, this.preferencesUtilsService);
        this.fieldDatasource = new FieldsDataSource(this.store, this.fieldService, this.preferencesUtilsService);
        this.reserveDatasource = new ReservesDataSource(this.store, this.reserveService, this.preferencesUtilsService);
        this.userDatasource = new UsersDataSource(this.userService, this.preferencesUtilsService);
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            this.locationPaginator.page.pipe(
                tap(() => this.loadLocations())
            ).subscribe()
        );
        this.loadLocations()

        this.unsubscribe.push(
            this.fieldPaginator.page.pipe(
                tap(() => this.loadFields())
            ).subscribe()
        );
        this.loadFields()

        this.unsubscribe.push(
            this.reservePaginator.page.pipe(
                tap(() => this.loadReserves())
            ).subscribe()
        );
        this.loadReserves()

        this.unsubscribe.push(
            this.userPaginator.page.pipe(
                tap(() => this.loadUsers())
            ).subscribe()
        );
        this.loadUsers()
    }

    ngOnDestroy() {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    newLocation() {
        this.router.navigate(['/location/add'], {relativeTo: this.activatedRoute});
    }

    newField() {
        this.router.navigate(['/field/add'], {relativeTo: this.activatedRoute});
    }

    newNotification() {
        this.router.navigate(['/notification/add'], {relativeTo: this.activatedRoute});
    }

    getStatus(status: number) {
        switch (status) {
            case ReserveStatus.PENDING.id:
                return ReserveStatus.PENDING.name;
            case ReserveStatus.PAYED.id:
                return ReserveStatus.PAYED.name;
            case ReserveStatus.COMPLETED.id:
                return ReserveStatus.COMPLETED.name;
            case ReserveStatus.CANCELED.id:
                return ReserveStatus.CANCELED.name;
        }
    }

    private loadLocations() {
        this.locationDatasource.loadItems(
            this.locationPaginator.pageIndex,
            this.locationPaginator.pageSize || this.pageSize,
            ''
        );
    }

    private loadFields() {
        this.fieldDatasource.loadItems(
            this.fieldPaginator.pageIndex,
            this.fieldPaginator.pageSize || this.pageSize,
            ''
        );
    }

    private loadReserves() {
        this.reserveDatasource.loadItems(
            this.reservePaginator.pageIndex,
            this.reservePaginator.pageSize || this.pageSize,
            ''
        );
    }

    private loadUsers() {
        this.userDatasource.loadItems(
            this.userPaginator.pageIndex,
            this.userPaginator.pageSize || this.pageSize,
            ''
        );
    }

}
