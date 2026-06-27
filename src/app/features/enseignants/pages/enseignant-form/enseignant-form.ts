import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EnseignantService } from '../../services/enseignant.service';
import { AlertService } from '../../../../core/services/alert.service';
import { Etablissement } from '../../../dashboard/etablissements/models/etablissement.model';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';

@Component({
  selector: 'app-enseignant-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enseignant-form.html',
  styleUrl: './enseignant-form.scss'
})
export class EnseignantForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EnseignantService);
  private readonly etablissementService = inject(EtablissementService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  etablissements: Etablissement[] = [];
  genres = ['MASCULIN', 'FEMININ'];

  form = this.fb.group({
    matricule: ['', [Validators.required]],
    nom: ['', [Validators.required]],
    prenom: ['', [Validators.required]],
    genre: [''],
    dateNaissance: [''],
    telephone: [''],
    email: ['', [Validators.email]],
    adresse: [''],
    specialite: [''],
    diplome: [''],
    dateRecrutement: [''],
    etablissementId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadEtablissements();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('matricule')?.disable();
      this.form.get('etablissementId')?.disable();
      this.loadEnseignant(this.id);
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

  loadEnseignant(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          matricule: data.matricule,
          nom: data.nom,
          prenom: data.prenom,
          genre: data.genre,
          dateNaissance: data.dateNaissance,
          telephone: data.telephone,
          email: data.email,
          adresse: data.adresse,
          specialite: data.specialite,
          diplome: data.diplome,
          dateRecrutement: data.dateRecrutement,
          etablissementId: data.etablissementId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cet enseignant.';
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
        nom: rawValue.nom,
        prenom: rawValue.prenom,
        genre: rawValue.genre,
        dateNaissance: rawValue.dateNaissance || null,
        telephone: rawValue.telephone,
        email: rawValue.email,
        adresse: rawValue.adresse,
        specialite: rawValue.specialite,
        diplome: rawValue.diplome,
        dateRecrutement: rawValue.dateRecrutement || null,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Enseignant modifié avec succès');
          this.router.navigate(['/enseignants']);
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
      matricule: rawValue.matricule,
      nom: rawValue.nom,
      prenom: rawValue.prenom,
      genre: rawValue.genre,
      dateNaissance: rawValue.dateNaissance || null,
      telephone: rawValue.telephone,
      email: rawValue.email,
      adresse: rawValue.adresse,
      specialite: rawValue.specialite,
      diplome: rawValue.diplome,
      dateRecrutement: rawValue.dateRecrutement || null,
      etablissementId: rawValue.etablissementId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Enseignant créé avec succès');
        this.router.navigate(['/enseignants']);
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
    this.router.navigate(['/enseignants']);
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