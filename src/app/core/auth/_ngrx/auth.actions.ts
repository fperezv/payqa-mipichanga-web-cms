import {Action} from '@ngrx/store';
import {UserModel} from '../../security/_models/user.model';

export enum AuthActionTypes {
    Login = '[Login] Action',
    LoadUser = '[LoadUser] Action',
    Logout = '[Logout] Action'
}

export class Login implements Action {
    readonly type = AuthActionTypes.Login;

    constructor(public payload: { user: UserModel }) {
    }
}

export class LoadUser implements Action {
    readonly type = AuthActionTypes.LoadUser;

    constructor(public payload: { user: UserModel }) {
    }
}

export class Logout implements Action {
    readonly type = AuthActionTypes.Logout;
}

export type AuthActions = Login | LoadUser | Logout;
