
import {UsersComponentView} from './users.component.view';
import {UserService} from '../../../core/security/_services/user.service';

export class UsersComponentPresenter {

    view: UsersComponentView;

    constructor(private userService: UserService) {
    }

    deleteUser(id: number) {
        this.userService.delete(id, {
            onNotFound: () => {
                this.view.onUserDeleted();
            },
            onError(message: string) {
                this.view.showError(message);
            }
        })
    }

}
