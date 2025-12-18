import {Injectable} from '@angular/core';
import {CouponsComponentView} from './coupons.component.view';
import {CouponService} from '../../../core/reserve/_services/coupon.service';

@Injectable()
export class CouponsComponentPresenter {

    view: CouponsComponentView;

    constructor(private couponService: CouponService) {
    }

    deleteCoupon(id: number) {
        this.view.startLoading();
        this.couponService.delete(id, {
            onNotFound: () => {
                this.view.endLoading();
                this.view.onCouponDeleted(id);
            },
            onError: (message: string) => {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

}
