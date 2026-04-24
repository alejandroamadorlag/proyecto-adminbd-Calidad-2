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

export interface GeneroData {
  nombre_genero: string;
}

@Injectable({
  providedIn: 'root'
})
export class GenerosService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  public esquemaGenero(): GeneroData {
    return { nombre_genero: '' };
  }

  public validarGenero(data: GeneroData, _editar: boolean): Record<string, string> {
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.nombre_genero)) {
      error['nombre_genero'] = this.errorService.required;
    }

    return error;
  }

  public registrarGenero(data: GeneroData): Observable<any> {
    return this.http.post<any>(`${environment.url_api}/generos/`, data, HTTP_OPTIONS);
  }

  public obtenerListaGeneros(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-generos/`, { headers });
  }

  public eliminarGenero(idGenero: number): Observable<any> {
    return this.http.put<any>(`${environment.url_api}/delete-genero/?id=${idGenero}`, HTTP_OPTIONS);
  }
}
