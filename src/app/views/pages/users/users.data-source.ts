import {BehaviorSubject, Observable} from 'rxjs';
import {CollectionViewer, DataSource} from '@angular/cdk/collections';
import {PageResponse} from '../../../core/_base/_response/page.response';
import {RxCallback} from '../../../core/rx/rx.callback';
import {UserService} from '../../../core/security/_services/user.service';
import {UserModel} from '../../../core/security/_models/user.model';
import {PreferencesUtilsService} from '../../../core/_base/utils/preferences-utils.service';

export class UsersDataSource implements DataSource<UserModel>, RxCallback<PageResponse<UserModel>> {

    private entitySubject = new BehaviorSubject<UserModel[]>([]);

    private loadingSubject = new BehaviorSubject<boolean>(false);
    loading: Observable<boolean>;

    private paginatorSubject = new BehaviorSubject<number>(0);
    paginator: Observable<number>;

    hasItems: Boolean = false;

    constructor(private userService: UserService,
                private utilsService: PreferencesUtilsService) {
        this.loading = this.loadingSubject.asObservable();
        this.paginator = this.paginatorSubject.asObservable();
        this.paginator.subscribe(total => this.hasItems = total > 0);
    }

    connect(collectionViewer: CollectionViewer): Observable<UserModel[] | ReadonlyArray<UserModel>> {
        return this.entitySubject.asObservable();
    }

    disconnect(collectionViewer: CollectionViewer): void {
        this.entitySubject.complete();
        this.loadingSubject.complete();
        this.paginatorSubject.complete();
    }

    loadItems(page: number, pageSize: number, filter: string, sortColumn: string = null, sortDirection: string = null) {
        this.loadingSubject.next(true);
        this.utilsService.setViewPageSize(pageSize);
        this.userService.paginate(page, pageSize, filter, sortColumn, sortDirection, this);
    }

    onSuccess(response: PageResponse<UserModel>): void {
        this.entitySubject.next(response.items);
        this.paginatorSubject.next(response.total);
        this.loadingSubject.next(false);
    }

    onError(message: string): void {
        this.loadingSubject.next(false);
    }

}
