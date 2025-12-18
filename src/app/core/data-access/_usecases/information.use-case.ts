import {Subscription} from "rxjs";
import {InformationModel} from "../_models/information.model";
import {RxCallback} from "../../rx/rx.callback";
import {DataResponse} from "../../_base/_response/data.response";
import {TutorialModel} from "../_models/tutorial.model";

export interface InformationUseCase {

  listTutorial(callback: RxCallback<DataResponse<TutorialModel>>): Subscription;

  findByCode(code: String, callback: RxCallback<InformationModel>): Subscription

  update(information: InformationModel, callback: RxCallback<InformationModel>): Subscription

  updateTutorial(tutorialItems: TutorialModel[], callback: RxCallback<DataResponse<TutorialModel>>): Subscription;

}
