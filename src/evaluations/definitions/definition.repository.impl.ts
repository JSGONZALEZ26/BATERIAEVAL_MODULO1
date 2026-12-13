import { supabase } from "../../config/supabase.js";
import { Definition } from "./definition.js";
import { DefinitionRepository } from "./definition.repository.js";
import { DefinitionRow, parseDefinition } from "./definitionMapper.js";

export class DefinitionRepositoryImpl implements DefinitionRepository {
     private readonly table = "eil_evaluations";

     async getDefinition(strId: string): Promise<Definition | null> {
          const { data, error } = await supabase
               .from(this.table)
               .select("*")
               .eq("eval_id", strId)
               .maybeSingle();
          if (error) throw error;

          if (!data) return null;
          
          const definition: Definition = parseDefinition(data as DefinitionRow);
          return definition;
     }
}
