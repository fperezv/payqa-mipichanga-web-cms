import {RxCallback} from '../../rx/rx.callback';
import {LocationModel} from '../_models/location.model';
import {Subscription} from 'rxjs';
import {PageResponse} from '../../_base/_response/page.response';
import {DataResponse} from '../../_base/_response/data.response';

export interface LocationUseCase {

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<LocationModel>>): Subscription

    paginateByCreateUser(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string, createUserId: number,
                         callback: RxCallback<PageResponse<LocationModel>>): Subscription

    listAll(createUserId: number, callback: RxCallback<DataResponse<LocationModel>>): Subscription

    findById(id: number, callback: RxCallback<LocationModel>): Subscription

    register(location: LocationModel, callback: RxCallback<LocationModel>): Subscription

    update(location: LocationModel, callback: RxCallback<LocationModel>): Subscription

    delete(id: number, callback: RxCallback<void>): Subscription

}
