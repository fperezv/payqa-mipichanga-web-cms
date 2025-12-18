import {ScheduleItemRequest} from './schedule-item.request';
import {ExtraItemRequest} from './extra-item.request';

export class FieldUpdateRequest {

  id: number;
  locationId: number;
  divisionId: number;
  materialId: number;
  number: number;
  name: string;
  pricePerHour: number;
  photo: string;
  photoModified: boolean;
  nightPricePerHour: number;
  nightStartHour: number;
  canDivided: boolean;
  divisionsId: number[];
  active: boolean;
  publicationDate: number;
  updateUserId: number;
  schedule: ScheduleItemRequest[];
  scheduleModified: boolean;
  extras: ExtraItemRequest[];

}
