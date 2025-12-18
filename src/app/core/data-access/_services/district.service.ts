import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {DistrictUseCase} from '../_usecases/district.use-case';
import {RxCallback} from '../../rx/rx.callback';
import {DataResponse} from '../../_base/_response/data.response';
import {DistrictModel} from '../_models/district.model';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class DistrictService implements DistrictUseCase {

    private tag = DistrictService.name;

    constructor(private http: HttpClient) {
    }

    listAll(callback: RxCallback<DataResponse<DistrictModel>>): Subscription {
        return this.http.get(
            api.district.listAll.url,
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
