# Kanban Task Manager — Todo Kanban avec Drag & Drop

Application de gestion de tâches inspirée d'un tableau Kanban, développée avec **React**, **Redux Toolkit**, **React Router** et **JSON Server**. Ce projet permet de gérer des tâches organisées en colonnes (To Do, In Progress, Done) avec la possibilité de les déplacer par drag & drop, de les assigner à des utilisateurs, et de gérer les utilisateurs.

## Réalisé par

- **MOUMOU Mohamed Amine**

## Sujet du projet

Conception et développement d'une application web de gestion de tâches de type **Kanban Board**. L'application utilise une API REST simulée via **JSON Server** (`db.json`) et gère l'état global avec **Redux Toolkit**. Les utilisateurs peuvent créer, modifier, supprimer et organiser des tâches par statut, priorité et assignation.

## Fonctionnalités

- **Tableau Kanban** : colonnes To Do, In Progress, Done
- **Drag & Drop** : déplacer les tâches entre colonnes via react-draggable
- **Gestion des tâches** : ajouter, modifier, supprimer, changer le statut
- **Gestion des utilisateurs** : ajouter, supprimer (avec désassignation automatique des tâches)
- **Assignation** : assigner un utilisateur à une tâche lors de la création/modification
- **Filtrage par utilisateur** (bonus)
- **Tri par priorité** (bonus)

## Technologies utilisées

- React + Vite
- Redux Toolkit
- React Router
- JSON Server (API simulée)
- Axios
- react-draggable
- Tailwind CSS

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/Amine-creator05/kanban-app.git
cd kanban-app
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur JSON (API simulée)

Dans un premier terminal :

```bash
npx json-server --watch db.json --port 3001
```

Le serveur sera accessible à : http://localhost:3001

### 4. Lancer l'application React

Dans un second terminal :

```bash
npm run dev
```

L'application sera accessible à : http://localhost:5173

> **Note** : Les deux serveurs (JSON Server et Vite) doivent tourner simultanément pour que l'application fonctionne correctement.

## Structure du projet

```
kanban-app/
├── db.json                     # Base de données JSON Server
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx                # Point d'entrée (Provider Redux)
    ├── App.jsx                 # Routing principal
    ├── index.css               # Styles Tailwind
    ├── api/
    │   └── axiosClient.js      # Instance Axios configurée
    ├── store/
    │   ├── store.js            # Configuration du store Redux
    │   ├── tasksSlice.js       # Slice + thunks + selectors pour les tâches
    │   └── usersSlice.js       # Slice + thunks + selectors pour les utilisateurs
    ├── components/
    │   ├── Navbar.jsx          # Barre de navigation
    │   ├── Column.jsx          # Colonne Kanban
    │   └── TaskCard.jsx        # Carte de tâche (avec drag & drop)
    └── pages/
        ├── Board.jsx           # Tableau Kanban (page d'accueil)
        ├── TaskDetail.jsx      # Détails d'une tâche
        ├── TaskForm.jsx        # Formulaire ajout/modification
        └── UsersPage.jsx       # Gestion des utilisateurs
```

## Routes

| Route | Description |
|---|---|
| `/` | Tableau Kanban |
| `/tasks/new` | Ajout d'une tâche |
| `/task/:id` | Détails d'une tâche |
| `/task/:id/edit` | Modification d'une tâche |
| `/users` | Gestion des utilisateurs |
