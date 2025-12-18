import {Observable, Subscription} from "rxjs";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {map, startWith} from "rxjs/operators";
import {MatAutocompleteSelectedEvent} from "@angular/material/autocomplete";
import {RoleModel} from "../../../../core/security/_models/role.model";
import {UserFormComponentPresenter} from "./user-form.component.presenter";
import {UserFormComponentView} from "./user-form.component.view";
import {Component, OnDestroy, OnInit} from "@angular/core";
import {UserModel} from "../../../../core/security/_models/user.model";

@Component({
  selector: 'kt-user-form',
  templateUrl: './user-form.component.html',
  providers: [UserFormComponentPresenter]
})
export class UserFormComponent implements UserFormComponentView, OnInit, OnDestroy {

  private unsubscribe: Subscription[] = [];

  private userId: number;

  hasFormErrors: boolean = false;
  errorMessage: string;
  userForm: FormGroup;
  roles: RoleModel[] = [];
  user?: UserModel = new UserModel();

  filteredRoles: Observable<string[]>;

  constructor(private presenter: UserFormComponentPresenter,
              private activatedRoute: ActivatedRoute,
              private router: Router,
              private formBuilder: FormBuilder) {
    this.presenter.view = this;
    this.presenter.listAllRoles();
  }

  ngOnInit(): void {
    this.unsubscribe.push(
      this.activatedRoute.params.subscribe(params => {
        this.userId = params['id'];
        if (this.userId && this.userId > 0) {
          this.presenter.findUserById(this.userId);
        }
      })
    );
    this.initForm();
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach(sb => sb.unsubscribe());
  }

  onRolesRetrieved(roles: RoleModel[]) {
    this.roles = roles.filter(role => !role.forApp);
  }

  onUserRetrieved(user: UserModel) {
    this.user = Object.assign({}, user);

    this.form.id.setValue(this.user.id);
    this.form.name.setValue(this.user.name);
    this.form.email.setValue(this.user.email);
    this.form.mobilePhone.setValue(this.user.mobilePhone);
    this.form.documentType.setValue(this.user.documentType.toString());
    this.form.documentNumber.setValue(this.user.documentNumber);
    this.form.role.setValue(this.user.roles[0].name)
  }

  onUserSaved(user: UserModel) {
    this.router.navigate(['users']);
  }

  showError(message: string) {
    this.errorMessage = message;
  }

  get form() {
    return this.userForm.controls;
  }

  private initForm() {
    this.userForm = this.formBuilder.group({
      id: [this.user.id],
      name: [this.user.name, [Validators.required, Validators.maxLength(500)]],
      email: [this.user.email, Validators.required],
      mobilePhone: [this.user.mobilePhone, Validators.required],
      documentType: [this.user.documentType, Validators.required],
      documentNumber: [this.user.documentNumber, Validators.required],
      password: [''],
      role: ['', [Validators.required, Validators.maxLength(500)]]
    });

    this.filteredRoles = this.form.role.valueChanges
      .pipe(
        startWith(''),
        map(filter => this.filterRoles(filter))
      );
  }

  private filterRoles(filter: string): string[] {
    return this.roles
      .map(role => role.name)
      .filter(roleName =>
        roleName.toLowerCase().includes(filter.toLowerCase())
      );
  }

  private prepareUser(): UserModel {
    return {
      id: this.user.id,
      name: this.form.name.value,
      email: this.form.email.value,
      password: this.form.password.value,
      mobilePhone: this.form.mobilePhone.value,
      documentType: this.form.documentType.value,
      documentNumber: this.form.documentNumber.value,
      roles: this.user.roles
    } as UserModel;
  }

  onRoleChange(matAutocompleteSelectedEvent: MatAutocompleteSelectedEvent) {
    this.user.roles = [this.roles.find(role =>
      role.name === matAutocompleteSelectedEvent.option.value)];
  }

  save() {
    this.hasFormErrors = false;

    if (this.userForm.invalid) {
      Object.keys(this.form).forEach(controlName =>
        this.form[controlName].markAsTouched()
      );
      this.hasFormErrors = true;
      return;
    }

    this.errorMessage = null;

    const user = this.prepareUser();
    if (user.id && user.id > 0) {
      this.presenter.updateUser(user);
    } else {
      this.presenter.registerUser(user);
    }
  }

}
