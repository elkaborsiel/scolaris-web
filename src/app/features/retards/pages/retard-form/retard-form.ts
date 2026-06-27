import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { RetardService } from '../../services/retard.service';
import { AlertService } from '../../../../core/services/alert.service';

import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-retard-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './retard-form.html',
  styleUrl: './retard-form.scss'
})
export class RetardForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(RetardService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly eleveService = inject(EleveService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeService = inject(AnneeScolaireService);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  eleves: Eleve[] = [];
  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  statuts = ['NON_JUSTIFIE', 'JUSTIFIE', 'REJETE'];

  form = this.fb.group({
    dateRetard: ['', [Validators.required]],
    heureArrivee: [''],
    nombreMinutes: [null as number | null, [Validators.required, Validators.min(1)]],
    motif: [''],
    observation: [''],
    eleveId: [null as number | null, [Validators.required]],
    classeId: [null as number | null, [Validators.required]],
    anneeScolaireId: [null as number | null, [Validators.required]],
    statutJustification: ['NON_JUSTIFIE', [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadDependencies();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('eleveId')?.disable();
      this.form.get('classeId')?.disable();
      this.form.get('anneeScolaireId')?.disable();
      this.loadRetard(this.id);
    }
  }

  loadDependencies(): void {
    this.eleveService.findAll(0, 1000).subscribe({
      next: response => {
        this.eleves = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.classeService.findAll(0, 1000).subscribe({
      next: response => {
        this.classes = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

    this.anneeService.findAll(0, 1000).subscribe({
      next: response => {
        this.annees = response.content ?? [];

        const active = this.annees.find(item => item.active);
        if (active && !this.isEditMode) {
          this.form.patchValue({ anneeScolaireId: active.id });
        }

        this.cdr.detectChanges();
      }
    });
  }

  loadRetard(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          dateRetard: data.dateRetard,
          heureArrivee: data.heureArrivee,
          nombreMinutes: data.nombreMinutes,
          motif: data.motif,
          observation: data.observation,
          eleveId: data.eleveId,
          classeId: data.classeId,
          anneeScolaireId: data.anneeScolaireId,
          statutJustification: data.statutJustification,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger ce retard.';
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
        dateRetard: rawValue.dateRetard,
        heureArrivee: rawValue.heureArrivee || null,
        nombreMinutes: rawValue.nombreMinutes,
        motif: rawValue.motif,
        observation: rawValue.observation,
        statutJustification: rawValue.statutJustification,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Retard modifié avec succès');
          this.router.navigate(['/retards']);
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
      dateRetard: rawValue.dateRetard,
      heureArrivee: rawValue.heureArrivee || null,
      nombreMinutes: rawValue.nombreMinutes,
      motif: rawValue.motif,
      observation: rawValue.observation,
      eleveId: rawValue.eleveId,
      classeId: rawValue.classeId,
      anneeScolaireId: rawValue.anneeScolaireId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Retard créé avec succès');
        this.router.navigate(['/retards']);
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
    this.router.navigate(['/retards']);
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  private extractErrorMessage(error: any): string {
    if (error?.error?.message) return error.error.message;

    if (error?.error?.validationErrors) {
      return Object.values(error.error.validationErrors).join(', ');
    }

    return 'Une erreur est survenue.';
  }
}