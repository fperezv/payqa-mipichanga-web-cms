import {Component, Inject, OnInit} from '@angular/core';
import {ImageCroppedEvent} from 'ngx-image-cropper';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

@Component({
  selector: 'kt-cropper',
  templateUrl: './cropper.component.html'
})
export class CropperComponent implements OnInit {

  _imageCropped: string;

  constructor(private dialogRef: MatDialogRef<CropperComponent>,
              @Inject(MAT_DIALOG_DATA) public data: any) {
  }

  ngOnInit(): void {
  }

  onConfirm() {
    this.dialogRef.close(this._imageCropped);
  }

  onCancel() {
    this.dialogRef.close();
  }

  imageCropped(poImageCroppedEvent: ImageCroppedEvent) {
    this._imageCropped = poImageCroppedEvent.base64;
  }

}
