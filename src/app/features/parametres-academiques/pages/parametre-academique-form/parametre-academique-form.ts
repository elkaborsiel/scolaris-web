import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ParametreAcademiqueService } from '../../services/parametre-academique.service';
import { AlertService } from '../../../../core/services/alert.service';

import { EtablissementService } from '../../../dashboard/etablissements/services/etablissement.service';
import { AnneeScolaireService } from '../../../annees-scolaires/services/annee-scolaire.service';

@Component({
  selector: 'app-parametre-academique-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './parametre-academique-form.html',
  styleUrl: './parametre-academique-form.scss'
})
export class ParametreAcademiqueForm implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ParametreAcademiqueService);
  private readonly alert = inject(AlertService);
  private readonly cdr = inject(ChangeDetectorRef);

  private readonly etablissementService =
    inject(EtablissementService);

  private readonly anneeService =
    inject(AnneeScolaireService);

  loading = false;
  saving = false;

  errorMessage = '';

  id: number | null = null;

  isEditMode = false;

  etablissements: any[] = [];
  annees: any[] = [];

form = this.fb.group({

  systemeEvaluation: this.fb.control<string>(
    'TRIMESTRIEL',
    { nonNullable: true, validators: Validators.required }
  ),

  modeCalculNote: this.fb.control<string>(
    'PONDERE_PAR_TYPE_EVALUATION',
    { nonNullable: true, validators: Validators.required }
  ),

  noteMaximale: this.fb.control<number>(
    20,
    { nonNullable: true, validators: Validators.required }
  ),

  etablissementId: this.fb.control<number | null>(
    null,
    Validators.required
  ),

  anneeScolaireId: this.fb.control<number | null>(
    null,
    Validators.required
  ),

  actif: this.fb.control<boolean>(
    true,
    { nonNullable: true }
  ),

  regles: this.fb.array([]),
  periodes: this.fb.array([]),
  mentions: this.fb.array([]),
  decisions: this.fb.array([])

});

  ngOnInit(): void {

    this.loadEtablissements();
    this.loadAnnees();

    const idParam =
      this.route.snapshot.paramMap.get('id');

    if (idParam) {

      this.id = Number(idParam);

      this.isEditMode = true;

      this.loadParametre(this.id);
    }
    else {

      this.addDefaultRules();
      this.addDefaultMentions();
      this.addDefaultDecisions();
    }
  }

  get regles(): FormArray {
    return this.form.get('regles') as FormArray;
  }

  get periodes(): FormArray {
    return this.form.get('periodes') as FormArray;
  }

  get mentions(): FormArray {
    return this.form.get('mentions') as FormArray;
  }

  get decisions(): FormArray {
    return this.form.get('decisions') as FormArray;
  }

  private loadEtablissements(): void {

    this.etablissementService
      .findAll(0, 200)
      .subscribe({
        next: response => {

          this.etablissements =
            response.content ?? [];

          this.cdr.detectChanges();
        }
      });
  }

  private loadAnnees(): void {

    this.anneeService
      .findAll(0, 50)
      .subscribe({
        next: response => {

          this.annees =
            response.content ?? [];

          this.cdr.detectChanges();
        }
      });
  }

  private loadParametre(id: number): void {

    this.loading = true;

    this.service.findById(id)
      .subscribe({

        next: data => {

          this.form.patchValue({

            systemeEvaluation:
              data.systemeEvaluation,

            modeCalculNote:
              data.modeCalculNote,

            noteMaximale:
              data.noteMaximale,

            etablissementId:
              data.etablissementId,

            anneeScolaireId:
              data.anneeScolaireId,

            actif:
              data.actif
          });

          data.regles.forEach(r =>
            this.regles.push(
              this.fb.group({
                typeEvaluation: [r.typeEvaluation],
                pourcentage: [r.pourcentage]
              })
            )
          );

          data.periodes.forEach(p =>
            this.periodes.push(
              this.fb.group({
                code: [p.code],
                libelle: [p.libelle],
                periodeEvaluation: [p.periodeEvaluation],
                dateDebut: [p.dateDebut],
                dateFin: [p.dateFin],
                ordre: [p.ordre],
                active: [p.active]
              })
            )
          );

          data.mentions.forEach(m =>
            this.mentions.push(
              this.fb.group({
                moyenneMin: [m.moyenneMin],
                moyenneMax: [m.moyenneMax],
                libelle: [m.libelle],
                appreciation: [m.appreciation],
                ordre: [m.ordre],
                actif: [m.actif]
              })
            )
          );

          data.decisions.forEach(d =>
            this.decisions.push(
              this.fb.group({
                moyenneMin: [d.moyenneMin],
                moyenneMax: [d.moyenneMax],
                libelle: [d.libelle],
                observation: [d.observation],
                ordre: [d.ordre],
                actif: [d.actif]
              })
            )
          );

          this.loading = false;
          this.cdr.detectChanges();
        },

        error: error => {

          console.error(error);

          this.errorMessage =
            'Impossible de charger le paramétrage';

          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  addRule(): void {

    this.regles.push(
      this.fb.group({

        typeEvaluation: ['DEVOIR'],

        pourcentage: [0]
      })
    );
  }

  removeRule(index: number): void {
    this.regles.removeAt(index);
  }

  addPeriode(): void {

    this.periodes.push(
      this.fb.group({

        code: [''],

        libelle: [''],

        periodeEvaluation: ['TRIMESTRE_1'],

        dateDebut: [''],

        dateFin: [''],

        ordre: [1],

        active: [true]
      })
    );
  }

  removePeriode(index: number): void {
    this.periodes.removeAt(index);
  }

  addMention(): void {

    this.mentions.push(
      this.fb.group({

        moyenneMin: [0],

        moyenneMax: [0],

        libelle: [''],

        appreciation: [''],

        ordre: [1],

        actif: [true]
      })
    );
  }

  removeMention(index: number): void {
    this.mentions.removeAt(index);
  }

  addDecision(): void {

    this.decisions.push(
      this.fb.group({

        moyenneMin: [0],

        moyenneMax: [0],

        libelle: [''],

        observation: [''],

        ordre: [1],

        actif: [true]
      })
    );
  }

  removeDecision(index: number): void {
    this.decisions.removeAt(index);
  }

  save(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    const payload =
      this.form.getRawValue();

    const request =
      this.isEditMode
        ? this.service.update(this.id!, payload)
        : this.service.create(payload);

    request.subscribe({

      next: () => {

        this.alert.success(
          'Paramétrage enregistré'
        );

        this.router.navigate([
          '/parametres-academiques'
        ]);
      },

      error: error => {

        console.error(error);

        this.errorMessage =
          error?.error?.message
          ?? 'Erreur lors de l’enregistrement';

        this.saving = false;

        this.cdr.detectChanges();
      }
    });
  }

  cancel(): void {

    this.router.navigate([
      '/parametres-academiques'
    ]);
  }

  private addDefaultRules(): void {

    this.regles.push(
      this.fb.group({
        typeEvaluation: ['DEVOIR'],
        pourcentage: [30]
      })
    );

    this.regles.push(
      this.fb.group({
        typeEvaluation: ['COMPOSITION'],
        pourcentage: [70]
      })
    );
  }

  private addDefaultMentions(): void {

    this.mentions.push(
      this.fb.group({
        moyenneMin: [0],
        moyenneMax: [9.99],
        libelle: ['FAIBLE'],
        appreciation: ['INSUFFISANT'],
        ordre: [1],
        actif: [true]
      })
    );

    this.mentions.push(
      this.fb.group({
        moyenneMin: [10],
        moyenneMax: [11.99],
        libelle: ['PASSABLE'],
        appreciation: ['PASSABLE'],
        ordre: [2],
        actif: [true]
      })
    );

    this.mentions.push(
      this.fb.group({
        moyenneMin: [12],
        moyenneMax: [13.99],
        libelle: ['ASSEZ BIEN'],
        appreciation: ['ASSEZ BIEN'],
        ordre: [3],
        actif: [true]
      })
    );
  }

  private addDefaultDecisions(): void {

    this.decisions.push(
      this.fb.group({
        moyenneMin: [0],
        moyenneMax: [9.99],
        libelle: ['REDOUBLE'],
        observation: ['NON ADMIS'],
        ordre: [1],
        actif: [true]
      })
    );

    this.decisions.push(
      this.fb.group({
        moyenneMin: [10],
        moyenneMax: [20],
        libelle: ['ADMIS'],
        observation: ['PASSE EN CLASSE SUPERIEURE'],
        ordre: [2],
        actif: [true]
      })
    );
  }
}