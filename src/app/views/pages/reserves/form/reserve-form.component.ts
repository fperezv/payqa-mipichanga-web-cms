import {Component, OnDestroy, OnInit} from '@angular/core';
import {ReserveFormComponentPresenter} from './reserve-form.component.presenter';
import {ReserveFormComponentView} from './reserve-form.component.view';
import {mainSchedule, ScheduleItem} from '../../fields/schedule-item';
import {MatDialog} from '@angular/material/dialog';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {TypesUtilsService} from '../../../../core/_base/utils';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {ReserveModel} from '../../../../core/reserve/_models/reserve.model';
import {MatSlideToggleChange} from '@angular/material/slide-toggle';
import {ScheduleModel} from '../../../../core/data-access/_models/schedule.model';
import {MatAutocompleteSelectedEvent} from '@angular/material/autocomplete/autocomplete';
import {ReserveDetailModel} from '../../../../core/reserve/_models/reserve-detail.model';
import * as moment from 'moment';
import {Router} from '@angular/router';

@Component({
    selector: 'kt-reserve-form',
    templateUrl: './reserve-form.component.html',
    providers: [ReserveFormComponentPresenter]
})
export class ReserveFormComponent implements ReserveFormComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    hasFormErrors: boolean = false;
    errorMessage: string;
    today: Date = new Date();
    selectedField: FieldModel;
    reserveForm: FormGroup;
    hours: ScheduleModel[] = [];
    fields: FieldModel[] = [];
    isSearchingFields: boolean = false;
    reserve: ReserveModel = new ReserveModel();

    _filteredField: BehaviorSubject<FieldModel[]> = new BehaviorSubject<FieldModel[]>([]);
    filteredFields: Observable<FieldModel[]> = this._filteredField.asObservable();
    scheduleItems = mainSchedule;

    constructor(private presenter: ReserveFormComponentPresenter,
                private dialog: MatDialog,
                private formBuilder: FormBuilder,
                private router: Router,
                private typesUtilsService: TypesUtilsService) {
        this.presenter.view = this;
    }

    ngOnInit(): void {
        this.initForm();
    }

    ngOnDestroy() {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
        this._filteredField.complete();
    }

    onFieldsRetrieved(fields: FieldModel[]) {
        this.isSearchingFields = false;
        this._filteredField.next(fields);
    }

    onReserveSaved(reserve: ReserveModel) {
        this.router.navigate(['reserves']);
    }

    showError(message: string) {
        this.errorMessage = message;
    }

    get form() {
        return this.reserveForm.controls;
    }

    private initForm() {
        this.reserveForm = this.formBuilder.group({
            field: ['', Validators.required],
            date: ['', Validators.required],
            price: ['', Validators.required],
            customer: ['', Validators.required],
            status: ['1', Validators.required]
        });

        this.unsubscribe.push(
            this.form.field.valueChanges.subscribe((filter) => {
                this.isSearchingFields = true;
                this._filteredField.next([]);
                this.presenter.filterFields(filter);
            })
        );
    }

    private calculatePrice() {
        if (this.hours && this.selectedField) {
            let fieldPrice: number;
            if (this.selectedField.nightStartHour) {
                const nightStartHour = Number(this.typesUtilsService.dateToHour(this.selectedField.nightStartHour));
                const nightHours = this.hours.filter(hour => hour.startHour >= nightStartHour).length;
                const earlyHours = this.hours.filter(hour => hour.startHour < nightStartHour).length;
                fieldPrice = (nightHours * this.selectedField.nightPricePerHour) + (earlyHours * this.selectedField.pricePerHour);
            } else {
                fieldPrice = this.hours.length * this.selectedField.pricePerHour;
            }
            this.form.price.setValue(fieldPrice);
        }
    }

    private prepareReserve(): ReserveModel {
        return {
            field: this.selectedField,
            date: moment((this.form.date.value as Date).getTime()).format('YYYY-MM-DD'),
            price: this.form.price.value,
            customer: { name: this.form.customer.value },
            status: this.form.status.value,
            detail: this.hours.map(hour => (
                {
                    startHour: hour.startHour,
                    endHour: hour.endHour
                } as ReserveDetailModel
            ))
        } as ReserveModel;
    }

    onFieldChange(event: MatAutocompleteSelectedEvent) {
        this.filteredFields.subscribe(fields => {
            if (event.source.id && fields.length > 0) {
                this.selectedField = fields.find(field => field.id === Number(event.source.id));
                this.calculatePrice();
            }
        })
    }

    onScheduleToggle(scheduleItem: ScheduleItem, matSlideToggleChange: MatSlideToggleChange) {
        if (matSlideToggleChange.checked) {
            this.hours.push({
                startHour: scheduleItem.startHour,
                endHour: scheduleItem.endHour
            } as ScheduleModel)
        } else {
            let existsItem = false;
            this.hours.forEach(item => {
                if (item.startHour === scheduleItem.startHour)
                    existsItem = true;
            });

            if (existsItem) {
                const index = this.hours.findIndex(item => item.startHour === scheduleItem.startHour)
                this.hours.splice(index, 1);
            }
        }
        this.calculatePrice();
    }

    save() {
        this.hasFormErrors = false;

        if (this.reserveForm.invalid) {
            Object.keys(this.form).forEach(controlName =>
                this.form[controlName].markAsTouched()
            );
            this.hasFormErrors = true;
            return;
        }

        if (this.hours.length === 0) {
            this.errorMessage = 'Debe seleccionar al menos una hora para registrar la reserva';
            return;
        }

        this.errorMessage = null;

        this.presenter.registerReserve(this.prepareReserve());
    }

}
