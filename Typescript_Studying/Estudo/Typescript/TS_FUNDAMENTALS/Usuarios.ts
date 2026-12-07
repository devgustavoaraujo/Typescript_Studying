type Role = "Admin" | "Dev" | "Viewer";

interface Usuario {
  id: number;
  name: string;
  email: string;
  role: Role;
  ativo: boolean;
}

let userID = 0;

function newUserId(dados: Omit<Usuario, "id">): Usuario {
  return { id: userID++, ...dados };
}

const users: Usuario[] = [
  newUserId({ name: "Gustavo", email: "gustavo@gmail.com", role: "Admin", ativo: true }),
  newUserId({ name: "Daniel", email: "daniel@gmail.com", role: "Viewer", ativo: true }),
  newUserId({ name: "Julia", email: "julia@gmail.com", role: "Dev", ativo: true }),
  newUserId({ name: "Matheus", email: "matheus@gmail.com", role: "Admin", ativo: true }),
  newUserId({ name: "Martilia", email: "martilia@gmail.com", role: "Viewer", ativo: true }),
  newUserId({ name: "Eduardo", email: "eduardo@gmail.com", role: "Viewer", ativo: true }),
];

function atualizarUsuario(usuario: Usuario, alteracoes: Partial<Usuario>): Usuario {
  return { ...usuario, ...alteracoes };
}

const atualizar = atualizarUsuario(users[0], { ativo: false });

const contarPorRole = users.reduce(
  (acc, atual) => {
    acc[atual.role] += 1;
    return acc;
  },
  { Admin: 0, Dev: 0, Viewer: 0 },
);

console.log(contarPorRole);
