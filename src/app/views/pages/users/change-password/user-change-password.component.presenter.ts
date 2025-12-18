import {Injectable} from "@angular/core";
import {UserService} from "../../../../core/security/_services/user.service";
import {UserChangePasswordComponentView} from "./user-change-password.component.view";

@Injectable()
export class UserChangePasswordComponentPresenter {

  view: UserChangePasswordComponentView;

  constructor(private userService: UserService) {
  }

  changePassword(id: number, password: string) {
    this.userService.changePassword(id, password, {
      onAccepted: () => {
        this.view.onPasswordChanged();
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    });
  }

}
