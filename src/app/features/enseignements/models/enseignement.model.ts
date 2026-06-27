export interface Enseignement {
  id: number;

  enseignantId: number;
  enseignantMatricule: string;
  enseignantNom: string;
  enseignantPrenom: string;

  matiereId: number;
  matiereCode: string;
  matiereLibelle: string;

  classeId: number;
  classeCode: string;
  classeLibelle: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  etablissementId: number;
  etablissementNom: string;

  actif: boolean;

  creationDate: string;
  lastModifiedDate: string;
}