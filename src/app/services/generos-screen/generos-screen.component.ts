import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { GenerosService } from 'src/app/services/generos.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarGeneroModalComponent } from 'src/app/modals/eliminar-genero-modal/eliminar-genero-modal.component';

export interface DatosGenero {
  id: number;
  nombre_genero: string;
  is_active: number;
}

@Component({
  selector: 'app-generos-screen',
  templateUrl: './generos-screen.component.html',
  styleUrls: ['./generos-screen.component.scss']
})
export class GenerosScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaGeneros: DatosGenero[] = [];

  displayedColumns: string[] = ['id', 'nombre_genero', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosGenero>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public generosService: GenerosService,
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

    this.obtenerGeneros();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerGeneros(): void {
    this.generosService.obtenerListaGeneros().subscribe(
      (response: DatosGenero[]) => {
        this.listaGeneros = response;
        if (this.listaGeneros.length > 0) {
          this.dataSource = new MatTableDataSource<DatosGenero>(this.listaGeneros);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de géneros');
      }
    );
  }

  public delete(idGenero: number): void {
    const dialogRef = this.dialog.open(EliminarGeneroModalComponent, {
      data: { id: idGenero },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Género eliminado correctamente');
        window.location.reload();
      } else {
        alert('Género no eliminado');
      }
    });
  }
}
