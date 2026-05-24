// Pangasinan Rx — strings dictionary.
// Every visible string the UI renders lives here. `en` and `tl` are sibling
// implementations that conform to the same Dict shape.

export type Dict = {
  app: {
    name: string;
    tagline: string;
    footerSuffix: string;
  };
  nav: {
    home: string;
    facility: string;
    bhw: string;
    signOut: string;
    primary: string;
    skipToContent: string;
  };
  roles: {
    physician: string;
    facility: string;
    pharmacist: string;
    bhw: string;
    government: string;
    patient: string;
  };
  login: {
    eyebrow: string;
    headline1: string;
    headlineAccent: string;
    headline2: string;
    subhead: string;
    stats: { served: string; rhus: string; barangays: string };
    cardEyebrow: string;
    cardTitle: string;
    rolePickerAriaLabel: string;
    doctorPickerEyebrow: string;
    doctorPickerAriaLabel: string;
    chipChoose: string;
    chipSelected: string;
    cta: string;
    secured: string;
    descriptions: {
      physician: string;
      facility: string;
      pharmacist: string;
      bhw: string;
      government: string;
      patient: string;
    };
  };
  home: {
    welcome: string;
    summary: { konsultaQueue: string; refillsDue: string };
    searchEyebrow: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    searchEmpty: (q: string) => string;
    searchEmptyHint: string;
    searchHint: string;
    queueTitle: string;
    queueSubtitle: string;
    queueChip: (n: number) => string;
    refillsTitle: string;
    refillsSubtitle: string;
    generalCheckup: string;
  };
  patient: {
    back: string;
    eyebrow: string;
    chips: {
      ageSex: (age: number, female: boolean) => string;
      allergy: (list: string) => string;
    };
    fields: { pin: string; contact: string; lastVisit: string };
    actions: { startKonsulta: string; continueFromLast: string };
    sections: {
      vitalsEyebrow: string;
      findings: string;
      edit: string;
      conditions: string;
      activeRx: string;
      noActiveRx: string;
      noActiveRxHint: string;
      history: string;
      noHistory: string;
      noHistoryHint: string;
    };
    notFound: {
      headline: string;
      description: (id: string) => string;
      back: string;
    };
    rxLine: (tablets: number, form: string, perDay: number, days: number) => string;
  };
  prescribe: {
    back: string;
    steps: {
      diagnosis: { label: string; hint: string };
      medicine: { label: string; hint: string };
      dosage: { label: string; hint: string };
      review: { label: string; hint: string };
    };
    stepOf: (current: number, total: number) => string;
    diagnosis: { ariaLabel: string };
    medicine: {
      ariaLabel: string;
      suggestedFor: (names: string) => string;
      allEssentials: string;
      showAll: string;
      showSuggested: string;
      empty: { headline: string; description: string; cta: string };
      stock: { ok: (n: number) => string; low: (n: number) => string; oos: string };
      govSupplied: string;
    };
    dosage: {
      timesPerDay: string;
      decrement: string;
      increment: string;
      duration: string;
      daysCustom: string;
      govSupply: string;
      refillAutoFlag: string;
      sigLabel: string;
      sigPlaceholder: string;
      remove: string;
      perDayLabels: Record<1 | 2 | 3 | 4 | 5 | 6, string>;
      perDayAbbr: Record<1 | 2 | 3 | 4 | 5 | 6, string>;
    };
    review: {
      title: string;
      diagnoses: string;
      noDiagnoses: string;
      medications: string;
      noMedications: string;
      sig: string;
      refill: string;
      prescribedBy: string;
      patient: string;
    };
    context: { prescribingAs: string; cancel: string };
    actionBar: {
      dxCount: (n: number) => string;
      medsCount: (n: number) => string;
      totalUnits: (n: number) => string;
      back: string;
      continue: string;
      generate: string;
    };
  };
  resibo: {
    brand: string;
    network: string;
    number: string;
    patient: string;
    prescribedBy: string;
    diagnoses: string;
    noDiagnoses: string;
    medicationsDispensed: string;
    itemSummary: (items: number, total: number) => string;
    refillOpens: (date: string) => string;
    signature: string;
    physicianSuffix: string;
    generatedDigitally: (date: string) => string;
    validFor: string;
    scanCard: { eyebrow: string; pharmacistLine: string; bhwLine: string };
    actions: { print: string; pdf: string; sendToPharmacy: string; done: string; viewPatient: string };
    explainer: {
      eyebrow: string;
      steps: [string, string, string, string];
    };
    notGenerated: { headline: string; description: string; cta: string };
    srHeading: (rxNumber: string, name: string) => string;
  };
  facility: {
    eyebrowFacility: string;
    title: string;
    subtitle: (n: number) => string;
    scanCta: string;
    filterAriaLabel: string;
    filterAll: (n: number) => string;
    filterOverdue: (n: number) => string;
    filterDue: (n: number) => string;
    filterSoon: (n: number) => string;
    sortNote: string;
    rowFormSuffix: (form: string) => string;
    rowPerDaySuffix: string;
    rowDaysSuffix: string;
    dispense: string;
    dispensed: string;
    emptyHeadline: string;
    emptyDescription: string;
  };
  bhw: {
    eyebrowField: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    filterAll: string;
    barangayHeader: (name: string) => string;
    residentCount: (n: number) => string;
    scanDuringVisit: string;
    statusLabel: { overdue: string; due: string; soon: string };
    daysLate: (n: number) => string;
    daysLeft: (n: number) => string;
    today: string;
    started: (date: string) => string;
    emptyHeadline: string;
    emptyDescription: string;
  };
  qrModal: {
    title: string;
    description: string;
    cancel: string;
    scannerLabel: string;
  };
  status: {
    labels: { overdue: string; due: string; soon: string; ok: string };
    daysLate: (n: number) => string;
    daysLeft: (n: number) => string;
    today: string;
    refillPrefix: string;
  };
  emptySearchByPinNamesOrBarangay: string;
};
