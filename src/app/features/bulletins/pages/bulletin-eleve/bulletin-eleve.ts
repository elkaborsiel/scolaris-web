import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { BulletinService } from '../../services/bulletin.service';
import { BulletinEleve as BulletinEleveModel } from '../../models/bulletin.model';

import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-bulletin-eleve',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bulletin-eleve.html',
  styleUrl: './bulletin-eleve.scss'
})
export class BulletinEleve {

  private readonly fb = inject(FormBuilder);
  private readonly service = inject(BulletinService);
  private readonly eleveService = inject(EleveService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  eleves: Eleve[] = [];
  annees: AnneeScolaire[] = [];

  bulletin: BulletinEleveModel | null = null;

  loading = false;
  errorMessage = '';

  periodes = [
    'TRIMESTRE_1',
    'TRIMESTRE_2',
    'TRIMESTRE_3',
    'SEMESTRE_1',
    'SEMESTRE_2',
    'ANNUEL'
  ];

  form = this.fb.group({
    eleveId: [null as number | null, [Validators.required]],
    anneeScolaireId: [null as number | null, [Validators.required]],
    periode: ['TRIMESTRE_1', [Validators.required]]
  });

  ngOnInit(): void {
    this.loadEleves();
    this.loadAnnees();
  }

  loadEleves(): void {
    this.eleveService.findAll(0, 1000).subscribe({
      next: response => {
        this.eleves = response.content ?? [];
        this.cdr.detectChanges();
      }
    });
  }

  loadAnnees(): void {
    this.anneeService.findAll(0, 1000).subscribe({
      next: response => {
        this.annees = response.content ?? [];
        this.cdr.detectChanges();
      }
    });
  }

  calculer(): void {
    this.errorMessage = '';
    this.bulletin = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const rawValue = this.form.getRawValue();

    this.service.calculerBulletinEleve(
      rawValue.eleveId!,
      rawValue.anneeScolaireId!,
      rawValue.periode as any
    ).subscribe({
      next: response => {
        this.bulletin = response;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = error?.error?.message || 'Impossible de calculer le bulletin.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  imprimer(): void {
    window.print();
  }

  getDecision(): string {
    if (!this.bulletin) {
      return '-';
    }

    return this.bulletin.moyenneGenerale >= 10 ? 'ADMIS(E)' : 'NON ADMIS(E)';
  }
}