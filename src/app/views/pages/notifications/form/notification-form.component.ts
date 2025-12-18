import {Component, OnDestroy, OnInit} from "@angular/core";
import {NotificationFormComponentView} from "./notification-form.component.view";
import {Subscription} from "rxjs";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {NotificationModel} from "../../../../core/data-access/_models/notification.model";
import {NotificationFormComponentPresenter} from "./notification-form.component.presenter";
import {ActivatedRoute, Router} from "@angular/router";
import * as moment from 'moment';

@Component({
  selector: 'kt-notification-form',
  templateUrl: './notification-form.component.html',
  providers: [NotificationFormComponentPresenter]
})
export class NotificationFormComponent implements NotificationFormComponentView, OnInit, OnDestroy {

  private unsubscribe: Subscription[] = [];

  private notificationId: number;

  today: Date = moment().add(1, 'days').toDate();
  eraser: boolean = false;
  hasFormErrors: boolean = false;
  errorMessage: string;
  notificationForm: FormGroup;
  notification?: NotificationModel = new NotificationModel();

  constructor(private presenter: NotificationFormComponentPresenter,
              private activatedRoute: ActivatedRoute,
              private router: Router,
              private formBuilder: FormBuilder) {
    this.presenter.view = this;
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach(sb => sb.unsubscribe());
  }

  ngOnInit(): void {
    this.unsubscribe.push(
      this.activatedRoute.params.subscribe(params => {
        this.notificationId = params['id'];
        if (this.notificationId && this.notificationId > 0) {
          this.presenter.findNotificationById(this.notificationId);
        }
      })
    );
    this.initForm();
  }

  onNotificationRetrieved(notification: NotificationModel) {
    this.notification = Object.assign({}, notification);

    this.form.id.setValue(notification.id);
    this.form.description.setValue(notification.description);
    this.form.publicationDate.setValue(notification.publicationDate != null ? new Date(notification.publicationDate) : null);

    this.eraser = !notification.active;
  }

  onNotificationSaved(notification: NotificationModel) {
    this.router.navigate(['notifications']);
  }

  showError(message: string) {
    this.errorMessage = message;
  }

  get form() {
    return this.notificationForm.controls;
  }

  private initForm() {
    this.notificationForm = this.formBuilder.group({
      id: [this.notification.id],
      description: [this.notification.description, [Validators.required]],
      publicationDate: [this.notification.publicationDate]
    });
  }

  private prepareNotification(): NotificationModel {
    return {
      id: this.notification.id,
      description: this.form.description.value,
      active: !this.eraser,
      publicationDate: this.eraser ? (this.form.publicationDate.value as Date).getTime() : null
    } as NotificationModel;
  }

  save() {
    this.hasFormErrors = false;

    if (this.notificationForm.invalid) {
      Object.keys(this.form).forEach(controlName =>
        this.form[controlName].markAsTouched()
      );
      this.hasFormErrors = true;
      return;
    }

    if (this.eraser && !this.form.publicationDate.value) {
      this.errorMessage = 'Debe ingresar una fecha de publicación';
      return;
    }

    const notification = this.prepareNotification();
    if (notification.id && notification.id > 0) {
      this.presenter.updateNotification(notification);
    } else {
      this.presenter.registerNotification(notification);
    }
  }

}
