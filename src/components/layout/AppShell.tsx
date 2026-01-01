import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: '⚡️' },
  { label: 'Sponsorships', to: '/sponsorships', icon: '📋' },
  { label: 'Settings', to: '/settings', icon: '⚙️' },
];

const ProfileMenu = () => {
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);
  const initials = user?.email ? user.email.charAt(0).toUpperCase() : '?';

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-full bg-white px-3 py-2 text-sm font-semibold text-ink-800 shadow-card"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          {initials}
        </span>
        <span className="hidden sm:inline">{user?.email ?? 'Profile'}</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl border border-ink-100 bg-white p-2 shadow-card">
          <button
            onClick={logout}
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-ink-700 hover:bg-ink-50"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between gap-2 border-t border-ink-100 bg-white/95 px-3 py-2 shadow-card backdrop-blur lg:hidden">
      {navItems.map((item) => {
        const active = location.pathname.startsWith(item.to);
        return (
          <button
            key={item.to}
            onClick={() => navigate(item.to)}
            className={clsx(
              'flex flex-1 flex-col items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold',
              active ? 'text-brand-700' : 'text-ink-500',
            )}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        );
      })}
      <button
        onClick={() => navigate('/sponsorships/new')}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white shadow-soft"
      >
        +
      </button>
    </nav>
  );
};

export const AppShell = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-transparent">
      <header className="fixed left-0 right-0 top-0 z-30 border-b border-ink-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-card">
              DT
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                DealTrack
              </div>
              <p className="text-sm font-semibold text-ink-700">Micro-influencer console</p>
            </div>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="soft" size="sm" onClick={() => navigate('/sponsorships/new')}>
              + New sponsorship
            </Button>
            <ProfileMenu />
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Button variant="soft" size="sm" onClick={() => navigate('/sponsorships/new')}>
              + New
            </Button>
            <ProfileMenu />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl pt-20">
        <aside className="sticky top-20 hidden h-[calc(100vh-80px)] w-60 flex-col gap-2 border-r border-ink-100 bg-white/60 px-4 py-6 backdrop-blur lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition hover:text-brand-700',
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-600',
                )
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </aside>

        <main className="min-h-screen flex-1 px-4 pb-24 pt-4 sm:px-6">
          <Outlet />
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
