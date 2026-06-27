import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { SerieService } from '../../services/serie.service';
import { AlertService } from '../../../../core/services/alert.service';
import { NiveauService } from '../../../niveaux/services/niveau.service';
import { Niveau } from '../../../niveaux/models/niveau.model';

@Component({
  selector: 'app-serie-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './serie-form.html',
  styleUrl: './serie-form.scss'
})
export class SerieForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(SerieService);
  private readonly niveauService = inject(NiveauService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  niveaux: Niveau[] = [];

  form = this.fb.group({
    code: ['', [Validators.required]],
    libelle: ['', [Validators.required]],
    niveauId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadNiveaux();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('code')?.disable();
      this.form.get('niveauId')?.disable();
      this.loadSerie(this.id);
    }
  }

  loadNiveaux(): void {
    this.niveauService.findAll(0, 100).subscribe({
      next: response => {
        this.niveaux = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les niveaux.';
        this.cdr.detectChanges();
      }
    });
  }

  loadSerie(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          code: data.code,
          libelle: data.libelle,
          niveauId: data.niveauId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cette série.';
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
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Série modifiée avec succès');
          this.router.navigate(['/series']);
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
      niveauId: rawValue.niveauId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Série créée avec succès');
        this.router.navigate(['/series']);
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
    this.router.navigate(['/series']);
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