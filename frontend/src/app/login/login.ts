import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import { RouterLink, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    FormsModule,
    CommonModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrls: ['./login.css']
})

export class LoginComponent {

  email = '';

  password = '';

  hidePassword = true;

  loading = false;

  darkTheme = true;

  message = '';

  constructor(

    private auth: AuthService,

    private router: Router
  ) {}

  login() {

    this.loading = true;

    this.auth.login({

      email: this.email,

      password: this.password

    }).subscribe({

      next: (res) => {

        this.auth.saveAccessToken(
          res.accessToken
        );

        this.auth.saveRefreshToken(
          res.refreshToken
        );

        this.loading = false;

        this.router.navigate([
          '/dashboard'
        ]);
      },

      error: (err) => {

        this.loading = false;

        this.message =
          err.error.message;
      }
    });
  }

  toggleTheme() {

    this.darkTheme =
      !this.darkTheme;
  }
}