import React, { useState } from 'react';
import { CulturalResearchPanel } from './CulturalResearchPanel';
import { CulturalFamily, EditorialStatus, LanguageId, ParentalSettings, Peuple, UserProgress } from '../types/ivoire';

interface ParentsAdminSpaceProps {
  initialTab: 'admin' | 'parents';
  peuples: Peuple[];
  progress: UserProgress;
  onUpdatePeupleStatus: (id: string, status: EditorialStatus) => void;
  onAddPeuple: (peuple: Peuple) => void;
  onUpdateParental: (settings: ParentalSettings) => void;
  onResetProgress: () => void;
  onBackToKids: () => void;
  onLogout: () => void;
}

export const ParentsAdminSpace: React.FC<ParentsAdminSpaceProps> = ({
  initialTab,
  peuples,
  progress,
  onUpdatePeupleStatus,
  onAddPeuple,
  onUpdateParental,
  onResetProgress,
  onBackToKids,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'admin' | 'parents'>(initialTab);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPeuple, setEditingPeuple] = useState<Peuple | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Add Peuple Form State
  const [newName, setNewName] = useState('');
  const [newFamily, setNewFamily] = useState<CulturalFamily>('Akan');
  const [newLang, setNewLang] = useState('');
  const [newCities, setNewCities] = useState('');
  const [newGreeting, setNewGreeting] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newSource, setNewSource] = useState('Comité linguistique ILA');

  const firstName = progress.name.split(' ')[0] || 'Aya';
  const level = Math.max(1, Math.floor(progress.totalXp / 120));

  const counts = {
    PUBLIE: peuples.filter((p) => p.status === 'PUBLIE').length,
    VALIDÉ: peuples.filter((p) => p.status === 'VALIDÉ').length,
    'EN VÉRIFICATION': peuples.filter((p) => p.status === 'EN VÉRIFICATION').length,
    BROUILLON: peuples.filter((p) => p.status === 'BROUILLON').length,
  };

  const handleCreatePeuple = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newLang.trim()) return;

    const id = newName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const langIdMap: Record<CulturalFamily, LanguageId> = {
      Akan: 'Baoulé',
      Krou: 'Bété',
      Mandé: 'Dioula',
      Gur: 'Sénoufo',
    };

    const created: Peuple = {
      id: `${id}-${Date.now()}`,
      name: newName.trim(),
      heroTitle: `${newName.trim()} de Côte d'Ivoire`,
      family: newFamily,
      region: newCities.trim() || 'Côte d’Ivoire',
      regionShort: newCities.split(',')[0]?.trim() || 'Région culturelle',
      cities: newCities.trim() || 'Abidjan',
      language: newLang.trim(),
      languageId: langIdMap[newFamily],
      greeting: newGreeting.trim() || 'Bonjour',
      status: 'EN VÉRIFICATION',
      craft: 'Artisanat traditionnel',
      music: 'Musique & danses',
      summary:
        newSummary.trim() ||
        `Patrimoine linguistique et culturel du peuple ${newName.trim()}.`,
      tags: [newFamily, newLang.trim()],
      audioCount: 24,
      source: newSource.trim() || 'Comité culturel',
      mapPos: { x: 48, y: 50 },
      vocab: [
        {
          id: `${id}-v1`,
          category: 'Salutation',
          word: newGreeting.trim() || 'Akwaba',
          french: 'Bonjour / Bienvenue',
        },
      ],
      culture: {
        craftTitle: 'Savoir-faire & Artisanat',
        craftText: `Traditions artisanales documentées auprès des communautés ${newName.trim()}.`,
        musicTitle: 'Musiques & Cérémonies',
        musicText: 'Chants et danses populaires transmis aux jeunes générations.',
      },
      history: {
        originsTitle: 'Origines documentées',
        originsText: `Histoire locale et récits collectés avec ${newSource.trim() || 'les anciens'}.`,
        storyTitle: 'Conte du soir avec Gaston',
        storyText: `Gaston part à la découverte des histoires du peuple ${newName.trim()}.`,
      },
    };

    onAddPeuple(created);
    setShowAddModal(false);
    setNewName('');
    setNewLang('');
    setNewCities('');
    setNewGreeting('');
    setNewSummary('');
  };

  const getStatusBadge = (status: EditorialStatus) => {
    switch (status) {
      case 'PUBLIE':
        return 'bg-light-secondary-container text-light-on-secondary-container';
      case 'VALIDÉ':
        return 'bg-light-tertiary text-light-on-tertiary';
      case 'EN VÉRIFICATION':
        return 'bg-light-surface-container text-light-primary';
      case 'BROUILLON':
      default:
        return 'bg-light-surface-container-high text-light-on-surface-variant';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Header with Role Switcher */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b-2 border-light-outline-variant px-gutter-md lg:px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBackToKids}
            className="w-10 h-10 rounded-md bg-ivorian-orange flex items-center justify-center border-2 border-b-4 border-light-primary cursor-pointer shrink-0"
            title="Retour à l'espace enfant"
          >
            <span className="material-symbols-outlined material-symbols-filled text-light-on-primary text-headline-sm" aria-hidden="true">
              explore
            </span>
          </button>
          <div className="flex flex-col">
            <span className="font-display text-headline-sm text-light-on-surface leading-none">
              Ivoire Kids
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Gestion & Sécurité des enfants
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button type="button" onClick={onLogout} className="inline-flex items-center gap-1 px-3 py-2 rounded-md border-2 border-light-outline-variant font-label text-label-md text-light-on-surface"><span className="material-symbols-outlined">logout</span>Déconnexion</button>
          {/* Role Switcher Tabs */}
          <div role="tablist" aria-label="Espace de gestion" className="inline-flex flex-wrap gap-gutter-xs p-1 rounded-lg bg-light-surface-container">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'admin'}
              onClick={() => setActiveTab('admin')}
              className={`px-gutter-md py-2 rounded-md font-label text-label-md cursor-pointer transition-colors ${
                activeTab === 'admin'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              Administration éditoriale
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'parents'}
              onClick={() => setActiveTab('parents')}
              className={`px-gutter-md py-2 rounded-md font-label text-label-md cursor-pointer transition-colors ${
                activeTab === 'parents'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              Espace Parents
            </button>
          </div>

          <button
            type="button"
            onClick={onBackToKids}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-light-surface-container-low border-2 border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md">arrow_back</span>
            <span>Espace Enfant</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
        {/* VIEW 1: Administration & Validation Éditoriale */}
        {activeTab === 'admin' && (
          <section className="flex flex-col gap-gutter-lg">
            <CulturalResearchPanel />
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface">
                  Validation du catalogue culturel
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Suivi des fiches ethniques, langues, variantes et enregistrements natifs avant publication.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label text-label-md hover:brightness-110 active:translate-y-0.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
                <span>Ajouter un peuple</span>
              </button>
            </div>

            {/* Editorial Status Counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">Publié</span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  {counts.PUBLIE}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Visibles aux enfants
                </span>
              </article>
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-tertiary">Validé</span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  {counts['VALIDÉ']}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Prêts à publier
                </span>
              </article>
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">En vérification</span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  {counts['EN VÉRIFICATION']}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Relecture linguistes
                </span>
              </article>
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Brouillon</span>
                <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                  {counts.BROUILLON}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Sources en collecte
                </span>
              </article>
            </div>

            {/* Editorial Workflow Table */}
            <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container border-b-2 border-light-outline-variant">
                    <tr>
                      <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface">
                        Peuple & Famille
                      </th>
                      <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface">
                        Langue & Audio natif
                      </th>
                      <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface">
                        Source documentée
                      </th>
                      <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface">
                        Statut éditorial
                      </th>
                      <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {peuples.map((p) => (
                      <tr key={p.id}>
                        <td className="px-gutter-md py-3 font-title text-title-md text-light-on-surface">
                          {p.name.replace('Peuple ', '')} ({p.family})
                        </td>
                        <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant tabular-nums">
                          {p.language} • {p.audioCount} audios
                        </td>
                        <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface-variant">
                          {p.source}
                        </td>
                        <td className="px-gutter-md py-3">
                          <span className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${getStatusBadge(p.status)}`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="px-gutter-md py-3">
                          {p.status === 'PUBLIE' && (
                            <button
                              type="button"
                              onClick={() => setEditingPeuple(p)}
                              className="px-3 py-1.5 rounded-md bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                            >
                              Modifier
                            </button>
                          )}
                          {p.status === 'VALIDÉ' && (
                            <button
                              type="button"
                              onClick={() => onUpdatePeupleStatus(p.id, 'PUBLIE')}
                              className="px-3 py-1.5 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-sm hover:brightness-110 cursor-pointer"
                            >
                              Publier
                            </button>
                          )}
                          {p.status === 'EN VÉRIFICATION' && (
                            <button
                              type="button"
                              onClick={() => onUpdatePeupleStatus(p.id, 'VALIDÉ')}
                              className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm hover:brightness-110 cursor-pointer"
                            >
                              Valider
                            </button>
                          )}
                          {p.status === 'BROUILLON' && (
                            <button
                              type="button"
                              onClick={() => onUpdatePeupleStatus(p.id, 'EN VÉRIFICATION')}
                              className="px-3 py-1.5 rounded-md bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                            >
                              Compléter
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* VIEW 2: Espace Parents & Sécurité des enfants */}
        {activeTab === 'parents' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <article className="lg:col-span-7 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                Progrès de {firstName} ({progress.ageGroup} ans)
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {firstName} a pratiqué {progress.streakDays} jours d'affilée en {progress.selectedLanguage} (Niveau {level} Découverte) avec {progress.totalXp} XP cumulés.
              </p>
              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant block">
                    Temps d'apprentissage
                  </span>
                  <span className="font-mono text-headline-sm text-light-on-surface tabular-nums">
                    18 min / jour
                  </span>
                </div>
                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant block">
                    Mots maîtrisés
                  </span>
                  <span className="font-mono text-headline-sm text-light-secondary tabular-nums">
                    {progress.wordsMastered} mots
                  </span>
                </div>
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface">
                    Limite quotidienne conseillée
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Pause automatique après le temps choisi
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {[15, 20, 30].map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() =>
                        onUpdateParental({ ...progress.parental, dailyLimitMin: min })
                      }
                      className={`px-3 py-1.5 rounded-md font-mono text-label-md border cursor-pointer ${
                        progress.parental.dailyLimitMin === min
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
                      }`}
                    >
                      {min} min
                    </button>
                  ))}
                </div>
              </div>
            </article>

            <article className="lg:col-span-5 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-secondary text-headline-md" aria-hidden="true">
                    verified_user
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Sécurité & Contrôle parental
                  </h2>
                </div>
                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateParental({
                          ...progress.parental,
                          parentalConsent: !progress.parental.parentalConsent,
                        })
                      }
                      className="flex items-center gap-2 text-left cursor-pointer hover:text-light-on-surface"
                    >
                      <span
                        className={`material-symbols-outlined text-title-md ${
                          progress.parental.parentalConsent ? 'text-light-secondary' : 'text-light-outline'
                        }`}
                        aria-hidden="true"
                      >
                        {progress.parental.parentalConsent ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      Consentement parental actif
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateParental({
                          ...progress.parental,
                          deleteVoiceAfterAnalysis: !progress.parental.deleteVoiceAfterAnalysis,
                        })
                      }
                      className="flex items-center gap-2 text-left cursor-pointer hover:text-light-on-surface"
                    >
                      <span
                        className={`material-symbols-outlined text-title-md ${
                          progress.parental.deleteVoiceAfterAnalysis ? 'text-light-secondary' : 'text-light-outline'
                        }`}
                        aria-hidden="true"
                      >
                        {progress.parental.deleteVoiceAfterAnalysis ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      Audios vocaux supprimés après analyse
                    </button>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-light-secondary text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    Aucune messagerie ni publicité
                  </li>
                </ul>
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="text-label-md font-label text-light-error hover:underline cursor-pointer"
                  >
                    Réinitialiser le parcours d'essai
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="px-3 py-1.5 rounded-md bg-light-error text-light-on-error font-label text-label-sm cursor-pointer"
                    >
                      Confirmer la réinitialisation
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 rounded-md bg-light-surface-container font-label text-label-sm cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                )}
              </div>
            </article>
          </section>
        )}
      </main>

      {/* Add Peuple Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-peuple-title"
        >
          <form
            onSubmit={handleCreatePeuple}
            className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h2 id="add-peuple-title" className="font-headline text-headline-sm text-light-on-surface">
                Ajouter un peuple au catalogue
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Fermer"
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">Nom du peuple</span>
                <input
                  required
                  type="text"
                  placeholder="ex: Peuple Agni"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                />
              </label>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Famille</span>
                  <select
                    value={newFamily}
                    onChange={(e) => setNewFamily(e.target.value as CulturalFamily)}
                    className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                  >
                    <option value="Akan">Akan</option>
                    <option value="Krou">Krou</option>
                    <option value="Mandé">Mandé</option>
                    <option value="Gur">Gur</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Langue</span>
                  <input
                    required
                    type="text"
                    placeholder="ex: Agni"
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value)}
                    className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Villes / Région</span>
                  <input
                    type="text"
                    placeholder="ex: Abengourou"
                    value={newCities}
                    onChange={(e) => setNewCities(e.target.value)}
                    className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Salutation</span>
                  <input
                    type="text"
                    placeholder="ex: Akwaba"
                    value={newGreeting}
                    onChange={(e) => setNewGreeting(e.target.value)}
                    className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">Résumé culturel</span>
                <textarea
                  rows={2}
                  placeholder="Artisanat, traditions et fête principale..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">Source documentée</span>
                <input
                  type="text"
                  value={newSource}
                  onChange={(e) => setNewSource(e.target.value)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-body text-body-md"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-md bg-light-surface-container font-label text-label-md cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label text-label-md cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Status Modal */}
      {editingPeuple && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg max-w-sm w-full p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Statut de {editingPeuple.name}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Source actuelle : {editingPeuple.source}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['PUBLIE', 'VALIDÉ', 'EN VÉRIFICATION', 'BROUILLON'] as EditorialStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onUpdatePeupleStatus(editingPeuple.id, st);
                    setEditingPeuple(null);
                  }}
                  className={`px-3 py-2 rounded-md border-2 font-label text-label-sm cursor-pointer ${
                    editingPeuple.status === st
                      ? 'border-light-primary bg-light-surface-container'
                      : 'border-light-outline-variant bg-light-surface-container-low'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setEditingPeuple(null)}
              className="w-full py-2 rounded-md bg-light-surface-container font-label text-label-md cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
