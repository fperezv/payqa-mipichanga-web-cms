import {Injectable} from "@angular/core";
import {NotificationService} from "../../../../core/data-access/_services/notification.service";
import {NotificationFormComponentView} from "./notification-form.component.view";
import {NotificationModel} from "../../../../core/data-access/_models/notification.model";

@Injectable()
export class NotificationFormComponentPresenter {

  view: NotificationFormComponentView;

  constructor(private notificationService: NotificationService) {
  }

  findNotificationById(id: number) {
    this.notificationService.findById(id, {
      onSuccess: response => {
        this.view.onNotificationRetrieved(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

  registerNotification(notification: NotificationModel) {
    this.notificationService.register(notification, {
      onSuccess: response => {
        this.view.onNotificationSaved(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

  updateNotification(notification: NotificationModel) {
    this.notificationService.update(notification, {
      onSuccess: response => {
        this.view.onNotificationSaved(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

}
