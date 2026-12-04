/*
? readonly (read-only = somente leitura): trava o campo pra
? ninguém conseguir alterar depois que o objeto foi criado.
! readonly id: number; // Se tentar fazer pedido.id = 99, o TS barra!
*/

/*
? (optional = opcional): o campo pode existir no objeto ou não (undefined = indefinido).
! cupomDesconto?: number; // Pode vir um número ou não vir nada
*/

/*
? ?? (nullish coalescing = valor reserva qdo for null ou undefined):
! const desconto = pedido.cupomDesconto ?? 0; // Se não tiver cupom, usa 0
*/

type StatusPagamento = "Pago" | "Pendente" | "Cancelado";

interface Pedido {
  readonly id: number;
  cliente: string;
  valor: number;
  status: StatusPagamento;
  cupomDesconto?: number;
}

interface ResumoFaturamento {
  totalPago: number;
  quantidadePagos: number;
  clientesPendentes: string[];
}

let proximoID = 1;

function criarPedido(dados: Omit<Pedido, "id">): Pedido {
  return { id: proximoID++, ...dados };
}

const pedidos: Pedido[] = [
  criarPedido({ cliente: "Maria", valor: 200, status: "Pago" }),
  criarPedido({ cliente: "Gustavo", valor: 1000, status: "Pago", cupomDesconto: 50 }),
  criarPedido({ cliente: "Heitor", valor: 150, status: "Cancelado" }),
  criarPedido({ cliente: "Eduardo", valor: 250, status: "Pago" }),
  criarPedido({ cliente: "Castelania", valor: 410, status: "Pendente", cupomDesconto: 10 }),
  criarPedido({ cliente: "Edvania", valor: 110, status: "Cancelado" }),
  criarPedido({ cliente: "Joana", valor: 550, status: "Pago" }),
];

function gerarResumo(lista: Pedido[]): ResumoFaturamento {
  const pagos = lista.filter((i) => i.status === "Pago");

  const totalPago = pagos.reduce((acumulador, valorAtual) => {
    return acumulador + (valorAtual.valor - (valorAtual.cupomDesconto ?? 0));
  }, 0);

  const pendentes = lista.filter((i) => i.status === "Pendente").map((i) => i.cliente);

  return {
    totalPago: totalPago,
    quantidadePagos: pagos.length,
    clientesPendentes: pendentes,
  };
}
console.log(gerarResumo(pedidos));
