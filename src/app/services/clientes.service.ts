import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { FacadeService } from './facade.service';

const HTTP_OPTIONS = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

export interface ClienteData {
  rol: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirmar_password: string;
  telefono: string;
  direccion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  public esquemaCliente(): ClienteData {
    return {
      rol: '',
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirmar_password: '',
      telefono: '',
      direccion: ''
    };
  }

  public validarCliente(data: ClienteData, editar: boolean): Record<string, string> {
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.first_name)) {
      error['first_name'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.last_name)) {
      error['last_name'] = this.errorService.required;
    }

    if (!this.validatorService.required(data.email)) {
      error['email'] = this.errorService.required;
    } else if (!this.validatorService.max(data.email, 40)) {
      error['email'] = this.errorService.max(40);
    } else if (!this.validatorService.email(data.email)) {
      error['email'] = this.errorService.email;
    }

    if (!editar) {
      if (!this.validatorService.required(data.password)) {
        error['password'] = this.errorService.required;
      }
      if (!this.validatorService.required(data.confirmar_password)) {
        error['confirmar_password'] = this.errorService.required;
      }
    }

    if (!this.validatorService.required(data.telefono)) {
      error['telefono'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.direccion)) {
      error['direccion'] = this.errorService.required;
    }

    return error;
  }

  public registrarCliente(data: ClienteData): Observable<any> {
    return this.http.post<any>(`${environment.url_api}/clientes/`, data, HTTP_OPTIONS);
  }

  public obtenerListaClientes(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-clientes/`, { headers });
  }

  public obtenerListaClientesMasActivos(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-clientesmas/`, { headers });
  }

  public eliminarCliente(idCliente: number): Observable<any> {
    return this.http.put<any>(`${environment.url_api}/delete-cliente/?id=${idCliente}`, HTTP_OPTIONS);
  }
}
