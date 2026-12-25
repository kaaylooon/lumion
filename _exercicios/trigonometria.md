---
layout: exercicio
title: "Trigonometria"
disciplina: "Matemática"
tema: "Trigonometria"
nivel: "Ensino Médio"
mathjax: true
---

## Exercício 1

Um cabo de aço reto de $10\text{ m}$ de comprimento está preso do topo $D$ de um poste vertical $CD$ até um ponto $A$ no solo plano, conforme o esquema abaixo. Sabendo que o cabo forma um ângulo de $30^\circ$ com o solo no ponto $A$, determine a altura $h$ do poste.


<details>
<summary>Ver resolução</summary>

No triângulo retângulo $ACD$, a altura $h$ é o cateto oposto ao ângulo de $30^\circ$ e o cabo de $10\text{ m}$ é a hipotenusa:
$$ \sin(30^\circ) = \frac{h}{10} $$
Como $\sin(30^\circ) = \frac{1}{2}$, temos:
$$ \frac{1}{2} = \frac{h}{10} \implies h = 5\text{ m} $$
Portanto, a altura do poste é $5\text{ m}$.

</details>

## Exercício 2

Sabendo que um ângulo agudo $\alpha$ satisfaz $\cos \alpha = \frac{4}{5}$, determine os valores de $\sin \alpha$ e de $\tan \alpha$.

<details>
<summary>Ver resolução</summary>

Pela Relação Fundamental da Trigonometria, $\sin^2 \alpha + \cos^2 \alpha = 1$:
$$ \sin^2 \alpha + \left(\frac{4}{5}\right)^2 = 1 \implies \sin^2 \alpha = 1 - \frac{16}{25} = \frac{9}{25} $$
Como $\alpha$ é um ângulo agudo, $\sin \alpha > 0$, logo $\sin \alpha = \frac{3}{5}$.  
A tangente é dada pela razão entre o seno e o cosseno:
$$ \tan \alpha = \frac{\sin \alpha}{\cos \alpha} = \frac{3/5}{4/5} = \frac{3}{4} $$

</details>

## Exercício 3

Um ponto desloca-se sobre uma circunferência de raio $r = 6\text{ cm}$, descrevendo um arco correspondente a um ângulo central de $120^\circ$. Calcule o comprimento desse arco em centímetros.

<details>
<summary>Ver resolução</summary>

Convertendo o ângulo central de graus para radianos:
$$ \theta = 120^\circ \cdot \frac{\pi}{180^\circ} = \frac{2\pi}{3}\text{ rad} $$
O comprimento $s$ do arco é dado por $s = r \cdot \theta$:
$$ s = 6 \cdot \frac{2\pi}{3} = 4\pi\text{ cm} $$
Portanto, o comprimento do arco é $4\pi\text{ cm}$.

</details>

## Exercício 4

Em um triângulo $ABC$, os ângulos internos nos vértices $A$ e $B$ medem, respectivamente, $45^\circ$ e $60^\circ$. Sabendo que o lado $a$ (oposto ao ângulo $A$) mede $8\text{ cm}$, determine a medida do lado $b$ (oposto ao ângulo $B$).

<details>
<summary>Ver resolução</summary>

Pela Lei dos Senos, em qualquer triângulo $ABC$:
$$ \frac{a}{\sin A} = \frac{b}{\sin B} $$
Substituindo os valores conhecidos ($a = 8$, $A = 45^\circ$ e $B = 60^\circ$):
$$ \frac{8}{\sin 45^\circ} = \frac{b}{\sin 60^\circ} \implies \frac{8}{\frac{\sqrt{2}}{2}} = \frac{b}{\frac{\sqrt{3}}{2}} \implies b = \frac{8\sqrt{3}}{\sqrt{2}} = 4\sqrt{6}\text{ cm} $$
A medida do lado $b$ é $4\sqrt{6}\text{ cm}$.

</details>

## Exercício 5

Dois lados adjacentes de um terreno triangular medem $5\text{ m}$ e $8\text{ m}$, e o ângulo formado entre eles é de $60^\circ$. Calcule a medida do terceiro lado desse terreno.

<details>
<summary>Ver resolução</summary>

Pela Lei dos Cossenos, chamando o terceiro lado de $c$:
$$ c^2 = a^2 + b^2 - 2ab \cdot \cos \theta $$
Substituindo $a = 5$, $b = 8$ e $\theta = 60^\circ$:
$$ c^2 = 5^2 + 8^2 - 2(5)(8)\cos 60^\circ = 25 + 64 - 80 \cdot \frac{1}{2} = 49 $$
$$ c = \sqrt{49} = 7\text{ m} $$
Portanto, o terceiro lado mede $7\text{ m}$.

</details>

## Exercício 6

Simplifique a expressão trigonométrica $E(x) = \frac{\sin x}{1 + \cos x} + \frac{1 + \cos x}{\sin x}$, para todo $x$ onde a expressão esteja definida.

