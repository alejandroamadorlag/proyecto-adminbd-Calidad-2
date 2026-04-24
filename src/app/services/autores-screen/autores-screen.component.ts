import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { AutoresService } from 'src/app/services/autores.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarAutorModalComponent } from 'src/app/modals/eliminar-autor-modal/eliminar-autor-modal.component';

export interface DatosAutor {
  id: number;
  first_name: string;
  last_name: string;
  nacionalidad: string;
  is_active: number;
}

@Component({
  selector: 'app-autores-screen',
  templateUrl: './autores-screen.component.html',
  styleUrls: ['./autores-screen.component.scss']
})
export class AutoresScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaAutores: DatosAutor[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'nacionalidad', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosAutor>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public autoresService: AutoresService,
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

    this.obtenerAutores();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerAutores(): void {
    this.autoresService.obtenerListaAutores().subscribe(
      (response: DatosAutor[]) => {
        this.listaAutores = response;
        if (this.listaAutores.length > 0) {
          this.dataSource = new MatTableDataSource<DatosAutor>(this.listaAutores);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de autores');
      }
    );
  }

  public delete(idAutor: number): void {
    const dialogRef = this.dialog.open(EliminarAutorModalComponent, {
      data: { id: idAutor },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Autor eliminado correctamente');
        window.location.reload();
      } else {
        alert('Autor no eliminado');
      }
    });
  }
}
