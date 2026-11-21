const API_URL = "http://localhost:3000/tarefas";

// Função 1: ENVIAR dados para a API (POST)
async function criarTarefaNoBack(tituloDaTarefa) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ titulo: tituloDaTarefa }),
    });

    const dados = await response.json();

    // Se o servidor respondeu 400 ou 500, dispara o freio de emergência
    if (!response.ok) {
      throw new Error(dados.erro || `Erro HTTP: ${response.status}`);
    }

    console.log("✅ [FRONT] Servidor confirmou criação:", dados);
    return dados;
  } catch (error) {
    console.error("❌ [FRONT] Falha ao criar:", error.message);
  }
}

// Função 2: BUSCAR dados da API (GET)
async function listarTarefasDoBack() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erro ao buscar lista: ${response.status}`);
    }

    const lista = await response.json();
    console.log("📋 [FRONT] Lista atualizada vinda do Back:");
    console.table(lista);
  } catch (error) {
    console.error("❌ [FRONT] Falha ao listar:", error.message);
  }
}

// --- EXECUTANDO O FLUXO REAL ---
async function rodarTeste() {
  console.log("\n--- 2. Mandando tarefas válidas ---");
  await criarTarefaNoBack("Dominar API REST no Node");
  await criarTarefaNoBack("Voltar pro React voando");

  console.log("\n--- 3. Puxando tudo que está salvo no servidor ---");
  await listarTarefasDoBack();
}

rodarTeste();
