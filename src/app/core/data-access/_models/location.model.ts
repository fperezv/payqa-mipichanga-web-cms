import {DistrictModel} from './district.model';

export class LocationModel {
    id: number;
    name: string;
    district: DistrictModel;
    address: string;
    latitude: number;
    longitude: number;
    fields: number;
    active: boolean;
    publicationDate: number;
    createUserId: number;
    createDate: number;
    updateUserId: number;
    updateDate: number;
}
