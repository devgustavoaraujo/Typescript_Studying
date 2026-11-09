const result = document.querySelector("#result");

async function Cat() {
  try {
    const url = await fetch("https://jsonplaceholder.typicode.com/posts");
    const dados = url.json();
    return dados;
  } catch (error) {
    console.error(error);
  }
}

async function DadosRecebidos() {
  const dadosRecebidosCat = await Cat();
  console.log(dadosRecebidosCat);

  result.innerHTML = dadosRecebidosCat.map((item, index) => {
    return `
    <aside>
    <span>${index + 1}</span>
    <span> ${item.title}</span>
    </aside>
  `;
  });
}
DadosRecebidos();
