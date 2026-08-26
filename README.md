# HA-Deployer — Test Gratuit

Vitrine animée des 7 familles de modules HA-Deployer, en **thème sombre et
thème clair**. Aucune entité n'est référencée : la carte s'affiche à
l'identique sur n'importe quelle instance, y compris vierge.

## Installation

1. HACS → menu ⋮ → **Dépôts personnalisés**
2. URL : `https://github.com/AlexSmartHomeAssistant/ha-deployer-test-gratuit` — catégorie **Lovelace**
3. Installer, puis **recharger la page** (Ctrl+F5).

### Cartes personnalisées requises

Ce paquet ne fournit que la mise en page. Installez d'abord ces quatre
cartes, également via HACS :

- `card-mod (mod-card)` — thomasloven/lovelace-card-mod
- `swipe-card` — bramkragten/swipe-card
- `stack-in-card` — custom-cards/stack-in-card
- `button-card` — custom-cards/button-card

## Utilisation

**Paramètres → Tableaux de bord → Ajouter un tableau de bord → Depuis zéro**,
puis, dans l'éditeur de configuration brute (menu ⋮ → *Modifier en YAML*) :

```yaml
strategy:
  type: custom:ha-deployer-test-gratuit
```

Le tableau de bord se remplit tout seul : une vue *Test Gratuit* (sombre) et
une vue *Test Gratuit clair*.

## Ce que ce paquet contient

- `dist/ha-deployer-test-gratuit.js` — la stratégie, vues comprises
- `dist/clair-texture.png`, `dist/sombre-texture.png` — les textures de fond,
  servies par HACS sous `/hacsfiles/ha-deployer-test-gratuit/`

## Autres façons de déployer

- **Site** : <https://alexsmarthomeassistant.github.io/ha-deployer-site/> —
  onglet *Test gratuit*, déploiement en un clic depuis le navigateur.
- **À distance** : le runner HA-Deployer, qui déploie aussi les modules
  complets (Météo, Temps, Éclairage…).

---

Fichiers générés par `build_hacs_test_gratuit.py` — toute correction doit
passer par ce script, jamais par une retouche du JS livré.
