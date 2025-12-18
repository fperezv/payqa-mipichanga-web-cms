import {environment} from '../../../environments/environment';
import {PaginateRequest} from '../_base/_request/paginate.request';
import {ReserveModel} from './_models/reserve.model';
import {ReserveHourItemRequest, ReserveRegisterRequest} from './_request/reserve-register.request';
import {CommitPaymentRequest} from './_request/commit-payment.request';
import {ReserveCancelRequest} from './_request/reserve-cancel.request';
import {CouponModel} from './_models/coupon.model';
import {CouponRegisterRequest} from './_request/coupon-register.request';

export const API_RESERVE = `${environment.reserveUrl}/api`;
export const API_COUPON = `${environment.reserveUrl}/api-coupon`;

export const api = {
    coupon: {
        paginate: {
            url: `${API_COUPON}/paginate`,
            body: (page: number, pageSize: number = 10, filter: string,
                   sortColumn: string, sortDirection: string, collaboratorId: number = null) => {
                return {
                    page, pageSize, filter, sortColumn, sortDirection,
                    params: collaboratorId ? {collaboratorId} : {}
                } as PaginateRequest;
            }
        },
        register: {
            url: API_COUPON,
            body: (coupon: CouponModel) => {
                return {
                    name: coupon.name,
                    amount: coupon.amount,
                    percentage: coupon.percentage,
                    startDate: coupon.startDate,
                    endDate: coupon.endDate,
                    locationId: coupon.location ? coupon.location.id : null,
                    fieldId: coupon.field ? coupon.field.id : null,
                    createUserId: coupon.createUserId
                } as CouponRegisterRequest;
            }
        },
        delete: {
            url: (id) => `${API_COUPON}/${id}`
        }
    },
    reserve: {
        findById: {
            url: (id: number) => `${API_RESERVE}/${id}`
        },
        paginate: {
            url: `${API_RESERVE}/paginate`,
            body: (page: number, pageSize: number = 10, filter: string,
                   sortColumn: string, sortDirection: string, collaboratorId: number = null) => {
                return {
                    page, pageSize, filter, sortColumn, sortDirection,
                    params: collaboratorId ? {collaboratorId} : {}
                } as PaginateRequest;
            }
        },
        'check-payment-session': {
            url: (id: number, sessionKey: string) => {
                return `${API_RESERVE}/payment/reserve/${id}/session/${sessionKey}`
            }
        },
        'commit-payment': {
            url: `${API_RESERVE}/commit-payment`,
            body: (reserveId: number, paymentToken: string) => {
                return {
                    reserveId, paymentToken
                } as CommitPaymentRequest;
            }
        },
        register: {
            url: `${API_RESERVE}`,
            body: (reserve: ReserveModel) => {
                return {
                    date: reserve.date,
                    fieldId: reserve.field.id,
                    customerId: -1,
                    customerName: reserve.customer.name,
                    price: reserve.price,
                    hours: reserve.detail.map(detail => {
                        return {
                            startHour: detail.startHour,
                            endHour: detail.endHour
                        } as ReserveHourItemRequest;
                    }),
                    status: 1
                } as ReserveRegisterRequest;
            }
        },
        cancel: {
            url: `${API_RESERVE}/cancel`,
            body: (id: number, userId: number) => {
                return {
                    reserveId: id, userId
                } as ReserveCancelRequest;
            }
        },
        delete: {
            url: (id) => `${API_RESERVE}/${id}`
        }
    }
}
