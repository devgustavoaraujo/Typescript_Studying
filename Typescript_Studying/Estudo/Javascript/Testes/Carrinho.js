const produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 150, estoque: 2 },
  { id: 2, nome: "Mouse Gamer", preco: 80, estoque: 5 },
  { id: 3, nome: "Monitor 24pol", preco: 600, estoque: 2 },
  { id: 4, nome: "Mousepad Speed", preco: 45, estoque: 10 },
];

let carrinho = [];
let cupomAtivo = null;
let valorTotal = 0;

function buscarProdutos(idProduto, quantidadeProdutos = 1) {
  const itemBuscado = produtos.find((item) => item.id === idProduto);

  if (itemBuscado.estoque <= 0) {
    console.log("Item Esgotado!");
    return;
  }

  if (quantidadeProdutos > itemBuscado.estoque) {
    console.log("Itens Insuficientes!");
    return;
  }

  carrinho.push({
    id: itemBuscado.id,
    nome: itemBuscado.nome,
    preco: itemBuscado.preco,
    quantidade: quantidadeProdutos,
  });

  itemBuscado.estoque -= quantidadeProdutos;
  const totalCarrinho = carrinho.reduce((acumulador, item) => {
    return acumulador + item.preco * item.quantidade;
  }, 0);

  const valorFormatado = totalCarrinho.toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });

  console.log("Item Adicionado com Sucesso: ");
  console.log(`Item: '${itemBuscado.nome}' Quantidade: '${quantidadeProdutos}' Valor Total:`, valorFormatado);
  console.log("Estoque Restante do:", `${itemBuscado.nome}`, "Quantidade: ", `${itemBuscado.estoque}`);
  console.log(itemBuscado.estoque >= 1 && itemBuscado.estoque <= 3 ? "Estoque Esgotando" : "Estoque Esgotado");
}
buscarProdutos(1, 2);

function removerItem(idBuscado) {
  const buscarItem = produtos.filter((item) => item.id === idBuscado);

  if (buscarItem) {
    carrinho.pop(buscarItem + 1);
    console.log("Item Removido com Sucesso! ", "\n", "Carrinho Atual:", carrinho);
    console.log();
  } else {
    console.log("Item Não Está no Carrinho!");
  }
}
