type EventoSistema =
  | { tipo: "LOGIN"; usuario: string; ip: string }
  | { tipo: "ERRO_API"; codigo: number; rota: string }
  | { tipo: "LOGOUT"; usuario: string };

const filaEventos: EventoSistema[] = [
  { tipo: "LOGIN", usuario: "Gustavo", ip: "192.168.0.10" },
  { tipo: "ERRO_API", codigo: 500, rota: "/pagamentos" },
  { tipo: "LOGOUT", usuario: "Gustavo" },
];

function processarEvento(evento: EventoSistema): string {
  if (evento.tipo === "LOGIN") {
    return `Login: ${evento.usuario} IP: ${evento.ip}`;
  } else if (evento.tipo === "ERRO_API") {
    return `Erro: ${evento.codigo} IP: ${evento.rota}`;
  }
  return `Tipo: ${evento.tipo} Usuario: ${evento.usuario}`;
}

console.log(filaEventos.map(processarEvento));
