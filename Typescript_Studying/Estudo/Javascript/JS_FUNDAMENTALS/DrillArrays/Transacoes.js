const transacoes = [
  { id: 1, tipo: "entrada", categoria: "salario", valor: 3500, pago: true },
  { id: 2, tipo: "saida", categoria: "aluguel", valor: 1200, pago: true },
  { id: 3, tipo: "saida", categoria: "internet", valor: 120, pago: false },
  { id: 4, tipo: "entrada", categoria: "freela", valor: 800, pago: true },
  { id: 5, tipo: "saida", categoria: "mercado", valor: 450, pago: true },
  { id: 6, tipo: "saida", categoria: "cartao", valor: 900, pago: false },
];

const buscaCategoria = (nomeCategoria) => {
  return transacoes.filter((i) => i.categoria === nomeCategoria);
};
console.log(buscaCategoria("salario"));

console.log("88");

const ordenadasPorValor = [...transacoes].sort((a, b) => b.valor - a.valor);

console.log(ordenadasPorValor);

const resumoTipo = transacoes.reduce(
  (acumulador, itemValor) => {
    acumulador[itemValor.tipo] += itemValor.valor;
    // ["Valor"] <- Permite colocar uma Variável
    // Enquanto .entrada <- Permite apenas colocar o Tipo!
    return acumulador;
  },
  { entrada: 0, saida: 0 }, // <- Acumulador / Caixa / Objeto
);

console.log(resumoTipo);
