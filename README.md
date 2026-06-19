# Portfolio — Yasin Karakus

Site statique (HTML / CSS / JS), prêt pour GitHub Pages. Aucune dépendance à installer.

## Structure
```
index.html          → page d'accueil
sae1.html … sae9.html → fiches détaillées des SAE
css/style.css       → design partagé par toutes les pages
js/main.js          → navigation, onglets, animations, formulaire
img/                → avatar.jpg, bac.jpg, etc.
img/proofs/         → captures d'écran des SAE
pdf/CV.pdf          → ton CV (téléchargeable)
```

## 1. Ajouter tes preuves (captures)
Chaque fiche SAE a une section **« Preuves & livrables »** avec des emplacements vides.
Dépose simplement tes images aux chemins indiqués, elles s'afficheront automatiquement :

```
img/proofs/sae1-1.png   img/proofs/sae1-2.png   img/proofs/sae1-3.png
img/proofs/sae2-1.png   …                        …
img/proofs/sae9-1.png   img/proofs/sae9-2.png   img/proofs/sae9-3.png
```
Formats conseillés : `.png` ou `.jpg`, ratio ~4:3. Le nom du fichier doit correspondre
exactement au chemin affiché dans l'emplacement vide. Tu peux en ajouter d'autres :
duplique un bloc `<figure class="proof-slot">…</figure>` dans le fichier `saeN.html`.

## 2. Ajouter une nouvelle SAE
1. **Carte sur l'accueil** : dans `index.html`, section `#projects`, copie une carte
   `<a href="saeN.html" class="sae-card reveal"> … </a>` dans le bon semestre.
   (Une carte modèle « SAE 4.Cyber.01 — En cours » est déjà en place comme exemple.)
2. **Page de détail** : copie un fichier `saeX.html` existant, renomme-le `saeN.html`
   et remplis le contenu. La structure (en-tête, sections, preuves) est réutilisable telle quelle.

## 3. Personnaliser
- **Email du formulaire** : ouvre `js/main.js` et renseigne `CONTACT_EMAIL`.
- **Avatar / bac** : place `img/avatar.jpg` et `img/bac.jpg` (sinon un visuel de repli s'affiche).
- **CV** : place `pdf/CV.pdf`.
- **Couleurs / polices** : tout est centralisé en haut de `css/style.css` (`:root`).

## Mettre en ligne (GitHub Pages)
Pousse le dossier sur ton dépôt, puis Settings → Pages → branche `main`, dossier `/root`.
