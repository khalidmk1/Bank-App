import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {jwtDecode} from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated: boolean = false;
  roles: any;
  username: any;
  accessToken!: any;

  constructor(private http: HttpClient, private router: Router) {}

  public login(username: string, password: string) {
    const body = { username, password }; // send JSON
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post('http://localhost:8080/auth/login', body, { headers });
  }

  loadProfile(token: string) {
    if (!token || typeof token !== 'string') {
      console.error('Token invalide:', token);
      return;
    }
    this.isAuthenticated = true;
    this.accessToken = token;
    const decodeJwt: any = jwtDecode(this.accessToken);
    this.username = decodeJwt.sub;
    this.roles = decodeJwt.scope;

    localStorage.setItem('accessToken', this.accessToken);
    localStorage.setItem('username', this.username);
    localStorage.setItem('roles', JSON.stringify(this.roles));
  }

  logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.roles = undefined;

    localStorage.removeItem('accessToken');
    localStorage.removeItem('username');
    localStorage.removeItem('roles');

    this.router.navigate(['/login']);
  }

  loadJwtTokenFromLocalStorage() {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.loadProfile(token);
      this.router.navigate(['/admin/customers']);
    }
  }
}
