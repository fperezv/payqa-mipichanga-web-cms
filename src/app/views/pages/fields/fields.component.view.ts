import {RxView} from '../../../core/rx/rx.view';
import {FieldModel} from '../../../core/data-access/_models/field.model';

export interface FieldsComponentView extends RxView {

    onFieldCopied(field: FieldModel);

    onFieldDeleted(id: number);

}
