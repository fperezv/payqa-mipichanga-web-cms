import {CouponUseCase} from '../_usecases/coupon.use-case';
import {Injectable} from '@angular/core';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {CouponModel} from '../_models/coupon.model';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';
import {HttpClient} from '@angular/common/http';

@Injectable()
export class CouponService implements CouponUseCase {

    private tag = CouponService.name;

    constructor(private http: HttpClient) {
    }

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<CouponModel>>): Subscription {
        return this.http.post(
            api.coupon.paginate.url,
            api.coupon.paginate.body(page, pageSize, filter, sortColumn, sortDirection),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    paginateByCollaborator(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
                           collaboratorId: number, callback: RxCallback<PageResponse<CouponModel>>): Subscription {
        return this.http.post(
            api.coupon.paginate.url,
            api.coupon.paginate.body(page, pageSize, filter, sortColumn, sortDirection, collaboratorId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    register(coupon: CouponModel, callback: RxCallback<CouponModel>): Subscription {
        return this.http.post(
            api.coupon.register.url,
            api.coupon.register.body(coupon),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    delete(id: number, callback: RxCallback<any>): Subscription {
        return this.http.delete(
            api.coupon.delete.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
