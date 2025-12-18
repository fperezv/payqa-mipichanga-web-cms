import {RoleItemRequest} from './role-item.request';

export class UserUpdateRequest {

    id: number;
    name: string;
    email: string;
    password: string;
    mobilePhone: string;
    documentType: number;
    documentNumber: string;
    isCustomer: boolean;
    roles: RoleItemRequest[];

}
