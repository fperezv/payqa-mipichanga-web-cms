import {CalendarComponentView} from './calendar.component.view';
import {ScheduleService} from '../../../../core/data-access/_services/schedule.service';
import {Injectable} from '@angular/core';
import {FieldService} from '../../../../core/data-access/_services/field.service';
import * as moment from 'moment';
import {select, Store} from '@ngrx/store';
import {RxCallback} from '../../../../core/rx/rx.callback';
import {PageResponse} from '../../../../core/_base/_response/page.response';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {combineLatest} from 'rxjs';
import {currentUser, isAdministrator} from '../../../../core/auth/_ngrx/auth.selectors';
import {ScheduleModel} from '../../../../core/data-access/_models/schedule.model';
import {DataResponse} from '../../../../core/_base/_response/data.response';
import * as calendarEvent from './calendar-event';
import {ReserveService} from '../../../../core/reserve/_services/reserve.service';

@Injectable()
export class CalendarComponentPresenter {

    view: CalendarComponentView;

    constructor(private store: Store,
                private fieldService: FieldService,
                private reserveService: ReserveService,
                private scheduleService: ScheduleService) {
    }

    findReserveById(reserveId: number) {
        this.view.startLoading();
        this.reserveService.findById(reserveId,  {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onReserveRetrieved(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    filterFields(filter: string) {
        const callback: RxCallback<PageResponse<FieldModel>> = {
            onSuccess: response => {
                this.view.onFieldsRetrieved(response.items);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        };
        combineLatest(
            this.store.pipe(select(isAdministrator)),
            this.store.pipe(select(currentUser))
        ).subscribe(result => {
            if (result[0]) {
                this.fieldService.paginate(0, 15, filter, null, null, callback);
            } else {
                this.fieldService.paginateByCreateUser(0, 15, filter, null, null, result[1].id, callback);
            }
        });
    }

    listScheduleByInterval(fieldId: number, start: number, end: number, onlyLocked: boolean, calendarCallback: any) {
        this.view.startLoading();
        const rxResolver: RxCallback<DataResponse<ScheduleModel>> = {
            onSuccess: response => {
                this.view.endLoading();
                calendarCallback(response.items.map(item => {
                    const eventTitle = item.reserveId ? 'Reservado' : (item.locked ? 'Bloqueado' : 'Libre');
                    const eventColor = item.reserveId ? calendarEvent.NOT_AVAILABLE_EVENT_COLOR :
                        (item.locked ? calendarEvent.LOCKED_EVENT_COLOR : calendarEvent.AVAILABLE_EVENT_COLOR);
                    return {
                        id: (item.reserveId || item.id).toString(),
                        title: eventTitle,
                        start: moment(moment(item.date).format('YYYY-MM-DD') + ' ' + item.startHour).toDate(),
                        end: moment(moment(item.date).format('YYYY-MM-DD') + ' ' + item.endHour).toDate(),
                        backgroundColor: eventColor,
                        borderColor: eventColor,
                    };
                }));
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        };
        if (onlyLocked)
            this.scheduleService.listLockedByInterval(fieldId, start, end, rxResolver);
        else
            this.scheduleService.listByInterval(fieldId, start, end, rxResolver)
    }

    toggleSchedule(fieldId: number, start: number, end: number) {
        this.view.startLoading();
        this.scheduleService.toggle(
            fieldId,
            moment(start).format('YYYY-MM-DD'),
            moment(start).format('HH:mm:ss'),
            moment(end).format('HH:mm:ss'),
            {
                onSuccess: response => {
                    this.view.endLoading();
                    if (response.locked)
                        this.view.onScheduleLocked(start, end, response);
                    else
                        this.view.onScheduleUnlocked(start, end, response);
                },
                onNotFound: () => {
                    this.view.endLoading();
                    this.view.onScheduleNotFound();
                },
                onError(message: string) {
                    this.view.endLoading();
                    this.view.showError(message);
                }
            })
    }

}
