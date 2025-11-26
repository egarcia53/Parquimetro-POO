# 🅿️ Simulador de Parquímetro Interativo (POO - JavaScript)

Este projeto é uma aplicação web simples que simula a lógica de um parquímetro. O usuário insere um valor em Reais (R$) e o sistema calcula o tempo de estacionamento correspondente, além de determinar o troco, se houver.

O objetivo principal deste projeto é demonstrar a aplicação de conceitos de **Programação Orientada a Objetos (POO)** em **JavaScript**.

---

## ⚙️ Tecnologias Utilizadas

* **HTML5:** Estrutura da interface.
* **CSS3:** Estilização básica, utilizando **Variáveis CSS** para facilitar a manutenção de cores.
* **JavaScript (ES6):** Lógica principal da aplicação, implementada com **Classes** e **Métodos** (POO).

---

## 🎯 Requisitos e Regras de Negócio

O parquímetro segue as seguintes regras de tarifação:

| Valor Inserido | Tempo de Estacionamento |
| :------------- | :---------------------- |
| R$ 1,00        | 30 minutos              |
| R$ 1,50        | 60 minutos (1 hora)     |
| R$ 2,50        | 90 minutos              |
| R$ 3,00 ou mais| 120 minutos (2 horas)   |

**Restrição:** O valor mínimo para iniciar o estacionamento é de R$1,00.

---

## 🏗️ Estrutura do Projeto

O projeto é composto por três arquivos principais:

1.  **`index.html`:** Contém a estrutura da interface de usuário (input, botão e área de resultado).
2.  **`styles.css`:** Contém os estilos visuais.
3.  **`scripts.js`:** Contém a lógica POO da classe `Parquimetro` e a interação com o DOM.

---

## 💡 Conceitos de POO e Implementação

A lógica do parquímetro é encapsulada em uma classe JavaScript, garantindo a organização e reutilização do código. A tabela a seguir detalha como cada conceito foi aplicado:

| Segmento de Código | Explicação / Propósito | Conceito POO |
| :--- | :--- | :--- |
| `class Parquimetro { ... }` | Define a "fôrma" (classe) para criar objetos do tipo Parquímetro. | **Classe** |
| `tarifas = [...]` | Uma propriedade da classe que armazena as regras do parquímetro. Usamos um Array de Objetos para organizar as tarifas. | **Propriedade/Estado** |
| `calcularTempoEtroco(valor)` | O comportamento principal da classe. Recebe um valor e contém a lógica para decidir o tempo e o troco. | **Método** |
| `for (const tarifa of this.tarifas) { ... }` | Itera sobre as tarifas em ordem decrescente. O primeiro `if (valor >= tarifa.custo)` encontrado garante que o usuário obtenha o maior tempo possível com o valor inserido. | **Lógica de Negócio** |
| `new Parquimetro();` | Linha no `scripts.js` que cria um objeto real baseado na classe `Parquimetro`. | **Instanciação/Objeto** |
| `parquimetro.calcularTempoEtroco(...)` | Chama o método no objeto recém-criado, utilizando o encapsulamento da classe. | **Chamada de Método** |
| `document.getElementById(...)` | Seleciona os elementos da interface (DOM) para que o JavaScript possa interagir com eles. | **Interação com o DOM** |
| `addEventListener('click', ...)` | Faz com que o código reaja à ação do usuário (clicar no botão). | **Tratamento de Eventos** |

---
