import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EleveService } from '../../services/eleve.service';
import { AlertService } from '../../../../core/services/alert.service';

import { StatutEleveService } from '../../../statuts-eleves/services/statut-eleve.service';
import { StatutEleve } from '../../../statuts-eleves/models/statut-eleve.model';
import { Etablissement } from '../../../dashboard/etablissements/models/etablissement.model';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';

@Component({
  selector: 'app-eleve-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './eleve-form.html',
  styleUrl: './eleve-form.scss'
})
export class EleveForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EleveService);
  private readonly etablissementService = inject(EtablissementService);
  private readonly statutEleveService = inject(StatutEleveService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  matricule: string | null = null;

  etablissements: Etablissement[] = [];
  statuts: StatutEleve[] = [];

  genres = ['MASCULIN', 'FEMININ'];

  form = this.fb.group({
    nom: ['', [Validators.required]],
    prenom: ['', [Validators.required]],
    genre: ['', [Validators.required]],
    dateNaissance: [''],
    lieuNaissance: [''],
    nationalite: ['Burkinabè'],
    adresse: [''],
    telephone: [''],
    email: ['', [Validators.email]],
    photoUrl: [''],
    statutId: [null as number | null, [Validators.required]],
    etablissementId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadEtablissements();
    this.loadStatuts();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('etablissementId')?.disable();
      this.loadEleve(this.id);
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

  loadStatuts(): void {
    this.statutEleveService.findAll(0, 100).subscribe({
      next: response => {
        this.statuts = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les statuts élèves.';
        this.cdr.detectChanges();
      }
    });
  }

  loadEleve(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.matricule = data.matricule;

        this.form.patchValue({
          nom: data.nom,
          prenom: data.prenom,
          genre: data.genre,
          dateNaissance: data.dateNaissance,
          lieuNaissance: data.lieuNaissance,
          nationalite: data.nationalite,
          adresse: data.adresse,
          telephone: data.telephone,
          email: data.email,
          photoUrl: data.photoUrl,
          statutId: data.statutId,
          etablissementId: data.etablissementId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cet élève.';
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
        lieuNaissance: rawValue.lieuNaissance,
        nationalite: rawValue.nationalite,
        adresse: rawValue.adresse,
        telephone: rawValue.telephone,
        email: rawValue.email,
        photoUrl: rawValue.photoUrl,
        actif: rawValue.actif,
        statutId: rawValue.statutId
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Élève modifié avec succès');
          this.router.navigate(['/eleves']);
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
      nom: rawValue.nom,
      prenom: rawValue.prenom,
      genre: rawValue.genre,
      dateNaissance: rawValue.dateNaissance || null,
      lieuNaissance: rawValue.lieuNaissance,
      nationalite: rawValue.nationalite,
      adresse: rawValue.adresse,
      telephone: rawValue.telephone,
      email: rawValue.email,
      photoUrl: rawValue.photoUrl,
      statutId: rawValue.statutId,
      etablissementId: rawValue.etablissementId
    };

    this.service.create(payload).subscribe({
      next: created => {
        this.saving = false;
        this.alert.success(`Élève créé avec succès. Matricule : ${created.matricule}`);
        this.router.navigate(['/eleves']);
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
    this.router.navigate(['/eleves']);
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