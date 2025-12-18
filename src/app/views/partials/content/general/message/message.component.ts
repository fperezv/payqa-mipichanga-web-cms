import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {Component, Inject, OnInit} from "@angular/core";
import {Message} from "./message";

@Component({
    selector: 'kt-message',
    templateUrl: './message.component.html',
    styleUrls: ['./message.component.css']
})
export class MessageComponent implements OnInit {

    constructor(public dialogRef: MatDialogRef<MessageComponent>,
                @Inject(MAT_DIALOG_DATA) public data: Message) {
    }

    ngOnInit() {
    }

}
