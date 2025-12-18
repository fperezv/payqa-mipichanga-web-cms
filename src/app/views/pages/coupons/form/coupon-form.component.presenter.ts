import {Injectable} from '@angular/core';
import {CouponService} from '../../../../core/reserve/_services/coupon.service';
import {CouponFormComponentView} from './coupon-form.component.view';
import {CouponModel} from '../../../../core/reserve/_models/coupon.model';
import {select, Store} from '@ngrx/store';
import {currentUser, isAdministrator} from '../../../../core/auth/_ngrx/auth.selectors';
import {LocationService} from '../../../../core/data-access/_services/location.service';
import {UserModel} from '../../../../core/security/_models/user.model';
import {RxCallback} from '../../../../core/rx/rx.callback';
import {PageResponse} from '../../../../core/_base/_response/page.response';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {combineLatest} from 'rxjs';
import {FieldService} from '../../../../core/data-access/_services/field.service';

@Injectable()
export class CouponFormComponentPresenter {

    view: CouponFormComponentView;
    sessionUser: UserModel;

    constructor(private store: Store,
                private couponService: CouponService,
                private locationService: LocationService,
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

    registerCoupon(coupon: CouponModel) {
        coupon.createUserId = this.sessionUser.id;

        this.view.startLoading();
        this.couponService.register(coupon, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onCouponRegistered(response);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

}
