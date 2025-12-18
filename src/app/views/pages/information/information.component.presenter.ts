import {Component, Injectable} from "@angular/core";
import {InformationComponentView} from "./information.component.view";
import {InformationService} from "../../../core/data-access/_services/information.service";
import {InformationModel} from "../../../core/data-access/_models/information.model";

@Injectable()
export class InformationComponentPresenter {

  public view: InformationComponentView = null;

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

  update(information: InformationModel) {
    this.informationService.update(information, {
      onSuccess: (response: InformationModel) => {
        this.view.onInformationUpdated(response);
      },
      onError: (message: string) => {
      }
    })
  }

}
