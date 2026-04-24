import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { ClientesService } from 'src/app/services/clientes.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';
import { EliminarClienteModalComponent } from 'src/app/modals/eliminar-cliente-modal/eliminar-cliente-modal.component';

export interface DatosCliente {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  direccion: string;
}

@Component({
  selector: 'app-cliente-screen',
  templateUrl: './cliente-screen.component.html',
  styleUrls: ['./cliente-screen.component.scss']
})
export class ClienteScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaClientes: DatosCliente[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'email', 'telefono', 'direccion', 'editar'];
  dataSource = new MatTableDataSource<DatosCliente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public clientesService: ClientesService,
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

    this.obtenerClientes();
    this.initPaginator();
  }

  public initPaginator(): void {
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.paginatorService.configurarEspanol(this.paginator);
    }, 500);
  }

  public obtenerClientes(): void {
    this.clientesService.obtenerListaClientes().subscribe(
      (response: any[]) => {
        this.listaClientes = response.map(usuario => ({
          ...usuario,
          first_name: usuario.user.first_name,
          last_name: usuario.user.last_name,
          email: usuario.user.email,
        }));
        this.dataSource = new MatTableDataSource<DatosCliente>(this.listaClientes);
      },
      (_error) => {
        alert('No se pudo obtener la lista de clientes');
      }
    );
  }

  public goEditar(idUser: number): void {
    this.router.navigate([`registro/cliente/${idUser}`]);
  }

  public delete(idCliente: number): void {
    const dialogRef = this.dialog.open(EliminarClienteModalComponent, {
      data: { id: idCliente },
      height: '288px',
      width: '328px',
    });

    dialogRef.afterClosed().subscribe((result: { isDelete: boolean }) => {
      if (result?.isDelete) {
        alert('Cliente eliminado correctamente');
        window.location.reload();
      } else {
        alert('Cliente no eliminado');
      }
    });
  }
}