<details>
<summary>Ver resolução</summary>

Obtendo o denominador comum e somando as frações:
$$ E(x) = \frac{\sin^2 x + (1 + \cos x)^2}{\sin x (1 + \cos x)} $$
Expandindo o numerador, sabendo que $\sin^2 x + \cos^2 x = 1$:
$$ \sin^2 x + 1 + 2\cos x + \cos^2 x = 2 + 2\cos x = 2(1 + \cos x) $$
Substituindo na expressão:
$$ E(x) = \frac{2(1 + \cos x)}{\sin x (1 + \cos x)} = \frac{2}{\sin x} $$

</details>

## Exercício 7

Determine todas as soluções da equação trigonométrica $2\sin^2 x - \sin x - 1 = 0$ no intervalo $0 \le x < 2\pi$.

<details>
<summary>Ver resolução</summary>

Fazendo a mudança de variável $y = \sin x$, obtemos a equação $2y^2 - y - 1 = 0$, cujas raízes são $y = 1$ e $y = -\frac{1}{2}$.  
Para $\sin x = 1$ no intervalo $[0, 2\pi)$, temos $x = \frac{\pi}{2}$.  
Para $\sin x = -\frac{1}{2}$ no intervalo $[0, 2\pi)$, no 3º e 4º quadrantes: $x = \pi + \frac{\pi}{6} = \frac{7\pi}{6}$ e $x = 2\pi - \frac{\pi}{6} = \frac{11\pi}{6}$.  
O conjunto solução é $S = \left\{\frac{\pi}{2}, \frac{7\pi}{6}, \frac{11\pi}{6}\right\}$.

</details>

## Exercício 8

A altura $h(t)$ da maré em um porto, em metros, é dada por $h(t) = 4 + 3\cos\left(\frac{\pi t}{6}\right)$, onde $t$ é o tempo em horas a partir da meia-noite. Determine o período dessa função e a altura máxima atingida pela maré.

<details>
<summary>Ver resolução</summary>

O período $T$ de uma função cosseno da forma $f(t) = A + B\cos(Ct)$ é dado por $T = \frac{2\pi}{|C|}$.  
Com $C = \frac{\pi}{6}$, temos $T = \frac{2\pi}{\pi/6} = 12\text{ horas}$.  
Como o valor máximo de $\cos\left(\frac{\pi t}{6}\right)$ é $1$, a altura máxima é $h_{\text{máx}} = 4 + 3(1) = 7\text{ m}$.

</details>

## Exercício 9

Sabendo que $\alpha$ e $\beta$ são ângulos agudos tais que $\tan \alpha = \frac{1}{2}$ e $\tan \beta = \frac{1}{3}$, demonstre que $\alpha + \beta = 45^\circ$.

<details>
<summary>Ver resolução</summary>

Utilizamos a fórmula da tangente da soma de dois arcos:
$$ \tan(\alpha + \beta) = \frac{\tan \alpha + \tan \beta}{1 - \tan \alpha \cdot \tan \beta} $$
Substituindo os valores conhecidos:
$$ \tan(\alpha + \beta) = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \left(\frac{1}{2}\right)\left(\frac{1}{3}\right)} = \frac{\frac{5}{6}}{1 - \frac{1}{6}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1 $$
Como $\alpha$ e $\beta$ são agudos ($0 < \alpha + \beta < 180^\circ$), o único ângulo nesse intervalo com tangente igual a $1$ é $45^\circ$. Logo, $\alpha + \beta = 45^\circ$.

</details>

## Exercício 10

Um observador no solo avista o topo $D$ de uma torre de altura $h$ sob um ângulo de elevação de $30^\circ$ a partir do ponto $A$. Caminhando $40\text{ m}$ em linha reta em direção à base $C$ da torre sobre o solo horizontal até o ponto $B$, ele passa a ver o topo $D$ sob um ângulo de elevação de $60^\circ$. O esquema geométrico é dado por:

Determine a altura $h$ da torre.

<details>
<summary>Ver resolução</summary>

Sejam $h$ a altura $CD$ da torre e $x$ a distância $BC$.  
No triângulo $BCD$: $\tan(60^\circ) = \frac{h}{x} \implies \sqrt{3} = \frac{h}{x} \implies x = \frac{h}{\sqrt{3}}$.  
No triângulo $ACD$: $\tan(30^\circ) = \frac{h}{x + 40} \implies \frac{\sqrt{3}}{3} = \frac{h}{\frac{h}{\sqrt{3}} + 40}$.  
Multiplicando em cruz:
$$ \frac{\sqrt{3}}{3}\left(\frac{h}{\sqrt{3}} + 40\right) = h \implies \frac{h}{3} + \frac{40\sqrt{3}}{3} = h \implies \frac{2h}{3} = \frac{40\sqrt{3}}{3} \implies h = 20\sqrt{3}\text{ m} $$

</details>
