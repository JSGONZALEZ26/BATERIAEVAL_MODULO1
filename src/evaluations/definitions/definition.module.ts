import { DefinitionController } from "./definition.controller.js";
import { DefinitionRepositoryImpl } from "./definition.repository.impl.js";
import { definitionRoutes } from "./definition.routes.js";
import { DefinitionService } from "./definition.service.js";

export function createDefinitionModule() {
     const repository = new DefinitionRepositoryImpl();
     const service = new DefinitionService(repository);
     const controller = new DefinitionController(service);
     return definitionRoutes(controller);
}
