# DS2 Mini-Projet : API REST de réparation d'appareils électroniques

Backend d'une société de réparation et de reconditionnement d'appareils électroniques.
Projet réalisé :  par Ferchichi Sami dans le cadre du DS2 (1ère M-ISIDS).

## Stack technique

- NestJS + TypeScript
- MySQL + TypeORM
- Authentification JWT, mots de passe hachés avec bcrypt
- Autorisation par rôles (Guards)
- Validation des données avec des DTOs (class-validator)

## Prérequis

- Node.js
- MySQL (XAMPP, WAMP ou service MySQL)

## Installation

```bash
git clone https://github.com/sammiferchichi/DS2-Mini-Projet-API-REST.git
cd DS2-Mini-Projet-API-REST
npm install
```

## Configuration

Crée la base de données dans MySQL :

```sql
CREATE DATABASE repair_shop;
```

Crée un fichier `.env` à la racine du projet :

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=repair_shop
JWT_SECRET=une_cle_secrete
```

Les tables sont créées automatiquement au démarrage (`synchronize: true`, réservé au développement).

## Lancement

```bash
npm run start:dev
```

L'API est disponible sur `http://localhost:3000`.

## Créer le premier administrateur

L'inscription crée toujours un technicien (`TECH`) par défaut. Pour obtenir le premier admin :

1. `POST /auth/register` pour créer un compte
2. Dans MySQL :

```sql
UPDATE `user` SET role = 'ADMIN' WHERE email = 'admin@test.com';
```

3. `POST /auth/login` pour obtenir un nouveau token avec le rôle ADMIN

## Endpoints

Les routes protégées demandent le header `Authorization: Bearer <token>`.

| Méthode | Route | Accès |
|---|---|---|
| POST | `/auth/register` | Public (créer un ADMIN : admin connecté seulement) |
| POST | `/auth/login` | Public |
| GET | `/users/profile` | ADMIN |
| GET | `/parts` | Utilisateur connecté |
| POST | `/parts` | ADMIN |
| PATCH | `/parts/:id` | ADMIN |
| DELETE | `/parts/:id` | ADMIN |
| POST | `/devices` | Utilisateur connecté |
| GET | `/devices` | Utilisateur connecté |
| DELETE | `/devices/:id` | ADMIN |
| POST | `/interventions` | TECH uniquement |
| PATCH | `/devices/:id` | Utilisateur connecté (statut et état de l'appareil) |

### Création d'une intervention

`POST /interventions`

```json
{
  "deviceId": 1,
  "description": "Écran cassé",
  "partIds": [1]
}
```

Dans une transaction : le technicien du token est l'auteur, le stock de chaque pièce est vérifié puis décrémenté (erreur 400 si insuffisant), et l'appareil passe en `REPAIRING`.

## Scénario de test

1. Inscription d'un technicien, puis login
2. `POST /parts` avec le token technicien : **403**
3. Login en admin, `POST /parts` `{ "name": "Écran OLED", "stock": 10, "price": 120 }` : **201**
4. Le technicien enregistre un iPhone : `POST /devices`
5. Le technicien crée une intervention avec l'Écran OLED : **201**
6. L'iPhone est en `REPAIRING` et le stock de l'Écran OLED passe à **9**

Une collection Postman / httpie / bruno  est disponible dans le dossier `docs/`.
