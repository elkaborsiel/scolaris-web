import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EnseignementService } from '../../services/enseignement.service';
import { AlertService } from '../../../../core/services/alert.service';

import { EnseignantService } from '../../../enseignants/services/enseignant.service';
import { Enseignant } from '../../../enseignants/models/enseignant.model';

import { MatiereService } from '../../../matieres/services/matiere.service';
import { Matiere } from '../../../matieres/models/matiere.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-enseignement-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enseignement-form.html',
  styleUrl: './enseignement-form.scss'
})
export class EnseignementForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EnseignementService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly enseignantService = inject(EnseignantService);
  private readonly matiereService = inject(MatiereService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeScolaireService = inject(AnneeScolaireService);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  enseignants: Enseignant[] = [];
  matieres: Matiere[] = [];
  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  form = this.fb.group({
    enseignantId: [null as number | null, [Validators.required]],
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
      this.loadEnseignement(this.id);
    }
  }

  loadDependencies(): void {
    this.enseignantService.findAll(0, 1000).subscribe({
      next: response => {
        this.enseignants = response.content ?? [];
        this.cdr.detectChanges();
      }
    });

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

  loadEnseignement(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          enseignantId: data.enseignantId,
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
        this.errorMessage = 'Impossible de charger cet enseignement.';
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

    const payload = this.form.getRawValue();

    if (this.isEditMode && this.id) {
      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Enseignement modifié avec succès');
          this.router.navigate(['/enseignements']);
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

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Enseignement créé avec succès');
        this.router.navigate(['/enseignements']);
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
    this.router.navigate(['/enseignements']);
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