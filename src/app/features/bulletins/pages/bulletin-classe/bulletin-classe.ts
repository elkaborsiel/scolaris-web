import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { BulletinService } from '../../services/bulletin.service';
import {
  BulletinClasse as BulletinClasseModel,
  BulletinClasseRow
} from '../../models/bulletin.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-bulletin-classe',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bulletin-classe.html',
  styleUrl: './bulletin-classe.scss'
})
export class BulletinClasse {

  private readonly fb = inject(FormBuilder);
  private readonly service = inject(BulletinService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  bulletin: BulletinClasseModel | null = null;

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
    classeId: [null as number | null, [Validators.required]],
    anneeScolaireId: [null as number | null, [Validators.required]],
    periode: ['TRIMESTRE_1', [Validators.required]]
  });

  ngOnInit(): void {
    this.loadClasses();
    this.loadAnnees();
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
    this.anneeService.findAll(0, 1000).subscribe({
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

  calculer(): void {
    this.errorMessage = '';
    this.bulletin = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const rawValue = this.form.getRawValue();

    this.service.calculerBulletinClasse(
      rawValue.classeId!,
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
        this.errorMessage = error?.error?.message || 'Impossible de calculer le bulletin de classe.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  imprimer(): void {
    window.print();
  }

  note(row: BulletinClasseRow, colonne: string): number | string {
    return row.notes?.[colonne] ?? '';
  }

  getMajor(): string {
    if (!this.bulletin || this.bulletin.classement.length === 0) {
      return '-';
    }

    const first = this.bulletin.classement[0];

    return `${first.nom} ${first.prenom}`;
  }

  getDernier(): string {
    if (!this.bulletin || this.bulletin.classement.length === 0) {
      return '-';
    }

    const last = this.bulletin.classement[this.bulletin.classement.length - 1];

    return `${last.nom} ${last.prenom}`;
  }
}