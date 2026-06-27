import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';
import { AlertService } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-note-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './note-list.html',
  styleUrl: './note-list.scss'
})
export class NoteList implements OnInit {

  private readonly service = inject(NoteService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly alert = inject(AlertService);

  notes: Note[] = [];

  loading = false;
  errorMessage = '';

  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.service.findAll(this.page, this.size).subscribe({
      next: response => {
        this.notes = response.content ?? [];
        this.totalPages = response.totalPages ?? 0;
        this.totalElements = response.totalElements ?? 0;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les notes.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  previousPage(): void {
    if (this.page === 0) return;
    this.page--;
    this.load();
  }

  nextPage(): void {
    if (this.page >= this.totalPages - 1) return;
    this.page++;
    this.load();
  }

  add(): void {
    this.router.navigate(['/notes/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/notes', id, 'edit']);
  }

  async activate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Activer cette note ?');
    if (!confirmed) return;

    this.service.activate(id).subscribe({
      next: () => {
        this.alert.success('Note activée avec succès');
        this.load();
      },
      error: () => this.alert.error('Activation impossible')
    });
  }

  async deactivate(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Désactiver cette note ?');
    if (!confirmed) return;

    this.service.deactivate(id).subscribe({
      next: () => {
        this.alert.success('Note désactivée avec succès');
        this.load();
      },
      error: () => this.alert.error('Désactivation impossible')
    });
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alert.confirm('Supprimer cette note ?');
    if (!confirmed) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.alert.success('Note supprimée avec succès');
        this.load();
      },
      error: () => this.alert.error('Suppression impossible')
    });
  }
}