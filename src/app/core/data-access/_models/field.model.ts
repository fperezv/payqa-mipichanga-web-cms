import {LocationModel} from './location.model';
import {DivisionModel} from './division.model';
import {MaterialModel} from './material.model';
import {ExtraModel} from './extra.model';
import {ScheduleModel} from './schedule.model';

export class FieldModel {
    id: number;
    location: LocationModel;
    division: DivisionModel;
    material: MaterialModel;
    number: number;
    name: string;
    pricePerHour: number;
    nightStartHour: any;
    nightPricePerHour: number;
    canDivided: boolean;
    divisions: DivisionModel[];
    photo: string;
    createUserId: number;
    createDate: number;
    updateUserId: number;
    updateDate: number;
    active: boolean;
    isUpdating: boolean;
    publicationDate: number;
    schedule: ScheduleModel[];
    extras: ExtraModel[]
}
