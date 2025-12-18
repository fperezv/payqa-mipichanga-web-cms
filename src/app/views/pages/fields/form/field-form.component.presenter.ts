import {FieldService} from '../../../../core/data-access/_services/field.service';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {FieldFormComponentView} from './field-form.component.view';
import {DivisionService} from '../../../../core/data-access/_services/division.service';
import {MaterialService} from '../../../../core/data-access/_services/material.service';
import {LocationService} from '../../../../core/data-access/_services/location.service';
import {Injectable} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {UserModel} from '../../../../core/security/_models/user.model';
import {currentUser} from '../../../../core/auth';
import {isAdministrator} from '../../../../core/auth/_ngrx/auth.selectors';

@Injectable()
export class FieldFormComponentPresenter {

    view: FieldFormComponentView;
    sessionUser: UserModel;

    constructor(private store: Store,
                private locationService: LocationService,
                private divisionService: DivisionService,
                private materialService: MaterialService,
                private fieldService: FieldService) {
        this.store.pipe(
            select(currentUser)
        ).subscribe(user => this.sessionUser = user);
    }

    listAllLocations() {
        this.store.pipe(select(isAdministrator)).subscribe(result => {
            this.locationService.listAll(result ? null : this.sessionUser.id, {
                onSuccess: response => {
                    this.view.onLocationsRetrieved(response.items);
                },
                onError: (message: string) => {
                    this.view.showError(message);
                }
            })
        });
    }

    listAllDivisions() {
        this.divisionService.listAll({
            onSuccess: response => {
                this.view.onDivisionsRetrieved(response.items);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

    listAllMaterials() {
        this.materialService.listAll({
            onSuccess: response => {
                this.view.onMaterialsRetrieved(response.items);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

    findFieldById(id: number) {
        this.view.startLoading();
        this.fieldService.findById(id, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onFieldRetrieved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    checkAvailability(id: number, hours: number[]) {
        this.view.startLoading();
        this.fieldService.availability(id, hours, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onFieldAvailable(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    registerField(field: FieldModel) {
        field.createUserId = this.sessionUser.id;

        this.view.startLoading();
        this.fieldService.register(field, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onFieldSaved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    updateField(field: FieldModel, isPhotoModified: boolean, isScheduleModified: boolean = false) {
        field.updateUserId = this.sessionUser.id;

        this.view.startLoading();
        this.fieldService.update(field, isPhotoModified, isScheduleModified, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onFieldSaved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

}
