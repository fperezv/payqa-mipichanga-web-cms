import {Component, OnDestroy, OnInit} from '@angular/core';
import {ExternalComponentView} from './external.component.view';
import {ExternalComponentPresenter} from './external.component.presenter';
import {BehaviorSubject, Observable, Subscription} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {InformationModel} from '../../../core/data-access/_models/information.model';

@Component({
    selector: 'kt-external',
    templateUrl: './external.component.html',
    styleUrls: ['./external.component.css'],
    providers: [ExternalComponentPresenter]
})
export class ExternalComponent implements ExternalComponentView, OnInit, OnDestroy {

    private unsubscribe: Subscription[] = [];

    private informationCode: string;

    private informationSubject = new BehaviorSubject<string>('');
    information: Observable<string> = this.informationSubject.asObservable();

    constructor(public presenter: ExternalComponentPresenter,
                private activatedRoute: ActivatedRoute) {
        this.presenter.view = this;
    }

    ngOnDestroy(): void {
        this.unsubscribe.forEach(sb => sb.unsubscribe());
    }

    ngOnInit(): void {
        this.unsubscribe.push(
            this.activatedRoute.params.subscribe(params => {
                this.informationCode = params['code'];
                this.presenter.findInformationByCode(this.informationCode);
            })
        );
    }

    onInformationRetrieved(information: InformationModel) {
        this.informationSubject.next(information.description);
    }

    showError(message: string) {
    }

}
