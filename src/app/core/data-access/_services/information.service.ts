import {Injectable} from '@angular/core';
import {Subscription} from 'rxjs';
import {InformationModel} from '../_models/information.model';
import {HttpClient} from '@angular/common/http';
import {InformationUseCase} from '../_usecases/information.use-case';
import {RxCallback} from '../../rx/rx.callback';
import {api} from '../api';
import {TutorialModel} from '../_models/tutorial.model';
import {DataResponse} from '../../_base/_response/data.response';
import {RxHttpObserver} from '../../rx/rx.http.observer';

@Injectable({
    providedIn: 'root'
})
export class InformationService implements InformationUseCase {

    private tag = InformationService.name;

    constructor(private http: HttpClient) {
    }

    listTutorial(callback: RxCallback<DataResponse<TutorialModel>>): Subscription {
        return this.http.get(
            api.information.tutorial.list.url,
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    findByCode(code: string, callback: RxCallback<InformationModel>): Subscription {
        return this.http.get(
            api.information.findByCode.url(code),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

    update(information: InformationModel, callback: RxCallback<InformationModel>): Subscription {
        return this.http.patch(
            api.information.update.url,
            api.information.update.body(information),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag))
    }

    updateTutorial(tutorialItems: TutorialModel[], callback: RxCallback<DataResponse<TutorialModel>>): Subscription {
        return this.http.put(
            api.information.tutorial.update.url,
            api.information.tutorial.update.body(tutorialItems),
            {observe: 'response'}
        ).subscribe(new RxHttpObserver(callback, this.tag));
    }

}
