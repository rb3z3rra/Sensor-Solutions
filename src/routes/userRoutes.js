import { Router } from "express";
import { userController } from "../controllers/UserController.js";

const userRouter = Router();
//Rotas dos Usuários
// GET
userRouter.get("/user", userController.getAllUsers);
// POST
userRouter.post("/user", userController.createUser);
// PUT
userRouter.put("/user/:id", userController.updateUser);
// DELETE
userRouter.delete("/user/:id", userController.deleteUser);

export default userRouter;
