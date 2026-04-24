import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PrestamosService } from 'src/app/services/prestamos.service';

@Component({
  selector: 'app-eliminar-prestamo-modal',
  templateUrl: './eliminar-prestamo-modal.component.html',
  styleUrls: ['./eliminar-prestamo-modal.component.scss']
})
export class EliminarPrestamoModalComponent {

  constructor(
    private prestamosService: PrestamosService,
    private dialogRef: MatDialogRef<EliminarPrestamoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public cerrarModal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  public eliminar(): void {
    this.prestamosService.eliminarPrestamo(this.data.id).subscribe(
      (_response: any) => {
        this.dialogRef.close({ isDelete: true });
      },
      (_error: any) => {
        this.dialogRef.close({ isDelete: false });
      }
    );
  }
}
