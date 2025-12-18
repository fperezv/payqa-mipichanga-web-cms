import {CommonModule} from '@angular/common';
import {BrowserModule, HAMMER_GESTURE_CONFIG} from '@angular/platform-browser';
import {APP_INITIALIZER, NgModule} from '@angular/core';
import {TranslateModule} from '@ngx-translate/core';
import {HttpClientModule} from '@angular/common/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {GestureConfig} from '@angular/material/core';
import {OverlayModule} from '@angular/cdk/overlay';
import {PERFECT_SCROLLBAR_CONFIG, PerfectScrollbarConfigInterface} from 'ngx-perfect-scrollbar';
import {InlineSVGModule} from 'ng-inline-svg';
import 'hammerjs';
import {NgxPermissionsModule} from 'ngx-permissions';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {StoreRouterConnectingModule} from '@ngrx/router-store';
import {StoreDevtoolsModule} from '@ngrx/store-devtools';
import {metaReducers, reducers} from './core/reducers';
import {AppComponent} from './app.component';
import {AppRoutingModule} from './app-routing.module';
import {CoreModule} from './core/core.module';
import {ThemeModule} from './views/theme/theme.module';
import {PartialsModule} from './views/partials/partials.module';
import {
    KtDialogService,
    LayoutConfigService,
    LayoutRefService,
    MenuAsideService,
    MenuConfigService,
    MenuHorizontalService,
    PageConfigService,
    SplashScreenService
} from './core/_base/layout';
import {AuthModule} from './views/pages/auth/auth.module';
import {LayoutUtilsService, TypesUtilsService, PreferencesUtilsService} from './core/_base/utils';
import {LayoutConfig} from './core/_config/layout.config';
import {InformationService} from './core/data-access/_services/information.service';
import {LocationService} from './core/data-access/_services/location.service';
import {DistrictService} from './core/data-access/_services/district.service';
import {FieldService} from './core/data-access/_services/field.service';
import {ReserveService} from './core/reserve/_services/reserve.service';
import {DivisionService} from './core/data-access/_services/division.service';
import {MaterialService} from './core/data-access/_services/material.service';
import {UserService} from './core/security/_services/user.service';
import {RoleService} from './core/security/_services/role.service';
import {NotificationService} from './core/data-access/_services/notification.service';
import {ScheduleService} from './core/data-access/_services/schedule.service';
import {ExternalComponent} from './views/pages/external/external.component';
import {CouponService} from './core/reserve/_services/coupon.service';
import {PresentationComponent} from './views/pages/presentation/presentation.component';

// tslint:disable-next-line:class-name
const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
    wheelSpeed: 0.5,
    swipeEasing: true,
    minScrollbarLength: 40,
    maxScrollbarLength: 300
};

export function initializeLayoutConfig(appConfig: LayoutConfigService) {
    // initialize app by loading default demo layout config
    return () => {
        if (appConfig.getConfig() === null) {
            appConfig.loadConfigs(new LayoutConfig().configs);
        }
    };
}

@NgModule({
    declarations: [
        AppComponent,
        ExternalComponent,
        PresentationComponent
    ],
    imports: [
        BrowserAnimationsModule,
        CommonModule,
        BrowserModule,
        AppRoutingModule,
        HttpClientModule,
        NgxPermissionsModule.forRoot(),
        PartialsModule,
        CoreModule,
        OverlayModule,
        StoreModule.forRoot(reducers, {metaReducers}),
        EffectsModule.forRoot([]),
        StoreRouterConnectingModule.forRoot({stateKey: 'router'}),
        StoreDevtoolsModule.instrument(),
        AuthModule.forRoot(),
        TranslateModule.forRoot(),
        MatProgressSpinnerModule,
        InlineSVGModule.forRoot(),
        ThemeModule
    ],
    exports: [],
    providers: [
        // Data Access
        InformationService,
        LocationService,
        FieldService,
        DistrictService,
        DivisionService,
        MaterialService,
        NotificationService,
        ScheduleService,
        ReserveService,
        CouponService,
        UserService,
        RoleService,
        LayoutConfigService,
        LayoutRefService,
        MenuConfigService,
        PageConfigService,
        KtDialogService,
        SplashScreenService,
        {
            provide: PERFECT_SCROLLBAR_CONFIG,
            useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
        },
        {
            provide: HAMMER_GESTURE_CONFIG,
            useClass: GestureConfig
        },
        {
            // layout config initializer
            provide: APP_INITIALIZER,
            useFactory: initializeLayoutConfig,
            deps: [LayoutConfigService],
            multi: true
        },
        // template services
        MenuHorizontalService,
        MenuAsideService,
        TypesUtilsService,
        LayoutUtilsService,
        PreferencesUtilsService
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
