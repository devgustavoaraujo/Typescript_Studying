interface Servidor {
  nome: string;
  regiao: "BR-SP" | "US-VA" | "EU-DE";
  status: "online" | "manutencao";
  cpuUso: number;
}

const servidores: Servidor[] = [
  { nome: "app-01", regiao: "BR-SP", status: "online", cpuUso: 45 },
  { nome: "app-02", regiao: "US-VA", status: "manutencao", cpuUso: 0 },
  { nome: "db-01", regiao: "BR-SP", status: "online", cpuUso: 82 },
  { nome: "cache-01", regiao: "EU-DE", status: "online", cpuUso: 30 },
];

function filtrarPorCampo<T, K extends keyof T>(lista: T[], campo: K, valor: T[K]): T[] {
  return lista.filter((i) => i[campo] === valor);
}
console.log(filtrarPorCampo(servidores, "cpuUso", 29));
