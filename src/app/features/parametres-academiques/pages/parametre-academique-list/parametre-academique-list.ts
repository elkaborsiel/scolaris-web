import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ParametreAcademiqueService } from '../../services/parametre-academique.service';
import { ParametreAcademique } from '../../models/parametre-academique.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-parametre-academique-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parametre-academique-list.html',
  styleUrl: './parametre-academique-list.scss'
})
export class ParametreAcademiqueList implements OnInit {

  private readonly service = inject(ParametreAcademiqueService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  data: ParametreAcademique[] = [];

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

    this.service.findAll(this.page, this.size)
      .subscribe({
        next: response => {

          this.data = response.content ?? [];
          this.totalPages = response.totalPages ?? 0;
          this.totalElements = response.totalElements ?? 0;

          this.loading = false;
          this.cdr.detectChanges();
        },
        error: error => {

          console.error(error);

          this.errorMessage =
            'Impossible de charger les paramètres académiques';

          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  add(): void {
    this.router.navigate(['/parametres-academiques/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/parametres-academiques', id, 'edit']);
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

  async activate(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm('Activer ce paramétrage ?');

    if (!confirmed) return;

    this.service.activate(id)
      .subscribe({
        next: () => {
          this.alert.success('Paramétrage activé');
          this.load();
        },
        error: () => this.alert.error('Activation impossible')
      });
  }

  async deactivate(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm('Désactiver ce paramétrage ?');

    if (!confirmed) return;

    this.service.deactivate(id)
      .subscribe({
        next: () => {
          this.alert.success('Paramétrage désactivé');
          this.load();
        },
        error: () => this.alert.error('Désactivation impossible')
      });
  }

  async validate(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm('Valider ce paramétrage ?');

    if (!confirmed) return;

    this.service.validate(id)
      .subscribe({
        next: () => {
          this.alert.success('Paramétrage validé');
          this.load();
        },
        error: () => this.alert.error('Validation impossible')
      });
  }

  async archive(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm('Archiver ce paramétrage ?');

    if (!confirmed) return;

    this.service.archive(id)
      .subscribe({
        next: () => {
          this.alert.success('Paramétrage archivé');
          this.load();
        },
        error: () => this.alert.error('Archivage impossible')
      });
  }

  async delete(id: number): Promise<void> {

    const confirmed =
      await this.alert.confirm('Supprimer ce paramétrage ?');

    if (!confirmed) return;

    this.service.delete(id)
      .subscribe({
        next: () => {
          this.alert.success('Paramétrage supprimé');
          this.load();
        },
        error: () => this.alert.error('Suppression impossible')
      });
  }
}