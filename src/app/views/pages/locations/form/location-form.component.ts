import {ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {LocationFormComponentPresenter} from './location-form.component.presenter';
import {LocationFormComponentView} from './location-form.component.view';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {DistrictModel} from '../../../../core/data-access/_models/district.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {map, startWith} from 'rxjs/operators';
import {MatAutocompleteSelectedEvent} from '@angular/material/autocomplete';
import {GoogleMap} from '@angular/google-maps';
import {MapMarker} from '../../../../core/_base/_models/map-marker.model';
import * as moment from 'moment';

@Component({
    selector: 'kt-location-form',
    templateUrl: './location-form.component.html',
    providers: [LocationFormComponentPresenter],
    changeDetection: ChangeDetectionStrategy.Default
})
export class LocationFormComponent implements LocationFormComponentView, OnInit, OnDestroy {

    @ViewChild(GoogleMap, {static: false}) map: GoogleMap;

    private unsubscribe: Subscription[] = [];

    private locationId: number;

    actionLoading: boolean;
    hasFormErrors: boolean = false;
    errorMessage: string;
    today: Date = moment().add(1, 'days').toDate();
    eraser: boolean = false;

    initialZoom = 9;
    initialCenter = {lat: -11.8685213, lng: -76.6570204};
    initialOptions = {streetViewControl: false};

    filteredDistricts: Observable<string[]>;

    locationForm: FormGroup;
    districts: DistrictModel[] = [];
    markers: MapMarker[] = [];
    location?: LocationModel = new LocationModel();

    constructor(private presenter: LocationFormComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private formBuilder: FormBuilder) {
        this.presenter.view = this;
        this.presenter.listAllDistricts();
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            // Param read from url
            this.activatedRoute.params.subscribe(params => {
                this.locationId = params.id;
                if (this.locationId && this.locationId > 0) {
                    this.presenter.findLocationById(this.locationId);
                }
            })
        );
        this.initForm();
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onDistrictsRetrieved(districts: DistrictModel[]) {
        this.districts = districts;
    }

    onLocationRetrieved(location: LocationModel) {
        this.location = Object.assign({}, location);

        this.form.id.setValue(location.id);
        this.form.name.setValue(location.name);
        this.form.district.setValue(location.district.name);
        this.form.address.setValue(location.address);
        this.form.active.setValue(location.active);
        this.form.publicationDate.setValue(location.publicationDate != null ? new Date(location.publicationDate) : null);

        this.initialZoom = 16;
        this.initialCenter = {lat: location.latitude, lng: location.longitude};
        this.markers.push({
            position: {
                lat: location.latitude,
                lng: location.longitude
            }
        })

        this.eraser = !location.active;
    }

    onLocationSaved(location: LocationModel) {
        this.router.navigate(['locations']);
    }

    startLoading(): void {
        this.actionLoading = true;
    }

    endLoading(): void {
        this.actionLoading = false;
    }

    showError(message: string) {
        this.errorMessage = message;
    }

    get form() {
        return this.locationForm.controls;
    }

    private initForm() {
        this.locationForm = this.formBuilder.group({
            id: [this.location.id],
            name: [this.location.name, [Validators.required, Validators.maxLength(500)]],
            district: [this.location.district, Validators.required],
            address: [this.location.address, [Validators.required, Validators.maxLength(500)]],
            active: [this.location.active],
            publicationDate: [this.location.publicationDate]
        });

        this.filteredDistricts = this.form.district.valueChanges
            .pipe(
                startWith(''),
                map(filter => this.filterDistricts(filter))
            );
    }

    private filterDistricts(filter: string): string[] {
        console.log(this.districts);
        return this.districts
            .map(district => district.name)
            .filter(districtName => {
                    console.log(districtName);
                    return districtName.toLowerCase().includes(filter.toLowerCase())
                }
            );
    }

    private prepareLocation(): LocationModel {
        return {
            id: this.location.id,
            name: this.form.name.value,
            district: this.location.district,
            address: this.form.address.value,
            latitude: this.markers.length > 0 ? this.markers[0].position.lat : null,
            longitude: this.markers.length > 0 ? this.markers[0].position.lng : null,
            active: !this.eraser,
            publicationDate: this.eraser && this.form.publicationDate.value ? (this.form.publicationDate.value as Date).getTime() : null
        } as LocationModel;
    }

    onDistrictChange(matAutocompleteSelectedEvent: MatAutocompleteSelectedEvent) {
        this.location.district = this.districts.find(district =>
            district.name === matAutocompleteSelectedEvent.option.value);
    }

    onMapClicked(mouseEvent: google.maps.MouseEvent) {
        this.markers = [];
        this.markers.push({
            position: {
                lat: mouseEvent.latLng.lat(),
                lng: mouseEvent.latLng.lng()
            }
        })
    }

    save() {
        this.hasFormErrors = false;

        if (this.locationForm.invalid) {
            Object.keys(this.form).forEach(controlName =>
                this.form[controlName].markAsTouched()
            );
            this.hasFormErrors = true;
            return;
        }

        const location = this.prepareLocation();
        if (location.id && location.id > 0) {
            this.presenter.updateLocation(location);
        } else {
            this.presenter.registerLocation(location);
        }
    }

}
