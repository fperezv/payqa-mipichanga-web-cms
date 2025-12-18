import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {merge, Subscription} from 'rxjs';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {tap} from 'rxjs/operators';
import {CouponsComponentPresenter} from './coupons.component.presenter';
import {CouponsComponentView} from './coupons.component.view';
import {LayoutUtilsService, PreferencesUtilsService} from '../../../core/_base/utils';
import {CouponService} from '../../../core/reserve/_services/coupon.service';
import {Store} from '@ngrx/store';
import {CouponsDataSource} from './coupons.data-source';
import {ActivatedRoute, Router} from '@angular/router';
import {MessageType} from '../../../core/_base/utils/layout-utils.service';
import {CouponModel} from '../../../core/reserve/_models/coupon.model';

@Component({
    selector: 'kt-coupons',
    templateUrl: './coupons.component.html',
    providers: [CouponsComponentPresenter]
})
export class CouponsComponent implements CouponsComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
    @ViewChild(MatSort, {static: true}) sort: MatSort;

    actionLoading: boolean = false;
    filter: string = '';
    eraser: boolean = false;
    errorMessage: string = '';

    pageSize: number;
    dataSource: CouponsDataSource;
    displayedColumns = ['code', 'quantity', 'for', 'startDate', 'endDate', 'status', 'actions'];

    constructor(private couponService: CouponService,
                private router: Router,
                private activatedRoute: ActivatedRoute,
                private store: Store,
                private presenter: CouponsComponentPresenter,
                private layoutUtilsService: LayoutUtilsService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.presenter.view = this;
        this.pageSize = this.preferencesUtilsService.getViewPageSize();
        this.dataSource = new CouponsDataSource(this.store, this.couponService, this.preferencesUtilsService);
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            merge(this.sort.sortChange, this.paginator.page).pipe(
                tap(() => this.loadCoupons())
            ).subscribe()
        );
        this.unsubscribe.push(
            this.sort.sortChange.subscribe(() => {
                this.paginator.pageIndex = 0;
            })
        );
        this.loadCoupons();
    }

    startLoading() {
        this.actionLoading = true;
    }

    endLoading() {
        this.actionLoading = false;
    }

    showError(message: string) {
        this.errorMessage = message;
    }

    onCouponDeleted(id: number) {
        this.layoutUtilsService.showActionNotification('El cupón fue eliminado correctamente', MessageType.Delete);
        this.loadCoupons();
    }

    newCoupon() {
        this.router.navigate(['/coupon/add'], {relativeTo: this.activatedRoute});
    }

    deleteCoupon(id: number) {
        this.layoutUtilsService.showConfirmMessage(
            'Eliminar Cupón',
            '¿Seguro que desea eliminar el cupón?'
        ).afterClosed().subscribe(result => {
            if (result) {
                this.presenter.deleteCoupon(id);
            }
        })
    }

    private loadCoupons() {
        this.dataSource.loadItems(
            this.paginator.pageIndex,
            this.paginator.pageSize || this.pageSize,
            this.filter,
            this.sort.direction ? this.sort.active : null,
            this.sort.direction
        );
    }

    applyFilter() {
        this.loadCoupons();
    }

    isAbleToDelete(coupon: CouponModel) {
        return coupon.status !== 0;
    }

    resolveStatus(status: number) {
        return status === 0 ? 'Vencido' : 'Activo';
    }

}
