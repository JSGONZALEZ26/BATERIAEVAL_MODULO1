import { parseDateParts } from "../../utils/date.utils.js";
import { Definition } from "./definition.js";

export interface DefinitionRow {
     eval_id: string;
     eval_name: string;
     eval_description: string;
     eval_score: number;
     eval_creation_date: string;
     eval_update_date: string | null;
     eval_active: boolean;
}

// FROM DATABASE
export function parseDefinition(row: DefinitionRow): Definition {
     return {
          strId: row.eval_id,
          strName: row.eval_name,
          strDescription: row.eval_description,
          intScore: row.eval_score,
          dttCreationDate: new Date(row.eval_creation_date),
          dttUpdateDate: row.eval_update_date
               ? new Date(row.eval_update_date)
               : null,
          bolActive: row.eval_active,
     };
}

// TO DATABASE
export function mapDefinitionToRow(definition: Definition): DefinitionRow {
     const cDate = definition.dttCreationDate;
     const uDate = definition.dttUpdateDate;

     const creationDate = [
          cDate.getFullYear(),
          String(cDate.getMonth() + 1).padStart(2, "0"),
          String(cDate.getDate()).padStart(2, "0"),
     ].join("-");

     const updateDate = uDate
          ? [
               uDate.getFullYear(),
               String(uDate.getMonth() + 1).padStart(2, "0"),
               String(uDate.getDate()).padStart(2, "0"),
          ].join("-")
          : null;

     return {
          eval_id: definition.strId,
          eval_name: definition.strName,
          eval_description: definition.strDescription,
          eval_score: definition.intScore,
          eval_creation_date: creationDate,
          eval_update_date: updateDate,
          eval_active: definition.bolActive,
     };
}
