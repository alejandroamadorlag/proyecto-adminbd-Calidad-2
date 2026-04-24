import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { LibrosService } from 'src/app/services/libros.service';

@Component({
  selector: 'app-eliminar-libro-modal',
  templateUrl: './eliminar-libro-modal.component.html',
  styleUrls: ['./eliminar-libro-modal.component.scss']
})
export class EliminarLibroModalComponent {

  constructor(
    private librosService: LibrosService,
    private dialogRef: MatDialogRef<EliminarLibroModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public cerrarModal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  public eliminar(): void {
    this.librosService.eliminarLibro(this.data.id_libro).subscribe(
      (_response: any) => {
        this.dialogRef.close({ isDelete: true });
      },
      (_error: any) => {
        this.dialogRef.close({ isDelete: false });
      }
    );
  }
}
