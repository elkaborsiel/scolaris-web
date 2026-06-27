import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { RetardService } from '../../services/retard.service';
import { Retard } from '../../models/retard.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-retard-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './retard-list.html',
  styleUrl: './retard-list.scss'
})
export class RetardList implements OnInit {

  private readonly service = inject(RetardService);
  private readonly router = inject(Router);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  retards: Retard[] = [];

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
        this.retards = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les retards.';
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
    this.router.navigate(['/retards/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/retards', id, 'edit']);
  }

  async justify(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Justifier ce retard ?');
    if (!confirmed) return;

    this.service.justify(id).subscribe({
      next: () => {
        this.alert.success('Retard justifié');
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
    const confirmed = await this.alert.confirm('Activer ce retard ?');
    if (!confirmed) return;

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Retard activé');
        this.load();
      },
      error: () => this.alert.error('Activation impossible')
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver ce retard ?');
    if (!confirmed) return;

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Retard désactivé');
        this.load();
      },
      error: () => this.alert.error('Désactivation impossible')
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer ce retard ?');
    if (!confirmed) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Retard supprimé');
        this.load();
      },
      error: () => this.alert.error('Suppression impossible')
    });
  }
}