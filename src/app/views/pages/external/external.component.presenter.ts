import {Injectable} from '@angular/core';
import {InformationService} from '../../../core/data-access/_services/information.service';
import {ExternalComponentView} from './external.component.view';
import {InformationModel} from '../../../core/data-access/_models/information.model';

@Injectable()
export class ExternalComponentPresenter {

    view: ExternalComponentView;

    constructor(private informationService: InformationService) {
    }

    findInformationByCode(code: string) {
        this.informationService.findByCode(code, {
            onSuccess: (response: InformationModel) => {
                this.view.onInformationRetrieved(response)
            },
            onError: (message: string) => {
            }
        })
    }

}
