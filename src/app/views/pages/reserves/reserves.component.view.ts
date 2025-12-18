import {RxView} from '../../../core/rx/rx.view';
import {ReserveModel} from '../../../core/reserve/_models/reserve.model';

export interface ReservesComponentView extends RxView {

    onReserveCanceled(reserve: ReserveModel);

    onReserveDeleted(reserveId: number);

}
