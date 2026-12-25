---
layout: exercicio
title: "Potenciação"
disciplina: "Matemática"
tema: "Potenciação"
nivel: "Ensino Médio"
mathjax: true
---

## Exercício 1

Simplifique a expressão $E = \frac{2^5 \cdot 2^8}{(2^3)^4}$ e determine o seu valor numérico.

<details>
<summary>Ver resolução</summary>

Aplicando as propriedades das potências de mesma base: no numerador, $2^5 \cdot 2^8 = 2^{5+8} = 2^{13}$.  
No denominador, $(2^3)^4 = 2^{3 \cdot 4} = 2^{12}$.  
Dividindo as potências: $E = \frac{2^{13}}{2^{12}} = 2^{13 - 12} = 2^1 = 2$.

</details>

## Exercício 2

Uma colônia de bactérias dobra de população a cada hora. Se inicialmente existem $10^3$ bactérias nessa colônia, qual será o número total de bactérias após $5$ horas?

<details>
<summary>Ver resolução</summary>

Como a população dobra a cada hora, após $t = 5$ horas a população inicial é multiplicada por $2^5$.  
O número total de bactérias $N$ será:  
$$N = 10^3 \cdot 2^5 = 1000 \cdot 32 = 32.000$$  
Em notação científica, temos $N = 3,2 \cdot 10^4$ bactérias.

</details>

## Exercício 3

Calcule o valor numérico da expressão $A = 27^{\frac{2}{3}} + \left(\frac{1}{2}\right)^{-3}$.

<details>
<summary>Ver resolução</summary>

Escrevendo $27$ como $3^3$: $27^{\frac{2}{3}} = (3^3)^{\frac{2}{3}} = 3^{3 \cdot \frac{2}{3}} = 3^2 = 9$.  
Para o segundo termo, inverter a base elimina o expoente negativo: $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$.  
Portanto, $A = 9 + 8 = 17$.

</details>

## Exercício 4

Simplifique a expressão $y = \frac{10^n \cdot 25^{n+1}}{50^n}$, com $n \in \mathbb{N}$.

<details>
<summary>Ver resolução</summary>

Fatorando as bases em fatores primos ($2$ e $5$):  
$$10^n = (2 \cdot 5)^n = 2^n \cdot 5^n$$  
$$25^{n+1} = (5^2)^{n+1} = 5^{2n+2}$$  
$$50^n = (2 \cdot 5^2)^n = 2^n \cdot 5^{2n}$$  
Substituindo na expressão:  
$$y = \frac{2^n \cdot 5^n \cdot 5^{2n+2}}{2^n \cdot 5^{2n}} = \frac{2^n \cdot 5^{3n+2}}{2^n \cdot 5^{2n}} = 5^{(3n+2) - 2n} = 5^{n+2}$$

</details>

## Exercício 5

Determine a solução real da equação $8^{x - 1} = \left(\frac{1}{4}\right)^{2x + 1}$.

<details>
<summary>Ver resolução</summary>

Escrevendo ambos os lados na mesma base $2$:  
$$8^{x-1} = (2^3)^{x-1} = 2^{3x - 3}$$  
$$\left(\frac{1}{4}\right)^{2x+1} = (2^{-2})^{2x+1} = 2^{-4x - 2}$$  
Igualando os expoentes:  
$$3x - 3 = -4x - 2 \implies 7x = 1 \implies x = \frac{1}{7}$$

</details>

## Exercício 6

Ordene os números $a = 2^{60}$, $b = 3^{40}$ e $c = 5^{20}$ em ordem crescente.

<details>
<summary>Ver resolução</summary>

Escrevendo todas as potências com o mesmo expoente $20$:  
$$a = 2^{60} = (2^3)^{20} = 8^{20}$$  
$$b = 3^{40} = (3^2)^{20} = 9^{20}$$  
$$c = 5^{20}$$  
Comparando as bases já que os expoentes são iguais e positivos ($5 < 8 < 9$):  
$$5^{20} < 8^{20} < 9^{20} \implies c < a < b$$

</details>

## Exercício 7

Prove que, para todo número real $x$, vale a identidade $\frac{2^{x+2} + 2^{x+1} + 2^x}{2^{x+1} - 2^x} = 7$.

<details>
<summary>Ver resolução</summary>

Colocando $2^x$ em evidência no numerador e no denominador:  
Numerador: $2^{x+2} + 2^{x+1} + 2^x = 2^x(2^2 + 2^1 + 1) = 2^x(4 + 2 + 1) = 7 \cdot 2^x$.  
Denominador: $2^{x+1} - 2^x = 2^x(2^1 - 1) = 1 \cdot 2^x$.  
Simplificando por $2^x \neq 0$:  
$$\frac{7 \cdot 2^x}{1 \cdot 2^x} = 7$$  
Fica provada a identidade.

</details>

## Exercício 8

Uma substância radioativa se desintegra de modo que sua massa $M(t)$, em gramas, após $t$ anos, é dada por $M(t) = M_0 \cdot 2^{-\frac{t}{10}}$, onde $M_0$ é a massa inicial. Se a massa inicial era de $800\text{ g}$, determine a massa restante após $30\text{ anos}$.

<details>
<summary>Ver resolução</summary>

