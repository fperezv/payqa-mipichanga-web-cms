import {NgModule} from "@angular/core";
import {InformationComponent} from "./information.component";
import {CommonModule} from "@angular/common";
import {PartialsModule} from "../../partials/partials.module";
import {CoreModule} from "../../../core/core.module";
import {RouterModule} from "@angular/router";
import {RichTextEditorAllModule} from "@syncfusion/ej2-angular-richtexteditor";
import {MatButtonModule} from "@angular/material/button";
import {MatSnackBarModule} from "@angular/material/snack-bar";

@NgModule({
  imports: [
    CommonModule,
    PartialsModule,
    CoreModule,
    MatSnackBarModule,
    MatButtonModule,
    RouterModule.forChild([
      {
        path: '',
        component: InformationComponent
      },
    ]),
    RichTextEditorAllModule
  ],
  providers: [],
  declarations: [InformationComponent]
})
export class InformationModule {

}
