const usuarios = [
  { id: 1, nome: "Gustavo", permissao: "Admin" },
  { id: 2, nome: "Mariana", permissao: "Usuário" },
  { id: 3, nome: "Carlos", permissao: "Usuário" },
  { id: 4, nome: "Fernanda", permissao: "Admin" },
  { id: 5, nome: "Lucas", permissao: "Usuário" },
  { id: 6, nome: "Beatriz", permissao: "Usuário" },
];

const organizarLista = usuarios.reduce(
  (acumulador, valor) => {
    acumulador[valor.permissao].push(valor);
    return acumulador;
  },
  { Admin: [], Usuário: [] },
);

console.log(organizarLista);
