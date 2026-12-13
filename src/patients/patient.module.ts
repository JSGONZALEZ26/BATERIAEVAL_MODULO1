import { PatientRepositoryImpl } from "./patient.repository.impl.js";
import { PatientService } from "./patient.service.js";
import { PatientController } from "./patient.controller.js";
import { patientRoutes } from "./patient.routes.js";

export function createPatientModule() {
     const repository = new PatientRepositoryImpl();
     const service = new PatientService(repository);
     const controller = new PatientController(service);
     return patientRoutes(controller);
}
