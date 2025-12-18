import {Component, OnDestroy, OnInit} from '@angular/core';
import {FieldFormComponentPresenter} from './field-form.component.presenter';
import {FieldFormComponentView} from './field-form.component.view';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {map, startWith} from 'rxjs/operators';
import {MatAutocompleteSelectedEvent} from '@angular/material/autocomplete';
import {ActivatedRoute, Router} from '@angular/router';
import {DivisionModel} from '../../../../core/data-access/_models/division.model';
import {ScheduleModel} from '../../../../core/data-access/_models/schedule.model';
import {mainSchedule, ScheduleItem} from '../schedule-item';
import {MaterialModel} from '../../../../core/data-access/_models/material.model';
import {COFFEE_EXTRA, ExtraModel, PARKING_EXTRA, SHOWERS_EXTRA} from '../../../../core/data-access/_models/extra.model';
import {TypesUtilsService} from '../../../../core/_base/utils';
import {MatSlideToggleChange} from '@angular/material/slide-toggle';
import {CropperComponent} from '../../../partials/content/general';
import {MatDialog} from '@angular/material/dialog';
import * as moment from 'moment';
import {DividedInfoComponent} from '../divided-info/divided-info.component';

const NO_IMAGE_PATH = 'assets/img/default/no-image.png';

