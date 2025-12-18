import {Injectable} from '@angular/core';
import {ReserveFormComponentView} from './reserve-form.component.view';
import {FieldService} from '../../../../core/data-access/_services/field.service';
import {ReserveModel} from '../../../../core/reserve/_models/reserve.model';
import {ReserveService} from '../../../../core/reserve/_services/reserve.service';
import {select, Store} from '@ngrx/store';
import {RxCallback} from '../../../../core/rx/rx.callback';
import {PageResponse} from '../../../../core/_base/_response/page.response';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {combineLatest} from 'rxjs';
import {currentUser, isAdministrator} from '../../../../core/auth/_ngrx/auth.selectors';

@Injectable()
export class ReserveFormComponentPresenter {

    view: ReserveFormComponentView;

    constructor(private store: Store,
                private fieldService: FieldService,
                private reserveService: ReserveService) {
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

    registerReserve(reserve: ReserveModel) {
        this.reserveService.register(reserve, {
            onSuccess: response => {
                this.view.onReserveSaved(response);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

}
