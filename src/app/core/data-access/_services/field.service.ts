import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {FieldModel} from '../_models/field.model';
import {Subscription} from 'rxjs';
import {FieldUseCase} from '../_usecases/field.use-case';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class FieldService implements FieldUseCase {

    private tag = FieldService.name;

    constructor(private http: HttpClient) {
    }

    paginate(page: number, pageSize: number, filter: string, sortColumn: string = null, sortDirection: string = null,
             callback: RxCallback<PageResponse<FieldModel>>): Subscription {
        return this.http.post(
            api.field.paginate.url,
            api.field.paginate.body(page, pageSize, filter, sortColumn, sortDirection),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    paginateByCreateUser(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string, createUserId: number,
                         callback: RxCallback<PageResponse<FieldModel>>): Subscription {
        return this.http.post(
            api.field.paginate.url,
            api.field.paginate.body(page, pageSize, filter, sortColumn, sortDirection, createUserId),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    findById(id: number, callback: RxCallback<FieldModel>): Subscription {
        return this.http.get(
            api.field.findById.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    availability(id: number, hours: number[], callback: RxCallback<FieldModel>): Subscription {
        return this.http.get(
            api.field.availability.url(id, hours),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    register(field: FieldModel, callback: RxCallback<FieldModel>): Subscription {
        return this.http.post(
            api.field.register.url,
            api.field.register.body(field),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    update(field: FieldModel, isPhotoModified: boolean, isScheduleModified: boolean, callback: RxCallback<FieldModel>): Subscription {
        return this.http.put(
            api.field.update.url,
            api.field.update.body(field, isPhotoModified, isScheduleModified),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    delete(id: number, callback: RxCallback<any>): Subscription {
        return this.http.delete(
            api.field.delete.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
