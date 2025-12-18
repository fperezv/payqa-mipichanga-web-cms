import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UserUseCase} from '../_usecases/user.use-case';
import {RxObserver} from '../../rx/rx.observer';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {UserModel} from '../_models/user.model';
import {Subscription} from 'rxjs';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class UserService implements UserUseCase {

    private tag = UserService.name;

    constructor(private http: HttpClient) {
    }

    paginate(page: number, pageSize: number, filter: string, sortColumn: string, sortDirection: string,
             callback: RxCallback<PageResponse<UserModel>>): Subscription {
        return this.http.post(
            api.user.paginate.url,
            api.user.paginate.body(page, pageSize, filter, sortColumn, sortDirection),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    login(email: string, password: string, callback: RxCallback<UserModel>): Subscription {
        return this.http.post(
            api.user.login.url,
            api.user.login.body(email, password),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    findById(id: number, callback: RxCallback<UserModel>): Subscription {
        return this.http.get(
            api.user.findById.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    register(user: UserModel, callback: RxCallback<UserModel>): Subscription {
        return this.http.post(
            api.user.register.url,
            api.user.register.body(user),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    update(user: UserModel, callback: RxCallback<UserModel>): Subscription {
        return this.http.put(
            api.user.update.url,
            api.user.update.body(user),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    changePassword(id: number, password: string, callback: RxCallback<any>): Subscription {
        return this.http.patch(
            api.user.changePassword.url,
            api.user.changePassword.body(id, password),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    delete(id: number, callback: RxCallback<any>): Subscription {
        return this.http.delete(
            api.user.delete.url(id),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
