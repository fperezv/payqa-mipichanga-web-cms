import {CollectionViewer, DataSource} from '@angular/cdk/collections';
import {RxCallback} from '../../../core/rx/rx.callback';
import {PageResponse} from '../../../core/_base/_response/page.response';
import {BehaviorSubject, combineLatest, Observable} from 'rxjs';
import {FieldModel} from '../../../core/data-access/_models/field.model';
import {FieldService} from '../../../core/data-access/_services/field.service';
import {PreferencesUtilsService} from '../../../core/_base/utils';
import {select, Store} from '@ngrx/store';
import {currentUser, isAdministrator} from '../../../core/auth/_ngrx/auth.selectors';

export class FieldsDataSource implements DataSource<FieldModel>, RxCallback<PageResponse<FieldModel>> {

    private entitySubject = new BehaviorSubject<FieldModel[]>([]);

    private loadingSubject = new BehaviorSubject<boolean>(false);
    loading: Observable<boolean>;

    private paginatorSubject = new BehaviorSubject<number>(0);
    paginator: Observable<number>;

    hasItems: Boolean = false;

    constructor(private store: Store,
                private fieldService: FieldService,
                private preferencesUtilsService: PreferencesUtilsService) {
        this.loading = this.loadingSubject.asObservable();
        this.paginator = this.paginatorSubject.asObservable();
        this.paginator.subscribe(total => this.hasItems = total > 0);
    }

    connect(collectionViewer: CollectionViewer): Observable<FieldModel[] | ReadonlyArray<FieldModel>> {
        return this.entitySubject.asObservable();
    }

    disconnect(collectionViewer: CollectionViewer): void {
        this.entitySubject.complete();
        this.loadingSubject.complete();
        this.paginatorSubject.complete();
    }

    loadItems(page: number, pageSize: number, filter: string, sortColumn: string = null, sortDirection: string = null) {
        this.loadingSubject.next(true);
        this.preferencesUtilsService.setViewPageSize(pageSize);
        combineLatest(
            this.store.pipe(select(isAdministrator)),
            this.store.pipe(select(currentUser))
        ).subscribe(result => {
            if (result[0]) {
                this.fieldService.paginate(page, pageSize, filter, sortColumn, sortDirection, this);
            } else {
                this.fieldService.paginateByCreateUser(page, pageSize, filter, sortColumn, sortDirection, result[1].id, this);
            }
        });
    }

    onSuccess(response: PageResponse<FieldModel>): void {
        console.log(response.items);
        this.entitySubject.next(response.items);
        this.paginatorSubject.next(response.total);
        this.loadingSubject.next(false);
    }

    onError(message: string): void {
        this.loadingSubject.next(false);
    }

}
