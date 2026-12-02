---
intro: Descubre cómo crecen tus ahorros o inversiones cuando los intereses generan más intereses. Introduce una cantidad inicial, lo que añades cada mes y una rentabilidad esperada; el gráfico y la tabla se actualizan mientras escribes.
faq:
  - q: ¿Qué es el interés compuesto en pocas palabras?
    a: El interés compuesto es el interés que se calcula tanto sobre tu dinero inicial como sobre los intereses que ya ha generado. En cada periodo los intereses se suman al saldo, así que los del periodo siguiente son algo mayores. A largo plazo, este efecto bola de nieve suele aportar más que tus propios ingresos.
  - q: ¿Cómo se calcula el interés compuesto a mano?
    a: Para un único depósito usa A = P × (1 + r/n)^(n×t), donde P es la cantidad inicial, r el tipo anual en decimal, n el número de periodos de capitalización al año y t el número de años. Por ejemplo, 10.000 € al 5 % con capitalización mensual durante 10 años son 10.000 × (1 + 0,05/12)^120 ≈ 16.470 €.
  - q: ¿Importa mucho la frecuencia de capitalización?
    a: Menos de lo que la mayoría cree. Al 5 %, la capitalización anual da un tipo efectivo del 5,00 % y la diaria, de un 5,13 %. El tipo de interés en sí, cuánto aportas y cuánto tiempo mantienes la inversión importan mucho más.
  - q: ¿Qué tipo de interés debo usar?
    a: Para una cuenta de ahorro o un depósito a plazo, usa la TAE anunciada. Para un fondo indexado de acciones diversificado, mucha gente prueba un rango del 4 % al 8 % anual porque la rentabilidad varía mucho de un año a otro. Prueba un tipo pesimista y otro optimista para ver el abanico de resultados en lugar de fiarte de una sola cifra.
  - q: ¿El resultado es antes o después de impuestos y comisiones?
    a: Antes. La calculadora no resta impuestos, comisiones del fondo ni gastos de la cuenta. Para aproximarlos, baja el tipo de interés; por ejemplo, usa un 6,5 % en lugar de un 7 % si tu fondo cobra un 0,5 % al año.
  - q: ¿Qué significa «en dinero de hoy»?
    a: Es el saldo futuro ajustado por la inflación, para que puedas compararlo con los precios actuales. Con una inflación del 2,5 %, 100.000 € dentro de veinte años compran más o menos lo mismo que 61.000 € hoy.
  - q: ¿Se guardan o se envían mis datos a algún sitio?
    a: No. El cálculo se hace por completo en tu navegador. Tus datos solo aparecen en la dirección de la página para que puedas guardar o compartir el resultado, y esa dirección nunca sale de tu dispositivo salvo que la compartas.
---

## Cómo funciona esta calculadora de interés compuesto

La calculadora simula tu saldo **mes a mes**:

1. Cada mes se añaden intereses al tipo elegido, convertido a un tipo mensual equivalente según la frecuencia de capitalización que hayas seleccionado.
2. Tu aportación mensual se suma al final del mes (o al principio, si lo cambias en *Más opciones*).
3. Opcionalmente, tu aportación mensual sube un porcentaje fijo cada año, algo útil si piensas ahorrar más a medida que crezcan tus ingresos.

Los cuatro resultados muestran de dónde sale tu dinero:

- **Saldo futuro**: lo que vale la cuenta al final.
- **Aportaciones totales**: tu depósito inicial más todo lo que has añadido.
- **Intereses totales generados**: el crecimiento que procede de la capitalización.
- **En dinero de hoy**: el saldo futuro dividido por la inflación acumulada, para que puedas compararlo con los precios actuales.

## La fórmula del interés compuesto

Para un único depósito sin aportaciones posteriores, la fórmula clásica es:

> **A = P × (1 + r / n)<sup>n × t</sup>**

| Símbolo | Significado | Ejemplo |
| --- | --- | --- |
| A | Cantidad final | ? |
| P | Capital inicial | 10.000 € |
| r | Tipo de interés anual (decimal) | 0,05 |
| n | Periodos de capitalización al año | 12 (mensual) |
| t | Años | 10 |

Así, 10.000 € al 5 % con capitalización mensual durante 10 años crecen hasta unos **16.470 €**, de los que 6.470 € son intereses.

Si además añades dinero cada mes, cada aportación se capitaliza durante un tiempo distinto. El valor futuro de una aportación mensual periódica *C* a un tipo mensual *i* durante *N* meses es:

> **VF = C × ((1 + i)<sup>N</sup> − 1) / i**

La calculadora suma ambas partes, por eso también puede tener en cuenta los aumentos de las aportaciones y la inflación, que no caben en una única fórmula sencilla.

## Un ejemplo práctico

Supón que empiezas con **10.000 €**, añades **500 € al mes** y obtienes un **7 % anual** durante **20 años**:

| Después de | Has aportado | Intereses generados | Saldo |
| --- | --- | --- | --- |
| 5 años | 40.000 € | unos 10.000 € | unos 50.000 € |
| 10 años | 70.000 € | unos 36.600 € | unos 106.600 € |
| 20 años | 130.000 € | unos 171.000 € | unos 301.000 € |

En los primeros cinco años, la mayor parte del saldo es tu propio dinero. En el año 20, los intereses ya han generado más de lo que aportaste en total. Esa es la lección clave del interés compuesto: **el tiempo invertido hace el trabajo pesado**, así que empezar antes suele ser mejor que ahorrar más después.

## Comparación de frecuencias de capitalización

La frecuencia con la que se añaden los intereses marca una pequeña diferencia. Estos son 10.000 € a un tipo nominal del 5 % durante 10 años:

| Capitalización | Tipo efectivo anual | Saldo tras 10 años |
| --- | --- | --- |
| Anual | 5,000 % | 16.289 € |
| Trimestral | 5,095 % | 16.436 € |
| Mensual | 5,116 % | 16.470 € |
| Diaria | 5,127 % | 16.487 € |

Al comparar cuentas de ahorro, fíjate en la **TAE** (tasa anual equivalente): ya incluye el efecto de la capitalización, así que puedes comparar bancos directamente.

## La regla del 72

Una forma rápida de estimar cuánto tarda el dinero en duplicarse: divide 72 entre el tipo anual. Al 6 %, el dinero se duplica en unos 72 ÷ 6 = **12 años**; al 9 %, en unos **8 años**. La calculadora muestra el tiempo exacto de duplicación debajo de los resultados.

## Consejos para que el interés compuesto trabaje a tu favor

- **Empieza pronto.** Diez años más pueden importar más que duplicar tu aportación mensual.
- **Automatiza las aportaciones.** Una transferencia mensual fija mantiene la bola de nieve creciendo incluso cuando los mercados bajan.
- **Mantén las comisiones bajas.** Una comisión anual del 1 % sobre una rentabilidad del 7 % se come aproximadamente una cuarta parte de tu saldo final en 30 años.
- **Reinvierte dividendos e intereses.** Si los retiras, la capitalización se detiene.
- **Evita las deudas caras.** El interés compuesto juega en tu contra en tarjetas de crédito con TAE del 20 % o más: saldarlas suele ser la mejor «inversión» posible.

## Limitaciones

La rentabilidad real de las inversiones no es constante: unos años sube un 20 % y otros baja un 20 %. Un tipo fijo muestra una trayectoria media suave, no lo que ocurrirá en realidad. La calculadora tampoco tiene en cuenta impuestos, comisiones ni retiradas. Úsala para entender la forma del crecimiento y comparar escenarios, no como una previsión.
