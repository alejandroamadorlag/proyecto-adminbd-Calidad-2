import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { ClientesService } from 'src/app/services/clientes.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';

export interface DatosCliente {
  id: number;
  first_name: string;
  last_name: string;
  prestamos_solicitados: number;
}

@Component({
  selector: 'app-clientesact-screen',
  templateUrl: './clientesact-screen.component.html',
  styleUrls: ['./clientesact-screen.component.scss']
})
export class ClientesactScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaClientes: DatosCliente[] = [];

  displayedColumns: string[] = ['nombre', 'prestamos_solicitados'];
  dataSource = new MatTableDataSource<DatosCliente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public clientesService: ClientesService,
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
    this.clientesService.obtenerListaClientesMasActivos().subscribe(
      (response: any[]) => {
        this.listaClientes = response.map(usuario => ({
          ...usuario,
          first_name: usuario.user.first_name,
          last_name: usuario.user.last_name,
        }));
        this.dataSource = new MatTableDataSource<DatosCliente>(this.listaClientes);
      },
      (_error) => {
        alert('No se pudo obtener la lista de clientes');
      }
    );
  }
}
