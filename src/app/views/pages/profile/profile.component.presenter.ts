import {Injectable} from "@angular/core";
import {ProfileComponentView} from "./profile.component.view";
import {RoleService} from "../../../core/security/_services/role.service";
import {UserModel} from "../../../core/security/_models/user.model";
import {UserService} from "../../../core/security/_services/user.service";

@Injectable()
export class ProfileComponentPresenter {

  view: ProfileComponentView;

  constructor(private roleService: RoleService,
              private userService: UserService) {
  }

  listAllRoles() {
    this.roleService.listAll({
      onSuccess: response => {
        this.view.onRolesRetrieved(response.items);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

  updateUser(user: UserModel) {
    this.userService.update(user, {
      onSuccess: response => {
        this.view.onUserSaved(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

}
