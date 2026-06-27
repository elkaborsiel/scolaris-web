import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EvaluationService } from '../../services/evaluation.service';
import { AlertService } from '../../../../core/services/alert.service';

import { MatiereService } from '../../../matieres/services/matiere.service';
import { Matiere } from '../../../matieres/models/matiere.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-evaluation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './evaluation-form.html',
  styleUrl: './evaluation-form.scss'
})
export class EvaluationForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EvaluationService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly matiereService = inject(MatiereService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeScolaireService = inject(AnneeScolaireService);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  matieres: Matiere[] = [];
  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  types = [
    'DEVOIR',
    'COMPOSITION',
    'INTERROGATION',
    'TP',
    'ORAL',
    'PROJET',
    'EXAMEN'
  ];

  periodes = [
    'TRIMESTRE_1',
    'TRIMESTRE_2',
    'TRIMESTRE_3',
    'SEMESTRE_1',
    'SEMESTRE_2',
    'ANNUEL'
  ];

  form = this.fb.group({
    libelle: ['', [Validators.required]],
    type: ['DEVOIR', [Validators.required]],
    periode: ['TRIMESTRE_1', [Validators.required]],
    coefficient: [1, [Validators.required, Validators.min(0.1)]],
    bareme: [20, [Validators.required, Validators.min(1)]],
    dateEvaluation: [''],
    matiereId: [null as number | null, [Validators.required]],
    classeId: [null as number | null, [Validators.required]],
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
      this.form.get('classeId')?.disable();
      this.form.get('anneeScolaireId')?.disable();
      this.loadEvaluation(this.id);
    }
  }

  loadDependencies(): void {
    this.matiereService.findAll(0, 1000).subscribe({
      next: response => {
        this.matieres = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.classeService.findAll(0, 1000).subscribe({
      next: response => {
        this.classes = response.content ?? [];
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

  loadEvaluation(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          libelle: data.libelle,
          type: data.type,
          periode: data.periode,
          coefficient: data.coefficient,
          bareme: data.bareme,
          dateEvaluation: data.dateEvaluation,
          matiereId: data.matiereId,
          classeId: data.classeId,
          anneeScolaireId: data.anneeScolaireId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cette évaluation.';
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
        type: rawValue.type,
        periode: rawValue.periode,
        coefficient: rawValue.coefficient,
        bareme: rawValue.bareme,
        dateEvaluation: rawValue.dateEvaluation || null,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Évaluation modifiée avec succès');
          this.router.navigate(['/evaluations']);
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
      libelle: rawValue.libelle,
      type: rawValue.type,
      periode: rawValue.periode,
      coefficient: rawValue.coefficient,
      bareme: rawValue.bareme,
      dateEvaluation: rawValue.dateEvaluation || null,
      matiereId: rawValue.matiereId,
      classeId: rawValue.classeId,
      anneeScolaireId: rawValue.anneeScolaireId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Évaluation créée avec succès');
        this.router.navigate(['/evaluations']);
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
    this.router.navigate(['/evaluations']);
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