import {FieldModel} from "./field.model";

export class ExtraModel {

  id: number;
  field: FieldModel;
  name: string;
  description: string;
  value: string;
  quantity: number;
  createDate: number;
  updateDate: number;

}

export const COFFEE_EXTRA = 'Café / Bodega';
export const PARKING_EXTRA = "Estacionamientos";
export const SHOWERS_EXTRA = "Duchas";
