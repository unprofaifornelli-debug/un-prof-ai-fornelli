import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(navigator.userAgent);
const isMobile = isIOS || isAndroid;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches
  || window.matchMedia('(display-mode: fullscreen)').matches
  || navigator.standalone === true;

function InstallLanding() {
  const [installPrompt, setInstallPrompt] = React.useState(null);
  const [message, setMessage] = React.useState('');
  const [showIOS, setShowIOS] = React.useState(isIOS);

  React.useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setInstallPrompt(null);
      setMessage('Installazione completata. Apri l’icona Un Prof ai Fornelli dalla schermata Home.');
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setMessage(choice?.outcome === 'accepted'
      ? 'Installazione avviata. Apri l’app dalla schermata Home.'
      : 'Installazione non completata. Puoi riprovare quando vuoi.');
    setInstallPrompt(null);
  }

  return (
    <main className="min-h-screen bg-[#F5F5F7] px-5 py-10 text-[#1D1D1F]">
      <section className="mx-auto flex min-h-[85vh] max-w-xl flex-col justify-center">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B84227] text-3xl text-white" aria-hidden="true">🍳</div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[.18em] text-[#B84227]">Cucina &amp; Informatica</p>
        <h1 className="text-4xl font-bold tracking-tight">Un Prof ai Fornelli</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#55555A]">
          Ricette, strumenti per cucinare, contenuti di informatica e didattica: porta il progetto con te come app installata.
        </p>
        <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Installa la PWA per continuare</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#66666B]">
            Su smartphone il sito completo è disponibile dopo l’installazione. La PWA si apre dalla schermata Home e offre un’esperienza simile a un’app.
          </p>
          {isAndroid && (
            <div className="mt-5">
              {installPrompt ? (
                <button onClick={install} className="w-full rounded-full bg-[#B84227] px-5 py-3 font-semibold text-white">Installa l’app</button>
              ) : (
                <p className="mt-3 rounded-xl bg-[#F7F1ED] p-4 text-sm">Apri il menu del browser (⋮) e scegli <strong>Installa app</strong> oppure <strong>Aggiungi a schermata Home</strong>. Se non compare, usa Chrome aggiornato e verifica che la pagina sia raggiunta tramite HTTPS.</p>
              )}
            </div>
          )}
          {isIOS && (
            <div className="mt-5 space-y-3">
              <p className="text-sm font-semibold">Installazione su iPhone/iPad</p>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-[#55555A]">
                <li>Apri questa pagina in Safari (non in un browser incorporato).</li>
                <li>Tocca il pulsante <strong>Condividi</strong> (quadrato con freccia).</li>
                <li>Scorri e seleziona <strong>Aggiungi alla schermata Home</strong>.</li>
                <li>Conferma con <strong>Aggiungi</strong>, poi apri l’icona appena creata.</li>
              </ol>
            </div>
          )}
          {message && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-800">{message}</p>}
        </div>
        <div className="mt-6 rounded-3xl border border-black/10 p-6">
          <h2 className="font-semibold">Perché installarla?</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#55555A]">
            <li>Accesso diretto dall’icona sulla schermata Home.</li>
            <li>Interfaccia a tutto schermo, senza barra del browser.</li>
            <li>Risorse statiche essenziali disponibili anche dopo una prima visita online.</li>
          </ul>
        </div>
        <footer className="mt-8 text-xs text-[#77777C]">
          Contatti: i riferimenti ufficiali saranno pubblicati qui prima del rilascio pubblico.
        </footer>
      </section>
    </main>
  );
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('Registrazione Service Worker non riuscita:', error);
    });
  });
}

createRoot(document.getElementById('root')).render(
  isMobile && !isStandalone ? <InstallLanding /> : <App />
);
