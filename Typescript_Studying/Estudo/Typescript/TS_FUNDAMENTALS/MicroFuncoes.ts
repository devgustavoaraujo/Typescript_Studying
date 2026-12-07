// --- BASE PRONTA ---
type Canal = "email" | "push" | "sms";

interface ConfigUsuario {
  aceitaPush: boolean;
  emailVerificado: boolean;
}

interface Notificacao {
  id: number;
  canal: Canal;
  lida: boolean;
  config: ConfigUsuario; // Objeto dentro de objeto (igual o address!)
}

const notificacoes: Notificacao[] = [
  { id: 1, canal: "email", lida: true, config: { aceitaPush: true, emailVerificado: true } },
  { id: 2, canal: "push", lida: false, config: { aceitaPush: false, emailVerificado: true } },
  { id: 3, canal: "sms", lida: false, config: { aceitaPush: true, emailVerificado: false } },
  { id: 4, canal: "push", lida: false, config: { aceitaPush: true, emailVerificado: true } },
];

function listaNaoLidas(lista: Notificacao[]): Notificacao[] {
  return lista.filter((i) => i.lida === false);
}
console.log("Não Lidas: ", listaNaoLidas(notificacoes));

function buscaPorId(lista: Notificacao[], idBuscado: number): Notificacao | undefined {
  return lista.find((i) => i.id === idBuscado);
}
console.log("Busca por ID: ", buscaPorId(notificacoes, 2));

function listarCanaisPermitidosPush(lista: Notificacao[]): Canal[] {
  return lista
    .filter((i) => i.config.aceitaPush === true)
    .map((item) => {
      return item.canal;
    });
}
console.log("Aceita Push: ", listarCanaisPermitidosPush(notificacoes));

function contarPorCanal(lista: Notificacao[]): Record<Canal, number> {
  return lista.reduce(
    (acc, atual) => {
      acc[atual.canal] += 1;
      return acc;
    },
    { email: 0, push: 0, sms: 0 },
  );
}
console.log("Quantidade Por Canais: ", contarPorCanal(notificacoes));

function temNaoLida(lista: Notificacao[]): boolean {
  return lista.some((i) => i.lida === false);
}

console.log("Tem Mensagens Não Lidas?: ", temNaoLida(notificacoes) ? "Sim" : "Não");

function marcarTodasComoLidas(lista: Notificacao[]): Notificacao[] {
  return lista.map((item) => {
    return { ...item, lida: true };
  });
}
console.log(marcarTodasComoLidas(notificacoes));
