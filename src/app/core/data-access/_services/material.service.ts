import {MaterialUseCase} from '../_usecases/material.use-case';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {MaterialModel} from '../_models/material.model';
import {DataResponse} from '../../_base/_response/data.response';
import {RxCallback} from '../../rx/rx.callback';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class MaterialService implements MaterialUseCase {

    private tag = MaterialService.name;

    constructor(private http: HttpClient) {
    }

    listAll(callback: RxCallback<DataResponse<MaterialModel>>): Subscription {
        return this.http.get(
            api.material.listAll.url,
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
