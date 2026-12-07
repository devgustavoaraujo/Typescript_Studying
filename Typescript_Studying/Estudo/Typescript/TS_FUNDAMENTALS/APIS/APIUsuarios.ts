interface EnderecoAPI {
  city: string;
}

interface UsuarioAPI {
  readonly id: number;
  name: string;
  email: string;
  address: EnderecoAPI;
}

type Usuarios = Pick<UsuarioAPI, "id" | "name" | "email"> & {
  cidade: string;
};

async function buscarUsuarios(): Promise<UsuarioAPI[]> {
  try {
    const request = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!request.ok) {
      throw new Error("Erro na Resposta do Servidor, Tente novamente ou mais Tarde!");
    }
    const data = await request.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

function formatarUsuarios(lista: UsuarioAPI[]): Usuarios[] {
  return lista.map((i) => {
    return {
      id: i.id,
      name: i.name,
      cidade: i.address.city,
      email: i.email,
    };
  });
}

async function iniciar(): Promise<void> {
  const brutos = await buscarUsuarios();
  const formatados = formatarUsuarios(brutos);
  console.log(formatados);
}

iniciar();
