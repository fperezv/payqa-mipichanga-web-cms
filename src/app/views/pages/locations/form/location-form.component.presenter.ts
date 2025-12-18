import {Injectable} from '@angular/core';
import {LocationService} from '../../../../core/data-access/_services/location.service';
import {LocationFormComponentView} from './location-form.component.view';
import {DistrictService} from '../../../../core/data-access/_services/district.service';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {select, Store} from '@ngrx/store';
import {AppState} from '../../../../core/reducers';
import {UserModel} from '../../../../core/security/_models/user.model';
import {currentUser} from '../../../../core/auth';

@Injectable()
export class LocationFormComponentPresenter {

    view: LocationFormComponentView;
    sessionUser: UserModel;

    constructor(public store: Store<AppState>,
                private locationService: LocationService,
                private districtService: DistrictService) {
        this.store.pipe(
            select(currentUser)
        ).subscribe(user => this.sessionUser = user);
    }

    listAllDistricts() {
        this.districtService.listAll({
            onSuccess: response => {
                this.view.onDistrictsRetrieved(response.items);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

    findLocationById(id: number) {
        this.view.startLoading();
        this.locationService.findById(id, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onLocationRetrieved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    registerLocation(location: LocationModel) {
        location.createUserId = this.sessionUser.id;

        this.view.startLoading();
        this.locationService.register(location, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onLocationSaved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    updateLocation(location: LocationModel) {
        location.updateUserId = this.sessionUser.id;

        this.view.startLoading();
        this.locationService.update(location, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onLocationSaved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

}
