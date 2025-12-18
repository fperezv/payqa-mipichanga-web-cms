import {CollectionViewer, DataSource} from "@angular/cdk/collections";
import {RxCallback} from "../../../core/rx/rx.callback";
import {PageResponse} from "../../../core/_base/_response/page.response";
import {BehaviorSubject, Observable} from "rxjs";
import {NotificationModel} from "../../../core/data-access/_models/notification.model";
import {NotificationService} from "../../../core/data-access/_services/notification.service";
import {PreferencesUtilsService} from '../../../core/_base/utils';

export class NotificationsDataSource implements DataSource<NotificationModel>, RxCallback<PageResponse<NotificationModel>> {

  private entitySubject = new BehaviorSubject<NotificationModel[]>([]);

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading: Observable<boolean>;

  private paginatorSubject = new BehaviorSubject<number>(0);
  paginator: Observable<number>;

  hasItems: Boolean = false;

  constructor(private notificationService: NotificationService,
              private preferencesUtilsService: PreferencesUtilsService) {
    this.loading = this.loadingSubject.asObservable();
    this.paginator = this.paginatorSubject.asObservable();
    this.paginator.subscribe(total => this.hasItems = total > 0);
  }

  connect(collectionViewer: CollectionViewer): Observable<NotificationModel[] | ReadonlyArray<NotificationModel>> {
    return this.entitySubject.asObservable();
  }

  disconnect(collectionViewer: CollectionViewer): void {
    this.entitySubject.complete();
    this.loadingSubject.complete();
    this.paginatorSubject.complete();
  }

  loadItems(page: number, pageSize: number) {
    this.loadingSubject.next(true);
    this.preferencesUtilsService.setViewPageSize(pageSize);
    this.notificationService.paginate(page, pageSize, this);
  }

  onSuccess(response: PageResponse<NotificationModel>): void {
    this.entitySubject.next(response.items);
    this.paginatorSubject.next(response.total);
    this.loadingSubject.next(false);
  }

  onError(message: string): void {
    this.loadingSubject.next(false);
  }

}
