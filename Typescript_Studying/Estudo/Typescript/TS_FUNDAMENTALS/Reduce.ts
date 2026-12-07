//! BLOCO 1: REDUCE CONTAGEM
{
  type Nivel = "Junior" | "Senior" | "Pleno";

  interface Dev {
    readonly id: number;
    nome: string;
    nivel: Nivel;
    salario?: number;
  }

  interface ContagemNiveis {
    Junior: number;
    Senior: number;
    Pleno: number;
  }

  let novoId = 1;

  function criarDevs(dados: Omit<Dev, "id">): Dev {
    return { id: novoId++, ...dados };
  }

  const desenvolvedores: Dev[] = [
    criarDevs({ nome: "Gustavo", nivel: "Senior" }),
    criarDevs({ nome: "Daniel", nivel: "Junior" }),
    criarDevs({ nome: "Marta", nivel: "Pleno" }),
    criarDevs({ nome: "Daniel", nivel: "Junior" }),
    criarDevs({ nome: "Marcos", nivel: "Senior" }),
  ];

  function contarPorNivel(lista: Dev[]): ContagemNiveis {
    return lista.reduce(
      (acumulador, valorAtual) => {
        acumulador[valorAtual.nivel] += 1;
        return acumulador;
      },
      { Junior: 0, Pleno: 0, Senior: 0 },
    );
  }
}
//!BLOCO 2:
{
}
