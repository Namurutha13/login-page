import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import { RouterLink, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({

  selector: 'app-signup',

  standalone: true,

  imports: [
    FormsModule,
    CommonModule,
    RouterLink
  ],

  templateUrl: './signup.html',

  styleUrls: ['./signup.css']
})

export class SignupComponent {

  name = '';

  email = '';

  password = '';

  message = '';

  constructor(

    private auth: AuthService,

    private router: Router
  ) {}

  signup() {

    this.auth.signup({

      name: this.name,

      email: this.email,

      password: this.password

    }).subscribe({

      next: () => {

        this.router.navigate(['/']);
      },

      error: (err) => {

        this.message = err.error.message;
      }
    });
  }
}