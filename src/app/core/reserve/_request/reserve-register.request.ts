export class ReserveRegisterRequest {

    date: string;
    hours: ReserveHourItemRequest[];
    fieldId: number;
    customerId: number;
    price: number;
    status: number;

}

export class ReserveHourItemRequest {

    startHour: number;
    endHour: number;

}
