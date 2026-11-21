const pedidos = [
  { id: 101, cliente: "Ana", categoria: "Eletrônicos", valor: 1200, status: "entregue" },
  { id: 102, cliente: "Bruno", categoria: "Livros", valor: 85, status: "pendente" },
  { id: 103, cliente: "Carla", categoria: "Eletrônicos", valor: 450, status: "entregue" },
  { id: 104, cliente: "Diego", categoria: "Roupas", valor: 200, status: "cancelado" },
  { id: 105, cliente: "Elena", categoria: "Livros", valor: 150, status: "entregue" },
  { id: 106, cliente: "Fabio", categoria: "Roupas", valor: 320, status: "entregue" },
];

const newValue = pedidos
  .filter((i) => i.status === "entregue")
  .map((pedido) => ({
    ...pedido,
    cashback: pedido.valor * 0.5,
    frete: pedido.valor < 1000 ? pedido.valor * 0.1 : 0,
    totalcomCashback: pedido.valor + pedido.valor * 0.05,
  }));

const formatValue = newValue
  .sort((a, b) => b.totalcomCashback - a.totalcomCashback)
  .map((item) => {
    return `Cliente: ${item.cliente} | Status: ${item.status.toLocaleUpperCase()} Valor: ${item.valor.toLocaleString(
      "pt-br",
      {
        style: "currency",
        currency: "BRL",
      },
    )}  CashBack: ${item.cashback} Frete: ${item.frete} Total: ${item.totalcomCashback}`;
  });

console.log(formatValue);
