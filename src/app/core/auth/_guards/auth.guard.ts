import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '../../reducers';
import {environment} from '../../../../environments/environment';

@Injectable()
export class AuthGuard implements CanActivate {

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (localStorage.getItem(environment.authTokenKey)) {
      return true;
    }
    this.router.navigateByUrl('/presentation');
    return false;
  }

  constructor(private store: Store<AppState>, private router: Router) {
  }

}
