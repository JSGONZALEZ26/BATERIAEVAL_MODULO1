import { Request, Response } from "express";
import { DefinitionService } from "./definition.service.js";
import { handleControllerError } from "../../utils/handle-controller-error.js";
import { AppError } from "../../utils/app-error.js";

export class DefinitionController {
     constructor(
          private readonly service: DefinitionService,
     ) {}

     getDefinition = async (req: Request, res: Response): Promise<void> => {
          try {
               const { strId } = req.body ?? {};

               if (!strId) {
                    return handleControllerError(
                         res,
                         new AppError("Evaluation ID is required", 400),
                    );
               }

               var definition = await this.service.getDefinition(strId);

               if (definition) {
                    res.json({
                         success: true,
                         message: "Evaluation found",
                         data: definition,
                    });
                    return;
               } else {
                    return handleControllerError(
                         res,
                         new AppError("Evaluation not found", 404),
                    );
               }
          } catch (error) {
               return handleControllerError(res, Error);
          }
     };
}
