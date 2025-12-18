import {RxView} from '../../../core/rx/rx.view';
import {InformationModel} from '../../../core/data-access/_models/information.model';

export interface ExternalComponentView extends RxView {

    onInformationRetrieved(information: InformationModel);

}
