export type SystemeEvaluation =
  | 'TRIMESTRIEL'
  | 'SEMESTRIEL'
  | 'ANNUEL';

export type ModeCalculNote =
  | 'SIMPLE'
  | 'PONDERE_PAR_TYPE_EVALUATION';

export type StatutParametrageAcademique =
  | 'BROUILLON'
  | 'VALIDE'
  | 'ARCHIVE';

export type TypeEvaluation =
  | 'DEVOIR'
  | 'COMPOSITION'
  | 'INTERROGATION'
  | 'TP'
  | 'ORAL'
  | 'PROJET'
  | 'EXAMEN';

export type PeriodeEvaluation =
  | 'TRIMESTRE_1'
  | 'TRIMESTRE_2'
  | 'TRIMESTRE_3'
  | 'SEMESTRE_1'
  | 'SEMESTRE_2'
  | 'ANNUEL';

export interface RegleCalculNote {
  id: number;
  typeEvaluation: TypeEvaluation;
  pourcentage: number;
  actif: boolean;
}

export interface PeriodeAcademique {
  id: number;
  code: string;
  libelle: string;
  periodeEvaluation: PeriodeEvaluation;
  dateDebut: string;
  dateFin: string;
  ordre: number;
  active: boolean;
}

export interface MentionBulletin {
  id: number;
  moyenneMin: number;
  moyenneMax: number;
  libelle: string;
  appreciation: string;
  ordre: number;
  actif: boolean;
}

export interface DecisionBulletin {
  id: number;
  moyenneMin: number;
  moyenneMax: number;
  libelle: string;
  observation: string;
  ordre: number;
  actif: boolean;
}

export interface ParametreAcademique {
  id: number;

  systemeEvaluation: SystemeEvaluation;
  modeCalculNote: ModeCalculNote;
  noteMaximale: number;
  statut: StatutParametrageAcademique;
  actif: boolean;

  etablissementId: number;
  etablissementNom: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  regles: RegleCalculNote[];
  periodes: PeriodeAcademique[];
  mentions: MentionBulletin[];
  decisions: DecisionBulletin[];

  creationDate: string;
  lastModifiedDate: string;
}