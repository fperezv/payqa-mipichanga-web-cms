import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {LocationUseCase} from '../_usecases/location.use-case';
import {LocationModel} from '../_models/location.model';
import {RxCallback} from '../../rx/rx.callback';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {PageResponse} from '../../_base/_response/page.response';
import {RxHttpObserver} from '../../rx/rx.http.observer';
import {DataResponse} from '../../_base/_response/data.response';

@Injectable()
export class LocationService implements LocationUseCase {

    private tag = LocationService.name;

    constructor(private http: HttpClient) {
    }

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<LocationModel>>): Subscription {
        return this.http.post(
            api.location.paginate.url,
            api.location.paginate.body(page, pageSize, filter, sortColumn, sortDirection),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    paginateByCreateUser(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string, createUserId: number,
                         callback: RxCallback<PageResponse<LocationModel>>): Subscription {
        return this.http.post(
            api.location.paginate.url,
            api.location.paginate.body(page, pageSize, filter, sortColumn, sortDirection, createUserId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    listAll(createUserId: number, callback: RxCallback<DataResponse<LocationModel>>): Subscription {
        return this.http.get(
            api.location.listAll.url(createUserId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    findById(id: number, callback: RxCallback<LocationModel>): Subscription {
        return this.http.get(
            api.location.findById.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    register(location: LocationModel, callback: RxCallback<LocationModel>): Subscription {
        return this.http.post(
            api.location.register.url,
            api.location.register.body(location),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    update(location: LocationModel, callback: RxCallback<LocationModel>): Subscription {
        return this.http.put(
            api.location.update.url,
            api.location.update.body(location),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    delete(id: number, callback: RxCallback<any>): Subscription {
        return this.http.delete(
            api.location.delete.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
