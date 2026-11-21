const result = document.querySelector("#result");
const search = document.querySelector("#search");
const button = document.querySelector("#button");

let listaPokemons = [];

async function DispPokemons() {
  const url = await fetch("https://pokeapi.co/api/v2/pokemon/");
  const dados = await url.json();

  listaPokemons = dados.results.map((p) => p.name.toLowerCase());
  console.log(listaPokemons);
}

DispPokemons();

async function SearchPokemon(enterInput) {
  try {
    const url = await fetch(`https://pokeapi.co/api/v2/pokemon/${enterInput}`);
    const dados = await url.json();

    if (url.status === 404) {
      console.log("Error!");
    } else {
      console.log(dados);
      return dados;
    }
  } catch (error) {
    console.error(error);
  }
}

async function ShowPokemon() {
  button.addEventListener("click", async () => {
    const enterInput = search.value;

    if (enterInput.trim() === "") {
      result.innerHTML = `Digite o nome de algum Pokemon!`;
    } else {
      const Pokemon = await SearchPokemon(enterInput);
      result.innerHTML = `
        ${Pokemon.name}

        `;
    }
  });
}

ShowPokemon();
