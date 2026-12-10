# Configuration Neon — Ivoire Kids

## Variables Vercel requises

Ajouter ces variables dans Vercel → Project → Settings → Environment Variables :

- `DATABASE_URL` : chaîne de connexion Neon (idéalement le endpoint pooled).
- `AUTH_SECRET` : secret aléatoire d'au moins 32 octets, différent de la clé API Neon.

Activer les deux variables pour **Production, Preview et Development**. Ne jamais placer ces valeurs dans GitHub, dans le code client ou dans un fichier suivi par Git.

## Déploiement

1. Vérifier que le projet Vercel est relié au dépôt `danielservice225-dot/ivoire-Kids`.
2. Vérifier que les variables sont définies dans les trois environnements.
3. Déployer la branche de fonctionnalité en Preview.
4. Ouvrir `/api/health`. La réponse attendue contient `"status":"ok"`.
5. Tester inscription, déconnexion, connexion, création d'un profil enfant et sauvegarde de progression.
6. Après validation, fusionner la branche vers `main`.

Le schéma est créé de façon idempotente au premier appel API. Le fichier SQL équivalent se trouve dans `api/migrations/001_initial_schema.sql`.

## Sécurité et rôles

- Les mots de passe sont hachés avec bcrypt (12 rounds).
- Les sessions sont des JWT signés, stockés dans un cookie HttpOnly, SameSite=Lax, Secure en production.
- Les profils enfants et leur progression sont toujours filtrés par l'identifiant du parent connecté.
- Les modifications du catalogue culturel via l'API sont réservées aux comptes dont `parents.role = 'admin'`. Un nouveau compte est toujours créé avec le rôle `parent`.
- Pour promouvoir un compte administrateur, exécuter manuellement dans Neon SQL Editor après avoir vérifié son adresse e-mail :

```sql
UPDATE parents SET role = 'admin' WHERE email = 'adresse-admin@exemple.com';
```

## Limites à traiter avant mise en production

- Ajouter une politique de confidentialité et un parcours de consentement parental adaptés aux mineurs.
- Ajouter une procédure de réinitialisation du mot de passe et une vérification d'adresse e-mail.
- Ajouter limitation de débit sur les endpoints d'authentification.
- Les API sont côté serveur : ne jamais importer le driver Neon dans le navigateur.
