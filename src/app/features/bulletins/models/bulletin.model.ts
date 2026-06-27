export interface EvaluationColumn {

  evaluationId: number;

  libelle: string;

  ordre: number;

}

export interface BulletinTableRow {

  matiereId: number;

  matiereCode: string;

  matiereLibelle: string;

  coefficient: number;

  notes: { [key: string]: number };

  moyenne: number;

  totalPondere: number;

  appreciation: string;

}

export interface BulletinEleve {

  eleveId: number;

  matricule: string;

  nom: string;

  prenom: string;

  classeId: number;

  classeLibelle: string;

  professeurPrincipalId?: number;

  professeurPrincipalNom?: string;

  anneeScolaireId: number;

  anneeScolaireLibelle: string;

  periode: string;

  totalPoints: number;

  totalCoefficients: number;

  moyenneAvantPenalite: number;

  penaliteAbsence: number;

  moyenneGenerale: number;

  rangClasse: number;

  effectifClasse: number;

  moyenneClasse: number;

  meilleureMoyenneClasse: number;

  plusFaibleMoyenneClasse: number;

  nombreAbsences: number;

  absencesJustifiees: number;

  absencesNonJustifiees: number;

  nombreRetards: number;

  retardsJustifies: number;

  retardsNonJustifies: number;

  appreciation: string;

  mention: string;

  decision: string;

  distinctionAcademique: string;

  colonnes: EvaluationColumn[];

  tableau: BulletinTableRow[];

}

export interface BulletinClasseRow {

  eleveId: number;

  matricule: string;

  nom: string;

  prenom: string;

  rang: number;

  moyenneGenerale: number;

  appreciation: string;

  mention: string;

  decision: string;

  distinctionAcademique: string;

  absences: number;

  retards: number;

  notes: { [key: string]: number };

}

export interface BulletinClasse {

  classeId: number;

  classeLibelle: string;

  anneeScolaireId: number;

  anneeScolaireLibelle: string;

  periode: string;

  effectif: number;

  moyenneClasse: number;

  meilleureMoyenne: number;

  plusFaibleMoyenne: number;

  colonnes: string[];

  classement: BulletinClasseRow[];

}