export const FOOD_ERRORS = {
  NOT_FOUND: 'Aliment non trouvé',
  INVALID_ID: 'ID aliment invalide',
  CREATION_FAILED: "Échec de la création de l'aliment",
  UPDATE_FAILED: "Échec de la mise à jour de l'aliment",
  DELETE_FAILED: "Échec de la suppression de l'aliment",
  INVALID_QUANTITY: 'La quantité doit être supérieure à 0',
  INVALID_DATE: "Date d'expiration invalide",
  MISSING_NAME: "Le nom de l'aliment est requis",
  MISSING_QUANTITY: "La quantité de l'aliment est requise",
  MISSING_UNIT: "L'unité de l'aliment est requise",
} as const;
