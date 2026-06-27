import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CycleService } from '../../services/cycle.service';
import { AlertService } from '../../../../core/services/alert.service';
import { Etablissement } from '../../../dashboard/etablissements/models/etablissement.model';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';

@Component({
  selector: 'app-cycle-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cycle-form.html',
  styleUrl: './cycle-form.scss'
})
export class CycleForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(CycleService);
  private readonly etablissementService = inject(EtablissementService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  etablissements: Etablissement[] = [];

  form = this.fb.group({
    code: ['', [Validators.required]],
    libelle: ['', [Validators.required]],
    ordreAffichage: [1],
    etablissementId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadEtablissements();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('code')?.disable();
      this.form.get('etablissementId')?.disable();
      this.loadCycle(this.id);
    }
  }

  loadEtablissements(): void {
    this.etablissementService.findAll(0, 100).subscribe({
      next: response => {
        this.etablissements = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les établissements.';
        this.cdr.detectChanges();
      }
    });
  }

  loadCycle(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          code: data.code,
          libelle: data.libelle,
          ordreAffichage: data.ordreAffichage,
          etablissementId: data.etablissementId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger ce cycle.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  save(): void {
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    const rawValue = this.form.getRawValue();

    if (this.isEditMode && this.id) {
      const payload = {
        libelle: rawValue.libelle,
        ordreAffichage: rawValue.ordreAffichage,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Cycle modifié avec succès');
          this.router.navigate(['/cycles']);
        },
        error: error => {
          console.error(error);
          this.errorMessage = this.extractErrorMessage(error);
          this.saving = false;
          this.cdr.detectChanges();
        }
      });

      return;
    }

    const payload = {
      code: rawValue.code,
      libelle: rawValue.libelle,
      ordreAffichage: rawValue.ordreAffichage,
      etablissementId: rawValue.etablissementId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Cycle créé avec succès');
        this.router.navigate(['/cycles']);
      },
      error: error => {
        console.error(error);
        this.errorMessage = this.extractErrorMessage(error);
        this.saving = false;
        this.cdr.detectChanges();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/cycles']);
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  private extractErrorMessage(error: any): string {
    if (error?.error?.message) {
      return error.error.message;
    }

    if (error?.error?.validationErrors) {
      return Object.values(error.error.validationErrors).join(', ');
    }

    return 'Une erreur est survenue.';
  }
}