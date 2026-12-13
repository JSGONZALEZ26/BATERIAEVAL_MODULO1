import type { Request, Response } from "express";

import { PatientService } from "./patient.service.js";
import { AppError } from "../utils/app-error.js";
import { handleControllerError } from "../utils/handle-controller-error.js";

export class PatientController {
     constructor(
          private readonly service: PatientService,
     ) {}

     getPatient = async (req: Request, res: Response): Promise<void> => {
          try {
               const { strId } = req.body ?? {};

               if (!strId) {
                    return handleControllerError(
                         res,
                         new AppError("Patient ID is required", 400),
                    );
               }

               var patient = await this.service.getPatient(strId);

               //console.log(patient);
               if (patient) {
                    res.json({
                         success: true,
                         message: "Patient found",
                         data: patient,
                    });
                    return;
               } else {
                    return handleControllerError(
                         res,
                         new AppError("Patient not found", 404),
                    );
               }
          } catch (error) {
               return handleControllerError(res, Error);
          }
     };
}
