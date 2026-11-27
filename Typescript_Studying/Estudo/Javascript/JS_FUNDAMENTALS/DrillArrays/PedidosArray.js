const pedidos = [
  {
    id: 1,
    cliente: "Ana",
    produto: "Teclado Mecânico",
    categoria: "Periféricos",
    precoUnitario: 250,
    quantidade: 2,
    status: "entregue",
  },
  {
    id: 2,
    cliente: "Bruno",
    produto: "Mouse Gamer",
    categoria: "Periféricos",
    precoUnitario: 120,
    quantidade: 1,
    status: "pendente",
  },
  {
    id: 3,
    cliente: "Ana",
    produto: "Monitor 27pol",
    categoria: "Monitores",
    precoUnitario: 1400,
    quantidade: 1,
    status: "entregue",
  },
  {
    id: 4,
    cliente: "Carla",
    produto: "Cadeira Ergonomica",
    categoria: "Móveis",
    precoUnitario: 950,
    quantidade: 1,
    status: "entregue",
  },
  {
    id: 5,
    cliente: "Bruno",
    produto: "Headset Sem Fio",
    categoria: "Áudio",
    precoUnitario: 380,
    quantidade: 2,
    status: "entregue",
  },
  {
    id: 6,
    cliente: "Ana",
    produto: "Mousepad XL",
    categoria: "Periféricos",
    precoUnitario: 80,
    quantidade: 3,
    status: "cancelado",
  },
  {
    id: 7,
    cliente: "Carla",
    produto: "Webcam Full HD",
    categoria: "Periféricos",
    precoUnitario: 310,
    quantidade: 2,
    status: "entregue",
  },
  {
    id: 8,
    cliente: "Diego",
    produto: "Suporte Articulado",
    categoria: "Acessórios",
    precoUnitario: 190,
    quantidade: 1,
    status: "pendente",
  },
];

function converterMoeda(valor) {
  if (typeof valor !== "number" || isNaN(valor)) {
    return `${valor} NÃO é um Valor!`;
  }

  return valor.toLocaleString("pt-br", {
    currency: "BRL",
    style: "currency",
  });
}

const gerarRelatorioClientes = (listaPedidos, nomeCliente, tipoPesquisa) => {
  const validarCliente = /^[A-Za-zÀ-ÿ\s]+$/;

  if (!Array.isArray(listaPedidos) || !nomeCliente) {
    return `Dados Invalidos!`;
  }
  if (!validarCliente.test(nomeCliente)) {
    return `Nome Invalido!`;
  }

  if (tipoPesquisa === "total") {
    const filtrarLista = listaPedidos.filter((i) => i.cliente === nomeCliente && i.status === "entregue");

    if (filtrarLista.length === 0) {
      return `Nenhuma Pedido Realizado por Este Cliente!`;
    }

    const totalCompras = filtrarLista.reduce((acumulador, valorAtual) => {
      acumulador += valorAtual.precoUnitario * valorAtual.quantidade;
      return acumulador;
    }, 0);

    return `| Cliente: ${nomeCliente} | Valor Total das Compras: ${converterMoeda(totalCompras)} |`;
  } else if (tipoPesquisa === "detalhado") {
    const filtrarLista = listaPedidos
      .filter((i) => i.cliente === nomeCliente)
      .reduce((acumulador, valorAtual) => {
        acumulador += valorAtual.precoUnitario * valorAtual.quantidade;
        return acumulador;
      }, 0);
    return `${filtrarLista.cliente}`;
  }
};

console.log(gerarRelatorioClientes(pedidos, "Ana", "detalhado"));
