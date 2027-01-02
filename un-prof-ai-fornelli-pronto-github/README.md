# Un Prof ai Fornelli — Cucina & Informatica

Applicazione React + Vite + Tailwind CSS, con esperienza PWA per dispositivi mobili.

## Pubblicazione

Repository: `unprofaifornelli-debug/un-prof-ai-fornelli`

URL GitHub Pages previsto: https://unprofaifornelli-debug.github.io/un-prof-ai-fornelli/

Dopo aver creato il repository e caricato il branch `main`:
1. Apri **Settings → Pages**.
2. In **Build and deployment → Source** seleziona **GitHub Actions**.
3. Controlla l'esecuzione in **Actions**. Il sito sarà pubblicato al termine del workflow.

## Dominio personalizzato: unprofaifornelli.it

1. Nel DNS del provider imposta per il dominio radice (`@`) i record A verso `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
2. Facoltativamente aggiungi i record AAAA GitHub Pages documentati da GitHub; per `www` crea un CNAME verso `unprofaifornelli-debug.github.io`.
3. In **Settings → Pages → Custom domain** inserisci `unprofaifornelli.it` e salva. GitHub aggiungerà/aggiornerà il file `CNAME`.
4. Attendi la propagazione DNS, verifica il dominio e abilita **Enforce HTTPS** quando l'opzione è disponibile.

Se Cloudflare gestisce il DNS, crea i record nella zona DNS Cloudflare. Durante la verifica iniziale è prudente impostare i record come **DNS only** (nuvola grigia); non è necessario collegare Cloudflare per build o hosting su GitHub Pages.

## Sviluppo locale

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Nota sicurezza e funzionalità

L'app originale mantiene le proprie funzioni e i propri contenuti. Login e contatti presenti nel prototipo restano dimostrativi/client-side: non costituiscono autenticazione o invio server-side. Non inserire segreti o credenziali nel frontend. Preferiti e carrello sono dati locali al dispositivo. La PWA usa HTTPS e un Service Worker limitato alle risorse same-origin.
