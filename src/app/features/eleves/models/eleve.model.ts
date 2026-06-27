export type Genre = 'MASCULIN' | 'FEMININ';

export interface Eleve {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  genre: Genre;
  dateNaissance: string;
  lieuNaissance: string;
  nationalite: string;
  adresse: string;
  telephone: string;
  email: string;
  photoUrl: string;
  actif: boolean;

  statutId: number;
  statutLibelle: string;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}