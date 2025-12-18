import {InformationModel} from './_models/information.model';
import {
    ExtraItemRequest,
    FieldRegisterRequest,
    FieldUpdateRequest,
    InformationRegisterRequest,
    InformationUpdateRequest,
    LocationRegisterRequest,
    LocationUpdateRequest,
    NotificationRegisterRequest,
    NotificationUpdateRequest,
    ScheduleItemRequest,
    ToggleScheduleRequest,
    TutorialUpdateRequest
} from './_request';
import {environment} from '../../../environments/environment';
import {PaginateRequest} from '../_base/_request/paginate.request';
import {LocationModel} from './_models/location.model';
import {FieldModel} from './_models/field.model';
import {NotificationModel} from './_models/notification.model';
import {TutorialModel} from './_models/tutorial.model';

export const API_INFORMATION = `${environment.dataAccessUrl}/api-information`;
export const API_LOCATION = `${environment.dataAccessUrl}/api-location`;
export const API_DISTRICT = `${environment.dataAccessUrl}/api-district`;
export const API_FIELD = `${environment.dataAccessUrl}/api-field`;
export const API_DIVISION = `${environment.dataAccessUrl}/api-division`;
export const API_MATERIAL = `${environment.dataAccessUrl}/api-field/material`;
export const API_NOTIFICATION = `${environment.dataAccessUrl}/api-notification`;
export const API_SCHEDULE = `${environment.dataAccessUrl}/api-schedule`;

