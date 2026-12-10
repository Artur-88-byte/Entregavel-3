# Forma — Carrinho de compras interativo

Aplicação acadêmica desenvolvida com React, Vite e Tailwind CSS. O projeto demonstra gerenciamento de estado, imutabilidade, eventos e validação de formulários.

## Como executar

1. Clone este repositório.
2. Execute npm install.
3. Execute npm run dev.
4. Abra o endereço local informado pelo Vite no navegador.

Para gerar a versão de produção, execute npm run build.

## Funcionalidades

- **Parte 1 — Contador:** componente independente com useState, botões para incrementar, decrementar e zerar. Cada atualização do estado provoca uma nova renderização.
- **Parte 2 — Carrinho:** listagem de produtos, adição, remoção, alteração de quantidades e cálculo automático do total. O botão de adicionar apresenta feedback visual.
- **Parte 3 — Checkout:** formulário com validação do nome obrigatório e do formato do e-mail. Campos inválidos recebem borda vermelha e mensagem de erro com classes Tailwind.
- **Interface responsiva:** layout adaptável para celular, tablet e computador.

## Estrutura do projeto

src/components contém Cart.jsx, Checkout.jsx, Counter.jsx e ProductCard.jsx.
src/data contém products.js.
src contém App.jsx, index.css e main.jsx.

## Reflexão — Por que não devemos mutar o estado diretamente?

Não devemos alterar o estado diretamente, por exemplo usando carrinho.push(item), porque isso modifica o array original sem criar uma nova referência. O React depende da atualização de estado para identificar mudanças e renderizar a interface novamente. Quando modificamos o estado diretamente, a atualização pode não ser percebida corretamente e a interface pode ficar desatualizada.

O spread operator (...) permite criar um novo array com os elementos anteriores e acrescentar o novo item, como em [...carrinho, item]. Assim, preservamos o estado anterior, respeitamos a imutabilidade e entregamos ao React uma nova referência para atualizar a tela. No projeto, também usamos map e filter para atualizar e remover itens sem modificar o array original.

## Tecnologias

- React 18 e hooks (useState)
- Vite
- Tailwind CSS
- Lucide React

Projeto demonstrativo: o checkout não realiza pagamentos nem envia dados para um servidor.
