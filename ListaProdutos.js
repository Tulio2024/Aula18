function ListaProdutos() {
  const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Smartphone", preco: 2000 },
    { id: 3, nome: "Fone de Ouvido", preco: 150 }
  ];
  return (
    <div>
      <h2>Lista de Produtos</h2>
      <ul>{produtos.map((produto) => <li key={produto.id}>{produto.nome} - R$ {produto.preco}</li>)}</ul>
    </div>
  );
}