import {CalendarComponentView} from './calendar.component.view';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {CalendarOptions, DateSelectArg, EventClickArg, FullCalendarComponent} from '@fullcalendar/angular/public_api';
import {ScheduleModel} from '../../../../core/data-access/_models/schedule.model';
import {CalendarComponentPresenter} from './calendar.component.presenter';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {MatOptionSelectionChange} from '@angular/material/core';
import {LayoutUtilsService, MessageType} from '../../../../core/_base/utils/layout-utils.service';
import esLocale from '@fullcalendar/core/locales/es';
import * as calendarEvent from './calendar-event';
import * as moment from 'moment';
import {ReserveDetailComponent} from './reserve-detail/reserve-detail.component';
import {ReserveModel} from '../../../../core/reserve/_models/reserve.model';

@Component({
    selector: 'kt-lock-calendar',
    templateUrl: './calendar.component.html',
    providers: [CalendarComponentPresenter]
})
export class CalendarComponent implements CalendarComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    @ViewChild('calendar') calendar: FullCalendarComponent;

    actionLoading: boolean = false;
    isSearchingFields: boolean = false;
    filterForField: string = '';
    selectedFieldId: number;
    selectedFieldDescription: string;

    _filteredField: BehaviorSubject<FieldModel[]> = new BehaviorSubject<FieldModel[]>([]);
    filteredFields: Observable<FieldModel[]> = this._filteredField.asObservable();
    calendarOptions: CalendarOptions = {
        headerToolbar: {
            left: 'prev,next',
            center: 'title',
            right: 'today'
        },
        initialView: 'timeGridWeek',
        allDaySlot: false,
        weekends: true,
        droppable: false,
        editable: true,
        selectable: true,
        selectMirror: false,
        dayMaxEvents: true,
        nowIndicator: true,
        contentHeight: '390px',
        slotMinTime: '07:00:00',
        slotDuration: '01:00:00',
        firstDay: 1,
        locale: esLocale,
        select: this.handleDateSelect.bind(this),
        eventClick: this.handleEventClick.bind(this),
        events: (args, callback) => {
            if (this.selectedFieldId) {
                this.calendar.getApi().removeAllEvents();
                this.presenter.listScheduleByInterval(
                    this.selectedFieldId,
                    Number(moment(args.start.getTime()).format('YYYYMMDDHHmm')),
                    Number(moment(args.end.getTime()).format('YYYYMMDDHHmm')),
                    false,
                    callback
                );
            }
        }
    };

    constructor(private presenter: CalendarComponentPresenter,
                private layoutUtilsService: LayoutUtilsService) {
        this.presenter.view = this;
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    onReserveRetrieved(reserve: ReserveModel) {
        this.layoutUtilsService.showCustomMessage(ReserveDetailComponent, {
            data: reserve,
            width: '500px'
        });
    }

    onFieldsRetrieved(fields: FieldModel[]) {
        this.isSearchingFields = false;
        this._filteredField.next(fields);
    }

    onScheduleRetrieved(items: ScheduleModel[]) {
    }

    onScheduleNotFound() {
        this.layoutUtilsService.showActionNotification(
            'La cancha no cuenta con horario registrado en la celda seleccionada.',
            MessageType.Delete
        );
    }

    onScheduleLocked(startDate: number, endDate: number, schedule: ScheduleModel) {
        this.calendar.getApi().refetchEvents();
        this.layoutUtilsService.showActionNotification(
            'El horario fue bloqueado correctamente.',
            MessageType.Update
        );
    }

    onScheduleUnlocked(startDate: number, endDate: number, schedule: ScheduleModel) {
        this.calendar.getApi().refetchEvents();
        this.layoutUtilsService.showActionNotification(
            'El horario fue desbloqueado correctamente.',
            MessageType.Update
        );
    }

    startLoading() {
        this.actionLoading = true;
    }

    endLoading() {
        this.actionLoading = false;
    }

    showError(message: string) {
    }

    onFilterChange() {
        if (this.filterForField && this.filterForField.trim() !== '') {
            this.isSearchingFields = true;
            this._filteredField.next([]);
            this.presenter.filterFields(this.filterForField);
        } else {
            this.selectedFieldId = null;
            this.selectedFieldDescription = null;
        }
    }

    onFilterOut() {
        if (this.selectedFieldId && this.filterForField !== this.selectedFieldDescription) {
            this.filterForField = this.selectedFieldDescription;
        }
    }

    onFieldChange(event: MatOptionSelectionChange) {
        this.selectedFieldId = Number(event.source.id);
        this.selectedFieldDescription = event.source.value;
        this.calendar.getApi().refetchEvents();
    }

    handleWeekendsToggle() {
        const {calendarOptions} = this;
        calendarOptions.weekends = !calendarOptions.weekends;
    }

    handleDateSelect(selectInfo: DateSelectArg) {
        const startTime = selectInfo.start.getTime();
        const endTime = selectInfo.end.getTime();

        if (this.selectedFieldId) {
            if (moment(endTime).diff(moment(startTime), 'hours') !== 1) {
                selectInfo.view.calendar.unselect();
            } else {
                this.presenter.toggleSchedule(this.selectedFieldId, startTime, endTime);
            }
        } else {
            selectInfo.view.calendar.unselect();
            this.layoutUtilsService.showActionNotification('Seleccione primero una cancha', MessageType.Delete);
        }
    }

    handleEventClick(clickInfo: EventClickArg) {
        const event = clickInfo.event;
        console.log(event);
        switch (event.backgroundColor) {
            case calendarEvent.LOCKED_EVENT_COLOR:
            case calendarEvent.AVAILABLE_EVENT_COLOR:
                const eventStart = event.start;
                this.presenter.toggleSchedule(
                    this.selectedFieldId,
                    eventStart.getTime(),
                    (event.end || new Date(
                        eventStart.getFullYear(), eventStart.getMonth(), eventStart.getDate(),
                        0, 0, 0
                    )).getTime()
                );
                break;
            case calendarEvent.NOT_AVAILABLE_EVENT_COLOR:
                this.presenter.findReserveById(Number(event.id));
                break;
        }
    }

}
