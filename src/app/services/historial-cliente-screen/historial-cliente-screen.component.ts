import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { PrestamosService } from 'src/app/services/prestamos.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';

export interface DatosPrestamo {
  id: number;
  fecha_prestamo: string;
  fecha_devol_esperada: string;
  fecha_devol_real: string;
  id_bibliotecario: string;
  id_libro: string;
  id_cliente: string;
  estado: string;
  is_active: number;
}

@Component({
  selector: 'app-historial-cliente-screen',
  templateUrl: './historial-cliente-screen.component.html',
  styleUrls: ['./historial-cliente-screen.component.scss']
})
export class HistorialClienteScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public idCliente: string = '';
  public token: string = '';
  public listaPrestamos: DatosPrestamo[] = [];

  displayedColumns: string[] = [
    'id', 'fecha_prestamo', 'fecha_devol_esperada', 'fecha_devol_real',
    'id_bibliotecario', 'id_libro', 'id_cliente', 'estado'
  ];
  dataSource = new MatTableDataSource<DatosPrestamo>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public prestamosService: PrestamosService,
    public activatedRoute: ActivatedRoute,
    private paginatorService: PaginatorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.nameUser = this.facadeService.getUserCompleteName();
    this.rol = this.facadeService.getUserGroup();
    this.idCliente = this.facadeService.getClienteId();
    this.token = this.facadeService.getSessionToken();

    if (this.token === '') {
      this.router.navigate(['']);
      return;
    }

    this.obtenerHistorial();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerHistorial(): void {
    this.prestamosService.obtenerHistorialCliente(this.idCliente).subscribe(
      (response: DatosPrestamo[]) => {
        this.listaPrestamos = response;
        if (this.listaPrestamos.length > 0) {
          this.dataSource = new MatTableDataSource<DatosPrestamo>(this.listaPrestamos);
        }
      },
      (_error) => {
        alert('Este cliente no cuenta con historial');
      }
    );
  }

  public goEditar(idPrestamo: number): void {
    this.router.navigate([`registro-prestamo/${idPrestamo}`]);
  }
}
