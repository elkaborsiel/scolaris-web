import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ParentTuteurService } from '../../services/parent-tuteur.service';
import { ParentTuteur } from '../../models/parent-tuteur.model';
import { AlertService } from '../../../../core/services/alert.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-parent-tuteur-list',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './parent-tuteur-list.html',
  styleUrl: './parent-tuteur-list.scss'
})
export class ParentTuteurList implements OnInit {

  private readonly service = inject(ParentTuteurService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  parents: ParentTuteur[] = [];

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
        this.parents = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les parents/tuteurs.';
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
        this.parents = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de rechercher les parents/tuteurs.';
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
    const confirmed = await this.alert.confirm('Activer ce parent/tuteur ?');

    if (!confirmed) {
      return;
    }

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Parent/tuteur activé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Activation impossible');
      }
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver ce parent/tuteur ?');

    if (!confirmed) {
      return;
    }

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Parent/tuteur désactivé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Désactivation impossible');
      }
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer ce parent/tuteur ?');

    if (!confirmed) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Parent/tuteur supprimé avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Suppression impossible');
      }
    });
  }

  add(): void {
    this.router.navigate(['/parents-tuteurs/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/parents-tuteurs', id, 'edit']);
  }
}