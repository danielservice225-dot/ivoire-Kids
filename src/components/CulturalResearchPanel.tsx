import React, { useState } from 'react';

type ResearchItem = { title: string; link: string; snippet: string; source: string };
type ResearchResponse = { provider?: string; results?: ResearchItem[]; editorialStatus?: string; error?: string };

export const CulturalResearchPanel: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ResearchResponse | null>(null);

  const search = async (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim().length < 3 || loading) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch(`/api/cultural-research?q=${encodeURIComponent(query.trim())}`);
      const data = await response.json() as ResearchResponse;
      if (!response.ok) throw new Error(data.error || 'La recherche a échoué.');
      setResult(data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Erreur inattendue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-start gap-gutter-sm">
        <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">travel_explore</span>
        <div className="flex flex-col gap-1">
          <h2 className="font-title text-title-lg text-light-on-surface">Recherche documentaire culturelle</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">Recherche des sources sur les peuples, langues, traditions, arts et histoire de Côte d’Ivoire.</p>
        </div>
      </div>
      <form onSubmit={search} className="flex flex-col sm:flex-row gap-gutter-sm">
        <input value={query} onChange={(event) => setQuery(event.target.value)} minLength={3} maxLength={180}
          placeholder="Ex. : traditions du peuple Sénoufo" aria-label="Sujet de recherche"
          className="flex-1 min-w-0 rounded-md border-2 border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary outline-none" />
        <button type="submit" disabled={loading || query.trim().length < 3}
          className="px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label disabled:opacity-50 cursor-pointer">
          {loading ? 'Recherche…' : 'Rechercher'}
        </button>
      </form>
      <p className="font-body text-body-sm text-light-on-surface-variant">Les résultats sont des pistes documentaires, pas des leçons validées. Vérifie chaque information auprès de sources universitaires, institutionnelles et de personnes issues des communautés concernées.</p>
      {error && <p role="alert" className="rounded-md bg-light-surface-container p-gutter-md font-body text-body-sm text-light-on-surface">{error}</p>}
      {result && (
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-secondary">{result.provider}</span>
            <span className="font-label text-label-sm text-light-primary">{result.results?.length ?? 0} source(s) trouvée(s)</span>
          </div>
          {(result.results || []).map((item, index) => (
            <article key={item.link || index} className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-1">
              <a href={item.link} target="_blank" rel="noreferrer" className="font-title text-title-md text-light-primary underline">{item.title}</a>
              <span className="font-label text-label-sm text-light-on-surface-variant">{item.source}</span>
              <p className="font-body text-body-sm text-light-on-surface-variant">{item.snippet}</p>
            </article>
          ))}
          <div className="rounded-md bg-light-surface-container p-gutter-md font-label text-label-sm text-light-on-surface">{result.editorialStatus}</div>
        </div>
      )}
    </section>
  );
};
