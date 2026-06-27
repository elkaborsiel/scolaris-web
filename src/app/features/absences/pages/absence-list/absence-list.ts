import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Absence } from '../../models/absence.model';
import { AlertService } from '../../../../core/services/alert.service';
import { AbsenceService } from '../../services/absence.service';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './absence-list.html',
  styleUrl: './absence-list.scss'
})
export class AbsenceList implements OnInit {

  private readonly service = inject(AbsenceService);
  private readonly router = inject(Router);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  absences: Absence[] = [];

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
        this.absences = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les absences.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  previousPage(): void {
    if (this.page === 0) return;
    this.page--;
    this.load();
  }

  nextPage(): void {
    if (this.page >= this.totalPages - 1) return;
    this.page++;
    this.load();
  }

  add(): void {
    this.router.navigate(['/absences/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/absences', id, 'edit']);
  }

  async justify(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Justifier cette absence ?');
    if (!confirmed) return;

    this.service.justify(id).subscribe({
      next: () => {
        this.alert.success('Absence justifiée');
        this.load();
      },
      error: () => this.alert.error('Justification impossible')
    });
  }

  async reject(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Rejeter cette justification ?');
    if (!confirmed) return;

    this.service.reject(id).subscribe({
      next: () => {
        this.alert.success('Justification rejetée');
        this.load();
      },
      error: () => this.alert.error('Rejet impossible')
    });
  }

  async activate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Activer cette absence ?');
    if (!confirmed) return;

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Absence activée');
        this.load();
      },
      error: () => this.alert.error('Activation impossible')
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver cette absence ?');
    if (!confirmed) return;

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Absence désactivée');
        this.load();
      },
      error: () => this.alert.error('Désactivation impossible')
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cette absence ?');
    if (!confirmed) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Absence supprimée');
        this.load();
      },
      error: () => this.alert.error('Suppression impossible')
    });
  }
}