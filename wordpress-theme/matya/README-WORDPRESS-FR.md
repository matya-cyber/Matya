# Guide d'installation du thème WordPress Matya (ماتيا)

Ce thème WordPress natif (`RTL / Arabe`) reprend fidèlement le design, la palette exacte (`#2C101F`, `#1A0712`, `#12040C`, `#E5007D`, `#BA0055`, `#8C072F`), les motifs géométriques amazighs et toutes les rubriques de la version validée de **Matya (ماتيا)**.

## 1. Installer le thème
1. Connectez-vous à votre tableau de bord WordPress.
2. Allez dans **Apparence → Thèmes → Ajouter → Téléverser un thème**.
3. Sélectionnez le fichier **`matya-wordpress-theme.zip`**.
4. Cliquez sur **Installer maintenant**, puis **Activer**.

## 2. Créer les catégories (slugs exacts)
Pour que chaque rubrique de la page d'accueil se remplisse automatiquement, créez ces catégories dans **Articles → Catégories** :

| Nom arabe | Slug exact |
| --- | --- |
| مشاهير | `celebrities` |
| مجتمع | `society` |
| فن وثقافة | `art-culture` |
| موضة وجمال | `fashion-beauty` |
| الأمازيغية | `amazigh` |
| فن العيش | `lifestyle` |
| أعمدة ومقالات | `chroniques` |

> **Astuce :** Ajoutez une **Image mise en avant** sur chaque article (format paysage pour les rubriques, format vertical `4:5` pour les 6 colonnes d'**أعمدة ومقالات**).

## 3. Configurer les réseaux sociaux, YouTube et les 4 publicités
Allez dans **Apparence → Personnaliser** :
- **Matya - Réseaux Sociaux & YouTube** : les liens Instagram, YouTube (`@Matya_Culture`), Facebook et l'ID de chaîne (`UC4UOUrpImbr-gzGEIsyhj0g`) sont déjà pré-configurés. Vous pouvez ajouter TikTok et X (Twitter) dès que les comptes seront prêts.
- **Matya - 4 Espaces Publicitaires** : par défaut, les 4 blocs roses (`#F472B6` / `#EC4899`) sont vides et alignés avec la hauteur des articles. Ajoutez simplement une image et un lien pour chaque emplacement depuis le Personnaliseur.

## 4. Vidéos YouTube (sans Shorts)
Le thème interroge automatiquement le flux RSS et l'onglet `/videos` de la chaîne `@Matya_Culture` (avec un cache WordPress de 6 heures) pour n'afficher **que les vidéos longues** (tous les Shorts/Reels sont exclus). Les 3 vidéos longues vérifiées sont également incluses en secours automatique.

## 5. Menus et Permaliens
1. Dans **Apparence → Menus**, créez si souhaité un menu assigné à **القائمة الرئيسية** et un menu pour **قائمة التذييل** (sinon, le thème affiche automatiquement les liens par défaut vers les archives des rubriques).
2. Dans **Réglages → Permaliens**, sélectionnez **Titre de la publication** puis enregistrez.
3. Dans **Réglages → Lecture**, laissez la page d'accueil sur **Vos derniers articles** : WordPress utilisera automatiquement `front-page.php`.

## 6. Note sur le formulaire Newsletter
Le formulaire de pied de page affiche une confirmation immédiate côté client. Pour collecter réellement les e-mails dans WordPress, connectez-le à un plugin comme MailPoet, Newsletter ou Brevo.
