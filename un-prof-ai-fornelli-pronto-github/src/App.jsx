import React, { useState, useEffect, useMemo } from 'react';
import {
  ChefHat,
  Clock,
  Users,
  Search,
  Sparkles,
  Heart,
  Share2,
  Printer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Check,
  X,
  Moon,
  Sun,
  ShoppingBag,
  User,
  LogOut,
  Flame,
  Utensils,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Send,
  Menu,
  Instagram,
  Youtube,
  Facebook,
  Linkedin,
  Globe,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://www.instagram.com/', icon: Instagram },
  { name: 'TikTok', url: 'https://www.tiktok.com/', icon: Globe },
  { name: 'YouTube', url: 'https://www.youtube.com/', icon: Youtube },
  { name: 'Facebook', url: 'https://www.facebook.com/', icon: Facebook },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/', icon: Linkedin },
];

const BLOG_CATEGORIES = [
  { name: 'Diario Covid-19', count: 31, target: 'didattica', filter: 'Tutti' },
  { name: 'Didattica', count: 11, target: 'didattica', filter: 'Tutti' },
  { name: 'Eventi', count: 12, target: 'portal', filter: 'Tutti' },
  { name: 'News', count: 14, target: 'portal', filter: 'Tutti' },
  { name: 'Primi', count: 13, target: 'recipes', filter: 'Primi' },
  { name: 'Secondi', count: 13, target: 'recipes', filter: 'Secondi' },
  { name: 'Dolci', count: 1, target: 'recipes', filter: 'Dolci' },
  { name: 'Tutorial', count: 11, target: 'didattica', filter: 'Tutti' },
];

const ARCHIVE_MONTHS = [
  'Giugno 2024', 'Maggio 2024', 'Aprile 2024', 'Dicembre 2023', 'Giugno 2023',
  'Ottobre 2020', 'Settembre 2020', 'Luglio 2020', 'Giugno 2020', 'Maggio 2020',
  'Aprile 2020', 'Marzo 2020', 'Febbraio 2020',
];

