import {AuthActions, AuthActionTypes} from './auth.actions';
import {UserModel} from '../../security/_models/user.model';

export interface AuthState {
    loggedIn: boolean;
    authToken: string;
    user: UserModel;
    isUserLoaded: boolean;
}

export const initialAuthState: AuthState = {
    loggedIn: false,
    authToken: undefined,
    user: undefined,
    isUserLoaded: false
};

export function authReducer(state = initialAuthState, action: AuthActions): AuthState {
    switch (action.type) {
        case AuthActionTypes.Login: {
            return {
                loggedIn: true,
                authToken: undefined,
                user: action.payload.user,
                isUserLoaded: false
            };
        }

        case AuthActionTypes.LoadUser: {
            return {
                ...state,
                user: action.payload.user,
                isUserLoaded: true
            }
        }

        case AuthActionTypes.Logout:
            return initialAuthState;

        default:
            return state;
    }
}
