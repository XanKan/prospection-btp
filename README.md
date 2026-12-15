# Piloz Prospection

Outil interne publié sur https://prospection.piloz.fr (GitHub Pages). Il trouve des entreprises du BTP dans les données publiques puis **envoie automatiquement un e-mail de prospection personnalisé à chacune**, depuis la boîte Hostinger de Piloz, au rythme réglé.

La page est statique ; tout ce qui touche à l'envoi tourne côté serveur Supabase (projet PILOZ-APP). L'ordinateur peut rester éteint : l'automate continue d'envoyer.

## Accès

Connexion avec le compte **super administrateur Piloz** (le même que sur admin.piloz.fr), double authentification comprise. Aucun mot de passe n'est stocké dans la page.

## Écrans

| Écran | Rôle |
|---|---|
| Tableau de bord | Offre en cours (Business), état en direct (en marche, en pause, hors créneau, quota atteint…), envois du jour, file d'attente, 14 derniers jours, pilote automatique |
| Négoces | Négoces partenaires de l'offre comptoir (flyers au comptoir, piloz.fr/comptoir) : recherche automatique (« Trouver des négoces » : annuaire officiel, PME de 10 à 199 salariés hors grands groupes, 3 par département, adresse lue sur leur site), import du fichier des candidats (CSV), mail de proposition modifiable avec aperçu et test, envoi groupé depuis une boîte dédiée (20 par boîte et par jour), suivi (a accepté, flyers envoyés, refus), lien comptoir de chaque négoce et classement du mois (petit-déjeuner de l'équipe) ; envoi automatique (désactivé par défaut) : nombre par jour, boîtes en alternance, créneau et jours de Paris, un mail toutes les 4 à 8 minutes, « À vérifier » toujours à la main, état en direct et journal |
| Recherche | Ciblage par métier (NAF), effectif, zone (départements) et source RGE ; balayage en tourniquet département par département |
| Résultats | Prospects classés par score Piloz, fiche détaillée avec l'e-mail exact qui partira, bouton « Envoyer à l'automate », export CSV |
| Carte | Répartition géographique des résultats |
| Messages | Modèles d'e-mail avec variables (`{bonjour}`, `{prenom}`, `{entreprise}`, `{ville}`, `{metier}`…), aperçu en direct, envoi de test |
| Envois | File d'attente et historique (envoyés, échecs, ignorés), contenu exact de chaque message envoyé ; campagne « Négoces » : les mails partis aux négoces, avec leur fiche |
| Exclusions | Désinscriptions, adresses refusées, ajouts manuels, import de l'ancien historique Brevo du navigateur |
| Réglages | Expéditeur, signature, cadence (quota, montée en charge, créneau, jours, intervalle), pilote automatique |

## Fonctionnement de l'automate

- **Offre proposée dans les mails (depuis le 15/12/2026)** : 7 jours de Piloz Business offerts, « un seul logiciel » pour le BTP (devis et factures Factur-X, chantiers et planning, pointage, achats, stock, comptabilité), 149 € HT/mois ensuite, reprise des données du prospect sous 48 h (travail manuel). Lien d'inscription : `piloz.fr/checkout.html?plan=business&offre=mois-offert` (l'ancien `plan=premium` avec l'offre mène au même essai).
- Chaque entreprise (SIREN) et chaque adresse ne reçoivent **qu'un seul premier message, pour toujours**. Si les **relances** sont activées (Réglages), jusqu'à deux relances suivent, dans le même fil (« Re : », en-tête `In-Reply-To`), après 7 puis 21 jours par défaut, aux destinataires qui n'ont pas répondu (et, au choix, qui ont ouvert). Les modèles de type « Relance 1 » et « Relance 2 » se règlent dans Messages. L'outil ne lit pas la boîte : le bouton « A répondu » d'un envoi arrête ses relances. Par défaut, seuls les messages envoyés après l'activation sont relancés.
- Un message à la fois, espacé au hasard (20 à 45 secondes par défaut), du lundi au vendredi de 8 h 30 à 17 h 30, heure de Paris. L'automate enchaîne les envois à chaque réveil pour tenir les gros quotas.
- Quota journalier réglable jusqu'à **3 000 messages** (le plafond de l'offre e-mail Hostinger), réglé à 1 000. La **montée en charge** progressive reste disponible dans les réglages (désactivée actuellement).
- **Pause automatique** après 3 erreurs consécutives ou si la boîte refuse la connexion. Une adresse refusée est exclue automatiquement.
- **Pilote automatique** (facultatif) : quand la file passe sous deux jours d'envoi, le serveur va chercher seul de nouvelles entreprises avec le ciblage enregistré et un score minimum.
- Chaque boîte d'envoi a son prénom et son rôle (« Ethan - PILOZ », conseiller BTP ; 23/11/2026), signature graphique avec le logo, vidéo de présentation d'une minute en image cliquable (emplacement `{video}` du modèle).
- « Bonjour Prénom » systématique : par défaut, seules les entreprises dont le prénom du dirigeant est connu sont contactées.
- **Suivi des messages** : pixel d'ouverture et liens traqués dans la version HTML uniquement (fonction publique `prospection-track`, redirection limitée aux domaines piloz.fr, YouTube et Calendly). L'outil affiche qui a ouvert, regardé la vidéo ou cliqué un lien ; le lien de désinscription n'est jamais traqué. Les filtres de sécurité des destinataires (Hornetsecurity, Mimecast, Proofpoint, Defender…) ouvrent le pixel et suivent tous les liens quelques secondes après réception : un événement moins de 2 minutes après le dernier envoi, un navigateur robot ou le lien piège invisible inclus dans chaque message sont comptés comme « scanner », à part des ouvertures et clics humains.

