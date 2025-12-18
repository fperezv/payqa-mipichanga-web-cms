import {createSelector} from '@ngrx/store';
import {RoleEnum} from '../../security/_models/role.enum';

export const selectAuthState = state => state.auth;

export const isLoggedIn = createSelector(selectAuthState, auth => auth.loggedIn);
export const isLoggedOut = createSelector(isLoggedIn, loggedIn => !loggedIn);
export const currentAuthToken = createSelector(selectAuthState, auth => auth.authToken);
export const isUserLoaded = createSelector(selectAuthState, auth => auth.isUserLoaded);
export const currentUser = createSelector(selectAuthState, auth => auth.user);
export const isAdministrator = createSelector(
    selectAuthState,
    auth => auth.user.roles.filter(role => role.id === RoleEnum.ADMINISTRATOR).length > 0
);

export const currentUserRoleId = createSelector(
    currentUser,
    user => {
        if (!user) {
            return [];
        }
        return user.roles[0];
    }
);

/*
export const currentUserPermissionsIds = createSelector(
    currentUserRoleIds,
    selectAllRoles,
    (userRoleIds: number[], allRoles: Role[]) => {
      return getPermissionsIdsFrom(userRoleIds, allRoles);
    }
);

export const checkHasUserPermission = (permissionId: number) => createSelector(
    currentUserPermissionsIds,
    (ids: number[]) => {
      return ids.some(id => id === permissionId);
    }
);

export const currentUserPermissions = createSelector(
    currentUserPermissionsIds,
    selectAllPermissions,
    (permissionIds: number[], allPermissions: Permission[]) => {
      const result: Permission[] = [];
      each(permissionIds, id => {
        const userPermission = find(allPermissions, elem => elem.id === id);
        if (userPermission) {
          result.push(userPermission);
        }
      });
      return result;
    }
);

function getPermissionsIdsFrom(userRolesIds: number[] = [], allRoles: Role[] = []): number[] {
  const userRoles: Role[] = [];
  each(userRolesIds, (id: number) => {
    const userRole = find(allRoles, (role: Role) => role.id === id);
    if (userRole) {
      userRoles.push(userRole);
    }
  });

  const result: number[] = [];
  each(userRoles, (role: Role) => {
    each(role.permissions, id => {
      if (!some(result, gid => gid === id)) {
        result.push(id);
      }
    });
  });
  return result;
}
*/
