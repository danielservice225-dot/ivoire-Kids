import React, { useState } from 'react';
import { Peuple } from '../types/ivoire';

type LessonDraft = {
  id: string; title: string; theme: string; objective: string; discovery: string;
  activity: string; question: string; choices: string[]; answer: string;
  source?: { label: string; url: string }; status: 'BROUILLON' | 'PUBLIE';
};
type ResearchResult = { title: string; link: string; snippet: string; source: string };

export const LearningPathAgent: React.FC<{ peuple: Peuple; onImport: (lessons: LessonDraft[]) => void }> = ({ peuple, onImport }) => {
  const [topic, setTopic] = useState('Histoire, culture et langue');
  const [results, setResults] = useState<ResearchResult[]>([]);
  const [drafts, setDrafts] = useState<LessonDraft[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const research = async () => {
    if (topic.trim().length < 3) { setError('Précise un thème de recherche (3 caractères minimum).'); return; }
    setLoading(true); setError(''); setNotice(''); setDrafts([]);
    try {
      const response = await fetch('/api/cultural-research?q=' + encodeURIComponent(peuple.name), { credentials: 'same-origin' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Recherche documentaire indisponible.');
      const found: ResearchResult[] = Array.isArray(data.results)
        ? data.results.filter((item: ResearchResult) => item.title && typeof item.link === 'string' && item.link.startsWith('https://') && item.snippet).slice(0, 5) : [];
      setResults(found);
      if (!found.length) throw new Error('Aucune source exploitable trouvée. Essaie un autre thème.');
      const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const identities = [peuple.name, peuple.language].map(normalize).filter((value) => value.length >= 3);
      const relevant = found.filter((item) => identities.some((identity) => normalize(item.title + ' ' + item.snippet).includes(identity)));
      if (!relevant.length) throw new Error('Les résultats ne mentionnent pas clairement ce peuple ou sa langue. Aucun cours ne sera créé à partir de sources non pertinentes.');
      const aiResponse = await fetch('/api/learning-path-agent', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ peupleId: peuple.id, peupleName: peuple.name, language: peuple.language, topic: topic.trim(), sources: relevant }),
      });
      const aiData = await aiResponse.json();
      if (!aiResponse.ok) throw new Error(aiData.error || 'L’agent IA n’a pas pu préparer les leçons.');
      const generated = Array.isArray(aiData.lessons) ? aiData.lessons as LessonDraft[] : [];
      if (!generated.length) throw new Error(aiData.explanation || 'Les sources ne sont pas assez précises pour créer un parcours fiable.');
      setDrafts(generated);
      setNotice(generated.length + ' leçon(s) préparée(s) à partir de ' + relevant.length + ' source(s). Elles restent en brouillon.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
    } finally { setLoading(false); }
  };

  return (
    <section className="rounded-xl border-2 border-light-primary/30 bg-light-primary/5 p-gutter-lg flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-label text-label-sm uppercase tracking-wide text-light-primary">Assistant pédagogique</p>
          <h2 className="font-display text-headline-md">Agent IA de création des parcours</h2>
          <p className="text-body-sm text-light-on-surface-variant mt-1">Recherche des ressources sur {peuple.name} ({peuple.language}), puis prépare des leçons avec l’IA à partir des sources trouvées.</p>
        </div>
        <span className="rounded-full bg-white border border-light-outline-variant px-3 py-1 text-label-sm">Validation humaine obligatoire</span>
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="text-label-md font-label">Sujet à travailler
          <input value={topic} onChange={(event) => setTopic(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') void research(); }}
            placeholder="Ex. : salutations, histoire, artisanat, musique…" className="mt-2 w-full rounded-md border border-light-outline-variant bg-white p-3 font-body" />
        </label>
        <button type="button" disabled={loading} onClick={() => void research()} className="self-end rounded-md bg-light-primary px-5 py-3 font-label text-white disabled:opacity-50">
          {loading ? 'Recherche et rédaction…' : 'Créer des propositions'}
        </button>
      </div>
      {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-body-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-md bg-white p-3 text-body-sm text-light-on-surface">{notice}</p>}
      {results.length > 0 && <div className="flex flex-col gap-2">
        <h3 className="font-label text-label-md">Sources documentaires repérées</h3>
        {results.map((item, index) => <a key={item.link + index} href={item.link} target="_blank" rel="noreferrer" className="rounded-md border border-light-outline-variant bg-white p-3 hover:border-light-primary">
          <span className="block font-label text-label-md">{item.title}</span>
          <span className="mt-1 block text-body-xs text-light-on-surface-variant">{item.source} · {item.snippet}</span>
        </a>)}
      </div>}
      {drafts.length > 0 && <div className="rounded-lg border border-light-outline-variant bg-white p-4 flex flex-col gap-3">
        <div><h3 className="font-label text-label-md">Propositions prêtes à importer</h3>
          <p className="text-body-xs text-light-on-surface-variant">Chaque proposition reste en BROUILLON. Vérifie les faits et fais valider les mots/traductions par un locuteur compétent.</p></div>
        {drafts.map((draft) => <article key={draft.id} className="border-t border-light-outline-variant pt-3">
          <p className="font-label text-label-md">{draft.title}</p>
          <p className="text-body-sm text-light-on-surface-variant mt-1">{draft.objective}</p>
          <p className="text-body-xs text-light-on-surface-variant mt-1">Source : {draft.source?.label}</p>
        </article>)}
        <button type="button" onClick={() => { onImport(drafts); setDrafts([]); setNotice('Les leçons ont été ajoutées à la liste du parcours. Enregistre ensuite le parcours pour les conserver.'); }}
          className="self-start rounded-md bg-light-primary px-4 py-2 font-label text-white">Ajouter les {drafts.length} brouillon(s) au parcours</button>
      </div>}
      <p className="text-body-xs text-light-on-surface-variant">L’agent utilise les sources fournies, n’invente pas de vocabulaire ni de traditions, et ne publie jamais automatiquement aux enfants.</p>
    </section>
  );
}