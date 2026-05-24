// Prescribe wizard store.
// Lifecycle: PatientDetail starts a draft → PrescribeFlow mutates it across steps
// → submit() produces a `GeneratedRx` and clears the draft → RxGenerated reads it.

import { create } from 'zustand';
import { TODAY, findDoc, findDx, findMed, findPatient } from '@/mocks/data';
import type {
  ActiveRx,
  Diagnosis,
  GeneratedRx,
  Patient,
} from '@/mocks/types';

export type DraftItem = {
  medId: string;
  perDay: number;
  days: number;
  instructions: string;
};

export type Draft = {
  patientId: string | null;
  diagnoses: string[]; // diagnosis ids
  items: DraftItem[];
  fromLastVisit: boolean;
};

const EMPTY_DRAFT: Draft = {
  patientId: null,
  diagnoses: [],
  items: [],
  fromLastVisit: false,
};

const inferDxFromConditions = (p: Patient): string | undefined => {
  const first = p.conditions[0]?.toLowerCase() ?? '';
  if (!first) return undefined;
  const match = (token: string) => first.includes(token);
  if (match('hypertension')) return 'htn';
  if (match('diabetes')) return 'dm2';
  if (match('asthma')) return 'asthma';
  if (match('anemia')) return 'anemia';
  return undefined;
};

const computeRefillDate = (startDate: string, days: number): string => {
  const d = new Date(startDate);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const tabletsFor = (perDay: number, days: number): number => perDay * days;

const newRxNumber = (): string =>
  `RX-${String(Math.floor(Math.random() * 900_000) + 100_000)}`;

type PrescribeState = {
  draft: Draft;
  generated: GeneratedRx | null;
  startDraft: (patientId: string, opts?: { fromLastVisit?: boolean }) => void;
  toggleDx: (dxId: string) => void;
  addMed: (medId: string) => void;
  removeMed: (medId: string) => void;
  updateItem: (medId: string, patch: Partial<DraftItem>) => void;
  submit: (doctorId: string) => GeneratedRx | null;
  clearGenerated: () => void;
  reset: () => void;
};

const seedItemFromActive = (rx: ActiveRx): DraftItem => ({
  medId: rx.medId,
  perDay: rx.perDay,
  days: rx.days,
  instructions: '',
});

const seedFromPatient = (p: Patient): Pick<Draft, 'diagnoses' | 'items'> => {
  const inferred = inferDxFromConditions(p);
  return {
    diagnoses: inferred ? [inferred] : [],
    items: p.activeRx.map(seedItemFromActive),
  };
};

export const usePrescribe = create<PrescribeState>((set, get) => ({
  draft: EMPTY_DRAFT,
  generated: null,

  startDraft: (patientId, opts = {}) => {
    const fromLastVisit = opts.fromLastVisit ?? false;
    const p = findPatient(patientId);
    if (!p) {
      set({ draft: { ...EMPTY_DRAFT, patientId, fromLastVisit } });
      return;
    }
    if (fromLastVisit) {
      const { diagnoses, items } = seedFromPatient(p);
      set({ draft: { patientId, diagnoses, items, fromLastVisit: true } });
    } else {
      set({ draft: { ...EMPTY_DRAFT, patientId } });
    }
  },

  toggleDx: (dxId) =>
    set((s) => ({
      draft: {
        ...s.draft,
        diagnoses: s.draft.diagnoses.includes(dxId)
          ? s.draft.diagnoses.filter((x) => x !== dxId)
          : [...s.draft.diagnoses, dxId],
      },
    })),

  addMed: (medId) => {
    const existing = get().draft.items.find((i) => i.medId === medId);
    if (existing) return;
    const m = findMed(medId);
    if (!m) return;
    const defaults: DraftItem = {
      medId,
      perDay: 2,
      days: 7,
      instructions: m.form === 'tablet' || m.form === 'capsule' ? 'Take after meals' : '',
    };
    set((s) => ({ draft: { ...s.draft, items: [...s.draft.items, defaults] } }));
  },

  removeMed: (medId) =>
    set((s) => ({
      draft: { ...s.draft, items: s.draft.items.filter((i) => i.medId !== medId) },
    })),

  updateItem: (medId, patch) =>
    set((s) => ({
      draft: {
        ...s.draft,
        items: s.draft.items.map((i) => (i.medId === medId ? { ...i, ...patch } : i)),
      },
    })),

  submit: (doctorId) => {
    const { draft } = get();
    const p = findPatient(draft.patientId);
    const doc = findDoc(doctorId);
    if (!p || !doc) return null;

    const startDate = TODAY.toISOString().slice(0, 10);
    const generated: GeneratedRx = {
      rxNumber: newRxNumber(),
      startDate,
      patient: p,
      doctor: doc,
      diagnoses: draft.diagnoses
        .map(findDx)
        .filter((d): d is Diagnosis => d != null),
      items: draft.items.flatMap((it) => {
        const m = findMed(it.medId);
        if (!m) return [];
        const tablets = tabletsFor(it.perDay, it.days);
        return [
          {
            medId: it.medId,
            perDay: it.perDay,
            days: it.days,
            instructions: it.instructions,
            tablets,
            refillDue: computeRefillDate(startDate, it.days),
            med: m,
          },
        ];
      }),
    };
    set({ generated, draft: EMPTY_DRAFT });
    return generated;
  },

  clearGenerated: () => set({ generated: null }),
  reset: () => set({ draft: EMPTY_DRAFT, generated: null }),
}));

// Helpers exposed for components that need to share the math.
export const dosageLabel = (perDay: number): string =>
  ({
    1: 'OD (once daily)',
    2: 'BID (2×/day)',
    3: 'TID (3×/day)',
    4: 'QID (4×/day)',
    5: '5×/day',
    6: 'Q4H',
  })[perDay] ?? '';

export const dosageAbbr = (perDay: number): string =>
  ({
    1: 'OD',
    2: 'BID',
    3: 'TID',
    4: 'QID',
    5: '5×/d',
    6: 'Q4H',
  })[perDay] ?? '';

export { computeRefillDate, tabletsFor };
