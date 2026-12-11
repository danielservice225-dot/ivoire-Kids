import React from 'react';
import { AppView, UserProgress } from '../types/ivoire';

interface AppShellProps {
  currentView: AppView;
  headerTitle: string;
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onOpenOnboarding: () => void;
  onLogout: () => void;
  isAdmin: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentView,
  headerTitle,
  progress,
  onNavigate,
  onOpenOnboarding,
  onLogout,
  isAdmin,
  children,
}) => {
  const firstName = progress.name.split(' ')[0] || 'Aya';
  const level = Math.max(1, Math.floor(progress.totalXp / 120));

  const navItems: { id: AppView; label: string; icon: string; matchViews?: AppView[] }[] = [
    { id: 'parcours', label: 'Parcours', icon: 'route' },
    { id: 'peuples', label: 'Peuples & Carte', icon: 'public', matchViews: ['peuples', 'peuple-detail'] },
    { id: 'vocal', label: 'Mode Vocal', icon: 'mic', matchViews: ['vocal', 'lecon'] },
    { id: 'profil', label: 'Récompenses', icon: 'emoji_events' },
  ];

  const isNavActive = (item: (typeof navItems)[number]) => {
    if (item.matchViews) return item.matchViews.includes(currentView);
    return currentView === item.id;
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Left Navigation Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:justify-between bg-light-surface-container-lowest border-r-2 border-light-outline-variant p-gutter-lg shrink-0">
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={onOpenOnboarding}
            className="flex items-center gap-gutter-sm text-left cursor-pointer group"
            title="Changer de langue ou de tranche d'âge"
          >
            <div className="w-10 h-10 rounded-md bg-ivorian-orange flex items-center justify-center border-2 border-b-4 border-light-primary shrink-0 group-hover:brightness-105">
              <span className="material-symbols-outlined material-symbols-filled text-light-on-primary text-headline-sm" aria-hidden="true">
                explore
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-headline-sm text-light-on-surface leading-none whitespace-nowrap">
                Ivoire Kids
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                {progress.selectedLanguage} • Niveau {level}
              </span>
            </div>
          </button>

          {/* Primary Navigation */}
          <nav aria-label="Navigation principale" className="flex flex-col gap-gutter-xs">
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md font-label text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-surface-container border-2 border-light-primary text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low border-2 border-transparent'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-lg ${active ? 'material-symbols-filled' : ''}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="text-label-lg whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="w-full flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low font-label text-left border-2 border-transparent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                face
              </span>
              <span className="text-label-lg whitespace-nowrap">Profil de {firstName}</span>
            </button>
          </nav>
        </div>

        {/* Protected Family / Teacher / Admin Links */}
        <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t-2 border-light-outline-variant">
          <button
            type="button"
            onClick={() => onNavigate('parents')}
            className={`w-full flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md font-label text-left cursor-pointer ${
              currentView === 'parents'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              family_restroom
            </span>
            <span className="text-label-md whitespace-nowrap">Espace Parents</span>
          </button>
          {isAdmin && <button
            type="button"
            onClick={() => onNavigate('admin-parcours')}
            className={`w-full flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md font-label text-left cursor-pointer ${currentView === 'admin-parcours' ? 'bg-light-surface-container text-light-primary' : 'text-light-on-surface-variant hover:bg-light-surface-container-low'}`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">edit_note</span>
            <span className="text-label-md whitespace-nowrap">Gestion des parcours</span>
          </button>}
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className={`w-full flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md font-label text-left cursor-pointer ${
              currentView === 'admin'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              school
            </span>
            <span className="text-label-md whitespace-nowrap">Enseignants & Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Status Header */}
        <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b-2 border-light-outline-variant px-gutter-md lg:px-gutter-lg py-3 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('parcours')}
              className="lg:hidden font-display text-headline-sm text-light-on-surface whitespace-nowrap cursor-pointer"
            >
              Ivoire Kids
            </button>
            <span className="hidden lg:inline font-title text-title-lg text-light-on-surface truncate">
              {headerTitle}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant"
              title="Série quotidienne"
            >
              <span className="material-symbols-outlined material-symbols-filled text-ivorian-orange text-title-md" aria-hidden="true">
                local_fire_department
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                {progress.streakDays} j
              </span>
            </div>

            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant"
              title="Points d'expérience"
            >
              <span className="material-symbols-outlined material-symbols-filled text-sunny-yellow text-title-md" aria-hidden="true">
                bolt
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                {progress.totalXp} XP
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="hidden sm:flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container cursor-pointer hover:brightness-95"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                face
              </span>
              <span className="font-label text-label-md whitespace-nowrap">
                {firstName} • {progress.ageGroup} ans
              </span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="w-9 h-9 rounded-md bg-light-surface-container-low border-2 border-light-outline-variant flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              aria-label="Se déconnecter" title="Se déconnecter"
            ><span className="material-symbols-outlined text-title-md">logout</span></button>
            <button
              type="button"
              onClick={() => onNavigate(currentView === 'admin' || currentView === 'parents' || currentView === 'admin-parcours' ? 'parcours' : 'parents')}
              className="lg:hidden w-9 h-9 rounded-md bg-light-surface-container-low border-2 border-light-outline-variant flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              aria-label="Espace Parents et Enseignants"
              title="Espace Parents & Admin"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                family_restroom
              </span>
            </button>
          </div>
        </header>

        {children}
      </div>

      {/* Bottom Navigation (Mobile & Tablet) */}
      <nav
        aria-label="Navigation mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest border-t-2 border-light-outline-variant px-gutter-md py-2 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => onNavigate('parcours')}
          aria-current={currentView === 'parcours' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 cursor-pointer ${
            currentView === 'parcours' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-sm ${
              currentView === 'parcours' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            route
          </span>
          <span className="font-label text-label-sm">Parcours</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('peuples')}
          aria-current={currentView === 'peuples' || currentView === 'peuple-detail' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 cursor-pointer ${
            currentView === 'peuples' || currentView === 'peuple-detail'
              ? 'text-light-primary'
              : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-sm ${
              currentView === 'peuples' || currentView === 'peuple-detail' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            public
          </span>
          <span className="font-label text-label-sm">Peuples</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vocal')}
          aria-current={currentView === 'vocal' || currentView === 'lecon' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 cursor-pointer ${
            currentView === 'vocal' || currentView === 'lecon'
              ? 'text-light-primary'
              : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-sm ${
              currentView === 'vocal' || currentView === 'lecon' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            mic
          </span>
          <span className="font-label text-label-sm">Vocal</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('profil')}
          aria-current={currentView === 'profil' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 cursor-pointer ${
            currentView === 'profil' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className={`material-symbols-outlined text-headline-sm ${
              currentView === 'profil' ? 'material-symbols-filled' : ''
            }`}
            aria-hidden="true"
          >
            face
          </span>
          <span className="font-label text-label-sm">Profil</span>
        </button>
      </nav>
    </div>
  );
};
