import {Component, OnDestroy, OnInit, ViewEncapsulation} from '@angular/core';
import {Subscription} from 'rxjs';
import * as objectPath from 'object-path';
import {LayoutConfigService, MenuConfigService, PageConfigService} from '../../../core/_base/layout';
import {HtmlClassService} from '../html-class.service';
import {LayoutConfig} from '../../../core/_config/layout.config';
import {MenuConfig} from '../../../core/_config/menu.config';
import {PageConfig} from '../../../core/_config/page.config';
import {NgxPermissionsService} from 'ngx-permissions';
import {select, Store} from '@ngrx/store';
import {AppState} from '../../../core/reducers';
import {currentUser} from '../../../core/auth';
import {permissions} from '../../../core/auth/_assets/permissions';
import {each, find} from 'lodash';

@Component({
    selector: 'kt-base',
    templateUrl: './base.component.html',
    styleUrls: ['./base.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class BaseComponent implements OnInit, OnDestroy {
    // Public variables
    selfLayout = 'default';
    contentClasses = '';
    contentContainerClasses = '';
    contentExtended: false;

    // Private properties
    private unsubscribe: Subscription[] = [];

    // private currentUserPermissions$: Observable<Permission[]>;

    constructor(private store: Store<AppState>,
                private layoutConfigService: LayoutConfigService,
                private menuConfigService: MenuConfigService,
                private pageConfigService: PageConfigService,
                private htmlClassService: HtmlClassService,
                private permissionsService: NgxPermissionsService) {
        this.loadRolesWithPermissions();

        // register configs by demos
        this.layoutConfigService.loadConfigs(new LayoutConfig().configs);
        this.menuConfigService.loadConfigs(new MenuConfig().configs);
        this.pageConfigService.loadConfigs(new PageConfig().configs);

        // setup element classes
        this.htmlClassService.setConfig(this.layoutConfigService.getConfig());

        const subscription = this.layoutConfigService.onConfigUpdated$.subscribe(layoutConfig => {
            // reset body class based on global and page level layout config, refer to html-class.service.ts
            document.body.className = '';
            this.htmlClassService.setConfig(layoutConfig);
        });
        this.unsubscribe.push(subscription);
    }

    ngOnInit(): void {
        const config = this.layoutConfigService.getConfig();
        // Load UI from Layout settings
        this.selfLayout = objectPath.get(config, 'self.layout');
        this.contentClasses = this.htmlClassService.getClasses('content', true).toString();
        this.contentContainerClasses = this.htmlClassService.getClasses('content_container', true).toString();
        this.contentExtended = objectPath.get(config, 'content.extended');

        // let the layout type change
        const subscription = this.layoutConfigService.onConfigUpdated$.subscribe(cfg => {
            setTimeout(() => {
                this.selfLayout = objectPath.get(cfg, 'self.layout');
            });
        });
        this.unsubscribe.push(subscription);
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
        this.permissionsService.flushPermissions();
    }

    loadRolesWithPermissions() {
        this.unsubscribe.push(
            this.store.pipe(
                select(currentUser)
            ).subscribe(user => {
                this.permissionsService.flushPermissions();
                permissions.forEach(permission => {
                    user.roles.forEach(userRole => {
                        if (find(permission.roles, (role) => role === userRole.id)) {
                            this.permissionsService.addPermission(permission.name);
                        }
                    });
                });
            })
        );
    }
}
