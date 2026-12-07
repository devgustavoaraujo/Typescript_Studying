/*
Parte 1 — Modelagem (Vc cria do zero):
Cria um type Ambiente aceitando só: "dev", "staging" ou "prod".
Cria um type Resultado aceitando só: "sucesso" ou "falha".
Cria uma interface Deploy com:
servico: texto (ex: "api-auth", "front-web", "worker-fila")
ambiente: usa teu Ambiente
resultado: usa teu Resultado
duracaoSegundos: número
Cria const deploys: Deploy[] = [...] com uns 5 ou 6 deploys inventados 
por vc, misturando ambientes e resultados.
*/

type Ambiente = "Dev" | "Staging" | "Prod";
type Resultado = "Sucesso" | "Falha";

interface Deploy {
  service: string;
  ambiente: Ambiente;
  resultado: Resultado;
  duracaoSegundos: number;
}

interface ResumoDeploys {
  Sucesso: number;
  Falha: number;
  duracaoSegundos: number;
}

const deploys: Deploy[] = [
  {
    service: "api-auth",
    ambiente: "Prod",
    resultado: "Sucesso",
    duracaoSegundos: 210,
  },
  {
    service: "backend",
    ambiente: "Dev",
    resultado: "Sucesso",
    duracaoSegundos: 310,
  },
  {
    service: "front-web",
    ambiente: "Staging",
    resultado: "Falha",
    duracaoSegundos: 600,
  },
  {
    service: "worker-fila",
    ambiente: "Prod",
    resultado: "Sucesso",
    duracaoSegundos: 200,
  },
  {
    service: "auth",
    ambiente: "Dev",
    resultado: "Falha",
    duracaoSegundos: 780,
  },
];

const totalDeploys = deploys.reduce<ResumoDeploys>(
  (acc, atual) => {
    acc[atual.resultado] += 1;
    acc.duracaoSegundos += atual.duracaoSegundos;
    return acc;
  },
  { Sucesso: 0, Falha: 0, duracaoSegundos: 0 },
);

const objectsDeploys = deploys.reduce<Record<Ambiente, Deploy[]>>(
  (acc, atual) => {
    acc[atual.ambiente].push(atual);
    return acc;
  },
  { Dev: [], Prod: [], Staging: [] },
);

const tempoPorAmbiente = deploys.reduce<Record<Ambiente, number>>(
  (acc, atual) => {
    acc[atual.ambiente] += atual.duracaoSegundos;
    return acc;
  },
  { Dev: 0, Staging: 0, Prod: 0 },
);

const menorTempoDeploy = deploys.reduce<Deploy>((acc, atual) => {
  return atual.duracaoSegundos < acc.duracaoSegundos ? atual : acc;
}, deploys[0]);
console.log(menorTempoDeploy);
