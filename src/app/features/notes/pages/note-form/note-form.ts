import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { NoteService } from '../../services/note.service';
import { AlertService } from '../../../../core/services/alert.service';

import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';

import { EvaluationService } from '../../../evaluations/services/evaluation.service';
import { Evaluation } from '../../../evaluations/models/evaluation.model';

@Component({
  selector: 'app-note-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './note-form.html',
  styleUrl: './note-form.scss'
})
export class NoteForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(NoteService);
  private readonly eleveService = inject(EleveService);
  private readonly evaluationService = inject(EvaluationService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  eleves: Eleve[] = [];
  evaluations: Evaluation[] = [];

  selectedEvaluation: Evaluation | null = null;

  form = this.fb.group({
    valeur: [null as number | null, [Validators.required, Validators.min(0)]],
    appreciation: [''],
    absent: [false],
    eleveId: [null as number | null, [Validators.required]],
    evaluationId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadEleves();
    this.loadEvaluations();

    this.form.get('evaluationId')?.valueChanges.subscribe(value => {
      this.selectedEvaluation = this.evaluations.find(item => item.id === value) ?? null;
      this.updateValeurValidators();
    });

    this.form.get('absent')?.valueChanges.subscribe(() => {
      this.updateValeurValidators();
    });

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('eleveId')?.disable();
      this.form.get('evaluationId')?.disable();
      this.loadNote(this.id);
    }
  }

  loadEleves(): void {
    this.eleveService.findAll(0, 1000).subscribe({
      next: response => {
        this.eleves = response.content ?? [];
        this.cdr.detectChanges();
      }
    });
  }

  loadEvaluations(): void {
    this.evaluationService.findAll(0, 1000).subscribe({
      next: response => {
        this.evaluations = response.content ?? [];
        const evaluationId = this.form.get('evaluationId')?.value;
        this.selectedEvaluation = this.evaluations.find(item => item.id === evaluationId) ?? null;
        this.cdr.detectChanges();
      }
    });
  }

  loadNote(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          valeur: data.valeur,
          appreciation: data.appreciation,
          absent: data.absent,
          eleveId: data.eleveId,
          evaluationId: data.evaluationId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cette note.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  updateValeurValidators(): void {
    const valeurControl = this.form.get('valeur');
    const absent = this.form.get('absent')?.value;

    if (!valeurControl) return;

    if (absent) {
      valeurControl.clearValidators();
      valeurControl.setValue(null);
    } else {
      const validators = [Validators.required, Validators.min(0)];

      if (this.selectedEvaluation?.bareme) {
        validators.push(Validators.max(this.selectedEvaluation.bareme));
      }

      valeurControl.setValidators(validators);
    }

    valeurControl.updateValueAndValidity();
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
        valeur: rawValue.valeur,
        appreciation: rawValue.appreciation,
        absent: rawValue.absent,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Note modifiée avec succès');
          this.router.navigate(['/notes']);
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
      valeur: rawValue.valeur,
      appreciation: rawValue.appreciation,
      absent: rawValue.absent,
      eleveId: rawValue.eleveId,
      evaluationId: rawValue.evaluationId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Note créée avec succès');
        this.router.navigate(['/notes']);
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
    this.router.navigate(['/notes']);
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