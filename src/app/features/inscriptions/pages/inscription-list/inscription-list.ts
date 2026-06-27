import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { InscriptionService } from '../../services/inscription.service';
import { Inscription } from '../../models/inscription.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-inscription-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inscription-list.html',
  styleUrl: './inscription-list.scss'
})
export class InscriptionList implements OnInit {

  private readonly service = inject(InscriptionService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  inscriptions: Inscription[] = [];

  loading = false;
  errorMessage = '';

  keyword = '';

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
        this.inscriptions = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les inscriptions.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  search(): void {
    this.page = 0;
    this.searchInternal();
  }

  private searchInternal(): void {
    if (!this.keyword.trim()) {
      this.load();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.service.search(this.keyword, this.page, this.size).subscribe({
      next: response => {
        this.inscriptions = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de rechercher les inscriptions.';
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
    this.keyword.trim() ? this.searchInternal() : this.load();
  }

  nextPage(): void {
    if (this.page >= this.totalPages - 1) {
      return;
    }

    this.page++;
    this.keyword.trim() ? this.searchInternal() : this.load();
  }

  async cancel(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Annuler cette inscription ?');

    if (!confirmed) {
      return;
    }

    this.service.cancel(id).subscribe({
      next: () => {
        this.alert.success('Inscription annulée avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Annulation impossible');
      }
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cette inscription ?');

    if (!confirmed) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Inscription supprimée avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Suppression impossible');
      }
    });
  }

  add(): void {
    this.router.navigate(['/inscriptions/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/inscriptions', id, 'edit']);
  }
}