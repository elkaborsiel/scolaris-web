import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { NoteService } from '../../../notes/services/note.service';
import { Note } from '../../../notes/models/note.model';

import { ClasseService } from '../../../classes/services/classe.service';
import { Classe } from '../../../classes/models/classe.model';

import { MatiereService } from '../../../matieres/services/matiere.service';
import { Matiere } from '../../../matieres/models/matiere.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

interface LigneStatMatiere {
  rang: number;
  matricule: string;
  nom: string;
  prenom: string;
  moyenne: number;
  nombreNotes: number;
  appreciation: string;
}

@Component({
  selector: 'app-statistiques-matieres',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './statistiques-matieres.html',
  styleUrl: './statistiques-matieres.scss'
})
export class StatistiquesMatieres {

  private readonly fb = inject(FormBuilder);
  private readonly noteService = inject(NoteService);
  private readonly classeService = inject(ClasseService);
  private readonly matiereService = inject(MatiereService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  classes: Classe[] = [];
  matieres: Matiere[] = [];
  annees: AnneeScolaire[] = [];

  loading = false;
  errorMessage = '';

  lignes: LigneStatMatiere[] = [];

  moyenneMatiere = 0;
  meilleureMoyenne = 0;
  plusFaibleMoyenne = 0;
  nombreEleves = 0;
  nombreAbsents = 0;
  tauxReussite = 0;
  tauxEchec = 0;

  classeLibelle = '';
  matiereLibelle = '';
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
    classeId: [null as number | null, [Validators.required]],
    matiereId: [null as number | null, [Validators.required]],
    anneeScolaireId: [null as number | null, [Validators.required]],
    periode: ['TRIMESTRE_1', [Validators.required]]
  });

  ngOnInit(): void {
    this.loadClasses();
    this.loadMatieres();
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

  loadMatieres(): void {
    this.matiereService.findAll(0, 1000).subscribe({
      next: response => {
        this.matieres = response.content ?? [];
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

    this.noteService.findByClasseAndAnnee(
      rawValue.classeId!,
      rawValue.anneeScolaireId!,
      0,
      5000
    ).subscribe({
      next: response => {
        const notes = (response.content ?? []).filter(note =>
          note.matiereId === rawValue.matiereId &&
          note.periodeEvaluation === rawValue.periode &&
          note.actif
        );

        this.prepareLibelles();
        this.buildStats(notes);

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = error?.error?.message || 'Impossible de générer les statistiques.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  private buildStats(notes: Note[]): void {
    const notesParEleve = new Map<number, Note[]>();

    notes.forEach(note => {
      const list = notesParEleve.get(note.eleveId) ?? [];
      list.push(note);
      notesParEleve.set(note.eleveId, list);
    });

    const lignes: LigneStatMatiere[] = [];

    notesParEleve.forEach(items => {
      const first = items[0];

      const notesValides = items.filter(note =>
        !note.absent &&
        note.valeur !== null &&
        note.valeur !== undefined
      );

      const moyenne = this.calculerMoyenne(notesValides);

      lignes.push({
        rang: 0,
        matricule: first.eleveMatricule,
        nom: first.eleveNom,
        prenom: first.elevePrenom,
        moyenne,
        nombreNotes: items.length,
        appreciation: this.getAppreciation(moyenne)
      });
    });

    lignes.sort((a, b) => b.moyenne - a.moyenne);

    lignes.forEach((ligne, index) => {
      ligne.rang = index + 1;
    });

    this.lignes = lignes;
    this.nombreEleves = lignes.length;

    this.nombreAbsents = notes.filter(note => note.absent).length;

    this.moyenneMatiere = this.round(
      lignes.length === 0
        ? 0
        : lignes.reduce((sum, item) => sum + item.moyenne, 0) / lignes.length
    );

    this.meilleureMoyenne = this.round(
      lignes.length === 0
        ? 0
        : Math.max(...lignes.map(item => item.moyenne))
    );

    this.plusFaibleMoyenne = this.round(
      lignes.length === 0
        ? 0
        : Math.min(...lignes.map(item => item.moyenne))
    );

    const reussites = lignes.filter(item => item.moyenne >= 10).length;
    const echecs = lignes.filter(item => item.moyenne < 10).length;

    this.tauxReussite = this.round(
      lignes.length === 0 ? 0 : (reussites * 100) / lignes.length
    );

    this.tauxEchec = this.round(
      lignes.length === 0 ? 0 : (echecs * 100) / lignes.length
    );
  }

  private calculerMoyenne(notes: Note[]): number {
    if (notes.length === 0) {
      return 0;
    }

    let total = 0;
    let totalCoefficient = 0;

    notes.forEach(note => {
      const noteSur20 = (note.valeur / note.bareme) * 20;
      total += noteSur20 * note.coefficientEvaluation;
      totalCoefficient += note.coefficientEvaluation;
    });

    return this.round(totalCoefficient === 0 ? 0 : total / totalCoefficient);
  }

  private prepareLibelles(): void {
    const rawValue = this.form.getRawValue();

    this.classeLibelle =
      this.classes.find(item => item.id === rawValue.classeId)?.libelle ?? '';

    this.matiereLibelle =
      this.matieres.find(item => item.id === rawValue.matiereId)?.libelle ?? '';

    this.anneeLibelle =
      this.annees.find(item => item.id === rawValue.anneeScolaireId)?.libelle ?? '';

    this.periodeLibelle = rawValue.periode ?? '';
  }

  private getAppreciation(moyenne: number): string {
    if (moyenne >= 16) return 'Très bien';
    if (moyenne >= 14) return 'Bien';
    if (moyenne >= 12) return 'Assez bien';
    if (moyenne >= 10) return 'Passable';
    return 'Insuffisant';
  }

  getBarWidth(value: number): number {
    return Math.min(100, Math.max(0, value));
  }

  hasResult(): boolean {
    return this.lignes.length > 0;
  }

  imprimer(): void {
    window.print();
  }

  private reset(): void {
    this.lignes = [];
    this.moyenneMatiere = 0;
    this.meilleureMoyenne = 0;
    this.plusFaibleMoyenne = 0;
    this.nombreEleves = 0;
    this.nombreAbsents = 0;
    this.tauxReussite = 0;
    this.tauxEchec = 0;
  }

  private round(value: number): number {
    return Math.round(value * 100) / 100;
  }
}