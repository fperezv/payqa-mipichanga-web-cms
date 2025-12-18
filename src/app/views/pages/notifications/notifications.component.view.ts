import {RxView} from "../../../core/rx/rx.view";

export interface NotificationsComponentView extends RxView {

  onNotificationDeleted(id: number);

}
