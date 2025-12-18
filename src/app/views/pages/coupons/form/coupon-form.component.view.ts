import {RxView} from '../../../../core/rx/rx.view';
import {CouponModel} from '../../../../core/reserve/_models/coupon.model';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {FieldModel} from '../../../../core/data-access/_models/field.model';

export interface CouponFormComponentView extends RxView {

    onLocationsRetrieved(locations: LocationModel[]);

    onFieldsRetrieved(fields: FieldModel[]);

    onCouponRegistered(response: CouponModel);

}
