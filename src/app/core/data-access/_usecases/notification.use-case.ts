import {Subscription} from "rxjs";
import {NotificationModel} from "../_models/notification.model";
import {RxCallback} from "../../rx/rx.callback";
import {PageResponse} from "../../_base/_response/page.response";

export interface NotificationUseCase {

  paginate(page: number, pageSize: number, callback: RxCallback<PageResponse<NotificationModel>>): Subscription

  findById(id: number, callback: RxCallback<NotificationModel>): Subscription

  register(notification: NotificationModel, callback: RxCallback<NotificationModel>): Subscription

  update(notification: NotificationModel, callback: RxCallback<NotificationModel>): Subscription

  delete(id: number, callback: RxCallback<void>): Subscription

}
