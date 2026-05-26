🛒 Lista de Compras com React + TypeScript

Aplicação simples de lista de compras desenvolvida com React, TypeScript e useState.

O projeto permite:

Adicionar produtos
Informar quantidade
Listar itens adicionados
Remover produtos da lista
🚀 Tecnologias utilizadas
React
TypeScript
CSS
Vite
📂 Estrutura do projeto
src/
│
├── components/
│   ├── add_products/
│   └── list_products/
│
├── interface/
│   └── Product.ts
│
├── App.tsx
└── App.css
📌 Funcionalidades
✅ Adicionar produtos

O usuário pode informar:

Nome do produto
Quantidade

Ao clicar no botão de adicionar, o item é inserido na lista.

✅ Listagem de produtos

Os produtos adicionados são renderizados dinamicamente utilizando:

cartItems.map()
✅ Remover produtos

Cada item possui um botão Remover, que exclui o produto da lista utilizando:

filter()
🧠 Conceitos utilizados
useState

Gerenciamento de estados:

const [produto, setProduto] = useState("");
const [qtd, setQtd] = useState("");
const [cartItems, setCartItems] = useState<Product[]>([]);
Tipagem com TypeScript

Interface utilizada para os produtos:

export interface Product {
  id: number;
  produto: string;
  qtd: number;
}
Renderização dinâmica
{cartItems.map((item) => (
  <div key={item.id}>
    ...
  </div>
))}


⚙️ Como executar o projeto

1. Clone o repositório
git clone https://github.com/seu-usuario/seu-repositorio.git

3. Acesse a pasta
cd seu-repositorio

5. Instale as dependências
npm install

7. Execute o projeto
npm run dev
