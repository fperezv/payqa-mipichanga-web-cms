import {Subscription} from 'rxjs';
import {RxCallback} from '../../rx/rx.callback';
import {DataResponse} from '../../_base/_response/data.response';
import {ScheduleModel} from '../_models/schedule.model';

export interface ScheduleUseCase {

    listByInterval(fieldId: number, start: number, end: number, callback: RxCallback<DataResponse<ScheduleModel>>): Subscription

    listLockedByInterval(fieldId: number, start: number, end: number, callback: RxCallback<DataResponse<ScheduleModel>>): Subscription

    toggle(fieldId: number, date: string, startHour: string, endHour: string, callback: RxCallback<ScheduleModel>): Subscription;

}
