import {RxView} from "../../../core/rx/rx.view";
import {TutorialModel} from "../../../core/data-access/_models/tutorial.model";

export interface TutorialComponentView extends RxView {

  onTutorialRetrieved(tutorialItems: TutorialModel[]);

  onTutorialUpdated(tutorialItems: TutorialModel[]);

}
