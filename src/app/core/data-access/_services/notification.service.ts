import {HttpClient} from '@angular/common/http';
import {NotificationUseCase} from '../_usecases/notification.use-case';
import {Injectable} from '@angular/core';
import {NotificationModel} from '../_models/notification.model';
import {Subscription} from 'rxjs';
import {RxCallback} from '../../rx/rx.callback';
import {PageResponse} from '../../_base/_response/page.response';
import {api} from '../api';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable()
export class NotificationService implements NotificationUseCase {

  private tag = NotificationService.name;

  constructor(private http: HttpClient) {
  }

  paginate(page: number, pageSize: number, callback: RxCallback<PageResponse<NotificationModel>>): Subscription {
    return this.http.post(
      api.notification.paginate.url,
      api.notification.paginate.body(page, pageSize),
      {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

  findById(id: number, callback: RxCallback<NotificationModel>): Subscription {
    return this.http.get(
      api.notification.findById.url(id),
      {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

  register(notification: NotificationModel, callback: RxCallback<NotificationModel>): Subscription {
    return this.http.post(
      api.notification.register.url,
      api.notification.register.body(notification),
      {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

  update(notification: NotificationModel, callback: RxCallback<NotificationModel>): Subscription {
    return this.http.put(
      api.notification.update.url,
      api.notification.update.body(notification),
      {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

  delete(id: number, callback: RxCallback<any>): Subscription {
    return this.http.delete(
      api.notification.delete.url(id),
      {observe: 'response'}
    ).subscribe(new RxHttpObserver(callback, this.tag));
  }

}
