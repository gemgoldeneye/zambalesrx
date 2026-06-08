// Zambales Rx — seed data.
// Cities are the real municipalities of Zambales province (Iba = capital).
// TODO: barangay names AND doctor facility names are best-effort — verify against
//       the official PSGC list / DOH Region III facility roster before any real
//       deployment.
// Patients, vitals, and names are plausible but fictional.

import type {
  ActiveRx,
  Diagnosis,
  Doctor,
  Locality,
  Medicine,
  Patient,
  RefillAlert,
  RefillStatus,
} from './types';

// Demo system date so refill computations are deterministic.
export const TODAY = new Date('2026-05-23');

export const daysFromNow = (dateStr: string): number => {
  const d = new Date(dateStr);
  return Math.round((d.getTime() - TODAY.getTime()) / 86_400_000);
};

// ─────────── Locations ───────────
export const ZAMBALES: Locality[] = [
  {
    city: 'Iba',
    type: 'Municipality (Capital)',
    barangays: [
      'Zone 1 (Poblacion)',
      'Santo Rosario',
      'San Agustin',
      'Amungan',
      'Bangantalinga',
      'Palanginan',
    ],
  },
  {
    city: 'Botolan',
    type: 'Municipality',
    barangays: [
      'Poblacion',
      'Beneg',
      'Capayawan',
      'Carael',
      'Paco',
      'San Juan',
    ],
  },
  {
    city: 'Cabangan',
    type: 'Municipality',
    barangays: [
      'Anonang',
      'Camias',
      'Dolores',
      'Longos',
      'San Isidro',
      'San Juan',
    ],
  },
  {
    city: 'Candelaria',
    type: 'Municipality',
    barangays: [
      'Babancal',
      'Catol',
      'Malabon',
      'Sinabacan',
      'Uacon',
      'Yamot',
    ],
  },
  {
    city: 'Castillejos',
    type: 'Municipality',
    barangays: [
      'Balaybay',
      'Looc',
      'Magsaysay',
      'San Pablo',
      'San Roque',
      'Santa Maria',
    ],
  },
  {
    city: 'Masinloc',
    type: 'Municipality',
    barangays: [
      'North Poblacion',
      'South Poblacion',
      'Bani',
      'Inhobol',
      'San Salvador',
      'Taltal',
    ],
  },
  {
    city: 'Palauig',
    type: 'Municipality',
    barangays: ['Bato', 'Cauyan', 'Garreta', 'Liozon', 'Locloc', 'Salaza'],
  },
  {
    city: 'San Antonio',
    type: 'Municipality',
    barangays: [
      'Angeles',
      'Antipolo',
      'Burgos',
      'Pundaquit',
      'San Esteban',
      'San Gregorio',
    ],
  },
  {
    city: 'San Felipe',
    type: 'Municipality',
    barangays: [
      'Amagna',
      'Apostol',
      'Feria',
      'Maloma',
      'Rosete',
      'Santo Niño',
    ],
  },
  {
    city: 'San Marcelino',
    type: 'Municipality',
    barangays: [
      'Central',
      'La Paz',
      'Linasin',
      'Rizal',
      'San Guillermo',
      'Santa Fe',
    ],
  },
  {
    city: 'San Narciso',
    type: 'Municipality',
    barangays: [
      'Beddeng',
      'Grullo',
      'La Paz',
      'Libertad',
      'San Jose',
      'San Juan',
    ],
  },
  {
    city: 'Santa Cruz',
    type: 'Municipality',
    barangays: [
      'Poblacion North',
      'Poblacion South',
      'Bayto',
      'Gama',
      'Sabang',
      'Tabalong',
    ],
  },
  {
    city: 'Subic',
    type: 'Municipality',
    barangays: [
      'Asinan',
      'Baraca-Camachile',
      'Calapacuan',
      'Calapandayan',
      'Matain',
      'Wawandue',
    ],
  },
];

export const ALL_BARANGAYS = ZAMBALES.flatMap((c) =>
  c.barangays.map((b) => ({ barangay: b, city: c.city })),
);

