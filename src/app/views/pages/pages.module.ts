import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {PartialsModule} from '../partials/partials.module';
import {CoreModule} from '../../core/core.module';
import {FieldsComponent} from './fields/fields.component';
import {LocationsComponent} from './locations/locations.component';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {LocationFormComponent} from './locations/form/location-form.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {ReservesComponent} from './reserves/reserves.component';
import {ActionNotificationComponent, ConfirmDialogComponent} from '../partials/content/crud';
import {FieldFormComponent} from './fields/form/field-form.component';
import {MatTabsModule} from '@angular/material/tabs';
import {MatRadioModule} from '@angular/material/radio';
import {MatSliderModule} from '@angular/material/slider';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {UsersComponent} from './users/users.component';
import {UserFormComponent} from './users/form/user-form.component';
import {NotificationsComponent} from './notifications/notifications.component';
import {GoogleMapsModule} from '@angular/google-maps';
import {NotificationFormComponent} from './notifications/form/notification-form.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {UserChangePasswordComponent} from './users/change-password/user-change-password.component';
import {MatDialogModule} from '@angular/material/dialog';
import {CropperComponent} from '../partials/content/general';
import {ImageCropperModule} from 'ngx-image-cropper';
import {TutorialComponent} from './tutorial/tutorial.component';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {HomeComponent} from './home/home.component';
import {ProfileComponent} from './profile/profile.component';
import {ReserveFormComponent} from './reserves/form/reserve-form.component';
import {CalendarComponent} from './reserves/calendar/calendar.component';
import {FullCalendarModule} from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import {MessageComponent} from '../partials/content/general/message/message.component';
import {DividedInfoComponent} from './fields/divided-info/divided-info.component';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {NgxPermissionsModule} from 'ngx-permissions';
import {CouponsComponent} from './coupons/coupons.component';
import {CouponFormComponent} from './coupons/form/coupon-form.component';
import {ReserveDetailComponent} from './reserves/calendar/reserve-detail/reserve-detail.component';

FullCalendarModule.registerPlugins([
    dayGridPlugin,
    timeGridPlugin,
    listPlugin,
    interactionPlugin
]);

@NgModule({
    declarations: [
        HomeComponent,
        FieldsComponent,
        FieldFormComponent,
        DividedInfoComponent,
        LocationsComponent,
        LocationFormComponent,
        CouponsComponent,
        CouponFormComponent,
        ReservesComponent,
        ReserveFormComponent,
        CalendarComponent,
        NotificationsComponent,
        NotificationFormComponent,
        UsersComponent,
        UserFormComponent,
        UserChangePasswordComponent,
        TutorialComponent,
        ProfileComponent,
        ReserveDetailComponent,
        CropperComponent
    ],
    exports: [],
    entryComponents: [
        ActionNotificationComponent,
        ConfirmDialogComponent,
        DividedInfoComponent,
        UserChangePasswordComponent,
        MessageComponent,
        ReserveDetailComponent,
        CropperComponent
    ],
    imports: [
        CommonModule,
        HttpClientModule,
        FormsModule,
        ReactiveFormsModule,
        CoreModule,
        DragDropModule,
        MatProgressSpinnerModule,
        MatIconModule,
        MatInputModule,
        MatButtonModule,
        MatTooltipModule,
        MatFormFieldModule,
        MatAutocompleteModule,
        MatSelectModule,
        MatTableModule,
        MatPaginatorModule,
        MatSliderModule,
        MatSlideToggleModule,
        MatSortModule,
        MatRadioModule,
        MatCheckboxModule,
        MatTabsModule,
        MatDatepickerModule,
        MatDialogModule,
        GoogleMapsModule,
        FullCalendarModule,
        ImageCropperModule,
        PartialsModule,
        MatProgressBarModule,
        NgxPermissionsModule.forChild()
    ],
    providers: []
})
export class PagesModule {
}
