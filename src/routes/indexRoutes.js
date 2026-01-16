import { Router } from "express";
import sensorRouter from "./sensorRoutes.js";
import userRouter from "./userRoutes.js";

const indexRouter = Router();

// Usando as rotas que estão dentro de sensorRouter;
//indexRouter.use("/sensor",sensorRouter);

indexRouter.use(sensorRouter);
indexRouter.use(userRouter);

export default indexRouter;
