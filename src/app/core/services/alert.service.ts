import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  success(message: string): void {
    Swal.fire({
      icon: 'success',
      title: 'Succès',
      text: message,
      confirmButtonColor: '#2563eb'
    });
  }

  error(message: string): void {
    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: message,
      confirmButtonColor: '#dc2626'
    });
  }

  warning(message: string): void {
    Swal.fire({
      icon: 'warning',
      title: 'Attention',
      text: message
    });
  }

  async confirm(message: string): Promise<boolean> {

    const result = await Swal.fire({
      title: 'Confirmation',
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non',
      confirmButtonColor: '#2563eb'
    });

    return result.isConfirmed;
  }
}