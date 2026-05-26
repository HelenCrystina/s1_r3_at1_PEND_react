interface AddProductProps {
  produto: string;
  qtd: string;
  setProduto: React.Dispatch<React.SetStateAction<string>>;
  setQtd: React.Dispatch<React.SetStateAction<string>>;
  adicionarItem: () => void;
}

export function AddProduct({ produto, qtd, setProduto, setQtd, adicionarItem }: AddProductProps) {
  return (
    <div className="products">
      <h1 className="titulo">Lista de compras</h1>

      <div className="addProduct">
        <input
          className="input-nome"
          type="text"
          placeholder="Nome do produto"
          value={produto}
          onChange={(e) => setProduto(e.target.value)}
        />
        <input
          className="input-qtd"
          type="number"
          placeholder="Quantidade"
          value={qtd}
          onChange={(e) => setQtd(e.target.value)}
        />
        <button className="btn-adicionar"
          onClick={adicionarItem}>
          Adicionar
        </button>
      </div>
    </div>
  );
}