const RECIPES = [
  {
    id: 'pacchero-zucchine-vongole-gamberi',
    title: 'Pacchero su letto di zucchine cremose con vongole e gamberi',
    category: 'Primi',
    date: '27 Luglio 2020',
    prepTime: 20,
    cookTime: 25,
    difficulty: 'Media',
    servings: 4,
    excerpt: 'Tra i tipi di pasta che preferisco c’è il pacchero: calloso e perfetto per trattenere una crema di zucchine con vongole, gamberi e prezzemolo.',
    tip: 'Abbina una Passerina fresca e usa l’acqua filtrata delle vongole per mantecare i paccheri negli ultimi 2 minuti.',
    ingredients: [
      { item: 'Paccheri di Gragnano', qty: 360, unit: 'g' },
      { item: 'Zucchine con fiore', qty: 400, unit: 'g' },
      { item: 'Vongole veraci', qty: 400, unit: 'g' },
      { item: 'Gamberi freschi', qty: 300, unit: 'g' },
      { item: 'Pomodorini', qty: 150, unit: 'g' },
      { item: 'Sedano e prezzemolo', qty: 1, unit: 'mazzo' },
    ],
    steps: [
      { title: 'Pulizia del pesce', text: 'Fai spurgare le vongole e sguscia i gamberi tenendo da parte le teste per il fondo.', timerSec: 300 },
      { title: 'Crema di zucchine', text: 'Soffriggi le zucchine con sedano e un mestolo d’acqua calda, poi frulla fino a ottenere un letto cremoso.', timerSec: 420 },
      { title: 'Apertura vongole', text: 'Apri le vongole in padella coperta con un filo d’olio, filtra il liquido e unisci i gamberi per 2 minuti.', timerSec: 180 },
      { title: 'Mantecatura', text: 'Scola i paccheri al dente, salta con il fondo di pesce e impiatta sul letto di zucchine con prezzemolo fresco.', timerSec: 120 },
    ],
  },
  {
    id: 'risotto-gamberetti-marmellata-zucca',
    title: 'Risotto con gamberetti e marmellata di zucca e cannella',
    category: 'Primi',
    date: '14 Giugno 2020',
    prepTime: 10,
    cookTime: 22,
    difficulty: 'Facile',
    servings: 4,
    excerpt: 'Un primo particolare ma veloce: l’incontro delicato e deciso tra gamberetti e marmellata di zucca e cannella.',
    tip: 'Aggiungi la marmellata in mantecatura fuori dal fuoco per preservare il profumo della cannella.',
    ingredients: [
      { item: 'Riso Carnaroli', qty: 350, unit: 'g' },
      { item: 'Marmellata di zucca e cannella', qty: 100, unit: 'g' },
      { item: 'Gamberi', qty: 400, unit: 'g' },
      { item: 'Vino bianco', qty: 100, unit: 'ml' },
    ],
    steps: [
      { title: 'Tostatura del riso', text: 'Tosta il Carnaroli a secco o con un filo d’olio, poi sfuma con il vino bianco.', timerSec: 180 },
      { title: 'Cottura', text: 'Porta il riso a cottura aggiungendo brodo caldo un mestolo alla volta.', timerSec: 900 },
      { title: 'Unione gamberi e mantecatura', text: 'Inserisci i gamberi negli ultimi minuti e manteca con la marmellata di zucca e cannella.', timerSec: 180 },
    ],
  },
  {
    id: 'involtini-pollo-melanzane',
    title: 'Involtini di pollo e melanzane con cuore filante',
    category: 'Secondi',
    date: '26 Aprile 2020',
    prepTime: 15,
    cookTime: 15,
    difficulty: 'Facile',
    servings: 4,
    excerpt: 'Il pasto ideale per tutta la famiglia: veloce da preparare e irresistibile grazie al cuore filante.',
    tip: 'Ferma ogni involtino con uno stecchino e cuoci con il coperchio per far sciogliere bene il formaggio.',
    ingredients: [
      { item: 'Petto di pollo a fette', qty: 500, unit: 'g' },
      { item: 'Melanzane', qty: 2, unit: 'pz' },
      { item: 'Formaggio filante', qty: 150, unit: 'g' },
      { item: 'Olio extravergine d’oliva', qty: 30, unit: 'ml' },
    ],
    steps: [
      { title: 'Preparazione melanzane', text: 'Taglia le melanzane a fette sottili e grigliale velocemente.', timerSec: 300 },
      { title: 'Composizione', text: 'Adagia su ogni fetta di pollo una melanzana e un bastoncino di formaggio, poi arrotola.', timerSec: 180 },
      { title: 'Cottura in padella', text: 'Rosola gli involtini su tutti i lati per una crosticina dorata e un interno filante.', timerSec: 420 },
    ],
  },
  {
    id: 'bacon-cacao-99',
    title: 'Bacon con cacao al 99%',
    category: 'Secondi',
    date: '25 Aprile 2020',
    prepTime: 5,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    excerpt: 'Esperimento gastronomico nato per #oggicucinoconleamiche: croccantezza del bacon e nota amara del cacao puro.',
    tip: 'Spolvera il cacao solo negli ultimi secondi per non bruciarlo.',
    ingredients: [
      { item: 'Bacon a fette', qty: 150, unit: 'g' },
      { item: 'Cacao amaro / cioccolato 99%', qty: 25, unit: 'g' },
    ],
    steps: [
      { title: 'Rendi croccante il bacon', text: 'Cuoci le fette in padella antiaderente senza aggiungere grassi finché non sono croccanti.', timerSec: 360 },
      { title: 'Finitura al cacao', text: 'Trasferisci su carta assorbente e aggiungi scaglie sottili di cioccolato al 99%.', timerSec: 60 },
    ],
  },
  {
    id: 'patate-novelle-microonde',
    title: 'Patate novelle arrosto al microonde',
    category: 'Secondi',
    date: '20 Aprile 2020',
    prepTime: 5,
    cookTime: 12,
    difficulty: 'Facile',
    servings: 3,
    excerpt: 'Il sapore delle patate al forno pronto in pochi minuti, senza preriscaldare.',
    tip: 'Usa una ciotola adatta al microonde coperta con pellicola forata per i primi minuti.',
    ingredients: [
      { item: 'Patate novelle', qty: 500, unit: 'g' },
      { item: 'Rosmarino fresco', qty: 2, unit: 'rametti' },
      { item: 'Olio EVO', qty: 25, unit: 'ml' },
    ],
    steps: [
      { title: 'Condimento', text: 'Lava bene le patate, tagliale a metà e condiscile con olio, sale e rosmarino.', timerSec: 120 },
      { title: 'Cottura rapida', text: 'Cuoci alla massima potenza mescolando a metà cottura fino a doratura.', timerSec: 600 },
    ],
  },
  {
    id: 'pane-lievito-madre-integrale',
    title: 'Pane con lievito madre e farina integrale',
    category: 'Dolci',
    date: '20 Aprile 2020',
    prepTime: 25,
    cookTime: 45,
    difficulty: 'Difficile',
    servings: 8,
    excerpt: 'Il profumo del pane fatto in casa come facevano le nostre nonne, con lievito madre e farina integrale.',
    tip: 'Fai 3 giri di pieghe ogni 30 minuti per dare forza alla maglia glutinica.',
    ingredients: [
      { item: 'Farina integrale', qty: 300, unit: 'g' },
      { item: 'Farina Manitoba', qty: 200, unit: 'g' },
      { item: 'Lievito madre rinfrescato', qty: 120, unit: 'g' },
      { item: 'Acqua tiepida', qty: 340, unit: 'ml' },
    ],
    steps: [
      { title: 'Impasto e pieghe', text: 'Unisci le farine, l’acqua e il lievito madre. Lavora bene e fai riposare con pieghe regolari.', timerSec: 1800 },
      { title: 'Cottura in forno', text: 'Cuoci in forno caldo a 220°C abbassando poi a 190°C fino a crosta bruna e sonora.', timerSec: 2700 },
    ],
  },
  {
    id: 'pizza-forno-casa',
    title: 'Pizza al forno fatta in casa',
    category: 'Secondi',
    date: '8 Aprile 2020',
    prepTime: 20,
    cookTime: 12,
    difficulty: 'Media',
    servings: 4,
    excerpt: 'Una margherita soffice e fragrante cotta nel forno domestico con pomodoro, mozzarella e basilico.',
    tip: 'Pre-cuoci la base con il solo pomodoro nella parte bassa del forno, poi aggiungi la mozzarella in alto.',
    ingredients: [
      { item: 'Farina tipo 0', qty: 500, unit: 'g' },
      { item: 'Passata di pomodoro', qty: 300, unit: 'g' },
      { item: 'Mozzarella', qty: 250, unit: 'g' },
      { item: 'Basilico fresco', qty: 1, unit: 'mazzo' },
    ],
    steps: [
      { title: 'Stesura e condimento', text: 'Stendi l’impasto in teglia oliata e condisci con pomodoro e un filo d’olio.', timerSec: 300 },
      { title: 'Cottura', text: 'Inforna al massimo della temperatura e completa con mozzarella e basilico fresco.', timerSec: 720 },
    ],
  },
  {
    id: 'algoritmo-del-panino',
    title: 'L’algoritmo del panino',
    category: 'Secondi',
    date: '14 Marzo 2020',
    prepTime: 10,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    excerpt: 'No pub? Panino fai-da-te! Salsiccia, friarielli, guanciale e formaggi assemblati con logica.',
    tip: 'Tosta leggermente il pane sul lato interno: crea una barriera che mantiene la croccantezza.',
    ingredients: [
      { item: 'Panini tipo rosetta o ciabatta', qty: 2, unit: 'pz' },
      { item: 'Salsiccia', qty: 200, unit: 'g' },
      { item: 'Friarielli ripassati', qty: 150, unit: 'g' },
      { item: 'Guanciale', qty: 60, unit: 'g' },
    ],
    steps: [
      { title: 'Cottura ingredienti', text: 'Rendi croccante il guanciale e cuoci la salsiccia sbriciolata.', timerSec: 420 },
      { title: 'Assemblaggio', text: 'Componi il panino alternando caldo, cremoso e croccante.', timerSec: 120 },
    ],
  },
];

