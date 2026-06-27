import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { BulletinService } from '../../services/bulletin.service';
import { ClassementEleve } from '../../models/bulletin.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-tableau-honneur',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tableau-honneur.html',
  styleUrl: './tableau-honneur.scss'
})
export class TableauHonneur {

  private readonly fb = inject(FormBuilder);
  private readonly bulletinService = inject(BulletinService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  loading = false;
  errorMessage = '';

  classeLibelle = '';
  anneeLibelle = '';
  periodeLibelle = '';

  excellence: ClassementEleve[] = [];
  felicitations: ClassementEleve[] = [];
  encouragements: ClassementEleve[] = [];
  admis: ClassementEleve[] = [];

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

  generer(): void {
    this.errorMessage = '';
    this.reset();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const rawValue = this.form.getRawValue();

    this.bulletinService.calculerBulletinClasse(
      rawValue.classeId!,
      rawValue.anneeScolaireId!,
      rawValue.periode as any
    ).subscribe({
      next: response => {
        this.classeLibelle = response.classeLibelle;
        this.anneeLibelle = response.anneeScolaireLibelle;
        this.periodeLibelle = response.periode;

        this.excellence = response.classement.filter(e => e.moyenneGenerale >= 16);
        this.felicitations = response.classement.filter(e => e.moyenneGenerale >= 14 && e.moyenneGenerale < 16);
        this.encouragements = response.classement.filter(e => e.moyenneGenerale >= 12 && e.moyenneGenerale < 14);
        this.admis = response.classement.filter(e => e.moyenneGenerale >= 10 && e.moyenneGenerale < 12);

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = error?.error?.message || 'Impossible de générer le tableau d’honneur.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  hasResult(): boolean {
    return this.excellence.length > 0
      || this.felicitations.length > 0
      || this.encouragements.length > 0
      || this.admis.length > 0;
  }

  imprimer(): void {
    window.print();
  }

  private reset(): void {
    this.classeLibelle = '';
    this.anneeLibelle = '';
    this.periodeLibelle = '';
    this.excellence = [];
    this.felicitations = [];
    this.encouragements = [];
    this.admis = [];
  }
}