export class VisanetData {

    name: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    installment?: number;
    alias: string;
    userBlockId?: string;
    currencyConversion?: boolean = false;
    recurrence?: boolean = false;
    recurrenceData?: VisanetRecurrenceData;

}

export class VisanetRecurrenceData {

    type?: string;
    frequency?: string;
    maxamount?: string;
    amount?: string;

}
