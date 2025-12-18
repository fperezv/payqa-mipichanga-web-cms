import {ChangeDetectorRef, Component} from '@angular/core';

@Component({
    selector: 'kt-pay-cancel',
    templateUrl: './pay-cancel.component.html'
})
export class PayCancelComponent {

    constructor(private cdr: ChangeDetectorRef) {
        // cdr.detectChanges();
        location.reload();
    }

}
