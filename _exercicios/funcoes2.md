---
layout: exercicio
title: "Funções II"
disciplina: "Matemática"
nivel: "Ensino Médio"
mathjax: true
---

## Exercício 1

Considere a função:

$$
f:(0,+\infty)\to\mathbb{R}
$$

$$
f(x)=x+\frac4x
$$

a) Determine o conjunto imagem.

b) Determine o valor mínimo da função e o elemento do domínio no qual ele ocorre.

c) Resolva a equação $f(x)=5$.

<details>
<summary>Ver resolução</summary>

**a) Imagem**

Como $x>0$, podemos utilizar a desigualdade entre a média aritmética e a média geométrica:

$$
\frac{x+\frac4x}{2}
\geq
\sqrt{x\cdot\frac4x}
$$

Logo:

$$
\frac{x+\frac4x}{2}\geq2
$$

Multiplicando por $2$:

$$
x+\frac4x\geq4
$$

Portanto:

$$
f(x)\geq4
$$

O valor $4$ é efetivamente atingido quando:

$$
x=\frac4x
$$

$$
x^2=4
$$

Como $x>0$:

$$
x=2
$$

Assim:

$$
\boxed{\operatorname{Im}(f)=[4,+\infty)}
$$

**b) Valor mínimo**

O valor mínimo é:

$$
\boxed{f_{\min}=4}
$$

Ele ocorre em:

$$
\boxed{x=2}
$$

**c) Equação $f(x)=5$**

$$
x+\frac4x=5
$$

Multiplicando por $x$:

$$
x^2-5x+4=0
$$

Fatorando:

$$
(x-1)(x-4)=0
$$

Logo:

$$
\boxed{x=1\quad\text{ou}\quad x=4}
$$

**Ideia essencial:** desigualdades podem fornecer informações sobre a imagem de uma função sem exigir o estudo completo de seu gráfico.

</details>

## Exercício 2

Resolva a equação:

$$
|x-1|=2x+1
$$

Determine todas as soluções reais e justifique por que as demais possibilidades devem ser descartadas.

<details>
<summary>Ver resolução</summary>

Primeiramente, observe que o módulo é sempre não negativo:

$$
|x-1|\geq0
$$

Portanto, necessariamente:

$$
2x+1\geq0
$$

$$
x\geq-\frac12
$$

Agora, analisamos os intervalos de definição do módulo.

**Caso 1: $x\geq1$.**

Nesse intervalo:

$$
|x-1|=x-1
$$

Assim:

$$
x-1=2x+1
$$

$$
x=-2
$$

Entretanto, $-2$ não pertence ao intervalo $x\geq1$.

Logo, essa solução deve ser descartada.

**Caso 2: $-\frac12\leq x<1$.**

Nesse intervalo:

$$
|x-1|=1-x
$$

Assim:

$$
1-x=2x+1
$$

$$
-3x=0
$$

$$
x=0
$$

Esse valor pertence ao intervalo considerado.

Portanto:

$$
\boxed{S=\{0\}}
$$

**Ideia essencial:** ao resolver equações com módulo, não basta encontrar raízes algébricas. Cada resultado deve satisfazer as condições do intervalo utilizado na abertura do módulo.

</details>

## Exercício 3

Uma função $f:\mathbb{R}\to\mathbb{R}$ satisfaz:

$$
f(x+1)=f(x)+2
$$

para todo $x\in\mathbb{R}$.

Sabendo que $f(0)=3$, determine:

a) $f(1)$, $f(2)$ e $f(3)$.

b) $f(-1)$, $f(-2)$ e $f(-3)$.

c) Uma expressão geral para $f(n)$, sendo $n\in\mathbb{Z}$.

d) É possível determinar unicamente $f\left(\frac12\right)$ com as informações fornecidas? Justifique.

<details>
<summary>Ver resolução</summary>

**a) Valores positivos**

Sabemos que:

$$
f(0)=3
$$

Utilizando a relação funcional:

$$
f(1)=f(0)+2=5
$$

$$
f(2)=f(1)+2=7
$$

$$
f(3)=f(2)+2=9
$$

**b) Valores negativos**

Substituindo $x=-1$:

$$
f(0)=f(-1)+2
$$

$$
f(-1)=1
$$

Analogamente:

$$
f(-1)=f(-2)+2
$$

$$
f(-2)=-1
$$

E:

$$
f(-3)=-3
$$

**c) Expressão geral**

Observando o padrão:

$$
f(n)=3+2n
$$

para todo $n\in\mathbb{Z}$.

Essa expressão pode ser demonstrada por indução para os inteiros positivos e pela aplicação sucessiva da relação para os inteiros negativos.

Portanto:

$$
\boxed{f(n)=2n+3,\quad n\in\mathbb{Z}}
$$

**d) Determinação de $f\left(\frac12\right)$**

Não é possível determinar esse valor unicamente.

A relação funcional estabelece como os valores da função se relacionam quando seus argumentos diferem por uma unidade.

Entretanto, ela não informa diretamente o valor da função em todos os números reais.

Por exemplo, podemos considerar funções da forma:

$$
f(x)=2x+p(x)
$$

em que $p$ é uma função periódica de período $1$:

$$
p(x+1)=p(x)
$$

A condição $f(0)=3$ exige $p(0)=3$, mas não determina $p\left(\frac12\right)$.

Assim, diferentes funções podem satisfazer todas as condições fornecidas e apresentar valores distintos em $\frac12$.

**Ideia essencial:** uma relação funcional não necessariamente determina a função de maneira única. É fundamental distinguir o que pode ser deduzido das informações dadas daquilo que permanece indeterminado.

</details>

## Exercício 4

Considere a função:

$$
f(x)=(x-2)^2-3
$$

a) Determine dois intervalos maximais nos quais a função é injetora.

