import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ParentTuteurService } from '../../services/parent-tuteur.service';
import { AlertService } from '../../../../core/services/alert.service';
import { Etablissement } from '../../../dashboard/etablissements/models/etablissement.model';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';


@Component({
  selector: 'app-parent-tuteur-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parent-tuteur-form.html',
  styleUrl: './parent-tuteur-form.scss'
})
export class ParentTuteurForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ParentTuteurService);
  private readonly etablissementService = inject(EtablissementService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  etablissements: Etablissement[] = [];

  form = this.fb.group({
    nom: ['', [Validators.required]],
    prenom: ['', [Validators.required]],
    telephone: [''],
    telephoneSecondaire: [''],
    email: ['', [Validators.email]],
    profession: [''],
    adresse: [''],
    etablissementId: [null as number | null, [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    this.loadEtablissements();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('etablissementId')?.disable();
      this.loadParent(this.id);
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

  loadParent(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          nom: data.nom,
          prenom: data.prenom,
          telephone: data.telephone,
          telephoneSecondaire: data.telephoneSecondaire,
          email: data.email,
          profession: data.profession,
          adresse: data.adresse,
          etablissementId: data.etablissementId,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger ce parent/tuteur.';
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
        telephone: rawValue.telephone,
        telephoneSecondaire: rawValue.telephoneSecondaire,
        email: rawValue.email,
        profession: rawValue.profession,
        adresse: rawValue.adresse,
        actif: rawValue.actif
      };

      this.service.update(this.id, payload).subscribe({
        next: () => {
          this.saving = false;
          this.alert.success('Parent/tuteur modifié avec succès');
          this.router.navigate(['/parents-tuteurs']);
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
      telephone: rawValue.telephone,
      telephoneSecondaire: rawValue.telephoneSecondaire,
      email: rawValue.email,
      profession: rawValue.profession,
      adresse: rawValue.adresse,
      etablissementId: rawValue.etablissementId
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Parent/tuteur créé avec succès');
        this.router.navigate(['/parents-tuteurs']);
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
    this.router.navigate(['/parents-tuteurs']);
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