Substituindo $M_0 = 800$ e $t = 30$ na função dada:  
$$M(30) = 800 \cdot 2^{-\frac{30}{10}} = 800 \cdot 2^{-3}$$  
Como $2^{-3} = \frac{1}{2^3} = \frac{1}{8}$:  
$$M(30) = 800 \cdot \frac{1}{8} = 100\text{ g}$$  
A massa restante é de $100\text{ g}$.

</details>

## Exercício 9

Sabendo que $a + a^{-1} = 3$, determine o valor exato de $a^3 + a^{-3}$.

<details>
<summary>Ver resolução</summary>

Elevando a igualdade dada ao cubo:  
$$(a + a^{-1})^3 = 3^3 = 27$$  
Desenvolvendo pelo produto notável $(x+y)^3 = x^3 + y^3 + 3xy(x+y)$:  
$$a^3 + (a^{-1})^3 + 3 \cdot a \cdot a^{-1} \cdot (a + a^{-1}) = 27$$  
Como $a \cdot a^{-1} = a^0 = 1$ e $a + a^{-1} = 3$:  
$$a^3 + a^{-3} + 3(1)(3) = 27 \implies a^3 + a^{-3} + 9 = 27 \implies a^3 + a^{-3} = 18$$

</details>

## Exercício 10

Determine a soma das raízes da equação $4^x - 5 \cdot 2^x + 4 = 0$.

<details>
<summary>Ver resolução</summary>

Reescrevendo $4^x$ como $(2^x)^2$, fazemos a substituição de variável $y = 2^x$, com $y > 0$:  
$$y^2 - 5y + 4 = 0$$  
Fatorando a equação do 2º grau: $(y - 1)(y - 4) = 0 \implies y = 1$ ou $y = 4$.  
Voltando para a variável $x$:  
Se $2^x = 1 \implies x_1 = 0$.  
Se $2^x = 4 \implies 2^x = 2^2 \implies x_2 = 2$.  
A soma das raízes é $x_1 + x_2 = 0 + 2 = 2$.

</details>

## Exercício 11

Simplifique a expressão:

$$
E=\frac{(-3)^5\cdot(-3)^{-2}}{(-3)^{-1}}
$$

Determine seu valor numérico e explique como os expoentes negativos interferem no resultado.

<details>
<summary>Ver resolução</summary>

Aplicamos a propriedade do produto de potências de mesma base:

$$
(-3)^5\cdot(-3)^{-2}=(-3)^{5-2}
$$

Agora, dividimos as potências:

$$
E=(-3)^{5-2-(-1)}
$$

$$
E=(-3)^4
$$

Portanto:

$$
\boxed{E=81}
$$

**Ideia essencial:** os expoentes negativos não alteram a base, mas representam o inverso da potência correspondente:

$$
a^{-n}=\frac{1}{a^n},\quad a\neq0
$$

</details>

## Exercício 12

Considere $a,b\in\mathbb{R}\setminus\{0\}$. Simplifique a expressão:

$$
E=\frac{(a^{-2}b^3)^2}{a^{-1}b^{-4}}
$$

Apresente o resultado utilizando apenas expoentes positivos.

<details>
<summary>Ver resolução</summary>

Primeiramente, aplicamos a potência de um produto e a potência de uma potência:

$$
(a^{-2}b^3)^2=a^{-4}b^6
$$

Substituindo:

$$
E=\frac{a^{-4}b^6}{a^{-1}b^{-4}}
$$

Aplicando a propriedade do quociente:

$$
E=a^{-4-(-1)}b^{6-(-4)}
$$

$$
E=a^{-3}b^{10}
$$

Escrevendo com expoentes positivos:

$$
\boxed{E=\frac{b^{10}}{a^3}}
$$

**Ideia essencial:** as propriedades operatórias dos expoentes permitem transformar expressões algébricas complexas em produtos e quocientes de potências mais simples.

</details>

## Exercício 13

Calcule o valor exato da expressão:

$$
A=64^{\frac23}+81^{\frac34}-32^{\frac25}
$$

Explique a relação entre expoentes fracionários e radiciação.

<details>
<summary>Ver resolução</summary>

Utilizamos a propriedade:

$$
a^{\frac mn}=\sqrt[n]{a^m}
$$

Para o primeiro termo:

$$
64^{\frac23}=(\sqrt[3]{64})^2
$$

$$
=4^2=16
$$

Para o segundo termo:

$$
81^{\frac34}=(\sqrt[4]{81})^3
$$

$$
=3^3=27
$$

Para o terceiro termo:

$$
32^{\frac25}=(\sqrt[5]{32})^2
$$

$$
=2^2=4
$$

Portanto:

$$
A=16+27-4
$$

$$
\boxed{A=39}
$$

**Ideia essencial:** o denominador do expoente fracionário representa o índice da raiz, enquanto o numerador representa a potência.

</details>

## Exercício 14

Determine quais das expressões abaixo possuem valor real e calcule aquelas que estiverem definidas em $\mathbb{R}$:

a) $(-8)^{\frac23}$.

b) $(-32)^{\frac35}$.

c) $(-16)^{\frac12}$.

d) $(-27)^{\frac13}$.

<details>
<summary>Ver resolução</summary>

A existência de uma potência de expoente racional depende, entre outros fatores, da natureza da base e do denominador do expoente.

Quando uma potência é escrita na forma:

$$
a^{\frac mn}=\sqrt[n]{a^m}
$$

uma base negativa pode ser utilizada em uma raiz de índice ímpar, mas não em uma raiz de índice par, considerando os números reais.

**a)**

$$
(-8)^{\frac23}=(\sqrt[3]{-8})^2
$$

