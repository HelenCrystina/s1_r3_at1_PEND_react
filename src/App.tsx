import { useState } from "react";
import "./App.css";

import type { Product } from "./interface/Product";

import { AddProduct } from "./components/add_products";
import { ProductList } from "./components/list_products";

function App() {
  const [produto, setProduto] = useState("");
  const [qtd, setQtd] = useState("");
  const [cartItems, setCartItems] = useState<Product[]>([]);

  function adicionarItem() {
    const products: Product = {
      id: Date.now(),
      produto,
      qtd: Number(qtd),
    };

    setCartItems([...cartItems, products]);
  }

  function removeProduct(id: number) {
    const updateCart = cartItems.filter((item) => {
      return item.id !== id;
    })
    setCartItems(updateCart);
  }

  return (
    <div className="main">
      <div className="container">
        <AddProduct
          produto={produto}
          qtd={qtd}
          setProduto={setProduto}
          setQtd={setQtd}
          adicionarItem={adicionarItem}
        />
        <ProductList
          cartItems={cartItems}
          removeProduct={removeProduct}
        />
      </div>
    </div>
  );
}

export default App;