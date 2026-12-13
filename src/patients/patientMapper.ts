import type { Patient } from "./patient.js";

export interface PatientRow {
    pati_id: string;
    pati_name: string;
    pati_flastname: string;
    pati_slastname: string | null;
    pati_birthdate: string;
}

// FROM DATABASE
export function parsePatient(row: PatientRow): Patient {
    const [year, month, day] = row.pati_birthdate
        .split("-")
        .map(Number);

    return {
        strId: row.pati_id,
        strName: row.pati_name,
        strFLastname: row.pati_flastname,
        strSLastname: row.pati_slastname,
        dttBirthDate: new Date(year, month - 1, day)
    };
}

// TO DATABASE
export function mapPatientToRow(patient: Patient): PatientRow {
    const date = patient.dttBirthDate;

    const birthdate = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");

    return {
        pati_id: patient.strId,
        pati_name: patient.strName,
        pati_flastname: patient.strFLastname,
        pati_slastname: patient.strSLastname,
        pati_birthdate: birthdate
    };
}