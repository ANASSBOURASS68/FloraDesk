# 🌱 FloraDesk

**FloraDesk** est une application web de gestion de pépinière et de météo agricole.

Elle permet de gérer facilement les plantes, suivre les stocks et consulter les conditions météorologiques d'une ville.

## 🎯 Objectifs du projet

- Simplifier la gestion d'une pépinière.
- Suivre les quantités et les prix des plantes.
- Identifier rapidement les stocks faibles.
- Consulter les informations météorologiques pour faciliter la gestion de l'arrosage.

## ✨ Fonctionnalités

### 📊 Tableau de bord
- Affichage du nombre total de références.
- Calcul de la quantité totale des plantes.
- Calcul de la valeur totale du stock en DH.

### 🌿 Gestion des plantes
- Afficher la liste des plantes.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes par nom, prix ou quantité.
- Afficher une alerte lorsque le stock est faible (quantité inférieure ou égale à 5).

### 🌤️ Météo agricole
- Rechercher une ville marocaine.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Afficher les précipitations.
- Afficher un conseil d'arrosage selon les précipitations.
- Gérer les erreurs en cas de ville introuvable ou de champ vide.

## 🛠️ Technologies utilisées

- **HTML5** : structure de l'application.
- **CSS3** : mise en forme et design responsive.
- **JavaScript (Vanilla JS)** : logique et fonctionnalités.
- **Tailwind CSS** : mise en page responsive.
- **Open-Meteo API** : données météorologiques.

## 📁 Structure du projet

```text
FloraDesk/
│
├── assets/
│   ├── css/
│   │   └── style.css
│   └── images/
│
├── src/
│   └── js/
│       ├── main.js
│       ├── inventory.js
│       ├── ui.js
│       ├── kpis.js
│       ├── validation.js
│       └── weather.js
│
├── index.html
├── plants.json
├── README.md
└── .gitignore
```

## 🚀 Installation et lancement

1. Cloner le projet :

```bash
git clone https://github.com/ANASSBOURASS68/FloraDesk.git
```

2. Ouvrir le dossier dans Visual Studio Code.

3. Installer l'extension **Live Server** si elle n'est pas déjà installée.

4. Ouvrir le fichier `index.html` avec Live Server.

5. L'application sera accessible dans le navigateur.

## 🌍 API utilisée

FloraDesk utilise l'API **Open-Meteo** pour récupérer les données météorologiques.

Site officiel : https://open-meteo.com/

Aucune clé API n'est nécessaire.

## 👨‍💻 Auteur

**Anass Bourass**

Projet réalisé dans le cadre de la formation YouCode.