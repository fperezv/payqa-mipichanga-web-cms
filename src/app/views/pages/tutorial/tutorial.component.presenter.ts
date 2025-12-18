import {Injectable} from "@angular/core";
import {InformationService} from "../../../core/data-access/_services/information.service";
import {TutorialComponentView} from "./tutorial.component.view";
import {TutorialModel} from "../../../core/data-access/_models/tutorial.model";

@Injectable()
export class TutorialComponentPresenter {

  view: TutorialComponentView;

  constructor(private informationService: InformationService) {
  }

  listTutorial() {
    this.informationService.listTutorial({
      onSuccess: response => {
        this.view.onTutorialRetrieved(response.items);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    })
  }

  updateTutorial(tutorialItems: TutorialModel[]) {
    this.informationService.updateTutorial(tutorialItems, {
      onSuccess: response => {
        this.view.onTutorialRetrieved(response.items);
      },
      onError: (message: string) => {
        this.view.showError(message);
      }
    });
  }

}
