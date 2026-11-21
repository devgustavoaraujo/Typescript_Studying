const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // Libera o front-end pra acessar
app.use(express.json()); // Traduz o JSON que chega no req.body

// Nosso "banco de dados" em memória
let tarefas = [{ id: 1, titulo: "Estudar Fetch API", concluida: true }];

// [GET] /tarefas -> Devolve a lista completa pro Front
app.get("/tarefas", (req, res) => {
  return res.status(200).json(tarefas);
});

// [POST] /tarefas -> Recebe dados do Front e cria uma nova tarefa
app.post("/tarefas", (req, res) => {
  // Desestrutura o que o Front mandou no body
  const { titulo } = req.body;

  // Regra de negócio / Validação do servidor
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ erro: "O campo 'titulo' é obrigatório!" });
  }

  const novaTarefa = {
    id: Date.now(), // Gera um ID único baseado no timestamp
    titulo: titulo.trim(),
    concluida: false,
  };

  tarefas.push(novaTarefa);

  console.log("📥 [BACK] Nova tarefa recebida e salva:", novaTarefa);

  // Devolve status 201 (Created) + o objeto criado
  return res.status(201).json(novaTarefa);
});

// [DELETE] /tarefas/:id -> Apaga uma tarefa específica pelo ID na URL
app.delete("/tarefas/:id", (req, res) => {
  const idParaDeletar = Number(req.params.id); // Tudo que vem na URL é string, convertemos pra Number

  const existe = tarefas.some((t) => t.id === idParaDeletar);
  if (!existe) {
    return res.status(404).json({ erro: "Tarefa não encontrada." });
  }

  tarefas = tarefas.filter((t) => t.id !== idParaDeletar);
  console.log(`🗑️ [BACK] Tarefa ${idParaDeletar} removida.`);

  return res.status(200).json({ mensagem: "Removida com sucesso!" });
});

app.listen(3000, () => {
  console.log("🚀 API REST rodando em http://localhost:3000");
});
