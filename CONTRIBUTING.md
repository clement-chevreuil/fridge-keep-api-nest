# Contributing

Merci de votre intérêt pour contribuer à ce projet !

## Setup local

```bash
git clone <repo-url>
cd fridgekeeper-api
npm install
cp .env.example .env
```

Configurez votre `.env` avec vos paramètres locaux.

## Development

```bash
npm run start:dev
```

## Code Style

```bash
npm run lint
npm run format
```

## Tests

```bash
npm run test
npm run test:e2e
```

## Commit Messages

- Utilisez les [Conventional Commits](https://www.conventionalcommits.org/)
- Format: `type: description`
- Exemples:
  - `feat: add food endpoint`
  - `fix: correct quantity validation`
  - `docs: update API documentation`
  - `refactor: simplify food service`
  - `test: add food controller tests`

## Pull Request

1. Fork le projet
2. Créez une branche (`git checkout -b feature/amazing-feature`)
3. Committez vos changements (`git commit -m 'feat: add amazing feature'`)
4. Pushez votre branche (`git push origin feature/amazing-feature`)
5. Ouvrez une Pull Request

Consultez le [PR template](.github/pull_request_template.md).
