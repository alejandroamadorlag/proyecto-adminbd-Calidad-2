import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { BibliotecariosService } from 'src/app/services/bibliotecarios.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarBiblioModalComponent } from 'src/app/modals/eliminar-biblio-modal/eliminar-biblio-modal.component';

export interface DatosBibliotecario {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  rfc: string;
  direccion: string;
}

@Component({
  selector: 'app-bibliotecario-screen',
  templateUrl: './bibliotecario-screen.component.html',
  styleUrls: ['./bibliotecario-screen.component.scss']
})
export class BibliotecarioScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaBibliotecarios: DatosBibliotecario[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'email', 'telefono', 'rfc', 'direccion', 'editar'];
  dataSource = new MatTableDataSource<DatosBibliotecario>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public bibliotecariosService: BibliotecariosService,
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

    this.obtenerBibliotecarios();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerBibliotecarios(): void {
    this.bibliotecariosService.obtenerListaBibliotecarios().subscribe(
      (response: any[]) => {
        this.listaBibliotecarios = response.map(usuario => ({
          ...usuario,
          first_name: usuario.user.first_name,
          last_name: usuario.user.last_name,
          email: usuario.user.email,
        }));
        this.dataSource = new MatTableDataSource<DatosBibliotecario>(this.listaBibliotecarios);
      },
      (_error) => {
        alert('No se pudo obtener la lista de bibliotecarios');
      }
    );
  }

  public goEditar(idUser: number): void {
    this.router.navigate([`registro/bibliotecario/${idUser}`]);
  }

  public delete(idBiblio: number): void {
    const dialogRef = this.dialog.open(EliminarBiblioModalComponent, {
      data: { id: idBiblio },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Bibliotecario eliminado correctamente');
        window.location.reload();
      } else {
        alert('Bibliotecario no eliminado');
      }
    });
  }
}