// ─────────── Doctors ───────────
export const DOCTORS: Doctor[] = [
  {
    id: 'dr-aquino',
    name: 'Maricel Aquino-Dela Cruz',
    title: 'Dr.',
    specialty: 'Internal Medicine',
    facility: 'Iba RHU',
    license: 'PRC 0098451',
    initials: 'MA',
  },
  {
    id: 'dr-valdez',
    name: 'Antonio Valdez',
    title: 'Dr.',
    specialty: 'Family Medicine',
    facility: 'Subic RHU',
    license: 'PRC 0102338',
    initials: 'AV',
  },
  {
    id: 'dr-mendoza',
    name: 'Joselito Mendoza',
    title: 'Dr.',
    specialty: 'Pediatrics',
    facility: 'Botolan RHU',
    license: 'PRC 0115620',
    initials: 'JM',
  },
  {
    id: 'dr-bautista',
    name: 'Liezl Bautista',
    title: 'Dr.',
    specialty: 'OB-Gyne',
    facility: 'San Antonio RHU',
    license: 'PRC 0099812',
    initials: 'LB',
  },
  {
    id: 'dr-soriano',
    name: 'Reynaldo Soriano',
    title: 'Dr.',
    specialty: 'Cardiology',
    facility: 'President Ramon Magsaysay Memorial Hospital',
    license: 'PRC 0084017',
    initials: 'RS',
  },
  {
    id: 'dr-pascual',
    name: 'Jomarie Pascual',
    title: 'Dr.',
    specialty: 'Internal Medicine',
    facility: 'San Marcelino District Hospital',
    license: 'PRC 0121553',
    initials: 'JP',
  },
];

// ─────────── Diagnoses (ICD-10) ───────────
export const DIAGNOSES: Diagnosis[] = [
  {
    id: 'htn',
    code: 'I10',
    name: 'Hypertension, essential',
    category: 'Cardiovascular',
    meds: ['losartan', 'amlodipine', 'hctz'],
  },
  {
    id: 'dm2',
    code: 'E11.9',
    name: 'Diabetes mellitus, type 2',
    category: 'Endocrine',
    meds: ['metformin', 'glimepiride'],
  },
  {
    id: 'uri',
    code: 'J06.9',
    name: 'Upper respiratory infection',
    category: 'Respiratory',
    meds: ['paracetamol', 'cetirizine', 'amoxicillin'],
  },
  {
    id: 'asthma',
    code: 'J45',
    name: 'Bronchial asthma',
    category: 'Respiratory',
    meds: ['salbutamol-neb', 'salbutamol-tab'],
  },
  {
    id: 'uti',
    code: 'N39.0',
    name: 'Urinary tract infection',
    category: 'Urinary',
    meds: ['cefalexin', 'co-amoxiclav', 'paracetamol'],
  },
  {
    id: 'gastro',
    code: 'K59.1',
    name: 'Acute gastroenteritis',
    category: 'GI',
    meds: ['ors', 'loperamide', 'paracetamol'],
  },
  {
    id: 'fever',
    code: 'R50.9',
    name: 'Fever, unspecified',
    category: 'General',
    meds: ['paracetamol'],
  },
  {
    id: 'anemia',
    code: 'D50.9',
    name: 'Iron-deficiency anemia',
    category: 'Hematology',
    meds: ['ferrous-sulfate', 'vit-b-complex'],
  },
  {
    id: 'dysmen',
    code: 'N94.6',
    name: 'Dysmenorrhea',
    category: 'OB-Gyne',
    meds: ['mefenamic', 'paracetamol'],
  },
  {
    id: 'skin',
    code: 'L08.9',
    name: 'Skin infection, bacterial',
    category: 'Dermatology',
    meds: ['co-amoxiclav', 'cefalexin'],
  },
];

