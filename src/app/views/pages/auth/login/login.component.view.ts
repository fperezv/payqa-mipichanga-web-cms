import {RxView} from '../../../../core/rx/rx.view';
import {UserModel} from '../../../../core/security/_models/user.model';

export interface LoginComponentView extends RxView {

  onLoginAccepted(user: UserModel);

}
