export interface Enseignant {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  genre: string;
  dateNaissance: string;
  telephone: string;
  email: string;
  adresse: string;
  specialite: string;
  diplome: string;
  dateRecrutement: string;
  actif: boolean;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}