$$
=(-2)^2=4
$$

**b)**

$$
(-32)^{\frac35}=(\sqrt[5]{-32})^3
$$

$$
=(-2)^3=-8
$$

**c)**

$$
(-16)^{\frac12}=\sqrt{-16}
$$

Não existe raiz quadrada real de um número negativo.

**d)**

$$
(-27)^{\frac13}=\sqrt[3]{-27}=-3
$$

Portanto:

- a) $4$.
- b) $-8$.
- c) Não possui valor real.
- d) $-3$.

**Ideia essencial:** diferentemente das raízes de índice ímpar, as raízes reais de índice par exigem radicando não negativo.

</details>

## Exercício 15

Sabendo que:

$$
2^x=3
$$

determine o valor exato da expressão:

$$
E=\frac{4^x+2^{x+2}}{2^{x+1}}
$$

Não determine o valor de $x$.

<details>
<summary>Ver resolução</summary>

A ideia é utilizar diretamente a informação fornecida.

Primeiramente:

$$
4^x=(2^x)^2=3^2=9
$$

Além disso:

$$
2^{x+2}=2^x\cdot2^2=3\cdot4=12
$$

E:

$$
2^{x+1}=2^x\cdot2=6
$$

Substituindo:

$$
E=\frac{9+12}{6}
$$

$$
E=\frac{21}{6}
$$

Portanto:

$$
\boxed{E=\frac72}
$$

**Ideia essencial:** nem sempre é necessário determinar a variável desconhecida. Muitas expressões podem ser calculadas diretamente a partir das relações entre potências.

</details>

## Exercício 16

Resolva, em $\mathbb{R}$, a equação exponencial:

$$
9^x-4\cdot3^x+3=0
$$

<details>
<summary>Ver resolução</summary>

Observe que:

$$
9^x=(3^2)^x=(3^x)^2
$$

Podemos realizar a substituição:

$$
t=3^x
$$

Como uma potência de base positiva é sempre positiva:

$$
t>0
$$

A equação torna-se:

$$
t^2-4t+3=0
$$

Fatorando:

$$
(t-1)(t-3)=0
$$

Portanto:

$$
t=1\quad\text{ou}\quad t=3
$$

Retornando à variável original:

**Primeira possibilidade:**

$$
3^x=1\implies x=0
$$

**Segunda possibilidade:**

$$
3^x=3\implies x=1
$$

Logo:

$$
\boxed{S=\{0,1\}}
$$

**Ideia essencial:** quando uma equação exponencial apresenta potências que podem ser escritas em função de uma mesma potência, uma substituição algébrica pode transformá-la em uma equação polinomial.

</details>

## Exercício 17

Determine o conjunto solução da equação:

$$
\left(\frac14\right)^x=8^{1-x}
$$

<details>
<summary>Ver resolução</summary>

Escrevemos as duas expressões na base $2$:

$$
\left(2^{-2}\right)^x=(2^3)^{1-x}
$$

Aplicando a potência de uma potência:

$$
2^{-2x}=2^{3-3x}
$$

Como as bases são iguais e positivas, podemos igualar os expoentes:

$$
-2x=3-3x
$$

$$
x=3
$$

Portanto:

$$
\boxed{S=\{3\}}
$$

**Ideia essencial:** para resolver equações exponenciais, procure inicialmente representar os dois membros utilizando uma base comum.

</details>

## Exercício 18

Resolva a equação:

$$
2^x+2^{-x}=\frac52
$$

<details>
<summary>Ver resolução</summary>

Observe que:

$$
2^{-x}=\frac{1}{2^x}
$$

Fazemos a substituição:

$$
t=2^x,\quad t>0
$$

A equação fica:

$$
t+\frac1t=\frac52
$$

Multiplicando por $2t$:

$$
2t^2-5t+2=0
$$

Fatorando:

$$
(2t-1)(t-2)=0
$$

Assim:

$$
t=\frac12\quad\text{ou}\quad t=2
$$

Voltando à variável original:

$$
2^x=\frac12\implies x=-1
$$

$$
2^x=2\implies x=1
$$

Portanto:

$$
\boxed{S=\{-1,1\}}
$$

**Ideia essencial:** expressões contendo simultaneamente $a^x$ e $a^{-x}$ podem ser transformadas em equações algébricas por meio de uma substituição positiva.

</details>

## Exercício 19

Resolva a inequação exponencial:

$$
\left(\frac13\right)^{2x-1}\geq27
$$

<details>
<summary>Ver resolução</summary>

Primeiramente, escrevemos os dois membros na base $3$:

$$
(3^{-1})^{2x-1}\geq3^3
$$

$$
3^{-2x+1}\geq3^3
$$

Como a base $3$ é maior que $1$, a função exponencial é crescente. Portanto, podemos comparar os expoentes preservando o sentido da desigualdade:

$$
-2x+1\geq3
$$

$$
-2x\geq2
$$

Ao dividir por $-2$, invertemos o sentido da desigualdade:

$$
x\leq-1
$$

Logo:

$$
\boxed{S=(-\infty,-1]}
$$

**Ideia essencial:** em inequações exponenciais, é fundamental observar se a base é maior ou menor que $1$.

Se $a>1$, a função exponencial é crescente.

Se $0<a<1$, a função exponencial é decrescente.

</details>

## Exercício 20

Sabendo que:

$$
a+\frac1a=4,\quad a\neq0
$$

