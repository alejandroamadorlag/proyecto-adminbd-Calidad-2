import { Injectable } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';

@Injectable({
  providedIn: 'root'
})
export class PaginatorService {

  /**
   * Configura las etiquetas del paginador en español.
   * Centraliza la lógica repetida en todos los screen components.
   */
  public configurarEspanol(paginator: MatPaginator): void {
    paginator._intl.itemsPerPageLabel = 'Registros por página';
    paginator._intl.firstPageLabel = 'Primera página';
    paginator._intl.lastPageLabel = 'Última página';
    paginator._intl.previousPageLabel = 'Página anterior';
    paginator._intl.nextPageLabel = 'Página siguiente';
    paginator._intl.getRangeLabel = (page: number, pageSize: number, length: number): string => {
      if (length === 0 || pageSize === 0) {
        return `0 / ${length}`;
      }
      const safeLength = Math.max(length, 0);
      const startIndex = page * pageSize;
      const endIndex = startIndex < safeLength
        ? Math.min(startIndex + pageSize, safeLength)
        : startIndex + pageSize;
      return `${startIndex + 1} - ${endIndex} de ${safeLength}`;
    };
  }

  /**
   * Inicializa el paginador con un pequeño delay para asegurar
   * que el componente esté renderizado antes de asignarlo.
   */
  public initPaginator(paginator: MatPaginator, delay: number = 500): void {
    setTimeout(() => {
      this.configurarEspanol(paginator);
    }, delay);
  }
}
