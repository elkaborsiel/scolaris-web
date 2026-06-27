import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';
import { AlertService } from '../../../../core/services/alert.service';


@Component({
  selector: 'app-etablissement-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './etablissement-form.html',
  styleUrl: './etablissement-form.scss'

})
export class EtablissementForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(EtablissementService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  loading = false;
  saving = false;
  errorMessage = '';

  id: number | null = null;
  isEditMode = false;

  typesEtablissement = [
    'PRESCOLAIRE',
    'PRIMAIRE',
    'POST_PRIMAIRE',
    'SECONDAIRE_GENERAL',
    'SECONDAIRE_TECHNIQUE',
    'PROFESSIONNEL'
  ];

  form = this.fb.group({
    code: ['', [Validators.required]],
    nom: ['', [Validators.required]],
    sigle: [''],
    email: ['', [Validators.email]],
    telephone: [''],
    adresse: [''],
    ville: [''],
    province: [''],
    siteWeb: [''],
    type: ['', [Validators.required]],
    actif: [true]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.isEditMode = true;
      this.form.get('code')?.disable();
      this.loadEtablissement(this.id);
    }
  }

  loadEtablissement(id: number): void {
    this.loading = true;

    this.service.findById(id).subscribe({
      next: data => {
        this.form.patchValue({
          code: data.code,
          nom: data.nom,
          sigle: data.sigle,
          email: data.email,
          telephone: data.telephone,
          adresse: data.adresse,
          ville: data.ville,
          province: data.province,
          siteWeb: data.siteWeb,
          type: data.type,
          actif: data.actif
        });

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger cet établissement.';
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
      sigle: rawValue.sigle,
      email: rawValue.email,
      telephone: rawValue.telephone,
      adresse: rawValue.adresse,
      ville: rawValue.ville,
      province: rawValue.province,
      siteWeb: rawValue.siteWeb,
      type: rawValue.type,
      actif: rawValue.actif
    };

    this.service.update(this.id, payload).subscribe({
      next: () => {
        this.saving = false;

        this.alert.success(
          'Établissement modifié avec succès'
        );

        this.router.navigate([
          '/etablissements'
        ]);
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
    nom: rawValue.nom,
    sigle: rawValue.sigle,
    email: rawValue.email,
    telephone: rawValue.telephone,
    adresse: rawValue.adresse,
    ville: rawValue.ville,
    province: rawValue.province,
    siteWeb: rawValue.siteWeb,
    type: rawValue.type
  };

  this.service.create(payload).subscribe({
    next: () => {
      this.saving = false;

      this.alert.success(
        'Établissement créé avec succès'
      );

      this.router.navigate([
        '/etablissements'
      ]);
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
    this.router.navigate(['/etablissements']);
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