determine o valor exato de:

a) $a^2+\frac1{a^2}$.

b) $a^4+\frac1{a^4}$.

c) $a^6+\frac1{a^6}$.

<details>
<summary>Ver resolução</summary>

**a) Determinação da soma dos quadrados**

Elevamos a igualdade inicial ao quadrado:

$$
\left(a+\frac1a\right)^2=4^2
$$

Desenvolvendo:

$$
a^2+2+\frac1{a^2}=16
$$

Logo:

$$
\boxed{a^2+\frac1{a^2}=14}
$$

**b) Determinação da soma das quartas potências**

Elevamos a igualdade anterior ao quadrado:

$$
\left(a^2+\frac1{a^2}\right)^2=14^2
$$

$$
a^4+2+\frac1{a^4}=196
$$

Portanto:

$$
\boxed{a^4+\frac1{a^4}=194}
$$

**c) Determinação da soma das sextas potências**

Observe a identidade:

$$
\left(a^2+\frac1{a^2}\right)
\left(a^4+\frac1{a^4}\right)
=
a^6+a^{-6}+a^2+a^{-2}
$$

Substituindo os resultados anteriores:

$$
14\cdot194=a^6+a^{-6}+14
$$

$$
2716=a^6+a^{-6}+14
$$

Assim:

$$
\boxed{a^6+\frac1{a^6}=2702}
$$

**Ideia essencial:** identidades algébricas permitem determinar potências elevadas a partir de relações envolvendo potências menores, evitando cálculos diretos desnecessários.

</details>

## Exercício 21

Simplifique a expressão:

$$
E=\sqrt{180}-\sqrt{80}+\sqrt{45}
$$

Apresente o resultado na forma $a\sqrt b$, em que $b$ não possui fatores quadrados perfeitos maiores que $1$.

<details>
<summary>Ver resolução</summary>

Decompomos os radicandos em produtos que contenham quadrados perfeitos:

$$
\sqrt{180}=\sqrt{36\cdot5}=6\sqrt5
$$

$$
\sqrt{80}=\sqrt{16\cdot5}=4\sqrt5
$$

$$
\sqrt{45}=\sqrt{9\cdot5}=3\sqrt5
$$

Substituindo:

$$
E=6\sqrt5-4\sqrt5+3\sqrt5
$$

Somando os coeficientes:

$$
E=(6-4+3)\sqrt5
$$

Portanto:

$$
\boxed{E=5\sqrt5}
$$

**Ideia essencial:** somente radicais semelhantes podem ser somados ou subtraídos diretamente. Para isso, devem possuir o mesmo índice e o mesmo radicando após a simplificação.

</details>

## Exercício 22

Simplifique a expressão:

$$
E=2\sqrt{12}-3\sqrt{27}+\sqrt{75}
$$

Em seguida, explique por que não é correto operar diretamente com os radicandos.

<details>
<summary>Ver resolução</summary>

Simplificamos individualmente os radicais:

$$
\sqrt{12}=\sqrt{4\cdot3}=2\sqrt3
$$

$$
\sqrt{27}=\sqrt{9\cdot3}=3\sqrt3
$$

$$
\sqrt{75}=\sqrt{25\cdot3}=5\sqrt3
$$

Substituindo:

$$
E=2(2\sqrt3)-3(3\sqrt3)+5\sqrt3
$$

$$
E=4\sqrt3-9\sqrt3+5\sqrt3
$$

$$
E=(4-9+5)\sqrt3
$$

Portanto:

$$
\boxed{E=0}
$$

Não seria correto realizar diretamente operações como:

$$
\sqrt{12}-\sqrt{27}\neq\sqrt{12-27}
$$

A radiciação não é distributiva em relação à adição ou à subtração.

**Ideia essencial:** simplifique os radicais antes de realizar operações entre eles.

</details>

## Exercício 23

Calcule e simplifique a expressão:

$$
E=\frac{\sqrt{18}\cdot\sqrt8}{\sqrt{12}}
$$

Resolva utilizando duas estratégias diferentes.

<details>
<summary>Ver resolução</summary>

**Primeira estratégia: simplificação individual**

Podemos escrever:

$$
\sqrt{18}=3\sqrt2
$$

$$
\sqrt8=2\sqrt2
$$

$$
\sqrt{12}=2\sqrt3
$$

Substituindo:

$$
E=\frac{3\sqrt2\cdot2\sqrt2}{2\sqrt3}
$$

$$
E=\frac{12}{2\sqrt3}
$$

$$
E=\frac6{\sqrt3}
$$

Racionalizando:

$$
E=\frac{6\sqrt3}{3}
$$

$$
\boxed{E=2\sqrt3}
$$

**Segunda estratégia: propriedade do produto e quociente**

Como os radicandos são não negativos:

$$
E=\sqrt{\frac{18\cdot8}{12}}
$$

$$
E=\sqrt{12}
$$

$$
\boxed{E=2\sqrt3}
$$

**Ideia essencial:** as propriedades do produto e do quociente de radicais podem simplificar significativamente os cálculos, desde que as condições de existência sejam respeitadas.

</details>

## Exercício 24

Considere a função:

$$
f(x)=\sqrt{(x-2)^2}+\sqrt{(x+1)^2}
$$

Determine:

a) Uma expressão equivalente envolvendo módulos.

b) O valor mínimo da função.

c) Todos os valores de $x$ para os quais o mínimo é atingido.

