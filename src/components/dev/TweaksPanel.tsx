// TweaksPanel — DEV-only floating panel for previewing role / palette / dark /
// density / language combinations without redeploying. The framework hides
// the import-time identifier behind `import.meta.env.DEV` so it tree-shakes
// out of production builds.

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '@/components/ui';
import { useSession } from '@/lib/store';
import { useTweaks, type Density, type Lang, type Palette } from '@/lib/tweaks';
import type { Role } from '@/mocks/types';

const ROLES: Array<{ value: Role; label: string }> = [
  { value: 'physician', label: 'Physician' },
  { value: 'facility', label: 'Facility' },
  { value: 'pharmacist', label: 'Pharmacist' },
  { value: 'bhw', label: 'BHW' },
  { value: 'government', label: 'Gov / DOH' },
  { value: 'patient', label: 'Patient' },
];

const PALETTES: Palette[] = ['blue', 'teal', 'sun', 'coral'];
const DENSITIES: Density[] = ['compact', 'regular', 'comfy'];
const LANGUAGES: Array<{ value: Lang; label: string }> = [
  { value: 'en', label: 'English' },
  { value: 'tl', label: 'Taglish' },
];

const PALETTE_SWATCH: Record<Palette, string> = {
  blue: '#1657c4',
  teal: '#0e7c7b',
  sun: '#a05a26',
  coral: '#b9434d',
};

function TweakSection({ label }: { label: string }) {
  return (
    <div
      style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        color: 'var(--ink-500)',
        marginTop: 12,
        marginBottom: 6,
      }}
    >
      {label}
    </div>
  );
}

type RadioOption<T extends string> = { value: T; label: string; swatch?: string };

