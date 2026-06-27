import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { InscriptionService } from '../../services/inscription.service';
import { AlertService } from '../../../../core/services/alert.service';

import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-inscription-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inscription-form.html',
  styleUrl: './inscription-form.scss'
})
export class InscriptionForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(InscriptionService);
  private readonly eleveService = inject(EleveService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeScolaireService = inject(AnneeScolaireService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  eleves: Eleve[] = [];
  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  statuts = [
    'BROUILLON',
    'INSCRIT',
    'TRANSFERE',
    'RADIE',
    'ANNULE'
  ];

  form = this.fb.group({
    dateInscription: [''],
    observation: [''],
    eleveId: [null as number | null, [Validators.required]],
    classeId: [null as number | null, [Validators.required]],
    anneeScolaireId: [null as number | null, [Validators.required]],
    statut: ['INSCRIT']
  });

  ngOnInit(): void {
    this.loadEleves();
    this.loadClasses();
    this.loadAnnees();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('eleveId')?.disable();
      this.form.get('anneeScolaireId')?.disable();
      this.loadInscription(this.id);
    }
  }

  loadEleves(): void {
    this.eleveService.findAll(0, 1000).subscribe({
      next: response => {
        this.eleves = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les élèves.';
        this.cdr.detectChanges();
      }
    });
  }

  loadClasses(): void {
    this.classeService.findAll(0, 1000).subscribe({
      next: response => {
        this.classes = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les classes.';
        this.cdr.detectChanges();
      }
    });
  }

  loadAnnees(): void {
    this.anneeScolaireService.findAll(0, 1000).subscribe({
      next: response => {
        this.annees = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les années scolaires.';
        this.cdr.detectChanges();
      }
    });
  }

  loadInscription(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          dateInscription: data.dateInscription,
          observation: data.observation,
          eleveId: data.eleveId,
          classeId: data.classeId,
          anneeScolaireId: data.anneeScolaireId,
          statut: data.statut
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cette inscription.';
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
        dateInscription: rawValue.dateInscription || null,
        statut: rawValue.statut,
        observation: rawValue.observation,
        classeId: rawValue.classeId
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Inscription modifiée avec succès');
          this.router.navigate(['/inscriptions']);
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
      dateInscription: rawValue.dateInscription || null,
      observation: rawValue.observation,
      eleveId: rawValue.eleveId,
      classeId: rawValue.classeId,
      anneeScolaireId: rawValue.anneeScolaireId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Inscription créée avec succès');
        this.router.navigate(['/inscriptions']);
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
    this.router.navigate(['/inscriptions']);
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