b) Restrinja o domínio de $f$ a cada um desses intervalos.

c) Determine a função inversa em cada restrição.

d) Compare os domínios e as imagens das funções inversas obtidas.

<details>
<summary>Ver resolução</summary>

A função é uma parábola com vértice:

$$
V=(2,-3)
$$

Como possui concavidade voltada para cima, ela decresce até o vértice e cresce após o vértice.

Portanto, os dois intervalos maximais de injetividade são:

$$
I_1=(-\infty,2]
$$

$$
I_2=[2,+\infty)
$$

**a) Primeira restrição**

Consideramos:

$$
f_1:(-\infty,2]\to[-3,+\infty)
$$

Para encontrar a inversa:

$$
y=(x-2)^2-3
$$

$$
y+3=(x-2)^2
$$

$$
x-2=\pm\sqrt{y+3}
$$

Como o domínio da restrição exige $x\leq2$, escolhemos o sinal negativo:

$$
x=2-\sqrt{y+3}
$$

Logo:

$$
\boxed{f_1^{-1}(x)=2-\sqrt{x+3}}
$$

Seu domínio é $[-3,+\infty)$.

**b) Segunda restrição**

Agora:

$$
f_2:[2,+\infty)\to[-3,+\infty)
$$

Como o domínio exige $x\geq2$, escolhemos o sinal positivo:

$$
x=2+\sqrt{y+3}
$$

Logo:

$$
\boxed{f_2^{-1}(x)=2+\sqrt{x+3}}
$$

Seu domínio também é $[-3,+\infty)$.

**Conclusão:**

As duas restrições possuem a mesma imagem:

$$
[-3,+\infty)
$$

Consequentemente, as duas funções inversas possuem o mesmo domínio.

Entretanto, suas expressões são diferentes:

$$
f_1^{-1}(x)=2-\sqrt{x+3}
$$

$$
f_2^{-1}(x)=2+\sqrt{x+3}
$$

**Ideia essencial:** uma função não injetora pode se tornar bijetora quando seu domínio é restringido adequadamente. Uma mesma função original pode, assim, originar diferentes funções inversas.

</details>

## Exercício 5

Considere os conjuntos:

$$
A=\{-1,0,1\}
$$

e

$$
B=\mathbb{R}
$$

Seja $R$ uma relação de $A$ em $B$ definida por:

$$
R=\{(x,y)\in A\times B\mid y^2=x\}
$$

Essa relação representa uma função de $A$ em $B$? Justifique utilizando a definição de função.

<details>
<summary>Ver resolução</summary>

Para que uma relação seja uma função de $A$ em $B$, cada elemento do conjunto $A$ deve estar associado a exatamente um elemento de $B$.

Vamos analisar cada elemento de $A$.

**Para $x=-1$:**

$$
y^2=-1
$$

Não existe número real que satisfaça essa igualdade.

Portanto, $-1$ não possui imagem.

**Para $x=0$:**

$$
y^2=0
$$

$$
y=0
$$

Existe exatamente uma imagem.

**Para $x=1$:**

$$
y^2=1
$$

$$
y=\pm1
$$

Existem duas imagens distintas.

Portanto, a relação não satisfaz a definição de função.

Isso ocorre por dois motivos:

1. O elemento $-1$ não possui imagem.
2. O elemento $1$ possui duas imagens distintas.

Logo:

$$
\boxed{R\text{ não representa uma função de }A\text{ em }B}
$$

**Ideia essencial:** para ser função, cada elemento do domínio deve possuir exatamente uma imagem. Não basta que a relação apresente uma regra algébrica bem definida.

</details>

## Exercício 6

Considere as funções:

$$
f(x)=x^2-1
$$

$$
g(x)=2x+2
$$

Determine todos os pontos de interseção dos gráficos de $f$ e $g$.

Em seguida, interprete geometricamente o número de soluções encontradas.

<details>
<summary>Ver resolução</summary>

Os pontos de interseção possuem a mesma abscissa e a mesma ordenada nos dois gráficos.

Portanto:

$$
f(x)=g(x)
$$

Substituindo:

$$
x^2-1=2x+2
$$

Reorganizando:

$$
x^2-2x-3=0
$$

Fatorando:

$$
(x-3)(x+1)=0
$$

Assim:

$$
x_1=-1
$$

$$
x_2=3
$$

Agora, determinamos as ordenadas.

Para $x=-1$:

$$
f(-1)=(-1)^2-1=0
$$

Para $x=3$:

$$
f(3)=3^2-1=8
$$

Portanto, os pontos de interseção são:

$$
\boxed{P_1=(-1,0)}
$$

$$
\boxed{P_2=(3,8)}
$$

Geometricamente, a parábola e a reta se interceptam em dois pontos distintos.

**Ideia essencial:** a quantidade de soluções da equação $f(x)=g(x)$ corresponde à quantidade de abscissas dos pontos de interseção dos gráficos das duas funções.

</details>

## Exercício 7

Considere a função:

$$
f:\mathbb{R}\to\mathbb{R}
$$

$$
f(x)=x^4-3x^2+2x
$$

Toda função cujo domínio é simétrico em relação à origem pode ser decomposta em uma soma de duas funções: uma par e outra ímpar.

Determine essa decomposição para $f$.

<details>
<summary>Ver resolução</summary>

A parte par de uma função é dada por:

$$
f_p(x)=\frac{f(x)+f(-x)}{2}
$$

A parte ímpar é dada por:

$$
f_i(x)=\frac{f(x)-f(-x)}{2}
$$

Primeiramente, calculamos:

$$
f(-x)=x^4-3x^2-2x
$$

**Parte par:**

$$
f_p(x)=
\frac{x^4-3x^2+2x+x^4-3x^2-2x}{2}
$$

