import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationsComponentPresenter } from "./notifications.component.presenter";
import { NotificationsComponentView } from "./notifications.component.view";
import { Subscription } from "rxjs";
import { MatPaginator } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { NotificationsDataSource } from "./notifications.data-source";
import { tap } from "rxjs/operators";
import { ActivatedRoute, Router } from "@angular/router";
import { LayoutUtilsService, PreferencesUtilsService } from '../../../core/_base/utils';
import { MessageType } from "../../../core/_base/utils/layout-utils.service";

@Component({
  selector: 'kt-notifications',
  templateUrl: './notifications.component.html',
  providers: [NotificationsComponentPresenter]
})
export class NotificationsComponent implements NotificationsComponentView, OnInit, OnDestroy {

  private unsubscribe: Subscription[] = [];

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  pageSize: number;

  dataSource: NotificationsDataSource;
  displayedColumns = ['description', 'publicationDate', 'active', 'actions'];

  constructor(private presenter: NotificationsComponentPresenter,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private layoutUtilsService: LayoutUtilsService,
    private preferencesUtilsService: PreferencesUtilsService) {
    this.presenter.view = this;
    this.pageSize = this.preferencesUtilsService.getViewPageSize();
    this.dataSource = new NotificationsDataSource(this.presenter.notificationService, this.preferencesUtilsService);
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach(sb => sb.unsubscribe());
  }

  ngOnInit(): void {
    this.unsubscribe.push(
      this.paginator.page.pipe(
        tap(() => this.loadNotifications())
      ).subscribe()
    );
    this.loadNotifications();
  }

  onNotificationDeleted(id: number) {
    this.layoutUtilsService.showActionNotification('La notificación fue eliminada correctamente', MessageType.Delete);
    this.loadNotifications();
  }

  showError(message: string) {
  }

  private loadNotifications() {
    this.dataSource.loadItems(
      this.paginator.pageIndex,
      this.paginator.pageSize || this.pageSize
    );
  }

  newNotification() {
    this.router.navigate(['/notification/add'], { relativeTo: this.activatedRoute });
  }

  editNotification(id: number) {
    this.router.navigate(['/notification/edit', id], { relativeTo: this.activatedRoute });
  }

  deleteNotification(id: number) {
    this.layoutUtilsService.showConfirmMessage(
      'Eliminar Notificación',
      '¿Seguro que desea eliminar la notificación?'
    ).afterClosed().subscribe(result => {
      if (result) {
        this.presenter.deleteNotification(id);
      }
    })
  }

}
