import {Injectable} from '@angular/core';
import {ReserveService} from '../../../core/reserve/_services/reserve.service';
import {ReservesComponentView} from './reserves.component.view';
import {environment} from '../../../../environments/environment';
import {UserModel} from '../../../core/security/_models/user.model';

@Injectable()
export class ReservesComponentPresenter {

    view: ReservesComponentView;

    constructor(private reserveService: ReserveService) {
    }

    cancelReserve(reserveId: number) {
        const user = JSON.parse(localStorage.getItem(environment.authTokenKey)) as UserModel;
        this.reserveService.cancel(reserveId, user.id, {
            onSuccess: response => {
                this.view.onReserveCanceled(response);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

    deleteReserve(reserveId: number) {
        this.reserveService.delete(reserveId, {
            onNotFound: () => {
                this.view.onReserveDeleted(reserveId);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        });
    }

}
