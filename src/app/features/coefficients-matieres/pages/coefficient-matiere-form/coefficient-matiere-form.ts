import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CoefficientMatiereService } from '../../services/coefficient-matiere.service';
import { AlertService } from '../../../../core/services/alert.service';

import { MatiereService } from '../../../matieres/services/matiere.service';
import { Matiere } from '../../../matieres/models/matiere.model';

import { NiveauService } from '../../../niveaux/services/niveau.service';
import { Niveau } from '../../../niveaux/models/niveau.model';

import { SerieService } from '../../../series/services/serie.service';
import { Serie } from '../../../series/models/serie.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-coefficient-matiere-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './coefficient-matiere-form.html',
  styleUrl: './coefficient-matiere-form.scss'
})
export class CoefficientMatiereForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(CoefficientMatiereService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly matiereService = inject(MatiereService);
  private readonly niveauService = inject(NiveauService);
  private readonly serieService = inject(SerieService);
  private readonly anneeScolaireService = inject(AnneeScolaireService);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  matieres: Matiere[] = [];
  niveaux: Niveau[] = [];
  series: Serie[] = [];
  annees: AnneeScolaire[] = [];

  form = this.fb.group({
    coefficient: [1, [Validators.required, Validators.min(0.1)]],
    matiereId: [null as number | null, [Validators.required]],
    niveauId: [null as number | null, [Validators.required]],
    serieId: [null as number | null],
    anneeScolaireId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadDependencies();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('matiereId')?.disable();
      this.form.get('niveauId')?.disable();
      this.form.get('serieId')?.disable();
      this.form.get('anneeScolaireId')?.disable();
      this.loadCoefficient(this.id);
    }
  }

  loadDependencies(): void {
    this.matiereService.findAll(0, 1000).subscribe({
      next: response => {
        this.matieres = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.niveauService.findAll(0, 1000).subscribe({
      next: response => {
        this.niveaux = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.serieService.findAll(0, 1000).subscribe({
      next: response => {
        this.series = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.anneeScolaireService.findAll(0, 1000).subscribe({
      next: response => {
        this.annees = response.content ?? [];
        this.cdr.detectChanges();
      }
    });
  }

  loadCoefficient(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          coefficient: data.coefficient,
          matiereId: data.matiereId,
          niveauId: data.niveauId,
          serieId: data.serieId,
          anneeScolaireId: data.anneeScolaireId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger ce coefficient.';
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
        coefficient: rawValue.coefficient,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Coefficient modifié avec succès');
          this.router.navigate(['/coefficients-matieres']);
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
      coefficient: rawValue.coefficient,
      matiereId: rawValue.matiereId,
      niveauId: rawValue.niveauId,
      serieId: rawValue.serieId,
      anneeScolaireId: rawValue.anneeScolaireId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Coefficient créé avec succès');
        this.router.navigate(['/coefficients-matieres']);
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
    this.router.navigate(['/coefficients-matieres']);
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