const EVENTS_AND_NEWS = [
  {
    id: 'pomodori-pompei',
    type: 'Evento',
    date: '7 Giugno 2024',
    title: 'Pomodorì Pompei pizze e vini',
    excerpt: 'Cena stampa del 30 maggio con lo chef Giuseppe Auricchio (Ravida Resort), il pizzaiolo Nicola Cesarano e il sommelier Andrea De Simone.',
    details: 'Un racconto nato sulle antiche masserie pompeiane tra impasti d’autore e abbinamenti selezionati.',
  },
  {
    id: 'nu-bbellu-ccafe',
    type: 'News',
    date: '4 Maggio 2024',
    title: 'Nu bbellu ccafè al Maschio Angioino',
    excerpt: 'La due giorni dedicata alla cultura e alla storia del caffè napoletano, patrocinata dal Comune di Napoli.',
    details: 'Degustazioni, incontri e racconto di uno dei simboli identitari della città.',
  },
  {
    id: 'calici-e-spicchi',
    type: 'Evento',
    date: 'Aprile 2024',
    title: '“Calici&Spicchi” di Antonella Amodio',
    excerpt: 'Presentazione del libro dedicata agli abbinamenti tra pizza e vino presso “Anema&Pizza”.',
  },
  {
    id: 'azzurro-pozzuoli',
    type: 'Evento',
    date: 'Dicembre 2023',
    title: 'Azzurro Pozzuoli',
    excerpt: 'Il primo grande festival flegreo dedicato al pescato locale e al pesce azzurro dal 18 al 23 dicembre.',
  },
  {
    id: 'aperifish',
    type: 'Evento',
    date: '2023',
    title: 'Aperifish e i vini Flegrei',
    excerpt: 'La festa del pescato locale che incontra i calici vulcanici dei Campi Flegrei.',
  },
  {
    id: 'missione-marte',
    type: 'News',
    date: '7 Giugno 2023',
    title: 'La mia missione su Marte',
    excerpt: 'Un racconto ironico e curioso tra sogni spaziali, tecnologia e voglia di guardare sempre oltre.',
  },
];

const DIDATTICA_ITEMS = [
  {
    id: 'reti-computer',
    type: 'Didattica',
    title: 'Introduzione alle reti di computer',
    excerpt: 'Tipologie, topologie, tecniche di comunicazione e protocolli spiegati in modo chiaro per gli studenti.',
  },
  {
    id: 'dato-informazione',
    type: 'Didattica',
    title: 'Differenza tra dato e informazione',
    excerpt: 'Definizione oggettiva di dato, interpretazione e costruzione della conoscenza.',
  },
  {
    id: 'gsuite-primo-accesso',
    type: 'Tutorial',
    title: 'Primo accesso a Google GSuite for Education',
    excerpt: 'Guida passo-passo per accedere con l’account istituzionale scolastico.',
  },
  {
    id: 'jamboard-tutorial',
    type: 'Tutorial',
    title: '[Videotutorial] Google Jamboard con Meet',
    excerpt: 'Come utilizzare la lavagna collaborativa a distanza in classe.',
  },
  {
    id: 'drive-tutorial',
    type: 'Tutorial',
    title: '[Videotutorial] Google Drive: condivisione file',
    excerpt: 'Come organizzare, salvare online e condividere cartelle in sicurezza.',
  },
];

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Sanitizzazione base lato client: rimuove caratteri di controllo e tag HTML
function sanitizeInput(value, maxLen = 300) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .slice(0, maxLen);
}

