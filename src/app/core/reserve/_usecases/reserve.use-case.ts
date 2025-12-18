import {Subscription} from 'rxjs';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {ReserveModel} from '../_models/reserve.model';
import {CommitPaymentResponse} from '../_response/commit-payment.response';

export interface ReserveUseCase {

    findById(reserveId: number, callback: RxCallback<ReserveModel>): Subscription;

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<ReserveModel>>): Subscription

    paginateByCollaborator(page: number, pageSize: number, filter: string,
                           sortColumn: string, sortDirection: string, collaboratorId: number,
                           callback: RxCallback<PageResponse<ReserveModel>>): Subscription

    checkPaymentSession(reserveId: number, sessionKey: string, callback: RxCallback<void>): Subscription

    commitPayment(token: string, reserveId: number, callback: RxCallback<CommitPaymentResponse>): Subscription

    register(reserve: ReserveModel, callback: RxCallback<ReserveModel>): Subscription

    cancel(reserveId: number, userId: number, callback: RxCallback<ReserveModel>): Subscription

}
