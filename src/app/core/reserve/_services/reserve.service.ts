import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ReserveUseCase} from '../_usecases/reserve.use-case';
import {api} from '../api';
import {RxObserver} from '../../rx/rx.observer';
import {Subscription} from 'rxjs';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {ReserveModel} from '../_models/reserve.model';
import {CommitPaymentResponse} from '../_response/commit-payment.response';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class ReserveService implements ReserveUseCase {

    private tag = ReserveService.name;

    constructor(private http: HttpClient) {
    }

    findById(reserveId: number, callback: RxCallback<ReserveModel>): Subscription {
        return this.http.get(
            api.reserve.findById.url(reserveId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<ReserveModel>>): Subscription {
        return this.http.post(
            api.reserve.paginate.url,
            api.reserve.paginate.body(page, pageSize, filter, sortColumn, sortDirection),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    paginateByCollaborator(page: number, pageSize: number, filter: string,
                           sortColumn: string, sortDirection: string, collaboratorId: number,
                           callback: RxCallback<PageResponse<ReserveModel>>): Subscription {
        return this.http.post(
            api.reserve.paginate.url,
            api.reserve.paginate.body(page, pageSize, filter, sortColumn, sortDirection, collaboratorId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    checkPaymentSession(reserveId: number, sessionKey: string, callback: RxCallback<any>): Subscription {
        return this.http.patch(
            api.reserve['check-payment-session'].url(reserveId, sessionKey),
            null,
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    commitPayment(token: string, reserveId: number, callback: RxCallback<CommitPaymentResponse>): Subscription {
        return this.http.post(
            api.reserve['commit-payment'].url,
            api.reserve['commit-payment'].body(reserveId, token),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    register(reserve: ReserveModel, callback: RxCallback<ReserveModel>): Subscription {
        return this.http.post(
            api.reserve.register.url,
            api.reserve.register.body(reserve),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    cancel(reserveId: number, userId: number, callback: RxCallback<ReserveModel>): Subscription {
        return this.http.post(
            api.reserve.cancel.url,
            api.reserve.cancel.body(reserveId, userId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    delete(reserveId: number, callback: RxCallback<any>): Subscription {
        return this.http.delete(
            api.reserve.delete.url(reserveId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
