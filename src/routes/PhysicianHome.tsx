import { useEffect, useMemo, useRef, useState } from 'react';
import { Card, Chip, EmptyState, HeartButton, Icon, Input } from '@/components/ui';
import { PatientRow, RefillCard } from '@/components/lists';
import { PATIENTS, REFILL_ALERTS, TODAY, findDoc, findMed } from '@/mocks/data';
import { useSession } from '@/lib/store';
import { useFmtDateLong, useT } from '@/i18n';

const VISIT_TIMES = ['8:30 AM', '9:15 AM', '10:00 AM', '10:45 AM'];

const isEditingTarget = (el: EventTarget | null): boolean => {
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable) return true;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
};

export default function PhysicianHome() {
  const t = useT();
  const fmtDateLong = useFmtDateLong();
  const doctorId = useSession((s) => s.doctorId);
  const doc = findDoc(doctorId);
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  // `/` focuses the PIN search (unless the user is already typing somewhere).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditingTarget(e.target)) return;
      e.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return PATIENTS.filter(
      (p) =>
        p.pin.includes(q) ||
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
        p.barangay.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q),
    );
  }, [query]);

  const refillSorted = useMemo(() => [...REFILL_ALERTS].sort((a, b) => a.diff - b.diff), []);
  const todaysQueue = PATIENTS.slice(0, 4);
  const hasOverdue = refillSorted.some((a) => a.status === 'overdue');

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div
        className="home-welcome-row"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ minWidth: 0, flex: '1 1 380px' }}>
          <div className="eyebrow">{fmtDateLong(TODAY)}</div>
          <h1 className="h2" style={{ margin: '10px 0 0' }}>
            {t.home.welcome},{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--teal-700)' }}>
              {doc?.title} {doc?.name.split(' ')[0] ?? ''}
            </em>
            .
          </h1>
          {doc && (
            <div className="tiny" style={{ marginTop: 8 }}>
              <Icon name="location" size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />
              {doc.facility} · <span className="mono">{doc.license}</span>
            </div>
          )}
        </div>
        <div className="home-summary-cards" style={{ display: 'flex', gap: 10 }}>
          <Card style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, minWidth: 140 }}>
            <Icon name="calendar" size={18} color="var(--teal-700)" />
            <div>
              <div className="tiny" style={{ lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                {t.home.summary.konsultaQueue}
              </div>
              <div className="tabular" style={{ fontWeight: 700, fontSize: 20, marginTop: 4 }}>
                {todaysQueue.length}
              </div>
            </div>
          </Card>
          <Card style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, minWidth: 140 }}>
            <Icon
              name="bell"
              size={18}
              color="var(--sun-700)"
              className={hasOverdue ? 'bell-pulse' : undefined}
            />
            <div>
              <div className="tiny" style={{ lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                {t.home.summary.refillsDue}
              </div>
              <div className="tabular" style={{ fontWeight: 700, fontSize: 20, marginTop: 4 }}>
                {refillSorted.length}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card
        style={{
          background: 'linear-gradient(180deg, var(--teal-50) 0%, var(--surface) 60%)',
          borderColor: 'var(--teal-100)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <Icon name="pin" size={16} color="var(--teal-700)" />
          <span className="eyebrow" style={{ color: 'var(--teal-800)' }}>
            {t.home.searchEyebrow}
          </span>
        </div>
        <Input
          ref={searchRef}
          leadingIcon="search"
          height={52}
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.home.searchPlaceholder}
          aria-label={t.home.searchAriaLabel}
          aria-keyshortcuts="/"
          style={{ fontSize: 16, background: 'var(--surface)' }}
        />
        {results && results.length === 0 && (
          <div style={{ marginTop: 14 }}>
            <EmptyState
              inline
              icon="search"
              iconColor="var(--ink-500)"
              headline={t.home.searchEmpty(query)}
              description={t.home.searchEmptyHint}
            />
          </div>
        )}
        {results && results.length > 0 && (
          <div
            style={{
              marginTop: 14,
              background: 'var(--surface)',
              borderRadius: 10,
              border: '1px solid var(--line)',
              overflow: 'hidden',
              maxHeight: 280,
              overflowY: 'auto',
            }}
          >
            {results.map((p, i) => (
              <div
                key={p.id}
                className="stagger-row"
                data-stagger={Math.min(i, 6)}
                style={{
                  borderTop: i > 0 ? '1px solid var(--line-soft)' : undefined,
                }}
              >
                <PatientRow patient={p} />
              </div>
            ))}
          </div>
        )}
        {!results && (
          <div className="tiny" style={{ marginTop: 12 }}>
            {t.home.searchHint}
          </div>
        )}
      </Card>

      <div className="stack-lg" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)', gap: 20 }}>
        <Card flush>
          <div
            style={{
              padding: '18px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--line-soft)',
            }}
          >
            <div>
              <h3 className="h3" style={{ fontSize: 16 }}>
                {t.home.queueTitle}
              </h3>
              <div className="tiny" style={{ marginTop: 2 }}>
                {t.home.queueSubtitle}
              </div>
            </div>
            <Chip>{t.home.queueChip(todaysQueue.length)}</Chip>
          </div>
          <div style={{ padding: 12 }}>
            {todaysQueue.map((p, i) => (
              <PatientRow
                key={p.id}
                patient={p}
                highlighted={i === 0}
                subline={
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--teal-700)', fontWeight: 500 }}>
                      {p.conditions[0] || t.home.generalCheckup}
                    </span>
                    <span style={{ color: 'var(--ink-300)' }}>·</span>
                    <Icon name="clock" size={11} />
                    <span className="tabular">{VISIT_TIMES[i]}</span>
                  </span>
                }
                right={<HeartButton defaultActive={i === 0 || i === 2} label={`Favorite ${p.firstName}`} />}
                hideChevron
                style={{ marginBottom: i < todaysQueue.length - 1 ? 4 : 0 }}
              />
            ))}
          </div>
        </Card>

        <Card flush>
          <div
            style={{
              padding: '18px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--line-soft)',
            }}
          >
            <div>
              <h3 className="h3" style={{ fontSize: 16 }}>
                {t.home.refillsTitle}
              </h3>
              <div className="tiny" style={{ marginTop: 2 }}>
                {t.home.refillsSubtitle}
              </div>
            </div>
            <Icon
              name="bell"
              size={16}
              color="var(--sun-700)"
              className={hasOverdue ? 'bell-pulse' : undefined}
            />
          </div>
          <div style={{ padding: 8, maxHeight: 360, overflowY: 'auto' }}>
            {refillSorted.slice(0, 6).map((a) => {
              const p = PATIENTS.find((x) => x.id === a.patientId)!;
              const m = findMed(a.medId)!;
              return (
                <RefillCard
                  key={a.patientId + a.medId}
                  alert={a}
                  patient={p}
                  medicine={m}
                  dense
                />
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
