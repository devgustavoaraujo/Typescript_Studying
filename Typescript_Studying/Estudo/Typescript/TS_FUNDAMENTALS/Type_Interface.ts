//CÓDIGO 1 TYPE E INTERFACE!
//interface = Contrato de Objeto. Só serve pra descrever o formato de um objeto (ou classe).
//type = Apelido Universal. Dá nome pra qualquer coisa: objeto, união ("A" | "B"), primitivo, função, tupla.

{
  type Categoria = "Roupas" | "Eletronicos" | "Alimentos";

  interface ItemCarrinho {
    id: number;
    nome: string;
    preco: number;
    quantidade: number;
    categoria: Categoria;
  }

  const carrinho: ItemCarrinho[] = [
    { id: 1, nome: "Celular", preco: 1050, quantidade: 1, categoria: "Eletronicos" },
    { id: 2, nome: "Blusa", preco: 150, quantidade: 1, categoria: "Roupas" },
    { id: 3, nome: "Salgadinho", preco: 10, quantidade: 2, categoria: "Alimentos" },
  ];

  function calcularCarrinho(itens: ItemCarrinho[]): number {
    return itens.reduce((acumulador, valorAtual) => {
      return acumulador + valorAtual.preco * valorAtual.quantidade;
    }, 0);
  }
  //console.log(calcularCarrinho(carrinho));
}
