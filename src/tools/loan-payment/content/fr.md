---
intro: "Calculez la mensualité de n’importe quel prêt à taux fixe (prêt personnel, prêt étudiant, prêt professionnel), ainsi que le coût total des intérêts et un tableau d’amortissement année par année."
faq:
  - q: "Comment calcule-t-on la mensualité d’un prêt ?"
    a: "Les prêteurs utilisent la formule d’amortissement Mensualité = P × r ÷ (1 − (1 + r)^−n), où P est le montant emprunté, r le taux d’intérêt mensuel (taux annuel ÷ 12) et n le nombre de mensualités. La mensualité reste identique chaque mois ; la part consacrée aux intérêts diminue à mesure que le capital restant baisse."
  - q: "Une durée de prêt plus longue est-elle préférable ?"
    a: "Une durée plus longue réduit la mensualité mais augmente le total des intérêts. Pour un prêt de 20 000 € à 8 %, passer de 36 à 84 mois fait baisser la mensualité d’environ 627 € à 312 €, mais le total des intérêts passe d’environ 2 560 € à 6 190 €. Choisissez la durée la plus courte dont la mensualité reste confortable pour vous."
  - q: "Quelle différence entre TAEG et taux d’intérêt ?"
    a: "Le taux d’intérêt (taux nominal) est le coût de l’emprunt du capital. Le TAEG (taux annuel effectif global) inclut aussi la plupart des frais et reflète donc le coût annuel réel. Pour comparer des prêts, comparez les TAEG. Pour la mensualité la plus précise, saisissez le taux indiqué par votre prêteur."
  - q: "Puis-je rembourser mon prêt par anticipation ?"
    a: "En général oui, et cela économise des intérêts, puisque ceux-ci sont calculés sur le capital restant dû. Certains prêteurs facturent des indemnités de remboursement anticipé : vérifiez votre contrat. Notre simulateur de remboursement anticipé fonctionne pour tout prêt amortissable si vous voulez modéliser des versements supplémentaires."
  - q: "Pourquoi mes premières mensualités servent-elles surtout à payer des intérêts ?"
    a: "Les intérêts de chaque mois sont calculés sur le capital restant dû, qui est le plus élevé au début. À mesure que vous remboursez le capital, la part d’intérêts diminue et une plus grande part de chaque mensualité réduit la dette. Vous pouvez observer ce basculement dans le tableau sous le calculateur."
---

## Comment fonctionne le calculateur de mensualités

Saisissez le montant à emprunter, le taux et la durée en mois. Le calculateur applique la formule d’amortissement standard utilisée par les banques et organismes de crédit :

> **Mensualité = P × r ÷ (1 − (1 + r)<sup>−n</sup>)**

- **P** = montant emprunté
- **r** = taux d’intérêt mensuel = taux annuel ÷ 12
- **n** = nombre de mensualités

Il établit ensuite le tableau d’amortissement complet mois par mois, résumé par année : combien de capital et d’intérêts vous payez chaque année et ce qu’il vous reste à rembourser.

## Exemple : 20 000 € à 8 % sur 5 ans

- Mensualité : **405,53 €**
- Total des intérêts : **environ 4 330 €**
- Total remboursé : **environ 24 330 €**

| Année | Capital remboursé | Intérêts payés | Capital restant |
| --- | --- | --- | --- |
| 1 | 3 389 € | 1 478 € | 16 611 € |
| 2 | 3 670 € | 1 196 € | 12 941 € |
| 3 | 3 975 € | 892 € | 8 966 € |
| 4 | 4 305 € | 562 € | 4 662 € |
| 5 | 4 662 € | 204 € | 0 € |

Remarquez que les intérêts baissent chaque année tandis que le capital remboursé augmente : c’est le principe de l’amortissement.

## Comment la durée modifie le coût

Même prêt de 20 000 € à 8 % :

| Durée | Mensualité | Total des intérêts |
| --- | --- | --- |
| 36 mois | 626,73 € | 2 562 € |
| 48 mois | 488,26 € | 3 436 € |
| 60 mois | 405,53 € | 4 332 € |
| 72 mois | 350,66 € | 5 248 € |
| 84 mois | 311,72 € | 6 185 € |

Passer de 3 à 7 ans divise la mensualité par deux, mais fait plus que doubler les intérêts.

## Comment le taux modifie le coût

Même prêt de 20 000 € sur 60 mois :

| TAEG | Mensualité | Total des intérêts |
| --- | --- | --- |
| 6 % | 386,66 € | 3 199 € |
| 10 % | 424,94 € | 5 496 € |
| 14 % | 465,37 € | 7 922 € |
| 18 % | 507,87 € | 10 472 € |

Votre profil d’emprunteur (revenus, taux d’endettement, historique bancaire) influe fortement sur le taux proposé : il peut être payant de l’améliorer, ou de faire jouer la concurrence, avant d’emprunter.

## Conseils avant d’emprunter

- **Comparez les TAEG, pas seulement les mensualités.** Une petite mensualité sur une longue durée peut coûter bien plus cher.
- **Vérifiez les frais.** Frais de dossier, indemnités de remboursement anticipé et assurance emprunteur s’ajoutent au coût.
- **N’empruntez que le nécessaire.** Chaque euro emprunté en plus est remboursé avec des intérêts.
- **Envisagez de rembourser plus.** Même de petits remboursements anticipés raccourcissent le prêt et réduisent les intérêts.

## Limites

Le calculateur suppose un taux fixe, des mensualités et des intérêts calculés mensuellement sur le capital restant dû. Il n’inclut pas les frais, sauf s’ils sont intégrés dans le taux que vous saisissez, et ne gère pas les taux variables, les reports d’échéance ni les prêts avec dernière échéance majorée (ballon).
