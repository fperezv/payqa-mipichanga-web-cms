import {RoleModel} from './role.model';

export class UserModel {
    id: number;
    code: string;
    password: string;
    email: string;
    name: string;
    mobilePhone: string;
    documentType: number;
    documentNumber: string;
    roles: RoleModel[];
}