Simplificando:

$$
\boxed{f_p(x)=x^4-3x^2}
$$

**Parte ímpar:**

$$
f_i(x)=
\frac{x^4-3x^2+2x-x^4+3x^2+2x}{2}
$$

Simplificando:

$$
\boxed{f_i(x)=2x}
$$

Portanto:

$$
\boxed{f(x)=f_p(x)+f_i(x)}
$$

ou:

$$
\boxed{f(x)=(x^4-3x^2)+2x}
$$

Podemos verificar:

$$
f_p(-x)=f_p(x)
$$

e

$$
f_i(-x)=-f_i(x)
$$

Logo, a decomposição está correta.

**Ideia essencial:** qualquer função real definida em um domínio simétrico em relação à origem pode ser decomposta de maneira única em uma parcela par e outra ímpar.

</details>

## Exercício 8

Uma função quadrática $f:\mathbb{R}\to\mathbb{R}$ possui zeros em $x=1$ e $x=4$.

Sabendo que $f(0)=8$, determine:

a) A lei de formação da função.

b) As coordenadas do vértice.

c) O conjunto imagem.

d) O conjunto em que a função é negativa.

<details>
<summary>Ver resolução</summary>

**a) Lei de formação**

Como os zeros são $1$ e $4$, podemos escrever:

$$
f(x)=a(x-1)(x-4)
$$

Utilizando a condição $f(0)=8$:

$$
8=a(0-1)(0-4)
$$

$$
8=4a
$$

$$
a=2
$$

Portanto:

$$
f(x)=2(x-1)(x-4)
$$

Desenvolvendo:

$$
\boxed{f(x)=2x^2-10x+8}
$$

**b) Vértice**

A abscissa do vértice é:

$$
x_v=-\frac{b}{2a}
$$

$$
x_v=-\frac{-10}{2(2)}
$$

$$
x_v=\frac52
$$

Calculando a ordenada:

$$
y_v=f\left(\frac52\right)
$$

$$
y_v=2\left(\frac52\right)^2
-10\left(\frac52\right)+8
$$

$$
y_v=\frac{25}{2}-25+8
$$

$$
y_v=-\frac92
$$

Logo:

$$
\boxed{V=\left(\frac52,-\frac92\right)}
$$

**c) Imagem**

Como $a=2>0$, a parábola possui concavidade voltada para cima.

O valor mínimo é $-\frac92$.

Portanto:

$$
\boxed{\operatorname{Im}(f)=
\left[-\frac92,+\infty\right)}
$$

**d) Sinal da função**

A função pode ser escrita como:

$$
f(x)=2(x-1)(x-4)
$$

Analisando os fatores:

- Para $x<1$, ambos os fatores são negativos, logo o produto é positivo.
- Para $1<x<4$, os fatores possuem sinais contrários, logo o produto é negativo.
- Para $x>4$, ambos os fatores são positivos, logo o produto é positivo.

Portanto:

$$
\boxed{f(x)<0\iff 1<x<4}
$$

**Ideia essencial:** conhecer os zeros de uma função quadrática permite reconstruir sua expressão quando se dispõe de mais uma informação independente. A forma fatorada também facilita a análise do sinal.

</details>

## Exercício 9

Considere a função:

$$
f:[-2,4]\to\mathbb{R}
$$

$$
f(x)=\sqrt{x+2}+\sqrt{4-x}
$$

Determine o conjunto imagem da função.

Não utilize derivadas.

<details>
<summary>Ver resolução</summary>

Primeiramente, verificamos o domínio.

As duas raízes devem possuir radicandos não negativos:

$$
x+2\geq0
$$

$$
4-x\geq0
$$

Portanto:

$$
\boxed{D(f)=[-2,4]}
$$

Agora, para determinar a imagem, elevamos a expressão ao quadrado:

$$
f(x)^2=
\left(\sqrt{x+2}+\sqrt{4-x}\right)^2
$$

Desenvolvendo:

$$
f(x)^2=x+2+4-x+
2\sqrt{(x+2)(4-x)}
$$

Logo:

$$
f(x)^2=6+2\sqrt{(x+2)(4-x)}
$$

Observe que:

$$
(x+2)(4-x)
=-x^2+2x+8
$$

Completando quadrados:

$$
-x^2+2x+8=9-(x-1)^2
$$

Assim:

$$
f(x)^2=6+2\sqrt{9-(x-1)^2}
$$

Como $x\in[-2,4]$, temos:

$$
0\leq(x-1)^2\leq9
$$

Consequentemente:

$$
0\leq9-(x-1)^2\leq9
$$

Extraindo a raiz:

$$
0\leq\sqrt{9-(x-1)^2}\leq3
$$

Multiplicando por $2$ e somando $6$:

$$
6\leq f(x)^2\leq12
$$

Como $f(x)$ é sempre positiva:

$$
\sqrt6\leq f(x)\leq2\sqrt3
$$

Além disso, os extremos são efetivamente atingidos:

Para $x=-2$ ou $x=4$:

$$
f(x)=\sqrt6
$$

Para $x=1$:

$$
f(1)=\sqrt3+\sqrt3=2\sqrt3
$$

Como a função é contínua no intervalo $[-2,4]$, ela também assume todos os valores intermediários.

Portanto:

$$
\boxed{\operatorname{Im}(f)=[\sqrt6,2\sqrt3]}
$$

**Ideia essencial:** em problemas de imagem envolvendo raízes, elevar a expressão ao quadrado pode revelar uma estrutura algébrica mais simples. O cuidado fundamental é preservar as condições de sinal e verificar se os extremos encontrados são efetivamente atingidos.

</details>

## Exercício 10

Considere $f:\mathbb{R}\to\mathbb{R}$, definida por $f(x)=3x-5$.

