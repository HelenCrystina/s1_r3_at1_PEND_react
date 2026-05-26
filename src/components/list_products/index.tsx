import type { Product } from "../../interface/Product";

interface ProductListProps {
  cartItems: Product[];
  removeProduct: (id: number) => void;
}

export function ProductList({ cartItems, removeProduct }: ProductListProps) {
  return (
    <div className="lista">
      {cartItems.map((item) => (
        <div className="item" key={item.id}>
          <div className="product">
            <p className="nome">{item.produto}</p>

            <p className="qtd">
              Quantidade: {item.qtd}
            </p>
          </div>

          <button
            className="btn-remover"
            onClick={() => removeProduct(item.id)}
          >
            Remover
          </button>
        </div>
      ))}
    </div>
  );
}