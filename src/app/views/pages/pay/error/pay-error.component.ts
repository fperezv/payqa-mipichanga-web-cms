import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {CommitPaymentResponse} from '../../../../core/reserve/_response/commit-payment.response';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
    selector: 'kt-pay-error',
    templateUrl: './pay-error.component.html'
})
export class PayErrorComponent implements OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    today: Date = new Date();
    paymentResponse: CommitPaymentResponse;

    constructor(private router: Router,
                private activatedRoute: ActivatedRoute) {
        this.unsubscribe.push(
            activatedRoute.queryParams.subscribe(params => {
                this.paymentResponse = params as CommitPaymentResponse;
            })
        );
    }

    ngOnInit() {
        /*
        this.paymentResponse = {
            amount: '240.00',
            currency: 'PEN',
            creditCard: '4444 XXXX XXXX 3333',
            productDescription: 'Reserva de cancha 1 en el complejo El Golazo, el día 25 de diciembre del 2020 a las 23:00hrs',
            customer: 'Juan Pipa Perez',
            purchaseNumber: '0000000045'
        } as CommitPaymentResponse;
        */
    }

    ngOnDestroy() {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    goToCancel() {
        this.router.navigateByUrl('/pay/action/cancel');
    }

}
