import {FieldModel} from "./field.model";

export class ScheduleModel {

  id: number;
  field: FieldModel;
  date: number;
  startHour: number;
  endHour: number;
  locked: number;
  reserveId: number;
  createDate: number;

}
