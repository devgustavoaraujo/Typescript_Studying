function converterMoeda(valor) {
  if (typeof valor !== "number" || isNaN(valor)) {
    return `${valor} Invalido!`;
  }

  return valor.toLocaleString("pt-br", {
    currency: "BRL",
    style: "currency",
  });
}

async function buscarProduto() {
  try {
    const URL_API = await fetch("https://dummyjson.com/products");

    if (!URL_API.ok) {
      throw new Error("Erro na Resposta do Servidor!");
    }
    const DATA = await URL_API.json();
    return DATA.products;
  } catch (error) {
    console.error(error);
    return [];
  }
}

function resumoEstoqueCategoria(listaProdutos, categoria) {
  if (!Array.isArray(listaProdutos) || !categoria) return `Parametros Invalidos`;

  const filterDATA = listaProdutos
    .filter((i) => i.category === categoria && i.stock > 0)
    .map(({ id, title, price, stock, category }) => ({ id, title, price, stock, category }));

  if (filterDATA.length === 0) {
    return "Categoria não Encontrada!";
  }

  const valorTotal = filterDATA.reduce((acumulador, valorAtual) => {
    acumulador += valorAtual.stock * valorAtual.price;
    return acumulador;
  }, 0);

  const totalEstoque = filterDATA.reduce((acumulador, valorAtual) => {
    acumulador += valorAtual.stock;
    return acumulador;
  }, 0);

  const Resume = {
    totalEstoque: totalEstoque,
    valorTotal: converterMoeda(valorTotal),
    categoria: categoria,
  };

  return `Total Estoque: ${Resume.totalEstoque} Valor Total: ${Resume.valorTotal} Categoria: ${Resume.categoria}`;
}

async function iniciar() {
  const dados = await buscarProduto();
  console.log(resumoEstoqueCategoria(dados, "beauty"));
}

iniciar();
