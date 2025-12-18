import {RxView} from "../../../core/rx/rx.view";
import {CommitPaymentResponse} from "../../../core/reserve/_response/commit-payment.response";

export interface PayComponentView extends RxView {

    onSessionVerified();

    onInvalidSession();

    onPaymentSuccess(response: CommitPaymentResponse);

    onPaymentError(response: CommitPaymentResponse);

}
