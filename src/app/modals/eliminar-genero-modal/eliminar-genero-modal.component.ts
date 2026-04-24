import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { GenerosService } from 'src/app/services/generos.service';

@Component({
  selector: 'app-eliminar-genero-modal',
  templateUrl: './eliminar-genero-modal.component.html',
  styleUrls: ['./eliminar-genero-modal.component.scss']
})
export class EliminarGeneroModalComponent {

  constructor(
    private generosService: GenerosService,
    private dialogRef: MatDialogRef<EliminarGeneroModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public cerrarModal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  public eliminar(): void {
    this.generosService.eliminarGenero(this.data.id).subscribe(
      (_response: any) => {
        this.dialogRef.close({ isDelete: true });
      },
      (_error: any) => {
        this.dialogRef.close({ isDelete: false });
      }
    );
  }
}
