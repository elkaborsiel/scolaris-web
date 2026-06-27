import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { BulletinService } from '../../services/bulletin.service';
import { ClassementEleve } from '../../models/bulletin.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

interface PalmaresEleve extends ClassementEleve {
  classeLibelle: string;
  rangEtablissement: number;
}

@Component({
  selector: 'app-palmares-etablissement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './palmares-etablissement.html',
  styleUrl: './palmares-etablissement.scss'
})
export class PalmaresEtablissement {

  private readonly fb = inject(FormBuilder);
  private readonly bulletinService = inject(BulletinService);
  private readonly classeService = inject(ClasseService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  classes: Classe[] = [];
  annees: AnneeScolaire[] = [];

  loading = false;
  errorMessage = '';

  palmares: PalmaresEleve[] = [];
  top10: PalmaresEleve[] = [];
  excellence: PalmaresEleve[] = [];

  anneeLibelle = '';
  periodeLibelle = '';

  periodes = [
    'TRIMESTRE_1',
    'TRIMESTRE_2',
    'TRIMESTRE_3',
    'SEMESTRE_1',
    'SEMESTRE_2',
    'ANNUEL'
  ];

  form = this.fb.group({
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

    this.anneeLibelle =
      this.annees.find(a => a.id === rawValue.anneeScolaireId)?.libelle ?? '';

    this.periodeLibelle = rawValue.periode ?? '';

    const result: PalmaresEleve[] = [];
    let completed = 0;

    if (this.classes.length === 0) {
      this.loading = false;
      this.errorMessage = 'Aucune classe disponible.';
      return;
    }

    this.classes.forEach(classe => {
      this.bulletinService.calculerBulletinClasse(
        classe.id,
        rawValue.anneeScolaireId!,
        rawValue.periode as any
      ).subscribe({
        next: bulletin => {
          bulletin.classement.forEach(item => {
            result.push({
              ...item,
              classeLibelle: bulletin.classeLibelle,
              rangEtablissement: 0
            });
          });

          completed++;
          this.finalizeIfDone(completed, result);
        },
        error: () => {
          completed++;
          this.finalizeIfDone(completed, result);
        }
      });
    });
  }

  private finalizeIfDone(completed: number, result: PalmaresEleve[]): void {
    if (completed !== this.classes.length) {
      return;
    }

    result.sort((a, b) => b.moyenneGenerale - a.moyenneGenerale);

    result.forEach((item, index) => {
      item.rangEtablissement = index + 1;
    });

    this.palmares = result;
    this.top10 = result.slice(0, 10);
    this.excellence = result.filter(item => item.moyenneGenerale >= 16);

    this.loading = false;
    this.cdr.detectChanges();
  }

  hasResult(): boolean {
    return this.palmares.length > 0;
  }

  imprimer(): void {
    window.print();
  }

  private reset(): void {
    this.palmares = [];
    this.top10 = [];
    this.excellence = [];
  }
}