a) Determine se $f$ é injetiva.  
b) Determine se $f$ é sobrejetiva.  
c) Classifique $f$ quanto à bijetividade.

<details>
<summary>Ver resolução</summary>

**a)** Se $f(a)=f(b)$, então $3a-5=3b-5$, logo $a=b$. Portanto, é injetiva.

**b)** Dado $y\in\mathbb{R}$, basta tomar $x=(y+5)/3$. Assim, $f(x)=y$, e a função é sobrejetiva.

**c)** Como é injetiva e sobrejetiva, é **bijetiva**.

</details>

## Exercício 11

Seja $f:\mathbb{R}\to[0,+\infty)$, dada por $f(x)=x^2$.

a) A função é injetiva?  
b) É sobrejetiva?  
c) É bijetiva?

<details>
<summary>Ver resolução</summary>

**a)** Não. Por exemplo, $f(2)=f(-2)=4$, embora $2\ne-2$.

**b)** Sim. Para qualquer $y\geq0$, existe $x=\sqrt y$ tal que $f(x)=y$.

**c)** Não é bijetiva, pois não é injetiva.

</details>

## Exercício 12

Considere $f:[0,+\infty)\to[0,+\infty)$, definida por $f(x)=x^2$. Classifique-a quanto à injetividade, sobrejetividade e bijetividade.

<details>
<summary>Ver resolução</summary>

Se $f(a)=f(b)$, então $a^2=b^2$. Como $a,b\geq0$, segue que $a=b$: é injetiva. Para todo $y\geq0$, $x=\sqrt y$ pertence ao domínio e satisfaz $f(x)=y$: é sobrejetiva. Logo, é **bijetiva**.

</details>

## Exercício 13

Seja $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2+1$. Determine se a função é injetiva, sobrejetiva ou bijetiva.

<details>
<summary>Ver resolução</summary>

Não é injetiva, pois $f(1)=f(-1)=2$. Também não é sobrejetiva em $\mathbb R$, pois $f(x)\geq1$ para todo real $x$, de modo que nenhum número menor que $1$ é imagem. Portanto, não é bijetiva.

</details>

## Exercício 14

Determine o valor de $k$ para que $f:\mathbb R\to\mathbb R$, dada por $f(x)=(k-2)x+4$, seja bijetiva.

<details>
<summary>Ver resolução</summary>

Uma função afim $f(x)=ax+b$, de $\mathbb R$ em $\mathbb R$, é bijetiva exatamente quando $a\ne0$. Portanto, $k-2\ne0$, isto é, $\boxed{k\ne2}$.

</details>

## Exercício 15

Considere $f:\mathbb R\to\mathbb R$, $f(x)=x^3-2x$. Investigue se $f$ é injetiva. Apresente dois valores distintos do domínio que tenham a mesma imagem, caso não seja.

<details>
<summary>Ver resolução</summary>

Temos $f(0)=0$, $f(\sqrt2)=0$ e $f(-\sqrt2)=0$. Como existem elementos distintos com a mesma imagem, $f$ **não é injetiva**. Consequentemente, não é bijetiva.

</details>

## Exercício 16

Seja $f:A\to B$, com $A=\{1,2,3,4\}$, $B=\{a,b,c\}$, definida por $f(1)=a$, $f(2)=b$, $f(3)=c$ e $f(4)=c$.

a) Determine a imagem de $f$.  
b) A função é injetiva?  
c) É sobrejetiva?  
d) É bijetiva?

<details>
<summary>Ver resolução</summary>

A imagem é $\operatorname{Im}(f)=\{a,b,c\}=B$. A função não é injetiva, pois $f(3)=f(4)$. É sobrejetiva, pois todo elemento de $B$ é atingido. Não é bijetiva, porque não é injetiva.

</details>

## Exercício 17

Uma função $f:A\to B$ é bijetiva. Explique por que, nesse caso, cada elemento de $B$ está associado a exatamente um elemento de $A$. O que isso permite afirmar sobre a função inversa?

<details>
<summary>Ver resolução</summary>

A sobrejetividade garante que cada elemento de $B$ possui ao menos uma pré-imagem. A injetividade garante que essa pré-imagem é única. Portanto, podemos associar a cada $y\in B$ o único $x\in A$ tal que $f(x)=y$, definindo $f^{-1}:B\to A$. Assim, toda função bijetiva admite inversa, que também é bijetiva.

</details>

## Exercício 18

Determine o domínio natural da função $f(x)=\dfrac{\sqrt{2x-6}}{x-5}$.

<details>
<summary>Ver resolução</summary>

É necessário que $2x-6\geq0$, portanto $x\geq3$, e que $x-5\ne0$, portanto $x\ne5$. Logo, $\boxed{D(f)=[3,5)\cup(5,+\infty)}$.

</details>

## Exercício 19

Determine o domínio natural de $f(x)=\sqrt{\dfrac{x-1}{x+2}}$.

<details>
<summary>Ver resolução</summary>

Precisamos de $\dfrac{x-1}{x+2}\geq0$, com $x\ne-2$. Analisando os sinais nos intervalos determinados por $-2$ e $1$, a fração é não negativa em $(-\infty,-2)$ e em $[1,+\infty)$. Logo, $\boxed{D(f)=(-\infty,-2)\cup[1,+\infty)}$.

</details>

## Exercício 20

Se $f(x)=\dfrac{2x+1}{x-3}$, determine:

a) O domínio.  
b) O valor de $f(0)$.  
c) O valor de $x$ para o qual $f(x)=2$.

<details>
<summary>Ver resolução</summary>

**a)** O denominador não pode ser nulo: $D(f)=\mathbb R\setminus\{3\}$.

**b)** $f(0)=1/(-3)=\boxed{-1/3}$.

