import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { LibrosService } from 'src/app/services/libros.service';
import { PaginatorService } from 'src/app/services/tools/paginator.service';

export interface DatosLibro {
  id_libro: number;
  titulo: string;
  id_autor: string;
  id_genero: string;
  veces_prestado: number;
  is_active: number;
}

@Component({
  selector: 'app-librospo-screen',
  templateUrl: './librospo-screen.component.html',
  styleUrls: ['./librospo-screen.component.scss']
})
export class LibrospoScreenComponent implements OnInit {

  public nameUser: string = '';
  public rol: string = '';
  public token: string = '';
  public listaLibros: DatosLibro[] = [];

  displayedColumns: string[] = ['id', 'titulo', 'id_autor', 'id_genero', 'veces_prestado'];
  dataSource = new MatTableDataSource<DatosLibro>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  constructor(
    public facadeService: FacadeService,
    public librosService: LibrosService,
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
    this.librosService.obtenerListaLibrosPopulares().subscribe(
      (response: DatosLibro[]) => {
        this.listaLibros = response;
        if (this.listaLibros.length > 0) {
          this.dataSource = new MatTableDataSource<DatosLibro>(this.listaLibros);
        }
      },
      (_error) => {
        alert('No se pudo obtener la lista de libros populares');
      }
    );
  }
}
