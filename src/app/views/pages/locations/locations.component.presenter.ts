import {Injectable} from '@angular/core';
import {LocationsComponentView} from './locations.component.view';
import {LocationService} from '../../../core/data-access/_services/location.service';
import {AppState} from '../../../core/reducers';
import {Store} from '@ngrx/store';
import {LocationModel} from '../../../core/data-access/_models/location.model';

@Injectable()
export class LocationsComponentPresenter {

    view: LocationsComponentView;

    constructor(private store: Store<AppState>,
                private locationService: LocationService) {
    }

    copyLocation(location: LocationModel) {
        this.view.startLoading();
        this.locationService.register(location, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onLocationCopied(response);
            },
            onError(message: string) {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    deleteLocation(id: number) {
        this.view.startLoading();
        this.locationService.delete(id, {
            onNotFound: () => {
                this.view.endLoading();
                this.view.onLocationDeleted(id);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

}
