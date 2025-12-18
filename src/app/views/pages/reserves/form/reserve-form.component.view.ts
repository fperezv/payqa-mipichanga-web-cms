import {RxView} from '../../../../core/rx/rx.view';
import {ReserveModel} from '../../../../core/reserve/_models/reserve.model';
import {FieldModel} from '../../../../core/data-access/_models/field.model';

export interface ReserveFormComponentView extends RxView {

    onFieldsRetrieved(fields: FieldModel[]);

    onReserveSaved(reserve: ReserveModel);

}
