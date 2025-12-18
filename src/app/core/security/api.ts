import {PaginateRequest} from '../_base/_request/paginate.request';
import {environment} from '../../../environments/environment';
import {UserModel} from './_models/user.model';
import {UserRegisterRequest} from './_request/user-register.request';
import {RoleItemRequest} from './_request/role-item.request';
import {UserLoginRequest} from './_request/user-login.request';
import {UserChangePasswordRequest} from './_request/user-change-password.request';
import {UserUpdateRequest} from './_request/user-update.request';

export const API_USER = `${environment.securityUrl}/api-user`;
export const API_ROLE = `${environment.securityUrl}/api-role`;

export const api = {
    user: {
        paginate: {
            url: `${API_USER}/paginate`,
            body: (page: number, pageSize: number = 10, filter: string, sortColumn: string, sortDirection: string) => {
                return {page, pageSize, filter, sortColumn, sortDirection} as PaginateRequest;
            }
        },
        login: {
            url: `${API_USER}/login/cms`,
            body: (email: string, password: string) => {
                return {
                    identifier: email,
                    password
                } as UserLoginRequest;
            }
        },
        findById: {
            url: (id: number) => {
                return `${API_USER}/${id}`
            }
        },
        register: {
            url: API_USER,
            body: (user: UserModel) => {
                return {
                    name: user.name,
                    email: user.email,
                    password: user.password,
                    mobilePhone: user.mobilePhone,
                    documentType: user.documentType,
                    documentNumber: user.documentNumber,
                    isCustomer: false,
                    roles: user.roles.map(role => {
                            return {
                                roleId: role.id
                            } as RoleItemRequest;
                        }
                    )
                } as UserRegisterRequest;
            }
        },
        update: {
            url: API_USER,
            body: (user: UserModel) => {
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    password: user.password,
                    mobilePhone: user.mobilePhone,
                    documentType: user.documentType,
                    documentNumber: user.documentNumber,
                    isCustomer: false,
                    roles: user.roles.map(role => {
                            return {
                                roleId: role.id
                            } as RoleItemRequest;
                        }
                    )
                } as UserUpdateRequest;
            }
        },
        changePassword: {
            url: `${API_USER}/password/change`,
            body: (id: number, password: string) => {
                return {
                    userId: id,
                    newPassword: password
                } as UserChangePasswordRequest;
            }
        },
        disable: {
            url: (id: number) => {
                return `${API_USER}/disable/${id}`
            }
        },
        delete: {
            url: (id: number) => {
                return `${API_USER}/${id}`;
            }
        }
    },
    role: {
        listAll: {
            url: `${API_ROLE}/all`
        }
    }
}
