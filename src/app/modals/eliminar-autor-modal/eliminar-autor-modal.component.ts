import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AutoresService } from 'src/app/services/autores.service';

@Component({
  selector: 'app-eliminar-autor-modal',
  templateUrl: './eliminar-autor-modal.component.html',
  styleUrls: ['./eliminar-autor-modal.component.scss']
})
export class EliminarAutorModalComponent {

  constructor(
    private autoresService: AutoresService,
    private dialogRef: MatDialogRef<EliminarAutorModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public cerrarModal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  public eliminar(): void {
    this.autoresService.eliminarAutor(this.data.id).subscribe(
      (_response: any) => {
        this.dialogRef.close({ isDelete: true });
      },
      (_error: any) => {
        this.dialogRef.close({ isDelete: false });
      }
    );
  }
}
