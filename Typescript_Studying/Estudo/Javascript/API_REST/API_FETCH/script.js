fetch("https://dummyjson.com/products", {
  method: "get", // MÉTODO
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    userId: 1,
    id: 946,
    title: "Olá Mundo",
  }),
}) //ESPEROU O FETCH
  .then((res) => {
    if (res.ok) {
      return res.json();
    } else {
      console.log("Erro na Busca!");
    }
  }) //ESPEROU A RESPOSTA DO FETCH E TRANSFORMOU EM JSON
  .then((json) => console.log(json)) //QUANDO TERMINOU DE TRANSFORMA PEGUEI O JSON E DEI UM CONSOLE.LOG
  .catch((erro) => console.log(erro));

// .then() ASSIM QUE ESSA PROMESSA FOR CONCLUÍDA, FAÇA ALGO!

// RETORNA UMA PROMISE
// PROMESSA, NO FUTURO VAI TE ENTREGAR ALGO
