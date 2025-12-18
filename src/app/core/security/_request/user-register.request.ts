import {RoleItemRequest} from './role-item.request';

export class UserRegisterRequest {

    name: string;
    email: string;
    password: string;
    mobilePhone: string;
    documentType: number;
    documentNumber: string;
    isCustomer: boolean;
    roles: RoleItemRequest[];

}
