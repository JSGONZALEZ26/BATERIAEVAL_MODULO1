import { supabase } from "../config/supabase.js";

import type { Patient } from "./patient.js";

import type { PatientRepository } from "./patient.repository.js";

import { parsePatient, type PatientRow } from "./patientMapper.js";

export class PatientRepositoryImpl implements PatientRepository {
     private readonly table = "eil_patients";

     async getPatient(strId: string): Promise<Patient | null> {
          const { data, error } = await supabase
               .from(this.table)
               .select("*")
               .eq("pati_id", strId)
               .maybeSingle();

          if (error) throw error;

          if (!data) return null;

          const patient: Patient = parsePatient(data as PatientRow);

          return patient;
     }
}
