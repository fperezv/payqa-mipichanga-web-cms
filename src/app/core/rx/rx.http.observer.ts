import {Observer} from 'rxjs';
import {HttpErrorResponse, HttpResponse} from '@angular/common/http';
import {RxCallback} from './rx.callback';

const UNEXPECTED_ERROR = 'Ha ocurrido un error inesperado.';

export class RxHttpObserver<M> implements Observer<HttpResponse<M>> {

    constructor(private callback: RxCallback<M>, private tag: string) {
    }

    complete() {
        console.log(`From ${this.tag} complete`);
    }

    error(exception: any) {
        if (exception instanceof HttpErrorResponse) {
            switch (exception.status) {
                case 402:
                    this.callback.onRequestPayment();
                    break;
                case 400:
                case 406:
                case 428:
                    const errorBody = exception.error;
                    if (errorBody['message'] !== undefined) {
                        this.callback.onError(errorBody.message);
                    } else {
                        this.callback.onError(UNEXPECTED_ERROR);
                    }
                    break;
                case 500:
                    this.callback.onError(UNEXPECTED_ERROR);
                    break;
                default:
                    exception = exception as HttpErrorResponse;
                    this.callback.onError(exception.statusText);
                    break;
            }
        }
    }

    next(response: HttpResponse<M>) {
        switch (response.status) {
            case 200:
                this.callback.onSuccess(response.body as M);
                break;
            case 202:
                this.callback.onAccepted();
                break;
            case 204:
                this.callback.onNotFound();
                break;
            default:
                console.log(response);
                this.callback.onError(UNEXPECTED_ERROR);
                break;

        }
    }

}
