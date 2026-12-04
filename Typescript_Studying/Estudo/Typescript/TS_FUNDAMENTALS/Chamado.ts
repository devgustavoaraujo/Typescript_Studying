type Prioridade = "Alto" | "Médio" | "Baixo";
type Status = "Em Aberto" | "Em Resolução" | "Não Resolvido" | "Resolvido";

interface Chamado {
  id: number;
  titulo: string;
  prioridadeChamado: Prioridade;
  statusChamado: Status;
  responsavel?: string;
}
//TYPE E INTERFACE COM A LETRA MAIÚSCULA PARA NÃO CONFUNDIR COM VARIÁVEL COMUM!

const chamados: Chamado[] = [
  {
    id: 1,
    titulo: "PC Não Liga",
    prioridadeChamado: "Alto",
    statusChamado: "Em Aberto",
    responsavel: "Matheus",
  },
  {
    id: 2,
    titulo: "PC sem Rede",
    prioridadeChamado: "Alto",
    statusChamado: "Em Aberto",
  },
  {
    id: 3,
    titulo: "Mouse Quebrado",
    prioridadeChamado: "Alto",
    statusChamado: "Resolvido",
    responsavel: "Gustavo",
  },
  {
    id: 4,
    titulo: "Impressora sem Tinta",
    prioridadeChamado: "Médio",
    statusChamado: "Em Resolução",
  },
];

function atribuirTecnico(chamado: Chamado, nomeTecnico: string): Chamado {
  return { ...chamado, responsavel: nomeTecnico, statusChamado: "Em Resolução" };
}

console.log(atribuirTecnico(chamados[1], "Gabriel"));

function listarSemResponsavel(lista: Chamado[]): Chamado[] {
  return lista.filter((i) => !i.responsavel && i.statusChamado !== "Resolvido");
}

console.log(listarSemResponsavel(chamados));
