// --- BASE PRONTA ---
interface RegistroBase {
  readonly id: number;
  readonly timestamp: string;
}

interface LogAcesso extends RegistroBase {
  usuario: string;
  servidor: "SP-01" | "RJ-02" | "US-EAST";
  autorizado: boolean;
}

interface RelatoriosSeguranca {
  permitidos: number;
  bloqueados: number;
  usuariosBloqueados: string[];
}

const auditoria: LogAcesso[] = [
  { id: 1, timestamp: "08:10", usuario: "gustavo", servidor: "SP-01", autorizado: true },
  { id: 2, timestamp: "08:15", usuario: "bot_externo", servidor: "US-EAST", autorizado: false },
  { id: 3, timestamp: "08:22", usuario: "daniel", servidor: "RJ-02", autorizado: true },
  { id: 4, timestamp: "08:30", usuario: "bot_externo", servidor: "SP-01", autorizado: false },
  { id: 5, timestamp: "08:45", usuario: "julia", servidor: "SP-01", autorizado: true },
];

function gerarRelatorioSeguranca(lista: LogAcesso[]): RelatoriosSeguranca {
  return lista.reduce<RelatoriosSeguranca>(
    (acc, atual) => {
      if (atual.autorizado === false) {
        acc.usuariosBloqueados.push(atual.usuario);
        acc.bloqueados += 1;
      } else {
        acc.permitidos += 1;
      }
      return acc;
    },
    { permitidos: 0, bloqueados: 0, usuariosBloqueados: [] },
  );
}

console.log(gerarRelatorioSeguranca(auditoria));
