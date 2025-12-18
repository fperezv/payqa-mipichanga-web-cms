// Angular
import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot} from '@angular/router';
// RxJS
import {Observable} from 'rxjs';
// NGRX
import {Store} from '@ngrx/store';
// Module reducers and selectors
import {AppState} from '../../reducers';

@Injectable()
export class ModuleGuard implements CanActivate {
  constructor(private store: Store<AppState>, private router: Router) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return undefined;
  }

  /*
canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {

  const moduleName = route.data.moduleName as string;
  if (!moduleName) {
    return of(false);
  }

  return this.store
    .pipe(
      select(currentUserPermissions),
      map((permissions: Permission[]) => {
        const perm = find(permissions, (elem: Permission) => {
          return elem.title.toLocaleLowerCase() === moduleName.toLocaleLowerCase();
        });
        return perm ? true : false;
      }),
      tap(hasAccess => {
        if (!hasAccess) {
          this.router.navigateByUrl('/complete/403');
        }
      })
    );
  }
   */

}
