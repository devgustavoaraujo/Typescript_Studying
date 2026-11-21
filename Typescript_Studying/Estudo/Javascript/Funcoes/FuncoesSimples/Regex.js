const cepValido = /^[0-9]{8}$/;
const cep = "04929260";

if (cepValido.test(cep)) {
  console.log("Cep Valido!");
} else {
  console.log("Cep Invalido!");
}

const nomeValido = /^[a-zA-Z]+$/;
const nome = "Gustavo"; //VALIDO SOMENTE LETRAS
//const nome = "Gustavo123"; //INVALIDO CONTEM NÚMEROS

if (nomeValido.test(nome)) {
  console.log("Nome Valido!");
} else {
  console.log("Nome Invalido!");
}

const temZ = /z/;
const Z = "Azul";

if (!temZ.test(Z)) {
  console.log("Não tem Z");
} else {
  console.log(`Tem Z! ${Z}`);
}

const linguagem = "Python";
const temJavascript = /javascript/i;
const texto = `Estou Estudando ${linguagem}`; //TRUE

if (temJavascript.test(texto)) {
  console.log(`Está Estudando Javascript, Lindão! `);
} else {
  console.log(`Está Estudando ${linguagem}`);
}
