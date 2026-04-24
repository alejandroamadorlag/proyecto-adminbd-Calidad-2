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

export interface PrestamoData {
  fecha_prestamo: string;
  fecha_devol_esperada: string;
  fecha_devol_real: string;
  id_bibliotecario: string;
  id_libro: string;
  id_cliente: string;
}

@Injectable({
  providedIn: 'root'
})
export class PrestamosService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  public esquemaPrestamo(): PrestamoData {
    return {
      fecha_prestamo: '',
      fecha_devol_esperada: '',
      fecha_devol_real: '',
      id_bibliotecario: '',
      id_libro: '',
      id_cliente: '',
    };
  }

  public validarPrestamo(data: PrestamoData, _editar: boolean): Record<string, string> {
    const error: Record<string, string> = {};

    if (!this.validatorService.required(data.fecha_prestamo)) {
      error['fecha_prestamo'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.fecha_devol_esperada)) {
      error['fecha_devol_esperada'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.id_bibliotecario)) {
      error['id_bibliotecario'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.id_libro)) {
      error['id_libro'] = this.errorService.required;
    }
    if (!this.validatorService.required(data.id_cliente)) {
      error['id_cliente'] = this.errorService.required;
    }

    return error;
  }

  public registrarPrestamo(data: PrestamoData): Observable<any> {
    return this.http.post<any>(`${environment.url_api}/prestamos/`, data, HTTP_OPTIONS);
  }

  public libroInactivo(data: { id_libro: string | number }): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.put<any>(`${environment.url_api}/libro-inactivo/`, data, { headers });
  }

  public libroActivo(data: { id_libro: string | number }): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.put<any>(`${environment.url_api}/libro-activo/`, data, { headers });
  }

  public prestamosCliente(data: { id: string | number }): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.put<any>(`${environment.url_api}/cliente-prestamos/`, data, { headers });
  }

  public obtenerListaPrestamos(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-prestamos/`, { headers });
  }

  public obtenerListaHistorial(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/historial/`, { headers });
  }

  public obtenerHistorialCliente(idCliente: string): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<any>(`${environment.url_api}/lista-prestamos-cliente/?id=${idCliente}`, { headers });
  }

  public getPrestamoByID(idPrestamo: number): Observable<any> {
    return this.http.get<any>(`${environment.url_api}/prestamos/?id=${idPrestamo}`, HTTP_OPTIONS);
  }

  public editarPrestamo(data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.put<any>(`${environment.url_api}/prestamos-edit/`, data, { headers });
  }

  public eliminarPrestamo(idPrestamo: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete<any>(`${environment.url_api}/prestamos-edit/?id=${idPrestamo}`, { headers });
  }
}
