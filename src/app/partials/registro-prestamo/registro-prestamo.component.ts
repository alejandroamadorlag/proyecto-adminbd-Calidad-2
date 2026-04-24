import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { LibrosService } from '../../services/libros.service';
import { PrestamosService } from '../../services/prestamos.service';
import { ClientesService } from 'src/app/services/clientes.service';
import { BibliotecariosService } from 'src/app/services/bibliotecarios.service';

declare const $: any;

export interface DatosLibros {
  id_libro: number;
  titulo: string;
}

export interface DatosClientes {
  id: number;
  user_id: number;
  first_name: string;
  last_name: string;
}

export interface DatosBibliotecarios {
  id: number;
  first_name: string;
  last_name: string;
}

@Component({
  selector: 'app-registro-prestamo',
  templateUrl: './registro-prestamo.component.html',
  styleUrls: ['./registro-prestamo.component.scss']
})
export class RegistroPrestamoComponent implements OnInit {

  @Input() rol: string = '';
  @Input() datosUser: any = {};
  @Input() id: string = '';

  public hide1: boolean = false;
  public hide2: boolean = false;
  public inputType1: string = 'password';
  public inputType2: string = 'password';
  public prestamo: any = {};
  public idPrestamo: number = 0;
  public errors: Record<string, string> = {};
  public editar: boolean = false;
  public token: string = '';

  public listaLibros: DatosLibros[] = [];
  public listaClientes: DatosClientes[] = [];
  public listaBibliotecarios: DatosBibliotecarios[] = [];

  constructor(
    private bibliotecariosService: BibliotecariosService,
    private clientesService: ClientesService,
    private librosService: LibrosService,
    private prestamosService: PrestamosService,
    private router: Router,
    public activatedRoute: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.prestamo = this.prestamosService.esquemaPrestamo();
    this.prestamo.id = this.id;

    this.obtenerListaLibros();
    this.obtenerListaClientes();
    this.obtenerListaBibliotecarios();

    const idParam = this.activatedRoute.snapshot.params['id'];
    if (idParam !== undefined) {
      this.editar = true;
      this.idPrestamo = idParam;
      this.obtenerPrestamoByID();
    }
  }

  public showPassword(): void {
    if (this.inputType1 === 'password') {
      this.inputType1 = 'text';
      this.hide1 = true;
    } else {
      this.inputType1 = 'password';
      this.hide1 = false;
    }
  }

  public showPwdConfirmar(): void {
    if (this.inputType2 === 'password') {
      this.inputType2 = 'text';
      this.hide2 = true;
    } else {
      this.inputType2 = 'password';
      this.hide2 = false;
    }
  }

  public regresar(): void {
    this.location.back();
  }

  public registrar(): void | false {
    this.errors = {};
    this.errors = this.prestamosService.validarPrestamo(this.prestamo, this.editar);

    if (!$.isEmptyObject(this.errors)) {
      return false;
    }

    this.prestamosService.registrarPrestamo(this.prestamo).subscribe(
      (_response) => {
        alert('Préstamo registrado correctamente');
        this.router.navigate(['home']);
      },
      (_error) => {
        alert('No se pudo registrar el préstamo');
      }
    );

    const dataLibro = { id_libro: this.prestamo.id_libro };
    this.prestamosService.libroInactivo(dataLibro).subscribe(
      (_response) => {},
      (_error) => { alert('No se pudo desactivar el libro'); }
    );

    const dataCliente = { id: this.prestamo.id_cliente };
    this.prestamosService.prestamosCliente(dataCliente).subscribe(
      (_response) => {},
      (_error) => { alert('No se pudo incrementar el número de préstamos'); }
    );
  }

  public obtenerPrestamoByID(): void {
    this.prestamosService.getPrestamoByID(this.idPrestamo).subscribe(
      (response) => {
        this.prestamo = {
          ...response,
          nombre_fecha_prestamo: response.prestamo?.nombre_fecha_prestamo,
          nombre_fecha_devol_esperada: response.prestamo?.nombre_fecha_devol_esperada,
          nombre_fecha_devol_real: response.prestamo?.nombre_fecha_devol_real,
          nombre_id_bibliotecario: response.prestamo?.nombre_id_bibliotecario,
          nombre_id_libro: response.prestamo?.nombre_id_libro,
          nombre_id_cliente: response.prestamo?.nombre_id_cliente,
        };
      },
      (_error) => {
        alert('No se pudieron obtener los datos del préstamo para editar');
      }
    );
  }

  public actualizar(): void | false {
    this.errors = {};
    this.errors = this.prestamosService.validarPrestamo(this.prestamo, this.editar);

    if (!$.isEmptyObject(this.errors)) {
      return false;
    }

    this.prestamosService.editarPrestamo(this.prestamo).subscribe(
      (_response) => {
        alert('Préstamo editado correctamente');
        this.router.navigate(['prestamos']);
      },
      (_error) => {
        alert('No se pudo editar el préstamo');
      }
    );

    const dataLibro = { id_libro: this.prestamo.id_libro };
    this.prestamosService.libroActivo(dataLibro).subscribe(
      (_response) => { alert('Libro activado correctamente'); },
      (_error) => { alert('No se pudo activar el libro'); }
    );
  }

  public soloLetras(event: KeyboardEvent): void {
    const char = event.key;
    const isLetter = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]$/.test(char);
    if (!isLetter) {
      event.preventDefault();
    }
  }

  public changeFecha1(event: any): void {
    this.prestamo.fecha_prestamo = event.value.toISOString().split('T')[0];
  }

  public changeFecha2(event: any): void {
    this.prestamo.fecha_devol_esperada = event.value.toISOString().split('T')[0];
  }

  public changeFecha3(event: any): void {
    this.prestamo.fecha_devol_real = event.value.toISOString().split('T')[0];
  }

  public obtenerListaLibros(): void {
    this.librosService.obtenerListaLibros().subscribe(
      (response: DatosLibros[]) => {
        this.listaLibros = response;
      },
      (_error) => {
        alert('No se pudo obtener la lista de libros');
      }
    );
  }

  public obtenerListaClientes(): void {
    this.clientesService.obtenerListaClientes().subscribe(
      (response: any[]) => {
        this.listaClientes = response.map(usuario => ({
          ...usuario,
          first_name: usuario.user.first_name,
          last_name: usuario.user.last_name,
        }));
      },
      (_error) => {
        alert('No se pudo obtener la lista de clientes');
      }
    );
  }

  public obtenerListaBibliotecarios(): void {
    this.bibliotecariosService.obtenerListaBibliotecarios().subscribe(
      (response: any[]) => {
        this.listaBibliotecarios = response.map(usuario => ({
          ...usuario,
          first_name: usuario.user.first_name,
          last_name: usuario.user.last_name,
        }));
      },
      (_error) => {
        alert('No se pudo obtener la lista de bibliotecarios');
      }
    );
  }
}
