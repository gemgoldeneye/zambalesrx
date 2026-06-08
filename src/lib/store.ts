// Session store — who is logged in, in which role.
// MVP: persisted to sessionStorage so refresh keeps you signed in.
// Production: backed by DOH SSO + server session.

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Role } from '@/mocks/types';

type SessionState = {
  role: Role;
  doctorId: string | null;
  setRole: (role: Role) => void;
  setDoctorId: (id: string | null) => void;
  signOut: () => void;
};

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      role: 'physician',
      doctorId: 'dr-aquino',
      setRole: (role) => set({ role }),
      setDoctorId: (doctorId) => set({ doctorId }),
      signOut: () => set({ role: 'physician', doctorId: null }),
    }),
    {
      name: 'zambalesrx.session',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
