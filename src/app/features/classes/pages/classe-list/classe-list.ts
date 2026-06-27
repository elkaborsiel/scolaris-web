import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ClasseService } from '../../services/classe.service';
import { Classe } from '../../models/classe.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-classe-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './classe-list.html',
  styleUrl: './classe-list.scss'
})
export class ClasseList implements OnInit {

  private readonly service = inject(ClasseService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  classes: Classe[] = [];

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
        this.classes = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les classes.';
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
        this.classes = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de rechercher les classes.';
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
    const confirmed = await this.alert.confirm('Activer cette classe ?');

    if (!confirmed) {
      return;
    }

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Classe activée avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Activation impossible');
      }
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver cette classe ?');

    if (!confirmed) {
      return;
    }

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Classe désactivée avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Désactivation impossible');
      }
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cette classe ?');

    if (!confirmed) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Classe supprimée avec succès');
        this.load();
      },
      error: () => {
        this.alert.error('Suppression impossible');
      }
    });
  }

  add(): void {
    this.router.navigate(['/classes/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/classes', id, 'edit']);
  }
}