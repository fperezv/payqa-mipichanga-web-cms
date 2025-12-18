import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {ReserveModel} from '../../../../../core/reserve/_models/reserve.model';

@Component({
    selector: 'kt-reserve-detail',
    templateUrl: './reserve-detail.component.html'
})
export class ReserveDetailComponent implements OnInit {

    constructor(public dialogRef: MatDialogRef<ReserveDetailComponent>,
                @Inject(MAT_DIALOG_DATA) public data: ReserveModel) {
    }

    ngOnInit() {
        console.log(this.data);
    }

}
