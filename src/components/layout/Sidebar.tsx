// Sidebar — vertical nav console: brand, primary nav, role context, sign-out.
// Replaces the old TopBar. Renders only when signed in (not on /login).

import type { CSSProperties } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Avatar, Button, Icon } from '@/components/ui';
import type { IconName } from '@/components/ui';
import { useSession } from '@/lib/store';
import { findDoc } from '@/mocks/data';
import { roleAccent } from './RoleStrip';
import { useT } from '@/i18n';
import type { Role } from '@/mocks/types';

const homePathForRole = (role: Role): string => {
  if (role === 'facility' || role === 'pharmacist') return '/facility';
  if (role === 'bhw') return '/bhw';
  return '/home';
};

const NAV: { to: string; key: 'home' | 'facility' | 'bhw'; icon: IconName }[] = [
  { to: '/home', key: 'home', icon: 'home' },
  { to: '/facility', key: 'facility', icon: 'facility' },
  { to: '/bhw', key: 'bhw', icon: 'village' },
];

export function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const role = useSession((s) => s.role);
  const doctorId = useSession((s) => s.doctorId);
  const signOut = useSession((s) => s.signOut);
  const t = useT();

  const doc = role === 'physician' ? findDoc(doctorId) : undefined;
  const accent = roleAccent(role);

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
    <aside className="sidebar" style={{ '--role-accent': accent } as CSSProperties}>
      <Link
        to={homePathForRole(role)}
        className="sidebar-brand"
        aria-label={`${t.app.name} — ${t.nav.home}`}
      >
        <div className="sidebar-mark" aria-hidden="true">
          <img src="/zambales-seal.png" alt="" />
        </div>
        <div className="sidebar-brand-name">
          <b>{t.app.name}</b>
          <span>{t.app.tagline}</span>
        </div>
      </Link>

      <nav className="sidebar-nav" aria-label={t.nav.primary}>
        {NAV.map(({ to, key, icon }) => {
          const active = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? 'page' : undefined}
              className={active ? 'sidebar-link is-active' : 'sidebar-link'}
            >
              <Icon name={icon} size={18} />
              <span>{t.nav[key]}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-foot">
        <div className="sidebar-user">
          {role === 'physician' && doc ? (
            <>
              <Avatar initials={doc.initials} size={36} hue={170} />
              <div className="sidebar-user-meta">
                <div className="sidebar-user-name">
                  {doc.title} {doc.name}
                </div>
                <div className="tiny sidebar-user-sub">{doc.facility}</div>
              </div>
            </>
          ) : (
            <>
              <span className="sidebar-role-dot" aria-hidden="true" />
              <div className="sidebar-user-meta">
                <div className="sidebar-user-name">{roleLabel[role]}</div>
                <div className="tiny sidebar-user-sub">Iba RHU</div>
              </div>
            </>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={handleSignOut} style={{ width: '100%' }}>
          {t.nav.signOut}
        </Button>
      </div>
    </aside>
  );
}
