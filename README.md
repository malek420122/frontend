# TP SOA – Application de gestion des personnes

## Description
Application web simple de gestion des personnes réalisée dans le cadre du module SOA.
Elle permet d'effectuer les opérations CRUD via une API REST.

## Technologies utilisées
- Java 8
- Jersey (JAX-RS)
- JPA / Hibernate
- MySQL
- HTML / CSS / JavaScript
- Apache Tomcat 9

## Architecture
- Frontend : interface web en HTML, CSS et JavaScript
- Backend : service REST développé en Java
- Base de données : MySQL (accès via JPA/Hibernate)

## Fonctionnalités
- Ajouter une personne
- Afficher la liste des personnes
- Modifier une personne
- Supprimer une personne
- Rechercher une personne par nom

## Communication REST
La communication entre le frontend et le backend se fait via des requêtes HTTP
(GET, POST, PUT, DELETE) avec des données échangées au format JSON.

## Déploiement
Le projet est déployé sur un serveur Apache Tomcat.

