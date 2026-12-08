interface Usuario {
  id: number;
  title: string;
  body: string;
}

interface PaginaPost {
  paginas: number;
  itens: Usuario[];
}
/*
1. Criar buscarPosts(): Promise<PostAPI[]>
-> Buscar os dados na URL_POSTS tratando falha na resposta e erro de rede (retornando [] no erro).
*/

async function GET_API(): Promise<Usuario[]> {
  try {
    const URL = "https://jsonplaceholder.typicode.com/posts";
    const Get_Dados = await fetch(URL);
    if (!Get_Dados.ok) {
      throw new Error("Erro na Requisição ao Servidor!");
    }
    const Dados_JSON = await Get_Dados.json();
    return Dados_JSON;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/*
2. Criar gerarPaginas(totalItens: number, itensPorPagina: number): number[]
-> Calcular o total de páginas e retornar um array numerado de 1 até o total de páginas.
*/

const gerarPaginas = (totalItens: number, itensPorPagina: number): number[] => {
  const totalPaginas = Math.ceil(totalItens / itensPorPagina);
  const paginas: number[] = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return paginas;
};

const gerarPaginas2 = (lista: Usuario[], itensPorPagina: number): PaginaPost[] => {
  const totalPaginas = Math.ceil(lista.length / itensPorPagina);

  const itensTotais = Array.from({ length: totalPaginas }, (_, i) => {
    const inicio = i * itensPorPagina;
    const fim = inicio + itensPorPagina;
    return {
      paginas: i + 1,
      itens: lista.slice(inicio, fim),
    };
  });

  return itensTotais;
};

/*
3. Criar iniciar(): Promise<void> e executar
-> Buscar os posts, gerar a lista de páginas considerando 15 itens por página e exibir o resultado no console.
*/

async function iniciar(): Promise<void> {
  const dados = await GET_API();
  console.log(gerarPaginas2(dados, 15));
}

iniciar();
