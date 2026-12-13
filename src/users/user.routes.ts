import { Router } from "express";
import { UserController } from "./user.controller.js";

export function userRoutes(controller: UserController): Router {
     const router = Router();
     router.post("/GET_USER", controller.getUser);
     return router;
}
