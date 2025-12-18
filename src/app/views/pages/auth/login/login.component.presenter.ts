import {Injectable} from '@angular/core';
import {UserService} from '../../../../core/security/_services/user.service';
import {LoginComponentView} from './login.component.view';

@Injectable()
export class LoginComponentPresenter {

  view: LoginComponentView;

  constructor(private userService: UserService) {
  }

  login(email: string, password: string) {
    this.userService.login(email, password, {
      onSuccess: response => {
        this.view.onLoginAccepted(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

}
