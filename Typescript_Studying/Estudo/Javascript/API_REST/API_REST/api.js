/*Application Programming Interface*/
/*REST - Representational State Transfer <- Conjunto de Regras de Boas Práticas para Criação de APIS Escaláveis*/

// GET <- PEGAR INFORMAÇÕES
// POST <- COLOCAR INFORMAÇÕES
// PUT / PATCH <- PARA ALTERAR ALGO QUE EXISTA
// DELETE <- APAGAR ALGO/INFORMAÇÃO DA API

// JSON => JAVASCRIPT OBJECT NOTATION

// INSTALAR EXPRESS
// BOA PRÁTICA CRIAR O PACKAGE.JSON

// NPM INIT -Y
// NPM I EXPRESS

import express from "express";

const app = express();
const PORT = 3000;
const arrResponse = [
  { name: "Cadu", company: "Hashtag" },
  { name: "Gustavo", company: "Itaú" },
];

// TRATAR ROTAS // REQUISIÇÕES // MÉTODO HTTP
// REQ => REQUEST / PEDIDO, REQUISIÇÃO, PERGUNTA QUE ESTÁ SENDO FEITA
// RES => RESPONSE / A RESPOSTA QUE SERÁ DADA!

// REQUEST: PERGUNTA -> RESPONSE: RESPONDE

app.get("/", (req, res) => {
  res.json(arrResponse);
  // res.send("Olá Mundo!");
});

//LISTEN = OUVIR
app.listen(PORT, () => {
  console.log(`O Servidor está rodando na Porta ${PORT}`);
});
