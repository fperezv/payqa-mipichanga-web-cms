import {RxView} from "../../../../core/rx/rx.view";
import {RoleModel} from "../../../../core/security/_models/role.model";
import {UserModel} from "../../../../core/security/_models/user.model";

export interface UserFormComponentView extends RxView {

  onRolesRetrieved(roles: RoleModel[]);

  onUserRetrieved(user: UserModel);

  onUserSaved(user: UserModel);

}