**c)** $(2x+1)/(x-3)=2\Rightarrow2x+1=2x-6$, o que é impossível. Portanto, não existe tal $x$; o número $2$ não pertence à imagem.

</details>

## Exercício 21

Determine a imagem de $f:[-1,3]\to\mathbb R$, $f(x)=2x+4$.

<details>
<summary>Ver resolução</summary>

Como a função é crescente, o menor valor ocorre em $x=-1$ e o maior em $x=3$. Temos $f(-1)=2$ e $f(3)=10$. Logo, $\boxed{\operatorname{Im}(f)=[2,10]}$.

</details>

## Exercício 22

Determine o conjunto imagem de $f(x)=x^2-6x+11$, com domínio $\mathbb R$.

<details>
<summary>Ver resolução</summary>

Completando quadrados: $f(x)=(x-3)^2+2$. Como $(x-3)^2\geq0$, o valor mínimo é $2$, atingido em $x=3$. Portanto, $\boxed{\operatorname{Im}(f)=[2,+\infty)}$.

</details>

## Exercício 23

Considere $f:[0,4]\to\mathbb R$, $f(x)=\sqrt{16-x^2}$. Determine a imagem.

<details>
<summary>Ver resolução</summary>

No intervalo dado, $16-x^2$ varia de $16$ a $0$. A raiz quadrada é decrescente em relação a $x$ nesse intervalo. Assim, $f(0)=4$ e $f(4)=0$, e todos os valores intermediários são atingidos. Logo, $\boxed{\operatorname{Im}(f)=[0,4]}$.

</details>

## Exercício 24

Sejam $f(x)=2x-1$ e $g(x)=x^2+3$. Determine:

a) $(f\circ g)(x)$.  
b) $(g\circ f)(x)$.  
c) Verifique se as composições são iguais.

<details>
<summary>Ver resolução</summary>

**a)** $f(g(x))=2(x^2+3)-1=\boxed{2x^2+5}$.

**b)** $g(f(x))=(2x-1)^2+3=\boxed{4x^2-4x+4}$.

**c)** As expressões são diferentes; em geral, a composição de funções não é comutativa.

</details>

## Exercício 25

Se $f(x)=3x+2$ e $g(x)=\dfrac{x-2}{3}$, determine $f\circ g$ e $g\circ f$. O que se observa?

<details>
<summary>Ver resolução</summary>

$f(g(x))=3\cdot\dfrac{x-2}{3}+2=x$. Também $g(f(x))=\dfrac{3x+2-2}{3}=x$. Portanto, ambas são a função identidade. As funções são inversas entre si.

</details>

## Exercício 26

Determine a função inversa de $f:\mathbb R\to\mathbb R$, $f(x)=5x-7$.

<details>
<summary>Ver resolução</summary>

Escrevendo $y=5x-7$ e isolando $x$, obtemos $x=(y+7)/5$. Trocando $y$ por $x$, resulta $\boxed{f^{-1}(x)=\dfrac{x+7}{5}}$.

</details>

## Exercício 27

Determine a inversa de $f:[0,+\infty)\to[0,+\infty)$, $f(x)=x^2+4$. Justifique a restrição do domínio.

<details>
<summary>Ver resolução</summary>

A restrição $x\geq0$ torna a função injetiva. De $y=x^2+4$, temos $x=\sqrt{y-4}$. Logo, $f^{-1}:[4,+\infty)\to[0,+\infty)$, dada por $\boxed{f^{-1}(x)=\sqrt{x-4}}$.

</details>

## Exercício 28

Considere $f(x)=\dfrac{x+1}{x-2}$. Determine $f^{-1}(x)$ e indique seu domínio.

<details>
<summary>Ver resolução</summary>

De $y=(x+1)/(x-2)$, segue $yx-2y=x+1$, portanto $x(y-1)=2y+1$ e $x=(2y+1)/(y-1)$. Assim, $\boxed{f^{-1}(x)=\dfrac{2x+1}{x-1}}$, com domínio $\mathbb R\setminus\{1\}$, que corresponde à imagem da função original.

</details>

## Exercício 29

Duas funções reais $f$ e $g$ satisfazem $f(x)=g(x)$ para todo $x\in\mathbb R$. Explique por que não basta verificar que suas expressões algébricas coincidem em alguns valores isolados para concluir que são iguais.

<details>
<summary>Ver resolução</summary>

A igualdade de funções exige o mesmo domínio, o mesmo contradomínio (quando especificado) e a mesma imagem para cada elemento do domínio. Coincidências em uma quantidade finita de pontos não garantem igualdade em todo o domínio. Por exemplo, $f(x)=x$ e $g(x)=x^2$ coincidem em $0$ e $1$, mas não são a mesma função.

</details>

## Exercício 30

Classifique quanto à paridade as funções:

a) $f(x)=x^6-4x^2+1$.  
b) $g(x)=x^5-3x$.  
c) $h(x)=x^3+x^2$.

<details>
<summary>Ver resolução</summary>

**a)** $f(-x)=f(x)$: par.

**b)** $g(-x)=-g(x)$: ímpar.

**c)** $h(-x)=-x^3+x^2$, que não é igual a $h(x)$ nem a $-h(x)$: não é par nem ímpar.

</details>

## Exercício 31

Uma função $f:\mathbb R\to\mathbb R$ é ímpar e satisfaz $f(3)=7$. Determine $f(-3)$ e $f(0)$.

<details>
<summary>Ver resolução</summary>

Pela definição de função ímpar, $f(-x)=-f(x)$. Portanto, $f(-3)=-7$. Além disso, $f(0)=-f(0)$, logo $\boxed{f(0)=0}$.

</details>

## Exercício 32

Mostre que toda função $f$, cujo domínio é simétrico em relação à origem, pode ser escrita como soma de uma função par e uma função ímpar. Apresente as expressões dessas parcelas.

