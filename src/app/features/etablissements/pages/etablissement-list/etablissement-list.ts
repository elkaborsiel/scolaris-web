import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Etablissement } from '../../../dashboard/etablissements/models/etablissement.model';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';
import { AlertService } from '../../../../core/services/alert.service';


@Component({
  selector: 'app-etablissement-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './etablissement-list.html',
  styleUrl: './etablissement-list.scss'
})
export class EtablissementList implements OnInit {

  private readonly service = inject(EtablissementService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  etablissements: Etablissement[] = [];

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
        this.etablissements = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les établissements.';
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
        this.etablissements = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de rechercher les établissements.';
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

  activate(id: number): void {
    this.service.activate(id).subscribe(() => this.load());
  }

  deactivate(id: number): void {
    this.service.deactivate(id).subscribe(() => this.load());
  }

  async delete(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm(
        'Supprimer cet établissement ?'
      );

    if (!confirmed) {
      return;
    }

    this.service.delete(id)
      .subscribe({
        next: () => {

          this.alert.success(
            'Établissement supprimé'
          );

          this.load();
        },

        error: () => {

          this.alert.error(
            'Suppression impossible'
          );
        }
      });
  }

  add(): void {
    this.router.navigate(['/etablissements/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/etablissements', id, 'edit']);
  }
}