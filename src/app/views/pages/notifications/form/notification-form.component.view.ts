import {RxView} from "../../../../core/rx/rx.view";
import {NotificationModel} from "../../../../core/data-access/_models/notification.model";

export interface NotificationFormComponentView extends RxView {

  onNotificationRetrieved(notification: NotificationModel);

  onNotificationSaved(notification: NotificationModel);

}
