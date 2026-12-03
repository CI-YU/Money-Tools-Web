---
intro: "Passez d’un prix HT à un prix TTC, ou l’inverse, en un clic. Choisissez un pays pour appliquer son taux normal (France, autres pays de l’UE, Royaume-Uni, Suisse, Canada, Australie, Japon…) ou saisissez n’importe quel taux de TVA ou de GST."
faq:
  - q: "Comment ajouter la TVA à un prix ?"
    a: "Multipliez le prix HT par (1 + taux de TVA). À 20 %, un prix HT de 100 € devient 100 € × 1,20 = 120 € TTC, dont 20 € de TVA."
  - q: "Comment retirer la TVA d’un prix ?"
    a: "Divisez le prix TTC par (1 + taux de TVA), sans soustraire le pourcentage. À 20 %, 120 € ÷ 1,20 = 100 € HT et 20 € de TVA. Retirer 20 % de 120 € donnerait 96 €, ce qui est faux, car la TVA a été calculée sur 100 € et non sur 120 €."
  - q: "Quelle différence entre TVA, GST et taxe de vente ?"
    a: "La TVA (taxe sur la valeur ajoutée) et la GST (goods and services tax) fonctionnent de la même manière : chaque entreprise de la chaîne facture la taxe et récupère celle qu’elle a payée, si bien que seul le consommateur final la supporte. Les prix affichés aux particuliers l’incluent généralement. La sales tax américaine n’est perçue qu’à la vente finale et s’ajoute généralement en caisse. Les calculs de cet outil fonctionnent pour les trois."
  - q: "Un freelance doit-il facturer la TVA ?"
    a: "Cela dépend de votre pays et de votre chiffre d’affaires. En France, sous les seuils de la franchise en base, vous ne facturez pas de TVA et indiquez sur vos factures la mention « TVA non applicable, art. 293 B du CGI ». De nombreux autres pays de l’UE prévoient aussi une exonération pour les petites entreprises, et le Royaume-Uni impose l’immatriculation au-delà d’un seuil de chiffre d’affaires. Si vous êtes assujetti, ajoutez la TVA à votre tarif et faites-la apparaître sur vos factures."
  - q: "Les taux par pays sont-ils à jour ?"
    a: "Ce sont les taux normaux en vigueur en 2026. Les taux changent de temps à autre, et la plupart des pays appliquent des taux réduits ou nuls à certains biens et services : vérifiez auprès de votre administration fiscale pour toute décision importante. Vous pouvez toujours saisir un taux personnalisé."
---

## Comment calculer la TVA

Deux formules suffisent. Avec le taux en décimal (20 % = 0,20) :

| Vous connaissez | Formule | Exemple à 20 % |
| --- | --- | --- |
| Le prix HT, vous voulez le TTC | TTC = HT × (1 + taux) | 100 × 1,20 = **120** |
| Le prix TTC, vous voulez le HT | HT = TTC ÷ (1 + taux) | 120 ÷ 1,20 = **100** |
| L’un ou l’autre | TVA = TTC − HT | 120 − 100 = **20** |

### L’erreur la plus fréquente

Pour retirer la TVA, **divisez** par 1 + le taux. Ne soustrayez pas le pourcentage : 20 % de 120 € font 24 €, mais la TVA comprise dans 120 € n’est que de 20 €. Astuce pour une TVA à 20 % : divisez le prix TTC par 6 pour obtenir le montant de la TVA (120 ÷ 6 = 20).

## Taux normaux de TVA et de GST par pays (2026)

| Pays | Taxe | Taux normal |
| --- | --- | --- |
| Royaume-Uni | VAT | 20 % |
| Allemagne | MwSt / USt | 19 % |
| France | TVA | 20 % |
| Italie | IVA | 22 % |
| Espagne | IVA | 21 % |
| Pays-Bas | BTW | 21 % |
| Irlande | VAT | 23 % |
| Suède | moms | 25 % |
| Portugal | IVA | 23 % |
| Suisse | TVA / MWST | 8,1 % |
| Australie | GST | 10 % |
| Nouvelle-Zélande | GST | 15 % |
| Canada | TPS / GST (fédérale) | 5 % |
| Japon | Taxe à la consommation | 10 % |
| Singapour | GST | 9 % |
| Taïwan | Taxe sur les affaires | 5 % |
| Corée du Sud | TVA | 10 % |
| Chine | TVA | 13 % (taux normal) |
| Inde | GST | 18 % (tranche standard) |
| Mexique | IVA | 16 % |

Les provinces canadiennes ajoutent une taxe provinciale (TVP, ou TVQ au Québec) ou appliquent une TVH combinée (13 à 15 %). De nombreux pays ont aussi des taux réduits pour l’alimentation, les livres, les articles pour enfants ou les transports publics ; en France, par exemple, il existe des taux réduits de 10 %, 5,5 % et 2,1 %.

## La TVA pour les freelances et les petites entreprises

Si vous êtes assujetti à la TVA :

- **Établissez vos devis et factures en HT** pour les clients professionnels, puis ajoutez la TVA sur la facture. Les clients professionnels peuvent généralement la récupérer.
- **Faites apparaître la TVA séparément** sur vos factures, avec votre numéro de TVA intracommunautaire, le taux et le montant.
- **Mettez de côté la TVA collectée** : ce n’est pas un revenu, vous la reverserez à l’administration fiscale lors de votre prochaine déclaration.
- **Récupérez la TVA sur vos achats professionnels** lorsque c’est autorisé, ce qui réduit le montant dû.

Vendre à des clients d’autres pays peut obéir à des règles différentes : par exemple l’autoliquidation pour les prestations de services B2B au sein de l’UE, ou l’application de la TVA du pays de destination pour les ventes numériques aux particuliers.

## Limites

Le calculateur applique un taux unique à l’ensemble du montant. Il ne gère pas les paniers à taux multiples, les règles d’arrondi ligne par ligne ni les régimes particuliers. Il sert à faire des estimations : vos déclarations réelles relèvent de votre logiciel de comptabilité ou de votre expert-comptable.
