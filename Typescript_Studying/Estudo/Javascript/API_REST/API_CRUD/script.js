fetch("https://dummyjson.com/posts/add", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    userId: 122,
    title: "Produto Comprado com Sucesso!",
  }),
})
  .then((res) => {
    if (!res.ok) {
      throw new Error("Erro no Servidor");
    }
    return res.json();
  })
  .then((dados) => console.log("Dados Criados: ", dados))
  .catch((error) => console.error(error));
