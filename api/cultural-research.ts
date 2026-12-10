type SearchResult = { title: string; link: string; snippet: string; source: string };

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const raw = typeof req.query?.q === 'string' ? req.query.q : '';
  const query = raw.trim().slice(0, 180);
  if (query.length < 3) return res.status(400).json({ error: 'Saisis au moins 3 caractères.' });

  try {
    const key = process.env.GOOGLE_CSE_API_KEY;
    const cx = process.env.GOOGLE_CSE_CX;
    if (key && cx) {
      const url = new URL('https://www.googleapis.com/customsearch/v1');
      url.searchParams.set('key', key);
      url.searchParams.set('cx', cx);
      url.searchParams.set('q', query + ' Côte d’Ivoire culture histoire langue');
      url.searchParams.set('num', '8');
      const response = await fetch(url);
      if (!response.ok) throw new Error('Le moteur de recherche externe est indisponible.');
      const data = await response.json();
      const results: SearchResult[] = (data.items || []).map((item: any) => ({
        title: String(item.title || '').slice(0, 240),
        link: String(item.link || ''),
        snippet: String(item.snippet || '').slice(0, 700),
        source: new URL(item.link).hostname,
      }));
      return res.status(200).json({ query, provider: 'Google Programmable Search', results, editorialStatus: 'À VÉRIFIER — aucune publication automatique' });
    }

    const endpoint = new URL('https://api.wikimedia.org/core/v1/wikipedia/fr/search/page');
    endpoint.searchParams.set('q', query + ' Côte d’Ivoire');
    endpoint.searchParams.set('limit', '8');
    const response = await fetch(endpoint, { headers: { 'User-Agent': 'IvoireKidsResearch/1.0 (educational content discovery)' } });
    if (!response.ok) throw new Error('La recherche documentaire est temporairement indisponible.');
    const data = await response.json();
    const results: SearchResult[] = (data.pages || []).map((item: any) => ({
      title: String(item.title || '').slice(0, 240),
      link: item.key ? 'https://fr.wikipedia.org/wiki/' + encodeURIComponent(item.key) : '',
      snippet: String(item.description || item.excerpt || 'Consulter la page source et vérifier les références.').replace(/<[^>]*>/g, '').slice(0, 700),
      source: 'fr.wikipedia.org',
    }));
    return res.status(200).json({ query, provider: 'Wikimedia — recherche exploratoire', results, editorialStatus: 'À VÉRIFIER — recouper avec des sources universitaires et communautaires avant publication' });
  } catch (error) {
    return res.status(502).json({ error: error instanceof Error ? error.message : 'Erreur de recherche.' });
  }
}