d) O conjunto imagem.

<details>
<summary>Ver resolução</summary>

**a) Simplificação**

Utilizamos a propriedade:

$$
\sqrt{x^2}=|x|
$$

Assim:

$$
f(x)=|x-2|+|x+1|
$$

**b) Valor mínimo**

A expressão representa a soma das distâncias de $x$ aos pontos $2$ e $-1$ da reta real.

Pela desigualdade triangular:

$$
|x-2|+|x+1|\geq|2-(-1)|
$$

Portanto:

$$
f(x)\geq3
$$

**c) Condição de igualdade**

A igualdade ocorre quando $x$ está entre os pontos $-1$ e $2$, inclusive:

$$
-1\leq x\leq2
$$

Logo, o valor mínimo é $3$.

**d) Imagem**

Para $x<-1$:

$$
f(x)=2-x-x-1=1-2x
$$

Para $-1\leq x\leq2$:

$$
f(x)=2-x+x+1=3
$$

Para $x>2$:

$$
f(x)=x-2+x+1=2x-1
$$

Assim, os valores possíveis são todos os reais maiores ou iguais a $3$.

Portanto:

$$
\boxed{\operatorname{Im}(f)=[3,+\infty)}
$$

**Ideia essencial:** a raiz quadrada principal de um quadrado é o valor absoluto, e não simplesmente a variável original.

</details>

## Exercício 25

Simplifique a expressão:

$$
E=\sqrt{7+4\sqrt3}
$$

Escreva o resultado na forma:

$$
E=\sqrt a+\sqrt b
$$

em que $a$ e $b$ são inteiros positivos.

<details>
<summary>Ver resolução</summary>

Procuramos dois números positivos $a$ e $b$ tais que:

$$
\sqrt{7+4\sqrt3}=\sqrt a+\sqrt b
$$

Elevando os dois membros ao quadrado:

$$
7+4\sqrt3=a+b+2\sqrt{ab}
$$

Comparando as partes racionais e irracionais:

$$
a+b=7
$$

e

$$
2\sqrt{ab}=4\sqrt3
$$

Logo:

$$
ab=12
$$

Precisamos encontrar dois números cuja soma seja $7$ e cujo produto seja $12$.

Esses números são:

$$
a=4,\quad b=3
$$

Portanto:

$$
E=\sqrt4+\sqrt3
$$

Finalmente:

$$
\boxed{E=2+\sqrt3}
$$

Podemos conferir:

$$
(2+\sqrt3)^2=4+4\sqrt3+3
$$

$$
=7+4\sqrt3
$$

Como a raiz quadrada principal é não negativa, a igualdade está demonstrada.

**Ideia essencial:** radicais duplos podem ser simplificados procurando uma representação como soma de duas raízes quadradas.

</details>

## Exercício 26

Racionalize o denominador da expressão:

$$
E=\frac7{2\sqrt5}
$$

<details>
<summary>Ver resolução</summary>

Multiplicamos o numerador e o denominador por $\sqrt5$:

$$
E=\frac{7}{2\sqrt5}\cdot\frac{\sqrt5}{\sqrt5}
$$

$$
E=\frac{7\sqrt5}{2\sqrt{25}}
$$

$$
E=\frac{7\sqrt5}{2\cdot5}
$$

Portanto:

$$
\boxed{E=\frac{7\sqrt5}{10}}
$$

**Ideia essencial:** racionalizar o denominador significa transformá-lo em um número racional, sem alterar o valor da expressão.

</details>

## Exercício 27

Racionalize e simplifique:

$$
E=\frac5{\sqrt7-\sqrt2}
$$

Explique por que a expressão conjugada é utilizada nesse procedimento.

<details>
<summary>Ver resolução</summary>

Utilizamos o conjugado do denominador:

$$
\sqrt7+\sqrt2
$$

Multiplicamos o numerador e o denominador por essa expressão:

$$
E=
\frac5{\sqrt7-\sqrt2}
\cdot
\frac{\sqrt7+\sqrt2}{\sqrt7+\sqrt2}
$$

Aplicamos o produto da soma pela diferença:

$$
(a-b)(a+b)=a^2-b^2
$$

Assim:

$$
E=\frac{5(\sqrt7+\sqrt2)}{7-2}
$$

$$
E=\frac{5(\sqrt7+\sqrt2)}5
$$

Portanto:

$$
\boxed{E=\sqrt7+\sqrt2}
$$

O conjugado é utilizado porque seu produto com o denominador elimina os radicais por meio da diferença de dois quadrados.

</details>

## Exercício 28

Racionalize o denominador da expressão:

$$
E=\frac1{\sqrt[3]2}
$$

<details>
<summary>Ver resolução</summary>

Precisamos multiplicar o denominador por um fator que o transforme em um número inteiro.

Como:

$$
\sqrt[3]2\cdot\sqrt[3]4=\sqrt[3]8=2
$$

Multiplicamos o numerador e o denominador por $\sqrt[3]4$:

$$
E=
\frac1{\sqrt[3]2}
\cdot
\frac{\sqrt[3]4}{\sqrt[3]4}
$$

Assim:

$$
E=\frac{\sqrt[3]4}{\sqrt[3]8}
$$

Portanto:

$$
\boxed{E=\frac{\sqrt[3]4}{2}}
$$

**Ideia essencial:** na racionalização de raízes de índice $n$, devemos multiplicar por um fator que complete o radicando até produzir uma potência de expoente múltiplo de $n$.

