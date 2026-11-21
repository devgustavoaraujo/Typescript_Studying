const pedidos = [
  { id: 101, cliente: "Ana", categoria: "Eletrônicos", valor: 1200, status: "entregue" },
  { id: 102, cliente: "Bruno", categoria: "Livros", valor: 85, status: "pendente" },
  { id: 103, cliente: "Carla", categoria: "Eletrônicos", valor: 450, status: "entregue" },
  { id: 104, cliente: "Diego", categoria: "Roupas", valor: 200, status: "cancelado" },
  { id: 105, cliente: "Elena", categoria: "Livros", valor: 150, status: "entregue" },
  { id: 106, cliente: "Fabio", categoria: "Roupas", valor: 320, status: "entregue" },
];

const status = pedidos
  .filter((i) => i.status === "entregue")
  .sort((a, b) => a.valor - b.valor)
  .map(({ cliente, valor, status }) => {
    const formatValues = `Cliente: ${cliente} Valor: ${valor} Status: ${status}`;
    return formatValues;
  });
console.table(status);

/*
Spread (...) na prática:
Cria uma nova lista (pedidosComCashback) onde todos os 
pedidos mantêm exatamente todas as propriedades originais 
(...pedido), mas ganham uma propriedade nova chamada cashback 
que vale 5% do valor (valor * 0.05).
*/

const pedidosComCashback = [...pedidos]
  .filter((i) => i.status === "entregue")
  .map(({ cliente, status, valor }) => {
    const statusFormat = status.toLocaleUpperCase();
    const cashBack = valor * 0.1;
    return `Cliente: ${cliente} Status: ${statusFormat} Cashback ${cashBack.toLocaleString("pt-br", {
      currency: "BRL",
      style: "currency",
    })}`;
  });
console.log(pedidosComCashback);

/*O Chefão (reduce dinâmico começando com {}):
Soma o faturamento total por categoria (apenas 
dos pedidos "entregue"), começando o reduce com {} 
vazio (proibido escrever Eletrônicos, Livros ou Roupas 
na mão). O resultado final tem que ser 
{ Eletrônicos: 1650, Livros: 150, Roupas: 320 }.*/

const newObject = pedidos
  .filter((i) => i.status === "entregue")
  .reduce((acumulador, valorAtual) => {
    if (!acumulador[valorAtual.categoria]) {
      acumulador[valorAtual.categoria] = 0;
    }
    acumulador[valorAtual.categoria] += valorAtual.valor;
    return acumulador;
  }, {});

console.log(newObject);
