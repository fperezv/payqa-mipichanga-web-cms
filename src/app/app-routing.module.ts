// Angular
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
// Components
import {BaseComponent} from './views/theme/base/base.component';
import {LocationsComponent} from './views/pages/locations/locations.component';
import {FieldsComponent} from './views/pages/fields/fields.component';
// Auth
import {LocationFormComponent} from './views/pages/locations/form/location-form.component';
import {ReservesComponent} from './views/pages/reserves/reserves.component';
import {FieldFormComponent} from './views/pages/fields/form/field-form.component';
import {UsersComponent} from './views/pages/users/users.component';
import {UserFormComponent} from './views/pages/users/form/user-form.component';
import {NotificationsComponent} from './views/pages/notifications/notifications.component';
import {NotificationFormComponent} from './views/pages/notifications/form/notification-form.component';
import {TutorialComponent} from './views/pages/tutorial/tutorial.component';
import {AuthGuard} from './core/auth';
import {HomeComponent} from './views/pages/home/home.component';
import {ProfileComponent} from './views/pages/profile/profile.component';
import {ReserveFormComponent} from './views/pages/reserves/form/reserve-form.component';
import {CalendarComponent} from './views/pages/reserves/calendar/calendar.component';
import {ExternalComponent} from './views/pages/external/external.component';
import {CouponsComponent} from './views/pages/coupons/coupons.component';
import {CouponFormComponent} from './views/pages/coupons/form/coupon-form.component';
import {PresentationComponent} from './views/pages/presentation/presentation.component';

const routes: Routes = [
    {path: 'auth', loadChildren: () => import('./views/pages/auth/auth.module').then(m => m.AuthModule)},
    {path: 'pay', loadChildren: () => import ('./views/pages/pay/pay.module').then(m => m.PayModule)},
    {path: 'presentation', component: PresentationComponent},
    {path: 'external/:code', component: ExternalComponent},
    {
        path: '',
        component: BaseComponent,
        canActivate: [AuthGuard],
        children: [
            {path: 'home', component: HomeComponent},
            {path: 'presentation', component: PresentationComponent},
            {
                path: 'information/:code',
                loadChildren: () => import('./views/pages/information/information.module').then(m => m.InformationModule),
            },
            {path: 'locations', component: LocationsComponent},
            {path: 'location/add', component: LocationFormComponent},
            {path: 'location/edit/:id', component: LocationFormComponent},
            {path: 'coupons', component: CouponsComponent},
            {path: 'coupon/add', component: CouponFormComponent},
            {path: 'coupon/edit/:id', component: CouponFormComponent},
            {path: 'reserves', component: ReservesComponent},
            {path: 'reserve/add', component: ReserveFormComponent},
            {path: 'calendar', component: CalendarComponent},
            {path: 'fields', component: FieldsComponent},
            {path: 'field/add', component: FieldFormComponent},
            {path: 'field/edit/:id', component: FieldFormComponent},
            {path: 'notifications', component: NotificationsComponent},
            {path: 'notification/add', component: NotificationFormComponent},
            {path: 'notification/edit/:id', component: NotificationFormComponent},
            {path: 'users', component: UsersComponent},
            {path: 'user/add', component: UserFormComponent},
            {path: 'user/edit/:id', component: UserFormComponent},
            {path: 'tutorial', component: TutorialComponent},
            {path: 'profile', component: ProfileComponent},
            {path: '', redirectTo: 'home', pathMatch: 'full'},
            {path: '**', redirectTo: 'home', pathMatch: 'full'},
        ],
    },
    {path: '**', redirectTo: 'complete/403', pathMatch: 'full'},
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forRoot(routes),
    ],
    exports: [RouterModule],
})
export class AppRoutingModule {
}
