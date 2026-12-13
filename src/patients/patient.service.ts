import { Patient } from "./patient.js";

import { PatientRepository } from "./patient.repository.js";

import { AppError } from "../utils/app-error.js";

export class PatientService {
     constructor(
          private readonly repository: PatientRepository,
     ) {}

     async getPatient(strId: string): Promise<Patient | null> {

        if (!strId?.trim()) {
            throw new AppError("Patient ID is required", 400);
        }

        return this.repository.getPatient(strId);
    }
}
