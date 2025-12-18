import {ChangeDetectorRef, Component} from '@angular/core';

@Component({
    selector: 'kt-pay-error',
    templateUrl: './pay-complete.component.html'
})
export class PayCompleteComponent {

    constructor(private cdr: ChangeDetectorRef) {
        // cdr.detectChanges();
        location.reload();
    }
}
