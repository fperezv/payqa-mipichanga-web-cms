export interface RxCallback<K> {

  onSuccess?: (response: K) => void;

  onAccepted?: () => void;

  onNotFound?: () => void;

  onRequestPayment?: () => void;

  onError(message: string): void;

}
