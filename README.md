# FridgeKeep API

API REST pour gérer l'inventaire des aliments de votre frigo avec FridgeKeep. Créez, listez, mettez à jour et supprimez les aliments avec suivi des dates d'expiration.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Configuration

Créez un fichier `.env` en copiant `.env.example` et configurez vos variables d'environnement (voir `.env.example` pour les détails).

### Démarrage

```bash
# Mode développement
npm run start:dev

# Mode production
npm run build
npm run start:prod
```

L'API sera disponible sur `http://localhost:3000`

## 📖 Documentation

- **[API Endpoints](./docs/endpoints.md)** — Tous les endpoints avec exemples
- **[Base de données](./docs/tables.md)** — Schéma des tables et modèle de données

## 🧪 Tests

```bash
npm run test
npm run test:cov
npm run test:e2e
```

## 🛠 Linting & Formatting

```bash
npm run lint
npm run format
```

## 📋 Stack

- NestJS 11
- TypeORM
- SQLite
- Jest
- Swagger/OpenAPI
- ESLint, Prettier
- Husky

## 📜 License

UNLICENSED