<details>
<summary>Ver resolução</summary>

Defina $f_p(x)=\dfrac{f(x)+f(-x)}2$ e $f_i(x)=\dfrac{f(x)-f(-x)}2$. Então $f_p(-x)=f_p(x)$, $f_i(-x)=-f_i(x)$ e $f_p(x)+f_i(x)=f(x)$. A decomposição é única: se $f=p+i$, com $p$ par e $i$ ímpar, as relações $f(x)=p(x)+i(x)$ e $f(-x)=p(x)-i(x)$ determinam necessariamente $p$ e $i$.

</details>

## Exercício 33

Determine o período fundamental de $f(x)=\operatorname{sen}(3x)$.

<details>
<summary>Ver resolução</summary>

O período fundamental de $\operatorname{sen}(kx)$, para $k\ne0$, é $T=2\pi/|k|$. Portanto, $\boxed{T=2\pi/3}$.

</details>

## Exercício 34

Uma função estritamente crescente $f:\mathbb R\to\mathbb R$ pode assumir o mesmo valor em dois pontos distintos? Justifique. Ela é necessariamente sobrejetiva?

<details>
<summary>Ver resolução</summary>

Não pode assumir o mesmo valor em pontos distintos: se $a<b$, a monotonicidade estrita implica $f(a)<f(b)$. Logo, é injetiva. Entretanto, não é necessariamente sobrejetiva: $f(x)=e^x$ é estritamente crescente, mas sua imagem é $(0,+\infty)$, não $\mathbb R$.

</details>

## Exercício 35

Determine os intervalos de crescimento e decrescimento de $f(x)=x^2-4x+1$.

<details>
<summary>Ver resolução</summary>

A parábola tem concavidade para cima e vértice em $x_v=-(-4)/(2)=2$. Assim, decresce em $(-\infty,2]$ e cresce em $[2,+\infty)$.

</details>

## Exercício 36

Uma função afim $f(x)=ax+b$ satisfaz $f(2)=7$ e $f(-1)=-2$. Determine sua lei de formação e seu zero.

<details>
<summary>Ver resolução</summary>

Temos $2a+b=7$ e $-a+b=-2$. Subtraindo, $3a=9$, logo $a=3$ e $b=1$. Portanto, $f(x)=3x+1$. Seu zero satisfaz $3x+1=0$, isto é, $\boxed{x=-1/3}$.

</details>

## Exercício 37

Determine $m$ para que a função $f(x)=(m-1)x+2m$ seja constante. Em seguida, determine seu valor.

<details>
<summary>Ver resolução</summary>

Uma função afim é constante quando o coeficiente de $x$ é nulo: $m-1=0$, portanto $m=1$. Nesse caso, $f(x)=2$.

</details>

## Exercício 38

Uma função quadrática possui zeros $-2$ e $5$, e passa pelo ponto $(1,-12)$. Determine sua lei de formação.

<details>
<summary>Ver resolução</summary>

Escreva $f(x)=a(x+2)(x-5)$. Como $f(1)=-12$, temos $a\cdot3\cdot(-4)=-12$, logo $a=1$. Portanto, $\boxed{f(x)=x^2-3x-10}$.

</details>

## Exercício 39

Determine o valor de $k$ para que a função $f(x)=x^2-2(k+1)x+k^2$ tenha dois zeros reais iguais.

<details>
<summary>Ver resolução</summary>

Para raízes reais iguais, $\Delta=0$. Assim, $[-2(k+1)]^2-4k^2=0$, ou $4[(k+1)^2-k^2]=0$. Logo, $2k+1=0$ e $\boxed{k=-1/2}$.

</details>

## Exercício 40

A parábola $f(x)=ax^2+bx+c$ tem vértice $V=(2,-3)$ e passa pelo ponto $(0,5)$. Determine $f(x)$.

<details>
<summary>Ver resolução</summary>

Na forma de vértice, $f(x)=a(x-2)^2-3$. Como $f(0)=5$, temos $4a-3=5$, então $a=2$. Portanto, $\boxed{f(x)=2(x-2)^2-3=2x^2-8x+5}$.

</details>

## Exercício 41

Determine o conjunto dos valores de $x$ para os quais $x^2-5x+6\leq0$.

<details>
<summary>Ver resolução</summary>

Fatorando: $(x-2)(x-3)\leq0$. Como a parábola tem concavidade para cima, a expressão é não positiva entre as raízes, incluindo-as. Logo, $\boxed{x\in[2,3]}$.

</details>

## Exercício 42

Uma pedra é lançada verticalmente, e sua altura em metros após $t$ segundos é dada por $h(t)=-5t^2+20t+1$, para $t\geq0$, enquanto estiver acima do solo.

a) Qual é a altura inicial?  
b) Em que instante a altura é máxima?  
c) Qual é a altura máxima?  
d) Em que instante a pedra atinge o solo?

<details>
<summary>Ver resolução</summary>

**a)** $h(0)=1$ m.

**b)** O vértice ocorre em $t_v=-20/[2(-5)]=2$ s.

**c)** $h(2)=-20+40+1=21$ m.

**d)** $-5t^2+20t+1=0\Rightarrow5t^2-20t-1=0$. Pela fórmula quadrática, $t=2\pm\sqrt{21}/5$. O instante positivo é $\boxed{t=2+\sqrt{21}/5\text{ s}}$.

</details>

## Exercício 43

Uma empresa cobra uma taxa fixa de R\$ 18,00 acrescida de R\$ 4,50 por unidade de um serviço. Escreva o preço $P(x)$ em função da quantidade $x$ de unidades. Calcule o preço para 12 unidades e determine quantas unidades correspondem a um preço de R\$ 72,00.

<details>
<summary>Ver resolução</summary>

