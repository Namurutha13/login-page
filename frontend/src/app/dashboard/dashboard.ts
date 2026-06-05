import {
  Component,
  OnInit,
  OnDestroy
} from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent
implements OnInit, OnDestroy {

  warningTimer: any;

  logoutTimer: any;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {

    this.startSessionTracking();
  }

  startSessionTracking() {

    clearTimeout(this.warningTimer);

    clearTimeout(this.logoutTimer);

    

    this.warningTimer = setTimeout(() => {

      const stayLoggedIn = confirm(

        'Your session will expire in 5 minute.\n\nStay Logged In?'

      );

      if (stayLoggedIn) {

        this.refreshSession();

      } else {

        this.logout();
      }

    }, 300000);

    // Force logout after 10 minutes

    this.logoutTimer = setTimeout(() => {

      alert('Session Expired');

      this.logout();

    }, 600000);
  }

  refreshSession() {

    this.auth.refreshAccessToken()

    .subscribe({

      next: (res) => {

        this.auth.saveAccessToken(

          res.accessToken
        );

        alert(

          'Session Extended'
        );

        this.startSessionTracking();
      },

      error: () => {

        alert(

          'Refresh Token Expired'
        );

        this.logout();
      }
    });
  }

  logout() {

    this.auth.logout();

    this.router.navigate(['/']);
  }

  ngOnDestroy() {

    clearTimeout(
      this.warningTimer
    );

    clearTimeout(
      this.logoutTimer
    );
  }
}