</details>

## Exercício 29

Considere $a,b\in\mathbb{R}$. Simplifique:

$$
E=\sqrt{36a^2b^4}
$$

Justifique a necessidade de utilizar o módulo no resultado.

<details>
<summary>Ver resolução</summary>

Separando os fatores:

$$
E=\sqrt{36}\sqrt{a^2}\sqrt{b^4}
$$

Temos:

$$
\sqrt{36}=6
$$

$$
\sqrt{a^2}=|a|
$$

e:

$$
\sqrt{b^4}=b^2
$$

Portanto:

$$
\boxed{E=6|a|b^2}
$$

O módulo é necessário porque a raiz quadrada principal é sempre não negativa.

Por exemplo, se $a=-3$:

$$
\sqrt{a^2}=\sqrt9=3
$$

e não $-3$.

**Ideia essencial:**

$$
\boxed{\sqrt{x^2}=|x|}
$$

Essa propriedade é válida para todo número real $x$.

</details>

## Exercício 30

Resolva, em $\mathbb{R}$, a equação:

$$
\sqrt{2x+3}=x-1
$$

Justifique a exclusão de eventuais raízes obtidas durante o desenvolvimento.

<details>
<summary>Ver resolução</summary>

Inicialmente, devemos analisar o domínio.

Para a raiz existir:

$$
2x+3\geq0
$$

Além disso, como a raiz quadrada é não negativa, precisamos de:

$$
x-1\geq0
$$

Portanto:

$$
x\geq1
$$

Elevando os dois membros ao quadrado:

$$
2x+3=(x-1)^2
$$

$$
2x+3=x^2-2x+1
$$

Reorganizando:

$$
x^2-4x-2=0
$$

Aplicando Bhaskara:

$$
x=\frac{4\pm\sqrt{16+8}}2
$$

$$
x=\frac{4\pm\sqrt{24}}2
$$

$$
x=\frac{4\pm2\sqrt6}2
$$

Assim:

$$
x=2\pm\sqrt6
$$

Entretanto:

$$
2-\sqrt6<1
$$

Esse valor não pertence ao domínio determinado anteriormente e deve ser descartado.

A única solução é:

$$
\boxed{S=\{2+\sqrt6\}}
$$

**Ideia essencial:** elevar ambos os membros de uma equação irracional ao quadrado pode introduzir soluções estranhas. Sempre verifique as raízes encontradas na equação original.

</details>

## Exercício 31

Resolva a equação:

$$
\sqrt{x+4}+\sqrt x=4
$$

<details>
<summary>Ver resolução</summary>

Inicialmente, observamos que:

$$
x\geq0
$$

Isolamos um dos radicais:

$$
\sqrt{x+4}=4-\sqrt x
$$

Elevando ao quadrado:

$$
x+4=16-8\sqrt x+x
$$

Cancelando os termos $x$:

$$
4=16-8\sqrt x
$$

$$
8\sqrt x=12
$$

$$
\sqrt x=\frac32
$$

Elevando novamente ao quadrado:

$$
x=\frac94
$$

Verificando na equação original:

$$
\sqrt{\frac94+4}+\sqrt{\frac94}
$$

$$
=\sqrt{\frac{25}4}+\frac32
$$

$$
=\frac52+\frac32=4
$$

Portanto:

$$
\boxed{S=\left\{\frac94\right\}}
$$

**Ideia essencial:** em equações envolvendo a soma de radicais, isolar uma raiz antes de elevar ao quadrado pode eliminar termos e simplificar a resolução.

</details>

## Exercício 32

Resolva, considerando todos os números reais possíveis, a equação:

$$
x^{\frac23}=4
$$

Explique por que a equação possui duas soluções reais, diferentemente do que poderia ocorrer se o expoente fosse $\frac12$.

<details>
<summary>Ver resolução</summary>

Utilizamos a definição de expoente fracionário:

$$
x^{\frac23}=(\sqrt[3]x)^2
$$

Portanto:

$$
(\sqrt[3]x)^2=4
$$

Extraindo as possibilidades:

$$
\sqrt[3]x=\pm2
$$

Elevando ao cubo:

$$
x=(\pm2)^3
$$

Logo:

$$
\boxed{S=\{-8,8\}}
$$

A diferença em relação ao expoente $\frac12$ está no índice da raiz.

A raiz quadrada real de um número exige radicando não negativo. Já a raiz cúbica está definida para qualquer número real.

Assim, expoentes racionais cujo denominador reduzido é ímpar podem admitir bases negativas.

</details>

## Exercício 33

Determine o domínio real da função:

$$
f(x)=\sqrt{\frac{x-1}{x+2}}
$$

Apresente o resultado na notação de intervalos e justifique a exclusão dos pontos críticos.

<details>
<summary>Ver resolução</summary>

Para a função existir, precisamos de:

$$
\frac{x-1}{x+2}\geq0
$$

Além disso:

$$
x\neq-2
$$

Os pontos críticos são:

$$
x=1\quad\text{e}\quad x=-2
$$

Realizamos a análise de sinais:

- Para $x<-2$, numerador e denominador são negativos, produzindo uma fração positiva.
- Para $-2<x<1$, o numerador é negativo e o denominador é positivo, produzindo uma fração negativa.
- Para $x>1$, numerador e denominador são positivos, produzindo uma fração positiva.

O ponto $x=1$ pode ser incluído, pois torna o radicando igual a zero.

