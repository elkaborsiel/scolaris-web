import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ParentTuteurService } from '../../services/parent-tuteur.service';
import { ParentTuteur } from '../../models/parent-tuteur.model';
import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-attach-parent-eleve',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './attach-parent-eleve.html',
  styleUrl: './attach-parent-eleve.scss'
})
export class AttachParentEleve implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly parentService = inject(ParentTuteurService);
  private readonly eleveService = inject(EleveService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  eleves: Eleve[] = [];
  parents: ParentTuteur[] = [];

  loading = false;
  saving = false;
  errorMessage = '';

  liens = [
    'PERE',
    'MERE',
    'TUTEUR',
    'ONCLE',
    'TANTE',
    'FRERE',
    'SOEUR',
    'AUTRE'
  ];

  form = this.fb.group({
    eleveId: [null as number | null, [Validators.required]],
    parentTuteurId: [null as number | null, [Validators.required]],
    lienParente: ['PERE', [Validators.required]],
    contactPrincipal: [false],
    autoriseRetrait: [false],
    contactUrgence: [false]
  });

  ngOnInit(): void {
    this.loadEleves();
    this.loadParents();
  }

  loadEleves(): void {
    this.loading = true;

    this.eleveService.findAll(0, 1000).subscribe({
      next: response => {
        this.eleves = response.content ?? [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les élèves.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadParents(): void {
    this.parentService.findAll(0, 1000).subscribe({
      next: response => {
        this.parents = response.content ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les parents/tuteurs.';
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

    this.parentService.attachToEleve(this.form.getRawValue()).subscribe({
      next: () => {
        this.saving = false;
        this.alert.success('Parent/tuteur rattaché avec succès');
        this.router.navigate(['/parents-tuteurs']);
      },
      error: error => {
        console.error(error);
        this.saving = false;
        this.alert.error('Impossible de rattacher ce parent/tuteur à cet élève');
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
}