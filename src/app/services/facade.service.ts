import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorsService } from './tools/errors.service';
import { ValidatorService } from './tools/validator.service';
import { CookieService } from 'ngx-cookie-service';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

const HTTP_OPTIONS = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

const SESSION_COOKIE_NAME = 'proyecto-tecnologias-token';
const USER_EMAIL_COOKIE_NAME = 'proyecto-tecnologias-email';
const USER_ID_COOKIE_NAME = 'proyecto-tecnologias-user_id';
const CLIENTE_ID_COOKIE_NAME = 'proyecto_adminbd_api_clientes-id';
const USER_COMPLETE_NAME_COOKIE_NAME = 'proyecto-tecnologias-user_complete_name';
const GROUP_NAME_COOKIE_NAME = 'proyecto-tecnologias-group_name';

@Injectable({
  providedIn: 'root'
})
export class FacadeService {

  constructor(
    private http: HttpClient,
    public router: Router,
    private cookieService: CookieService,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
  ) { }

  public validarLogin(username: string, password: string): Record<string, string> {
    const data = { username, password };
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.username)) {
      error['username'] = this.errorService.required;
    } else if (!this.validatorService.max(data.username, 40)) {
      error['username'] = this.errorService.max(40);
    } else if (!this.validatorService.email(data.username)) {
      error['username'] = this.errorService.email;
    }

    if (!this.validatorService.required(data.password)) {
      error['password'] = this.errorService.required;
    }

    return error;
  }

  public login(username: string, password: string): Observable<any> {
    const data = { username, password };
    return this.http.post<any>(`${environment.url_api}/token/`, data, HTTP_OPTIONS);
  }

  public logout(): Observable<any> {
    const token = this.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/logout/`, { headers });
  }

  retrieveSignedUser(): Observable<any> {
    const token = this.getSessionToken();
    const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
    return this.http.get<any>(`${environment.url_api}/me/`, { headers });
  }

  getCookieValue(key: string): string {
    return this.cookieService.get(key);
  }

  saveCookieValue(key: string, value: string): void {
    const secure = environment.url_api.indexOf('https') !== -1;
    this.cookieService.set(key, value, undefined, undefined, undefined, secure, secure ? 'None' : 'Lax');
  }

  getSessionToken(): string {
    return this.cookieService.get(SESSION_COOKIE_NAME);
  }

  saveUserData(userData: any): void {
    const secure = environment.url_api.indexOf('https') !== -1;
    const cookieOpts: [string, string] = [undefined as any, undefined as any];

    if (userData.rol === 'bibliotecario') {
      this.cookieService.set(USER_ID_COOKIE_NAME, userData.id, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
      this.cookieService.set(USER_EMAIL_COOKIE_NAME, userData.email, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
      this.cookieService.set(USER_COMPLETE_NAME_COOKIE_NAME, `${userData.first_name} ${userData.last_name}`, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
    } else {
      this.cookieService.set(USER_ID_COOKIE_NAME, userData.user.id, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
      this.cookieService.set(USER_EMAIL_COOKIE_NAME, userData.user.email, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
      this.cookieService.set(CLIENTE_ID_COOKIE_NAME, userData.id, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
      this.cookieService.set(USER_COMPLETE_NAME_COOKIE_NAME, `${userData.user.first_name} ${userData.user.last_name}`, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
    }
    this.cookieService.set(SESSION_COOKIE_NAME, userData.token, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
    this.cookieService.set(GROUP_NAME_COOKIE_NAME, userData.rol, ...cookieOpts, undefined, secure, secure ? 'None' : 'Lax');
  }

  destroyUser(): void {
    this.cookieService.deleteAll();
  }

  getUserEmail(): string {
    return this.cookieService.get(USER_EMAIL_COOKIE_NAME);
  }

  getUserCompleteName(): string {
    return this.cookieService.get(USER_COMPLETE_NAME_COOKIE_NAME);
  }

  getUserId(): string {
    return this.cookieService.get(USER_ID_COOKIE_NAME);
  }

  getClienteId(): string {
    return this.cookieService.get(CLIENTE_ID_COOKIE_NAME);
  }

  getUserGroup(): string {
    return this.cookieService.get(GROUP_NAME_COOKIE_NAME);
  }
}
