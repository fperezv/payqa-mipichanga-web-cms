import {HttpErrorResponse} from '@angular/common/http';
import {RxResponse} from './rx.response';
import {RxStatus} from './rx.status';
import {RxCallback} from './rx.callback';
import {Observer} from 'rxjs';

export class RxObserver<M> implements Observer<RxResponse<M>> {

  constructor(private callback: RxCallback<M>, private gsTag: string) {
  }

  complete() {
    console.log(`From ${this.gsTag} complete`);
  }

  error(exception: any) {
    if (exception instanceof HttpErrorResponse) {
      exception = exception as HttpErrorResponse;
      this.callback.onError(exception.statusText);
    }
  }

  next(response: RxResponse<M>) {
    if (response) {
      switch (response.status) {
        case RxStatus.SUCCESS:
          this.callback.onSuccess(response.data as M);
          break;
        case RxStatus.ERROR:
          this.callback.onError(response.message);
          break;
        default:
          this.callback.onError("");
          break;
      }
    }
  }

}