// ─────────── Medicines (DOH Essentials List) ───────────
export const MEDICINES: Medicine[] = [
  {
    id: 'paracetamol',
    generic: 'Paracetamol',
    dose: '500 mg',
    form: 'tablet',
    class: 'Analgesic / Antipyretic',
    stock: 1240,
    govSupplied: true,
  },
  {
    id: 'amoxicillin',
    generic: 'Amoxicillin',
    dose: '500 mg',
    form: 'capsule',
    class: 'Antibiotic',
    stock: 320,
    govSupplied: true,
  },
  {
    id: 'co-amoxiclav',
    generic: 'Co-amoxiclav',
    dose: '625 mg',
    form: 'tablet',
    class: 'Antibiotic',
    stock: 84,
    govSupplied: true,
  },
  {
    id: 'cefalexin',
    generic: 'Cefalexin',
    dose: '500 mg',
    form: 'capsule',
    class: 'Antibiotic',
    stock: 0,
    govSupplied: true,
  },
  {
    id: 'losartan',
    generic: 'Losartan',
    dose: '50 mg',
    form: 'tablet',
    class: 'ARB / Antihypertensive',
    stock: 612,
    govSupplied: true,
  },
  {
    id: 'amlodipine',
    generic: 'Amlodipine',
    dose: '5 mg',
    form: 'tablet',
    class: 'CCB / Antihypertensive',
    stock: 480,
    govSupplied: true,
  },
  {
    id: 'hctz',
    generic: 'Hydrochlorothiazide',
    dose: '25 mg',
    form: 'tablet',
    class: 'Thiazide diuretic',
    stock: 210,
    govSupplied: true,
  },
  {
    id: 'metformin',
    generic: 'Metformin',
    dose: '500 mg',
    form: 'tablet',
    class: 'Biguanide / Antidiabetic',
    stock: 940,
    govSupplied: true,
  },
  {
    id: 'glimepiride',
    generic: 'Glimepiride',
    dose: '2 mg',
    form: 'tablet',
    class: 'Sulfonylurea',
    stock: 64,
    govSupplied: true,
  },
  {
    id: 'salbutamol-neb',
    generic: 'Salbutamol',
    dose: '1 mg/mL',
    form: 'nebule 2.5 mL',
    class: 'Bronchodilator',
    stock: 156,
    govSupplied: true,
  },
  {
    id: 'salbutamol-tab',
    generic: 'Salbutamol',
    dose: '2 mg',
    form: 'tablet',
    class: 'Bronchodilator',
    stock: 280,
    govSupplied: true,
  },
  {
    id: 'cetirizine',
    generic: 'Cetirizine',
    dose: '10 mg',
    form: 'tablet',
    class: 'Antihistamine',
    stock: 410,
    govSupplied: true,
  },
  {
    id: 'mefenamic',
    generic: 'Mefenamic acid',
    dose: '500 mg',
    form: 'capsule',
    class: 'NSAID',
    stock: 380,
    govSupplied: true,
  },
  {
    id: 'ferrous-sulfate',
    generic: 'Ferrous sulfate',
    dose: '325 mg',
    form: 'tablet',
    class: 'Iron supplement',
    stock: 720,
    govSupplied: true,
  },
  {
    id: 'vit-b-complex',
    generic: 'Vitamin B complex',
    dose: '—',
    form: 'tablet',
    class: 'Vitamin',
    stock: 1100,
    govSupplied: true,
  },
  {
    id: 'loperamide',
    generic: 'Loperamide',
    dose: '2 mg',
    form: 'capsule',
    class: 'Antidiarrheal',
    stock: 210,
    govSupplied: true,
  },
  {
    id: 'ors',
    generic: 'Oral rehydration salts',
    dose: '—',
    form: 'sachet',
    class: 'Electrolyte',
    stock: 540,
    govSupplied: true,
  },
];

