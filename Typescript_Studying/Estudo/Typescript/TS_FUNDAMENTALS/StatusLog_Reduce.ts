type StatusLog = "ok" | "lento" | "erro";

interface LogRequisicao {
  rota: string;
  status: StatusLog;
  tempoMs: number;
}

const logs: LogRequisicao[] = [
  { rota: "/login", status: "ok", tempoMs: 120 },
  { rota: "/perfil", status: "lento", tempoMs: 850 },
  { rota: "/feed", status: "ok", tempoMs: 200 },
  { rota: "/pagamento", status: "erro", tempoMs: 430 },
  { rota: "/busca", status: "lento", tempoMs: 910 },
  { rota: "/upload", status: "erro", tempoMs: 300 },
];

/*
tempoTotal (saída: número):
Soma o tempoMs de todos os logs começando em 0. 
Obrigatório: coloca um 
console.log("Volta:", { acumulador, atual: atual.tempoMs }) 
na primeira linha de dentro do reduce e roda pra enxergar a 
soma acontecendo passo a passo
*/

const tempoTotal = logs.reduce((acc, atual) => {
  console.log(acc);
  acc += atual.tempoMs;
  return acc;
}, 0);

/* 
❌ Jeito verboso (escrevendo interface na mão)
interface ContagemLogs {
  ok: number;
  lento: number;
  erro: number;
}

✅ Jeito curto (exatamente a mesma coisa!)
Record<StatusLog, number>
         ▲          ▲
       CHAVES     VALORES
*/

const LogsStatus = logs.reduce<Record<StatusLog, string[]>>( // <-- Lista de String[]
  (acc, atual) => {
    acc[atual.status].push(atual.rota);
    return acc;
  },
  { ok: [], lento: [], erro: [] },
);

const totalTempoMs = logs.reduce<Record<StatusLog, number>>(
  (acc, atual) => {
    acc[atual.status] += atual.tempoMs;
    return acc;
  },
  { ok: 0, lento: 0, erro: 0 },
);
console.log(totalTempoMs);
