import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {RoleUseCase} from '../_usecases/role.use-case';
import {RxCallback} from '../../rx/rx.callback';
import {DataResponse} from '../../_base/_response/data.response';
import {RoleModel} from '../_models/role.model';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class RoleService implements RoleUseCase {

  private tag = RoleService.name;

  constructor(private http: HttpClient) {
  }

  listAll(callback: RxCallback<DataResponse<RoleModel>>): Subscription {
    return this.http.get(
      api.role.listAll.url,
        {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

}
