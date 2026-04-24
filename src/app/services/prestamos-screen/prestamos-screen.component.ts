import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { PrestamosService } from 'src/app/services/prestamos.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarPrestamoModalComponent } from 'src/app/modals/eliminar-prestamo-modal/eliminar-prestamo-modal.component';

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
  selector: 'app-prestamos-screen',
  templateUrl: './prestamos-screen.component.html',
  styleUrls: ['./prestamos-screen.component.scss']
})
export class PrestamosScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaPrestamos: DatosPrestamo[] = [];

  displayedColumns: string[] = [
    'id', 'fecha_prestamo', 'fecha_devol_esperada', 'fecha_devol_real',
    'id_bibliotecario', 'id_libro', 'id_cliente', 'estado', 'editar', 'eliminar'
  ];
  dataSource = new MatTableDataSource<DatosPrestamo>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public prestamosService: PrestamosService,
    public dialog: MatDialog,
    private paginatorService: PaginatorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.nameUser = this.facadeService.getUserCompleteName();
    this.rol = this.facadeService.getUserGroup();
    this.token = this.facadeService.getSessionToken();

    if (this.token === '') {
      this.router.navigate(['']);
      return;
    }

    this.obtenerPrestamos();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerPrestamos(): void {
    this.prestamosService.obtenerListaPrestamos().subscribe(
      (response: DatosPrestamo[]) => {
        this.listaPrestamos = response;
        if (this.listaPrestamos.length > 0) {
          this.dataSource = new MatTableDataSource<DatosPrestamo>(this.listaPrestamos);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de préstamos');
      }
    );
  }

  public goEditar(idPrestamo: number): void {
    this.router.navigate([`registro-prestamo/${idPrestamo}`]);
  }

  public delete(idPrestamo: number): void {
    const dialogRef = this.dialog.open(EliminarPrestamoModalComponent, {
      data: { id: idPrestamo },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Préstamo eliminado correctamente');
        window.location.reload();
      } else {
        alert('Préstamo no eliminado');
      }
    });
  }
}
