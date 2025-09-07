import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LoginResponse } from '../models/login-response.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { LoginRequest } from '../models/login-request.model';
import { User } from '../models/user.model';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  $user = new BehaviorSubject<User | undefined>(undefined);

  constructor(
    private http: HttpClient,
    private cookieService: CookieService
  ) { }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiBaseUrl}/api/auth/login`, {
      username: request.username,
      password: request.password
    });
  }

  setUser(user: User): void {
    this.$user.next(user);
    this.cookieService.set('user-username', user.username, undefined, '/');
    this.cookieService.set('user-roles', user.roles.join(','), undefined, '/');
  }

  user(): Observable<User | undefined> {
    return this.$user.asObservable();
  }

  getUser(): User | undefined {
    const username = this.cookieService.get('user-username');
    const rolesString = this.cookieService.get('user-roles');
    const roles = rolesString ? rolesString.split(',') : [];

    if (username) {
      return { username, roles };
    }
    return undefined;
  }

  logout(): void {
    this.cookieService.delete('Authorization', '/');
    this.cookieService.delete('user-username', '/');
    this.cookieService.delete('user-roles', '/');
    this.$user.next(undefined);
  }
}
