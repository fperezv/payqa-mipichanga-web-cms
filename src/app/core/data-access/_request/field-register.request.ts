import {ScheduleItemRequest} from './schedule-item.request';
import {ExtraItemRequest} from './extra-item.request';

export class FieldRegisterRequest {

  locationId: number;
  divisionId: number;
  materialId: number;
  number: number;
  name: string;
  pricePerHour: number;
  photo: string;
  nightPricePerHour: number;
  nightStartHour: number;
  canDivided: boolean;
  divisionsId: number[];
  active: boolean;
  publicationDate: number;
  createUserId: number;
  schedule: ScheduleItemRequest[];
  extras: ExtraItemRequest[];

}
