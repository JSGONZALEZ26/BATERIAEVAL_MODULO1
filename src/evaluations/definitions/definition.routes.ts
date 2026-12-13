import { Router } from "express";
import { DefinitionController } from "./definition.controller.js";

export function definitionRoutes(controller: DefinitionController): Router {
     const router = Router();
     router.post("/GET_EVALUATION", controller.getDefinition);

     return router;
}
