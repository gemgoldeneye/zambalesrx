import { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar, Card, Chip, EmptyState, HeartButton, Icon, Input } from '@/components/ui';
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
  const overdueCount = refillSorted.filter((a) => a.status === 'overdue').length;
  const firstName = doc?.name.split(' ')[0] ?? '';

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Greeting hero (filled mint, doctor avatar) */}
      <div className="home-hero">
        {doc && (
          <div className="home-hero-avatar">
            <Avatar initials={doc.initials} size={56} hue={170} />
          </div>
        )}
        <div className="home-hero-greet">
          <div className="eyebrow">{fmtDateLong(TODAY)}</div>
          <h1 className="h2" style={{ margin: '8px 0 0' }}>
            {t.home.welcome}, <em style={{ fontStyle: 'italic' }}>{doc?.title} {firstName}</em>.
          </h1>
          {doc && (
            <div className="tiny" style={{ marginTop: 8 }}>
              <Icon name="location" size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />
              {doc.facility} · <span className="mono">{doc.license}</span>
            </div>
          )}
        </div>
      </div>

      {/* Metric pills */}
      <div className="home-metrics">
        <div className="home-metric">
          <span
            className="home-metric-icon"
            style={{ background: 'color-mix(in srgb, var(--teal-600) 15%, var(--surface))' }}
          >
            <Icon name="calendar" size={18} color="var(--teal-700)" />
          </span>
          <div>
            <div className="home-metric-num">{todaysQueue.length}</div>
            <div className="tiny home-metric-label">{t.home.summary.konsultaQueue}</div>
          </div>
        </div>
        <div className="home-metric">
          <span
            className="home-metric-icon"
            style={{ background: 'color-mix(in srgb, var(--sun-700) 14%, var(--surface))' }}
          >
            <Icon
              name="bell"
              size={18}
              color="var(--sun-700)"
              className={hasOverdue ? 'bell-pulse' : undefined}
            />
          </span>
          <div>
            <div className="home-metric-num">{refillSorted.length}</div>
            <div className="tiny home-metric-label">{t.home.summary.refillsDue}</div>
          </div>
        </div>
        <div className="home-metric">
          <span
            className="home-metric-icon"
            style={{ background: 'color-mix(in srgb, var(--coral-600) 14%, var(--surface))' }}
          >
            <Icon name="clock" size={18} color="var(--coral-600)" />
          </span>
          <div>
            <div
              className="home-metric-num"
              style={overdueCount > 0 ? { color: 'var(--coral-600)' } : undefined}
            >
              {overdueCount}
            </div>
            <div className="tiny home-metric-label">{t.status.labels.overdue}</div>
          </div>
        </div>
      </div>

      {/* Command search */}
      <div className="home-search">
        <Input
          ref={searchRef}
          leadingIcon="search"
          height={54}
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.home.searchPlaceholder}
          aria-label={t.home.searchAriaLabel}
          aria-keyshortcuts="/"
          style={{ fontSize: 16, background: 'var(--surface)', boxShadow: 'var(--sh-1)' }}
        />
        {!query && (
          <kbd className="home-kbd" aria-hidden="true">
            /
          </kbd>
        )}
        {results && results.length === 0 && (
          <div style={{ marginTop: 12 }}>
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
          <div className="home-search-results">
            {results.map((p, i) => (
              <div
                key={p.id}
                className="stagger-row"
                data-stagger={Math.min(i, 6)}
                style={{ borderTop: i > 0 ? '1px solid var(--line-soft)' : undefined }}
              >
                <PatientRow patient={p} />
              </div>
            ))}
          </div>
        )}
        {!results && (
          <div className="tiny" style={{ margin: '10px 4px 0' }}>
            {t.home.searchHint}
          </div>
        )}
      </div>

      {/* Today's consultations — agenda timeline */}
      <section>
        <div className="home-section-head">
          <div>
            <h3 className="h3">{t.home.queueTitle}</h3>
            <div className="tiny" style={{ marginTop: 2 }}>
              {t.home.queueSubtitle}
            </div>
          </div>
          <Chip>{t.home.queueChip(todaysQueue.length)}</Chip>
        </div>
        <Card>
          <ol className="agenda">
            {todaysQueue.map((p, i) => (
              <li className="agenda-item stagger-row" data-stagger={Math.min(i, 6)} key={p.id}>
                <div className="agenda-time">{VISIT_TIMES[i]}</div>
                <div className="agenda-rail">
                  <span
                    className={i === 0 ? 'agenda-dot is-next' : 'agenda-dot'}
                    aria-hidden="true"
                  />
                </div>
                <div className="agenda-card">
                  <PatientRow
                    patient={p}
                    highlighted={i === 0}
                    subline={
                      <span style={{ color: 'var(--teal-700)', fontWeight: 500 }}>
                        {p.conditions[0] || t.home.generalCheckup}
                      </span>
                    }
                    right={
                      <HeartButton
                        defaultActive={i === 0 || i === 2}
                        label={`Favorite ${p.firstName}`}
                      />
                    }
                    hideChevron
                  />
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      {/* Refills due — attention grid */}
      <section>
        <div className="home-section-head">
          <div>
            <h3 className="h3">{t.home.refillsTitle}</h3>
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
        <div className="refill-grid">
          {refillSorted.slice(0, 6).map((a) => {
            const p = PATIENTS.find((x) => x.id === a.patientId)!;
            const m = findMed(a.medId)!;
            return (
              <RefillCard
                key={a.patientId + a.medId}
                alert={a}
                patient={p}
                medicine={m}
                className="refill-tile"
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
