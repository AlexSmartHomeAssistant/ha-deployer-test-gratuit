/**
 * HA-Deploy -- Test Gratuit : strategie de tableau de bord.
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
                "style": "/* Le bandeau de pagination est un calque pleine largeur en\n   z-index 10 : sans ceci il absorbe les clics des elements\n   situes en bas de carte. */\n.swiper-pagination {\n  pointer-events: none !important;\n}\n.swiper-pagination-bullet {\n  background: #CCCCCC !important;\n  opacity: 0.7 !important;\n}\n.swiper-pagination-bullet-active {\n  opacity: 1 !important;\n}\n.swiper-pagination-bullet:nth-child(1).swiper-pagination-bullet-active {\n  background: conic-gradient(#FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2, #FFFFFF) !important;\n}\n.swiper-pagination-bullet:nth-child(2).swiper-pagination-bullet-active {\n  background: #FFFFFF !important;\n}\n.swiper-pagination-bullet:nth-child(3).swiper-pagination-bullet-active {\n  background: #F8C471 !important;\n}\n.swiper-pagination-bullet:nth-child(4).swiper-pagination-bullet-active {\n  background: #EC7063 !important;\n}\n.swiper-pagination-bullet:nth-child(5).swiper-pagination-bullet-active {\n  background: #5DADE2 !important;\n}\n.swiper-pagination-bullet:nth-child(6).swiper-pagination-bullet-active {\n  background: #52BE80 !important;\n}\n.swiper-pagination-bullet:nth-child(7).swiper-pagination-bullet-active {\n  background: #BF71B2 !important;\n}\n"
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
                        "content": "### SERVICE\n\nMétéo, horloge, calendrier, présence, boîte aux lettres, transports en commun et gestion des déchets.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  background: linear-gradient(100deg, #FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  background: linear-gradient(100deg, #FFFFFF, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #FFFFFF, #5DADE2, #F8C471, #EC7063, #52BE80, #BF71B2, transparent);\n  animation: bar1 3s ease-in-out infinite;\n}\n@keyframes bar1 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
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
                "style": "/* Le bandeau de pagination est un calque pleine largeur en\n   z-index 10 : sans ceci il absorbe les clics des elements\n   situes en bas de carte. */\n.swiper-pagination {\n  pointer-events: none !important;\n}\n.swiper-pagination-bullet {\n  background: #AAAAAA !important;\n  opacity: 0.7 !important;\n}\n.swiper-pagination-bullet-active {\n  opacity: 1 !important;\n}\n.swiper-pagination-bullet:nth-child(1).swiper-pagination-bullet-active {\n  background: conic-gradient(#333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2, #333333) !important;\n}\n.swiper-pagination-bullet:nth-child(2).swiper-pagination-bullet-active {\n  background: #5A5A5A !important;\n}\n.swiper-pagination-bullet:nth-child(3).swiper-pagination-bullet-active {\n  background: #F8C471 !important;\n}\n.swiper-pagination-bullet:nth-child(4).swiper-pagination-bullet-active {\n  background: #EC7063 !important;\n}\n.swiper-pagination-bullet:nth-child(5).swiper-pagination-bullet-active {\n  background: #5DADE2 !important;\n}\n.swiper-pagination-bullet:nth-child(6).swiper-pagination-bullet-active {\n  background: #52BE80 !important;\n}\n.swiper-pagination-bullet:nth-child(7).swiper-pagination-bullet-active {\n  background: #BF71B2 !important;\n}\n"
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
                        "content": "### SERVICE\n\nMétéo, horloge, calendrier, présence, boîte aux lettres, transports en commun et gestion des déchets.",
                        "card_mod": {
                          "style": {
                            "ha-markdown$": "/* Un titre de niveau 3 et un paragraphe, plutot que du\n   HTML porteur de classes : Home Assistant assainit le\n   markdown et retire les attributs `class`, si bien que\n   `.t` / `.s` ne designaient rien. Le texte prenait donc\n   la couleur du theme Home Assistant du client --\n   illisible sur la carte claire.\n   Depuis le 31/08/2026 les deux portent la couleur de\n   la famille du volet -- via son jeton de couleur, donc\n   suivant le theme : le blanc d'Ouverture devient gris\n   fonce en clair. Les deux jetons de gris communs ne\n   servent plus que de repli sur le stack-in-card, pour\n   tout texte qui echapperait a ces deux regles.\n   (Aucun nom de jeton n'est ecrit ici : ecrit en toutes\n   lettres, il serait substitue comme les autres, ou\n   survivrait tel quel dans la vue livree au client.) */\nh3 {\n  text-align: center;\n  background: linear-gradient(100deg, #333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 30px;\n  font-weight: 900;\n  letter-spacing: 3px;\n  margin: 0 0 6px 0;\n}\np {\n  text-align: center;\n  background: linear-gradient(100deg, #333333, #52BE80, #F8C471, #EC7063, #5DADE2, #BF71B2);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n  font-size: 11px;\n  line-height: 1.4;\n  margin: 0;\n}\n",
                            ".": "ha-card {\n  background: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 22px !important;\n}\nha-card::after {\n  content: \"\";\n  display: block;\n  height: 2px;\n  margin: 10px auto 0 auto;\n  border-radius: 2px;\n  background: linear-gradient(90deg, transparent, #333333, #5DADE2, #F8C471, #EC7063, #52BE80, #BF71B2, transparent);\n  animation: bar1 3s ease-in-out infinite;\n}\n@keyframes bar1 {\n  0%, 100% { width: 60px;  opacity: 0.4; }\n  50%      { width: 190px; opacity: 1; }\n}\n"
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

const TRADUCTIONS = {"_meta": {"repli": "en", "rtl": ["ar", "fa", "he"], "sans_interlettrage": ["ar", "fa", "hi", "bn", "th"]}, "fr": {"volets": {"services": {"titre": "SERVICE", "texte": "Météo, horloge, calendrier, présence, boîte aux lettres, transports en commun et gestion des déchets."}, "ouverture": {"titre": "OUVERTURE", "texte": "Portes de garage, volets roulants et fenêtres — état, position et commande temporisée."}, "eclairage": {"titre": "ECLAIRAGE", "texte": "Intensité, température de blanc, couleurs et effets dynamiques, minuterie d'extinction."}, "chauffage": {"titre": "CHAUFFAGE", "texte": "Thermostats, consignes et dérogations temporaires, suivi de la consommation."}, "eau": {"titre": "EAU", "texte": "Détection de fuite, vanne d'arrêt automatique, compteur et arrosage du jardin."}, "appareil": {"titre": "APPAREIL", "texte": "Électroménager, multimédia, robots et consommation électrique en temps réel."}, "securite": {"titre": "SÉCURITÉ", "texte": "Alarme, caméras, détection de vibration sur les ouvrants et sirène extérieure."}}, "vues": {"sombre": "Test Gratuit", "clair": "Test Gratuit clair"}}, "en": {"volets": {"services": {"titre": "SERVICE", "texte": "Weather, clock, calendar, presence, mailbox, public transport and waste collection."}, "ouverture": {"titre": "OPENING", "texte": "Garage doors, roller shutters and windows — status, position and timed control."}, "eclairage": {"titre": "LIGHTING", "texte": "Brightness, white temperature, colours and dynamic effects, auto-off timer."}, "chauffage": {"titre": "HEATING", "texte": "Thermostats, setpoints and temporary overrides, consumption tracking."}, "eau": {"titre": "WATER", "texte": "Leak detection, automatic shut-off valve, water meter and garden irrigation."}, "appareil": {"titre": "APPLIANCE", "texte": "Home appliances, multimedia, robots and real-time power consumption."}, "securite": {"titre": "SECURITY", "texte": "Alarm, cameras, vibration detection on doors and windows, and outdoor siren."}}, "vues": {"sombre": "Free Trial", "clair": "Free Trial (light)"}}, "de": {"volets": {"services": {"titre": "SERVICE", "texte": "Wetter, Uhr, Kalender, Anwesenheit, Briefkasten, öffentlicher Nahverkehr und Abfallentsorgung."}, "ouverture": {"titre": "ÖFFNUNG", "texte": "Garagentore, Rollläden und Fenster — Status, Position und zeitgesteuerte Bedienung."}, "eclairage": {"titre": "BELEUCHTUNG", "texte": "Helligkeit, Weißton, Farben und dynamische Effekte, Ausschalttimer."}, "chauffage": {"titre": "HEIZUNG", "texte": "Thermostate, Sollwerte und zeitweise Abweichungen, Verbrauchsüberwachung."}, "eau": {"titre": "WASSER", "texte": "Leckerkennung, automatisches Absperrventil, Wasserzähler und Gartenbewässerung."}, "appareil": {"titre": "GERÄTE", "texte": "Haushaltsgeräte, Multimedia, Roboter und Stromverbrauch in Echtzeit."}, "securite": {"titre": "SICHERHEIT", "texte": "Alarmanlage, Kameras, Erschütterungserkennung an Türen und Fenstern und Außensirene."}}, "vues": {"sombre": "Gratis-Test", "clair": "Gratis-Test (hell)"}}, "es": {"volets": {"services": {"titre": "SERVICIO", "texte": "Tiempo, reloj, calendario, presencia, buzón, transporte público y gestión de residuos."}, "ouverture": {"titre": "APERTURA", "texte": "Puertas de garaje, persianas y ventanas — estado, posición y control temporizado."}, "eclairage": {"titre": "ILUMINACIÓN", "texte": "Intensidad, temperatura de blanco, colores y efectos dinámicos, temporizador de apagado."}, "chauffage": {"titre": "CALEFACCIÓN", "texte": "Termostatos, consignas y modos temporales, seguimiento del consumo."}, "eau": {"titre": "AGUA", "texte": "Detección de fugas, válvula de corte automática, contador y riego del jardín."}, "appareil": {"titre": "APARATOS", "texte": "Electrodomésticos, multimedia, robots y consumo eléctrico en tiempo real."}, "securite": {"titre": "SEGURIDAD", "texte": "Alarma, cámaras, detección de vibraciones en puertas y ventanas y sirena exterior."}}, "vues": {"sombre": "Prueba gratuita", "clair": "Prueba gratuita (claro)"}}, "it": {"volets": {"services": {"titre": "SERVIZIO", "texte": "Meteo, orologio, calendario, presenza, cassetta postale, trasporti pubblici e raccolta rifiuti."}, "ouverture": {"titre": "APERTURA", "texte": "Porte del garage, tapparelle e finestre — stato, posizione e comando temporizzato."}, "eclairage": {"titre": "ILLUMINAZIONE", "texte": "Intensità, temperatura del bianco, colori ed effetti dinamici, timer di spegnimento."}, "chauffage": {"titre": "RISCALDAMENTO", "texte": "Termostati, setpoint e deroghe temporanee, monitoraggio dei consumi."}, "eau": {"titre": "ACQUA", "texte": "Rilevamento perdite, valvola di chiusura automatica, contatore e irrigazione del giardino."}, "appareil": {"titre": "APPARECCHI", "texte": "Elettrodomestici, multimedia, robot e consumo elettrico in tempo reale."}, "securite": {"titre": "SICUREZZA", "texte": "Allarme, telecamere, rilevamento vibrazioni su porte e finestre e sirena esterna."}}, "vues": {"sombre": "Prova gratuita", "clair": "Prova gratuita (chiaro)"}}, "pt": {"volets": {"services": {"titre": "SERVIÇO", "texte": "Meteorologia, relógio, calendário, presença, caixa de correio, transportes públicos e gestão de resíduos."}, "ouverture": {"titre": "ABERTURA", "texte": "Portões de garagem, estores e janelas — estado, posição e comando temporizado."}, "eclairage": {"titre": "ILUMINAÇÃO", "texte": "Intensidade, temperatura de branco, cores e efeitos dinâmicos, temporizador de desligamento."}, "chauffage": {"titre": "AQUECIMENTO", "texte": "Termóstatos, temperaturas de referência e exceções temporárias, acompanhamento do consumo."}, "eau": {"titre": "ÁGUA", "texte": "Deteção de fugas, válvula de corte automática, contador e rega do jardim."}, "appareil": {"titre": "APARELHOS", "texte": "Eletrodomésticos, multimédia, robôs e consumo elétrico em tempo real."}, "securite": {"titre": "SEGURANÇA", "texte": "Alarme, câmaras, deteção de vibração nas aberturas e sirene exterior."}}, "vues": {"sombre": "Teste gratuito", "clair": "Teste gratuito (claro)"}}, "nl": {"volets": {"services": {"titre": "SERVICE", "texte": "Weer, klok, agenda, aanwezigheid, brievenbus, openbaar vervoer en afvalinzameling."}, "ouverture": {"titre": "OPENINGEN", "texte": "Garagedeuren, rolluiken en ramen — status, positie en getimede bediening."}, "eclairage": {"titre": "VERLICHTING", "texte": "Helderheid, kleurtemperatuur, kleuren en dynamische effecten, uitschakeltimer."}, "chauffage": {"titre": "VERWARMING", "texte": "Thermostaten, instelwaarden en tijdelijke afwijkingen, verbruiksmonitoring."}, "eau": {"titre": "WATER", "texte": "Lekdetectie, automatische afsluitklep, watermeter en tuinbesproeiing."}, "appareil": {"titre": "APPARATEN", "texte": "Huishoudelijke apparaten, multimedia, robots en stroomverbruik in realtime."}, "securite": {"titre": "BEVEILIGING", "texte": "Alarm, camera's, trillingsdetectie op deuren en ramen en buitensirene."}}, "vues": {"sombre": "Gratis test", "clair": "Gratis test (licht)"}}, "pl": {"volets": {"services": {"titre": "USŁUGI", "texte": "Pogoda, zegar, kalendarz, obecność, skrzynka pocztowa, komunikacja miejska i wywóz odpadów."}, "ouverture": {"titre": "OTWIERANIE", "texte": "Bramy garażowe, rolety i okna — stan, położenie i sterowanie czasowe."}, "eclairage": {"titre": "OŚWIETLENIE", "texte": "Jasność, temperatura bieli, kolory i efekty dynamiczne, wyłącznik czasowy."}, "chauffage": {"titre": "OGRZEWANIE", "texte": "Termostaty, wartości zadane i tymczasowe odstępstwa, monitorowanie zużycia."}, "eau": {"titre": "WODA", "texte": "Wykrywanie wycieków, automatyczny zawór odcinający, licznik i nawadnianie ogrodu."}, "appareil": {"titre": "URZĄDZENIA", "texte": "AGD, multimedia, roboty i zużycie energii w czasie rzeczywistym."}, "securite": {"titre": "OCHRONA", "texte": "Alarm, kamery, wykrywanie drgań na drzwiach i oknach oraz syrena zewnętrzna."}}, "vues": {"sombre": "Darmowy test", "clair": "Darmowy test (jasny)"}}, "ru": {"volets": {"services": {"titre": "СЕРВИС", "texte": "Погода, часы, календарь, присутствие, почтовый ящик, общественный транспорт и вывоз мусора."}, "ouverture": {"titre": "ОТКРЫТИЕ", "texte": "Гаражные ворота, рольставни и окна — состояние, положение и управление по таймеру."}, "eclairage": {"titre": "ОСВЕЩЕНИЕ", "texte": "Яркость, цветовая температура, цвета и динамические эффекты, таймер выключения."}, "chauffage": {"titre": "ОТОПЛЕНИЕ", "texte": "Термостаты, уставки и временные изменения, учёт потребления."}, "eau": {"titre": "ВОДА", "texte": "Обнаружение протечек, автоматический запорный клапан, счётчик и полив сада."}, "appareil": {"titre": "ТЕХНИКА", "texte": "Бытовая техника, мультимедиа, роботы и энергопотребление в реальном времени."}, "securite": {"titre": "БЕЗОПАСНОСТЬ", "texte": "Сигнализация, камеры, датчики вибрации на дверях и окнах и уличная сирена."}}, "vues": {"sombre": "Бесплатный тест", "clair": "Бесплатный тест (светлый)"}}, "tr": {"volets": {"services": {"titre": "HİZMET", "texte": "Hava durumu, saat, takvim, varlık, posta kutusu, toplu taşıma ve atık yönetimi."}, "ouverture": {"titre": "AÇILIŞ", "texte": "Garaj kapıları, panjurlar ve pencereler — durum, konum ve zamanlı kontrol."}, "eclairage": {"titre": "AYDINLATMA", "texte": "Parlaklık, beyaz sıcaklığı, renkler ve dinamik efektler, kapanma zamanlayıcısı."}, "chauffage": {"titre": "ISITMA", "texte": "Termostatlar, ayar değerleri ve geçici istisnalar, tüketim takibi."}, "eau": {"titre": "SU", "texte": "Sızıntı algılama, otomatik kesme vanası, sayaç ve bahçe sulama."}, "appareil": {"titre": "CİHAZ", "texte": "Ev aletleri, multimedya, robotlar ve gerçek zamanlı elektrik tüketimi."}, "securite": {"titre": "GÜVENLİK", "texte": "Alarm, kameralar, kapı ve pencerelerde titreşim algılama ve dış siren."}}, "vues": {"sombre": "Ücretsiz deneme", "clair": "Ücretsiz deneme (açık)"}}, "vi": {"volets": {"services": {"titre": "DỊCH VỤ", "texte": "Thời tiết, đồng hồ, lịch, hiện diện, hộp thư, giao thông công cộng và quản lý rác thải."}, "ouverture": {"titre": "CỬA", "texte": "Cửa nhà xe, cửa cuốn và cửa sổ — trạng thái, vị trí và điều khiển hẹn giờ."}, "eclairage": {"titre": "CHIẾU SÁNG", "texte": "Độ sáng, nhiệt độ màu trắng, màu sắc và hiệu ứng động, hẹn giờ tắt."}, "chauffage": {"titre": "SƯỞI ẤM", "texte": "Bộ điều nhiệt, nhiệt độ cài đặt và điều chỉnh tạm thời, theo dõi mức tiêu thụ."}, "eau": {"titre": "NƯỚC", "texte": "Phát hiện rò rỉ, van ngắt tự động, đồng hồ nước và tưới vườn."}, "appareil": {"titre": "THIẾT BỊ", "texte": "Đồ gia dụng, đa phương tiện, robot và điện năng tiêu thụ theo thời gian thực."}, "securite": {"titre": "AN NINH", "texte": "Báo động, camera, phát hiện rung trên cửa và cửa sổ, còi báo động ngoài trời."}}, "vues": {"sombre": "Dùng thử miễn phí", "clair": "Dùng thử miễn phí (sáng)"}}, "ar": {"volets": {"services": {"titre": "الخدمات", "texte": "الطقس والساعة والتقويم والتواجد وصندوق البريد والنقل العام وإدارة النفايات."}, "ouverture": {"titre": "الفتحات", "texte": "أبواب المرآب والستائر الدوارة والنوافذ — الحالة والموضع والتحكم المؤقت."}, "eclairage": {"titre": "الإضاءة", "texte": "الشدة ودرجة حرارة اللون الأبيض والألوان والمؤثرات الديناميكية ومؤقت الإطفاء."}, "chauffage": {"titre": "التدفئة", "texte": "منظمات الحرارة ودرجات الضبط والاستثناءات المؤقتة ومتابعة الاستهلاك."}, "eau": {"titre": "المياه", "texte": "كشف التسرب وصمام الإغلاق التلقائي والعداد وري الحديقة."}, "appareil": {"titre": "الأجهزة", "texte": "الأجهزة المنزلية والوسائط المتعددة والروبوتات واستهلاك الكهرباء في الوقت الفعلي."}, "securite": {"titre": "الأمان", "texte": "الإنذار والكاميرات وكشف الاهتزاز على الأبواب والنوافذ وصفارة الإنذار الخارجية."}}, "vues": {"sombre": "تجربة مجانية", "clair": "تجربة مجانية (فاتح)"}}, "fa": {"volets": {"services": {"titre": "خدمات", "texte": "آب‌وهوا، ساعت، تقویم، حضور، صندوق پست، حمل‌ونقل عمومی و مدیریت پسماند."}, "ouverture": {"titre": "بازشوها", "texte": "درهای پارکینگ، کرکره‌ها و پنجره‌ها — وضعیت، موقعیت و کنترل زمان‌دار."}, "eclairage": {"titre": "روشنایی", "texte": "شدت نور، دمای رنگ سفید، رنگ‌ها و جلوه‌های پویا، تایمر خاموشی."}, "chauffage": {"titre": "گرمایش", "texte": "ترموستات‌ها، دمای تنظیمی و تغییرات موقت، پایش مصرف."}, "eau": {"titre": "آب", "texte": "تشخیص نشتی، شیر قطع خودکار، کنتور و آبیاری باغ."}, "appareil": {"titre": "لوازم", "texte": "لوازم خانگی، چندرسانه‌ای، ربات‌ها و مصرف برق به‌صورت لحظه‌ای."}, "securite": {"titre": "امنیت", "texte": "دزدگیر، دوربین‌ها، تشخیص لرزش روی درها و پنجره‌ها و آژیر بیرونی."}}, "vues": {"sombre": "آزمایش رایگان", "clair": "آزمایش رایگان (روشن)"}}, "he": {"volets": {"services": {"titre": "שירותים", "texte": "מזג אוויר, שעון, לוח שנה, נוכחות, תיבת דואר, תחבורה ציבורית וניהול פסולת."}, "ouverture": {"titre": "פתחים", "texte": "דלתות מוסך, תריסים וחלונות — מצב, מיקום ושליטה מתוזמנת."}, "eclairage": {"titre": "תאורה", "texte": "עוצמה, טמפרטורת לבן, צבעים ואפקטים דינמיים, טיימר כיבוי."}, "chauffage": {"titre": "חימום", "texte": "תרמוסטטים, ערכי יעד וחריגות זמניות, מעקב צריכה."}, "eau": {"titre": "מים", "texte": "זיהוי דליפות, ברז ניתוק אוטומטי, מונה והשקיית הגינה."}, "appareil": {"titre": "מכשירים", "texte": "מכשירי חשמל, מולטימדיה, רובוטים וצריכת חשמל בזמן אמת."}, "securite": {"titre": "אבטחה", "texte": "אזעקה, מצלמות, זיהוי רעידות בדלתות ובחלונות וצופר חיצוני."}}, "vues": {"sombre": "ניסיון חינם", "clair": "ניסיון חינם (בהיר)"}}, "hi": {"volets": {"services": {"titre": "सेवाएँ", "texte": "मौसम, घड़ी, कैलेंडर, उपस्थिति, लेटरबॉक्स, सार्वजनिक परिवहन और कचरा प्रबंधन।"}, "ouverture": {"titre": "खिड़की-दरवाज़े", "texte": "गैराज दरवाज़े, रोलर शटर और खिड़कियाँ — स्थिति, पोज़िशन और टाइमर नियंत्रण।"}, "eclairage": {"titre": "प्रकाश", "texte": "चमक, सफ़ेद रंग का तापमान, रंग और डायनेमिक इफ़ेक्ट, बंद होने का टाइमर।"}, "chauffage": {"titre": "हीटिंग", "texte": "थर्मोस्टैट, निर्धारित तापमान और अस्थायी बदलाव, खपत की निगरानी।"}, "eau": {"titre": "पानी", "texte": "रिसाव का पता लगाना, स्वचालित बंद वाल्व, मीटर और बगीचे की सिंचाई।"}, "appareil": {"titre": "उपकरण", "texte": "घरेलू उपकरण, मल्टीमीडिया, रोबोट और रियल-टाइम बिजली खपत।"}, "securite": {"titre": "सुरक्षा", "texte": "अलार्म, कैमरे, दरवाज़ों-खिड़कियों पर कंपन पहचान और बाहरी सायरन।"}}, "vues": {"sombre": "निःशुल्क परीक्षण", "clair": "निःशुल्क परीक्षण (हल्का)"}}, "bn": {"volets": {"services": {"titre": "পরিষেবা", "texte": "আবহাওয়া, ঘড়ি, ক্যালেন্ডার, উপস্থিতি, চিঠির বাক্স, গণপরিবহন ও বর্জ্য ব্যবস্থাপনা।"}, "ouverture": {"titre": "দরজা-জানালা", "texte": "গ্যারেজের দরজা, রোলার শাটার ও জানালা — অবস্থা, অবস্থান ও টাইমার নিয়ন্ত্রণ।"}, "eclairage": {"titre": "আলো", "texte": "উজ্জ্বলতা, সাদা আলোর তাপমাত্রা, রং ও গতিশীল ইফেক্ট, বন্ধ হওয়ার টাইমার।"}, "chauffage": {"titre": "হিটিং", "texte": "থার্মোস্ট্যাট, নির্ধারিত তাপমাত্রা ও সাময়িক পরিবর্তন, ব্যবহার পর্যবেক্ষণ।"}, "eau": {"titre": "পানি", "texte": "লিক শনাক্তকরণ, স্বয়ংক্রিয় বন্ধ ভালভ, মিটার ও বাগানে সেচ।"}, "appareil": {"titre": "যন্ত্রপাতি", "texte": "গৃহস্থালি যন্ত্র, মাল্টিমিডিয়া, রোবট ও রিয়েল-টাইম বিদ্যুৎ খরচ।"}, "securite": {"titre": "নিরাপত্তা", "texte": "অ্যালার্ম, ক্যামেরা, দরজা-জানালায় কম্পন শনাক্তকরণ ও বাইরের সাইরেন।"}}, "vues": {"sombre": "বিনামূল্যে পরীক্ষা", "clair": "বিনামূল্যে পরীক্ষা (হালকা)"}}, "zh": {"volets": {"services": {"titre": "服务", "texte": "天气、时钟、日历、在家状态、信箱、公共交通与垃圾清运。"}, "ouverture": {"titre": "门窗", "texte": "车库门、卷帘与窗户——状态、位置与定时控制。"}, "eclairage": {"titre": "照明", "texte": "亮度、色温、颜色与动态效果，定时关灯。"}, "chauffage": {"titre": "供暖", "texte": "温控器、设定温度与临时调整，能耗跟踪。"}, "eau": {"titre": "水", "texte": "漏水检测、自动关断阀、水表与花园灌溉。"}, "appareil": {"titre": "电器", "texte": "家电、多媒体、机器人与实时用电量。"}, "securite": {"titre": "安防", "texte": "报警、摄像头、门窗振动检测与室外警笛。"}}, "vues": {"sombre": "免费试用", "clair": "免费试用（浅色）"}}, "ja": {"volets": {"services": {"titre": "サービス", "texte": "天気、時計、カレンダー、在宅状況、郵便受け、公共交通機関、ごみ収集。"}, "ouverture": {"titre": "開口部", "texte": "ガレージドア、シャッター、窓 — 状態、位置、タイマー操作。"}, "eclairage": {"titre": "照明", "texte": "明るさ、色温度、カラーとダイナミック効果、消灯タイマー。"}, "chauffage": {"titre": "暖房", "texte": "サーモスタット、設定温度と一時変更、消費量の確認。"}, "eau": {"titre": "水", "texte": "漏水検知、自動止水弁、メーター、庭の散水。"}, "appareil": {"titre": "家電", "texte": "家電、マルチメディア、ロボット、リアルタイムの消費電力。"}, "securite": {"titre": "セキュリティ", "texte": "アラーム、カメラ、ドアや窓の振動検知、屋外サイレン。"}}, "vues": {"sombre": "無料トライアル", "clair": "無料トライアル（ライト）"}}, "ko": {"volets": {"services": {"titre": "서비스", "texte": "날씨, 시계, 캘린더, 재실 상태, 우편함, 대중교통, 쓰레기 수거."}, "ouverture": {"titre": "개폐", "texte": "차고 문, 롤러 셔터, 창문 — 상태, 위치, 타이머 제어."}, "eclairage": {"titre": "조명", "texte": "밝기, 색온도, 색상과 다이내믹 효과, 소등 타이머."}, "chauffage": {"titre": "난방", "texte": "온도조절기, 설정 온도와 임시 변경, 사용량 추적."}, "eau": {"titre": "물", "texte": "누수 감지, 자동 차단 밸브, 계량기, 정원 관수."}, "appareil": {"titre": "가전", "texte": "가전제품, 멀티미디어, 로봇, 실시간 전력 소비."}, "securite": {"titre": "보안", "texte": "경보, 카메라, 문과 창문의 진동 감지, 실외 사이렌."}}, "vues": {"sombre": "무료 체험", "clair": "무료 체험 (라이트)"}}, "th": {"volets": {"services": {"titre": "บริการ", "texte": "สภาพอากาศ นาฬิกา ปฏิทิน การอยู่บ้าน ตู้จดหมาย ขนส่งสาธารณะ และการจัดการขยะ"}, "ouverture": {"titre": "ประตูหน้าต่าง", "texte": "ประตูโรงรถ มู่ลี่ม้วน และหน้าต่าง — สถานะ ตำแหน่ง และการควบคุมแบบตั้งเวลา"}, "eclairage": {"titre": "แสงสว่าง", "texte": "ความสว่าง อุณหภูมิแสงขาว สีและเอฟเฟกต์แบบไดนามิก ตัวตั้งเวลาปิดไฟ"}, "chauffage": {"titre": "ทำความร้อน", "texte": "เทอร์โมสตัท อุณหภูมิที่ตั้งไว้และการปรับชั่วคราว การติดตามการใช้พลังงาน"}, "eau": {"titre": "น้ำ", "texte": "ตรวจจับการรั่วซึม วาล์วปิดอัตโนมัติ มิเตอร์ และระบบรดน้ำสวน"}, "appareil": {"titre": "เครื่องใช้", "texte": "เครื่องใช้ไฟฟ้า มัลติมีเดีย หุ่นยนต์ และการใช้ไฟฟ้าแบบเรียลไทม์"}, "securite": {"titre": "ความปลอดภัย", "texte": "สัญญาณกันขโมย กล้อง ตรวจจับการสั่นสะเทือนที่ประตูและหน้าต่าง และไซเรนภายนอก"}}, "vues": {"sombre": "ทดลองใช้ฟรี", "clair": "ทดลองใช้ฟรี (สว่าง)"}}, "sv": {"volets": {"services": {"titre": "TJÄNST", "texte": "Väder, klocka, kalender, närvaro, brevlåda, kollektivtrafik och sophämtning."}, "ouverture": {"titre": "ÖPPNINGAR", "texte": "Garageportar, jalusier och fönster – läge, position och tidsstyrning."}, "eclairage": {"titre": "BELYSNING", "texte": "Ljusstyrka, vit färgtemperatur, färger och dynamiska effekter, släckningstimer."}, "chauffage": {"titre": "VÄRME", "texte": "Termostater, börvärden och tillfälliga ändringar, uppföljning av förbrukningen."}, "eau": {"titre": "VATTEN", "texte": "Läckagedetektering, automatisk avstängningsventil, vattenmätare och trädgårdsbevattning."}, "appareil": {"titre": "APPARAT", "texte": "Vitvaror, multimedia, robotar och elförbrukning i realtid."}, "securite": {"titre": "SÄKERHET", "texte": "Larm, kameror, vibrationsdetektering på dörrar och fönster samt utomhussiren."}}, "vues": {"sombre": "Gratis test", "clair": "Gratis test ljus"}}, "da": {"volets": {"services": {"titre": "SERVICE", "texte": "Vejr, ur, kalender, tilstedeværelse, postkasse, offentlig transport og affaldshåndtering."}, "ouverture": {"titre": "ÅBNINGER", "texte": "Garageporte, rulleskodder og vinduer – tilstand, position og tidsstyring."}, "eclairage": {"titre": "BELYSNING", "texte": "Lysstyrke, hvid farvetemperatur, farver og dynamiske effekter, sluktimer."}, "chauffage": {"titre": "VARME", "texte": "Termostater, setpunkter og midlertidige ændringer, overvågning af forbruget."}, "eau": {"titre": "VAND", "texte": "Lækagedetektering, automatisk afspærringsventil, vandmåler og havevanding."}, "appareil": {"titre": "APPARAT", "texte": "Hvidevarer, multimedier, robotter og strømforbrug i realtid."}, "securite": {"titre": "SIKKERHED", "texte": "Alarm, kameraer, vibrationsregistrering på døre og vinduer samt udendørs sirene."}}, "vues": {"sombre": "Gratis test", "clair": "Gratis test lys"}}, "nb": {"volets": {"services": {"titre": "TJENESTE", "texte": "Vær, klokke, kalender, tilstedeværelse, postkasse, kollektivtransport og avfallshåndtering."}, "ouverture": {"titre": "ÅPNINGER", "texte": "Garasjeporter, rullesjalusier og vinduer – tilstand, posisjon og tidsstyring."}, "eclairage": {"titre": "BELYSNING", "texte": "Lysstyrke, hvit fargetemperatur, farger og dynamiske effekter, slukketimer."}, "chauffage": {"titre": "VARME", "texte": "Termostater, settpunkter og midlertidige endringer, oppfølging av forbruket."}, "eau": {"titre": "VANN", "texte": "Lekkasjedeteksjon, automatisk stengeventil, vannmåler og hagevanning."}, "appareil": {"titre": "APPARAT", "texte": "Hvitevarer, multimedia, roboter og strømforbruk i sanntid."}, "securite": {"titre": "SIKKERHET", "texte": "Alarm, kameraer, vibrasjonsdeteksjon på dører og vinduer og utendørs sirene."}}, "vues": {"sombre": "Gratis test", "clair": "Gratis test lys"}}, "cs": {"volets": {"services": {"titre": "SLUŽBY", "texte": "Počasí, hodiny, kalendář, přítomnost, poštovní schránka, veřejná doprava a svoz odpadu."}, "ouverture": {"titre": "OTEVÍRÁNÍ", "texte": "Garážová vrata, rolety a okna – stav, poloha a časované ovládání."}, "eclairage": {"titre": "OSVĚTLENÍ", "texte": "Jas, teplota bílé, barvy a dynamické efekty, časovač zhasnutí."}, "chauffage": {"titre": "TOPENÍ", "texte": "Termostaty, nastavené teploty a dočasné změny, sledování spotřeby."}, "eau": {"titre": "VODA", "texte": "Detekce úniku, automatický uzavírací ventil, vodoměr a zavlažování zahrady."}, "appareil": {"titre": "SPOTŘEBIČE", "texte": "Domácí spotřebiče, multimédia, roboti a spotřeba elektřiny v reálném čase."}, "securite": {"titre": "ZABEZPEČENÍ", "texte": "Alarm, kamery, detekce vibrací na dveřích a oknech a venkovní siréna."}}, "vues": {"sombre": "Test zdarma", "clair": "Test zdarma světlý"}}, "fi": {"volets": {"services": {"titre": "PALVELU", "texte": "Sää, kello, kalenteri, läsnäolo, postilaatikko, joukkoliikenne ja jätehuolto."}, "ouverture": {"titre": "AVAUKSET", "texte": "Autotallin ovet, rullakaihtimet ja ikkunat – tila, asento ja ajastettu ohjaus."}, "eclairage": {"titre": "VALAISTUS", "texte": "Kirkkaus, valkoisen värilämpötila, värit ja dynaamiset tehosteet, sammutusajastin."}, "chauffage": {"titre": "LÄMMITYS", "texte": "Termostaatit, asetusarvot ja tilapäiset muutokset, kulutuksen seuranta."}, "eau": {"titre": "VESI", "texte": "Vuodontunnistus, automaattinen sulkuventtiili, vesimittari ja puutarhan kastelu."}, "appareil": {"titre": "LAITTEET", "texte": "Kodinkoneet, viihde-elektroniikka, robotit ja reaaliaikainen sähkönkulutus."}, "securite": {"titre": "TURVALLISUUS", "texte": "Hälytin, kamerat, ovien ja ikkunoiden tärinäntunnistus ja ulkosireeni."}}, "vues": {"sombre": "Ilmainen testi", "clair": "Ilmainen testi vaalea"}}, "hu": {"volets": {"services": {"titre": "SZOLGÁLTATÁS", "texte": "Időjárás, óra, naptár, jelenlét, postaláda, tömegközlekedés és hulladékkezelés."}, "ouverture": {"titre": "NYÍLÁSZÁRÓK", "texte": "Garázskapuk, redőnyök és ablakok – állapot, helyzet és időzített vezérlés."}, "eclairage": {"titre": "VILÁGÍTÁS", "texte": "Fényerő, fehér színhőmérséklet, színek és dinamikus effektusok, lekapcsolási időzítő."}, "chauffage": {"titre": "FŰTÉS", "texte": "Termosztátok, célértékek és ideiglenes eltérések, fogyasztáskövetés."}, "eau": {"titre": "VÍZ", "texte": "Szivárgásérzékelés, automatikus elzárószelep, vízmérő és kertöntözés."}, "appareil": {"titre": "KÉSZÜLÉK", "texte": "Háztartási gépek, multimédia, robotok és valós idejű áramfogyasztás."}, "securite": {"titre": "BIZTONSÁG", "texte": "Riasztó, kamerák, rezgésérzékelés a nyílászárókon és kültéri sziréna."}}, "vues": {"sombre": "Ingyenes teszt", "clair": "Ingyenes teszt világos"}}, "uk": {"volets": {"services": {"titre": "СЕРВІС", "texte": "Погода, годинник, календар, присутність, поштова скринька, громадський транспорт і вивезення сміття."}, "ouverture": {"titre": "ВІДЧИНЕННЯ", "texte": "Гаражні ворота, ролети та вікна — стан, положення й керування за таймером."}, "eclairage": {"titre": "ОСВІТЛЕННЯ", "texte": "Яскравість, температура білого, кольори й динамічні ефекти, таймер вимкнення."}, "chauffage": {"titre": "ОПАЛЕННЯ", "texte": "Термостати, задані температури й тимчасові зміни, стеження за споживанням."}, "eau": {"titre": "ВОДА", "texte": "Виявлення протікань, автоматичний запірний клапан, лічильник води та полив саду."}, "appareil": {"titre": "ПРИЛАДИ", "texte": "Побутова техніка, мультимедіа, роботи та споживання електроенергії в реальному часі."}, "securite": {"titre": "БЕЗПЕКА", "texte": "Сигналізація, камери, виявлення вібрації на дверях і вікнах та зовнішня сирена."}}, "vues": {"sombre": "Безкоштовний тест", "clair": "Безкоштовний тест світлий"}}, "ro": {"volets": {"services": {"titre": "SERVICIU", "texte": "Meteo, ceas, calendar, prezență, cutie poștală, transport în comun și gestionarea deșeurilor."}, "ouverture": {"titre": "DESCHIDERI", "texte": "Uși de garaj, rulouri și ferestre — stare, poziție și comandă temporizată."}, "eclairage": {"titre": "ILUMINAT", "texte": "Intensitate, temperatura albului, culori și efecte dinamice, temporizator de stingere."}, "chauffage": {"titre": "ÎNCĂLZIRE", "texte": "Termostate, valori setate și abateri temporare, urmărirea consumului."}, "eau": {"titre": "APĂ", "texte": "Detectarea scurgerilor, vană de închidere automată, contor de apă și irigarea grădinii."}, "appareil": {"titre": "APARATE", "texte": "Electrocasnice, multimedia, roboți și consum electric în timp real."}, "securite": {"titre": "SECURITATE", "texte": "Alarmă, camere, detectarea vibrațiilor la uși și ferestre și sirenă exterioară."}}, "vues": {"sombre": "Test gratuit", "clair": "Test gratuit luminos"}}, "sk": {"volets": {"services": {"titre": "SLUŽBY", "texte": "Počasie, hodiny, kalendár, prítomnosť, poštová schránka, verejná doprava a zvoz odpadu."}, "ouverture": {"titre": "OTVÁRANIE", "texte": "Garážové brány, rolety a okná – stav, poloha a časované ovládanie."}, "eclairage": {"titre": "OSVETLENIE", "texte": "Jas, teplota bielej, farby a dynamické efekty, časovač zhasnutia."}, "chauffage": {"titre": "KÚRENIE", "texte": "Termostaty, nastavené teploty a dočasné zmeny, sledovanie spotreby."}, "eau": {"titre": "VODA", "texte": "Detekcia úniku, automatický uzatvárací ventil, vodomer a zavlažovanie záhrady."}, "appareil": {"titre": "SPOTREBIČE", "texte": "Domáce spotrebiče, multimédiá, roboty a spotreba elektriny v reálnom čase."}, "securite": {"titre": "BEZPEČNOSŤ", "texte": "Alarm, kamery, detekcia vibrácií na dverách a oknách a vonkajšia siréna."}}, "vues": {"sombre": "Test zadarmo", "clair": "Test zadarmo svetlý"}}, "el": {"volets": {"services": {"titre": "ΥΠΗΡΕΣΙΕΣ", "texte": "Καιρός, ρολόι, ημερολόγιο, παρουσία, γραμματοκιβώτιο, μέσα μεταφοράς και διαχείριση απορριμμάτων."}, "ouverture": {"titre": "ΑΝΟΙΓΜΑΤΑ", "texte": "Γκαραζόπορτες, ρολά και παράθυρα — κατάσταση, θέση και χρονομετρημένος χειρισμός."}, "eclairage": {"titre": "ΦΩΤΙΣΜΟΣ", "texte": "Ένταση, θερμοκρασία λευκού, χρώματα και δυναμικά εφέ, χρονοδιακόπτης σβησίματος."}, "chauffage": {"titre": "ΘΕΡΜΑΝΣΗ", "texte": "Θερμοστάτες, επιθυμητές τιμές και προσωρινές παρεκκλίσεις, παρακολούθηση κατανάλωσης."}, "eau": {"titre": "ΝΕΡΟ", "texte": "Ανίχνευση διαρροής, αυτόματη βάνα διακοπής, υδρόμετρο και πότισμα κήπου."}, "appareil": {"titre": "ΣΥΣΚΕΥΕΣ", "texte": "Οικιακές συσκευές, πολυμέσα, ρομπότ και κατανάλωση ρεύματος σε πραγματικό χρόνο."}, "securite": {"titre": "ΑΣΦΑΛΕΙΑ", "texte": "Συναγερμός, κάμερες, ανίχνευση δόνησης σε πόρτες και παράθυρα και εξωτερική σειρήνα."}}, "vues": {"sombre": "Δωρεάν δοκιμή", "clair": "Δωρεάν δοκιμή ανοιχτόχρωμη"}}, "zh-Hant": {"volets": {"services": {"titre": "服務", "texte": "天氣、時鐘、日曆、在家狀態、信箱、公共交通與垃圾清運。"}, "ouverture": {"titre": "門窗", "texte": "車庫門、捲簾與窗戶——狀態、位置與定時控制。"}, "eclairage": {"titre": "照明", "texte": "亮度、色溫、顏色與動態效果，定時關燈。"}, "chauffage": {"titre": "供暖", "texte": "溫控器、設定溫度與臨時調整，能耗跟蹤。"}, "eau": {"titre": "水", "texte": "漏水檢測、自動關斷閥、水錶與花園灌溉。"}, "appareil": {"titre": "電器", "texte": "家電、多媒體、機器人與即時用電量。"}, "securite": {"titre": "安防", "texte": "報警、攝影機、門窗振動檢測與室外警笛。"}}, "vues": {"sombre": "免費試用", "clair": "免費試用（淺色）"}}};

const PROCHES = {"ca": "es", "gl": "es", "eu": "es", "gsw": "de", "lb": "de", "fy": "nl", "af": "nl"};

/* Meme regle que deploy_pack_test_gratuit.choisir_langue : 'pt-BR' -> 'pt',
   'zh-TW' -> 'zh-Hant', langue non traduite -> la plus proche, sinon anglais. */
function choisirLangue(hass) {
  const brut = (hass && (hass.locale && hass.locale.language || hass.language)) || "";
  const parts = String(brut).replace(/_/g, "-").toLowerCase().split("-").filter(Boolean);
  let code = { no: "nb", nn: "nb", iw: "he" }[parts[0]] || parts[0] || "";
  if (code === "zh" && !parts.includes("hans") && parts.some((p) => ["hant", "tw", "hk", "mo"].includes(p))) code = "zh-Hant";
  if (!TRADUCTIONS[code]) code = PROCHES[code];
  return (code && !code.startsWith("_") && TRADUCTIONS[code]) ? code : TRADUCTIONS._meta.repli;
}

/* Meme traitement que deploy_pack_test_gratuit.traduire_carte. */
function traduireVues(vues, langue) {
  if (langue === "fr") return vues;
  const src = TRADUCTIONS.fr.volets, dst = TRADUCTIONS[langue].volets;
  const contenus = {};
  for (const c of Object.keys(src))
    contenus[`### ${src[c].titre}

${src[c].texte}`] = `### ${dst[c].titre}

${dst[c].texte}`;
  const sansEspace = TRADUCTIONS._meta.sans_interlettrage.includes(langue);
  const rtl = TRADUCTIONS._meta.rtl.includes(langue);
  const parcourir = (n) => {
    if (Array.isArray(n)) return n.map(parcourir);
    if (!n || typeof n !== "object") return n;
    const s = {};
    for (const [k, v] of Object.entries(n)) s[k] = parcourir(v);
    if (s.type === "markdown" && contenus[s.content] !== undefined) {
      s.content = contenus[s.content];
      const st = s.card_mod && s.card_mod.style;
      if (st && typeof st["ha-markdown$"] === "string") {
        let css = st["ha-markdown$"];
        if (sansEspace) css = css.split("letter-spacing: 3px;").join("letter-spacing: 0;");
        if (rtl) css = css.split("text-align: center;").join("text-align: center; direction: rtl;");
        st["ha-markdown$"] = css;
      }
    }
    return s;
  };
  const sortie = parcourir(vues);
  sortie.forEach((v, i) => { v.title = TRADUCTIONS[langue].vues[i === 0 ? "sombre" : "clair"]; });
  return sortie;
}

class HaDeployerTestGratuitStrategy extends HTMLElement {
  /* Signature actuelle (Home Assistant 2024.2+). */
  static async generate(config, hass) {
    const langue = choisirLangue(hass);
    return { title: TRADUCTIONS[langue].vues.sombre, views: traduireVues(VUES, langue) };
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
  name: "HA-Deploy — Test Gratuit",
  description: "Vitrine animee des 7 familles de modules, en theme sombre et clair."
});

console.info("%c HA-DEPLOYER TEST GRATUIT %c strategie chargee ",
  "color:#F8C471;font-weight:700", "color:#888");
