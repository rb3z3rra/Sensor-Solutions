import { Router } from "express";
import { sensorController } from "../controllers/SensorController.js";

const sensorRouter = Router();

//Rotas dos Sensores
// GET
sensorRouter.get("/sensor", sensorController.getlistagemSensor);
// POST
sensorRouter.post("/sensor", sensorController.create);
// PUT
sensorRouter.put("/sensor/:id", sensorController.update);
// DELETE
sensorRouter.delete("/sensor/:id", sensorController.delete);

export default sensorRouter;
