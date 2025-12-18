export const SORT_ORDER_ASCENDANT = 'asc';
export const SORT_ORDER_DESCENDANT = 'desc';

export class PaginateRequest {

    page: number;
    pageSize: number;
    sortDirection?: string;
    sortColumn?: string;
    filter?: string;
    params: any;

    constructor(_page: number = 0,
                _pageSize: number = 10,
                _sortDirection: string = null,
                _sortColumn: string = null,
                _filter: string = null,
                _params: any = null) {
        this.page = _page;
        this.pageSize = _pageSize;
        this.sortDirection = _sortDirection;
        this.sortColumn = _sortColumn;
        this.filter = _filter;
        this.params = _params;
    }

}
