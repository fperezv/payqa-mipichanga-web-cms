import {Injectable} from '@angular/core';
import {FieldService} from '../../../core/data-access/_services/field.service';
import {FieldsComponentView} from './fields.component.view';
import {FieldModel} from '../../../core/data-access/_models/field.model';

@Injectable()
export class FieldsComponentPresenter {

    view: FieldsComponentView;

    constructor(private fieldService: FieldService) {
    }

    copyField(field: FieldModel) {
        this.view.startLoading();
        this.fieldService.register(field, {
            onSuccess: response => {
                this.view.endLoading();
                this.view.onFieldCopied(response);
            },
            onError(message: string) {
                this.view.endLoading();
                this.view.showError(message);
            }
        })
    }

    deleteField(id: number) {
        this.fieldService.delete(id, {
            onSuccess: response => {
                this.view.onFieldDeleted(id);
            },
            onError: (message: string) => {
                this.view.showError(message);
            }
        })
    }

}
