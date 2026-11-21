const usuarios = [
  { id: 1, nome: "Gustavo", permissao: "Admin" },
  { id: 2, nome: "Mariana", permissao: "Usuário" },
  { id: 3, nome: "Carlos", permissao: "Usuário" },
  { id: 4, nome: "Fernanda", permissao: "Admin" },
  { id: 5, nome: "Lucas", permissao: "Usuário" },
  { id: 6, nome: "Beatriz", permissao: "Usuário" },
];

const totalAdmins = usuarios.reduce(
  (acumulador, itemValor) => {
    acumulador[itemValor.permissao] += 1;
    return acumulador;
  },
  { Admin: 0, Usuário: 0 },
);
console.log(totalAdmins);

const filterUsers = usuarios.filter((i) => i.id === 1);
filterUsers.map((i) => console.log(`ID: ${i.id} Nome: ${i.nome} Permissão: ${i.permissao}`));

const OrganizarLista = [...usuarios].sort((a, b) => a.nome.localeCompare(b.nome));
//(a <- Maior / b <- Menor)
console.log(OrganizarLista);
