import {LocationModel} from '../../data-access/_models/location.model';
import {FieldModel} from '../../data-access/_models/field.model';

export class CouponModel{

    id?: number;
    code?: string;
    name: string;
    amount: number;
    percentage: number;
    startDate: string;
    endDate: string;
    location: LocationModel;
    field: FieldModel;
    status?: number;
    createUserId: number;
    createDate?: number;
    updateUserId: number;
    updateDate?: number;

}