O modelo é $P(x)=18+4{,}5x$. Para $x=12$, $P(12)=18+54=\text{R\$ }72{,}00$. Reciprocamente, $18+4{,}5x=72\Rightarrow x=12$.

</details>

## Exercício 44

Duas empresas oferecem planos de transporte:

- Plano A: taxa fixa de R\$ 30,00 mais R\$ 2,00 por quilômetro;
- Plano B: taxa fixa de R\$ 10,00 mais R\$ 3,00 por quilômetro.

a) Escreva os preços em função da distância $x$.  
b) Para qual distância os preços são iguais?  
c) Qual plano é mais barato antes e depois dessa distância?

<details>
<summary>Ver resolução</summary>

$A(x)=30+2x$ e $B(x)=10+3x$. Igualando: $30+2x=10+3x\Rightarrow x=20$ km. Para $x<20$, $B(x)<A(x)$; para $x>20$, $A(x)<B(x)$. No ponto de igualdade, ambos custam R\$ 70,00.

</details>

## Exercício 45

Uma loja vende determinado produto por R\$ 80,00 a unidade. Em uma promoção, oferece desconto fixo de R\$ 5,00 no valor total da compra, além de cobrar R\$ 2,00 de embalagem por pedido. Outra loja vende cada unidade por R\$ 77,00 e não cobra embalagem.

Para quais quantidades inteiras positivas as duas compras têm o mesmo preço? Interprete o resultado.

<details>
<summary>Ver resolução</summary>

Os preços são $P_1(x)=80x-5+2=80x-3$ e $P_2(x)=77x$. Igualando: $80x-3=77x\Rightarrow x=1$. Assim, os preços são iguais apenas para uma unidade, quando ambos custam R\$ 77,00.

</details>

## Exercício 46

Um reservatório contém inicialmente 120 litros de água. Uma torneira acrescenta 15 litros por minuto, enquanto um vazamento retira 3 litros por minuto.

a) Modele o volume $V(t)$.  
b) Quanto tempo será necessário para atingir 300 litros?  
c) O modelo é válido indefinidamente? Justifique.

<details>
<summary>Ver resolução</summary>

A taxa líquida é $15-3=12$ L/min. Logo, $V(t)=120+12t$, para $t\geq0$, enquanto as condições permanecerem constantes. Para $V=300$, $120+12t=300\Rightarrow t=15$ min. O modelo não é necessariamente válido indefinidamente, pois a capacidade do reservatório é limitada e as condições físicas podem mudar.

</details>

## Exercício 47

Um retângulo possui perímetro de 40 cm. Seja $x$ a medida de um dos lados.

a) Expresse o outro lado em função de $x$.  
b) Escreva a área $A(x)$.  
c) Determine o domínio físico de $x$.  
d) Determine a maior área possível.

<details>
<summary>Ver resolução</summary>

Se os lados são $x$ e $y$, então $2x+2y=40$, logo $y=20-x$. A área é $A(x)=x(20-x)=-x^2+20x$, com $0<x<20$. O vértice ocorre em $x=10$, fornecendo $A_{\max}=100\text{ cm}^2$. O retângulo de maior área é um quadrado de lado 10 cm.

</details>

## Exercício 48

Um terreno retangular será cercado utilizando 60 metros de tela, sendo que um dos lados já possui um muro e não precisa ser cercado. Seja $x$ a largura perpendicular ao muro.

a) Expresse o comprimento paralelo ao muro em função de $x$.  
b) Determine a área em função de $x$.  
c) Determine as dimensões que maximizam a área.

<details>
<summary>Ver resolução</summary>

São cercados dois lados de largura e um lado de comprimento: $2x+y=60$, então $y=60-2x$. A área é $A(x)=x(60-2x)=-2x^2+60x$, com $0<x<30$. O vértice ocorre em $x=15$ e $y=30$. A área máxima é $450\text{ m}^2$.

</details>

## Exercício 49

Um quadrado de lado $x$ tem sua área aumentada em 36 cm² quando seu lado é aumentado em 3 cm. Determine $x$.

<details>
<summary>Ver resolução</summary>

A diferença entre as áreas é $(x+3)^2-x^2=36$. Desenvolvendo: $6x+9=36$, logo $\boxed{x=4{,}5\text{ cm}}$.

</details>

## Exercício 50

Uma folha retangular mede 30 cm por 20 cm. São retirados quadrados de lado $x$ de cada um dos quatro cantos, e as abas restantes são dobradas para formar uma caixa sem tampa.

a) Escreva o volume da caixa em função de $x$.  
b) Determine o domínio físico da função.  
c) Calcule o volume para $x=2$ cm.

<details>
<summary>Ver resolução</summary>

A caixa terá altura $x$, comprimento $30-2x$ e largura $20-2x$. Logo, $V(x)=x(30-2x)(20-2x)$. Para dimensões positivas, $0<x<10$. Para $x=2$, $V(2)=2\cdot26\cdot16=\boxed{832\text{ cm}^3}$.

</details>

## Exercício 51

Um estacionamento cobra R\$ 8,00 pela primeira hora e R\$ 5,00 por hora adicional, considerando qualquer fração de hora adicional como uma hora inteira.

a) O preço pode ser representado por uma função afim de tempo real?  
b) Escreva uma função por partes para o preço, considerando $t>0$.  
c) A função é contínua?

<details>
<summary>Ver resolução</summary>

Não é uma única função afim, pois há saltos no preço. Uma representação é $P(t)=8$, para $0<t\leq1$, e $P(t)=8+5\lceil t-1\rceil$, para $t>1$, em que $\lceil\cdot\rceil$ representa o menor inteiro maior ou igual ao argumento. A função é descontínua nos instantes inteiros posteriores à primeira hora.

</details>

## Exercício 52

