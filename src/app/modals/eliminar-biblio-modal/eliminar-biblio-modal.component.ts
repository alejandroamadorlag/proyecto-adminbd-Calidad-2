import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BibliotecariosService } from 'src/app/services/bibliotecarios.service';

@Component({
  selector: 'app-eliminar-biblio-modal',
  templateUrl: './eliminar-biblio-modal.component.html',
  styleUrls: ['./eliminar-biblio-modal.component.scss']
})
export class EliminarBiblioModalComponent {

  constructor(
    private bibliotecariosService: BibliotecariosService,
    private dialogRef: MatDialogRef<EliminarBiblioModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public cerrarModal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  public eliminar(): void {
    this.bibliotecariosService.eliminarBiblio(this.data.id).subscribe(
      (_response: any) => {
        this.dialogRef.close({ isDelete: true });
      },
      (_error: any) => {
        this.dialogRef.close({ isDelete: false });
      }
    );
  }
}