function TweakRadio<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<RadioOption<T>>;
  onChange: (v: T) => void;
}) {
  const groupId = useId();
  return (
    <div style={{ marginBottom: 8 }}>
      <label
        htmlFor={groupId}
        style={{
          display: 'block',
          fontSize: 11,
          color: 'var(--ink-500)',
          marginBottom: 4,
        }}
      >
        {label}
      </label>
      <div role="radiogroup" id={groupId} style={{ display: 'flex', gap: 4 }}>
        {options.map((opt) => {
          const on = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(opt.value)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                flex: 1,
                padding: '6px 4px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                textAlign: 'center',
                background: on ? 'var(--teal-700)' : 'var(--surface-2)',
                color: on ? '#fff' : 'var(--ink-700)',
                border: `1px solid ${on ? 'var(--teal-700)' : 'var(--line)'}`,
                transition: 'all .12s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              {opt.swatch && (
                <span
                  aria-hidden="true"
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: opt.swatch,
                    border: '1px solid rgba(0,0,0,.1)',
                  }}
                />
              )}
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TweakSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <div style={{ marginBottom: 8 }}>
      <label
        htmlFor={id}
        style={{
          display: 'block',
          fontSize: 11,
          color: 'var(--ink-500)',
          marginBottom: 4,
        }}
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        style={{
          width: '100%',
          padding: '8px 10px',
          border: '1px solid var(--line)',
          borderRadius: 8,
          background: 'var(--surface)',
          color: 'var(--ink-900)',
          fontSize: 13,
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TweakToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      style={{
        all: 'unset',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '6px 0',
        marginBottom: 4,
        width: '100%',
      }}
    >
      <span style={{ fontSize: 12, color: 'var(--ink-700)' }}>{label}</span>
      <span
        aria-hidden="true"
        style={{
          width: 32,
          height: 18,
          borderRadius: 999,
          background: value ? 'var(--teal-700)' : 'var(--surface-2)',
          border: '1px solid var(--line)',
          position: 'relative',
          transition: 'background .12s ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 1,
            left: value ? 15 : 1,
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 1px 2px rgba(0,0,0,.2)',
            transition: 'left .12s ease',
          }}
        />
      </span>
    </button>
  );
}

function PanelShell({
  children,
  open,
  onClose,
}: {
  children: ReactNode;
  open: boolean;
  onClose: () => void;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={sheetRef}
      role="region"
      aria-label="Developer tweaks panel"
      style={{
        position: 'fixed',
        right: 16,
        bottom: 72,
        width: 280,
        maxHeight: 'calc(100vh - 120px)',
        overflowY: 'auto',
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: 14,
        padding: '14px 16px 18px',
        boxShadow: 'var(--sh-3)',
        zIndex: 90,
        fontFamily: 'var(--f-ui)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="sparkle" size={14} color="var(--teal-700)" />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Dev tweaks</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tweaks panel"
          style={{
            all: 'unset',
            cursor: 'pointer',
            width: 24,
            height: 24,
            borderRadius: 6,
            display: 'grid',
            placeItems: 'center',
            color: 'var(--ink-500)',
          }}
        >
          <Icon name="x" size={14} />
        </button>
      </div>
      <div className="tiny" style={{ marginBottom: 4 }}>
        Preview every role × palette × density × theme without rebuilding.
      </div>
      {children}
    </div>
  );
}

export function TweaksPanel() {
  const role = useSession((s) => s.role);
  const setRole = useSession((s) => s.setRole);

  const palette = useTweaks((s) => s.palette);
  const density = useTweaks((s) => s.density);
  const dark = useTweaks((s) => s.dark);
  const language = useTweaks((s) => s.language);
  const panelOpen = useTweaks((s) => s.panelOpen);
  const setPalette = useTweaks((s) => s.setPalette);
  const setDensity = useTweaks((s) => s.setDensity);
  const setDark = useTweaks((s) => s.setDark);
  const setLanguage = useTweaks((s) => s.setLanguage);
  const setPanelOpen = useTweaks((s) => s.setPanelOpen);
  const reset = useTweaks((s) => s.reset);

  return (
    <>
      <button
        type="button"
        onClick={() => setPanelOpen(!panelOpen)}
        aria-expanded={panelOpen}
        aria-controls="tweaks-panel"
        title="Toggle dev tweaks panel"
        style={{
          position: 'fixed',
          right: 16,
          bottom: 16,
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: panelOpen ? 'var(--teal-700)' : 'var(--surface)',
          color: panelOpen ? '#fff' : 'var(--ink-700)',
          border: '1px solid var(--line)',
          boxShadow: 'var(--sh-2)',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          zIndex: 91,
          transition: 'all .15s ease',
        }}
      >
        <Icon name={panelOpen ? 'x' : 'sparkle'} size={18} />
      </button>

      <PanelShell open={panelOpen} onClose={() => setPanelOpen(false)}>
        <TweakSection label="Role" />
        <TweakSelect<Role>
          label="View as"
          value={role}
          options={ROLES}
          onChange={(r) => setRole(r)}
        />

        <TweakSection label="Theme" />
        <TweakRadio<Palette>
          label="Palette"
          value={palette}
          options={PALETTES.map((p) => ({ value: p, label: p, swatch: PALETTE_SWATCH[p] }))}
          onChange={setPalette}
        />
        <TweakToggle label="Dark mode" value={dark} onChange={setDark} />

        <TweakSection label="Density" />
        <TweakRadio<Density>
          label="Layout"
          value={density}
          options={DENSITIES.map((d) => ({ value: d, label: d }))}
          onChange={setDensity}
        />

        <TweakSection label="Language" />
        <TweakRadio<Lang>
          label="Copy"
          value={language}
          options={LANGUAGES}
          onChange={setLanguage}
        />

        <div className="hr" style={{ margin: '14px 0 10px' }} />
        <button
          type="button"
          onClick={reset}
          style={{
            all: 'unset',
            cursor: 'pointer',
            fontSize: 12,
            color: 'var(--ink-500)',
            textAlign: 'center',
            width: '100%',
            padding: '6px 0',
          }}
        >
          Reset to defaults
        </button>
      </PanelShell>
    </>
  );
}
