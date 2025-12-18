import {FieldModel} from '../../data-access/_models/field.model';
import {ReserveDetailModel} from './reserve-detail.model';

export class ReserveModel {

    id: number;
    date: string;
    hour: string;
    customer: any;
    field: FieldModel;
    status: number;
    price: number;
    createDate: number;
    rating: any;
    detail: ReserveDetailModel[];

}

export const ReserveStatus = {
    PENDING: {
        id: 0,
        name: 'Pendiente'
    },
    PAYED: {
        id: 1,
        name: 'Pagada'
    },
    COMPLETED: {
        id: 2,
        name: 'Completada'
    },
    CANCELED: {
        id: 3,
        name: 'Cancelada c/ reembolso'
    },
    CANCELED_WITHOUT_REFUND: {
        id: 4,
        name: 'Cancelada s/ reembolso'
    }
}
