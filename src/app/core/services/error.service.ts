import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {
  private errorSubject = new Subject<string>();
  error$ = this.errorSubject.asObservable();

  handleError(error: any): string {
    let userFriendlyMessage = 'Ocurrió un error inesperado';

    if (error.status === 0) {
      userFriendlyMessage = 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo.';
    } else if (error.status === 400) {
      if (typeof error.error?.message === 'string') {
        userFriendlyMessage = error.error.message;
      } else if (error.error?.message) {
        userFriendlyMessage = 'Error de validación. Revisa los campos del formulario.';
      } else {
        userFriendlyMessage = 'Solicitud incorrecta. Verifica los datos enviados.';
      }
    } else if (error.status === 404) {
      userFriendlyMessage = 'El recurso solicitado no existe.';
    } else if (error.status === 500) {
      userFriendlyMessage = 'Error interno del servidor. Intenta nuevamente más tarde.';
    }

    this.errorSubject.next(userFriendlyMessage);
    console.error('Error original:', error);
    
    return userFriendlyMessage;
  }

  clearError() {
    this.errorSubject.next('');
  }
}