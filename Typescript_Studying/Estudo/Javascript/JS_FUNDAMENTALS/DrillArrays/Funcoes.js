const pedidos = [
  { id: 101, cliente: "Ana", categoria: "Eletrônicos", valor: 1200, status: "entregue" },
  { id: 102, cliente: "Bruno", categoria: "Livros", valor: 85, status: "pendente" },
  { id: 103, cliente: "Carla", categoria: "Eletrônicos", valor: 450, status: "entregue" },
  { id: 104, cliente: "Diego", categoria: "Roupas", valor: 200, status: "cancelado" },
  { id: 105, cliente: "Elena", categoria: "Livros", valor: 150, status: "entregue" },
  { id: 106, cliente: "Fabio", categoria: "Roupas", valor: 320, status: "entregue" },
];

function formatarMoeda(valor) {
  if (isNaN(valor)) {
    // typeof valor !== "number"
    return `R$0,00`;
  }

  return valor.toLocaleString("pt-br", {
    currency: "BRL",
    style: "currency",
  });
}

function gerarRelatorioClientes(listaPedidos, nomeCliente) {
  if (!Array.isArray(listaPedidos) || !nomeCliente) {
    return `Dados Invalidos`;
  }

  const filterLista = listaPedidos.filter((i) => i.cliente === nomeCliente);

  const validacao = filterLista
    .filter((i) => i.status === "entregue")
    .map((pedidos) => ({
      ...pedidos,
      Ativo: pedidos.status === "entregue" ? "Ativo" : "Desativado",
      valor: formatarMoeda(pedidos.valor),
    }));

  return validacao;
}

console.log(gerarRelatorioClientes(pedidos, "Carla"));
