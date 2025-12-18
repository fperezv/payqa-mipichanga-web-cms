import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Subscription} from 'rxjs';
import {CommitPaymentResponse} from '../../../../core/reserve/_response/commit-payment.response';

@Component({
    selector: 'kt-pay-success',
    templateUrl: './pay-success.component.html'
})
export class PaySuccessComponent implements OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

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

    goToComplete() {
        this.router.navigateByUrl('/pay/action/complete');
    }

}
