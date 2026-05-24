// TopBar — sticky app bar with brand + role-aware right side.

import { Link, useLocation, useNavigate } from 'react-router';
import { Avatar, Button, buttonClass } from '@/components/ui';
import { useSession } from '@/lib/store';
import { findDoc } from '@/mocks/data';
import { useT } from '@/i18n';
import type { Role } from '@/mocks/types';

const homePathForRole = (role: Role): string => {
  if (role === 'facility' || role === 'pharmacist') return '/facility';
  if (role === 'bhw') return '/bhw';
  return '/home';
};

export function TopBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const role = useSession((s) => s.role);
  const doctorId = useSession((s) => s.doctorId);
  const signOut = useSession((s) => s.signOut);
  const t = useT();

  const isLogin = pathname === '/login';
  const doc = role === 'physician' ? findDoc(doctorId) : undefined;

  const roleLabel: Record<Role, string> = {
    physician: t.roles.physician,
    facility: t.roles.facility,
    pharmacist: t.roles.pharmacist,
    bhw: t.roles.bhw,
    government: t.roles.government,
    patient: t.roles.patient,
  };

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  return (
    <header className="bar">
      <div className="bar-row">
        <Link
          to={isLogin ? '/login' : homePathForRole(role)}
          className="brand"
          style={{ textDecoration: 'none', color: 'inherit' }}
          aria-label={`${t.app.name} — ${t.nav.home}`}
        >
          <div className="brand-mark" aria-hidden="true">
            Px
          </div>
          <div className="brand-name">
            <b>{t.app.name}</b>
            <span>{t.app.tagline}</span>
          </div>
        </Link>

        <div className="bar-spacer" />

        {!isLogin && (
          <div className="bar-context" style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--ink-500)' }}>
            {role === 'physician' && doc && (
              <>
                <Avatar initials={doc.initials} size={28} hue={170} />
                <div className="who-label-detail" style={{ lineHeight: 1.2, minWidth: 0, maxWidth: 220 }}>
                  <div
                    style={{
                      color: 'var(--ink-900)',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {doc.title} {doc.name}
                  </div>
                  <div
                    className="tiny"
                    style={{
                      marginTop: 1,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {doc.facility}
                  </div>
                </div>
              </>
            )}
            {role !== 'physician' && (
              <div className="who-label-stack" style={{ lineHeight: 1.2, minWidth: 0, maxWidth: 220 }}>
                <div style={{ color: 'var(--ink-900)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {roleLabel[role]}
                </div>
                <div className="tiny" style={{ marginTop: 1 }}>
                  Lingayen RHU
                </div>
              </div>
            )}
            <nav className="bar-quick-nav" aria-label={t.nav.primary} style={{ display: 'flex', gap: 6 }}>
              {[
                { to: '/home', label: t.nav.home },
                { to: '/facility', label: t.nav.facility },
                { to: '/bhw', label: t.nav.bhw },
              ].map(({ to, label }) => {
                const active = pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    aria-current={active ? 'page' : undefined}
                    className={buttonClass({ variant: active ? 'soft' : 'ghost', size: 'sm' })}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              {t.nav.signOut}
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
