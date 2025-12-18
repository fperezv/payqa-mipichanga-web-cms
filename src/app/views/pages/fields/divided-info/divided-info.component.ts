import {Component} from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';

@Component({
    selector: 'kt-field-divided-info',
    templateUrl: './divided-info.component.html'
})
export class DividedInfoComponent {

    constructor(private dialogRef: MatDialogRef<DividedInfoComponent>) {
    }

    onContinue(): void {
        this.dialogRef.close();
    }

}
