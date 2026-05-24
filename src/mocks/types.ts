// Pangasinan Rx — domain types.
// Authored to mirror the validated prototype's PangasinanData shape.
// These will graduate into shared API contracts (zod) in Phase 9.

export type Sex = 'F' | 'M';

export type Honorific =
  | 'Dr.'
  | 'Dra.'
  | 'Mr.'
  | 'Mrs.'
  | 'Ms.'
  | 'Aling'
  | 'Lola'
  | 'Mang'
  | '—';

export type RefillStatus = 'overdue' | 'due' | 'soon' | 'ok';

export type Role =
  | 'physician'
  | 'facility'
  | 'pharmacist'
  | 'bhw'
  | 'government'
  | 'patient';

export type Locality = {
  city: string;
  type: string;
  barangays: string[];
};

export type Doctor = {
  id: string;
  name: string;
  title: 'Dr.' | 'Dra.';
  specialty: string;
  facility: string;
  license: string; // PRC license, e.g. 'PRC 0098451'
  initials: string;
};

export type Diagnosis = {
  id: string;
  code: string; // ICD-10
  name: string;
  category: string;
  meds: string[]; // medicine ids recommended for this dx
};

export type MedicineForm =
  | 'tablet'
  | 'capsule'
  | 'sachet'
  | 'nebule 2.5 mL'
  | string;

export type Medicine = {
  id: string;
  generic: string;
  dose: string;
  form: MedicineForm;
  class: string;
  stock: number;
  govSupplied: boolean;
};

export type Vitals = {
  bp: string; // 'systolic/diastolic'
  hr: number;
  temp: number;
  wt: number;
  ht: number;
};

export type ActiveRx = {
  medId: string;
  tablets: number;
  perDay: number;
  days: number;
  started: string; // YYYY-MM-DD
  refillDue: string; // YYYY-MM-DD
};

export type VisitHistory = {
  date: string; // YYYY-MM-DD
  dx: string;
  doctor: string;
  rx: string;
};

export type Patient = {
  id: string;
  pin: string; // 'XXXX-XXXX-XXX'
  initials: string;
  lastName: string;
  firstName: string;
  middleName: string;
  honorific: Honorific;
  sex: Sex;
  birthdate: string;
  age: number;
  barangay: string;
  city: string;
  philhealth: string;
  contact: string;
  conditions: string[];
  allergies: string[];
  photo: string; // emoji placeholder; replaced by photo URL in production
  lastVisit: string;
  vitals: Vitals;
  findings: string;
  activeRx: ActiveRx[];
  history: VisitHistory[];
};

export type RefillAlert = {
  patientId: string;
  medId: string;
  refillDue: string;
  diff: number; // days from today; negative = overdue
  status: RefillStatus;
  rx: ActiveRx;
};

export type GeneratedRx = {
  rxNumber: string; // 'RX-123456'
  startDate: string;
  patient: Patient;
  doctor: Doctor;
  diagnoses: Diagnosis[];
  items: Array<{
    medId: string;
    perDay: number;
    days: number;
    tablets: number;
    instructions: string;
    refillDue: string;
    med: Medicine;
  }>;
};
