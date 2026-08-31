/**
 * HA-Deployer -- Test Gratuit : strategie de tableau de bord.
 *
 * FICHIER GENERE par build_hacs_test_gratuit.py -- ne pas editer a la main.
 *
 * Les deux vues (theme sombre et theme clair) sont exactement celles que
 * deploient le runner et le site : elles sont produites par le meme code
 * Python, puis figees ici.
 *
 * Usage, une fois le depot installe via HACS :
 *
 *     Parametres > Tableaux de bord > Ajouter un tableau de bord >
 *     Depuis zero, puis en mode YAML brut :
 *
 *     strategy:
 *       type: custom:ha-deployer-test-gratuit
 */

const VUES = [
  {
    "title": "Test Gratuit",
    "path": "test-gratuit",
    "icon": "mdi:gift-outline",
    "cards": [
      {
        "type": "custom:mod-card",
        "card_mod": {
          "style": "/* Rendu identique sur telephone, tablette et PC */\nha-card {\n  width: 100% !important;\n  max-width: 400px !important;\n  margin: 0 auto !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  /* Point de declaration UNIQUE du fond des 7 volets, qui en heritent\n     par --tg-fond. Voir le commentaire du volet. */\n  --tg-fond: linear-gradient(rgba(0,0,0,0.33), rgba(0,0,0,0.33)), url(\"/hacsfiles/ha-deployer-test-gratuit/sombre-texture.png\");\n}\n"
        },
        "card": {
          "type": "vertical-stack",
          "cards": [
            {
              "type": "custom:swipe-card",
              "parameters": {
                "pagination": {
                  "type": "bullets"
                },
                "spaceBetween": 16
              },
              "card_mod": {
                "style": "/* Le bandeau de pagination est un calque pleine largeur en\n   z-index 10 : sans ceci il absorbe les clics des elements\n   situes en bas de carte. */\n.swiper-pagination {\n  pointer-events: none !important;\n}\n.swiper-pagination-bullet:not(.swiper-pagination-bullet-active) {\n  background: #CCCCCC !important;\n  opacity: 0.7 !important;\n}\n.swiper-pagination-bullet-active {\n  opacity: 1 !important;\n}\n.swiper-pagination-bullet:nth-child(1).swiper-pagination-bullet-active {\n  animation: puce-services 14s linear infinite;\n}\n.swiper-pagination-bullet:nth-child(2).swiper-pagination-bullet-active {\n  background: #FFFFFF !important;\n}\n.swiper-pagination-bullet:nth-child(3).swiper-pagination-bullet-active {\n  background: #F8C471 !important;\n}\n.swiper-pagination-bullet:nth-child(4).swiper-pagination-bullet-active {\n  background: #EC7063 !important;\n}\n.swiper-pagination-bullet:nth-child(5).swiper-pagination-bullet-active {\n  background: #5DADE2 !important;\n}\n.swiper-pagination-bullet:nth-child(6).swiper-pagination-bullet-active {\n  background: #52BE80 !important;\n}\n.swiper-pagination-bullet:nth-child(7).swiper-pagination-bullet-active {\n  background: #BF71B2 !important;\n}\n@keyframes puce-services {\n  0% { background-color: #FFFFFF; }\n  16.667% { background-color: #52BE80; }\n  33.333% { background-color: #F8C471; }\n  50% { background-color: #EC7063; }\n  66.667% { background-color: #5DADE2; }\n  83.333% { background-color: #BF71B2; }\n  100% { background-color: #FFFFFF; }\n}\n"
              },
              "cards": [
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #FFFFFF, #5DADE2, #F8C471, #EC7063, #52BE80, #BF71B2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: conic-gradient(from 0deg, #FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2, #FFFFFF);\n  -webkit-mask: radial-gradient(circle, transparent 63%, #000 66%);\n  mask: radial-gradient(circle, transparent 63%, #000 66%);\n  opacity: 0.75;\n  animation: rotation7 14s linear infinite;\n}\n@keyframes rotation7 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(-360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:cog-sync",
                        "color": "#808080",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico7 6s linear infinite, couleurs-services 14s linear infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico7 {\n                from { transform: rotate(0deg)   scale(0.86); }\n                to   { transform: rotate(360deg) scale(0.86); }\n              }\n@keyframes couleurs-services {\n  0% { color: #FFFFFF; }\n  16.667% { color: #52BE80; }\n  33.333% { color: #F8C471; }\n  50% { color: #EC7063; }\n  66.667% { color: #5DADE2; }\n  83.333% { color: #BF71B2; }\n  100% { color: #FFFFFF; }\n}\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### SERVICES\n\nMétéo, horloge, calendrier, présence, boîte aux lettres, transports en commun et gestion des déchets.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  background: linear-gradient(100deg, #FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  background: linear-gradient(100deg, #FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #808080, transparent);\n  animation: bar1 3s ease-in-out infinite;\n}\n@keyframes bar1 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #FFFFFF, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 0px;\n  height: 180px;\n  margin-left: 0px;\n  border-left: 2px solid rgba(255,255,255,0.6);\n  border-right: 2px solid rgba(255,255,255,0.6);\n  background: rgba(255,255,255,0.05);\n  animation: open-effect 3.5s cubic-bezier(0.25, 1, 0.5, 1) infinite;\n}\n@keyframes open-effect {\n  0%   { width: 0px;   margin-left: 0px;     opacity: 0; }\n  10%  { width: 0px;   margin-left: 0px;     opacity: 1; }\n  70%  { width: 195px; margin-left: -98px;  opacity: 0; }\n  100% { width: 195px; margin-left: -98px;  opacity: 0; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:garage-open-variant",
                        "color": "#FFFFFF",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico1 3.2s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico1 {\n                0%   { transform: scale(0.45); opacity: 0; }\n                15%  { transform: scale(0.60); opacity: 0.85; }\n                75%  { transform: scale(1.06); opacity: 1; }\n                100% { transform: scale(1.18); opacity: 0; }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### OUVERTURE\n\nPortes de garage, volets roulants et fenêtres — état, position et commande temporisée.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #FFFFFF;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #FFFFFF;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #FFFFFF, transparent);\n  animation: bar2 3s ease-in-out infinite;\n}\n@keyframes bar2 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #F8C471, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 216px;\n  height: 180px;\n  margin-left: -108px;\n  background: linear-gradient(to bottom, rgba(248,196,113,0.4) 0%, rgba(248,196,113,0) 80%);\n  clip-path: polygon(48% 0, 52% 0, 70% 100%, 30% 100%);\n  animation: beam-effect 3.2s ease-in-out infinite;\n}\n@keyframes beam-effect {\n  0%, 100% { opacity: 0.3; clip-path: polygon(48% 0, 52% 0, 60% 100%, 40% 100%); }\n  50%      { opacity: 0.9; clip-path: polygon(45% 0, 55% 0, 85% 100%, 15% 100%); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:lightbulb-on-outline",
                        "color": "#F8C471",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico2 4.2s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico2 {\n                0%,  14%  { opacity: 0.22; transform: scale(0.92); filter: drop-shadow(0 0 0 rgba(248,196,113,0)); }\n                22%, 58%  { opacity: 1;    transform: scale(1.06); filter: drop-shadow(0 0 24px rgba(248,196,113,1)); }\n                70%, 100% { opacity: 0.22; transform: scale(0.92); filter: drop-shadow(0 0 0 rgba(248,196,113,0)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### ECLAIRAGE\n\nIntensité, température de blanc, couleurs et effets dynamiques, minuterie d'extinction.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #F8C471;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #F8C471;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #F8C471, transparent);\n  animation: bar3 3s ease-in-out infinite;\n}\n@keyframes bar3 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #EC7063, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(236,112,99,0.30) 0%, rgba(236,112,99,0) 68%);\n  animation: halo3 2.6s ease-in-out infinite;\n}\n@keyframes halo3 {\n  0%, 100% { transform: scale(0.85); opacity: 0.4; }\n  50%      { transform: scale(1.12); opacity: 0.95; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:fire",
                        "color": "#EC7063",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico3 1.5s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico3 {\n                0%, 100% { transform: scale(1)    rotate(-2.5deg); filter: drop-shadow(0 0 6px  rgba(236,112,99,0.6)); }\n                25%      { transform: scale(1.08) rotate(2.5deg);  filter: drop-shadow(0 0 16px rgba(236,112,99,0.9)); }\n                50%      { transform: scale(0.95) rotate(-1.5deg); filter: drop-shadow(0 0 8px  rgba(236,112,99,0.7)); }\n                75%      { transform: scale(1.05) rotate(1.5deg);  filter: drop-shadow(0 0 14px rgba(236,112,99,0.9)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### CHAUFFAGE\n\nThermostats, consignes et dérogations temporaires, suivi de la consommation.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #EC7063;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #EC7063;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #EC7063, transparent);\n  animation: bar4 3s ease-in-out infinite;\n}\n@keyframes bar4 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #5DADE2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  border: 2px solid rgba(93,173,226,0.55);\n  animation: halo4 2.8s ease-out infinite;\n}\n@keyframes halo4 {\n  0%   { transform: scale(0.35); opacity: 0.9; }\n  100% { transform: scale(1.35); opacity: 0; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:water",
                        "color": "#5DADE2",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico4 3s cubic-bezier(.5,0,.5,1) infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico4 {\n                0%, 100% { transform: translateY(-11px) scaleY(1.05); }\n                50%      { transform: translateY(11px)  scaleY(0.95); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### EAU\n\nDétection de fuite, vanne d'arrêt automatique, compteur et arrosage du jardin.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #5DADE2;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #5DADE2;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #5DADE2, transparent);\n  animation: bar5 3s ease-in-out infinite;\n}\n@keyframes bar5 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #52BE80, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  border: 2px dashed rgba(82,190,128,0.45);\n  animation: halo5 9s linear infinite;\n}\n@keyframes halo5 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:washing-machine",
                        "color": "#52BE80",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico5 3.4s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico5 {\n                0%, 100% { transform: rotate(-9deg); }\n                50%      { transform: rotate(9deg); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### APPAREIL\n\nÉlectroménager, multimédia, robots et consommation électrique en temps réel.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #52BE80;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #52BE80;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #52BE80, transparent);\n  animation: bar6 3s ease-in-out infinite;\n}\n@keyframes bar6 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #BF71B2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #B9BEC6;\n  --secondary-text-color: #B9BEC6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: conic-gradient(from 0deg, rgba(191,113,178,0.45), rgba(191,113,178,0) 55%);\n  animation: halo6 3.6s linear infinite;\n}\n@keyframes halo6 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:shield-home",
                        "color": "#BF71B2",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico6 2.4s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico6 {\n                0%, 100% { transform: scale(0.97); filter: drop-shadow(0 0 4px  rgba(191,113,178,0.5)); }\n                50%      { transform: scale(1.08); filter: drop-shadow(0 0 20px rgba(191,113,178,1)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### SÉCURITÉ\n\nAlarme, caméras, détection de vibration sur les ouvrants et sirène extérieure.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #BF71B2;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #BF71B2;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #BF71B2, transparent);\n  animation: bar7 3s ease-in-out infinite;\n}\n@keyframes bar7 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                }
              ]
            }
          ]
        }
      }
    ]
  },
  {
    "title": "Test Gratuit clair",
    "path": "test-gratuit-clair",
    "icon": "mdi:gift",
    "cards": [
      {
        "type": "custom:mod-card",
        "card_mod": {
          "style": "/* Rendu identique sur telephone, tablette et PC */\nha-card {\n  width: 100% !important;\n  max-width: 400px !important;\n  margin: 0 auto !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  /* Point de declaration UNIQUE du fond des 7 volets, qui en heritent\n     par --tg-fond. Voir le commentaire du volet. */\n  --tg-fond: linear-gradient(rgba(255,255,255,0.66), rgba(255,255,255,0.66)), url(\"/hacsfiles/ha-deployer-test-gratuit/clair-texture.png\");\n}\n"
        },
        "card": {
          "type": "vertical-stack",
          "cards": [
            {
              "type": "custom:swipe-card",
              "parameters": {
                "pagination": {
                  "type": "bullets"
                },
                "spaceBetween": 16
              },
              "card_mod": {
                "style": "/* Le bandeau de pagination est un calque pleine largeur en\n   z-index 10 : sans ceci il absorbe les clics des elements\n   situes en bas de carte. */\n.swiper-pagination {\n  pointer-events: none !important;\n}\n.swiper-pagination-bullet:not(.swiper-pagination-bullet-active) {\n  background: #AAAAAA !important;\n  opacity: 0.7 !important;\n}\n.swiper-pagination-bullet-active {\n  opacity: 1 !important;\n}\n.swiper-pagination-bullet:nth-child(1).swiper-pagination-bullet-active {\n  animation: puce-services 14s linear infinite;\n}\n.swiper-pagination-bullet:nth-child(2).swiper-pagination-bullet-active {\n  background: #5A5A5A !important;\n}\n.swiper-pagination-bullet:nth-child(3).swiper-pagination-bullet-active {\n  background: #F8C471 !important;\n}\n.swiper-pagination-bullet:nth-child(4).swiper-pagination-bullet-active {\n  background: #EC7063 !important;\n}\n.swiper-pagination-bullet:nth-child(5).swiper-pagination-bullet-active {\n  background: #5DADE2 !important;\n}\n.swiper-pagination-bullet:nth-child(6).swiper-pagination-bullet-active {\n  background: #52BE80 !important;\n}\n.swiper-pagination-bullet:nth-child(7).swiper-pagination-bullet-active {\n  background: #BF71B2 !important;\n}\n@keyframes puce-services {\n  0% { background-color: #333333; }\n  16.667% { background-color: #52BE80; }\n  33.333% { background-color: #F8C471; }\n  50% { background-color: #EC7063; }\n  66.667% { background-color: #5DADE2; }\n  83.333% { background-color: #BF71B2; }\n  100% { background-color: #333333; }\n}\n"
              },
              "cards": [
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #333333, #5DADE2, #F8C471, #EC7063, #52BE80, #BF71B2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: conic-gradient(from 0deg, #333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2, #333333);\n  -webkit-mask: radial-gradient(circle, transparent 63%, #000 66%);\n  mask: radial-gradient(circle, transparent 63%, #000 66%);\n  opacity: 0.75;\n  animation: rotation7 14s linear infinite;\n}\n@keyframes rotation7 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(-360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:cog-sync",
                        "color": "#808080",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico7 6s linear infinite, couleurs-services 14s linear infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico7 {\n                from { transform: rotate(0deg)   scale(0.86); }\n                to   { transform: rotate(360deg) scale(0.86); }\n              }\n@keyframes couleurs-services {\n  0% { color: #333333; }\n  16.667% { color: #52BE80; }\n  33.333% { color: #F8C471; }\n  50% { color: #EC7063; }\n  66.667% { color: #5DADE2; }\n  83.333% { color: #BF71B2; }\n  100% { color: #333333; }\n}\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### SERVICES\n\nMétéo, horloge, calendrier, présence, boîte aux lettres, transports en commun et gestion des déchets.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  background: linear-gradient(100deg, #333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  background: linear-gradient(100deg, #333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #808080, transparent);\n  animation: bar1 3s ease-in-out infinite;\n}\n@keyframes bar1 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #5A5A5A, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 0px;\n  height: 180px;\n  margin-left: 0px;\n  border-left: 2px solid rgba(90,90,90,0.6);\n  border-right: 2px solid rgba(90,90,90,0.6);\n  background: rgba(90,90,90,0.05);\n  animation: open-effect 3.5s cubic-bezier(0.25, 1, 0.5, 1) infinite;\n}\n@keyframes open-effect {\n  0%   { width: 0px;   margin-left: 0px;     opacity: 0; }\n  10%  { width: 0px;   margin-left: 0px;     opacity: 1; }\n  70%  { width: 195px; margin-left: -98px;  opacity: 0; }\n  100% { width: 195px; margin-left: -98px;  opacity: 0; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:garage-open-variant",
                        "color": "#5A5A5A",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico1 3.2s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico1 {\n                0%   { transform: scale(0.45); opacity: 0; }\n                15%  { transform: scale(0.60); opacity: 0.85; }\n                75%  { transform: scale(1.06); opacity: 1; }\n                100% { transform: scale(1.18); opacity: 0; }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### OUVERTURE\n\nPortes de garage, volets roulants et fenêtres — état, position et commande temporisée.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #5A5A5A;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #5A5A5A;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #5A5A5A, transparent);\n  animation: bar2 3s ease-in-out infinite;\n}\n@keyframes bar2 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #F8C471, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 216px;\n  height: 180px;\n  margin-left: -108px;\n  background: linear-gradient(to bottom, rgba(248,196,113,0.4) 0%, rgba(248,196,113,0) 80%);\n  clip-path: polygon(48% 0, 52% 0, 70% 100%, 30% 100%);\n  animation: beam-effect 3.2s ease-in-out infinite;\n}\n@keyframes beam-effect {\n  0%, 100% { opacity: 0.3; clip-path: polygon(48% 0, 52% 0, 60% 100%, 40% 100%); }\n  50%      { opacity: 0.9; clip-path: polygon(45% 0, 55% 0, 85% 100%, 15% 100%); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:lightbulb-on-outline",
                        "color": "#F8C471",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico2 4.2s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico2 {\n                0%,  14%  { opacity: 0.22; transform: scale(0.92); filter: drop-shadow(0 0 0 rgba(248,196,113,0)); }\n                22%, 58%  { opacity: 1;    transform: scale(1.06); filter: drop-shadow(0 0 24px rgba(248,196,113,1)); }\n                70%, 100% { opacity: 0.22; transform: scale(0.92); filter: drop-shadow(0 0 0 rgba(248,196,113,0)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### ECLAIRAGE\n\nIntensité, température de blanc, couleurs et effets dynamiques, minuterie d'extinction.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #F8C471;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #F8C471;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #F8C471, transparent);\n  animation: bar3 3s ease-in-out infinite;\n}\n@keyframes bar3 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #EC7063, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(236,112,99,0.30) 0%, rgba(236,112,99,0) 68%);\n  animation: halo3 2.6s ease-in-out infinite;\n}\n@keyframes halo3 {\n  0%, 100% { transform: scale(0.85); opacity: 0.4; }\n  50%      { transform: scale(1.12); opacity: 0.95; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:fire",
                        "color": "#EC7063",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico3 1.5s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico3 {\n                0%, 100% { transform: scale(1)    rotate(-2.5deg); filter: drop-shadow(0 0 6px  rgba(236,112,99,0.6)); }\n                25%      { transform: scale(1.08) rotate(2.5deg);  filter: drop-shadow(0 0 16px rgba(236,112,99,0.9)); }\n                50%      { transform: scale(0.95) rotate(-1.5deg); filter: drop-shadow(0 0 8px  rgba(236,112,99,0.7)); }\n                75%      { transform: scale(1.05) rotate(1.5deg);  filter: drop-shadow(0 0 14px rgba(236,112,99,0.9)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### CHAUFFAGE\n\nThermostats, consignes et dérogations temporaires, suivi de la consommation.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #EC7063;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #EC7063;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #EC7063, transparent);\n  animation: bar4 3s ease-in-out infinite;\n}\n@keyframes bar4 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #5DADE2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  border: 2px solid rgba(93,173,226,0.55);\n  animation: halo4 2.8s ease-out infinite;\n}\n@keyframes halo4 {\n  0%   { transform: scale(0.35); opacity: 0.9; }\n  100% { transform: scale(1.35); opacity: 0; }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:water",
                        "color": "#5DADE2",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico4 3s cubic-bezier(.5,0,.5,1) infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico4 {\n                0%, 100% { transform: translateY(-11px) scaleY(1.05); }\n                50%      { transform: translateY(11px)  scaleY(0.95); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### EAU\n\nDétection de fuite, vanne d'arrêt automatique, compteur et arrosage du jardin.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #5DADE2;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #5DADE2;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #5DADE2, transparent);\n  animation: bar5 3s ease-in-out infinite;\n}\n@keyframes bar5 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #52BE80, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  border: 2px dashed rgba(82,190,128,0.45);\n  animation: halo5 9s linear infinite;\n}\n@keyframes halo5 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:washing-machine",
                        "color": "#52BE80",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico5 3.4s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico5 {\n                0%, 100% { transform: rotate(-9deg); }\n                50%      { transform: rotate(9deg); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### APPAREIL\n\nÉlectroménager, multimédia, robots et consommation électrique en temps réel.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #52BE80;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #52BE80;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #52BE80, transparent);\n  animation: bar6 3s ease-in-out infinite;\n}\n@keyframes bar6 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                },
                {
                  "type": "custom:mod-card",
                  "card_mod": {
                    "style": "/* Bordure serpentin, a l'image du module Meteo : un degrade\n   conique deux fois plus grand que la carte, mis en rotation,\n   dont ::after ne laisse voir qu'un filet de 2 px. La couleur\n   est celle du module -- multicolore pour Services. */\nha-card {\n  position: relative !important;\n  padding: 0 !important;\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  /* Contexte d'empilement : sans lui, les pseudo-elements en\n     z-index negatif passent derriere la vue entiere. */\n  z-index: 1 !important;\n}\nha-card::before {\n  content: '' !important;\n  position: absolute !important;\n  top: -50% !important;\n  left: -50% !important;\n  width: 200% !important;\n  height: 200% !important;\n  background: conic-gradient(transparent, #BF71B2, transparent 70%) !important;\n  animation: rotate-border 6s linear infinite !important;\n  z-index: -2 !important;\n}\nha-card::after {\n  content: '' !important;\n  position: absolute !important;\n  inset: 2px !important;\n  /* var() et non la valeur : le fond n'est declare qu'UNE\n     fois, sur la carte racine. Quand le navigateur doit\n     l'embarquer en data-URI (instance sans /hacsfiles/ha-deployer-test-gratuit),\n     la repeter sur les 7 volets pesait 7 fois le poids de\n     l'image dans la configuration Lovelace. */\n  background: var(--tg-fond) !important;\n  background-size: cover !important;\n  background-repeat: no-repeat !important;\n  border-radius: 14px !important;\n  z-index: -1 !important;\n}\n@keyframes rotate-border {\n  0%   { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}\n"
                  },
                  "card": {
                    "type": "custom:stack-in-card",
                    "card_mod": {
                      "style": "ha-card {\n  padding: 0 0 36px 0 !important;\n  border: none !important;\n  height: 400px !important;\n  /* Le fond est porte par la carte englobante (::after) :\n     le repeindre ici masquerait le filet de la bordure. */\n  background: transparent !important;\n  /* Repli : tout texte qui echapperait aux regles ci-dessous\n     suit le theme du volet, et non celui de l'interface du\n     client. */\n  --primary-text-color: #333333;\n  --secondary-text-color: #333333;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\nha-card::before {\n  content: \"\";\n  position: absolute;\n  pointer-events: none;\n  top: 130px;\n  margin-top: -90px;\n  left: 50%;\n  width: 180px;\n  height: 180px;\n  margin-left: -90px;\n  border-radius: 50%;\n  background: conic-gradient(from 0deg, rgba(191,113,178,0.45), rgba(191,113,178,0) 55%);\n  animation: halo6 3.6s linear infinite;\n}\n@keyframes halo6 {\n  from { transform: rotate(0deg); }\n  to   { transform: rotate(360deg); }\n}\n"
                    },
                    "cards": [
                      {
                        "type": "custom:button-card",
                        "icon": "mdi:shield-home",
                        "color": "#BF71B2",
                        "size": "126px",
                        "show_name": false,
                        "show_state": false,
                        "show_label": false,
                        "tap_action": {
                          "action": "none"
                        },
                        "hold_action": {
                          "action": "none"
                        },
                        "double_tap_action": {
                          "action": "none"
                        },
                        "styles": {
                          "card": [
                            {
                              "background": "transparent !important"
                            },
                            {
                              "box-shadow": "none !important"
                            },
                            {
                              "border": "none !important"
                            },
                            {
                              "padding": "0 !important"
                            },
                            {
                              "height": "225px !important"
                            }
                          ],
                          "icon": [
                            {
                              "position": "relative !important"
                            },
                            {
                              "top": "18px !important"
                            },
                            {
                              "animation": "ico6 2.4s ease-in-out infinite !important"
                            }
                          ]
                        },
                        "extra_styles": "@keyframes ico6 {\n                0%, 100% { transform: scale(0.97); filter: drop-shadow(0 0 4px  rgba(191,113,178,0.5)); }\n                50%      { transform: scale(1.08); filter: drop-shadow(0 0 20px rgba(191,113,178,1)); }\n              }\n"
                      },
                      {
                        "type": "markdown",
                        "content": "### SÉCURITÉ\n\nAlarme, caméras, détection de vibration sur les ouvrants et sirène extérieure.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  color: #BF71B2;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  color: #BF71B2;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #BF71B2, transparent);\n  animation: bar7 3s ease-in-out infinite;\n}\n@keyframes bar7 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
                          }
                        }
                      }
                    ]
                  }
                }
              ]
            }
          ]
        }
      }
    ],
    "background": "#FFFFFF"
  }
];

class HaDeployerTestGratuitStrategy extends HTMLElement {
  /* Signature actuelle (Home Assistant 2024.2+). */
  static async generate(config, hass) {
    return { title: "Test Gratuit", views: VUES };
  }

  /* Signature historique, encore appelee par les versions anterieures. La
     conserver coute une ligne et evite un tableau de bord vide, sans message,
     chez un client qui n'a pas mis Home Assistant a jour. */
  static async generateDashboard(info) {
    return HaDeployerTestGratuitStrategy.generate(
      (info && info.config) || {}, info && info.hass);
  }
}

customElements.define(
  "ll-strategy-dashboard-ha-deployer-test-gratuit", HaDeployerTestGratuitStrategy);

/* Fait apparaitre la strategie dans le selecteur de l'interface, plutot que
   d'obliger le client a connaitre son nom exact. */
window.customStrategies = window.customStrategies || [];
window.customStrategies.push({
  type: "ha-deployer-test-gratuit",
  strategyType: "dashboard",
  name: "HA-Deployer — Test Gratuit",
  description: "Vitrine animee des 7 familles de modules, en theme sombre et clair."
});

console.info("%c HA-DEPLOYER TEST GRATUIT %c strategie chargee ",
  "color:#F8C471;font-weight:700", "color:#888");
