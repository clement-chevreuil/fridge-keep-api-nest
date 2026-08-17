# Modèle de données

Documentation des tables de base de données.

## Table: Food

Table principale pour stocker les aliments du frigo.

| Colonne    | Type      | Null | Description                    |
| ---------- | --------- | ---- | ------------------------------ |
| id         | SERIAL    | NO   | Identifiant unique             |
| name       | VARCHAR   | NO   | Nom de l'aliment               |
| quantity   | DECIMAL   | NO   | Quantité en unités             |
| unit       | ENUM      | NO   | Unité de mesure                |
| peremption | TIMESTAMP | NO   | Date d'expiration de l'aliment |

## Unités disponibles

| Valeur      | Description |
| ----------- | ----------- |
| kilogram    | Kilogramme  |
| gram        | Gramme      |
| liter       | Litre       |
| milliliter  | Millilitre  |
| piece       | Unité       |
