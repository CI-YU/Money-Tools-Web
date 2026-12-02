---
intro: "Découvrez comment votre épargne ou vos placements progressent quand les intérêts produisent eux-mêmes des intérêts. Saisissez un capital de départ, ce que vous ajoutez chaque mois et un taux attendu : le graphique et le tableau se mettent à jour au fil de la saisie."
faq:
  - q: "Que sont les intérêts composés, en termes simples ?"
    a: "Les intérêts composés sont calculés à la fois sur votre capital de départ et sur les intérêts déjà gagnés. À chaque période, les intérêts s’ajoutent au capital, si bien que les intérêts de la période suivante sont un peu plus élevés. Sur le long terme, cet effet boule de neige fait généralement plus de travail que vos propres versements."
  - q: "Comment calculer des intérêts composés à la main ?"
    a: "Pour un versement unique, utilisez A = P × (1 + r/n)^(n×t), où P est le capital de départ, r le taux annuel en décimal, n le nombre de périodes de capitalisation par an et t le nombre d’années. Par exemple, 10 000 € à 5 % capitalisés mensuellement pendant 10 ans donnent 10 000 × (1 + 0,05/12)^120 ≈ 16 470 €."
  - q: "La fréquence de capitalisation compte-t-elle beaucoup ?"
    a: "Moins qu’on ne le pense. À 5 %, une capitalisation annuelle donne un taux effectif de 5,00 % et une capitalisation quotidienne environ 5,13 %. Le taux lui-même, le montant de vos versements et la durée de placement comptent bien davantage."
  - q: "Quel taux utiliser ?"
    a: "Pour un livret ou un compte à terme, utilisez le taux annoncé (taux actuariel). Pour un fonds indiciel actions diversifié, beaucoup testent une fourchette de 4 % à 8 % par an, car les rendements varient fortement d’une année à l’autre. Essayez un taux pessimiste et un taux optimiste pour voir l’éventail des résultats plutôt que de vous fier à un seul chiffre."
  - q: "Le résultat est-il avant ou après impôts et frais ?"
    a: "Avant. Le calculateur ne déduit ni impôts, ni frais de gestion, ni frais de tenue de compte. Pour en tenir compte approximativement, baissez le taux d’intérêt : par exemple 6,5 % au lieu de 7 % si votre fonds prélève 0,5 % par an."
  - q: "Que signifie « en valeur d’aujourd’hui » ?"
    a: "C’est le capital futur corrigé de l’inflation, pour pouvoir le comparer aux prix actuels. Avec 2,5 % d’inflation, 100 000 € dans vingt ans achèteront à peu près ce que 61 000 € achètent aujourd’hui."
  - q: "Mes données sont-elles enregistrées ou envoyées quelque part ?"
    a: "Non. Le calcul s’effectue entièrement dans votre navigateur. Vos saisies apparaissent seulement dans l’adresse de la page pour que vous puissiez enregistrer ou partager le résultat, et cette adresse ne quitte jamais votre appareil, sauf si vous la partagez."
---

## Comment fonctionne ce calculateur d’intérêts composés

Le calculateur simule votre capital **mois par mois** :

1. Chaque mois, les intérêts sont ajoutés au taux choisi, converti en taux mensuel équivalent selon la fréquence de capitalisation retenue.
2. Votre versement mensuel est ajouté en fin de mois (ou en début de mois, si vous le modifiez dans *Plus d’options*).
3. En option, votre versement mensuel augmente chaque année d’un pourcentage fixe : pratique si vous prévoyez d’épargner davantage à mesure que vos revenus progressent.

Les quatre résultats montrent d’où vient votre argent :

- **Capital final** : ce que vaut le placement à la fin.
- **Total des versements** : votre capital de départ plus tout ce que vous avez ajouté.
- **Total des intérêts gagnés** : la croissance due à la capitalisation.
- **En valeur d’aujourd’hui** : le capital final divisé par l’inflation cumulée, pour le comparer aux prix actuels.

## La formule des intérêts composés

