export interface RxView {

    listLoading?: boolean;
    actionLoading?: boolean;

    startLoading?: () => void;

    endLoading?: () => void;

    showError?: (message: string) => void;

}
