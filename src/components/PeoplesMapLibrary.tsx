import React, { useState } from 'react';
import { ASSETS } from '../data/ivoireData';
import { CulturalFamily, Peuple } from '../types/ivoire';
import { speakWord } from '../utils/audio';

interface PeoplesMapLibraryProps {
  peuples: Peuple[];
  onOpenPeuple: (peuple: Peuple) => void;
}

const FAMILY_TABS: { id: 'all' | CulturalFamily; label: string }[] = [
  { id: 'all', label: 'Tous (4 familles)' },
  { id: 'Akan', label: 'Akan' },
  { id: 'Krou', label: 'Krou' },
  { id: 'Mandé', label: 'Mandé' },
  { id: 'Gur', label: 'Gur (Voltaïque)' },
];

export const PeoplesMapLibrary: React.FC<PeoplesMapLibraryProps> = ({
  peuples,
  onOpenPeuple,
}) => {
  const [selectedFamily, setSelectedFamily] = useState<'all' | CulturalFamily>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Kids library shows published and validated entries
  const publicPeuples = peuples.filter((p) => p.status === 'PUBLIE' || p.status === 'VALIDÉ');
  const filteredPeuples =
    selectedFamily === 'all'
      ? publicPeuples
      : publicPeuples.filter((p) => p.family === selectedFamily);

  const handlePlayGreeting = (peuple: Peuple) => {
    setPlayingId(peuple.id);
    speakWord(peuple.greeting, {
      onEnd: () => setPlayingId(null),
    });
    setTimeout(() => setPlayingId((curr) => (curr === peuple.id ? null : curr)), 1500);
  };

  const getFamilyColor = (family: CulturalFamily) => {
    switch (family) {
      case 'Gur':
        return 'text-light-tertiary';
      case 'Krou':
        return 'text-light-secondary';
      case 'Mandé':
      case 'Akan':
      default:
        return 'text-light-primary';
    }
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg pb-24 lg:pb-gutter-lg">
      {/* Interactive Map & Cultural Families Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-1 self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              verified
            </span>
            Catalogue documenté & vérifié
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Les peuples de Côte d'Ivoire
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Explore les 4 grandes familles culturelles (Akan, Krou, Mandé, Gur) sur la carte, écoute les langues parlées et découvre les pagnes, danses et contes de chaque communauté.
          </p>

          {/* Cultural Family Filter Tabs */}
          <div role="tablist" aria-label="Familles culturelles" className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
            {FAMILY_TABS.map((tab) => {
              const active = selectedFamily === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFamily(tab.id)}
                  className={`px-gutter-md py-2 rounded-md font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Interactive Map */}
        <div className="lg:col-span-6 relative rounded-lg overflow-hidden border-2 border-light-outline-variant bg-light-surface-container-low">
          <img
            src={ASSETS.ivoryCoastMap}
            alt="Carte illustrée des régions culturelles de Côte d'Ivoire pour les enfants"
            referrerPolicy="no-referrer"
            className="w-full h-64 object-cover"
          />
          {filteredPeuples.slice(0, 6).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenPeuple(p)}
              style={{ left: `${p.mapPos.x}%`, top: `${p.mapPos.y}%` }}
              title={`${p.name} — ${p.cities}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-full bg-light-surface-container-lowest/95 border-2 border-light-primary text-light-on-surface font-label text-label-sm shadow-sm hover:scale-105 hover:bg-light-primary hover:text-light-on-primary transition-transform cursor-pointer whitespace-nowrap"
            >
              {p.name.replace('Peuple ', '').split(' ')[0]}
            </button>
          ))}
        </div>
      </section>

      {/* Ethnic Groups Grid */}
      <section aria-label="Fiches des peuples" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {filteredPeuples.map((peuple) => {
          const isPlaying = playingId === peuple.id;
          return (
            <article
              key={peuple.id}
              className="bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full bg-light-surface-container font-label text-label-sm ${getFamilyColor(
                      peuple.family
                    )}`}
                  >
                    Groupe {peuple.family}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    {peuple.status === 'PUBLIE' ? 'Publié' : 'Validé'}
                  </span>
                </div>

                {peuple.image && (
                  <img
                    src={peuple.image}
                    alt={`${peuple.craft} — ${peuple.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 object-cover rounded-md border border-light-outline-variant bg-light-surface-container-low"
                  />
                )}

                <h2 className="font-title text-title-lg text-light-on-surface">
                  {peuple.name}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {peuple.cities} • Langue : {peuple.language}
                </p>
                <p className="font-body text-body-md text-light-on-surface">
                  {peuple.summary}
                </p>

                {!peuple.image && peuple.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
                    {peuple.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <footer className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenPeuple(peuple)}
                  className="flex-1 py-2.5 px-gutter-md rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label text-label-md hover:brightness-110 active:translate-y-0.5 cursor-pointer"
                >
                  Ouvrir la fiche
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayGreeting(peuple)}
                  aria-label={`Écouter une salutation ${peuple.language}`}
                  title={`Écouter « ${peuple.greeting} »`}
                  className={`w-11 h-11 rounded-md border-2 border-b-4 border-light-on-surface-variant flex items-center justify-center shrink-0 transition-transform active:translate-y-0.5 cursor-pointer ${
                    isPlaying ? 'bg-ivorian-green text-light-on-secondary' : 'bg-sky-blue text-light-on-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {isPlaying ? 'graphic_eq' : 'volume_up'}
                  </span>
                </button>
              </footer>
            </article>
          );
        })}
      </section>
    </main>
  );
};
