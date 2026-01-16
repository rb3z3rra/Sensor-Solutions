import { userService } from "../services/UserService.js";
class UserController {
  constructor(UserService) {
    this.service = UserService;
  }

  getAllUsers = async (req, res) => {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json({ status: "success", message: users });
    } catch (error) {
      res.status(500).json({ status: "fail", message: "erro interno" });
    }
  };

  createUser = async (req, res) => {
    try {
      const body = req.body;
      const user = await userService.createUser(body);
      res.status(200).json({ status: "success", message: user });
    } catch (error) {
      console.log(error);
      res.status(500).json({ status: "fail", message: "erro interno" });
    }
  };

  updateUser = async (req, res) => {
    try {
      const id = req.params.id;
      const body = req.body;
      const newUser = await userService.updateUser(id, body);
      res.status(202).json({ status: "success", message: newUser });
    } catch (error) {
      console.log(error);
      res.status(500).json({ status: "fail", message: "erro interno" });
    }
  };

  deleteUser = async (req, res) => {
    try {
      const id = req.params.id;
      const userDeletado = await userService.deleteUser(id);
      res.status(200).json({ status: "success", message: userDeletado });
    } catch (error) {
      console.log(error);
      res.status(500).json({ status: "fail", message: "erro interno" });
    }
  };
}

export const userController = new UserController(userService);
