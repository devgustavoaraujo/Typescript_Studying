const transacoes = [
  { id: 1, tipo: "entrada", categoria: "salario", valor: 3500, pago: true },
  { id: 2, tipo: "saida", categoria: "aluguel", valor: 1200, pago: true },
  { id: 3, tipo: "saida", categoria: "internet", valor: 120, pago: false },
  { id: 4, tipo: "entrada", categoria: "freela", valor: 800, pago: true },
  { id: 5, tipo: "saida", categoria: "mercado", valor: 450, pago: true },
  { id: 6, tipo: "saida", categoria: "cartao", valor: 900, pago: false },
];

transacoes.forEach((item) => {
  !item.pago
    ? console.log(`ID: ${item.id} TIPO: ${item.tipo} CATEGORIA: ${item.categoria} VALOR: ${item.valor} PAGO: ${item.pago}
    `)
    : "";
});

const ummaiorMil = transacoes.some((v) => v.valor >= 1000);
console.log("Um Maior Que Mil: ", ummaiorMil);

const novasTransacoes = transacoes.map((item) => (item.valor ? `Salario: ${item.valor}` : ""));
console.log(novasTransacoes);

const valor = transacoes.reduce((acumulador, valorAtual) => {
  return valorAtual.tipo === "entrada" ? acumulador + valorAtual.valor : "";
}, 0);
console.log(valor);

//CÓDIGO CORRETO:

// 1. FILTER: Devolve um NOVO array só com os itens onde a condição der true
const r1 = transacoes.filter((item) => !item.pago);

// 2. SOME: Devolve true se PELO MENOS UM item passar nas duas condições (&&)
const r2 = transacoes.some((item) => item.tipo === "saida" && item.valor > 1000);

// 3. MAP: Transforma cada objeto do array em uma string no novo array
const r3 = transacoes.map((item) => `${item.categoria}: R$ ${item.valor}`);

// 4. FILTER + REDUCE: Primeiro separa só as entradas, depois soma na mochila (acumulador) começando do 0
const r4 = transacoes
  .filter((item) => item.tipo === "entrada")
  .reduce((acumulador, itemAtual) => acumulador + itemAtual.valor, 0);

console.log("1. Não pagas:", r1);
console.log("2. Saída > 1000:", r2); // true
console.log("3. Formatadas:", r3);
console.log("4. Total entradas:", r4); // 4300
