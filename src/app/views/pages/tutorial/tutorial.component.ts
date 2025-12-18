import {Component, OnDestroy, OnInit} from "@angular/core";
import {TutorialComponentView} from "./tutorial.component.view";
import {TutorialModel} from "../../../core/data-access/_models/tutorial.model";
import {MatDialog} from "@angular/material/dialog";
import {CropperComponent} from "../../partials/content/general";
import {CdkDragDrop, moveItemInArray, transferArrayItem} from "@angular/cdk/drag-drop";
import {TutorialComponentPresenter} from "./tutorial.component.presenter";
import {BehaviorSubject, Subscription} from "rxjs";
import {ContentModel} from "../../../core/data-access/_models/content.model";

@Component({
  selector: 'kt-tutorial',
  templateUrl: './tutorial.component.html',
  styleUrls: ['tutorial.component.css'],
  providers: [TutorialComponentPresenter]
})
export class TutorialComponent implements TutorialComponentView, OnInit, OnDestroy {

  private unsubscribe: Subscription[] = [];

  tutorialItems = new BehaviorSubject<TutorialModel[]>([]);
  _tutorialItems = this.tutorialItems.asObservable();
  arrayTutorialItems: TutorialModel[] = [];

  constructor(private presenter: TutorialComponentPresenter,
              private dialog: MatDialog) {
    this.presenter.view = this;
    this.presenter.listTutorial();
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach(sb => sb.unsubscribe());
    this.tutorialItems.complete();
  }

  ngOnInit(): void {
    this.unsubscribe.push(
      this._tutorialItems.subscribe({
        next: (tutorialItems) => {
          this.arrayTutorialItems = tutorialItems;
        }
      })
    );
  }

  onTutorialRetrieved(tutorialItems: TutorialModel[]) {
    this.tutorialItems.next(tutorialItems);
  }

  onTutorialUpdated(tutorialItems: TutorialModel[]) {
  }

  showError(message: string) {
  }

  showCropper(image: any) {
    const dialog = this.dialog.open(CropperComponent, {
      width: '300px',
      data: {
        image: image,
        ratio: 3 / 5
      }
    });
    dialog.afterClosed().subscribe((result: string) => {
      if (result) {
        this.arrayTutorialItems.push({
          content: {
            path: result.substring(result.indexOf(',') + 1)
          } as ContentModel
        } as TutorialModel);
        this.tutorialItems.next(this.arrayTutorialItems);
      }
    })
  }

  drop(event: CdkDragDrop<TutorialModel[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex);
    }
  }

  save() {
    if (this.arrayTutorialItems.length > 0) {
      this.presenter.updateTutorial(this.arrayTutorialItems);
    }
  }

  delete(index: number) {
    this.arrayTutorialItems.splice(index, 1);
    this.tutorialItems.next(this.arrayTutorialItems);
  }

}
