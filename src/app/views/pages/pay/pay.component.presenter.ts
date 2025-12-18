import {Injectable} from '@angular/core';
import {PayComponentView} from './pay.component.view';
import {ReserveService} from '../../../core/reserve/_services/reserve.service';

@Injectable()
export class PayComponentPresenter {

    view: PayComponentView;

    constructor(private reserveService: ReserveService) {
    }

    checkPaymentSession(reserveId: number, sessionKey: string) {
        this.reserveService.checkPaymentSession(reserveId, sessionKey, {
            onAccepted: () => {
                this.view.onSessionVerified();
            },
            onError(message: string) {
                console.error(message);
                this.view.onInvalidSession();
            }
        })
    }

    commitPayment(token: string, reserveId: number) {
        this.reserveService.commitPayment(token, reserveId, {
            onSuccess: response => {
                if (response.wasSuccessFully) {
                    this.view.onPaymentSuccess(response);
                } else {
                    this.view.onPaymentError(response);
                }
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

}
