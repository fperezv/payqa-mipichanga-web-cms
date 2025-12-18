import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {
  HtmlEditorService,
  ImageService,
  LinkService,
  RichTextEditorComponent,
  ToolbarService
} from '@syncfusion/ej2-angular-richtexteditor';
import {ActivatedRoute} from '@angular/router';
import {Subscription} from 'rxjs';
import {InformationModel} from '../../../core/data-access/_models/information.model';
import {InformationComponentView} from './information.component.view';
import {InformationComponentPresenter} from './information.component.presenter';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'kt-information',
  templateUrl: './information.component.html',
  providers: [InformationComponentPresenter, ToolbarService, LinkService, ImageService, HtmlEditorService]
})
export class InformationComponent implements InformationComponentView, OnInit, OnDestroy {

  @ViewChild('editor')
  private editor: RichTextEditorComponent;

  private unsubscribe: Subscription[] = [];

  private informationCode: string;

  public information?: InformationModel;

  constructor(public presenter: InformationComponentPresenter,
              private activatedRoute: ActivatedRoute,
              private snackBar: MatSnackBar) {
    this.presenter.view = this;
  }

  ngOnInit() {
    this.unsubscribe.push(
      this.activatedRoute.params.subscribe(params => {
        this.informationCode = params.code;
        this.presenter.findInformationByCode(this.informationCode);
      })
    );
  }

  ngOnDestroy() {
    this.unsubscribe.forEach(sb => sb.unsubscribe());
  }

  onInformationRetrieved(information: InformationModel) {
    this.information = information;
    this.editor.writeValue(this.information.description);
  }

  onInformationUpdated(information: InformationModel) {
    this.snackBar.open(
      `Información de ${information.name.toLowerCase()} actualizado`,
      'Cerrar',
      {duration: 2000}
    )
  }

  showError() {
  }

  saveInformation() {
    this.information.description = this.editor.value;
    this.presenter.update(this.information);
  }

}
