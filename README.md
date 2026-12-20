# Atelier Café ☕
Mini-application mobile native **TCMPP** (WXML / WXSS / JavaScript), conçue pour un affichage iPhone et l'environnement Max it.

## Base technique
- Boilerplate de référence : [LPIX-11/tcmpp-boilerplate](https://github.com/LPIX-11/tcmpp-boilerplate)
- API V1 : https://coffee-shop-api-ic50.onrender.com/api/v1
- Documentation API : https://coffee-shop-api-ic50.onrender.com/docs/v1
- API V1 sans authentification : commandes identifiées par l'en-tête `X-Msisdn`.
- Panier et favoris stockés localement (identifiants uniquement).
- Paiement de démonstration : aucun numéro de carte ni paiement réel.

## Ouvrir le projet
1. Installer TCMPP Developer Tools.
2. Cloner ce dépôt et ouvrir le dossier racine dans TCMPP DevTools.
3. Vérifier `utils/config.js` et renseigner un numéro de test dans `MSISDN`.
4. Autoriser le domaine HTTPS `coffee-shop-api-ic50.onrender.com` pour les requêtes et les images.
5. Lancer l'aperçu dans DevTools puis tester sur un appareil iPhone via l'environnement hôte compatible.

## Configuration
Le projet utilise la V1 pour éviter d'embarquer un secret client dans une application mobile. Ne pas utiliser un vrai numéro personnel pour les essais : en V1, connaître un numéro permet de consulter les commandes qui lui sont associées.

## Parcours
Accueil, catalogue/recherche/catégories, fiche produit, favoris, panier, paiement simulé, commandes et profil.

## État
Le code applicatif est préparé pour TCMPP. La compilation finale, les autorisations de domaines et les essais sur appareil doivent être validés dans TCMPP DevTools avec l'identifiant SAS attribué à l'application.