// Lettura sicura da localStorage con validazione della struttura
function safeReadArray(key, maxItems = 100) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, maxItems) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [page, setPage] = useState('portal'); // 'portal' | 'recipes' | 'recipe' | 'assistant' | 'didattica' | 'cart'
  const [selectedRecipeId, setSelectedRecipeId] = useState(RECIPES[0].id);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tutti');
  const [searchQuery, setSearchQuery] = useState('');
  const [servings, setServings] = useState(4);
  const [checkedSteps, setCheckedSteps] = useState({});
  const [checkedIngs, setCheckedIngs] = useState({});
  const [activeTimer, setActiveTimer] = useState(null); // { label, remaining, running }
  const [cookMode, setCookMode] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    return safeReadArray('prof_favs', 50).filter(id => typeof id === 'string');
  });
  const [cart, setCart] = useState(() => {
    return safeReadArray('prof_cart', 100).filter(
      item => item && typeof item.id === 'string' && typeof item.label === 'string'
    );
  });

  // Assistente "Cosa cucino oggi?"
  const [fridgeInput, setFridgeInput] = useState('');
  const [qaInput, setQaInput] = useState('');
  const [qaHistory, setQaHistory] = useState([
    {
      role: 'prof',
      text: 'Ciao! Scrivimi gli ingredienti che hai in frigo o fammi una domanda: ti consiglio subito una ricetta dall’archivio del blog.',
    },
  ]);

  // Form Contatti (nel Bivio)
  const [contact, setContact] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Modale Login demo
  const [showUserModal, setShowUserModal] = useState(false);
  const [user, setUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [rateLimitNotice, setRateLimitNotice] = useState('');
  const [actionLog, setActionLog] = useState({}); // { [key]: number[] }

  // Schermata di caricamento / transizione tra Cucina e Didattica
  const [transitionMode, setTransitionMode] = useState(null); // null | 'cucina' | 'didattica'

  // Rate limiter lato client: max `limit` azioni in `windowMs` millisecondi
  const checkRateLimit = (actionKey, limit = 5, windowMs = 30000) => {
    const now = Date.now();
    const recent = (actionLog[actionKey] || []).filter(ts => now - ts < windowMs);
    if (recent.length >= limit) {
      const waitSec = Math.ceil((windowMs - (now - recent[0])) / 1000);
      setRateLimitNotice(`Troppe richieste ravvicinate. Riprova tra ${waitSec} secondi.`);
      setTimeout(() => setRateLimitNotice(''), 4000);
      return false;
    }
    setActionLog(prev => ({ ...prev, [actionKey]: [...recent, now] }));
    return true;
  };

  const isPortalMode = page === 'portal';
  const isSchoolMode = page === 'didattica';

  const theme = useMemo(() => {
    const accent = isSchoolMode ? '#24508A' : '#B84227';
    if (darkMode) {
      return {
        bg: isSchoolMode ? '#0E131B' : isPortalMode ? '#111113' : '#141110',
        ink: '#F5F5F7',
        muted: '#A1A1A6',
        border: 'rgba(255, 255, 255, 0.14)',
        glass: 'rgba(28, 28, 30, 0.72)',
        accent,
        accentSoft: isSchoolMode ? 'rgba(36, 80, 138, 0.25)' : 'rgba(184, 66, 39, 0.22)',
        accentText: '#FFFFFF',
        fontSans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif',
      };
    }
    return {
      bg: isSchoolMode ? '#F4F7FB' : isPortalMode ? '#F5F5F7' : '#FAF6F2',
      ink: '#1D1D1F',
      muted: '#6E6E73',
      border: 'rgba(0, 0, 0, 0.08)',
      glass: 'rgba(255, 255, 255, 0.72)',
      accent,
      accentSoft: isSchoolMode ? 'rgba(36, 80, 138, 0.10)' : 'rgba(184, 66, 39, 0.10)',
      accentText: '#FFFFFF',
      fontSans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif',
    };
  }, [isPortalMode, isSchoolMode, darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('prof_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('prof_favs', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    if (!activeTimer || !activeTimer.running) return;
    const id = setInterval(() => {
      setActiveTimer(prev => {
        if (!prev || !prev.running) return prev;
        if (prev.remaining <= 1) return { ...prev, remaining: 0, running: false };
        return { ...prev, remaining: prev.remaining - 1 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeTimer]);
  const navigateTo = (target, hash) => {
    const enteringCucina = (target === 'recipes' || target === 'assistant' || target === 'cart') && (page === 'portal' || page === 'didattica');
    const enteringDidattica = target === 'didattica' && page !== 'didattica';

    const finishNav = () => {
      setPage(target);
      setMobileMenuOpen(false);
      setCookMode(false);
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (enteringCucina) {
      setTransitionMode('cucina');
      setTimeout(() => {
        finishNav();
        setTimeout(() => setTransitionMode(null), 260);
      }, 420);
      return;
    }

    if (enteringDidattica) {
      setTransitionMode('didattica');
      setTimeout(() => {
        finishNav();
        setTimeout(() => setTransitionMode(null), 260);
      }, 420);
      return;
    }

    finishNav();
  };

  const openRecipe = (recipe) => {
    setSelectedRecipeId(recipe.id);
    setServings(recipe.servings);
    setCheckedSteps({});
    setCheckedIngs({});
    navigateTo('recipe');
  };

  const activeRecipe = useMemo(
    () => RECIPES.find(r => r.id === selectedRecipeId) || RECIPES[0],
    [selectedRecipeId]
  );

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter(r => {
      const matchCat = selectedCategory === 'Tutti' || r.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.excerpt.toLowerCase().includes(q) ||
        r.ingredients.some(i => i.item.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [selectedCategory, searchQuery]);

  const fridgeMatches = useMemo(() => {
    const terms = fridgeInput
      .toLowerCase()
      .split(/[\s,;]+/)
      .map(t => t.trim())
      .filter(t => t.length > 2);
    if (!terms.length) return [];
    return RECIPES.map(r => {
      const matched = r.ingredients.filter(ing =>
        terms.some(t => ing.item.toLowerCase().includes(t))
      );
      return { recipe: r, score: matched.length, matched };
    })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [fridgeInput]);

  const toggleFavorite = (id) => {
    setFavorites(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const addIngredientsToCart = (recipe) => {
    const ratio = servings / recipe.servings;
    const items = recipe.ingredients.map(i => ({
      id: `${recipe.id}-${i.item}`,
      label: `${i.item} (${Math.round(i.qty * ratio * 10) / 10} ${i.unit})`,
      done: false,
    }));
    setCart(prev => {
      const existing = new Set(prev.map(x => x.id));
      return [...prev, ...items.filter(x => !existing.has(x.id))];
    });
  };

  const handleQaSubmit = (e) => {
    e.preventDefault();
    if (!checkRateLimit('qa', 5, 30000)) return;
    const q = sanitizeInput(qaInput, 250).trim();
    if (!q) return;
    const ql = q.toLowerCase();
    let reply = 'Ottima domanda! Prova a scomporre la ricetta in sottoproblemi: prepara prima tutti gli ingredienti, poi gestisci cottura e mantecatura.';
    if (ql.includes('paccher') || ql.includes('zucchin')) {
      reply = 'Per i paccheri cremosi con zucchine, vongole e gamberi, tieni sempre l’acqua filtrata delle vongole per la mantecatura finale.';
    } else if (ql.includes('pizza') || ql.includes('lievito')) {
      reply = 'Nel forno di casa cuoci prima la base con il pomodoro nella parte bassa e aggiungi la mozzarella solo negli ultimi minuti.';
    } else if (ql.includes('sostitu')) {
      reply = 'Se ti manca un ingrediente, cerca un equivalente per funzione: grasso con grasso, acido con limone o vino bianco, cremosità con acqua di cottura o formaggio.';
    }
    setQaHistory(prev => [...prev, { role: 'user', text: q }, { role: 'prof', text: reply }]);
    setQaInput('');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!checkRateLimit('contact', 3, 60000)) return;
    const cleanName = sanitizeInput(contact.name, 80).trim();
    const cleanEmail = sanitizeInput(contact.email, 120).trim();
    const cleanMessage = sanitizeInput(contact.message, 1000).trim();
    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !cleanMessage) {
      setContactError('Compila nome, email valida e messaggio.');
      return;
    }
    setContactError('');
    setContactSent(true);
    setContact({ name: '', email: '', subject: '', message: '' });
  };

  // Taskbar dinamica in basso: nascosta sul Bivio, cambia voci tra Cucina e Didattica
  const activeDockItems = useMemo(() => {
    if (isPortalMode) return [];
    if (isSchoolMode) {
      return [
        { id: 'didattica', label: 'Appunti & Tutorial', icon: BookOpen },
      ];
    }
    return [
      { id: 'recipes', label: 'Ricette', icon: ChefHat },
      { id: 'assistant', label: 'Frigo', icon: Sparkles },
      { id: 'cart', label: `Spesa (${cart.length})`, icon: ShoppingBag },
    ];
  }, [isPortalMode, isSchoolMode, cart.length]);

  const navItems = [
    { id: 'recipes', label: 'Cucina' },
    { id: 'didattica', label: 'Didattica' },
    { id: 'chi-sono', label: 'Chi Sono', target: 'portal', hash: 'chi-sono' },
    { id: 'contatti', label: 'Contatti', target: 'portal', hash: 'contatti' },
  ];

  const glassStyle = {
    backgroundColor: theme.glass,
    backdropFilter: 'blur(24px) saturate(180%)',
    WebkitBackdropFilter: 'blur(24px) saturate(180%)',
    border: `1px solid ${theme.border}`,
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        fontFamily: theme.fontSans,
      }}
    >
      {/* HEADER FLOTTANTE LIQUID GLASS */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2">
        <div
          className="max-w-6xl mx-auto rounded-full px-4 sm:px-5 h-14 flex items-center justify-between gap-4 shadow-sm"
          style={glassStyle}
        >
          <button
            onClick={() => navigateTo('portal')}
            className="flex items-center gap-2.5 shrink-0"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              <Utensils className="w-4 h-4" strokeWidth={1.8} />
            </span>
            <span className="font-semibold tracking-tight text-sm sm:text-base">
              Un Prof ai Fornelli
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const target = item.target || item.id;
              const active =
                (item.id === 'recipes' && (page === 'recipes' || page === 'recipe' || page === 'assistant' || page === 'cart')) ||
                (item.id !== 'chi-sono' && item.id !== 'contatti' && page === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(target, item.hash)}
                  className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: active ? theme.accent : 'transparent',
                    color: active ? theme.accentText : theme.ink,
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowUserModal(true)}
              aria-label="Area personale"
              className="p-2 rounded-full transition-opacity hover:opacity-75"
              style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
            >
              <User className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDarkMode(v => !v)}
              aria-label="Cambia tema"
              className="p-2 rounded-full transition-opacity hover:opacity-75"
              style={{ border: `1px solid ${theme.border}` }}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(v => !v)}
              aria-label="Menu"
              className="md:hidden p-2 rounded-full"
              style={{ border: `1px solid ${theme.border}` }}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 rounded-3xl p-3 flex flex-col gap-1 shadow-lg" style={glassStyle}>
            {navItems.map(item => {
              const target = item.target || item.id;
              const active = item.id !== 'chi-sono' && item.id !== 'contatti' && page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(target, item.hash)}
                  className="text-left px-4 py-2.5 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: active ? theme.accent : 'transparent',
                    color: active ? theme.accentText : theme.ink,
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* SCHERMATA DI CARICAMENTO CUCINA / DIDATTICA */}
      {transitionMode && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 transition-opacity duration-300"
          style={{
            backgroundColor: transitionMode === 'didattica' ? '#24508A' : '#B84227',
            color: '#FFFFFF',
          }}
        >
          <div className="w-16 h-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30 flex items-center justify-center animate-pulse">
            {transitionMode === 'didattica' ? (
              <GraduationCap className="w-8 h-8" strokeWidth={1.8} />
            ) : (
              <ChefHat className="w-8 h-8" strokeWidth={1.8} />
            )}
          </div>
          <div className="text-center space-y-1 px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Un Prof ai Fornelli
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {transitionMode === 'didattica' ? 'Dalla cucina alla cattedra…' : 'Dalla cattedra ai fornelli…'}
            </h2>
          </div>
        </div>
      )}

      {/* CONTENUTO PRINCIPALE */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-28">
        {rateLimitNotice && (
          <div
            role="alert"
            className="mb-6 rounded-2xl px-4 py-3 text-sm flex items-center gap-2 text-[#B84227] bg-[#B84227]/10 border border-[#B84227]/25"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{rateLimitNotice}</span>
          </div>
        )}
        {/* 0. BIVIO INIZIALE (NEUTRO + EVENTI & NEWS + CHI SONO & SCRIVIMI) */}
        {page === 'portal' && (
          <div className="space-y-12">
            <section className="rounded-[32px] p-8 sm:p-14 text-center space-y-4" style={glassStyle}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: theme.muted }}>
                Napoli • Cucina & Informatica
              </p>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05]">
                Un Prof ai Fornelli
              </h1>
              <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: theme.muted }}>
                Cucino per passione, lavoro per piacere. Scegli dove iniziare: tra le ricette ai fornelli oppure negli appunti di informatica e didattica.
              </p>
            </section>

            <section className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => navigateTo('recipes')}
                className="text-left rounded-[32px] p-8 sm:p-10 space-y-5 transition-transform hover:-translate-y-1"
                style={glassStyle}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#B84227] text-white flex items-center justify-center">
                  <ChefHat className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B84227]">
                    Percorso gastronomico
                  </span>
                  <h2 className="text-3xl font-semibold tracking-tight">Cucina & Ricette</h2>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                    Ricette reali del blog, porzioni ricalcolabili, timer di cottura, svuotafrigo e lista della spesa.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#B84227]">
                  Entra in Cucina <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                onClick={() => navigateTo('didattica')}
                className="text-left rounded-[32px] p-8 sm:p-10 space-y-5 transition-transform hover:-translate-y-1"
                style={glassStyle}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#24508A] text-white flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#24508A]">
                    Non solo Ricette
                  </span>
                  <h2 className="text-3xl font-semibold tracking-tight">Informatica & Didattica</h2>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                    Reti di computer, dato e informazione, tutorial Google Workspace per la scuola e risorse per studenti.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#24508A]">
                  Vai alla Didattica <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </section>

            {/* Eventi & News nel Bivio */}
            <section className="space-y-5">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-2xl font-semibold tracking-tight">Eventi & News</h3>
                <span className="text-xs tabular-nums" style={{ color: theme.muted }}>
                  {EVENTS_AND_NEWS.length} articoli
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {EVENTS_AND_NEWS.map(ev => (
                  <article key={ev.id} className="rounded-3xl p-6 space-y-2.5" style={glassStyle}>
                    <div className="flex items-center justify-between text-xs tabular-nums" style={{ color: theme.muted }}>
                      <span className="font-semibold" style={{ color: theme.ink }}>{ev.type}</span>
                      <span>{ev.date}</span>
                    </div>
                    <h4 className="text-lg font-semibold leading-snug">{ev.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>{ev.excerpt}</p>
                    {ev.details && (
                      <p className="text-xs leading-relaxed pt-1" style={{ color: theme.muted }}>{ev.details}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* Chi Sono & Scrivimi nel Bivio */}
            <section id="chi-sono" className="rounded-[32px] p-8 sm:p-10 space-y-8 scroll-mt-24" style={glassStyle}>
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.muted }}>
                    Chi Sono
                  </p>
                  <h3 className="text-3xl font-semibold tracking-tight">Un Prof ai Fornelli</h3>
                  <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>
                    Napoletano, ingegnere informatico e docente di informatica di scuola superiore.
                  </p>
                </div>
                <div className="lg:col-span-8 space-y-3 text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                  <p>
                    Sono un Prof ai Fornelli perché amo il buon cibo e la condivisione. Abituato a risolvere problemi con gli algoritmi, scompongo ogni ricetta in sottoproblemi semplici e alla portata di tutti.
                  </p>
                </div>
              </div>

              <div id="contatti" className="pt-6 border-t grid md:grid-cols-12 gap-8 scroll-mt-24" style={{ borderColor: theme.border }}>
                <div className="md:col-span-5 space-y-3">
                  <h4 className="text-xl font-semibold">Scrivimi</h4>
                  <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>
                    Idee, suggerimenti o collaborazioni? Scrivimi qui o seguimi sui social.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SOCIAL_LINKS.map(s => {
                      const Icon = s.icon;
                      return (
                        <a
                          key={s.name}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
                          style={{ border: `1px solid ${theme.border}` }}
                        >
                          <Icon className="w-3.5 h-3.5" /> {s.name}
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div className="md:col-span-7">
                  {contactSent ? (
                    <div className="p-5 rounded-2xl flex items-center gap-3 text-sm" style={{ backgroundColor: theme.accentSoft }}>
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Messaggio registrato in anteprima locale (form non collegato al server WordPress).</span>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-3">
                      {contactError && (
                        <div className="p-3 rounded-2xl text-xs flex items-center gap-2 text-[#B84227] bg-[#B84227]/10">
                          <AlertCircle className="w-4 h-4 shrink-0" /> {contactError}
                        </div>
                      )}
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Nome *"
                          value={contact.name}
                          onChange={e => setContact({ ...contact, name: e.target.value })}
                          className="h-11 px-4 rounded-full text-sm bg-transparent focus:outline-none"
                          style={{ border: `1px solid ${theme.border}` }}
                        />
                        <input
                          type="email"
                          placeholder="E-mail *"
                          value={contact.email}
                          onChange={e => setContact({ ...contact, email: e.target.value })}
                          className="h-11 px-4 rounded-full text-sm bg-transparent focus:outline-none"
                          style={{ border: `1px solid ${theme.border}` }}
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Oggetto"
                        value={contact.subject}
                        onChange={e => setContact({ ...contact, subject: e.target.value })}
                        className="w-full h-11 px-4 rounded-full text-sm bg-transparent focus:outline-none"
                        style={{ border: `1px solid ${theme.border}` }}
                      />
                      <textarea
                        rows={3}
                        placeholder="Messaggio *"
                        value={contact.message}
                        onChange={e => setContact({ ...contact, message: e.target.value })}
                        className="w-full p-4 rounded-2xl text-sm bg-transparent focus:outline-none"
                        style={{ border: `1px solid ${theme.border}` }}
                      />
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-2"
                        style={{ backgroundColor: theme.accent, color: theme.accentText }}
                      >
                        <Send className="w-4 h-4" /> Invia messaggio
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 1. CUCINA: ARCHIVIO RICETTE */}
        {page === 'recipes' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B84227]">Cucina</p>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Le ricette del prof</h1>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => navigateTo('assistant')}
                  className="h-11 px-4 rounded-full text-sm font-medium inline-flex items-center gap-2 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: theme.accent, color: '#FFFFFF' }}
                >
                  <Sparkles className="w-4 h-4" /> Cosa cucino oggi?
                </button>
                <div className="flex items-center gap-2 px-4 h-11 rounded-full sm:w-64" style={glassStyle}>
                  <Search className="w-4 h-4 shrink-0" style={{ color: theme.muted }} />
                  <input
                    type="text"
                    placeholder="Cerca ricetta o ingrediente..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="bg-transparent text-sm w-full focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Tutti', 'Primi', 'Secondi', 'Dolci'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: selectedCategory === cat ? theme.accent : theme.glass,
                    color: selectedCategory === cat ? '#FFFFFF' : theme.ink,
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map(r => (
                <article
                  key={r.id}
                  onClick={() => openRecipe(r)}
                  className="rounded-3xl p-6 space-y-3 cursor-pointer transition-transform hover:-translate-y-1 flex flex-col justify-between"
                  style={glassStyle}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs tabular-nums" style={{ color: theme.muted }}>
                      <span className="font-semibold text-[#B84227]">{r.category}</span>
                      <span>{r.date}</span>
                    </div>
                    <h2 className="text-xl font-semibold leading-snug">{r.title}</h2>
                    <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>{r.excerpt}</p>
                  </div>
                  <div className="pt-4 mt-2 border-t flex items-center justify-between text-xs tabular-nums" style={{ borderColor: theme.border, color: theme.muted }}>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {r.prepTime + r.cookTime} min</span>
                    <span className="inline-flex items-center gap-1"><Flame className="w-3.5 h-3.5" /> {r.difficulty}</span>
                    <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {r.servings}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 2. SCHEDA RICETTA */}
        {page === 'recipe' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <button
              onClick={() => navigateTo('recipes')}
              className="px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2"
              style={glassStyle}
            >
              Torna alle ricette
            </button>

            <section className="rounded-[32px] p-7 sm:p-10 space-y-6" style={glassStyle}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B84227]">
                  {activeRecipe.category} • {activeRecipe.date}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFavorite(activeRecipe.id)}
                    className="p-2 rounded-full"
                    style={{ border: `1px solid ${theme.border}` }}
                    title="Preferiti"
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={favorites.includes(activeRecipe.id) ? '#B84227' : 'none'}
                      color={favorites.includes(activeRecipe.id) ? '#B84227' : theme.ink}
                    />
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-full"
                    style={{ border: `1px solid ${theme.border}` }}
                    title="Stampa"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCookMode(v => !v)}
                    className="px-4 py-2 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: theme.accent, color: '#FFFFFF' }}
                  >
                    {cookMode ? 'Esci da Modalità Cucina' : 'Modalità Cucina'}
                  </button>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                {activeRecipe.title}
              </h1>
              <p className="text-base leading-relaxed" style={{ color: theme.muted }}>
                {activeRecipe.excerpt}
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-2 tabular-nums">
                <div className="rounded-2xl p-4" style={{ backgroundColor: theme.accentSoft }}>
                  <div className="text-xs" style={{ color: theme.muted }}>Tempo totale</div>
                  <div className="text-lg font-semibold">{activeRecipe.prepTime + activeRecipe.cookTime} min</div>
                </div>
                <div className="rounded-2xl p-4" style={{ backgroundColor: theme.accentSoft }}>
                  <div className="text-xs" style={{ color: theme.muted }}>Difficoltà</div>
                  <div className="text-lg font-semibold">{activeRecipe.difficulty}</div>
                </div>
                <div className="rounded-2xl p-4 flex items-center justify-between" style={{ backgroundColor: theme.accentSoft }}>
                  <div>
                    <div className="text-xs" style={{ color: theme.muted }}>Porzioni</div>
                    <div className="text-lg font-semibold">{servings}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setServings(s => Math.max(1, s - 1))} className="p-1.5 rounded-full bg-white/70 text-[#1D1D1F]"><Minus className="w-3.5 h-3.5" /></button>
                    <button onClick={() => setServings(s => s + 1)} className="p-1.5 rounded-full bg-white/70 text-[#1D1D1F]"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>

              {!cookMode && (
                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Ingredienti</h2>
                    <button
                      onClick={() => addIngredientsToCart(activeRecipe)}
                      className="text-xs font-semibold px-3.5 py-1.5 rounded-full"
                      style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                    >
                      + Aggiungi alla Spesa
                    </button>
                  </div>
                  <ul className="space-y-2">
                    {activeRecipe.ingredients.map(ing => {
                      const scaled = Math.round((ing.qty * (servings / activeRecipe.servings)) * 10) / 10;
                      const done = !!checkedIngs[ing.item];
                      return (
                        <li
                          key={ing.item}
                          onClick={() => setCheckedIngs(p => ({ ...p, [ing.item]: !done }))}
                          className="flex items-center justify-between p-3 rounded-2xl cursor-pointer tabular-nums"
                          style={{ border: `1px solid ${theme.border}`, opacity: done ? 0.55 : 1 }}
                        >
                          <span className="inline-flex items-center gap-2.5 text-sm">
                            <span
                              className="w-5 h-5 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: done ? theme.accent : 'transparent',
                                border: `1px solid ${done ? theme.accent : theme.border}`,
                                color: '#FFFFFF',
                              }}
                            >
                              {done && <Check className="w-3 h-3" />}
                            </span>
                            <span className={done ? 'line-through' : ''}>{ing.item}</span>
                          </span>
                          <span className="text-sm font-medium">{scaled} {ing.unit}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="space-y-4 pt-4">
                <h2 className="text-xl font-semibold">Procedimento</h2>
                <div className="space-y-3">
                  {activeRecipe.steps.map((st, idx) => {
                    const done = !!checkedSteps[idx];
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl p-5 space-y-2"
                        style={{ border: `1px solid ${theme.border}`, opacity: done ? 0.6 : 1 }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <button
                            onClick={() => setCheckedSteps(p => ({ ...p, [idx]: !done }))}
                            className="inline-flex items-center gap-2.5 text-left font-semibold text-sm sm:text-base"
                          >
                            <span
                              className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0"
                              style={{
                                backgroundColor: done ? theme.accent : theme.accentSoft,
                                color: done ? '#FFFFFF' : theme.accent,
                              }}
                            >
                              {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                            </span>
                            {st.title}
                          </button>
                          <button
                            onClick={() => setActiveTimer({ label: st.title, remaining: st.timerSec, running: true })}
                            className="text-xs font-medium px-3 py-1 rounded-full inline-flex items-center gap-1 tabular-nums"
                            style={{ backgroundColor: theme.accentSoft, color: theme.accent }}
                          >
                            <Play className="w-3 h-3" /> {formatTimer(st.timerSec)}
                          </button>
                        </div>
                        <p className="text-sm leading-relaxed pl-8" style={{ color: theme.muted }}>{st.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {activeRecipe.tip && (
                <div className="rounded-2xl p-5 text-sm" style={{ backgroundColor: theme.accentSoft }}>
                  <span className="font-semibold">Il consiglio del Prof: </span>
                  {activeRecipe.tip}
                </div>
              )}
            </section>
          </div>
        )}

        {/* 3. COSA CUCINO OGGI? (SVUOTAFRIGO + CHAT LOCALE) */}
        {page === 'assistant' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <section className="rounded-[32px] p-7 sm:p-8 space-y-5" style={glassStyle}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B84227]">Svuotafrigo</p>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Cosa hai in casa?</h1>
              </div>
              <input
                type="text"
                placeholder="Es. zucchine, vongole, gamberi, riso..."
                value={fridgeInput}
                onChange={e => setFridgeInput(e.target.value)}
                className="w-full h-12 px-5 rounded-full text-sm bg-transparent focus:outline-none"
                style={{ border: `1px solid ${theme.border}` }}
              />
              <div className="space-y-3">
                {fridgeMatches.length === 0 ? (
                  <p className="text-sm" style={{ color: theme.muted }}>
                    Inserisci almeno un ingrediente per trovare le ricette compatibili nell’archivio.
                  </p>
                ) : (
                  fridgeMatches.map(({ recipe, score }) => (
                    <button
                      key={recipe.id}
                      onClick={() => openRecipe(recipe)}
                      className="w-full text-left p-4 rounded-2xl flex items-center justify-between gap-3"
                      style={{ border: `1px solid ${theme.border}` }}
                    >
                      <div>
                        <div className="font-semibold text-sm">{recipe.title}</div>
                        <div className="text-xs" style={{ color: theme.muted }}>{score} ingredienti compatibili</div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-[32px] p-7 sm:p-8 flex flex-col justify-between gap-4" style={glassStyle}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#B84227]" />
                  <h2 className="text-xl font-semibold">Chiedi al Prof</h2>
                </div>
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {qaHistory.map((m, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-2xl text-sm ${m.role === 'user' ? 'ml-8' : 'mr-8'}`}
                      style={{
                        backgroundColor: m.role === 'user' ? theme.accent : theme.accentSoft,
                        color: m.role === 'user' ? '#FFFFFF' : theme.ink,
                      }}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
              </div>
              <form onSubmit={handleQaSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Chiedi sostituzioni o consigli..."
                  value={qaInput}
                  onChange={e => setQaInput(e.target.value)}
                  className="flex-1 h-11 px-4 rounded-full text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}` }}
                />
                <button
                  type="submit"
                  className="px-4 h-11 rounded-full text-white"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </section>
          </div>
        )}

        {/* 4. LISTA DELLA SPESA */}
        {page === 'cart' && (
          <section className="max-w-3xl mx-auto rounded-[32px] p-7 sm:p-10 space-y-6" style={glassStyle}>
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-semibold tracking-tight">Lista della spesa</h1>
              {cart.length > 0 && (
                <button onClick={() => setCart([])} className="text-xs font-medium underline" style={{ color: theme.muted }}>
                  Svuota
                </button>
              )}
            </div>
            {cart.length === 0 ? (
              <p className="text-sm" style={{ color: theme.muted }}>
                La lista è vuota. Apri una ricetta e clicca “+ Aggiungi alla Spesa”.
              </p>
            ) : (
              <ul className="space-y-2">
                {cart.map(item => (
                  <li
                    key={item.id}
                    onClick={() => setCart(prev => prev.map(x => (x.id === item.id ? { ...x, done: !x.done } : x)))}
                    className="flex items-center justify-between p-3.5 rounded-2xl cursor-pointer text-sm"
                    style={{ border: `1px solid ${theme.border}`, opacity: item.done ? 0.5 : 1 }}
                  >
                    <span className={item.done ? 'line-through' : ''}>{item.label}</span>
                    {item.done && <Check className="w-4 h-4 text-[#B84227]" />}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* 5. NON SOLO RICETTE: INFORMATICA & DIDATTICA */}
        {page === 'didattica' && (
          <div className="space-y-8">
            <section className="rounded-[32px] p-8 sm:p-12 space-y-3" style={glassStyle}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#24508A]">
                Informatica & Didattica
              </p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Morsi di informatica, perché l’appetito vien programmando
              </h1>
              <p className="text-base max-w-2xl leading-relaxed" style={{ color: theme.muted }}>
                Materiale prodotto durante gli anni di insegnamento, appunti di teoria e videotutorial per studenti e docenti.
              </p>
            </section>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DIDATTICA_ITEMS.map(item => (
                <article key={item.id} className="rounded-3xl p-6 space-y-2.5" style={glassStyle}>
                  <span className="text-xs font-semibold text-[#24508A]">{item.type}</span>
                  <h2 className="text-lg font-semibold leading-snug">{item.title}</h2>
                  <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 pb-28 pt-6">
        <div className="rounded-3xl p-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm" style={glassStyle}>
          <div className="space-y-3">
            <div className="font-semibold text-base">Un Prof ai Fornelli</div>
            <p className="text-xs leading-relaxed" style={{ color: theme.muted }}>
              Cucino per passione, lavoro per piacere.
            </p>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map(s => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="p-2 rounded-full"
                    style={{ border: `1px solid ${theme.border}` }}
                    title={s.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider">Categorie</div>
            <ul className="space-y-1 text-xs tabular-nums" style={{ color: theme.muted }}>
              {BLOG_CATEGORIES.map(c => (
                <li key={c.name} className="flex justify-between">
                  <button
                    onClick={() => {
                      if (c.target === 'recipes') setSelectedCategory(c.filter);
                      navigateTo(c.target);
                    }}
                    className="hover:underline"
                  >
                    {c.name}
                  </button>
                  <span>({c.count})</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider">Archivio</div>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs" style={{ color: theme.muted }}>
              {ARCHIVE_MONTHS.map(m => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider">Pagine</div>
            <ul className="space-y-1.5 text-xs" style={{ color: theme.muted }}>
              <li><button onClick={() => navigateTo('portal')} className="hover:underline">Bivio (Eventi, News & Chi Sono)</button></li>
              <li><button onClick={() => navigateTo('recipes')} className="hover:underline">Le ricette del prof</button></li>
              <li><button onClick={() => navigateTo('assistant')} className="hover:underline">Cosa cucino oggi?</button></li>
              <li><button onClick={() => navigateTo('didattica')} className="hover:underline">Informatica & Didattica</button></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* TIMER ATTIVO FLOTTANTE */}
      {activeTimer && (
        <div
          className="fixed bottom-20 right-5 z-50 rounded-full px-4 py-2.5 flex items-center gap-3 shadow-lg text-sm tabular-nums"
          style={glassStyle}
        >
          <span className="font-semibold">{formatTimer(activeTimer.remaining)}</span>
          <button onClick={() => setActiveTimer(t => ({ ...t, running: !t.running }))}>
            {activeTimer.running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button onClick={() => setActiveTimer(null)}>
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* TASKBAR DINAMICA IN BASSO (NASCOSTA SUL BIVIO) */}
      {!isPortalMode && activeDockItems.length > 0 && (
        <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
          <div
            className="pointer-events-auto rounded-full px-2.5 py-2 flex items-center gap-1.5 shadow-lg"
            style={glassStyle}
          >
            {activeDockItems.map(item => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
                  style={{
                    backgroundColor: active ? theme.accent : 'transparent',
                    color: active ? '#FFFFFF' : theme.ink,
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODALE AREA PERSONALE (DEMO) */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl p-7 space-y-5 shadow-2xl" style={glassStyle}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Area Personale (Demo)</h3>
              <button onClick={() => setShowUserModal(false)}><X className="w-5 h-5" /></button>
            </div>
            {user ? (
              <div className="space-y-4">
                <p className="text-sm">Ciao <strong>{user.email}</strong>. Hai <strong>{favorites.length}</strong> ricette nei preferiti.</p>
                <button
                  onClick={() => setUser(null)}
                  className="w-full py-2.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2"
                  style={{ border: `1px solid ${theme.border}` }}
                >
                  <LogOut className="w-4 h-4" /> Esci
                </button>
              </div>
            ) : (
              <form
                onSubmit={e => {
                  e.preventDefault();
                  if (!checkRateLimit('login', 3, 60000)) return;
                  const cleanEmail = sanitizeInput(loginEmail, 120).trim();
                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                    setUser({ email: cleanEmail });
                    setLoginEmail('');
                  }
                }}
                className="space-y-3"
              >
                <p className="text-xs" style={{ color: theme.muted }}>
                  Prototipo dimostrativo locale non collegato all’autenticazione WordPress.
                </p>
                <input
                  type="email"
                  required
                  placeholder="La tua email"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-full text-sm bg-transparent focus:outline-none"
                  style={{ border: `1px solid ${theme.border}` }}
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full text-sm font-medium"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  Accedi
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;