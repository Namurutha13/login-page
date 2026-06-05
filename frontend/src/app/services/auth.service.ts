import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  API = 'http://localhost:3000';

  constructor(
    private http: HttpClient
  ) {}

  signup(data: any) {

    return this.http.post(
      `${this.API}/signup`,
      data
    );
  }

  login(data: any) {

    return this.http.post<any>(
      `${this.API}/login`,
      data
    );
  }

  // ACCESS TOKEN

  saveAccessToken(
    token: string
  ) {

    localStorage.setItem(
      'accessToken',
      token
    );
  }

  getAccessToken() {

    return localStorage.getItem(
      'accessToken'
    );
  }

  // REFRESH TOKEN

  saveRefreshToken(
    token: string
  ) {

    localStorage.setItem(
      'refreshToken',
      token
    );
  }

  getRefreshToken() {

    return localStorage.getItem(
      'refreshToken'
    );
  }

  // REFRESH ACCESS TOKEN

  refreshAccessToken() {

    return this.http.post<any>(
      `${this.API}/refresh-token`,
      {
        refreshToken:
        this.getRefreshToken()
      }
    );
  }

  // LOGOUT

  logout() {

    const refreshToken =
      this.getRefreshToken();

    this.http.post(
      `${this.API}/logout`,
      {
        refreshToken
      }
    ).subscribe();

    localStorage.removeItem(
      'accessToken'
    );

    localStorage.removeItem(
      'refreshToken'
    );
  }
}