@Component({
    selector: 'kt-field-form',
    templateUrl: './field-form.component.html',
    providers: [FieldFormComponentPresenter]
})
export class FieldFormComponent implements FieldFormComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    private fieldId: number;

    _fieldPresentationPhoto = new BehaviorSubject<string>(NO_IMAGE_PATH);
    fieldPresentationPhoto = this._fieldPresentationPhoto.asObservable();

    actionLoading: boolean = false;
    hasFormErrors: boolean = false;
    errorMessage: string;

    today: Date = moment().add(1, 'days').toDate();
    canDivided: boolean = false;
    eraser: boolean = false;
    isPhotoModified: boolean = false;
    isScheduleModified: boolean = false;
    includesNightPricePerHour: boolean = false;

    fieldForm: FormGroup;
    locations: LocationModel[] = [];
    divisions: DivisionModel[] = [];
    materials: MaterialModel[] = [];
    initialSchedule: ScheduleModel[] = [];
    schedule: ScheduleModel[] = [];
    field?: FieldModel = new FieldModel();

    filteredLocations: Observable<string[]>;
    scheduleItems = mainSchedule;
    nightHours: any[] = [
        {hour: 18, displayHour: '6:00 pm'},
        {hour: 19, displayHour: '7:00 pm'},
        {hour: 20, displayHour: '8:00 pm'},
        {hour: 21, displayHour: '9:00 pm'},
        {hour: 22, displayHour: '10:00 pm'},
        {hour: 23, displayHour: '11:00 pm'}
    ];

    constructor(private presenter: FieldFormComponentPresenter,
                private activatedRoute: ActivatedRoute,
                private router: Router,
                private dialog: MatDialog,
                private formBuilder: FormBuilder,
                private typesUtilsService: TypesUtilsService) {
        this.presenter.view = this;
        // Load information for components
        this.presenter.listAllLocations();
        this.presenter.listAllDivisions();
        this.presenter.listAllMaterials();
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
        this._fieldPresentationPhoto.complete();
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            this.activatedRoute.params.subscribe(params => {
                this.fieldId = params.id;
                if (this.fieldId && this.fieldId > 0) {
                    this.presenter.findFieldById(this.fieldId);
                }
            })
        );
        this.initForm();
    }

    onLocationsRetrieved(locations: LocationModel[]) {
        locations.forEach(location => {
            this.locations.push(location);
        });
    }

    onDivisionsRetrieved(divisions: DivisionModel[]) {
        divisions.forEach(division => {
            this.divisions.push(division);
        })
    }

    onMaterialsRetrieved(materials: MaterialModel[]) {
        materials.forEach(material => {
            this.materials.push(material);
        })
    }

    onFieldAvailable(field: FieldModel) {
        this.presenter.updateField(this.prepareField(), this.isPhotoModified, true);
    }

    onFieldRetrieved(field: FieldModel) {
        this.field = Object.assign({}, field);

        this.form.id.setValue(this.field.id);
        this.form.name.setValue(this.field.name);
        this.form.location.setValue(this.locationKey(field.location));
        this.form.division.setValue(this.field.division.id);
        this.form.material.setValue(this.field.material.id);
        this.form.pricePerHour.setValue(this.field.pricePerHour);
        this.form.nightStartHour.setValue(this.typesUtilsService.dateToHour(this.field.nightStartHour));
        this.form.nightPricePerHour.setValue(this.field.nightPricePerHour);
        this.form.active.setValue(this.field.active);
        this.form.publicationDate.setValue(this.field.publicationDate != null ? new Date(this.field.publicationDate) : null);

        this.canDivided = this.field.canDivided;
        this.eraser = !this.field.active;

        this.includesNightPricePerHour = this.field.nightStartHour !== null && this.field.nightStartHour !== undefined &&
            this.field.nightPricePerHour !== null && this.field.nightPricePerHour !== undefined;
        this._fieldPresentationPhoto.next(field.photo ? `data:image/png;base64,${field.photo}` : NO_IMAGE_PATH);

        this.form.coffee.setValue(field.extras.find(extra => extra.name === COFFEE_EXTRA).value);
        this.form.showers.setValue(field.extras.find(extra => extra.name === SHOWERS_EXTRA).value);
        this.form.parking.setValue(field.extras.find(extra => extra.name === PARKING_EXTRA).value);

        if (this.field.schedule.length > 0) {
            this.scheduleItems.forEach(item => {
                let isChecked = false;
                this.field.schedule.forEach(scheduleItem => {
                    if (this.typesUtilsService.dateToHour(scheduleItem.startHour) === item.startHour) {
                        isChecked = true;
                        const existentScheduleItem = {
                            startHour: item.startHour,
                            endHour: item.endHour
                        } as ScheduleModel;
                        console.log(`Existent schedule: ${JSON.stringify(existentScheduleItem)}`);
                        this.initialSchedule.push(existentScheduleItem);
                        this.schedule.push(existentScheduleItem);
                        return;
                    }
                });
                item.checked = isChecked;
            })
        }
    }

    onFieldSaved(field: FieldModel) {
        this.router.navigate(['fields']);
    }

    startLoading() {
        this.actionLoading = true;
    }

    endLoading() {
        this.actionLoading = false;
    }

    showError(message: string) {
        this.errorMessage = message;
    }

    get form() {
        return this.fieldForm.controls;
    }

    private locationKey(location: LocationModel): string {
        return `${location.name} - ${location.address}`
    }

    private initForm() {
        this.fieldForm = this.formBuilder.group({
            id: [this.field.id],
            name: [this.field.name, Validators.required],
            location: ['', Validators.required],
            division: [null, Validators.required],
            material: ['', Validators.required],
            pricePerHour: [null, Validators.required],
            nightPricePerHour: [null],
            nightStartHour: [],
            divisions: [null],
            divisionsCount: [null],
            parking: [null],
            showers: [null],
            coffee: [null],
            active: [this.field.active],
            publicationDate: [this.field.publicationDate]
        });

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

    private prepareField(): FieldModel {
        let divisions = [];
        if (this.canDivided) {
            for (let i = 0; i < this.form.divisionsCount.value; i++) {
                divisions.push(this.form.divisions.value);
            }
        } else {
            divisions = null
        }
        return {
            id: this.field.id,
            name: this.form.name.value,
            location: this.field.location,
            division: {id: this.form.division.value} as DivisionModel,
            material: {id: this.form.material.value} as MaterialModel,
            pricePerHour: this.form.pricePerHour.value,
            photo: this.field.photo,
            nightPricePerHour: this.form.nightPricePerHour.value,
            nightStartHour: this.form.nightStartHour.value,
            canDivided: this.canDivided,
            divisions: this.canDivided ? divisions.map(id => {
                return {id} as DivisionModel
            }) : null,
            active: !this.eraser,
            publicationDate: this.eraser && this.form.publicationDate.value ? (this.form.publicationDate.value as Date).getTime() : null,
            schedule: this.schedule.map(item => {
                return {
                    date: new Date().getTime(),
                    startHour: item.startHour,
                    endHour: item.endHour
                } as ScheduleModel
            }),
            extras: [
                {
                    name: COFFEE_EXTRA,
                    value: this.form.coffee.value || 0
                } as ExtraModel,
                {
                    name: PARKING_EXTRA,
                    value: this.form.parking.value || 0
                } as ExtraModel,
                {
                    name: SHOWERS_EXTRA,
                    value: this.form.showers.value || 0
                } as ExtraModel
            ]
        } as FieldModel;
    }

    private updateField(field: FieldModel) {
        if (JSON.stringify(this.initialSchedule) !== JSON.stringify(this.schedule)) {
            // Check availability for hours that are not present in new schedule
            // according to initial schedule
            const hoursToRemove: number[] = this.initialSchedule.filter(initialScheduleItem =>
                this.schedule
                    .filter(scheduleItem => initialScheduleItem.startHour === scheduleItem.startHour)
                    .length === 0
            ).map(scheduleItem => scheduleItem.startHour);
            if (hoursToRemove.length > 0) {
                this.presenter.checkAvailability(field.id, hoursToRemove);
            } else {
                this.presenter.updateField(field, this.isPhotoModified, true);
            }
        } else {
            this.presenter.updateField(field, this.isPhotoModified);
        }
    }

    onLocationChange(matAutocompleteSelectedEvent: MatAutocompleteSelectedEvent) {
        this.field.location = this.locations.find(location =>
            this.locationKey(location) === matAutocompleteSelectedEvent.option.value);
    }

    onScheduleToggle(scheduleItem: ScheduleItem, matSlideToggleChange: MatSlideToggleChange) {
        if (matSlideToggleChange.checked) {
            this.schedule.push({
                startHour: scheduleItem.startHour,
                endHour: scheduleItem.endHour
            } as ScheduleModel)
        } else {
            let existsItem = false;
            this.schedule.forEach(item => {
                if (item.startHour === scheduleItem.startHour)
                    existsItem = true;
            });

            if (existsItem) {
                const index = this.schedule.findIndex(item => item.startHour === scheduleItem.startHour)
                this.schedule.splice(index, 1);
            }
        }
        console.log(`Schedule after toggle: ${JSON.stringify(this.schedule)}`);
    }

    showInfoAboutCanDivided() {
        const dialog = this.dialog.open(DividedInfoComponent, {
            width: '600px'
        });
        dialog.afterClosed().subscribe(result => {
            // TODO: some action after closed
        });
    }

    showCropper(image: any) {
        const dialog = this.dialog.open(CropperComponent, {
            width: '300px',
            data: {
                image,
                ratio: 4 / 4
            }
        });
        dialog.afterClosed().subscribe(result => {
            if (result) {
                this.isPhotoModified = true;
                this.field.photo = result;
                this._fieldPresentationPhoto.next(result);
            }
        })
    }

    save() {
        this.hasFormErrors = false;

        // Check form
        if (this.fieldForm.invalid) {
            Object.keys(this.form).forEach(controlName =>
                this.form[controlName].markAsTouched()
            );
            this.hasFormErrors = true;
            return;
        }

        // Check sub divisions
        if (this.canDivided) {
            if (!this.form.divisions.value || !this.form.divisionsCount.value) {
                this.errorMessage = 'Si la cancha puede ser dividida, debe ingresar la división y cantidad de divisiones que esta puede tener.';
                return;
            } else {
                const mainDivision = this.divisions.filter(division => division.id === this.form.division.value)[0];
                const subDivision = this.divisions.filter(division => division.id === this.form.divisions.value)[0];
                if (mainDivision.quantity <= subDivision.quantity) {
                    this.errorMessage = 'La división de la cancha no puede ser mayor o igual a la cantidad de jugadores inicial.';
                    return;
                }
            }
        }

        // Check night price
        if (this.includesNightPricePerHour &&
            (!this.form.nightPricePerHour.value || !this.form.nightStartHour.value)) {
            this.errorMessage = 'Si la cancha incluye horario nocturno, los campos hora inicial y tarifa nocturna son obligatorios';
            return;
        }

        // Check schedule
        if (this.schedule.length === 0) {
            this.errorMessage = 'Debe seleccionar al menos una hora para el horario de la cancha';
            return;
        }

        this.errorMessage = null;

        const field = this.prepareField();
        if (field.id && field.id > 0) {
            this.updateField(field);
        } else {
            this.presenter.registerField(field);
        }
    }

}
