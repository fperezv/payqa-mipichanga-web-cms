import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {FieldModel} from '../_models/field.model';
import {Subscription} from 'rxjs';

export interface FieldUseCase {

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortOrder: string,
             callback: RxCallback<PageResponse<FieldModel>>): Subscription

    paginateByCreateUser(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string, createUserId: number,
                         callback: RxCallback<PageResponse<FieldModel>>): Subscription

    findById(id: number, callback: RxCallback<FieldModel>): Subscription

    availability(id: number, hours: number[], callback: RxCallback<FieldModel>): Subscription

    register(field: FieldModel, callback: RxCallback<FieldModel>): Subscription

    update(field: FieldModel, isPhotoModified: boolean, isScheduleModified: boolean, callback: RxCallback<FieldModel>): Subscription

    delete(id: number, callback: RxCallback<void>): Subscription

}
