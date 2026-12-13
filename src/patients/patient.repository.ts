import type { Patient } from "./patient.js";

export interface PatientRepository {
     getPatient(strId: string): Promise<Patient | null>;
}