## Cadre légal (prospection B2B)

Chaque message identifie l'expéditeur, indique l'origine des données (annuaire RGE de l'ADEME, base SIRENE) et contient un lien de désinscription vers https://piloz.fr/desinscription.html. Les en-têtes `List-Unsubscribe` et `List-Unsubscribe-Post` permettent la désinscription en un clic depuis Gmail et Outlook. Une adresse désinscrite n'est plus jamais contactée.

## Architecture

| Élément | Emplacement |
|---|---|
| Interface | `index.html` (ce dépôt) |
| Tables, file, quota, planificateur pg_cron | `PILOZ-APP/supabase/migrations/202610010100_prospection_automate.sql` |
| API de l'outil (super admin + MFA) | `PILOZ-APP/supabase/functions/prospection-api` |
| Envoi SMTP, réveillé par pg_cron | `PILOZ-APP/supabase/functions/prospection-sender` |
| Désinscription publique | `PILOZ-APP/supabase/functions/prospection-unsubscribe` + `PILOZ-SITE/desinscription.html` |
| Suivi (pixel + redirections) | `PILOZ-APP/supabase/functions/prospection-track` |
| Logique partagée | `PILOZ-APP/supabase/functions/_shared/prospection-*.ts` |

Secrets des fonctions Supabase : `PROSPECTION_SMTP_PASSWORD` (obligatoire, mot de passe de la boîte Hostinger). Facultatifs : `PROSPECTION_SMTP_HOST` (défaut `smtp.hostinger.com`), `PROSPECTION_SMTP_PORT` (défaut `465` ; les ports 25 et 587 sont bloqués par Supabase), `PROSPECTION_SMTP_USER` (défaut : l'adresse d'envoi).

**Ordre de mise en production** : migration et fonctions Supabase d'abord, page `desinscription.html` du site ensuite, et cette interface en dernier (sinon elle appelle une API qui n'existe pas encore).

## Sources de données

- **API Recherche d'entreprises** (SIRENE + RNE) : raison sociale, effectif, chiffre d'affaires, dirigeants, établissements, coordonnées GPS.
- **ADEME RGE** (Licence Ouverte Etalab) : e-mail, téléphone et site des entreprises qualifiées RGE — liste actuelle (≈ 60 200 entreprises) et historique depuis 2014 (≈ 173 400).
- **Marchés publics de travaux** (données essentielles de la commande publique, data.economie.gouv.fr, sans clé) : les titulaires (SIRET) des marchés de travaux (CPV 45) notifiés dans les 45 derniers jours, environ 1 000 entreprises par mois. Même entonnoir que les autres sources, +15 points de score, modèle « Chantier public » via `{marche}`, réservé à ces entreprises. **Priorité du jour** : à chaque passage, les marchés notifiés aujourd'hui et hier sont récupérés en premier (même quand la file est pleine, au plus toutes les 6 heures), et la file envoie les marchés les plus récents d'abord. Activation dans l'écran Recherche (cochée par défaut).

Le score Piloz (0-100) classe des profils à partir de six signaux publics (effectif, établissements, chiffre d'affaires, croissance, ancienneté, qualifications RGE), plus une offre d'emploi en cours. Le barème d'effectif suit les clics observés sur les 6 800 premiers envois (3-5 salariés : 2 %, 6-9 : 5 %, 10-19 : 10 %, 20-49 : 23 %, 50-99 : 60 %) ; par défaut le ciblage part de 6 salariés et la file est envoyée par score décroissant.
