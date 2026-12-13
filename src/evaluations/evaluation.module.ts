import { Router } from "express";

import { createDefinitionModule } from "./definitions/definition.module.js";

export function createEvaluationModule() {
     const router = Router();

     router.use("/definitions", createDefinitionModule());

     return router;
}
