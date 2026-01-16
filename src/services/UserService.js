import { readUserFile, writeUserFile } from "../utils/userFile.js";

class UserService {
  async getAllUsers() {
    const usuarios = await readUserFile();
    return usuarios;
  }

  async createUser(data) {
    //Verifique se o e-mail enviado já existe na lista. Se sim, não deixe salvar!
    const usuarios = await readUserFile();

    if (usuarios.some((user) => user.email == data.email)) {
      throw new Error("email já cadastrado");
    }
    usuarios.push(data);
    await writeUserFile(usuarios);
    return data;
    //Verifique se a senha tem pelo menos 6 dígitos.
  }
  async updateUser(id, novosDados) {
    const users = await this.getAllUsers();
    const indice = users.findIndex((user) => user.id == id);
    if (indice === -1) {
      throw new Error(`Usuário com ${indice} não encontrado`);
    }
    users[indice] = {
      ...users[indice],
      ...novosDados,
      id: users[indice].id,
    };

    await writeUserFile(users);
    return users[indice];
  }
  async deleteUser(id) {
    const users = await this.getAllUsers();
    const indice = users.findIndex((user) => user.id == id);

    if (!id) {
      throw new Error("Um ID precisa ser informado");
    }

    const usersAtualizado = users.filter((user) => user.id !== id);
    await writeUserFile(usersAtualizado);
    return users[indice];
  }
}

export const userService = new UserService();
