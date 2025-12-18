import {ScheduleUseCase} from '../_usecases/schedule.use-case';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxCallback} from '../../rx/rx.callback';
import {DataResponse} from '../../_base/_response/data.response';
import {ScheduleModel} from '../_models/schedule.model';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class ScheduleService implements ScheduleUseCase {

    private tag = ScheduleService.name;

    constructor(private http: HttpClient) {
    }

    listByInterval(fieldId: number, start: number, end: number, callback: RxCallback<DataResponse<ScheduleModel>>): Subscription {
        return this.http.get(
            api.schedule.listByInterval.url(fieldId, start, end),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    listLockedByInterval(fieldId: number, start: number, end: number, callback: RxCallback<DataResponse<ScheduleModel>>): Subscription {
        return this.http.get(
            api.schedule.listByInterval.url(fieldId, start, end, true),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    toggle(fieldId: number, date: string, startHour: string, endHour: string, callback: RxCallback<ScheduleModel>): Subscription {
        return this.http.patch(
            api.schedule.toggle.url,
            api.schedule.toggle.body(fieldId, date, startHour, endHour),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
