import {Injectable} from '@angular/core';
import {NavigationEnd, Router} from '@angular/router';
import {tap} from 'rxjs/operators';
import {Actions, Effect, ofType} from '@ngrx/effects';
import {Action, Store} from '@ngrx/store';
import {AuthActionTypes, LoadUser, Login, Logout} from './auth.actions';
import {AppState} from '../../reducers';
import {environment} from '../../../../environments/environment';
import {defer, Observable, of} from 'rxjs';

@Injectable()
export class AuthEffects {

    @Effect({dispatch: false})
    login$ = this.actions$.pipe(
        ofType<Login>(AuthActionTypes.Login),
        tap(action => {
            const user = action.payload.user;
            localStorage.setItem(environment.authTokenKey, JSON.stringify(user));
            this.store.dispatch(new LoadUser({user}));
        }),
    );

    @Effect({dispatch: false})
    logout$ = this.actions$.pipe(
        ofType<Logout>(AuthActionTypes.Logout),
        tap(() => {
            localStorage.removeItem(environment.authTokenKey);
            this.router.navigate(['/auth/login']);
        })
    );

    @Effect()
    init$: Observable<Action> = defer(() => {
        const user = JSON.parse(localStorage.getItem(environment.authTokenKey));
        let observableResult = of({type: 'NO_ACTION'});
        if (user) {
            observableResult = of(new LoadUser({user}));
        }
        return observableResult;
    });

    private returnUrl: string;

    constructor(private actions$: Actions,
                private router: Router,
                private store: Store<AppState>) {
        this.router.events.subscribe(event => {
            if (event instanceof NavigationEnd) {
                this.returnUrl = event.url;
            }
        });
    }
}
