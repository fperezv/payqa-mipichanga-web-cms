// Angular
import {Component, OnInit, ViewEncapsulation} from '@angular/core';
// Layout
import {SplashScreenService} from '../../../core/_base/layout';
// Auth
import {AuthNoticeService} from '../../../core/auth';

@Component({
  selector: 'kt-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AuthComponent implements OnInit {

  today: number = Date.now();

  constructor(
    public authNoticeService: AuthNoticeService,
    private splashScreenService: SplashScreenService) {
  }

  ngOnInit(): void {
    this.splashScreenService.hide();
  }

}
