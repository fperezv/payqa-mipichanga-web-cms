import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {Subscription} from 'rxjs';
import {CouponModel} from '../_models/coupon.model';

export interface CouponUseCase {

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<CouponModel>>): Subscription

    paginateByCollaborator(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
                           collaboratorId: number, callback: RxCallback<PageResponse<CouponModel>>): Subscription

    register(coupon: CouponModel, callback: RxCallback<CouponModel>): Subscription

    delete(id: number, callback: RxCallback<any>): Subscription

}
