import {AfterViewInit, Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {PayComponentView} from './pay.component.view';
import {PayComponentPresenter} from './pay.component.presenter';
import {CommitPaymentResponse} from '../../../core/reserve/_response/commit-payment.response';
import {VisanetData} from './_models/visanet-data';
import {VisanetCallback} from './_models/visanet-callback';
import {LayoutUtilsService} from '../../../core/_base/utils';
import {environment} from '../../../../environments/environment';

declare function loadLibrariesVisanet(sessionKey, merchantId, reserveId, amount, callback: VisanetCallback);

declare function requestToken(data: VisanetData, callback: VisanetCallback);

@Component({
    selector: 'kt-pay',
    templateUrl: './pay.component.html',
    styleUrls: ['pay.component.scss'],
    providers: [PayComponentPresenter]
})
export class PayComponent
    // Handle events from mi pichanga backend
    implements PayComponentView,
        // Handle events from visanet event
        VisanetCallback,
        OnInit, AfterViewInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    // Vars retrieved from url
    sessionKey: string;
    reserveId: number;
    amount: number;

    // Vars obtained from user inputs
    name: string;
    lastName: string;
    email: string;

    // Var to handle processing mix with mi pichanga & visanet
    isProcessing: boolean = false;

    constructor(private presenter: PayComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private layoutUtilsService: LayoutUtilsService) {
        this.presenter.view = this;
        this.unsubscribe.push(
            this.activatedRoute.params.subscribe(params => {
                try {
                    const values = atob(params.values).split('&');
                    // Assign values from request
                    this.sessionKey = values[0];
                    this.reserveId = Number(values[1]);
                    this.amount = Number(values[2]);
                    // Check payment session
                    // this.presenter.checkPaymentSession(this.reserveId, this.sessionKey);
                } catch (exception) {
                    console.error(exception);
                    this.goToCancel();
                }
            })
        );
    }

    ngOnInit(): void {
        loadLibrariesVisanet(this.sessionKey, environment.merchantId, this.reserveId, this.amount, this);
    }

    ngAfterViewInit(): void {
    }

    ngOnDestroy() {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onTokenGenerated(data: any) {
        // Authorize payment thought mi pichanga backend
        this.presenter.commitPayment(
            data['transactionToken'],
            this.reserveId
        )
    }

    onTokenGenerationError(error: any) {
        this.isProcessing = false;
        let visanetError;
        try {
            visanetError = JSON.stringify(error);
            this.showMessage(visanetError['message']);
        } catch (exception) {
            this.showMessage(error);
        }
    }

    onSessionVerified() {
        console.info('Session validated successfully.')
    }

    onInvalidSession() {
        this.goToCancel();
    }

    onPaymentSuccess(response: CommitPaymentResponse) {
        this.isProcessing = false;
        // Show payment detail to user with inputs strict by visanet
        this.router.navigate(['/pay/action/success'], {queryParams: response});
    }

    onPaymentError(response: CommitPaymentResponse) {
        this.isProcessing = false;
        // Show cause detail to user with inputs strict by visanet
        this.router.navigate(['/pay/action/error'], {queryParams: response});
    }

    showError(message: string) {
        this.showErrorMessage(message);
    }

    pay() {
        this.isProcessing = true;
        if (this.name && this.lastName && this.email) {
            // Request transaction token to visanet
            requestToken({
                email: this.email,
                lastName: this.lastName,
                name: this.name,
                alias: `${this.name} ${this.lastName}`,
                currencyConversion: false,
                recurrence: false
            }, this);
        } else {
            this.isProcessing = false;
            this.showMessage('Debe completar todos los campos del formulario.');
        }
    }

    goToCancel() {
        this.router.navigateByUrl('pay/action/cancel');
    }

    private showMessage(message: string) {
        this.layoutUtilsService.showMessage('Pagar reserva', message);
    }

    private showErrorMessage(message: string) {
        this.unsubscribe.push(
            this.layoutUtilsService.showMessage(
                '¡Oops!',
                'Ha ocurrido un problema durante la transacción. Te pedimos que, por favor, vuelvas a intentar efectuar el pago.'
            ).afterClosed().subscribe(
                () => {
                    this.goToCancel();
                }
            )
        );
    }

}
