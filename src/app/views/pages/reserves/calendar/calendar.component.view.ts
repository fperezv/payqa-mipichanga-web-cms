import {RxView} from '../../../../core/rx/rx.view';
import {ScheduleModel} from '../../../../core/data-access/_models/schedule.model';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {ReserveModel} from '../../../../core/reserve/_models/reserve.model';

export interface CalendarComponentView extends RxView {

    onReserveRetrieved(reserve: ReserveModel);

    onFieldsRetrieved(fields: FieldModel[]);

    onScheduleRetrieved(items: ScheduleModel[]);

    onScheduleNotFound();

    onScheduleLocked(startDate: number, endDate: number, schedule: ScheduleModel);

    onScheduleUnlocked(startDate: number, endDate: number, schedule: ScheduleModel);

}
