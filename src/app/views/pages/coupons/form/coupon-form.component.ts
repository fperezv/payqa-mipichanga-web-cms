import {Component, OnDestroy, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {CouponFormComponentPresenter} from './coupon-form.component.presenter';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {CouponFormComponentView} from './coupon-form.component.view';
import {CouponModel} from '../../../../core/reserve/_models/coupon.model';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {MatAutocompleteSelectedEvent} from '@angular/material/autocomplete';
import {map, startWith} from 'rxjs/operators';
import * as moment from 'moment';

@Component({
    selector: 'kt-coupon-form',
    templateUrl: './coupon-form.component.html',
    providers: [CouponFormComponentPresenter]
})
export class CouponFormComponent implements CouponFormComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    actionLoading: boolean = false;
    hasFormErrors: boolean = false;
    today: Date = new Date();
    errorMessage: string;
    isSearchingFields: boolean = false;
    isForLocation: boolean = true;
    isForAmount: boolean = true;

    _filteredField: BehaviorSubject<FieldModel[]> = new BehaviorSubject<FieldModel[]>([]);
    filteredFields: Observable<FieldModel[]> = this._filteredField.asObservable();

    filteredLocations: Observable<string[]>;

    couponForm: FormGroup;
    locations: LocationModel[] = [];
    coupon?: CouponModel = new CouponModel();

    constructor(private presenter: CouponFormComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private formBuilder: FormBuilder) {
        this.presenter.view = this;
        // Load information for components
        this.presenter.listAllLocations();
    }

    ngOnInit(): void {
        this.initForm();
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onLocationsRetrieved(locations: LocationModel[]) {
        locations.forEach(location => {
            this.locations.push(location);
        });
    }

    onFieldsRetrieved(fields: FieldModel[]) {
        this.isSearchingFields = false;
        this._filteredField.next(fields);
    }

    onCouponRegistered(response: CouponModel) {
        this.router.navigate(['coupons']);
    }

    startLoading() {
        this.actionLoading = true;
    }

    endLoading() {
        this.actionLoading = false;
    }

    showError(message: string): void {
        this.errorMessage = message;
    }

    get form() {
        return this.couponForm.controls;
    }

    private locationKey(location: LocationModel): string {
        return `${location.name} - ${location.address}`
    }

    private initForm() {
        this.couponForm = this.formBuilder.group({
            name: ['', Validators.required],
            amount: [''],
            percentage: [''],
            startDate: ['', Validators.required],
            endDate: ['', Validators.required],
            location: [''],
            field: ['']
        });

        this.unsubscribe.push(
            this.form.field.valueChanges.subscribe((filter) => {
                this.isSearchingFields = true;
                this._filteredField.next([]);
                this.presenter.filterFields(filter);
            })
        );

        this.filteredLocations = this.form.location.valueChanges
            .pipe(
                startWith(''),
                map(filter => this.filterLocations(filter))
            );
    }

    private filterLocations(filter: string): string[] {
        return this.locations
            .map(location => this.locationKey(location))
            .filter(locationKey =>
                locationKey.toLowerCase().includes(filter.toLowerCase())
            );
    }

    private prepareCoupon(): CouponModel {
        return {
            name: this.form.name.value,
            location: this.isForLocation ? this.coupon.location : null,
            field: this.isForLocation ? null : this.coupon.field,
            amount: this.isForAmount ? this.form.amount.value : null,
            percentage: this.isForAmount ? null : this.form.percentage.value,
            startDate: moment((this.form.startDate.value as Date).getTime()).format('YYYY-MM-DD'),
            endDate: moment((this.form.endDate.value as Date).getTime()).format('YYYY-MM-DD')
        } as CouponModel;
    }

    onLocationChange(matAutocompleteSelectedEvent: MatAutocompleteSelectedEvent) {
        this.coupon.location = this.locations.find(location =>
            this.locationKey(location) === matAutocompleteSelectedEvent.option.value);
    }

    onFieldChange(event: MatAutocompleteSelectedEvent) {
        this.filteredFields.subscribe(fields => {
            if (event.source.id && fields.length > 0) {
                this.coupon.field = fields.find(field => field.id === Number(event.source.id));
            }
        })
    }

    save() {
        this.hasFormErrors = false;

        // Check form
        if (this.couponForm.invalid) {
            Object.keys(this.form).forEach(controlName =>
                this.form[controlName].markAsTouched()
            );
            this.hasFormErrors = true;
            return;
        }

        this.errorMessage = null;

        const field = this.prepareCoupon();
        this.presenter.registerCoupon(field);
    }

}
