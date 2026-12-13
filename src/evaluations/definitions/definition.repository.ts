import { Definition } from "./definition.js";

export interface DefinitionRepository {
     getDefinition(striId: string): Promise<Definition | null>;
}
