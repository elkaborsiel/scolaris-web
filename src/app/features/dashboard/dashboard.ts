import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { DashboardService } from './services/dashboard.service';
import { DashboardResponse, PeriodeEvaluation } from './models/dashboard.model';

import { AnneeScolaireService } from '../annees-scolaires/services/annee-scolaire.service';
import { AnneeScolaire } from '../annees-scolaires/models/annee-scolaire.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly service = inject(DashboardService);
  private readonly anneeService = inject(AnneeScolaireService);
  private readonly cdr = inject(ChangeDetectorRef);

  annees: AnneeScolaire[] = [];
  data: DashboardResponse | null = null;

  loading = false;
  errorMessage = '';

  periodes: PeriodeEvaluation[] = [
    'TRIMESTRE_1',
    'TRIMESTRE_2',
    'TRIMESTRE_3',
    'SEMESTRE_1',
    'SEMESTRE_2',
    'ANNUEL'
  ];

  form = this.fb.group({
    anneeScolaireId: [null as number | null, [Validators.required]],
    periode: ['TRIMESTRE_1' as PeriodeEvaluation, [Validators.required]]
  });

  ngOnInit(): void {
    this.loadAnnees();
  }

  loadAnnees(): void {
    this.anneeService.findAll(0, 1000).subscribe({
      next: response => {
        this.annees = response.content ?? [];

        const active = this.annees.find(item => item.active);

        if (active) {
          this.form.patchValue({
            anneeScolaireId: active.id
          });
        } else if (this.annees.length > 0) {
          this.form.patchValue({
            anneeScolaireId: this.annees[0].id
          });
        }

        this.loadDashboard();
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Impossible de charger les années scolaires.';
        this.cdr.detectChanges();
      }
    });
  }

  loadDashboard(): void {
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const rawValue = this.form.getRawValue();

    this.loading = true;

    this.service.getDashboard(
      rawValue.anneeScolaireId!,
      rawValue.periode as PeriodeEvaluation
    ).subscribe({
      next: response => {
        this.data = response;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error(error);
        this.errorMessage = error?.error?.message || 'Impossible de charger le dashboard.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getGenrePercent(effectif: number): number {
    if (!this.data || !this.data.summary.totalEleves) {
      return 0;
    }

    return Math.round((effectif * 100) / this.data.summary.totalEleves);
  }

  getClassePercent(effectif: number): number {
    if (!this.data || !this.data.summary.totalInscriptions) {
      return 0;
    }

    return Math.round((effectif * 100) / this.data.summary.totalInscriptions);
  }

  getAlertTotal(): number {
    if (!this.data) {
      return 0;
    }

    return (
      this.data.alertes.elevesSansInscription +
      this.data.alertes.classesSansEnseignement +
      this.data.alertes.matieresSansCoefficient +
      this.data.alertes.evaluationsSansNotes
    );
  }
}