import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Avatar, Button, Card, Chip, Icon } from '@/components/ui';
import { DOCTORS } from '@/mocks/data';
import { useSession } from '@/lib/store';
import { useT } from '@/i18n';
import type { IconName } from '@/components/ui';
import type { Role } from '@/mocks/types';

type RoleTile = {
  id: Role;
  icon: IconName;
  accent: string;
};

const ROLE_TILES: RoleTile[] = [
  { id: 'physician', icon: 'user', accent: 'var(--acc-physician)' },
  { id: 'facility', icon: 'facility', accent: 'var(--acc-facility)' },
  { id: 'pharmacist', icon: 'pill', accent: 'var(--acc-pharm)' },
  { id: 'bhw', icon: 'village', accent: 'var(--acc-bhw)' },
  { id: 'government', icon: 'activity', accent: 'var(--acc-gov)' },
  { id: 'patient', icon: 'heart', accent: 'var(--acc-patient)' },
];

const DOCTOR_HUES = [220, 260, 200, 180, 240, 280];

const homePathForRole = (role: Role): string => {
  if (role === 'facility' || role === 'pharmacist') return '/facility';
  if (role === 'bhw') return '/bhw';
  return '/home';
};

export default function Login() {
  const navigate = useNavigate();
  const t = useT();
  const setRole = useSession((s) => s.setRole);
  const setDoctorId = useSession((s) => s.setDoctorId);
  const initialRole = useSession((s) => s.role);
  const initialDoctorId = useSession((s) => s.doctorId);

  const [role, selectRole] = useState<Role>(initialRole);
  const [docId, selectDoc] = useState<string>(initialDoctorId ?? DOCTORS[0]!.id);

  const enter = () => {
    setRole(role);
    setDoctorId(role === 'physician' ? docId : null);
    navigate(homePathForRole(role));
  };

  return (
    <div
      className="in login-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.05fr)',
        gap: 56,
        paddingTop: 24,
      }}
    >
      <div style={{ paddingRight: 12 }}>
        <div className="eyebrow" style={{ color: 'var(--teal-700)' }}>
          {t.login.eyebrow}
        </div>
        <h1 className="h1" style={{ margin: '16px 0 18px' }}>
          {t.login.headline1}
          <em style={{ fontStyle: 'italic', color: 'var(--teal-700)' }}>
            {t.login.headlineAccent}
          </em>
          {t.login.headline2}
        </h1>
        <p
          style={{
            fontSize: 17,
            color: 'var(--ink-500)',
            lineHeight: 1.55,
            maxWidth: 520,
            margin: 0,
          }}
        >
          {t.login.subhead}
        </p>

        <div style={{ marginTop: 32, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {[
            { k: '1.2M', l: t.login.stats.served },
            { k: '44', l: t.login.stats.rhus },
            { k: '286', l: t.login.stats.barangays },
          ].map((s) => (
            <div key={s.l}>
              <div
                className="serif"
                style={{ fontSize: 36, lineHeight: 1, color: 'var(--teal-800)' }}
              >
                {s.k}
              </div>
              <div className="tiny" style={{ marginTop: 6 }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card style={{ padding: 28, boxShadow: 'var(--sh-3)' }}>
        <div className="eyebrow">{t.login.cardEyebrow}</div>
        <h3 className="h3" style={{ marginTop: 8, marginBottom: 18 }}>
          {t.login.cardTitle}
        </h3>

        <div
          role="radiogroup"
          aria-label={t.login.rolePickerAriaLabel}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
        >
          {ROLE_TILES.map((r) => {
            const selected = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => selectRole(r.id)}
                style={{
                  all: 'unset',
                  cursor: 'pointer',
                  padding: '12px 14px',
                  border: `1px solid ${selected ? r.accent : 'var(--line)'}`,
                  background: selected
                    ? `color-mix(in srgb, ${r.accent} 8%, var(--surface))`
                    : 'var(--surface)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  transition: 'all .15s ease',
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9,
                    background: selected ? r.accent : 'var(--surface-2)',
                    color: selected ? '#fff' : r.accent,
                    display: 'grid',
                    placeItems: 'center',
                    transition: 'all .15s ease',
                    flexShrink: 0,
                  }}
                >
                  <Icon name={r.icon} size={16} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{t.roles[r.id]}</div>
                  <div className="tiny" style={{ marginTop: 2, lineHeight: 1.3 }}>
                    {t.login.descriptions[r.id]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {role === 'physician' && (
          <div className="in" style={{ marginTop: 24 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              {t.login.doctorPickerEyebrow}
            </div>
            <div
              role="radiogroup"
              aria-label={t.login.doctorPickerAriaLabel}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                maxHeight: 280,
                overflowY: 'auto',
                padding: 2,
              }}
            >
              {DOCTORS.map((d, i) => {
                const selected = docId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => selectDoc(d.id)}
                    style={{
                      all: 'unset',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '10px 12px',
                      borderRadius: 14,
                      background: selected ? 'var(--teal-50)' : 'var(--surface-2)',
                      border: `1px solid ${selected ? 'var(--teal-100)' : 'transparent'}`,
                      transition: 'all .15s ease',
                    }}
                  >
                    <Avatar
                      initials={d.initials}
                      size={40}
                      hue={DOCTOR_HUES[i % DOCTOR_HUES.length]}
                      ring={selected}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>
                        {d.title} {d.name}
                      </div>
                      <div
                        className="tiny"
                        style={{ color: 'var(--teal-700)', fontWeight: 500, marginTop: 1 }}
                      >
                        {d.specialty}
                      </div>
                      <div className="tiny" style={{ marginTop: 1 }}>
                        {d.facility}
                      </div>
                    </div>
                    <Chip
                      variant={selected ? 'default' : 'muted'}
                      icon={selected ? 'check' : undefined}
                    >
                      {selected ? t.login.chipSelected : t.login.chipChoose}
                    </Chip>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginTop: 24,
          }}
        >
          <Button
            variant="primary"
            size="lg"
            iconRight="arrowRight"
            onClick={enter}
            style={{ flex: 1 }}
          >
            {t.login.cta}
          </Button>
          <div className="tiny" style={{ maxWidth: 140, lineHeight: 1.3 }}>
            {t.login.secured}
          </div>
        </div>
      </Card>
    </div>
  );
}
