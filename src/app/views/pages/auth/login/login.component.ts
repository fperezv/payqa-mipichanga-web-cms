// Angular
import {ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
// RxJS
import {Observable, Subject} from 'rxjs';
// Translate
import {TranslateService} from '@ngx-translate/core';
// Store
import {Store} from '@ngrx/store';
import {AppState} from '../../../../core/reducers';
// Auth
import {AuthNoticeService, Login} from '../../../../core/auth';
import {LoginComponentView} from './login.component.view';
import {UserModel} from '../../../../core/security/_models/user.model';
import {LoginComponentPresenter} from './login.component.presenter';
import {environment} from '../../../../../environments/environment';

@Component({
    selector: 'kt-login',
    templateUrl: './login.component.html',
    encapsulation: ViewEncapsulation.None,
    providers: [LoginComponentPresenter]
})
export class LoginComponent implements LoginComponentView, OnInit, OnDestroy {
    // Public params
    loginForm: FormGroup;
    loading = false;
    isLoggedIn$: Observable<boolean>;
    errors: any = [];

    private unsubscribe: Subject<any>;

    private returnUrl: any;

    constructor(
        private presenter: LoginComponentPresenter,
        private router: Router,
        private authNoticeService: AuthNoticeService,
        private translate: TranslateService,
        private store: Store<AppState>,
        private formBuilder: FormBuilder,
        private cdr: ChangeDetectorRef,
        private route: ActivatedRoute
    ) {
        this.presenter.view = this;
        this.unsubscribe = new Subject();
    }

    ngOnInit(): void {
        this.initLoginForm();
        this.checkSession();
    }

    ngOnDestroy(): void {
        this.authNoticeService.setNotice(null);
        this.unsubscribe.next();
        this.unsubscribe.complete();
        this.loading = false;
    }

    onLoginAccepted(user: UserModel) {
        this.loading = false;
        this.store.dispatch(new Login({user: user}));
        this.router.navigateByUrl('/home');
    }

    showError(message: string) {
        this.loading = false;
        this.authNoticeService.setNotice(message, 'danger');
    }

    get form() {
        return this.loginForm.controls;
    }

    private initLoginForm() {
        // demo message to show
        if (!this.authNoticeService.onNoticeChanged$.getValue()) {
            this.authNoticeService.setNotice(
                'Para poder ingresar al sistema, debe contar con una cuenta creada por el administrador',
                'info'
            );
        }

        this.loginForm = this.formBuilder.group({
            email: [
                '',
                Validators.compose([
                        Validators.required,
                        Validators.email,
                        Validators.minLength(3),
                        Validators.maxLength(320)
                    ]
                )
            ],
            password: [
                '',
                Validators.compose([
                        Validators.required,
                        Validators.minLength(3),
                        Validators.maxLength(100)
                    ]
                )
            ]
        });
    }

    private checkSession() {
        if (localStorage.getItem(environment.authTokenKey)) {
            this.router.navigateByUrl('/home');
        }
    }

    submit() {
        const controls = this.loginForm.controls;
        /** check form */
        if (this.loginForm.invalid) {
            Object.keys(controls).forEach(controlName =>
                controls[controlName].markAsTouched()
            );
            return;
        }

        this.loading = true;

        this.presenter.login(
            this.form.email.value,
            this.form.password.value
        );

        /*
        const authData = {
          email: controls.email.value,
          password: controls.password.value
        };
        this.auth
          .login(authData.email, authData.password)
          .pipe(
            tap(user => {
              if (user) {
                this.store.dispatch(new Login({authToken: user.accessToken}));
                this.router.navigateByUrl(this.returnUrl); // Main page
              } else {
                this.authNoticeService.setNotice('', 'danger');
              }
            }),
            takeUntil(this.unsubscribe),
            finalize(() => {
              this.loading = false;
              this.cdr.markForCheck();
            })
          )
          .subscribe();
         */
    }

    isControlHasError(controlName: string, validationType: string): boolean {
        const control = this.loginForm.controls[controlName];
        if (!control) {
            return false;
        }
        return control.hasError(validationType) && (control.dirty || control.touched);
    }

}
