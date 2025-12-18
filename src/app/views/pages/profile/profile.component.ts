import {Component, OnDestroy, OnInit} from "@angular/core";
import {ProfileComponentView} from "./profile.component.view";
import {ProfileComponentPresenter} from "./profile.component.presenter";
import {environment} from "../../../../environments/environment";
import {UserModel} from "../../../core/security/_models/user.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {RoleModel} from "../../../core/security/_models/role.model";
import {Observable} from "rxjs";
import {map, startWith} from "rxjs/operators";
import {MatAutocompleteSelectedEvent} from "@angular/material/autocomplete";
import {LayoutUtilsService, MessageType} from "../../../core/_base/utils/layout-utils.service";

@Component({
  selector: 'kt-profile',
  templateUrl: './profile.component.html',
  providers: [ProfileComponentPresenter]
})
export class ProfileComponent implements ProfileComponentView, OnInit, OnDestroy {

  hasFormErrors: boolean = false;
  errorMessage: string;
  userForm: FormGroup;
  roles: RoleModel[] = [];
  user: UserModel;

  filteredRoles: Observable<string[]>;

  constructor(private presenter: ProfileComponentPresenter,
              private formBuilder: FormBuilder,
              private layoutUtilsService: LayoutUtilsService) {
    this.presenter.view = this;
    this.presenter.listAllRoles();
  }

  ngOnDestroy(): void {
  }

  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem(environment.authTokenKey)) as UserModel;
    this.initForm();
  }

  onRolesRetrieved(roles: RoleModel[]) {
    this.roles = roles.filter(role => !role.forApp);
  }

  onUserSaved(user: UserModel) {
    localStorage.setItem(environment.authTokenKey, JSON.stringify(user));
    this.layoutUtilsService.showActionNotification('Su información fue actualizada correctamente', MessageType.Update)
  }

  showError(message: string) {
  }

  get form() {
    return this.userForm.controls;
  }

  private initForm() {
    this.userForm = this.formBuilder.group({
      id: [this.user.id],
      name: [this.user.name, [Validators.required, Validators.maxLength(500)]],
      email: [this.user.email, Validators.required],
      role: [this.user.roles[0].name, [Validators.required, Validators.maxLength(500)]]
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
    this.presenter.updateUser(user);
  }

}