Uma fábrica tem custo fixo de R\$ 500,00 e custo variável de R\$ 12,00 por unidade produzida. Cada unidade é vendida por R\$ 22,00.

a) Escreva a função custo $C(x)$.  
b) Escreva a função receita $R(x)$.  
c) Determine a função lucro $L(x)$.  
d) Quantas unidades devem ser vendidas para que não haja prejuízo?

<details>
<summary>Ver resolução</summary>

$C(x)=500+12x$, $R(x)=22x$ e $L(x)=R(x)-C(x)=10x-500$. O equilíbrio ocorre quando $10x-500=0$, isto é, $x=50$. Para não haver prejuízo, devem ser vendidas pelo menos 50 unidades.

</details>

## Exercício 53

Um aplicativo de entrega cobra uma taxa de R\$ 6,00 mais R\$ 1,80 por quilômetro. Um concorrente cobra R\$ 12,00 mais R\$ 1,20 por quilômetro.

a) Modele os dois preços.  
b) Determine a distância em que os preços se igualam.  
c) Para uma entrega de 15 km, qual aplicativo é mais barato?

<details>
<summary>Ver resolução</summary>

$P_1(x)=6+1{,}8x$ e $P_2(x)=12+1{,}2x$. Igualando: $6+1{,}8x=12+1{,}2x\Rightarrow x=10$ km. Para 15 km, $P_1=33$ e $P_2=30$; o segundo aplicativo é mais barato.

</details>

## Exercício 54

Um grupo de estudantes aluga um ônibus por R\$ 1.200,00, valor dividido igualmente entre os participantes. Se cinco estudantes desistirem, cada um dos restantes pagará R\$ 20,00 a mais.

Determine o número inicial de estudantes.

<details>
<summary>Ver resolução</summary>

Se $n$ é o número inicial, temos $1200/(n-5)=1200/n+20$, com $n>5$. Multiplicando e simplificando: $1200n=1200(n-5)+20n(n-5)$. Assim, $20n^2-100n-6000=0$, ou $n^2-5n-300=0$. As raízes são $20$ e $-15$. Portanto, havia $\boxed{20}$ estudantes.

</details>

## Exercício 55

Uma gráfica cobra R\$ 50,00 de taxa de preparação e R\$ 0,80 por página impressa. Outra cobra R\$ 20,00 de preparação e R\$ 1,10 por página.

a) Para quantas páginas os preços são iguais?  
b) A partir de qual quantidade inteira a primeira gráfica passa a ser mais barata?

<details>
<summary>Ver resolução</summary>

Os preços são $P_1(x)=50+0{,}8x$ e $P_2(x)=20+1{,}1x$. Igualando: $30=0{,}3x$, logo $x=100$. Para $x>100$, a primeira é mais barata. Portanto, a partir de 101 páginas inteiras.

</details>

## Exercício 56

Uma escada de 5 m está apoiada em uma parede vertical. A base da escada se afasta da parede, mantendo-se a escada em contato com o chão e a parede. Seja $x$ a distância da base à parede e $h(x)$ a altura atingida na parede.

a) Determine $h(x)$.  
b) Qual é o domínio físico?  
c) O que acontece com a altura quando $x$ aumenta?

<details>
<summary>Ver resolução</summary>

Pelo teorema de Pitágoras, $x^2+h^2=25$, logo $h(x)=\sqrt{25-x^2}$. O domínio físico é $0\leq x\leq5$. A altura diminui à medida que a base se afasta, variando de 5 m a 0 m.

</details>

## Exercício 57

Um número positivo é dividido em duas parcelas cuja soma é 20. Seja $x$ uma das parcelas.

a) Escreva o produto das parcelas em função de $x$.  
b) Determine o valor de $x$ que maximiza esse produto.  
c) Qual é o produto máximo?

<details>
<summary>Ver resolução</summary>

As parcelas são $x$ e $20-x$. O produto é $P(x)=x(20-x)=-x^2+20x$, com $0<x<20$. O vértice ocorre em $x=10$, e o produto máximo é $100$. Portanto, as parcelas devem ser iguais.

</details>

## Exercício 58

Um retângulo está inscrito em um semicírculo de raio $R$, com sua base sobre o diâmetro. Se $x$ representa metade da base do retângulo, determine:

a) A altura do retângulo em função de $x$.  
b) A área em função de $x$.  
c) O domínio físico de $x$.

<details>
<summary>Ver resolução</summary>

Pelo teorema de Pitágoras, $x^2+h^2=R^2$, portanto $h(x)=\sqrt{R^2-x^2}$. Como a base mede $2x$, a área é $A(x)=2x\sqrt{R^2-x^2}$. O domínio físico é $0\leq x\leq R$.

</details>

## Exercício 59

Uma empresa precisa escolher entre dois planos de cobrança:

- Plano A: mensalidade de R\$ 45,00 e R\$ 0,10 por unidade consumida;
- Plano B: mensalidade de R\$ 25,00 e R\$ 0,18 por unidade consumida.

a) Escreva as funções que representam os custos.  
b) Determine o consumo para o qual os planos custam o mesmo.  
c) Qual plano é mais econômico para 100 unidades? E para 300 unidades?  
d) Explique por que não existe um plano universalmente mais barato.

<details>
<summary>Ver resolução</summary>

As funções são $A(x)=45+0{,}10x$ e $B(x)=25+0{,}18x$. Igualando: $45+0{,}10x=25+0{,}18x$, logo $20=0{,}08x$ e $x=250$. Para 100 unidades, $A(100)=55$ e $B(100)=43$: o plano B é mais barato. Para 300 unidades, $A(300)=75$ e $B(300)=79$: o plano A é mais barato. O plano B tem menor custo fixo, mas maior custo variável; por isso, a escolha depende do consumo.

</details>

