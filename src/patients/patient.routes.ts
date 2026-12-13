import { Router } from "express";
import { PatientController } from "./patient.controller.js";

export function patientRoutes(controller: PatientController): Router {
     const router = Router();

     router.post("/GET_PATIENT", controller.getPatient);

     return router;
}
