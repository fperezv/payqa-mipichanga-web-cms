import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {UserModel} from '../_models/user.model';
import {Subscription} from 'rxjs';

export interface UserUseCase {

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<UserModel>>): Subscription

    login(email: string, password: string, callback: RxCallback<UserModel>): Subscription

    findById(id: number, callback: RxCallback<UserModel>): Subscription

    register(user: UserModel, callback: RxCallback<UserModel>): Subscription

    update(user: UserModel, callback: RxCallback<UserModel>): Subscription

    changePassword(id: number, password: string, callback: RxCallback<void>): Subscription;

    delete(id: number, callback: RxCallback<void>): Subscription

}
