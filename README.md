# NutriSearch

Sistema web simples para consulta de calorias e informações nutricionais de alimentos, utilizando a API **USDA FoodData Central**.

## Sobre o projeto

O **NutriSearch** foi desenvolvido com o objetivo de permitir que o usuário pesquise alimentos e visualize informações nutricionais básicas, como:

- calorias
- proteínas
- carboidratos
- gorduras

A aplicação consome dados de uma API externa e apresenta os resultados em uma interface simples e direta.

---

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- USDA FoodData Central API

---

## Funcionalidades

- pesquisa de alimentos pelo nome
- consulta de dados nutricionais em API externa
- exibição de calorias, proteínas, carboidratos e gorduras
- tratamento para alimentos digitados em português
- mensagem de erro caso o alimento não seja encontrado

---

## Estrutura do projeto

```bash
NutriConsulta/
│── index.html
│── style.css
│── script.js
│── README.md
Como executar o projeto
Baixe ou copie os arquivos do projeto.
Abra a pasta no VS Code ou em outro editor.
Abra o arquivo index.html no navegador.
Como obter a chave da API

Para que o sistema funcione corretamente, é necessário gerar uma chave de acesso na API da USDA.

Passos:
Acesse o site da API:
https://fdc.nal.usda.gov/api-guide
Faça o cadastro para gerar sua chave de API.
Após obter a chave, abra o arquivo script.js.
Localize esta linha:
const API_KEY = "SUA_CHAVE_AQUI";
Substitua por sua chave real:
const API_KEY = "sua_chave_real_aqui";
Exemplo

Antes:

const API_KEY = "SUA_CHAVE_AQUI";

Depois:

const API_KEY = "123456789abcdef";
Observação importante

A API utilizada possui base de dados majoritariamente em inglês.
Por isso, alguns alimentos em português podem não ser encontrados diretamente.

Para minimizar esse problema, o sistema utiliza um pequeno dicionário de tradução para alguns alimentos, como:

feijão → beans
macarrão → pasta
arroz → rice
pão → bread
Objetivo acadêmico

Este projeto foi desenvolvido com fins acadêmicos para demonstrar conceitos de:

consumo de API
levantamento de requisitos
interface web
integração entre front-end e serviço externo
resolução de problema prático por software


---

# PRD — NutriSearch

**NutriConsulta**

---

## 2. Visão geral do produto

O NutriSearch é uma aplicação web simples desenvolvida para permitir a pesquisa de alimentos e a exibição de suas principais informações nutricionais por meio da integração com a API USDA FoodData Central.

A aplicação foi pensada como uma solução prática para facilitar o acesso rápido a dados nutricionais de alimentos, como calorias, proteínas, carboidratos e gorduras.

---

## 3. Problema

Muitas pessoas possuem dificuldade em encontrar informações nutricionais de alimentos de forma rápida, organizada e confiável. Em muitos casos, é necessário pesquisar em diferentes sites, o que torna o processo lento e pouco prático.

Além disso, estudantes e usuários que desejam acompanhar melhor a alimentação podem se beneficiar de uma ferramenta simples que centralize essas informações.

---

## 4. Solução proposta

Desenvolver um sistema web com interface simples que permita ao usuário digitar o nome de um alimento e receber, como resposta, suas principais informações nutricionais por meio do consumo de uma API externa.

---

## 5. Objetivo do produto

Permitir que o usuário consulte informações nutricionais básicas de alimentos de maneira rápida, intuitiva e acessível.

---

## 6. Público-alvo

- estudantes
- pessoas interessadas em alimentação saudável
- usuários que desejam consultar calorias e nutrientes
- fins acadêmicos e demonstrativos

---

## 7. Escopo do produto

O sistema deverá:

- receber o nome de um alimento digitado pelo usuário
- consultar a API USDA FoodData Central
- exibir os dados nutricionais encontrados
- informar quando o alimento não for encontrado
- permitir novas pesquisas

O sistema não deverá:

- cadastrar usuários
- armazenar histórico em banco de dados
- realizar login
- gerar dietas ou prescrições alimentares
- substituir orientação profissional

---

## 8. Requisitos Funcionais

### RF01
O sistema deve permitir que o usuário digite o nome de um alimento em um campo de pesquisa.

### RF02
O sistema deve enviar uma requisição para a API USDA FoodData Central com base no alimento informado.

### RF03
O sistema deve receber e processar os dados retornados pela API.

### RF04
O sistema deve exibir o nome do alimento encontrado.

### RF05
O sistema deve exibir as informações nutricionais principais do alimento:
- calorias
- proteínas
- carboidratos
- gorduras

### RF06
O sistema deve exibir uma mensagem informando quando o alimento não for encontrado.

### RF07
O sistema deve permitir que o usuário realize novas pesquisas sem recarregar manualmente a página.

### RF08
O sistema deve aceitar a pesquisa ao clicar no botão de busca.

### RF09
O sistema deve aceitar a pesquisa ao pressionar a tecla Enter.

### RF10
O sistema deve realizar uma tradução simples de alguns alimentos em português para inglês antes da consulta, para melhorar os resultados da API.

---

## 9. Requisitos Não Funcionais

### RNF01
O sistema deve possuir interface simples e intuitiva.

### RNF02
O sistema deve apresentar os dados de forma organizada e legível.

### RNF03
A resposta da pesquisa deve ocorrer em poucos segundos, dependendo da conexão com a internet.

### RNF04
O sistema deve funcionar em navegadores modernos.

### RNF05
O sistema deve ser de fácil manutenção, com código organizado em arquivos separados de HTML, CSS e JavaScript.

### RNF06
A aplicação deve ser leve e adequada para fins acadêmicos e demonstrativos.

### RNF07
O sistema deve tratar entradas inválidas, como campo vazio.

### RNF08
O sistema deve apresentar mensagens claras para o usuário em casos de erro.

---

## 10. Fluxo principal

1. O usuário acessa a aplicação.
2. O usuário digita o nome de um alimento.
3. O sistema verifica se o campo foi preenchido.
4. O sistema traduz alguns alimentos do português para inglês, quando necessário.
5. O sistema envia a requisição para a API.
6. A API retorna os dados do alimento.
7. O sistema exibe o nome do alimento e suas informações nutricionais.
8. Caso não encontre resultado, o sistema informa ao usuário.

---

## 11. Regra de negócio

- O sistema depende de uma chave válida da API USDA.
- O sistema depende de conexão com a internet para realizar consultas.
- Alguns alimentos podem não ser encontrados em português, pois a base da API é majoritariamente em inglês.
- A tradução implementada é limitada a alguns alimentos comuns.

---

## 12. Critérios de sucesso

O produto será considerado funcional quando:

- o usuário conseguir pesquisar um alimento
- o sistema retornar dados nutricionais válidos
- a interface apresentar os dados corretamente
- o sistema tratar erros de pesquisa ou ausência de resultados

---

## 13. Função principal

A principal função do sistema é:

**Pesquisar um alimento e retornar suas informações nutricionais por meio do consumo de uma API externa.**

---

## 14. Limitações

- a base de alimentos da API é principalmente em inglês
- alimentos muito regionais podem não estar disponíveis
- o sistema não possui banco de dados próprio
- o sistema depende da disponibilidade da API externa

---

## 15. Possíveis melhorias futuras

- exibir mais nutrientes
- mostrar vários resultados para um mesmo alimento
- adicionar imagens ou categorias
- implementar histórico de pesquisas
- adicionar suporte ampliado para alimentos em português