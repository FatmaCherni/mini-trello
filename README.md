# Mini Trello

![CI](https://github.com/FatmaCherni/mini-trello/actions/workflows/ci.yml/badge.svg)

Application web full stack de gestion de projets, inspirée de Trello : projets, listes et tâches, avec authentification et gestion des rôles.

**Démo en ligne :** [À COMPLÉTER après le déploiement]
**Documentation de l'API (Swagger) :** `/api-docs`

## Captures d'écran

[À COMPLÉTER : ajoute 2 ou 3 images dans un dossier `docs/` : connexion, dashboard, vue projet]

## Fonctionnalités

- Inscription et connexion avec **JWT**
- Gestion des **rôles** par projet : `ADMIN`, `MEMBER`, `VIEWER`
- CRUD des projets, des listes et des tâches
- Assignation d'une tâche à un membre du projet
- Routes protégées côté front et côté API
- API documentée avec **Swagger / OpenAPI**
- **15 tests** automatisés (Jest + Supertest) et intégration continue (GitHub Actions)

## Stack technique

| Couche | Technologies |
|---|---|
| Frontend | React, Vite, Redux Toolkit, React Router, Axios |
| Backend | Node.js, Express 5, Zod (validation) |
| Base de données | PostgreSQL, Prisma |
| Authentification | JWT, bcryptjs |
| Tests et CI | Jest, Supertest, GitHub Actions |
| Documentation | Swagger UI (OpenAPI 3) |

## Architecture

```
mini-trello/
├── backend/
│   ├── prisma/          # schéma et migrations
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middlewares/ # authenticate, authorize, errorHandler
│   │   └── docs/        # openapi.yaml
│   └── tests/
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── store/       # Redux
│       └── api/
└── .github/workflows/   # CI
```

## Installation

### Prérequis

Node.js 20+ et PostgreSQL 16+.

### Backend

```bash
cd backend
npm install
```

Crée un fichier `.env` :

```
DATABASE_URL="postgresql://postgres:MOT_DE_PASSE@localhost:5432/minitrello"
JWT_SECRET="une-longue-chaine-aleatoire"
PORT=4000
```

Puis :

```bash
npx prisma migrate deploy
npm run dev
```

L'API tourne sur `http://localhost:4000` et la documentation sur `http://localhost:4000/api-docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application s'ouvre sur `http://localhost:5173`.

## Tests

Crée une base `minitrello_test` et un fichier `backend/.env.test` (mêmes variables que `.env`, avec la base de test), puis :

```bash
cd backend
npx prisma migrate deploy
npm test
```

## Rôles et droits

| Action | ADMIN | MEMBER | VIEWER |
|---|---|---|---|
| Voir le projet | ✅ | ✅ | ✅ |
| Créer / modifier listes et tâches | ✅ | ✅ | ❌ |
| Modifier / supprimer le projet | ✅ | ❌ | ❌ |

## Auteure

**Fatma Cherni** : étudiante ingénieure en informatique, iTeam University.