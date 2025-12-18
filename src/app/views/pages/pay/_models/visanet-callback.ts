export interface VisanetCallback {

    onCardNumberChange?: (data: any) => void;

    onCardNumberBin?: (data: any) => void;

    onCardNumberDcc?: (data: any) => void;

    onCardNumberInstallments?: (data: any) => void;

    onCardExpiryChange?: (data: any) => void;

    onCardCvvChange?: (event: any) => void;

    onTokenGenerated(data: any);

    onTokenGenerationError?: (error: any) => void;

}
