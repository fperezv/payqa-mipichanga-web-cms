import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {DivisionUseCase} from '../_usecases/division.use-case';
import {RxCallback} from '../../rx/rx.callback';
import {DataResponse} from '../../_base/_response/data.response';
import {DivisionModel} from '../_models/division.model';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class DivisionService implements DivisionUseCase {

  private tag = DivisionService.name;

  constructor(private http: HttpClient) {
  }

  listAll(callback: RxCallback<DataResponse<DivisionModel>>): Subscription {
    return this.http.get(
      api.division.listAll.url,
        {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

}