O ponto $x=-2$ deve ser excluído, pois anula o denominador.

Portanto:

$$
\boxed{D(f)=(-\infty,-2)\cup[1,+\infty)}
$$

**Ideia essencial:** funções envolvendo raízes de frações exigem a análise simultânea do sinal do numerador, do denominador e das restrições da raiz.

</details>

## Exercício 34

Considere a função:

$$
f(x)=\sqrt{x^2-5x+6}
$$

Determine:

a) O domínio.

b) O conjunto imagem.

c) Os valores de $x$ para os quais $f(x)=0$.

<details>
<summary>Ver resolução</summary>

**a) Domínio**

Para a raiz existir:

$$
x^2-5x+6\geq0
$$

Fatorando:

$$
(x-2)(x-3)\geq0
$$

Analisando os sinais, o produto é não negativo quando:

$$
x\leq2\quad\text{ou}\quad x\geq3
$$

Logo:

$$
\boxed{D(f)=(-\infty,2]\cup[3,+\infty)}
$$

**b) Imagem**

Como a função é uma raiz quadrada, temos necessariamente:

$$
f(x)\geq0
$$

Além disso, para qualquer $y\geq0$, podemos considerar:

$$
y=\sqrt{x^2-5x+6}
$$

Elevando ao quadrado:

$$
x^2-5x+6=y^2
$$

$$
x^2-5x+(6-y^2)=0
$$

O discriminante dessa equação é:

$$
\Delta=25-4(6-y^2)
$$

$$
\Delta=1+4y^2
$$

Como $y$ é real:

$$
\Delta>0
$$

Portanto, para qualquer $y\geq0$, existe pelo menos um valor real de $x$ que produz essa imagem.

Concluímos:

$$
\boxed{\operatorname{Im}(f)=[0,+\infty)}
$$

**c) Zeros**

A função será nula quando:

$$
x^2-5x+6=0
$$

$$
(x-2)(x-3)=0
$$

Assim:

$$
\boxed{x=2\quad\text{ou}\quad x=3}
$$

**Ideia essencial:** determinar o domínio de uma função com raiz exige analisar o radicando. Determinar sua imagem exige investigar quais valores não negativos podem ser efetivamente atingidos.

</details>

## Exercício 35

Sem utilizar aproximações decimais, compare:

$$
\sqrt2+\sqrt3
$$

e

$$
\sqrt{10}
$$

Determine qual expressão é maior e demonstre sua conclusão.

<details>
<summary>Ver resolução</summary>

Como ambas as expressões são positivas, podemos elevá-las ao quadrado sem alterar a relação de ordem.

Comparando os quadrados:

$$
(\sqrt2+\sqrt3)^2
$$

e:

$$
(\sqrt{10})^2
$$

Desenvolvendo:

$$
2+3+2\sqrt6
$$

e:

$$
10
$$

Portanto, precisamos comparar:

$$
5+2\sqrt6
$$

e:

$$
10
$$

Subtraindo $5$:

$$
2\sqrt6\quad\text{e}\quad5
$$

Ambos são positivos. Elevando novamente ao quadrado:

$$
24\quad\text{e}\quad25
$$

Como:

$$
24<25
$$

concluímos que:

$$
2\sqrt6<5
$$

Consequentemente:

$$
\boxed{\sqrt2+\sqrt3<\sqrt{10}}
$$

**Ideia essencial:** para comparar expressões irracionais positivas, elevar ambos os lados ao quadrado pode transformar uma comparação difícil em outra mais simples.

</details>

## Exercício 36

Resolva a inequação:

$$
\sqrt{x+1}>x-1
$$

Determine o conjunto solução.

<details>
<summary>Ver resolução</summary>

Primeiramente, a raiz exige:

$$
x+1\geq0
$$

$$
x\geq-1
$$

Agora, precisamos separar dois casos.

**Caso 1: $-1\leq x<1$.**

Nesse intervalo:

$$
x-1<0
$$

Por outro lado:

$$
\sqrt{x+1}\geq0
$$

Portanto, a desigualdade é automaticamente verdadeira para todos os valores desse intervalo.

**Caso 2: $x\geq1$.**

Agora os dois membros são não negativos. Podemos elevar ambos ao quadrado:

$$
x+1>(x-1)^2
$$

Desenvolvendo:

$$
x+1>x^2-2x+1
$$

$$
0>x^2-3x
$$

$$
x(x-3)<0
$$

O produto é negativo quando:

$$
0<x<3
$$

Intersectando com a condição $x\geq1$:

$$
1\leq x<3
$$

Unindo os dois casos:

$$
[-1,1)\cup[1,3)
$$

Portanto:

$$
\boxed{S=[-1,3)}
$$

**Ideia essencial:** antes de elevar uma desigualdade com raízes ao quadrado, é necessário verificar os sinais dos dois membros. A operação só preserva a desigualdade quando ambos são não negativos.

</details>

## Exercício 37

Um estudante afirmou que as seguintes propriedades são sempre verdadeiras:

a) $\sqrt{a+b}=\sqrt a+\sqrt b$.

b) $\sqrt{ab}=\sqrt a\cdot\sqrt b$.

c) $\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}$.

Analise criticamente cada afirmação. Demonstre quais são válidas e apresente contraexemplos para as falsas.

<details>
<summary>Ver resolução</summary>

**a) Falsa**

A raiz quadrada não é distributiva em relação à adição.

