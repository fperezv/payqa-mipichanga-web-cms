import {Injectable} from "@angular/core";
import {RoleService} from "../../../../core/security/_services/role.service";
import {UserFormComponentView} from "./user-form.component.view";
import {UserModel} from "../../../../core/security/_models/user.model";
import {UserService} from "../../../../core/security/_services/user.service";

@Injectable()
export class UserFormComponentPresenter {

  view: UserFormComponentView;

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

  findUserById(id: number) {
    this.userService.findById(id, {
      onSuccess: response => {
        this.view.onUserRetrieved(response);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

  registerUser(user: UserModel) {
    this.userService.register(user, {
      onSuccess: response => {
        this.view.onUserSaved(response);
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
