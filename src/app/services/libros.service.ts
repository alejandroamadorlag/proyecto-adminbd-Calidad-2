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

export interface LibroData {
  titulo: string;
  id_autor: string;
  id_genero: string;
  fecha_registro: string;
}

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  public esquemaLibro(): LibroData {
    return {
      titulo: '',
      id_autor: '',
      id_genero: '',
      fecha_registro: '',
    };
  }

  public validarLibro(data: LibroData, _editar: boolean): Record<string, string> {
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.titulo)) {
      error['titulo'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.id_autor)) {
      error['id_autor'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.id_genero)) {
      error['id_genero'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.fecha_registro)) {
      error['fecha_registro'] = this.errorService.required;
    }

    return error;
  }

  public registrarLibro(data: LibroData): Observable<any> {
    return this.http.post<any>(`${environment.url_api}/libros/`, data, HTTP_OPTIONS);
  }

  public obtenerListaLibros(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-libros/`, { headers });
  }

  public obtenerListaLibrosPopulares(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-librospo/`, { headers });
  }

  public obtenerListaLibrosNoDisponibles(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-librosno/`, { headers });
  }

  public eliminarLibro(idLibro: number): Observable<any> {
    return this.http.put<any>(`${environment.url_api}/delete-libro/?id_libro=${idLibro}`, HTTP_OPTIONS);
  }
}