Podemos utilizar o contraexemplo $a=b=1$:

$$
\sqrt{1+1}=\sqrt2
$$

Entretanto:

$$
\sqrt1+\sqrt1=2
$$

Como:

$$
\sqrt2\neq2
$$

a propriedade é falsa.

**b) Verdadeira sob condições específicas**

Para $a,b\geq0$:

$$
\sqrt{ab}=\sqrt a\cdot\sqrt b
$$

Essa propriedade é válida porque o produto das raízes quadradas é não negativo e seu quadrado é igual a $ab$.

**c) Verdadeira sob condições específicas**

Para $a\geq0$ e $b>0$:

$$
\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}
$$

Essa propriedade também é válida nos números reais.

A condição $b>0$ é necessária porque o denominador não pode ser nulo e a expressão $\sqrt b$ precisa estar definida.

**Conclusão:**

- a) Falsa.
- b) Verdadeira para radicandos não negativos.
- c) Verdadeira para $a\geq0$ e $b>0$.

**Ideia essencial:** propriedades matemáticas devem ser acompanhadas de suas condições de validade. Uma igualdade que funciona em alguns exemplos não é necessariamente uma identidade.

</details>

## Exercício 38

Demonstre que $\sqrt2$ é irracional.

Utilize o método da demonstração por absurdo.

<details>
<summary>Ver resolução</summary>

Suponhamos, por absurdo, que $\sqrt2$ seja racional.

Então podemos escrever:

$$
\sqrt2=\frac pq
$$

em que $p,q\in\mathbb Z$, $q\neq0$, e a fração está na forma irredutível.

Elevando ao quadrado:

$$
2=\frac{p^2}{q^2}
$$

Multiplicando por $q^2$:

$$
p^2=2q^2
$$

Portanto, $p^2$ é par.

Como o quadrado de um número ímpar é ímpar, concluímos que $p$ também é par.

Assim, podemos escrever:

$$
p=2k
$$

Substituindo:

$$
(2k)^2=2q^2
$$

$$
4k^2=2q^2
$$

$$
q^2=2k^2
$$

Consequentemente, $q^2$ também é par, o que implica que $q$ é par.

Logo, tanto $p$ quanto $q$ são divisíveis por $2$.

Isso contradiz a hipótese de que a fração $\frac pq$ estava na forma irredutível.

Portanto, nossa suposição inicial é falsa.

Concluímos:

$$
\boxed{\sqrt2\notin\mathbb Q}
$$

**Ideia essencial:** uma demonstração por absurdo começa supondo o contrário daquilo que se deseja demonstrar e procura produzir uma contradição lógica.

</details>

## Exercício 39

Simplifique e calcule o valor exato da expressão:

$$
E=
(\sqrt[3]2)^6
+16^{-\frac34}
+27^{\frac23}
$$

<details>
<summary>Ver resolução</summary>

Analisamos cada parcela.

**Primeira parcela:**

$$
(\sqrt[3]2)^6
=(2^{\frac13})^6
$$

$$
=2^2=4
$$

**Segunda parcela:**

$$
16^{-\frac34}
=(2^4)^{-\frac34}
$$

$$
=2^{-3}
$$

$$
=\frac18
$$

**Terceira parcela:**

$$
27^{\frac23}
=(3^3)^{\frac23}
$$

$$
=3^2=9
$$

Somando:

$$
E=4+\frac18+9
$$

$$
E=13+\frac18
$$

Portanto:

$$
\boxed{E=\frac{105}{8}}
$$

**Ideia essencial:** expoentes inteiros, negativos e fracionários podem aparecer simultaneamente em uma mesma expressão. A resolução deve respeitar as propriedades específicas de cada operação.

</details>

## Exercício 40

Uma população de microrganismos possui inicialmente $500$ indivíduos e dobra de quantidade a cada três horas.

Considere que o crescimento seja descrito pelo modelo:

$$
N(t)=500\cdot2^{\frac t3}
$$

em que $t$ representa o tempo em horas.

Determine:

a) A população após $12$ horas.

b) O tempo necessário para que a população alcance $8.000$ indivíduos.

c) O tempo necessário para que a população alcance $32.000$ indivíduos.

<details>
<summary>Ver resolução</summary>

**a) População após 12 horas**

Substituindo $t=12$:

$$
N(12)=500\cdot2^{\frac{12}{3}}
$$

$$
N(12)=500\cdot2^4
$$

$$
N(12)=500\cdot16
$$

Portanto:

$$
\boxed{N(12)=8.000}
$$

**b) Tempo para alcançar 8.000 indivíduos**

Precisamos resolver:

$$
500\cdot2^{\frac t3}=8.000
$$

Dividindo por $500$:

$$
2^{\frac t3}=16
$$

Como $16=2^4$:

$$
2^{\frac t3}=2^4
$$

Igualando os expoentes:

$$
\frac t3=4
$$

$$
\boxed{t=12\text{ horas}}
$$

**c) Tempo para alcançar 32.000 indivíduos**

Novamente:

$$
500\cdot2^{\frac t3}=32.000
$$

Dividindo por $500$:

$$
2^{\frac t3}=64
$$

Como $64=2^6$:

$$
\frac t3=6
$$

Portanto:

$$
\boxed{t=18\text{ horas}}
$$

**Ideia essencial:** modelos exponenciais podem ser utilizados tanto para calcular quantidades futuras quanto para determinar o tempo necessário para alcançar determinada população.

</details>
