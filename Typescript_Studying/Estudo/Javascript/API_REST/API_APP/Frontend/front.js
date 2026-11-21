const APP_URL = "https://localhost:3000/tarefas";

const criarTarefeas = async (tiutloTarefa) => {
  try {
    const response = await fetch(APP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application:json",
      },
      body: JSON.stringify({ titulo: tiutloTarefa }),
    });

    const dados = await response.json();

    if (!response.ok) {
      throw new Error(dados.erro || `Erro HTML: ${response.status}`);
    }

    console.log("SERVIDOR CONFIRMOU A CRIAÇÃO DE DADOS!");
    return dados;
  } catch (error) {
    console.error("Falha ao Criar Tarefa", error.message);
  }
};

const listarTarefas = async () => {
  try {
    const response = await fetch(APP_URL);

    if (!response.ok) {
      throw new Error("Erro ao Buscar Lista:", response.status);
    }

    const lista = await response.json();
    console.log("Lista Atualizada Vinda do BackEnd! ");
    console.table(lista);
  } catch (error) {}
};

async function exibirTarefas() {
  await criarTarefeas("Tarefa 01");
  await listarTarefas();
}
exibirTarefas();
