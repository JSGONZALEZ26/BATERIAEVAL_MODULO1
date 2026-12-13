import { AppError } from "../../utils/app-error.js";
import { Definition } from "./definition.js";
import { DefinitionRepository } from "./definition.repository.js";

export class DefinitionService {
     constructor(
          private readonly repository: DefinitionRepository,
     ) {}

     async getDefinition(strId: string): Promise<Definition | null> {
          if (!strId?.trim()) {
               throw new AppError("Evaluation ID is required", 400);
          }

          return this.repository.getDefinition(strId);
     }
}