// ─────────── Patients ───────────
export const PATIENTS: Patient[] = [
  {
    id: 'p-001',
    pin: '0429-8821-013',
    initials: 'NB',
    lastName: 'Bautista',
    firstName: 'Norma',
    middleName: 'Domingo',
    honorific: 'Mrs.',
    sex: 'F',
    birthdate: '1962-04-12',
    age: 63,
    barangay: 'Santo Rosario',
    city: 'Iba',
    philhealth: '12-345678901-2',
    contact: '0917-555-1024',
    conditions: ['Hypertension', 'Mild osteoarthritis'],
    allergies: ['Sulfa drugs'],
    photo: '👵🏽',
    lastVisit: '2026-05-09',
    vitals: { bp: '152/94', hr: 78, temp: 36.7, wt: 64, ht: 152 },
    findings:
      'Px presents for monthly BP check. Reports occasional headache, nape pain, no chest pain or dyspnea. Compliant with Losartan 50mg OD. BP today 152/94 (elevated). PE: awake, alert, NIRD. Heart: NRRR, no murmurs. Lungs: clear. Plan: increase Losartan to 100mg, follow up in 4 weeks.',
    activeRx: [
      {
        medId: 'losartan',
        tablets: 30,
        perDay: 1,
        days: 30,
        started: '2026-04-10',
        refillDue: '2026-05-10',
      },
    ],
    history: [
      {
        date: '2026-04-10',
        dx: 'Hypertension, essential',
        doctor: 'Dr. Aquino-Dela Cruz',
        rx: 'Losartan 50mg, 1 tab OD × 30 days',
      },
      {
        date: '2026-03-12',
        dx: 'Hypertension, essential',
        doctor: 'Dr. Aquino-Dela Cruz',
        rx: 'Losartan 50mg, 1 tab OD × 30 days',
      },
      {
        date: '2026-02-14',
        dx: 'Hypertension + URI',
        doctor: 'Dr. Valdez',
        rx: 'Losartan + Paracetamol PRN',
      },
    ],
  },
  {
    id: 'p-002',
    pin: '0118-7702-554',
    initials: 'FS',
    lastName: 'Soriano',
    firstName: 'Felicidad',
    middleName: 'Reyes',
    honorific: 'Grandma',
    sex: 'F',
    birthdate: '1955-01-18',
    age: 71,
    barangay: 'Poblacion',
    city: 'Botolan',
    philhealth: '12-987654321-0',
    contact: '0928-441-7720',
    conditions: ['Type 2 Diabetes', 'Hypertension'],
    allergies: [],
    photo: '👵🏼',
    lastVisit: '2026-05-15',
    vitals: { bp: '138/86', hr: 72, temp: 36.5, wt: 58, ht: 148 },
    findings:
      'F/U for DM2 + HTN. FBS today 168 mg/dL (slightly elevated). Reports good adherence to Metformin BID. Denies polyuria/polydipsia. Feet exam unremarkable, pedal pulses good bilaterally. Plan: continue Metformin, add Amlodipine 5mg OD for BP control.',
    activeRx: [
      {
        medId: 'metformin',
        tablets: 60,
        perDay: 2,
        days: 30,
        started: '2026-04-15',
        refillDue: '2026-05-15',
      },
      {
        medId: 'amlodipine',
        tablets: 30,
        perDay: 1,
        days: 30,
        started: '2026-05-15',
        refillDue: '2026-06-14',
      },
    ],
    history: [
      {
        date: '2026-05-15',
        dx: 'DM2 + HTN',
        doctor: 'Dr. Aquino-Dela Cruz',
        rx: 'Metformin + Amlodipine',
      },
      {
        date: '2026-04-15',
        dx: 'DM2',
        doctor: 'Dr. Aquino-Dela Cruz',
        rx: 'Metformin 500mg BID',
      },
      {
        date: '2026-03-15',
        dx: 'DM2',
        doctor: 'Dr. Soriano',
        rx: 'Metformin 500mg BID',
      },
    ],
  },
  {
    id: 'p-003',
    pin: '0207-9120-447',
    initials: 'CV',
    lastName: 'Velasco',
    firstName: 'Crispin',
    middleName: 'Aguilar',
    honorific: 'Mr.',
    sex: 'M',
    birthdate: '1968-02-07',
    age: 58,
    barangay: 'Matain',
    city: 'Subic',
    philhealth: '12-554471882-3',
    contact: '0917-220-9981',
    conditions: ['Hypertension'],
    allergies: ['Penicillin'],
    photo: '👨🏽‍🦳',
    lastVisit: '2026-05-18',
    vitals: { bp: '144/90', hr: 82, temp: 36.8, wt: 78, ht: 168 },
    findings:
      'Px is a 58/M tricycle driver, known HTN × 6 yrs. Comes in for refill. No chest pain, no dyspnea on exertion. Denies smoking, occasional alcohol. PE: BMI 27.6 (overweight). BP 144/90. Plan: continue Amlodipine 10mg OD, lifestyle counseling, recheck in 1 month.',
    activeRx: [
      {
        medId: 'amlodipine',
        tablets: 30,
        perDay: 1,
        days: 30,
        started: '2026-05-18',
        refillDue: '2026-06-17',
      },
    ],
    history: [
      {
        date: '2026-05-18',
        dx: 'Hypertension',
        doctor: 'Dr. Valdez',
        rx: 'Amlodipine 10mg OD',
      },
      {
        date: '2026-04-20',
        dx: 'Hypertension',
        doctor: 'Dr. Valdez',
        rx: 'Amlodipine 5mg OD',
      },
    ],
  },
  {
    id: 'p-004',
    pin: '0612-9248-018',
    initials: 'MP',
    lastName: 'Dela Peña',
    firstName: 'Marissa',
    middleName: 'Castro',
    honorific: 'Ms.',
    sex: 'F',
    birthdate: '1992-06-22',
    age: 33,
    barangay: 'Pundaquit',
    city: 'San Antonio',
    philhealth: '12-118822554-7',
    contact: '0998-771-3344',
    conditions: ['Bronchial asthma'],
    allergies: ['Aspirin'],
    photo: '👩🏻',
    lastVisit: '2026-05-20',
    vitals: { bp: '118/74', hr: 88, temp: 37.0, wt: 52, ht: 158 },
    findings:
      'Px c/o cough × 4 days with wheezing, worse at night. PEF reduced. Known asthmatic since childhood. Triggers: dust, weather change. PE: bilateral wheezes on auscultation, no rales. SpO2 96% RA. Plan: Salbutamol nebulization q6h PRN × 5 days, follow-up if no improvement.',
    activeRx: [
      {
        medId: 'salbutamol-neb',
        tablets: 20,
        perDay: 4,
        days: 5,
        started: '2026-05-20',
        refillDue: '2026-05-25',
      },
    ],
    history: [
      {
        date: '2026-05-20',
        dx: 'Asthma exacerbation',
        doctor: 'Dr. Bautista',
        rx: 'Salbutamol neb q6h × 5d',
      },
      {
        date: '2025-11-08',
        dx: 'Asthma, mild',
        doctor: 'Dr. Bautista',
        rx: 'Salbutamol PRN',
      },
    ],
  },
  {
    id: 'p-005',
    pin: '0915-0419-227',
    initials: 'JR',
    lastName: 'Ramos',
    firstName: 'Joselito',
    middleName: 'Bunag',
    honorific: 'Mr.',
    sex: 'M',
    birthdate: '1980-09-15',
    age: 45,
    barangay: 'Central',
    city: 'San Marcelino',
    philhealth: '12-339884112-5',
    contact: '0917-114-4023',
    conditions: ['Hypertension', 'Dyslipidemia'],
    allergies: [],
    photo: '👨🏽',
    lastVisit: '2026-05-21',
    vitals: { bp: '150/92', hr: 76, temp: 36.6, wt: 82, ht: 172 },
    findings:
      'Px referred from BHW for elevated BP at home (avg 148/90 × 3 days). First clinic visit. Denies headache, blurring of vision, chest pain. Family Hx: father had stroke at 60. PE: unremarkable. ECG: NSR. Plan: start Losartan 50mg OD, diet/exercise counseling, lab work-up.',
    activeRx: [
      {
        medId: 'losartan',
        tablets: 30,
        perDay: 1,
        days: 30,
        started: '2026-05-21',
        refillDue: '2026-06-20',
      },
    ],
    history: [
      {
        date: '2026-05-21',
        dx: 'Hypertension, newly diagnosed',
        doctor: 'Dr. Pascual',
        rx: 'Losartan 50mg OD',
      },
    ],
  },
  {
    id: 'p-006',
    pin: '0822-1903-668',
    initials: 'JC',
    lastName: 'Castro',
    firstName: 'Jenelyn',
    middleName: 'Tan',
    honorific: '—',
    sex: 'F',
    birthdate: '2019-08-22',
    age: 6,
    barangay: 'South Poblacion',
    city: 'Masinloc',
    philhealth: '—',
    contact: '0917-552-8821 (mother)',
    conditions: [],
    allergies: [],
    photo: '👧🏻',
    lastVisit: '2026-05-19',
    vitals: { bp: '98/62', hr: 110, temp: 38.4, wt: 19, ht: 112 },
    findings:
      '6 y/o F with fever × 2 days (Tmax 39.1°C), cough, runny nose. No ear pain, no rash. PE: pharynx erythematous, tonsils +1 no exudate. Lungs clear. No signs of severe pneumonia. Plan: Amoxicillin 250mg/5mL, 1 tsp TID × 7 days, Paracetamol drops PRN.',
    activeRx: [
      {
        medId: 'amoxicillin',
        tablets: 21,
        perDay: 3,
        days: 7,
        started: '2026-05-19',
        refillDue: '2026-05-26',
      },
    ],
    history: [
      {
        date: '2026-05-19',
        dx: 'Acute pharyngitis',
        doctor: 'Dr. Mendoza',
        rx: 'Amoxicillin + Paracetamol PRN',
      },
    ],
  },
  {
    id: 'p-007',
    pin: '0301-7700-994',
    initials: 'RG',
    lastName: 'Garcia',
    firstName: 'Roel',
    middleName: 'Esquivel',
    honorific: 'Mr.',
    sex: 'M',
    birthdate: '1973-03-01',
    age: 53,
    barangay: 'Uacon',
    city: 'Candelaria',
    philhealth: '12-883112447-0',
    contact: '0927-883-0019',
    conditions: ['Type 2 Diabetes'],
    allergies: [],
    photo: '👨🏽‍🦱',
    lastVisit: '2026-05-04',
    vitals: { bp: '128/82', hr: 74, temp: 36.5, wt: 76, ht: 170 },
    findings:
      'Known DM2 × 4 yrs, on Metformin 500mg BID. FBS today 142 mg/dL. Reports occasional missed doses (forgot). No symptoms. Foot exam: monofilament intact. Plan: continue Metformin, reinforce compliance, refer to BHW for daily check-ins.',
    activeRx: [
      {
        medId: 'metformin',
        tablets: 60,
        perDay: 2,
        days: 30,
        started: '2026-05-04',
        refillDue: '2026-06-03',
      },
    ],
    history: [
      {
        date: '2026-05-04',
        dx: 'DM2',
        doctor: 'Dr. Pascual',
        rx: 'Metformin 500mg BID',
      },
      {
        date: '2026-04-04',
        dx: 'DM2',
        doctor: 'Dr. Pascual',
        rx: 'Metformin 500mg BID',
      },
    ],
  },
  {
    id: 'p-008',
    pin: '0506-2211-883',
    initials: 'RM',
    lastName: 'Manabat',
    firstName: 'Rosalinda',
    middleName: 'Cruz',
    honorific: 'Mrs.',
    sex: 'F',
    birthdate: '1997-05-06',
    age: 29,
    barangay: 'San Roque',
    city: 'Castillejos',
    philhealth: '12-441100887-1',
    contact: '0917-883-9921',
    conditions: ['Iron-deficiency anemia (postpartum)'],
    allergies: [],
    photo: '👩🏽',
    lastVisit: '2026-05-12',
    vitals: { bp: '108/70', hr: 86, temp: 36.6, wt: 54, ht: 156 },
    findings:
      'Postpartum (2 mos), c/o easy fatigability and pallor. Hgb 9.4 g/dL (mild-moderate anemia). Diet history poor, breastfeeding. PE: conjunctival pallor noted. Plan: Ferrous sulfate 325mg OD × 60 days, Vit B complex OD, dietary counseling.',
    activeRx: [
      {
        medId: 'ferrous-sulfate',
        tablets: 60,
        perDay: 1,
        days: 60,
        started: '2026-05-12',
        refillDue: '2026-07-11',
      },
      {
        medId: 'vit-b-complex',
        tablets: 60,
        perDay: 1,
        days: 60,
        started: '2026-05-12',
        refillDue: '2026-07-11',
      },
    ],
    history: [
      {
        date: '2026-05-12',
        dx: 'Postpartum anemia',
        doctor: 'Dr. Bautista',
        rx: 'Ferrous SO4 + Vit B',
      },
    ],
  },
];

// ─────────── Refill alerts (computed) ───────────
export const REFILL_ALERTS: RefillAlert[] = PATIENTS.flatMap((p) =>
  p.activeRx.map((rx: ActiveRx): RefillAlert => {
    const diff = daysFromNow(rx.refillDue);
    let status: RefillStatus = 'ok';
    if (diff < 0) status = 'overdue';
    else if (diff <= 3) status = 'due';
    else if (diff <= 7) status = 'soon';
    return {
      patientId: p.id,
      medId: rx.medId,
      refillDue: rx.refillDue,
      diff,
      status,
      rx,
    };
  }),
).filter((a) => a.status !== 'ok');

// ─────────── Helpers ───────────
export const findPatient = (id: string | null | undefined): Patient | undefined =>
  PATIENTS.find((p) => p.id === id);

export const findMed = (id: string): Medicine | undefined =>
  MEDICINES.find((m) => m.id === id);

export const findDx = (id: string): Diagnosis | undefined =>
  DIAGNOSES.find((d) => d.id === id);

export const findDoc = (id: string | null | undefined): Doctor | undefined =>
  DOCTORS.find((d) => d.id === id);

export const computeRefillDate = (startDate: string, days: number): string => {
  const d = new Date(startDate);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
