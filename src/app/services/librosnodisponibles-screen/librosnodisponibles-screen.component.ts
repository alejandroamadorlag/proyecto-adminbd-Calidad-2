import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { LibrosService } from 'src/app/services/libros.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarLibroModalComponent } from 'src/app/modals/eliminar-libro-modal/eliminar-libro-modal.component';

export interface DatosLibro {
  id_libro: number;
  titulo: string;
  id_autor: string;
  id_genero: string;
  fecha_registro: string;
  is_active: number;
}

@Component({
  selector: 'app-librosnodisponibles-screen',
  templateUrl: './librosnodisponibles-screen.component.html',
  styleUrls: ['./librosnodisponibles-screen.component.scss']
})
export class LibrosnodisponiblesScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaLibros: DatosLibro[] = [];

  displayedColumns: string[] = ['id', 'titulo', 'id_autor', 'id_genero', 'fecha_registro', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosLibro>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public librosService: LibrosService,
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

    this.obtenerLibros();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerLibros(): void {
    this.librosService.obtenerListaLibrosNoDisponibles().subscribe(
      (response: DatosLibro[]) => {
        this.listaLibros = response;
        if (this.listaLibros.length > 0) {
          this.dataSource = new MatTableDataSource<DatosLibro>(this.listaLibros);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de libros');
      }
    );
  }

  public delete(idLibro: number): void {
    const dialogRef = this.dialog.open(EliminarLibroModalComponent, {
      data: { id_libro: idLibro },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Libro eliminado correctamente');
        window.location.reload();
      } else {
        alert('Libro no eliminado');
      }
    });
  }
}