Pour un versement unique sans versements ultérieurs, la formule classique est :

> **A = P × (1 + r / n)<sup>n × t</sup>**

| Symbole | Signification | Exemple |
| --- | --- | --- |
| A | Montant final | ? |
| P | Capital de départ | 10 000 € |
| r | Taux d’intérêt annuel (décimal) | 0,05 |
| n | Périodes de capitalisation par an | 12 (mensuelle) |
| t | Années | 10 |

Ainsi, 10 000 € à 5 % capitalisés mensuellement pendant 10 ans deviennent environ **16 470 €**, dont 6 470 € d’intérêts.

Si vous ajoutez aussi de l’argent chaque mois, chaque versement capitalise pendant une durée différente. La valeur future d’un versement mensuel régulier *C* au taux mensuel *i* sur *N* mois est :

> **VF = C × ((1 + i)<sup>N</sup> − 1) / i**

Le calculateur additionne les deux parties, ce qui lui permet aussi de gérer la hausse des versements et l’inflation, qui n’entrent pas dans une formule unique.

## Un exemple chiffré

Supposons que vous partiez de **10 000 €**, ajoutiez **500 € par mois** et obteniez **7 % par an** pendant **20 ans** :

| Après | Vous avez versé | Intérêts gagnés | Capital |
| --- | --- | --- | --- |
| 5 ans | 40 000 € | environ 10 000 € | environ 50 000 € |
| 10 ans | 70 000 € | environ 36 600 € | environ 106 600 € |
| 20 ans | 130 000 € | environ 171 000 € | environ 301 000 € |

Les cinq premières années, l’essentiel du capital provient de votre propre argent. Au bout de 20 ans, les intérêts ont rapporté plus que la totalité de vos versements. C’est la leçon essentielle des intérêts composés : **c’est le temps passé investi qui fait le gros du travail**, donc commencer tôt vaut généralement mieux qu’épargner davantage plus tard.

## Comparaison des fréquences de capitalisation

La fréquence d’ajout des intérêts fait une petite différence. Voici 10 000 € à un taux nominal de 5 % sur 10 ans :

| Capitalisation | Taux annuel effectif | Capital après 10 ans |
| --- | --- | --- |
| Annuelle | 5,000 % | 16 289 € |
| Trimestrielle | 5,095 % | 16 436 € |
| Mensuelle | 5,116 % | 16 470 € |
| Quotidienne | 5,127 % | 16 487 € |

Pour comparer des placements, regardez le **taux actuariel** (ou rendement annuel effectif) : il intègre déjà l’effet de la capitalisation, ce qui permet de comparer les établissements directement.

## La règle de 72

Un moyen rapide d’estimer le temps nécessaire pour doubler votre argent : divisez 72 par le taux annuel. À 6 %, l’argent double en environ 72 ÷ 6 = **12 ans** ; à 9 %, en environ **8 ans**. Le calculateur affiche la durée de doublement exacte sous les résultats.

## Conseils pour profiter des intérêts composés

- **Commencez tôt.** Dix années de plus peuvent compter davantage que doubler votre versement mensuel.
- **Automatisez vos versements.** Un virement mensuel programmé fait grossir la boule de neige, même quand les marchés baissent.
- **Limitez les frais.** 1 % de frais annuels sur un rendement de 7 % retire environ un quart de votre capital final sur 30 ans.
- **Réinvestissez dividendes et intérêts.** Les retirer interrompt la capitalisation.
- **Évitez les dettes à taux élevé.** Les intérêts composés jouent contre vous sur un crédit renouvelable à plus de 20 % : le rembourser est souvent le meilleur « placement » possible.

## Limites

Les rendements réels ne sont pas réguliers : certaines années affichent +20 %, d’autres −20 %. Un taux fixe montre une trajectoire moyenne lissée, pas ce qui se passera réellement. Le calculateur ignore aussi les impôts, les frais et les retraits. Utilisez-le pour comprendre la dynamique de croissance et comparer des scénarios, pas comme une prévision.
