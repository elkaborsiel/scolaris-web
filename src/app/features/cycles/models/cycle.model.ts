export interface Cycle {
  id: number;
  code: string;
  libelle: string;
  ordreAffichage: number;
  actif: boolean;
  etablissementId: number;
  etablissementNom: string;
  creationDate: string;
  lastModifiedDate: string;
}