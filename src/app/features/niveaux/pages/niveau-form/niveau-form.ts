import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { NiveauService } from '../../services/niveau.service';
import { AlertService } from '../../../../core/services/alert.service';
import { CycleService } from '../../../cycles/services/cycle.service';
import { Cycle } from '../../../cycles/models/cycle.model';

@Component({
  selector: 'app-niveau-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './niveau-form.html',
  styleUrl: './niveau-form.scss'
})
export class NiveauForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(NiveauService);
  private readonly cycleService = inject(CycleService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  cycles: Cycle[] = [];

  form = this.fb.group({
    code: ['', [Validators.required]],
    libelle: ['', [Validators.required]],
    ordreAffichage: [1],
    cycleId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadCycles();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('code')?.disable();
      this.form.get('cycleId')?.disable();
      this.loadNiveau(this.id);
    }
  }

  loadCycles(): void {
    this.cycleService.findAll(0, 100).subscribe({
      next: response => {
        this.cycles = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les cycles.';
        this.cdr.detectChanges();
      }
    });
  }

  loadNiveau(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          code: data.code,
          libelle: data.libelle,
          ordreAffichage: data.ordreAffichage,
          cycleId: data.cycleId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger ce niveau.';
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
          this.alert.success('Niveau modifié avec succès');
          this.router.navigate(['/niveaux']);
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
      cycleId: rawValue.cycleId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Niveau créé avec succès');
        this.router.navigate(['/niveaux']);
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
    this.router.navigate(['/niveaux']);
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