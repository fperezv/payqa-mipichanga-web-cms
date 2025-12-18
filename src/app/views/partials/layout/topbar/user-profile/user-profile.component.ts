// Angular
import {Component, OnInit} from '@angular/core';
// RxJS
// NGRX
import {Store} from '@ngrx/store';
// State
import {AppState} from '../../../../../core/reducers';
import {Logout} from '../../../../../core/auth';
import {UserModel} from "../../../../../core/security/_models/user.model";
import {environment} from "../../../../../../environments/environment";
import {UserChangePasswordComponent} from "../../../../pages/users/change-password/user-change-password.component";
import {LayoutUtilsService, MessageType} from "../../../../../core/_base/utils/layout-utils.service";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'kt-user-profile',
  templateUrl: './user-profile.component.html',
})
export class UserProfileComponent implements OnInit {

  user: UserModel;

  constructor(private store: Store<AppState>,
              private dialog: MatDialog,
              private layoutUtilsService: LayoutUtilsService) {
  }

  ngOnInit(): void {
    this.user = JSON.parse(localStorage.getItem(environment.authTokenKey)) as UserModel;
  }

  changePassword() {
    const dialog = this.dialog.open(UserChangePasswordComponent, {
      width: '300px',
      data: this.user
    });
    dialog.afterClosed().subscribe(result => {
      if (result) {
        this.layoutUtilsService.showActionNotification('La contraseña fue cambiada correctamente', MessageType.Update)
      }
    })
  }

  logout() {
    this.store.dispatch(new Logout());
  }

}
