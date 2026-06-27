import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { EnseignementService } from '../../services/enseignement.service';
import { Enseignement } from '../../models/enseignement.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-enseignement-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enseignement-list.html',
  styleUrl: './enseignement-list.scss'
})
export class EnseignementList implements OnInit {

  private readonly service = inject(EnseignementService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  enseignements: Enseignement[] = [];

  loading = false;
  errorMessage = '';

  page = 0;
  size = 10;

  totalPages = 0;
  totalElements = 0;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.service.findAll(this.page, this.size).subscribe({
      next: response => {
        this.enseignements = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les enseignements.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  previousPage(): void {
    if (this.page === 0) {
      return;
    }

    this.page--;
    this.load();
  }

  nextPage(): void {
    if (this.page >= this.totalPages - 1) {
      return;
    }

    this.page++;
    this.load();
  }

  async activate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Activer cet enseignement ?');

    if (!confirmed) {
      return;
    }

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Enseignement activé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Activation impossible');
      }
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver cet enseignement ?');

    if (!confirmed) {
      return;
    }

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Enseignement désactivé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Désactivation impossible');
      }
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cet enseignement ?');

    if (!confirmed) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Enseignement supprimé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Suppression impossible');
      }
    });
  }

  add(): void {
    this.router.navigate(['/enseignements/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/enseignements', id, 'edit']);
  }
}