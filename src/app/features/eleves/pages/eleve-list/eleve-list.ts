import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EleveService } from '../../services/eleve.service';
import { Eleve } from '../../models/eleve.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-eleve-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './eleve-list.html',
  styleUrl: './eleve-list.scss'
})
export class EleveList implements OnInit {

  private readonly service = inject(EleveService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  eleves: Eleve[] = [];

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
        this.eleves = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les élèves.';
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
        this.eleves = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de rechercher les élèves.';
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

  async activate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Activer cet élève ?');

    if (!confirmed) {
      return;
    }

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Élève activé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Activation impossible');
      }
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver cet élève ?');

    if (!confirmed) {
      return;
    }

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Élève désactivé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Désactivation impossible');
      }
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cet élève ?');

    if (!confirmed) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Élève supprimé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Suppression impossible');
      }
    });
  }

  add(): void {
    this.router.navigate(['/eleves/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/eleves', id, 'edit']);
  }
}