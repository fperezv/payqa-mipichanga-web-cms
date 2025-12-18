import {Injectable} from "@angular/core";
import {NotificationsComponentView} from "./notifications.component.view";
import {NotificationService} from "../../../core/data-access/_services/notification.service";

@Injectable()
export class NotificationsComponentPresenter {

  view: NotificationsComponentView;

  constructor(public notificationService: NotificationService) {
  }

  deleteNotification(id: number) {
    this.notificationService.delete(id, {
      onNotFound: () => {
        this.view.onNotificationDeleted(id);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

}
