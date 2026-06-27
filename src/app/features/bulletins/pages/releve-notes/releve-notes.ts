import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { EleveService } from '../../../eleves/services/eleve.service';
import { Eleve } from '../../../eleves/models/eleve.model';

import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../../../annees-scolaires/models/annee-scolaire.model';

import { NoteService } from '../../../notes/services/note.service';
import { Note } from '../../../notes/models/note.model';

import { BulletinService } from '../../services/bulletin.service';
import { BulletinEleve } from '../../models/bulletin.model';

interface NotesParMatiere {
  matiereId: number;
  matiereLibelle: string;
  notes: Note[];
  moyenne: number;
  coefficient: number;
  totalPondere: number;
}

@Component({
  selector: 'app-releve-notes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './releve-notes.html',
  styleUrl: './releve-notes.scss'
})
export class ReleveNotes {

  private readonly fb = inject(FormBuilder);
  private readonly eleveService = inject(EleveService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly noteService = inject(NoteService);
  private readonly bulletinService = inject(BulletinService);
  private readonly cdr = inject(ChangeDetectorRef);

  eleves: Eleve[] = [];
  annees: AnneeScolaire[] = [];

  notesParMatiere: NotesParMatiere[] = [];
  bulletin: BulletinEleve | null = null;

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

  generer(): void {
    this.errorMessage = '';
    this.notesParMatiere = [];
    this.bulletin = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const rawValue = this.form.getRawValue();

    this.bulletinService.calculerBulletinEleve(
      rawValue.eleveId!,
      rawValue.anneeScolaireId!,
      rawValue.periode as any
    ).subscribe({
      next: bulletin => {
        this.bulletin = bulletin;
        this.loadNotesEleve();
      },
      error: error => {
        console.error(error);
        this.errorMessage = error?.error?.message || 'Impossible de calculer le relevé.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  private loadNotesEleve(): void {
    const rawValue = this.form.getRawValue();

    this.noteService.findByEleve(rawValue.eleveId!, 0, 1000).subscribe({
      next: response => {
        const notes = (response.content ?? []).filter(note =>
          note.anneeScolaireId === rawValue.anneeScolaireId &&
          note.periodeEvaluation === rawValue.periode
        );

        this.notesParMatiere = this.groupNotes(notes);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les notes de cet élève.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  private groupNotes(notes: Note[]): NotesParMatiere[] {
    const grouped = new Map<number, Note[]>();

    notes.forEach(note => {
      const list = grouped.get(note.matiereId) ?? [];
      list.push(note);
      grouped.set(note.matiereId, list);
    });

    return Array.from(grouped.entries()).map(([matiereId, items]) => {
      const moyenneMatiere = this.bulletin?.moyennesMatieres.find(
        moyenne => moyenne.matiereId === matiereId
      );

      return {
        matiereId,
        matiereLibelle: items[0].matiereLibelle,
        notes: items,
        moyenne: moyenneMatiere?.moyenne ?? 0,
        coefficient: moyenneMatiere?.coefficient ?? 0,
        totalPondere: moyenneMatiere?.totalPondere ?? 0
      };
    });
  }

  imprimer(): void {
    window.print();
  }

  hasResult(): boolean {
    return !!this.bulletin && this.notesParMatiere.length > 0;
  }
}