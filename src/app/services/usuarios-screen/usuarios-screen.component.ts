import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { BibliotecariosService } from 'src/app/services/bibliotecarios.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarBiblioModalComponent } from 'src/app/modals/eliminar-biblio-modal/eliminar-biblio-modal.component';

export interface DatosUsuario {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

@Component({
  selector: 'app-usuarios-screen',
  templateUrl: './usuarios-screen.component.html',
  styleUrls: ['./usuarios-screen.component.scss']
})
export class UsuariosScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaUsers: DatosUsuario[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'email', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosUsuario>([]);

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

    this.obtenerUsuarios();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerUsuarios(): void {
    this.bibliotecariosService.obtenerListaUsers().subscribe(
      (response: DatosUsuario[]) => {
        this.listaUsers = response;
        if (this.listaUsers.length > 0) {
          this.dataSource = new MatTableDataSource<DatosUsuario>(this.listaUsers);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de usuarios');
      }
    );
  }

  public goEditar(idUser: number): void {
    this.router.navigate([`registro/usuario/${idUser}`]);
  }

  public delete(idBiblio: number): void {
    const dialogRef = this.dialog.open(EliminarBiblioModalComponent, {
      data: { id: idBiblio },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Usuario eliminado correctamente');
        window.location.reload();
      } else {
        alert('Usuario no eliminado');
      }
    });
  }
}
