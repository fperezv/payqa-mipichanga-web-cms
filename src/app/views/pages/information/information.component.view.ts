import {InformationModel} from "../../../core/data-access/_models/information.model";
import {RxView} from "../../../core/rx/rx.view";

export interface InformationComponentView extends RxView {

  onInformationRetrieved(information: InformationModel);

  onInformationUpdated(information: InformationModel);

}