export const api = {
    division: {
        listAll: {
            url: `${API_DIVISION}/all`
        }
    },
    material: {
        listAll: {
            url: `${API_MATERIAL}/all`
        }
    },
    information: {
        findByCode: {
            url: (code: string) => {
                return `${API_INFORMATION}/${code}`;
            }
        },
        tutorial: {
            list: {
                url: `${API_INFORMATION}/tutorial`
            },
            update: {
                url: `${API_INFORMATION}/tutorial`,
                body: (tutorialItems: TutorialModel[]) => {
                    return {
                        files: tutorialItems.map(tutorialItem => `data:image/png;base64,${tutorialItem.content.path}`)
                    } as TutorialUpdateRequest;
                }
            }
        },
        register: {
            url: API_INFORMATION,
            body: (information: InformationModel) => {
                return {
                    name: information.name,
                    description: information.description
                } as InformationRegisterRequest;
            }
        },
        update: {
            url: API_INFORMATION,
            body: (information: InformationModel) => {
                return {
                    code: information.code,
                    name: information.name,
                    description: information.description
                } as InformationUpdateRequest;
            }
        }
    },
    location: {
        paginate: {
            url: `${API_LOCATION}/paginate`,
            body: (
                page: number, pageSize: number = 10, filter: string,
                sortColumn: string, sortDirection: string, createUserId: number = null
            ) => {
                return {
                    page, pageSize, filter, sortColumn, sortDirection,
                    params: createUserId ? {createUserId} : {}
                } as PaginateRequest;
            }
        },
        listAll: {
            url: (createUserId: number) => `${API_LOCATION}/all${createUserId ? '?createUserId=' + createUserId : ''}`
        },
        findById: {
            url: (id: number) => {
                return `${API_LOCATION}/${id}`
            }
        },
        register: {
            url: API_LOCATION,
            body: (location: LocationModel) => {
                return {
                    name: location.name,
                    districtId: location.district.id,
                    address: location.address,
                    latitude: location.latitude,
                    longitude: location.longitude,
                    active: location.active,
                    publicationDate: location.publicationDate,
                    createUserId: location.createUserId
                } as LocationRegisterRequest;
            }
        },
        update: {
            url: API_LOCATION,
            body: (location: LocationModel) => {
                return {
                    id: location.id,
                    name: location.name,
                    districtId: location.district.id,
                    address: location.address,
                    latitude: location.latitude,
                    longitude: location.longitude,
                    active: location.active,
                    publicationDate: location.publicationDate,
                    updateUserId: location.updateUserId
                } as LocationUpdateRequest;
            }
        },
        delete: {
            url: (id: number) => {
                return `${API_LOCATION}/${id}`
            }
        }
    },
    field: {
        paginate: {
            url: `${API_FIELD}/paginate`,
            body: (
                page: number, pageSize: number = 10, filter: string,
                sortColumn: string, sortDirection: string, createUserId: number = null
            ) => {
                return {
                    page, pageSize, filter, sortColumn, sortDirection,
                    params: createUserId ? {createUserId} : {}
                } as PaginateRequest;
            }
        },
        findById: {
            url: (id: number) => {
                return `${API_FIELD}/${id}`;
            }
        },
        availability: {
            url: (id: number, hours: number[]) => {
                return `${API_FIELD}/${id}/availability?${hours.map(hour  => `hours=${hour}`).join('&')}`;
            }
        },
        register: {
            url: API_FIELD,
            body: (field: FieldModel) => {
                return {
                    locationId: field.location.id,
                    divisionId: field.division.id,
                    materialId: field.material.id,
                    number: field.number,
                    name: field.name,
                    pricePerHour: field.pricePerHour,
                    photo: field.photo,
                    nightPricePerHour: field.nightPricePerHour,
                    nightStartHour: field.nightStartHour,
                    canDivided: field.canDivided,
                    divisionsId: field.canDivided ? field.divisions.map(division => {
                        return division.id;
                    }) : null,
                    active: field.active,
                    publicationDate: field.publicationDate,
                    createUserId: field.createUserId,
                    schedule: field.schedule.map(item => {
                            return {
                                date: item.date,
                                startHour: item.startHour,
                                endHour: item.endHour
                            } as ScheduleItemRequest;
                        }
                    ),
                    extras: field.extras.map(item => {
                        return {
                            name: item.name,
                            quantity: item.quantity,
                            value: item.value
                        } as ExtraItemRequest;
                    })
                } as FieldRegisterRequest;
            }
        },
        update: {
            url: API_FIELD,
            body: (field: FieldModel, isPhotoModified: boolean, isScheduleModified: boolean) => {
                return {
                    id: field.id,
                    locationId: field.location.id,
                    divisionId: field.division.id,
                    materialId: field.material.id,
                    number: field.number,
                    name: field.name,
                    pricePerHour: field.pricePerHour,
                    photo: field.photo,
                    photoModified: isPhotoModified,
                    nightPricePerHour: field.nightPricePerHour,
                    nightStartHour: field.nightStartHour,
                    canDivided: field.canDivided,
                    divisionsId: field.canDivided ? field.divisions.map(division => {
                        return division.id;
                    }) : null,
                    active: field.active,
                    publicationDate: field.publicationDate,
                    updateUserId: field.updateUserId,
                    schedule: field.schedule.map(item => {
                            return {
                                date: item.date,
                                startHour: item.startHour,
                                endHour: item.endHour
                            } as ScheduleItemRequest;
                        }
                    ),
                    scheduleModified: isScheduleModified,
                    extras: field.extras.map(item => {
                        return {
                            name: item.name,
                            quantity: item.quantity,
                            value: item.value
                        } as ExtraItemRequest;
                    })
                } as FieldUpdateRequest;
            }
        },
        delete: {
            url: (id: number) => {
                return `${API_FIELD}/${id}`;
            }
        }
    },
    district: {
        listAll: {
            url: `${API_DISTRICT}/all`
        }
    },
    notification: {
        paginate: {
            url: `${API_NOTIFICATION}/paginate`,
            body: (page: number, pageSize: number = 10) => {
                return {page, pageSize} as PaginateRequest;
            }
        },
        findById: {
            url: (id: number) => {
                return `${API_NOTIFICATION}/${id}`
            }
        },
        register: {
            url: API_NOTIFICATION,
            body: (notification: NotificationModel) => {
                return {
                    description: notification.description,
                    active: notification.active,
                    publicationDate: notification.publicationDate
                } as NotificationRegisterRequest;
            }
        },
        update: {
            url: API_NOTIFICATION,
            body: (notification: NotificationModel) => {
                return {
                    id: notification.id,
                    description: notification.description,
                    active: notification.active,
                    publicationDate: notification.publicationDate
                } as NotificationUpdateRequest;
            }
        },
        delete: {
            url: (id: number) => {
                return `${API_NOTIFICATION}/${id}`
            }
        }
    },
    schedule: {
        listByInterval: {
            url: (fieldId: number, start: number, end: number, locked: boolean = false) => {
                return `${API_SCHEDULE}/field/${fieldId}?start-date=${start}&end-date=${end}&only-locked=${locked}`
            }
        },
        toggle: {
            url: `${API_SCHEDULE}/toggle`,
            body: (fieldId: number, date: string, startHour: string, endHour: string) => {
                return {fieldId, date, startHour, endHour} as ToggleScheduleRequest;
            }
        }
    }
}
