import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UserModel} from "../../../../core/security/_models/user.model";
import {UserChangePasswordComponentPresenter} from "./user-change-password.component.presenter";
import {UserChangePasswordComponentView} from "./user-change-password.component.view";

@Component({
  selector: 'kt-change-password',
  templateUrl: './user-change-password.component.html',
  providers: [UserChangePasswordComponentPresenter]
})
export class UserChangePasswordComponent implements UserChangePasswordComponentView, OnInit, OnDestroy {

  viewLoading: boolean = false;
  errorMessage: string;
  newPassword: string;
  repeatNewPassword: string;

  constructor(private presenter: UserChangePasswordComponentPresenter,
              private dialogRef: MatDialogRef<UserChangePasswordComponent>,
              @Inject(MAT_DIALOG_DATA) public user: UserModel) {
    this.presenter.view = this;
  }

  ngOnDestroy(): void {
  }

  ngOnInit(): void {
  }

  onPasswordChanged() {
    this.viewLoading = false;
    this.dialogRef.close(this.user);
  }

  showError(message: string) {
    this.viewLoading = false;
    this.errorMessage = message;
  }

  onSave() {
    if (!this.newPassword || this.newPassword === '' &&
      !this.repeatNewPassword && this.repeatNewPassword === '') {
      this.errorMessage = 'Debe ingresar la nueva contraseña y repetirla.'
      return;
    } else if (this.newPassword !== this.repeatNewPassword) {
      this.errorMessage = 'Ambas contraseñas deben ser iguales.'
      return;
    }
    this.viewLoading = true;
    this.presenter.changePassword(this.user.id, this.newPassword);
  }

  onCancel() {
    this.dialogRef.close();
  }

}
