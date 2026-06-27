export interface Matiere {
  id: number;
  code: string;
  libelle: string;
  description: string;
  actif: boolean;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}