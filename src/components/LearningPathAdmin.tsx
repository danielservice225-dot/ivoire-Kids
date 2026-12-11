import React, { useEffect, useMemo, useState } from 'react';
import { Peuple } from '../types/ivoire';
import { LearningPathAgent } from './LearningPathAgent';

type Lesson = {
  id: string; title: string; theme: string; objective: string; discovery: string;
  activity: string; question: string; choices: string[]; answer: string;
  source?: { label: string; url: string }; status: 'BROUILLON' | 'PUBLIE';
};
const emptyLesson = (): Lesson => ({
  id: `lesson-${Date.now()}`, title: '', theme: 'Vocabulaire', objective: '',
  discovery: '', activity: '', question: '', choices: ['', '', ''], answer: '',
  source: undefined, status: 'BROUILLON',
});

export const LearningPathAdmin: React.FC<{ peuples: Peuple[]; onBack: () => void; onLogout: () => void }> = ({ peuples, onBack, onLogout }) => {
  const [peupleId, setPeupleId] = useState(peuples[0]?.id || '');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [draft, setDraft] = useState<Lesson>(emptyLesson());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const selected = useMemo(() => peuples.find((p) => p.id === peupleId), [peuples, peupleId]);

  useEffect(() => {
    if (!peupleId) return;
    let active = true;
    setLoading(true); setMessage('');
    fetch(`/api/learning-path-content?peupleId=${encodeURIComponent(peupleId)}`, { credentials: 'same-origin' })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Chargement impossible.');
        if (active) setLessons(Array.isArray(data.lessons) ? data.lessons : []);
      })
      .catch((error) => { if (active) setMessage(error instanceof Error ? error.message : 'Erreur de chargement.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [peupleId]);

  const update = (key: keyof Lesson, value: any) => setDraft((prev) => ({ ...prev, [key]: value }));
  const saveDraft = () => {
    if (!draft.title.trim() || !draft.theme.trim() || !draft.objective.trim() || !draft.discovery.trim() || !draft.activity.trim() || !draft.question.trim() || draft.choices.filter((v) => v.trim()).length < 2 || !draft.choices.includes(draft.answer)) {
      setMessage('Complète tous les champs et choisis une réponse correcte parmi les propositions.');
      return;
    }
    setLessons((prev) => editingId ? prev.map((item) => item.id === editingId ? draft : item) : [...prev, draft]);
    setDraft(emptyLesson()); setEditingId(null); setMessage('Leçon ajoutée à la liste. Clique sur « Enregistrer le parcours » pour la conserver dans la base.');
  };
  const persist = async () => {
    if (!peupleId) return;
    setSaving(true); setMessage('');
    try {
      const response = await fetch('/api/learning-path-content', {
        method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ peupleId, lessons }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Enregistrement impossible.');
      setMessage(`Parcours enregistré : ${data.count} leçon(s). Les contenus publiés sont visibles dans le parcours enfant.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erreur d’enregistrement.'); }
    finally { setSaving(false); }
  };

  return <main className="min-h-screen bg-light-surface text-light-on-surface px-gutter-md lg:px-gutter-lg py-gutter-lg">
    <div className="max-w-6xl mx-auto flex flex-col gap-gutter-lg">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="font-label text-label-sm text-light-primary uppercase tracking-wide">Administration pédagogique</p><h1 className="font-display text-headline-lg">Gestion des parcours linguistiques</h1><p className="font-body text-body-md text-light-on-surface-variant">Crée les leçons propres à chaque ethnie et à sa langue. Les brouillons restent invisibles aux enfants.</p></div>
        <div className="flex gap-2"><button onClick={onBack} className="px-4 py-2 rounded-md border border-light-outline-variant">Retour à l’espace enfant</button><button onClick={onLogout} className="px-4 py-2 rounded-md bg-light-primary text-white">Déconnexion</button></div>
      </header>
      {selected && <LearningPathAgent peuple={selected} onImport={(generated) => {
        setLessons((previous) => [...previous, ...generated]);
        setMessage(generated.length + ' brouillon(s) ajouté(s). Vérifie les sources, puis enregistre le parcours.');
      }} />}
      <section className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-3">
        <label className="font-label text-label-md">Ethnie / parcours à modifier
          <select value={peupleId} onChange={(e) => { setPeupleId(e.target.value); setEditingId(null); setDraft(emptyLesson()); }} className="mt-2 block w-full rounded-md border border-light-outline-variant bg-white p-3">
            {peuples.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.language}</option>)}
          </select>
        </label>
        {selected && <p className="text-sm text-light-on-surface-variant">Langue associée : <strong>{selected.language}</strong>. Vérifie les mots et prononciations avec un locuteur compétent avant publication.</p>}
        <div className="flex flex-wrap gap-2"><span className="rounded-full bg-light-surface-container px-3 py-1 text-sm">{lessons.length} leçon(s)</span><span className="rounded-full bg-light-surface-container px-3 py-1 text-sm">{lessons.filter((l) => l.status === 'PUBLIE').length} publiée(s)</span><span className="rounded-full bg-light-surface-container px-3 py-1 text-sm">{lessons.filter((l) => l.status === 'BROUILLON').length} brouillon(s)</span></div>
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <div className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-3">
          <h2 className="font-title text-title-lg">{editingId ? 'Modifier la leçon' : 'Ajouter une partie au parcours'}</h2>
          {([
            ['title','Titre de la leçon'],['theme','Partie (vocabulaire, salutation, dialogue, grammaire…)'],['objective','Objectif pédagogique'],['discovery','Contenu / explication'],['activity','Exercice ou activité'],['question','Question du quiz']
          ] as [keyof Lesson,string][]).map(([key,label]) => <label key={key} className="text-sm font-medium">{label}
            {key === 'discovery' || key === 'objective' || key === 'activity' ? <textarea value={String(draft[key])} onChange={(e) => update(key,e.target.value)} rows={3} className="mt-1 w-full rounded-md border border-light-outline-variant p-2" /> : <input value={String(draft[key])} onChange={(e) => update(key,e.target.value)} className="mt-1 w-full rounded-md border border-light-outline-variant p-2" />}
          </label>)}
          <div className="flex flex-col gap-2"><span className="text-sm font-semibold">Réponses proposées</span>{draft.choices.map((choice,index) => <div key={index} className="flex gap-2"><input value={choice} onChange={(e) => update('choices',draft.choices.map((v,i) => i === index ? e.target.value : v))} placeholder={`Réponse ${index+1}`} className="min-w-0 flex-1 rounded-md border border-light-outline-variant p-2" /><button type="button" onClick={() => update('choices',draft.choices.filter((_,i) => i !== index))} className="px-2 rounded-md border border-light-outline-variant" aria-label="Supprimer la réponse">×</button></div>)}<button type="button" onClick={() => update('choices',[...draft.choices,''])} className="self-start text-sm text-light-primary underline">Ajouter une réponse</button></div>
          <label className="text-sm font-medium">Réponse correcte<select value={draft.answer} onChange={(e) => update('answer',e.target.value)} className="mt-1 block w-full rounded-md border border-light-outline-variant p-2"><option value="">Choisir la réponse correcte</option>{draft.choices.filter(Boolean).map((choice,index) => <option key={index} value={choice}>{choice}</option>)}</select></label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><label className="text-sm">Nom de la source<input value={draft.source?.label || ''} onChange={(e) => update('source',{label:e.target.value,url:draft.source?.url || ''})} className="mt-1 w-full rounded-md border border-light-outline-variant p-2" /></label><label className="text-sm">Lien HTTPS de la source<input value={draft.source?.url || ''} onChange={(e) => update('source',{label:draft.source?.label || '',url:e.target.value})} placeholder="https://" className="mt-1 w-full rounded-md border border-light-outline-variant p-2" /></label></div>
          <label className="text-sm font-medium">Statut<select value={draft.status} onChange={(e) => update('status',e.target.value)} className="mt-1 block w-full rounded-md border border-light-outline-variant p-2"><option value="BROUILLON">Brouillon — invisible aux enfants</option><option value="PUBLIE">Publié — visible dans le parcours</option></select></label>
          <div className="flex flex-wrap gap-2"><button type="button" onClick={saveDraft} className="rounded-md bg-light-primary text-white px-4 py-2">{editingId ? 'Mettre à jour la leçon' : 'Ajouter la leçon'}</button><button type="button" onClick={() => {setDraft(emptyLesson());setEditingId(null);}} className="rounded-md border border-light-outline-variant px-4 py-2">Effacer le formulaire</button></div>
        </div>
        <div className="rounded-xl border-2 border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2"><h2 className="font-title text-title-lg">Leçons du parcours</h2><button type="button" disabled={saving || loading} onClick={persist} className="rounded-md bg-light-secondary text-white px-3 py-2 disabled:opacity-50">{saving ? 'Enregistrement…' : 'Enregistrer le parcours'}</button></div>
          {loading && <p>Chargement des leçons…</p>}
          {!loading && lessons.length === 0 && <p className="text-sm text-light-on-surface-variant">Aucune leçon personnalisée pour cette ethnie. Le parcours pédagogique existant reste affiché aux enfants jusqu’à la publication de tes propres leçons.</p>}
          {lessons.map((lesson,index) => <article key={lesson.id} className="rounded-lg border border-light-outline-variant p-3 flex flex-col gap-2"><div className="flex items-start justify-between gap-2"><div><p className="text-xs text-light-secondary">Partie {index+1} · {lesson.theme}</p><h3 className="font-semibold">{lesson.title}</h3></div><span className="text-xs rounded-full bg-light-surface-container px-2 py-1">{lesson.status === 'PUBLIE' ? 'Publié' : 'Brouillon'}</span></div><p className="text-sm text-light-on-surface-variant">{lesson.objective}</p><div className="flex gap-2"><button type="button" onClick={() => {setDraft(lesson);setEditingId(lesson.id);}} className="text-sm text-light-primary underline">Modifier</button><button type="button" onClick={() => setLessons((prev) => prev.filter((item) => item.id !== lesson.id))} className="text-sm text-red-700 underline">Supprimer</button><button type="button" onClick={() => setLessons((prev) => prev.map((item) => item.id === lesson.id ? {...item,status:item.status === 'PUBLIE' ? 'BROUILLON' : 'PUBLIE'} : item))} className="text-sm underline">{lesson.status === 'PUBLIE' ? 'Dépublier' : 'Publier'}</button></div></article>)}
        </div>
      </section>
      {message && <p role="status" className="rounded-lg bg-light-surface-container p-3 text-sm">{message}</p>}
      <p className="text-xs text-light-on-surface-variant">Les contenus sont enregistrés séparément des progressions. Aucune progression d’enfant n’est réinitialisée par cet espace.</p>
    </div>
  </main>;
};
