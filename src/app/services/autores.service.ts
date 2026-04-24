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

export interface AutorData {
  first_name: string;
  last_name: string;
  nacionalidad: string;
}

@Injectable({
  providedIn: 'root'
})
export class AutoresService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  public esquemaAutor(): AutorData {
    return {
      first_name: '',
      last_name: '',
      nacionalidad: '',
    };
  }

  public validarAutor(data: AutorData, _editar: boolean): Record<string, string> {
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.first_name)) {
      error['first_name'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.last_name)) {
      error['last_name'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.nacionalidad)) {
      error['nacionalidad'] = this.errorService.required;
    }

    return error;
  }

  public registrarAutor(data: AutorData): Observable<any> {
    return this.http.post<any>(`${environment.url_api}/autores/`, data, HTTP_OPTIONS);
  }

  public obtenerListaAutores(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-autores/`, { headers });
  }

  public eliminarAutor(idAutor: number): Observable<any> {
    return this.http.put<any>(`${environment.url_api}/delete-autor/?id=${idAutor}`, HTTP_OPTIONS);
  }
}
