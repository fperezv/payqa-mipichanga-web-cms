import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {ReservesDataSource} from './reserves.data-source';
import {ActivatedRoute, Router} from '@angular/router';
import {merge, Subscription} from 'rxjs';
import {tap} from 'rxjs/operators';
import {ReserveService} from '../../../core/reserve/_services/reserve.service';
import {ReserveModel, ReserveStatus} from '../../../core/reserve/_models/reserve.model';
import {LayoutUtilsService, PreferencesUtilsService} from '../../../core/_base/utils';
import {ReservesComponentPresenter} from './reserves.component.presenter';
import {ReservesComponentView} from './reserves.component.view';
import {MessageType} from '../../../core/_base/utils/layout-utils.service';
import {Store} from '@ngrx/store';

@Component({
    selector: 'kt-reserves',
    templateUrl: './reserves.component.html',
    providers: [ReservesComponentPresenter]
})
export class ReservesComponent implements ReservesComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
    @ViewChild(MatSort, {static: true}) sort: MatSort;

    pageSize: number;

    dataSource: ReservesDataSource;
    displayedColumns = ['location', 'field', 'date', 'hour', 'price', 'customer', 'status', 'createDate', 'actions'];

    constructor(private reserveService: ReserveService,
                private presenter: ReservesComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private store: Store,
                private layoutUtilsService: LayoutUtilsService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.presenter.view = this;
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.dataSource = new ReservesDataSource(this.store, this.reserveService, this.preferencesUtilsService);
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            this.sort.sortChange.subscribe(
                () => this.paginator.pageIndex = 0
            )
        );
        this.unsubscribe.push(
            merge(this.sort.sortChange, this.paginator.page).pipe(
                tap(() => this.loadReserves())
            ).subscribe()
        );
        this.loadReserves()
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onReserveCanceled(reserve: ReserveModel) {
        this.loadReserves();
    }

    onReserveDeleted(reserveId: number) {
        this.loadReserves();
    }

    showError(message: string) {
        this.layoutUtilsService.showActionNotification(message, MessageType.Delete);
    }

    private loadReserves() {
        this.dataSource.loadItems(
            this.paginator.pageIndex,
            this.paginator.pageSize || this.pageSize,
            '',
            this.sort.direction ? this.sort.active : null,
            this.sort.direction
        );
    }

    getItemCssClassByStatus(status: number) {
        switch (status) {
            case ReserveStatus.PENDING.id:
                return 'metal';
            case ReserveStatus.PAYED.id:
                return 'info';
            case ReserveStatus.COMPLETED.id:
                return 'success';
            case ReserveStatus.CANCELED.id:
                return 'danger';
            case ReserveStatus.CANCELED_WITHOUT_REFUND.id:
                return 'warning';
        }
        return '';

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
            case ReserveStatus.CANCELED_WITHOUT_REFUND.id:
                return ReserveStatus.CANCELED_WITHOUT_REFUND.name;
        }
    }

    isAvailableToCancel(status: number) {
        return status !== ReserveStatus.COMPLETED.id && status !== ReserveStatus.CANCELED.id &&
            status !== ReserveStatus.CANCELED_WITHOUT_REFUND.id;
    }

    newReserve() {
        this.router.navigate(['/reserve/add'], {relativeTo: this.activatedRoute});
    }

    cancelReserve(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Cancelar Reserva',
            '¿Seguro que desea cancelar la reserva?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.cancelReserve(id);
            }
        });
    }

    deleteReserve(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Eliminar Reserva',
            '¿Seguro que desea eliminar la reserva?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.deleteReserve(id);
            }
        });
    }

    calendar() {
        this.router.navigate(['/calendar']);
    }

}
