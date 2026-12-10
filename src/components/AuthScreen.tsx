import React, { useEffect, useState } from 'react';

type AuthParent = { id: string; fullName: string; email: string; role: string };
interface AuthScreenProps { onAuthenticated: (parent: AuthParent, isNewAccount: boolean) => void; }

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [parentalConsent, setParentalConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get('authError');
    if (authError) {
      setError(authError);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch(`/api/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ fullName, email, password, parentalConsent }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Une erreur est survenue.');
      onAuthenticated(data.parent as AuthParent, mode === 'register');
    } catch (err) { setError(err instanceof Error ? err.message : 'Connexion impossible. Réessaie.'); }
    finally { setBusy(false); }
  };

  const continueWithGoogle = () => {
    if (mode === 'register' && !parentalConsent) { setError('Confirme d’abord que tu es le parent ou le tuteur légal.'); return; }
    const consent = mode === 'register' ? '?consent=1' : '';
    window.location.assign(`/api/auth/google${consent}`);
  };

  return (
    <main className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-ivorian-orange text-white text-2xl font-bold">IK</div>
          <h1 className="font-display text-3xl">Ivoire Kids</h1>
          <p className="mt-2 text-sm text-light-on-surface-variant">Un espace sécurisé pour accompagner l’apprentissage de votre enfant.</p>
        </div>
        <div className="mb-5 grid grid-cols-2 rounded-lg bg-light-surface-container p-1">
          <button type="button" onClick={() => { setMode('register'); setError(''); }} className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-white shadow-sm' : ''}`}>Créer un compte</button>
          <button type="button" onClick={() => { setMode('login'); setError(''); }} className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-white shadow-sm' : ''}`}>Se connecter</button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && <label className="block text-sm font-medium">Nom du parent<input value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" required minLength={2} maxLength={100} className="mt-1 w-full rounded-lg border border-light-outline-variant bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-light-primary" placeholder="Votre nom complet" /></label>}
          <label className="block text-sm font-medium">Adresse e-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required maxLength={254} className="mt-1 w-full rounded-lg border border-light-outline-variant bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-light-primary" placeholder="parent@exemple.com" /></label>
          <label className="block text-sm font-medium">Mot de passe<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required minLength={mode === 'register' ? 10 : 1} className="mt-1 w-full rounded-lg border border-light-outline-variant bg-white px-3 py-3 outline-none focus:ring-2 focus:ring-light-primary" placeholder={mode === 'register' ? '10 caractères minimum' : 'Votre mot de passe'} /></label>
          {mode === 'register' && <label className="flex items-start gap-2 text-sm text-light-on-surface-variant"><input type="checkbox" checked={parentalConsent} onChange={e => setParentalConsent(e.target.checked)} required className="mt-1 h-4 w-4" /><span>Je confirme être le parent ou le tuteur légal et j’autorise la création d’un espace d’apprentissage pour l’enfant.</span></label>}
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button disabled={busy} type="submit" className="w-full rounded-lg bg-light-primary px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Patientez…' : mode === 'register' ? 'Créer mon compte parent' : 'Se connecter'}</button>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-light-on-surface-variant"><span className="h-px flex-1 bg-light-outline-variant" /><span>OU</span><span className="h-px flex-1 bg-light-outline-variant" /></div>
        <button type="button" onClick={continueWithGoogle} className="flex w-full items-center justify-center gap-3 rounded-lg border border-light-outline-variant bg-white px-4 py-3 font-semibold hover:bg-light-surface-container">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.65 5.94c4.46-4.12 7.12-10.2 7.12-17.59Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.86l-7.65-5.94c-2.13 1.43-4.86 2.3-8.25 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
          Continuer avec Google
        </button>
        <p className="mt-4 text-center text-xs text-light-on-surface-variant">Les données du compte sont enregistrées de manière sécurisée sur le serveur.</p>
      </section>
    </main>
  );
};
