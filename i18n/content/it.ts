import type { SiteContent } from './types'

export default {
  tour: {
    title: "Crea app con agenti IA.",
    sub: "In modalità Auto, RigOne sceglie un agente e un modello per ogni passaggio.",
    product: "Prodotto",
    teams: "Team",
    price: "Prezzi",
    download: "Scarica RigOne",
    how: "Come funziona RigOne?",
    example: "Esempio",
    autoTitle: "Un compito, più agenti",
    autoBody: "Auto prepara il piano e divide il lavoro. Vedi chi segue ciascuna fase e quali sono già concluse.",
    tryBoard: "Prova la bacheca",
    request: "Aggiungi una bacheca alla lista delle attività.",
    plan: "Analisi della lista",
    build: "Sposta schede",
    check: "Verifica stati",
    done: "Fatto",
    running: "In corso",
    wait: "In attesa",
    teamTitle: "Scegli il team",
    teamBody: "Un agente pianifica, un altro scrive il codice e un terzo lo verifica. Ciascuno può usare strumenti e modelli diversi.",
    meet: "Vedi gli agenti",
    flowTitle: "Salva il flusso di lavoro",
    flowBody: "Collega i passaggi nell’editor. Dopo la correzione, i test e la revisione possono partire in parallelo.",
    replay: "Vedi la correzione",
    bug: "Riproduci errore",
    fix: "Correggi codice",
    tests: "Test",
    review: "Revisione",
    limits: "Limiti",
    limitTitle: "Hai raggiunto il limite?",
    limitBody: "Imposta i modelli di riserva. RigOne seleziona automaticamente il primo modello disponibile nella lista che usa un’altra app.",
    switchModel: "Mostra il cambio",
    reset: "Al rinnovo del limite",
    ready: "Disponibile",
    active: "In uso",
    out: "Limite raggiunto",
    primary: "principale",
    backup: "riserva",
    boardTitle: "Come Auto crea una bacheca",
    list: "Lista",
    board: "Bacheca",
    todo: "Da fare",
    search: "Ricerca",
    mobile: "Vista mobile",
    login: "Accesso",
    theme: "Tema scuro",
    menu: "Menu",
    move: "Sposta in",
    role1: "Trova dove viene salvato lo stato delle attività.",
    role2: "Crea la bacheca e salva ogni spostamento.",
    role3: "Controlla se lo spostamento di una scheda aggiorna anche la lista.",
    step1: "Orion trova uno stato per ogni attività. Gli stati diventano colonne.",
    step2: "Mika crea la bacheca. Trascina una scheda o selezionala per cambiarne lo stato.",
    step3: "Iris controlla che lo stato coincida nelle due viste. Confrontalo con la lista.",
    works: "Dopo aver ricaricato la pagina, la scheda torna nella colonna precedente. Guarda come il team risolve il problema.",
    free: "RigOne è gratuito anche per uso commerciale. I fornitori dei modelli applicano separatamente le tariffe del tuo piano.",
    q1: "Posso iniziare con un agente?",
    a1: "Sì. Apri la cartella del progetto, scegli un agente e descrivi il compito.",
    q2: "Quando usare un flusso di lavoro?",
    a2: "Auto pianifica un nuovo compito. Salva un flusso se ripeti gli stessi passaggi.",
    q3: "Se nessun modello di riserva è disponibile?",
    a3: "Il lavoro può fermarsi. Puoi creare una lista per l’app o per ogni agente.",
    cta: "Cosa vuoi creare?",
    back: "Indietro",
    next: "Avanti",
  },
  meta: {
    home: {
      title: "RigOne — Crea app con agenti IA.",
      description: "In modalità Auto, RigOne sceglie un agente e un modello per ogni passaggio. Un compito, più agenti",
    },
    features: {
      title: 'Funzionalità di RigOne: Auto, flussi, revisione, organizzazioni e Chrome',
      description: 'Obiettivi Auto che RigOne verifica da solo, flussi visivi, revisione come in un IDE, organizzazioni con bacheche condivise, agenti nelle tue schede di Chrome, trigger da Linear e Discord e uno store di plugin firmati.',
      breadcrumb: 'Funzioni',
    },
    docs: {
      title: 'Documentazione di RigOne: installazione, tutorial e ogni schermata',
      description: 'Installa RigOne e segui un breve tutorial: crea un agente, componi un flusso, eseguilo e affida un obiettivo ad Auto. Poi Score, bacheche, progetti di team e costi.',
      breadcrumb: 'Documentazione',
    },
    compare: {
      title: 'RigOne a confronto con OpenBot, Orca, Paseo, Superset e altri',
      description: 'RigOne a confronto con OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, l’app ChatGPT e Cursor Cloud Agents: che cosa fa e quando è meglio un altro strumento.',
      breadcrumb: 'Confronto',
    },
    plugins: {
      title: 'Plugin di RigOne: valutazioni in Lab e attivatori da Discord',
      description: 'Parti di RigOne che attivi o disattivi: Lab confronta versioni degli agenti sui tuoi casi e il plugin firmato Discord avvia un flusso quando qualcuno menziona il tuo bot.',
      breadcrumb: 'Plugin',
    },
    changelog: {
      title: 'Novità di RigOne: note di rilascio e checksum',
      description: 'Ogni versione di RigOne: che cosa è cambiato, che cosa fare quando aggiorni e il checksum della build firmata e notarizzata.',
      breadcrumb: 'Novità delle versioni',
    },
    download: {
      title: 'Scarica RigOne per macOS: build firmata e SHA-256',
      description: 'Scarica l’app RigOne firmata e notarizzata per Mac con Apple Silicon, controlla il suo SHA-256 e installala. Gratis, anche per lavoro.',
      breadcrumb: 'Scarica',
    },
    ogImageAlt: 'RigOne — Il centro di controllo per agenti di programmazione. Falli lavorare in squadra, rivedi ogni riga.',
  },
  common: {
    skipToContent: 'Vai al contenuto',
    homeAria: 'Home di RigOne',
    primaryNav: 'Menu principale',
    footerNav: 'Piè di pagina',
    language: 'Lingua',
    englishOnly: 'Questa pagina è scritta in inglese.',
    enlarge: 'Apri a grandezza piena',
    actualSize: 'Dimensioni reali',
    fitToScreen: 'Adatta alla finestra',
  },
  nav: {
    features: 'Funzioni',
    docs: 'Documentazione',
    compare: 'Confronto',
    plugins: 'Plugin',
    faq: 'FAQ',
    changelog: 'Versioni',
    github: 'GitHub',
    issues: 'Segnala un problema',
    download: 'Scarica',
  },
  pricing: {
    title: 'Prezzi',
    metaTitle: 'Prezzi RigOne per team e server gestiti',
    lead: 'Inizia gratis sul tuo Mac. Aggiungi posti alla tua organizzazione o scegli un server separato gestito da MonoOne.',
    period: 'Periodo di fatturazione',
    month: 'Mensile',
    year: 'Annuale',
    net: 'Prezzi in EUR, IVA esclusa.',
    teamTitle: 'Piani per organizzazioni',
    teamBody: 'Scegli quante persone possono unirsi.',
    serverTitle: 'Server gestiti',
    serverBody: 'Una macchina dedicata alla tua organizzazione, con fatturazione separata da Team.',
    freeLimit: 'Fino a {seats} persone nella tua organizzazione.',
    teamLimit: 'Scegli fino a {seats} posti a pagamento.',
    specs: '{cpu} vCPU, {ram} GiB di RAM, {disk} GiB di disco',
    perSeatMonth: 'per posto / mese',
    perServerMonth: 'per server / mese',
    annualSeat: '{total} per posto, con fatturazione annuale',
    annualServer: '{total} per server, con fatturazione annuale',
    openApp: 'Apri in RigOne',
    download: 'Scarica RigOne',
    handoff: 'Chi gestisce l’organizzazione come titolare verifica la disponibilità e il totale in RigOne prima di pagare con Stripe. Ti serve l’app per Mac?',
    compare: 'Confronta i piani',
    plan: 'Piano',
    members: 'Membri',
    machine: 'Dove lavorano gli agenti',
    separatePlan: 'Dipende dal piano dell’organizzazione',
    upTo: 'Fino a {seats}',
    ownMachine: 'Il tuo computer',
    costsTitle: 'Chi sostiene i costi',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Server Start',
      server_business: 'Server Business',
      server_pro: 'Server Pro',
    },
    costs: [
      { title: 'Tu paghi per i modelli di IA', body: 'Usa Claude Code, Codex, Gemini, Antigravity, OpenCode o motori tramite ACP. Collega un abbonamento o una chiave API in base al fornitore. I modelli locali di Ollama o LM Studio funzionano con i motori compatibili. Il fornitore addebita gli eventuali costi dell’IA al tuo account.' },
      { title: 'MonoOne copre il costo della macchina', body: 'Il prezzo del server copre una macchina dedicata. MonoOne paga l’infrastruttura. Per i lavori senza supervisione consigliamo una chiave API, se il fornitore la supporta.' },
    ],
    faqTitle: 'Domande frequenti',
    faq: [
      { question: 'Serve Team per scegliere un server?', answer: 'Puoi scegliere un server con Free o Team. Team aggiunge posti, mentre il server ha un abbonamento separato.' },
      { question: 'Come viene calcolata l’IVA?', answer: 'I prezzi indicati non includono l’IVA. Stripe calcola l’imposta in base ai dati di fatturazione e verifica le partite IVA dell’UE tramite VIES. Il totale è visibile prima del pagamento.' },
      { question: 'Dove trovo le fatture?', answer: 'Il titolare dell’organizzazione può consultare e scaricare i PDF delle fatture dal portale di fatturazione Stripe in RigOne.' },
      { question: 'Come annullo l’abbonamento?', answer: 'Annulla in RigOne prima del rinnovo. Mantieni l’accesso fino alla fine del periodo pagato. Puoi annullare Team e il server separatamente.' },
    ],
  },
  theme: {
    label: 'Tema',
    light: 'Chiaro',
    dark: 'Scuro',
    system: 'Sistema',
  },
  home: {
    titleStrong: 'Affida un’attività a un team di agenti di codice.',
    titleSoft: 'RigOne esegue i test. Tu leggi ogni riga modificata.',
    sub: 'Un’app gratuita per Mac per Claude Code, Codex, OpenCode, Gemini CLI e Antigravity CLI che usa il tuo piano presso ciascun fornitore.',
    download: 'Scarica per macOS',
    version: 'Versione {version}',
    facts: 'Gratis · macOS 13 o successivo · Apple Silicon · firmata e notarizzata',
    docs: 'Leggi la documentazione',
    steps: {
      title: 'Un’attività, dall’inizio alla fine',
      lead: 'Nel progetto dimostrativo client-website, la stessa email può registrarsi due volte. Quattro schermate reali e una registrazione dell’app seguono la correzione. Scegli una schermata per aprirla a grandezza intera.',
      label: 'I passi di un’attività',
      items: {
        goal: {
          title: 'Avvia l’attività con un workflow',
          body: 'RigOne sceglie un workflow salvato per l’attività, e puoi cambiarlo prima di premere Run workflow.',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: 'Vedi ogni passo su una tela',
          body: 'Una freccia significa «viene dopo»: dopo Fix, i test e un secondo parere di Codex girano insieme. Seleziona un passo per cambiare ciò che fa.',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne esegue i test, tu rispondi',
          body: 'RigOne esegue npm test da solo, e una domanda ti aspetta mentre il lavoro che non dipende dalla risposta va avanti.',
          where: 'Plan · Checks',
        },
        review: {
          title: 'Leggi ogni riga modificata',
          body: 'Il passo mostra quanto è costato. Commenta qualsiasi riga e invia i tuoi commenti all’agente.',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: 'Unisci il risultato quando vuoi',
          body: 'Tutto ciò che gli agenti hanno cambiato aspetta su un branch a parte. Niente arriva in main finché non lo unisci.',
          where: 'Project branches',
        },
      },
      video: {
        alt: 'Registrazione: sulla tela di Ship a feature viene selezionato il passo Fix, alla sua istruzione si aggiunge «Add a test that fails before the fix.» e la scheda sulla tela mostra la nuova istruzione.',
        play: 'Riproduci la registrazione',
        caption: 'Registrazione da RigOne {version}, senza audio',
      },
    },
    planned: {
      label: 'Pianificato',
      title: 'Pianificato, non presente nella versione {version}',
      lead: 'Ci stiamo lavorando. Niente di questo è nell’app che puoi scaricare oggi.',
      items: [
        { title: 'Computer', body: 'Invia un’attività a un altro Mac della tua organizzazione e continua a lavorare sul tuo. I modelli li paga il proprietario di quel Mac.' },
        { title: 'Un server per il tuo team', body: 'RigOne senza finestra su un server: il tuo o uno che MonoOne gestisce per te.' },
        { title: 'Piani a pagamento per i team', body: 'Piani per team e server. L’app resta gratuita, anche per lavoro.' },
      ],
    },
    install: {
      title: 'Installala e verifica il file',
      lead: 'Serve un Mac con Apple Silicon e macOS 13 o successivo, e almeno un’app di agente installata e con accesso eseguito.',
      steps: [
        'Apri il DMG e trascina RigOne in Applicazioni.',
        'Nel Terminale esegui shasum -a 256 sul file e confronta il risultato con lo SHA-256 in questa pagina.',
        'Apri RigOne. Settings → Health check mostra quali app di agenti sono pronte.',
      ],
      file: 'File',
      checksum: 'SHA-256',
      copy: 'Copia checksum',
      copied: 'Copiato',
      copyFailed: 'Copia non riuscita. Seleziona il checksum e copialo a mano.',
      changelog: 'Note di rilascio',
      features: 'Vedi tutte le funzioni',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: 'Esegui un flusso, o parlane prima',
        body: 'Quello che ha detto ogni agente, in ordine, accanto al piano con la domanda che ha fermato l’esecuzione. Scegli quanti agenti possono lavorare insieme, poi premi Run workflow.',
        alt: 'La schermata Tasks mentre gira Ship a feature: quello che ha detto ogni agente nel flusso, tre passi finiti nel piano a destra e Second opinion che chiede se rilasciare subito la correzione o prima fare pulizia.',
      },
      review: {
        tab: 'Review',
        title: 'Un passo da rivedere come una pull request',
        body: 'Ogni file e riga cambiati dal passo. Clicca una riga per commentarla; i commenti arrivano all’agente in un unico messaggio che nomina ogni file e riga.',
        alt: 'Il passo Fix di Ship a feature: le righe cambiate di validate.ts e del suo test, un commento alla riga 15 che chiede di togliere gli spazi a larghezza zero, e Send comments to the agent.',
      },
      'review-tools': {
        tab: 'Preview',
        title: 'Anteprima, versioni e funzioni toccate',
        body: 'Avvia l’app dalla cartella del passo e apri l’anteprima, torna a una versione precedente dei suoi file e vedi dove è usata ogni funzione cambiata.',
        alt: 'Il passo Fix: due funzioni cambiate usate in due punti ciascuna, l’app che gira dal passo su un indirizzo locale con Open preview, e tre versioni salvate dei file.',
      },
      projects: {
        tab: 'Projects',
        title: 'Due progetti affiancati',
        body: 'I progetti si aprono come schede; affiancane fino a tre. Qui un’esecuzione aspetta una risposta in un progetto mentre in un altro si scrive un obiettivo Auto.',
        alt: 'Due progetti affiancati: client-website, dove Ship a feature aspetta una risposta da Second opinion, e docs-site, con una nuova attività Auto in scrittura.',
      },
      'agent-detail': {
        tab: 'Agents',
        title: 'Tutto il ruolo in una schermata',
        body: 'Le sue istruzioni, l’app dell’agente — Claude Code, Codex, OpenCode o Gemini CLI — con modello e impegno, se può cambiare file o andare sul web, e quando si arrende.',
        alt: 'L’agente Builder aperto in sola lettura: istruzioni, Claude Code con modello e impegno, cosa può modificare e raggiungere, skill e connessioni, con Share, Evaluate, Duplicate, Delete ed Edit.',
      },
      canvas: {
        tab: 'Canvas',
        title: 'Un flusso che vedi',
        body: 'Passi su una tela, uniti da frecce che significano «viene eseguito dopo». Dopo Fix, i test e un secondo parere dell’altro fornitore girano insieme.',
        alt: 'La tela di Ship a feature: Reproduce, poi Fix, poi Tests pass e Second opinion affiancati.',
      },
      project: {
        tab: 'Overview',
        title: 'Tutto il progetto in una pagina',
        body: 'Prima un riepilogo — i numeri e ciò che richiede la tua attenzione — poi una scheda ciascuno per Score, Repository, Agents, Workflows, Playbook e Automation.',
        alt: 'Overview di client-website nella scheda Summary: Score 78, quattro agenti, tre workflow, nove elementi nel Playbook, nessuna modifica e due trigger, e due nuove lezioni in Needs your attention.',
      },
      knowledge: {
        tab: 'Playbook',
        title: 'Quello che sanno i tuoi agenti, approvato da te',
        body: 'Le note suggerite da un agente aspettano in Playbook il tuo Keep o Discard. Quelle approvate entrano in ogni prompt; le abilità si usano quando servono.',
        alt: 'La schermata Playbook: Health in buono stato, una scheda per ogni tipo di conoscenza e due note suggerite in attesa di Keep o Discard.',
      },
      settings: {
        tab: 'Settings',
        title: 'Impostazioni in una finestra tutta loro',
        body: 'Categorie per il lavoro, i progetti, gli agenti, l’account e l’app, con un Health check che dice che cosa funziona e una pagina Storage che divide lo spazio usato da RigOne e lo libera in un solo posto. Scegli chiaro, scuro o come macOS, quanto si vede la scrivania attraverso la finestra e un colore d’accento.',
        alt: 'Settings → Appearance: la lingua dell’app, System, Light o Dark, la trasparenza della finestra, i colori d’accento e la vista della conversazione.',
      },
      'run-panel': {
        tab: 'Auto',
        title: 'Un obiettivo diviso in parti che puoi seguire',
        body: 'Il Lead chiede solo ciò che serve; Agents & work mostra ogni parte dell’obiettivo in Needs attention, In progress, Up next e Finished, con cosa fa ora e quanto manca.',
        alt: 'Un obiettivo Auto, Export invoices as CSV: il Lead chiede quale formato di data usare nel CSV, e a destra Agents & work con cinque parti, una in corso aperta sul suo ambito e Open workflow.',
      },
      'boards': {
        tab: 'Boards',
        title: 'Pianifica il lavoro, poi affidalo agli agenti',
        body: 'Epic, funzionalità, user story, attività e bug su una board condivisa dal team. Ogni scheda mostra quanto è costato il suo lavoro, e una funzionalità somma tutto ciò che contiene.',
        alt: 'Una board di sprint, Product roadmap: lo Sprint 12 con date, giorni rimasti e avanzamento, e colonne di epic, funzionalità, storie, attività e bug, ogni scheda con il tipo, l’ID e quanto è costata.',
      },
      score: {
        tab: 'Score',
        title: 'Quanto facilmente gli agenti si orientano',
        body: 'Un agente legge il progetto e gli dà un voto su 100 in base ai criteri che contano qui, partendo dal più debole. Ognuno ha delle raccomandazioni e un pulsante che avvia un’attività per sistemarlo.',
        alt: 'La scheda Score di Overview: 78 su 100, Agents find their way, with a few rough spots, e sei criteri con il più debole, Fast test feedback, aperto sul suo rilievo e due raccomandazioni.',
      },
      'analytics': {
        tab: 'Analytics',
        title: 'Guarda dove vanno soldi e token',
        body: 'Spesa, token, attività e tempo degli agenti su 7, 30 o 90 giorni, giorno per giorno, e divisi per app, modello, impegno, persona e progetto, con le attività più costose in cima.',
        alt: 'La schermata Analytics su 30 giorni: Spent, Tokens, Tasks e Agent time, spesa al giorno, uso per app, modello, impegno, persona e progetto, e attività per spesa.',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'Una issue di Linear avvia un’esecuzione',
        body: 'Scegli il workflow, lo spazio di lavoro e ogni quanto controllare. Una issue avvia un’esecuzione, anche dopo un riavvio.',
        alt: 'Triggers › Edit Linear trigger: il connettore Linear, la variabile d’ambiente con Test connection, una issue assegnata a te, lo spazio di lavoro, Check every e il workflow.',
      },
      'lab': {
        tab: 'Lab',
        title: 'Misura una modifica sui tuoi casi',
        body: 'Esegui gli stessi casi in colonne che differiscono per una cosa, come il modello, e guarda cosa è passato.',
        alt: 'Il set del Lab Scout on sign-up bugs: casi in due colonne, Scout today e Scout with Opus, con i segni passed e did not pass, e What did not pass con Propose a fix.',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: 'Il tuo Mac, dal telefono',
        body: 'Abbina un telefono o un tablet con un codice, scegli View and control o View only e quali progetti può raggiungere.',
        alt: 'Settings → Remote access: Allow remote access attivo e connesso, un telefono abbinato con View and control e Revoke, Add a phone or tablet e i progetti disponibili da remoto.',
      },
      'tutorial-ready': {
        tab: 'Avvio',
        title: 'Un workflow pronto da avviare',
        body: 'RigOne sceglie un workflow salvato per l’attività; il piano mostra ogni passo e il passo dopo cui parte.',
        alt: 'Ship a feature pronto da avviare in client-website: la nota che RigOne ha scelto questo workflow, il piano con quattro passi in attesa, ognuno con il passo dopo cui parte, e Run workflow con Agents 3.',
      },
      'task-spend': {
        tab: 'Spesa',
        title: 'Quanto è costata un’attività',
        body: 'Spent on this task conta ogni turno degli agenti dell’attività, compresi i workflow che ha avviato.',
        alt: 'Ship a feature in corso, con Spent on this task aperto sopra il flusso: 0,6000 $ da due turni di agenti, 231k token, 82% dalla cache e 4 minuti di tempo degli agenti.',
      },
      'github-panel': {
        tab: 'Branch',
        title: 'Dove aspetta il risultato',
        body: 'Project branches mostra main e i branch su cui le tue esecuzioni hanno lasciato le modifiche.',
        alt: 'La finestra di client-website con Project branches aperto in fondo al pannello laterale: main e rig-one/ship-a-feature/fix, il branch del passo Fix di Ship a feature, nella copia fix-4c1e.',
      },
    },
  },
  honest: {
    title: 'I guasti sono guasti del prodotto, non rumore del terminale',
    lead: 'Quello che RigOne si rifiuta di fare in silenzio.',
    items: {
      scopes: { title: 'Due passi che hanno cambiato un file in modo diverso', body: 'fermano il passo successivo, e si conservano entrambe le copie.' },
      cancel: { title: 'L’annullamento', body: 'termina l’intero gruppo di processi e poi verifica che sia morto.' },
      timeouts: { title: 'I timeout', body: 'passano dallo stesso arresto supervisionato dell’annullamento.' },
      secrets: { title: 'Prompt e segreti', body: 'passano da stdin, mai dagli argomenti della riga di comando.' },
      env: { title: 'Gli ambienti dei processi figli', body: 'vengono ricostruiti da un elenco esplicito di consentiti, a meno che YOLO mode dia agli agenti pieno accesso.' },
      unknown: { title: 'Gli eventi sconosciuti del fornitore', body: 'vengono registrati e ignorati invece di far fallire l’esecuzione.' },
      green: { title: 'Un codice di uscita verde', body: 'senza prova che i test siano stati eseguiti non vale come controllo verde.' },
      files: { title: 'I file sono la fonte di verità;', body: 'l’indice SQLite si può eliminare e ricostruire.' },
    },
  },
  features: {
    title: 'Un IDE per agenti di codice, in una sola finestra',
    lead: 'RigOne costruisce, esegue, rivede e registra il lavoro degli agenti di codice. Ecco che cosa fa oggi ogni parte.',
    groupsLabel: 'Gruppi di funzionalità',
    groups: {
      auto: {
        title: 'Auto',
        lead: 'Dai al Lead un obiettivo in una frase. È RigOne a decidere quando il lavoro è verificato.',
        planned: [],
      },
      workflows: {
        title: 'Flussi ed esecuzioni',
        lead: 'Definisci i passi una volta, rieseguili e leggi ogni esecuzione.',
        planned: [],
      },
      review: {
        title: 'Revisione e risultato',
        lead: 'Leggi cosa è cambiato prima che qualcosa arrivi nel tuo branch.',
        planned: [],
      },
      project: {
        title: 'Il tuo progetto',
        lead: 'Agenti, conoscenze, test sul tuo codice e quanto è costato tutto, tenuti insieme al progetto.',
        planned: [],
      },
      organization: {
        title: 'Organizzazione',
        lead: 'Condividi un progetto, le sue bacheche e la sua configurazione con le persone con cui lavori.',
        planned: [
          { title: 'Computer', body: 'Invia un’attività a un altro Mac della tua organizzazione e continua a lavorare sul tuo. I modelli li paga il proprietario di quel Mac.' },
          { title: 'Un server per il tuo team', body: 'RigOne senza finestra su un server: il tuo o uno che MonoOne gestisce per te.' },
          { title: 'Piani a pagamento per i team', body: 'Piani per team e server. L’app resta gratuita, anche per lavoro.' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: 'Lascia lavorare gli agenti nelle schede del browser che scegli.',
        planned: [
          { title: 'Chat nel pannello di Chrome', body: 'Parla con i tuoi agenti dal pannello di RigOne in Chrome, con la scheda aperta come contesto.' },
        ],
      },
      channels: {
        title: 'Canali e telefono',
        lead: 'Avvia il lavoro da Linear o Discord e seguilo dal telefono.',
        planned: [
          { title: 'Altri canali di messaggistica', body: 'Email, Slack, Telegram e WhatsApp come luoghi dove il lavoro inizia e le risposte tornano, come oggi con Discord.' },
        ],
      },
      plugins: {
        title: 'Plugin',
        lead: 'Installa solo le parti che usi.',
        planned: [
          { title: 'Plugin di altri editori', body: 'Plugin di editori verificati accanto a quelli di MonoOne, e modelli di agenti, team, skill e flussi.' },
        ],
      },
    },
    items: {
      canvas: {
        title: 'Flussi visivi',
        body: 'Componi un flusso su una tela e salvalo come un grafo da rieseguire. Un passo può essere un agente, un controllo o un checkpoint in cui decidi tu.',
        points: [
          'Una freccia significa «viene eseguito dopo» — l’ordine viene dal grafo',
          'Cicli, percorsi condizionali e ritentativi con un limite',
          'Un passo con più frecce in entrata legge ogni passaggio di consegne che riceve',
          'Esegui più copie di un passo (×3) quando vuoi più di un tentativo',
        ],
      },
      parallel: {
        title: 'Esecuzioni davvero in parallelo',
        body: 'I rami indipendenti si sovrappongono nel tempo invece di fare la coda dietro a un solo esecutore.',
        points: [
          'Scegli quanti agenti possono lavorare insieme',
          'Un avviso facoltativo quando un’esecuzione raggiunge un importo che scegli',
          'Modelli e livelli di impegno vengono verificati con l’app di agente installata prima che parta qualsiasi passo',
          'I limiti del piano di ogni app agente connessa, in fondo al pannello laterale',
        ],
      },
      run: {
        title: 'Un’esecuzione che si legge',
        body: 'Quello che ha detto ogni agente, in ordine, con la domanda che ha fermato l’esecuzione fissata dove risponderai. Il piano accanto indica il passo che ogni scheda aspetta.',
        points: [
          'Domande, comandi avviati, output e spesa restano insieme',
          'Gli esiti dicono che cosa è successo: fatto, fallito, fermato o non eseguito',
          'Un agente principale può parlarne con te — solo /run avvia il lavoro',
          'Il modello e la scelta tra Auto, Plan first o One agent stanno sotto il campo del messaggio',
          'Quanto ha speso finora l’attività, accanto al modello; un clic mostra i token e la divisione per agente',
          'Ogni risposta mostra il modello e l’impegno con cui è stata scritta',
          'Aggiungi file, foto o cartelle con il pulsante più, o trascinali sulla conversazione',
          'Invio accetta sempre il tuo messaggio; mentre il Lead è occupato aspetta, in ordine, finché non viene consegnato',
          'Menziona in un messaggio uno degli agenti salvati del progetto per chiamarlo; lavora con le sue impostazioni',
          'History trova e riapre le conversazioni passate del progetto; una nuova riceve un titolo chiaro dopo la prima risposta',
        ],
      },
      review: {
        title: 'Rivedi un passo come in un IDE',
        body: 'Apri un passo e leggi che cosa ha cambiato come file, blocchi e righe. Un commento su una riga torna all’agente che l’ha scritta, e un passo finito prosegue nella propria cartella.',
        points: [
          'Clicca una riga, scrivi un commento, poi Send comments to the agent',
          'I commenti diventano un unico messaggio che nomina ogni file e riga',
          'Apri un file cambiato alla sua riga nel tuo editor',
          'Passi in conflitto: il risultato indica il passo escluso e i file del conflitto',
          'Quanto è costato il passo, accanto al suo stato',
        ],
      },
      preview: {
        title: 'Prova la modifica prima di prenderla',
        body: 'Avvia l’app dalla cartella del passo e guardala, vedi quali funzioni sono cambiate e dove sono usate, e torna a qualsiasi versione dei file.',
        points: [
          'RigOne avvia il tuo comando con una porta libera in PORT',
          'Open preview in una finestra tutta sua o nel browser',
          'Una versione salvata dopo ogni turno; tornare indietro conserva anche quella attuale',
          'Funzioni e tipi cambiati, ognuno con i punti che lo usano',
        ],
      },
      projects: {
        title: 'Più progetti insieme',
        body: 'Apri ogni progetto come scheda e mostrane fino a tre affiancati, ognuno con le sue attività, esecuzioni e domande. Il lavoro continua in tutti.',
        points: [
          'Una scheda mostra se il suo progetto sta lavorando o aspetta te',
          '⌘⌥\\ apre il progetto successivo accanto a quello in cui sei',
          'Schede e riquadri tornano dopo un riavvio',
          'Trascina una scheda su un’altra per vederle in una scheda divisa; un riquadro colorato distingue i progetti',
          'Finestre delle attività sperimentali: fino a dieci attività da qualsiasi progetto in una schermata, divise, spostate e ridimensionate da tastiera',
        ],
      },
      auto: {
        title: 'Da una frase a un risultato verificato',
        body: 'Dai un obiettivo al Lead. Auto sceglie i ruoli e le skill che servono, costruisce flussi normali per ogni parte e va avanti finché controlli e revisioni non dimostrano il lavoro. È RigOne a decidere se un obiettivo è verificato, non il Lead.',
        points: [
          'Ogni decisione che ti aspetta sta in un solo elenco: Needs you',
          'I profili da Low a Ultra decidono quanto possono essere forti i modelli che Auto dà a ogni tipo di passo',
          'Un solo controllo finale per repository prima della consegna, e un test già superato non viene rieseguito',
          'Quando un’app di agente esaurisce l’uso a metà passo, il passo prosegue in un’altra app che hai permesso, con il lavoro fatto finora',
          'Scrivi “approve everything” e niente in quell’obiettivo aspetta di nuovo la tua approvazione',
          'Pause Auto e Resume; fino a tre obiettivi lavorano insieme in una cartella',
          'YOLO mode dà agli agenti pieno accesso per tutta la conversazione; Settings → Auto imposta il valore predefinito',
          'Gli obiettivi riprendono da soli dopo un riavvio o un aggiornamento; all’uscita RigOne dice quanto lavoro in corso interromperebbe',
        ],
      },
      plans: {
        title: 'Rivedi il piano prima che parta',
        body: 'Prima che Auto parta, un agente può scrivere il piano come pagina interattiva accanto alla conversazione. Seleziona il testo, commenta e rimanda le tue note, poi costruisci il piano concordato in Auto o dividilo in attività.',
        points: [
          'I commenti restano sul testo selezionato, e il loro numero resta allineato',
          'Costruisci il piano in Auto, o trasformalo in attività',
          'Un piano Auto si apre come un solo flusso con un inizio e una fine, ogni parte con il suo colore',
          'Clicca una parte per ingrandire i suoi passi; Show everything torna al piano intero',
        ],
      },
      design: {
        title: 'Rivedi una schermata mentre l’agente la cambia',
        body: 'Quando una parte cambia l’interfaccia, Needs you mostra Design review. Si apre sugli screenshot dell’agente, presi con accesso effettuato e dati realistici. Fissa i commenti, e lo stesso agente li corregge mentre la revisione resta aperta.',
        points: [
          'I progetti con una pagina web possono passare a Live e scegliere un elemento nell’app in esecuzione',
          'I nuovi screenshot sostituiscono i vecchi; prima e dopo restano conservati',
          'La revisione dice che cosa è cambiato e dove guardare nell’app',
          'Approve design chiude quel design; i controlli girano sulla versione approvata',
        ],
      },
      agents: {
        title: 'Agenti riutilizzabili',
        body: 'Definisci un ruolo una volta e riusalo in ogni flusso. L’intero ruolo — le sue istruzioni, il suo modello, il suo accesso ai file — è sullo schermo quando lo apri.',
        points: [
          'Claude Code, Codex, OpenCode o Gemini CLI, con modello, impegno, tempo limite e accesso al web',
          'Accesso ai file da “solo guardare” in su',
          'Server di strumenti (connessioni) e abilità scelti tra quelli del progetto',
          'Scegli quali dei tuoi plugin e server MCP riceve un ruolo: tutti, alcuni o nessuno',
          'Un tuo gateway di modelli, o un modello locale tramite Ollama',
          'Importa una configurazione da un altro progetto senza copiare segreti o cronologia',
        ],
      },
      knowledge: {
        title: 'Conoscenza legata al progetto',
        body: 'Note e abilità stanno su disco insieme al progetto. Una nota suggerita da un agente aspetta in Playbook e arriva in un prompt futuro solo dopo che l’hai approvata.',
        points: [
          'Le note entrano in ogni prompt; le abilità si usano quando servono al lavoro',
          'Skills mostra che cosa .claude/skills e .agents/skills del progetto danno ai suoi agenti',
          'Materials: insiemi con nome di testo, Markdown, immagini e PDF per i passi che ne hanno bisogno',
          'Vedi quali materiali ha usato davvero un’esecuzione',
          'Health dice quanto porta ogni prompt e segnala la conoscenza troppo grande, superata o inutilizzata',
        ],
      },
      checks: {
        title: 'Controlli eseguiti da RigOne stesso',
        body: 'Quando un passo finisce, RigOne esegue i controlli — non chiede all’agente se ha funzionato. Quello che ha detto l’agente, quello che hanno trovato i controlli e quello che hai approvato non si confondono mai.',
        points: [
          '«Non è stato eseguito nulla» è un esito a sé, mai un successo',
          'Una revisione di un altro fornitore legge il lavoro; in Auto una revisione fallita lo rimanda a correggere',
          'Lo stesso errore due volte ferma i ritentativi',
          'Un controllo rosso viene ripetuto sul codice senza la modifica, per distinguere i guasti vecchi dai nuovi',
          'I test instabili fuori dalla modifica passano con un avviso che li nomina',
          'Un criterio di accettazione può indicare il test che lo dimostra',
        ],
      },
      branches: {
        title: 'Le modifiche aspettano su un ramo a parte',
        body: 'Ogni passo lavora nella propria copia del tuo codice, così gli agenti non si intralciano. Quando l’esecuzione finisce, il lavoro aspetta su un ramo del tuo progetto.',
        points: [
          'Non viene fatto push di nulla, a meno che tu permetta ad Auto di farlo e aprire una pull request',
          'Niente arriva sul tuo ramo finché non lo prendi tu',
          'Un conflitto reale indica i rami in cui è conservato il lavoro',
        ],
      },
      boards: {
        title: 'Bacheche condivise per persone e agenti',
        body: 'Pianifica epic, funzionalità, user story, attività e bug su una bacheca Kanban o a sprint. Avvia un elemento come flusso o come obiettivo Auto su questo Mac; il suo avanzamento, le risposte degli agenti e il costo compaiono per tutti.',
        points: [
          'Gli elementi si annidano: le epic contengono funzionalità, le funzionalità storie, le storie attività e bug',
          'Ogni scheda mostra costo e token, e una storia, funzionalità o epic somma tutto ciò che contiene',
          'Sprint con un’intestazione compatta, un backlog raggruppato per sprint, colonne tue e un modello per ogni tipo',
          'Filtra per persona o tipo; una conversazione può mettere il suo lavoro su una bacheca, con un titolo breve e criteri di accettazione',
          'Chi fa parte di un’organizzazione vede ogni bacheca, progetto ed elemento della libreria che le appartiene',
          'Le organizzazioni condividono skill, ruoli degli agenti e flussi tramite una libreria; aggiorna un elemento condiviso a una nuova versione dalla finestra di condivisione',
          'Richiede un account MonoOne, come Remote access',
        ],
      },
      analytics: {
        title: 'Sai quanto è costata ogni attività',
        body: 'RigOne conta quanto spendono i tuoi agenti mentre lavorano. Ogni attività mostra la sua spesa accanto al modello, e Analytics la somma sul periodo che scegli.',
        points: [
          'Spesa, token, attività e tempo degli agenti su 7, 30 o 90 giorni, da sempre o nelle date che scegli',
          'Spesa al giorno e turni degli agenti per app, modello, impegno, persona e progetto',
          'Ogni attività per spesa, la più costosa in cima',
          'Quanto è stato letto dalla cache e che cosa hanno scritto gli agenti',
          'Calcolato sul tuo Mac dalle tue esecuzioni; nulla viene inviato altrove',
        ],
      },
      triggers: {
        title: 'Trigger e ripristino',
        body: 'Avvia un flusso quando ti viene assegnata una issue di Linear, controllata ogni 1, 5, 15 o 60 minuti, o quando qualcuno menziona il tuo bot in un canale Discord. Il lavoro interrotto viene ripreso dallo stesso percorso di avvio, non da un secondo motore.',
        points: [
          'Una issue avvia un’esecuzione, anche dopo un riavvio',
          'Le chiavi si leggono da una variabile d’ambiente, mai salvate nel trigger',
          'Eliminare un trigger annulla in modo visibile ciò che era in attesa',
          'Un trigger disattivato mostra quante issue aspettano e ti permette di scartarle',
        ],
      },
      lab: {
        title: 'Prova un agente sul tuo codice',
        body: 'Scegli un agente, un workflow o uno skill e RigOne scrive casi di prova dal tuo progetto, così vedi se una modifica ha migliorato il lavoro.',
        points: [
          'I casi vengono dal tuo codice, non da un benchmark generico',
          'Confronta un agente prima e dopo averlo modificato',
          'Set per agenti, workflow e skill, in schede, ognuno sulla propria pagina',
          'Scegli l’agente che scrive i casi e le correzioni',
        ],
      },
      rig: {
        title: 'Una pagina per tutto il progetto',
        body: 'Chi lavora in questo progetto, come, cosa sa e quanto facilmente gli agenti si orientano. Il riepilogo dice cosa richiede la tua attenzione; le schede contengono Score, Repository, Agents, Workflows, Playbook e Automation.',
        points: [
          'Score: un agente legge il progetto e gli dà un voto su 100, prima le aree più deboli, ognuna con consigli e un pulsante che avvia la correzione',
          'Prima i dati del repository: ramo, modifiche, rami, spazio su disco e spazi di lavoro',
          'Apri il progetto nel tuo editor dalla panoramica',
          'Generate project setup prepara agenti e flussi dal repository; nulla cambia finché non scegli Apply setup',
          'Un flusso che ha bisogno di una modifica lo dice, con Fix dove RigOne può farlo',
          'Le nuove lezioni dalle esecuzioni aspettano qui il tuo Keep o Discard',
          'Rinomina o rimuovi un progetto dal menu del progetto',
        ],
      },
      remote: {
        title: 'Le tue esecuzioni, dal telefono',
        body: 'Abbina un telefono o un tablet con un codice e segui il lavoro ovunque. Ogni progetto si apre sulla sua conversazione con il Lead: rispondi a ciò che il Lead ti passa, avvia un obiettivo Auto, scrivi al Lead o ferma il lavoro.',
        points: [
          'Ogni azione che invii dice a che punto è: in attesa del Mac, accettata, applicata o rifiutata',
          'Una pagina dice se ciò che mostra è confermato dal tuo Mac',
          'Face ID o Touch ID sempre attivo',
          'Scrivere fuori da una copia e l’accesso completo di Auto si approvano solo sul Mac',
          'Scegli quali progetti sono disponibili e revoca un dispositivo quando vuoi',
          'Richiede un account MonoOne, come Boards',
        ],
      },
      evidence: {
        title: 'Prove che sopravvivono al terminale',
        body: 'Ogni esecuzione lascia una cartella che puoi aprire: che cosa ha passato ogni passo, le risposte complete, i log e un file di risultati.',
        points: [
          'Ricevute di esecuzione e allegati completi per le risposte lunghe',
          'La prova che i processi annullati non ci sono più davvero',
          'Un pacchetto diagnostico da copiare con un clic',
        ],
      },
      organization: {
        title: 'Organizzazioni e progetti del team',
        body: 'Crea un’organizzazione, invita persone via email e collega una cartella a uno dei suoi progetti. Bacheche, progetti ed elementi condivisi della libreria sono allora gli stessi per tutti.',
        points: [
          'I ruoli sono Owner, Admin e Member; un invito entra come Member',
          'Una cartella resta privata finché non la colleghi, e la sua posizione sul tuo Mac non viene mai condivisa',
          'Condividi skill, ruoli degli agenti, materiali, flussi e definizioni di connessione con un progetto, l’organizzazione o persone scelte',
          'Review files mostra esattamente cosa esce dal tuo Mac: la cartella home diventa ~ e il testo che sembra un segreto viene rimosso',
          'Gli elementi condivisi hanno versioni: una modifica attende l’approvazione prima di essere pubblicata',
          'Serve un account MonoOne; una cartella privata funziona anche senza',
        ],
      },
      chrome: {
        title: 'Agenti nel tuo Chrome',
        body: 'Collega Chrome in Settings → Chrome, poi condividi una scheda, un gruppo di schede o tutte le schede di un profilo Chrome che usi per lavoro. Gli agenti agiscono nelle schede condivise, con i tuoi accessi.',
        points: [
          'Scegli quale team o quale lavoro può usare una scheda condivisa',
          'Le schede aperte dopo non vengono condivise',
          'Il pannello di RigOne in Chrome mostra la connessione, le richieste, le schede condivise e cosa fanno gli agenti',
          'Interrompi la condivisione da Chrome o riprendi una scheda in RigOne in qualsiasi momento',
          'Quando l’esito di un’azione è incerto, RigOne ti restituisce la scheda e non la ripete',
          'Una sola scheda non richiede l’accesso a tutti i siti; un gruppo di schede o un intero profilo sì',
          'L’estensione RigOne per Chrome si installa a parte; con Gemini CLI autonomo non è ancora verificata',
        ],
      },
      store: {
        title: 'Uno store di plugin firmati',
        body: 'Settings → Plugins funziona come uno store, con le schede Installed e Store e una ricerca. Lab è già installato; Discord è nello store.',
        points: [
          'Ogni plugin ha una sua pagina: autore, requisiti, screenshot e Install o Uninstall',
          'I pacchetti sono firmati, e RigOne rifiuta tutto il resto',
          'Un plugin può avere impostazioni proprie, dare strumenti agli agenti e alimentare i trigger; le sue chiavi restano nel suo processo',
          'Disattivare un plugin non cancella mai i suoi file',
          'La modifica vale dopo il riavvio di RigOne',
        ],
      },
    },
    chromePrivacy: 'Informativa sulla privacy di RigOne for Chrome',
    storeLink: 'Vedi tutti i plugin',
  },
  plugins: {
    title: 'Installa solo ciò che usi',
    lead: 'Di base RigOne fa una cosa: disponi un grafo di agenti e lo esegui. Tutto il resto è un plugin che puoi disattivare, e disattivarlo non cancella mai i suoi file.',
    howTo: 'Installa un plugin dallo store in Impostazioni, Plugin. I pacchetti sono firmati, e RigOne rifiuta tutto il resto. La modifica vale dopo il riavvio di RigOne.',
    status: { included: 'Incluso', store: 'Nello store', soon: 'In arrivo' },
    items: {
      lab: {
        title: 'Lab',
        body: 'Prova gli agenti su un insieme di casi tuoi e confronta ogni versione prima di affidarle lavoro vero.',
        points: [
        'Insiemi di casi nel tuo progetto',
        'Risultati di ogni versione affiancati',
        'Installato di base',
        ],
      },
      discord: {
        title: 'Discord',
        body: 'Menziona il tuo bot in un canale Discord e RigOne avvia il flusso scelto, con il messaggio come compito.',
        points: [
        'Un pacchetto firmato dallo store, con la sua pagina e le sue impostazioni',
        'Chiede il canale e la variabile che contiene il token del bot, e prova la connessione',
        'Parte solo quando il bot viene menzionato, mai dai suoi stessi messaggi',
        'Gli agenti dell’esecuzione possono rispondere su Discord',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne e OpenBot a confronto',
    lead: 'OpenBot, Orca, Paseo e gli altri sono bravi a tenere occupati molti agenti. RigOne è fatto per il passo successivo: un flusso salvato che passa il lavoro tra fornitori, e controlli che RigOne esegue da sé prima che qualcosa conti come fatto.',
    actions: { table: 'Confronta riga per riga' },
    strengths: {
      title: 'Che cosa distingue RigOne',
      lead: 'Confrontiamo le funzioni descritte nella documentazione pubblica dei prodotti.',
      items: [
        {
          title: 'Flussi che componi una volta e riesegui',
          body: 'Disegna i passi su una tela: agenti, controlli e checkpoint in cui decidi tu. Cicli, condizioni e ritentativi con un limite fanno parte del grafo, così l’esecuzione successiva segue lo stesso percorso.',
          others: 'Altrove: anche OpenBot salva flussi visivi con condizioni, cicli e approvazioni, ma senza un passo che esegua i tuoi comandi. Orca ha grafi di attività solo in una modalità sperimentale da riga di comando.',
        },
        {
          title: 'Fatto vuol dire verificato, non dichiarato',
          body: 'Quando un passo finisce, RigOne esegue i controlli da sé. Ciò che ha detto l’agente, ciò che hanno trovato i controlli e ciò che hai approvato restano separati, e «non è stato eseguito nulla» non è mai un successo.',
          others: 'Altrove: lo stato di CI a cose fatte, o l’agente che testa il proprio lavoro.',
        },
        {
          title: 'Più fornitori in un’esecuzione, al ritmo che scegli',
          body: 'Lascia che Claude Code scriva, Codex riveda e OpenCode testi, ognuno passando il proprio lavoro al successivo nella stessa esecuzione. Scegli quanti agenti lavorano insieme e ricevi un avviso quando un’esecuzione raggiunge un importo che hai impostato.',
          others: 'Altrove: spesso agenti fianco a fianco, uno per spazio di lavoro. Anche Paseo e OpenBot passano il lavoro tra fornitori, e OpenBot permette inoltre di limitare quanti thread girano insieme.',
        },
      ],
    },
    extras: {
      title: 'Incluso anche',
      items: [
        { title: 'Gratis, firmato e notarizzato', body: 'Gratis da scaricare e da usare. Firmato con Apple Developer ID e notarizzato da Apple. Le esecuzioni usano i tuoi piani degli agenti.' },
        { title: 'Il risultato ti aspetta', body: 'I passi lavorano in una propria copia del codice e il risultato resta su un branch finché non lo prendi. Auto può anche fare push del proprio branch e aprire una pull request.' },
        { title: 'Rivedi un passo come in un IDE', body: 'Commenta una riga modificata e il commento torna all’agente che l’ha scritta.' },
        { title: 'Prove dopo ogni esecuzione', body: 'Una cartella con ciò che ogni passo ha consegnato, le risposte complete, i log e un file di risultati.' },
      ],
    },
    verdicts: { ahead: 'RigOne avanti', level: 'Più o meno pari', behind: 'RigOne indietro' },
    losses: {
      title: 'Quando un altro strumento può fare più al caso tuo',
      lead: 'RigOne fa meno cose di alcuni di questi strumenti. Ecco che cosa oggi non fa, così puoi scegliere sapendolo.',
      items: [
        { title: 'Solo Mac, solo Apple Silicon', body: 'OpenBot, Orca, Paseo, Nimbalyst e l’app ChatGPT girano anche su Windows e Linux. OpenBot e Orca supportano anche i Mac Intel.' },
        { title: 'Quando il codice sorgente diventa chiuso', body: 'RigOne è gratuito, anche al lavoro. Tutte le versioni precedenti alla prima che richiede di accettare il contratto di licenza (EULA) tramite una schermata restano soggette alla licenza AGPL-3.0. Da quella versione si applica quel contratto e il codice è chiuso. Orca e Nimbalyst sono MIT, Paseo è Apache 2.0 e OpenBot pubblica il codice con una licenza non commerciale.' },
        { title: 'Meno agenti', body: 'Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI e agenti che parlano ACP. OpenBot, Orca, Paseo e Superset ne eseguono o elencano molti di più.' },
        { title: 'Nessun editor o terminale integrato', body: 'RigOne apre il file nel tuo editor. Orca, Paseo e Nimbalyst li hanno entrambi integrati; OpenBot e quasi tutti gli altri hanno un terminale.' },
        { title: 'Pull request soprattutto tramite Auto', body: 'Il lavoro aspetta su un branch locale; Auto può fare push del proprio branch e aprire una pull request. Un’esecuzione normale non ha un pulsante per farlo. Orca, Paseo, Superset, Conductor e Cursor aprono pull request da qualsiasi attività, e diversi le uniscono.' },
        { title: 'Pochi avvii automatici, solo con l’app aperta', body: 'Possono avviare un flusso una issue di Linear, un intervallo da un minuto a cinque ore o una menzione su Discord con il suo plugin, finché RigOne è aperto. OpenBot, Paseo e Cursor partono anche a orari fissi o da GitHub e Slack, e OpenBot può farlo su un server.' },
        { title: 'Accesso da telefono tramite una pagina web', body: 'Richiede un account MonoOne. Paseo ha app per iOS e Android senza account; anche OpenBot, Nimbalyst, ChatGPT e Cursor hanno app.' },
        { title: 'Un avviso di spesa, non un limite', body: 'RigOne mostra quanto è costata ogni attività e avvisa quando un’esecuzione raggiunge un importo, ma non la ferma. Cursor si ferma a un limite di spesa.' },
      ],
    },
    table: {
      title: 'Riga per riga',
      lead: 'Nascondi i prodotti che non ti interessano, o mostra solo le righe in cui RigOne è avanti o indietro.',
      caption: 'RigOne a confronto con OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, l’app ChatGPT e Cursor Cloud Agents',
      capability: 'Funzione',
      products: 'Prodotti',
      rows: 'Righe',
      all: 'Tutte',
      note: 'Ogni riga confronta RigOne con il più forte degli altri otto. Conta come vantaggio solo se nessun altro prodotto documenta la stessa cosa; «Non indicato» non conta come un no.',
    },
    labels: { yes: 'Sì', partial: 'In parte', no: 'No', unknown: 'Non indicato' },
    notStated: 'Non indicato pubblicamente',
    groups: {
      where: 'Dove gira',
      agents: 'Agenti',
      workflows: 'Flussi ed esecuzioni',
      verify: 'Verifica',
      review: 'Revisione e strumenti',
      team: 'Team e integrazioni',
      cost: 'Costi',
    },
    rows: {
      platforms: {
        criterion: 'Piattaforme',
        cells: ['macOS 13+, solo Apple Silicon', 'macOS, Windows, Linux; anche server e Docker', 'macOS, Windows, Linux', 'macOS, Windows, Linux, web', 'macOS; Linux sperimentale', 'macOS', 'macOS, Windows, Linux', 'macOS, Windows; Linux in anteprima', 'Cloud; desktop, web e telefono'],
      },
      local: {
        criterion: 'Funziona sulla tua macchina e nella tua cartella',
        cells: ['', 'Ogni agente ha la sua cartella. Puoi aggiungerne altre o lavorare su un server', 'Anche via SSH e su VM cloud', 'Oppure un daemon su qualsiasi macchina', 'Spazi cloud con Team', 'Spazi cloud con Pro', '', 'Più chat nel cloud', 'VM cloud, o la tua macchina'],
      },
      remote: {
        criterion: 'Seguire e guidare dal telefono',
        cells: ['Una pagina web; richiede un account', 'App per iPhone e Android e web; serve un account', 'App companion per iOS e Android, in beta', 'iOS, Android e web; senza account', 'App iOS con Pro', 'App mobile con Pro', 'App iOS', 'App ChatGPT per iOS', 'Web, iOS e Android'],
      },
      source: {
        criterion: 'Open source',
        cells: ['Gratuito. AGPL-3.0 per tutte le versioni precedenti alla prima con schermata di accettazione. EULA e codice chiuso da quella versione', 'Codice disponibile, PolyForm Noncommercial', 'MIT', 'Apache 2.0', 'Codice consultabile, Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: 'Agenti che può eseguire',
        cells: ['Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI e agenti ACP; modelli locali tramite Ollama', 'Claude, Codex, Grok, OpenCode, Gemini, Cursor e altri, anche via ACP; Ollama, LM Studio', 'Qualsiasi agente CLI; circa 30 elencati', '7 integrati, oltre 30 tramite ACP', '21 elencati, più qualsiasi agente CLI', 'Claude Code, Codex, Cursor, OpenCode', 'Claude Code, Codex; OpenCode e Copilot in alpha', 'Solo Codex', 'L’agente di Cursor'],
      },
      mix: {
        criterion: 'Fornitori diversi si passano il lavoro',
        cells: ['Passi di fornitori diversi nella stessa esecuzione', 'Agenti di fornitori diversi si scrivono e si delegano lavoro', 'Un prompt a più agenti; per esecutore nell’orchestrazione sperimentale', 'Gli agenti avviano agenti di altri fornitori e scrivono loro', 'Fianco a fianco nello stesso spazio', 'Più agenti per spazio, uno per scheda di chat', 'Sessioni in parallelo, un agente ciascuna', '', ''],
      },
      graph: {
        criterion: 'Flusso a più passi salvato e rieseguibile',
        cells: ['Grafo visivo con cicli, condizioni e ritentativi', 'Flussi visivi con condizioni, cicli e approvazioni', 'Grafi di attività nell’orchestrazione CLI sperimentale', 'Un agente orchestra da un prompt; nulla di salvato', 'Preset e script di setup', 'Script di setup, esecuzione e archiviazione', 'Comandi slash e abilità', 'Attività pianificate e script di setup', 'Un’automazione esegue un agente'],
      },
      triggers: {
        criterion: 'Avvio pianificato o da un evento',
        cells: ['Issue di Linear, ogni 1 min fino a 5 h, Discord con plugin; solo con l’app aperta', 'Pianificazioni, webhook, GitHub, Slack, Discord, Telegram', 'Pianificazioni, con un controllo prima di ogni esecuzione', 'Pianificazioni; menzioni su GitHub, Slack e Discord in beta', 'Automazioni con Pro', '', '', 'Attività pianificate; Linear e Slack avviano chat nel cloud', 'Pianificazioni ed eventi da GitHub, Slack, Linear e altri'],
      },
      concurrency: {
        criterion: 'Limite agli agenti che lavorano insieme',
        cells: ['Impostato per esecuzione', 'Limite ai thread in esecuzione insieme', '', '', '', '', '', '', 'Quanti ne vuoi in parallelo'],
      },
      spend: {
        criterion: 'Avviso o limite di spesa',
        cells: ['Spesa per attività ed elemento della bacheca, Analytics, un avviso per esecuzione; nessun limite per esecuzione', 'Costo stimato per modello, agente e giorno', 'Avvisi sui limiti di utilizzo, costo stimato', 'Quote e saldi', '', '', '', 'Limiti del piano, crediti extra', 'Un limite di spesa'],
      },
      checks: {
        criterion: 'Controlli eseguiti dallo strumento, separati da ciò che afferma l’agente',
        cells: ['«Non è stato eseguito nulla» non è mai un successo', 'Uno script prima delle routine pianificate; approvazioni nei flussi', 'Mostra lo stato di CI; un controllo prima delle esecuzioni pianificate', 'Esegue script con nome; mostra i controlli delle pull request', '', 'Mostra i controlli di CI e delle pull request', '', '', 'L’agente testa il proprio lavoro e invia un video'],
      },
      review: {
        criterion: 'Revisione riga per riga con commenti all’agente',
        cells: ['I commenti tornano all’agente che ha scritto la riga', 'Diff in chat; commenti sulle righe non indicati', 'I commenti tornano all’agente', 'Revisione del diff; commenti sulle righe non indicati', 'Commenta, modifica e committa', 'Visualizzatore di diff', 'Diff in linea, revisione delle pull request', 'Commenti sulle righe, stage e revert', 'Revisione della pull request'],
      },
      preview: {
        criterion: 'Anteprima dell’app',
        cells: ['Avvia la tua app su una porta libera', 'Browser integrato guidato dagli agenti', 'Browser integrato con una modalità design', 'Browser integrato', 'Riquadro del browser', '', 'Riquadro del browser', 'Browser e uso del computer', 'Screenshot, video, desktop remoto'],
      },
      editor: {
        criterion: 'Editor di codice integrato',
        cells: ['Apre il tuo editor alla riga', 'Anteprima dei file in sola lettura', 'Editor in stile VS Code', 'Modifica dei file', 'Passa il lavoro al tuo IDE', '', 'Editor di codice ed editor visivi', '', 'L’editor di Cursor'],
      },
      terminal: {
        criterion: 'Terminale integrato',
        cells: ['Output dell’agente come log, senza shell', 'Terminale in un pannello laterale', 'Terminali accelerati da GPU', 'Terminali in riquadri divisi', 'Schede, divisioni, sessioni conservate', 'Uno per spazio', '', '', 'Desktop remoto della VM'],
      },
      prs: {
        criterion: 'Aprire pull request e farne il merge',
        cells: ['Auto fa push del suo branch e può aprirla; altrimenti un branch locale', 'Gli agenti usano git e gh; i flussi le commentano e revisionano', 'Apre, fa il merge, merge automatico', 'GitHub, GitLab, Gitea e altri', 'Gli agenti le aprono con gh', 'Apre, fa il merge e archivia', 'Revisione delle pull request', 'Commit e push', 'Pull request pronte per il merge'],
      },
      trackers: {
        criterion: 'Tracker delle issue e chat',
        cells: ['Linear e Discord, come trigger', 'GitHub, Slack, Discord, Telegram, WhatsApp; Linear e Jira come app', 'GitHub, GitLab, Linear, Jira', 'Issue di GitHub; Slack e Discord tramite Hub', 'Linear e Slack con Pro', 'Issue di Linear e GitHub', 'Tramite server MCP', 'Linear, Slack, GitHub', 'Linear, GitHub, Slack, Bitbucket'],
      },
      boards: {
        criterion: 'Bacheca attività condivisa',
        cells: ['Da epic a bug, sprint, costo per elemento, bacheche dell’organizzazione; richiede un account', 'Canali condivisi ed elenco dei thread che mostra cosa ti aspetta', 'Bacheche Jira dentro l’app', 'Tramite plugin', '', 'Multiplayer con Pro', 'Kanban delle sessioni, tracker delle attività, wiki del team', '', ''],
      },
      price: {
        criterion: 'Prezzo',
        cells: ['Gratis; usa i piani dei tuoi agenti', 'Gratis per uso personale; con pagamento mensile, licenza per lavoro da 10 € al mese e server da 30 €', 'Gratis; Enterprise su richiesta', 'Gratis; Hub Pro 15 $ per postazione al mese', 'Gratis; Pro 20 $, Team 60 $ a persona al mese', 'Gratis; Pro 50 $ al mese, Teams 60 $ a persona', 'Gratis; wiki del team 20 $ a persona, gratis in beta', 'In ogni piano ChatGPT, Free compreso', 'Un piano Cursor; uso alle tariffe dei modelli'],
      },
    },
    picks: {
      title: 'Quale scegliere',
      lead: 'Ognuno di questi è un buon strumento. Ecco quando sceglieremmo ciascuno.',
      rigone: 'Scegli RigOne quando il lavoro è una sequenza di passi da rieseguire, con controlli che lo strumento esegue da sé, su un Mac.',
      website: 'Sito web',
    },
    products: {
      openbot: { kind: 'App desktop e server, codice disponibile', pick: 'Scegli OpenBot se vuoi agenti permanenti su macOS, Windows, Linux o un server, con app per il telefono e canali come Slack e WhatsApp. Per usarlo al lavoro serve una licenza a pagamento.' },
      orca: { kind: 'App desktop, MIT', pick: 'Scegli Orca per il supporto agli agenti più ampio, Windows e Linux, editor e terminale integrati e il merge delle pull request dall’app.' },
      paseo: { kind: 'Desktop, telefono e web, Apache 2.0', pick: 'Scegli Paseo per guidare gli agenti da app native per telefono o dal web senza account, eseguirli su qualsiasi macchina e tenere tutto open source.' },
      superset: { kind: 'App desktop, codice consultabile', pick: 'Scegli Superset per eseguire molti agenti diversi da riga di comando in worktree, con una CLI, un SDK e un server MCP intorno.' },
      conductor: { kind: 'App per Mac', pick: 'Scegli Conductor per un’app per Mac curata, con controlli, pull request e merge in un solo posto, e il multiplayer con Pro.' },
      nimbalyst: { kind: 'App desktop, MIT', pick: 'Scegli Nimbalyst per editor visivi di Markdown, diagrammi e mockup accanto alle sessioni degli agenti, su qualsiasi desktop.' },
      chatgpt: { kind: 'Codex nell’app desktop di ChatGPT', pick: 'Scegli l’app ChatGPT se usi già Codex: è inclusa in ogni piano ChatGPT, con uso del computer e controllo dal telefono.' },
      cursor: { kind: 'Agenti cloud in Cursor', pick: 'Scegli Cursor Cloud Agents per agenti in VM cloud che partono da eventi di GitHub, Slack o Linear e mandano un video del loro lavoro.' },
    },
    footnoteHtml: 'Dalla documentazione pubblica, dal README e dai prezzi di ogni prodotto, verificati a ottobre 2026; OpenBot (versione 0.88.0, anche il codice) a dicembre 2026. Questi prodotti cambiano ogni settimana, quindi alcune righe invecchieranno. Hai trovato un errore? <a href="{issues}">Diccelo</a>.',
  },
  faq: {
    title: 'Domande frequenti',
    leadHtml: 'Altro nella <a href="{docs}">documentazione</a>. Manca qualcosa? <a href="{issues}">Apri una issue</a>.',
    items: [
      {
        question: 'Che cosa serve per usare RigOne?',
        answer: 'Un Mac con Apple Silicon e macOS 13 o successivo, e almeno un’app di agente installata e con accesso effettuato: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI.',
      },
      {
        question: 'RigOne invia il mio codice da qualche parte?',
        answer: 'RigOne gira sul tuo Mac e lavora nella tua cartella. Gli agenti che avvii, come Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI, inviano il codice che leggono ai loro fornitori esattamente come se li eseguissi in un terminale. Boards, organizzazioni e Remote access sono le sole parti che richiedono un account; attività e commenti delle bacheche restano sul server MonoOne, così chi ha accesso vede la stessa bacheca.',
      },
      {
        question: 'Quanto costa RigOne e quale licenza si applica?',
        answer: 'RigOne è gratuito da scaricare e usare. Le esecuzioni usano il tuo piano di Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI. RigOne mostra quanto ha speso ogni attività e può avvisarti quando un’esecuzione raggiunge un importo che scegli. Tutte le versioni precedenti alla prima che, al primo avvio, richiede di accettare il contratto di licenza (EULA) tramite una schermata restano soggette alla licenza AGPL-3.0. L’EULA si applica da quella versione.',
      },
      {
        question: 'RigOne è un IDE?',
        answer: 'È un IDE per il lavoro degli agenti. Lì pianifichi, esegui e rivedi: ogni riga cambiata di un passo, commenti che tornano al suo agente, versioni salvate, un’anteprima dell’app e più progetti affiancati. Quando vuoi scrivere codice tu, RigOne apre il file alla sua riga nel tuo editor.',
      },
      {
        question: 'Come vedo quanto costano i miei agenti?',
        answer: 'Ogni attività mostra quanto ha speso accanto al modello; un clic mostra token, uso della cache, tempo degli agenti e la divisione per agente. Analytics somma tutto per giorno, app, modello, impegno, persona e progetto, e ogni scheda della bacheca mostra quanto è costato il suo lavoro, sommato attraverso storie, funzionalità ed epic.',
      },
      {
        question: 'Posso lavorare su più progetti insieme?',
        answer: 'Sì. Ogni progetto si apre come scheda, e fino a tre possono stare affiancati in una sola finestra. Esecuzioni e obiettivi Auto continuano a lavorare in ogni progetto, e ogni scheda mostra quando uno ti aspetta.',
      },
      {
        question: 'Un agente farà push sul mio repository?',
        answer: 'I risultati aspettano su un branch del tuo progetto e decidi tu quando prenderli. Auto può anche, senza chiedere di nuovo, fare push di quel lavoro sul proprio branch su GitHub e aprire una pull request; questa pubblicazione non va mai sul branch predefinito. Gli agenti agiscono con i tuoi permessi e i tuoi accessi, quindi trattali come una sessione di terminale.',
      },
      {
        question: 'Posso usare solo Claude Code, o solo Codex?',
        answer: 'Sì. Basta un’app di agente installata e con accesso effettuato: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI. Mescolarle è utile quando vuoi che un fornitore scriva e un altro dia un secondo parere.',
      },
      {
        question: 'L’app è nella mia lingua?',
        answer: 'Sì, nelle stesse nove lingue di questo sito. Segue la lingua di macOS e puoi sceglierne un’altra in Settings → Appearance. Ciò che gli agenti scrivono in un’esecuzione resta in inglese.',
      },
      {
        question: 'Esiste una versione per Windows, Linux o Intel?',
        answer: 'Non oggi. RigOne è fatto per macOS 13 o successivo su Apple Silicon.',
      },
      {
        question: 'Come aggiorno RigOne?',
        answer: 'RigOne si aggiorna da solo: Settings → About cerca, scarica e installa aggiornamenti firmati, e prima dice quanto lavoro in corso interromperebbe un aggiornamento. Da una versione precedente alla 1.13.3, scarica il nuovo DMG una volta e sostituisci l’app in Applicazioni. RigOne può anche aggiornare Claude Code, Codex e OpenCode in Settings → Agent apps.',
      },
    ],
  },
  cta: {
    title: 'I tuoi agenti, un solo IDE',
    lead: 'Gratis per i Mac con Apple Silicon. Firmato con Apple Developer ID e notarizzato da Apple.',
    download: 'Scarica per macOS',
    docs: 'Leggi la documentazione',
    compare: 'Come si confronta',
    note: 'Richiede Claude Code, Codex, OpenCode o Gemini CLI installato e con accesso effettuato.',
  },
  changelog: {
    title: 'Che cosa è cambiato, versione per versione',
    lead: 'Ogni versione dice che cosa è cambiato, che cosa fare quando aggiorni e il checksum della build firmata.',
    download: 'Scarica l’ultima versione',
    github: 'Versioni su GitHub',
    latest: 'Ultima',
    englishNote: 'Le note di versione sono scritte in inglese.',
    versions: 'Versioni',
    show: 'Mostra versioni',
    all: 'Tutte',
    featureReleases: 'Funzioni',
    patchReleases: 'Correzioni',
    count: 'Versioni:',
    empty: 'Nessuna versione di questo tipo.',
    showOlder: 'Mostra versioni precedenti',
    package: 'Pacchetto',
    copyChecksum: 'Copia SHA-256',
    copied: 'Copiato',
  },
  billingReturn: {
    title: 'Pagamento · RigOne',
    description: 'Torna a RigOne dopo aver pagato un piano.',
    paid: { title: 'Pagamento ricevuto', lead: 'Torna a RigOne. Il piano si attiva tra un momento.' },
    cancelled: { title: 'Pagamento annullato', lead: 'Non è stato addebitato nulla. Torna a RigOne per scegliere di nuovo un piano.' },
    portal: { title: 'Dati di fatturazione salvati', lead: 'Torna a RigOne.' },
    unknown: { title: 'Torna a RigOne', lead: 'Puoi chiudere questa pagina e tornare all’app.' },
    where: 'In RigOne apri Impostazioni → Organizzazioni → Piano e pagamenti. Fai clic su Aggiorna se il piano non è ancora cambiato.',
    help: 'Piani e pagamenti',
  },
  download: {
    title: 'Scarica RigOne',
    lead: 'Una sola app firmata e notarizzata per Mac con Apple Silicon. È gratis, anche per lavoro, e avvia le tue app di agenti con il tuo piano presso ogni fornitore.',
    released: 'Versione {version} · pubblicata il {date}',
    requirements: {
      title: 'Che cosa ti serve',
      items: [
        'Un Mac con Apple Silicon (M1 o successivo) e macOS 13 o successivo. La modalità vocale richiede macOS 26 o successivo.',
        'Almeno un’app di agenti, installata e con accesso effettuato: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI.',
        'Una cartella di progetto sul Mac, di solito un repository Git.',
      ],
    },
    verify: {
      title: 'Controlla il file nel Terminale',
      lead: 'Esegui entrambi i comandi nella cartella che contiene il DMG:',
      after: 'La prima riga deve coincidere con lo SHA-256 qui sopra. La seconda deve contenere accepted e source=Notarized Developer ID.',
    },
    updates: {
      title: 'Aggiornamenti',
      body: 'Dopo la prima installazione RigOne si aggiorna da solo. Settings → About cerca una nuova versione, e ogni aggiornamento viene verificato con la chiave di firma di RigOne prima di installarsi.',
    },
    license: {
      body: 'Tutte le versioni precedenti alla prima che, al primo avvio, richiede di accettare il contratto di licenza (EULA) tramite una schermata restano soggette alla licenza AGPL-3.0. L’EULA si applica da quella versione.',
      link: 'Leggi il contratto di licenza',
    },
    chrome: {
      title: 'RigOne for Chrome',
      body: 'Un’estensione facoltativa con cui gli agenti lavorano nelle schede che condividi. Si installa a parte e si collega in Settings → Chrome.',
      privacy: 'Informativa sulla privacy',
    },
    older: {
      title: 'Versioni precedenti',
      body: 'Ogni versione, con le sue note e lo SHA-256 del suo DMG.',
      changelog: 'Novità',
      github: 'Tutte le versioni su GitHub',
    },
  },
  docs: {
    eyebrow: 'Documentazione',
    title: 'Usare RigOne',
    lead: 'Installalo, crea un flusso, eseguilo su un progetto e leggi che cosa è successo.',
    tutorial: 'Inizia il tutorial passo passo',
    onThisPage: 'In questa pagina',
    overview: 'Panoramica',
    search: 'Cerca nella documentazione',
    noMatches: 'Nessuna pagina corrisponde alla ricerca.',
    menu: 'Indice',
    readTime: '{minutes} min di lettura',
    previous: 'Precedente',
    next: 'Successiva',
    pager: 'Pagina precedente e successiva',
    englishNote: 'Le pagine qui sotto sono scritte in inglese.',
    helpHtml: 'Qualcosa qui non è chiaro o è sbagliato? <a href="{issues}">Apri una issue</a>.',
    guidesGroup: 'Le basi',
    metaTitle: '{title} — Documentazione RigOne',
  },
  guides: {
    start: {
      title: 'Primi passi',
      summary: 'Installa RigOne sul tuo Mac, crea un account se ti serve e avvia la tua prima attività.',
      sections: {
        install: {
          title: 'Installazione',
          blocks: [
            'RigOne funziona su un Mac con Apple Silicon e macOS {minMacOS} o successivo. È gratuito, anche per lavoro.',
            [
              'Scarica il DMG dalla <a href="{download}">pagina di download</a>.',
              'Aprilo e trascina <strong>RigOne</strong> in <strong>Applications</strong>.',
              'Apri RigOne dalla cartella Applications.',
            ],
            'RigOne non ha modelli propri. Avvia gli agenti di programmazione che installi, come Claude Code o Codex, e questi usano il tuo piano presso ciascun fornitore. Installane almeno uno ed esegui l’accesso in un terminale. Vedi <a href="{engines}">Motori e modelli locali</a>.',
          ],
        },
        account: {
          title: 'Account',
          blocks: [
            'RigOne funziona sul tuo Mac senza account. Organizzazioni, altri computer, condivisione e accesso remoto richiedono un account RigOne.',
            'Apri <strong>Settings → Account</strong> e scegli <strong>Create an account</strong> o <strong>Sign in</strong>. RigOne invia un codice al tuo indirizzo email per confermarlo.',
            'L’account è gestito dal server di RigOne su <code>api.rig-one.io</code>. Non è l’account delle altre app di MonoOne. Se in passato hai eseguito l’accesso a RigOne con un account MonoOne, crea un nuovo account RigOne.',
          ],
        },
        task: {
          title: 'La tua prima attività',
          blocks: [
            'Apri la cartella di un progetto, poi premi <strong>+</strong> o <strong>⌘N</strong>. Si apre una nuova attività con Auto attivo.',
            'Descrivi ciò che vuoi con parole semplici e invialo. Vedi ogni passo mentre lavora, e RigOne ti chiede quando serve una decisione. In un progetto con Git, ogni attività sul codice ha una propria copia su un nuovo branch, così il tuo branch resta com’era finché non prendi il risultato.',
            'Il <a href="{tutorial}">tutorial passo passo</a> (in inglese) mostra un’esecuzione completa.',
          ],
        },
        modes: {
          title: 'One agent, Plan first e Auto',
          blocks: [
            'Sopra il campo del messaggio scegli come lavora un’attività:',
            [
              '<strong>Auto</strong>: RigOne pianifica l’obiettivo, sceglie gli agenti e coordina il loro lavoro.',
              '<strong>Plan first</strong>: l’agente propone attività da rivedere. Non parte nulla finché non le esegui.',
              '<strong>One agent</strong>: il tuo messaggio va direttamente all’app di agente che hai scelto. Lavora con il contesto del progetto, le skill e le connessioni.',
            ],
            'Comandi come <code>/run</code>, <code>/ask</code> e <code>/tasks</code> ti danno il controllo manuale.',
          ],
        },
      },
    },
    organizations: {
      title: 'Organizzazioni',
      summary: 'Un’organizzazione permette alle persone di lavorare su progetti condivisi. Entrarci non condivide nulla finché non le colleghi una cartella.',
      sections: {
        label: {
          title: 'Un’etichetta su una cartella',
          blocks: [
            'Un’organizzazione è un’etichetta che metti su una cartella. Una cartella appartiene a una sola organizzazione oppure resta <strong>Private</strong>.',
            'Entrare in un’organizzazione non condivide le tue cartelle né questo Mac. Per condividere una cartella, apri il menu del progetto e scegli <strong>Connect to organization</strong>.',
            'All’organizzazione vanno solo le nuove conversazioni di una cartella collegata. Le conversazioni precedenti restano sul tuo Mac.',
            'Per crearne una, apri <strong>Settings → Organizations</strong> e scegli <strong>Create organization</strong>.',
          ],
        },
        private: {
          title: 'Attività private',
          blocks: [
            'Una nuova attività in una cartella collegata ha l’interruttore <strong>Private task</strong>. Se lo attivi, l’attività resta su questo Mac. L’organizzazione non la vede.',
            'Un’attività privata gira sempre su questo Mac.',
          ],
        },
        roles: {
          title: 'Ruoli e accessi',
          blocks: [
            'Ogni persona in un’organizzazione è <strong>Owner</strong>, <strong>Admin</strong> o <strong>Member</strong>. I titolari e gli amministratori invitano le persone e scelgono quali team arrivano a ciascun progetto.',
            'L’accesso a un team ha quattro livelli:',
            [
              '<strong>None</strong>: il team per loro è nascosto.',
              '<strong>View</strong>: leggono la conversazione e i risultati, ma non possono scrivere.',
              '<strong>Chat</strong>: leggono e scrivono nel canale del team.',
              '<strong>Manage</strong>: possono anche modificare il team e decidere chi vi ha accesso.',
            ],
            'I titolari e gli amministratori ricevono l’accesso con il loro ruolo. Un’organizzazione deve avere almeno un titolare, quindi l’ultimo titolare cede la proprietà prima di uscire.',
          ],
        },
        invite: {
          title: 'Invitare persone',
          blocks: [
            'Invita una persona via email oppure dalle un codice di invito. Il codice ha 8 caratteri ed è disponibile anche come link e come codice QR. Vale 7 giorni.',
            'La persona inserisce il codice o il link in <strong>Settings → Organizations</strong>. Per entrare serve un account RigOne, e l’invito resta in attesa mentre la persona esegue l’accesso.',
            'Un codice già usato, revocato o scaduto non funziona più. Chiedine uno nuovo a un amministratore.',
          ],
        },
        domains: {
          title: 'Entrare tramite il dominio email',
          blocks: [
            'In <strong>Email domains</strong> un’organizzazione può aggiungere un dominio come example.com. RigOne ti dà un record TXT da aggiungere dove gestisci il dominio, poi lo verifica.',
            'Chi ha un indirizzo verificato su quel dominio vede una proposta per entrare. Entrare non condivide mai le sue cartelle né il suo Mac.',
            'Un dominio può essere verificato da una sola organizzazione.',
          ],
        },
      },
    },
    computers: {
      title: 'Computer e stazioni',
      summary: 'Un’attività gira su questo Mac, a meno che tu non la invii a un altro computer della tua organizzazione. Prima di partire mostra dove gira e chi paga.',
      sections: {
        where: {
          title: 'Dove gira un’attività',
          blocks: [
            'Una nuova attività gira su <strong>This Mac</strong>. In una cartella collegata a un’organizzazione puoi anche scegliere <strong>Automatic</strong>, così il computer lo sceglie l’organizzazione, oppure un computer per nome.',
            'Per inviare un’attività a un altro computer, scegli <strong>One agent</strong>.',
            'Puoi anche richiedere un sistema: macOS, Linux o Windows.',
          ],
        },
        paid: {
          title: 'Chi paga',
          blocks: [
            'Prima che un’attività parta, mostra <strong>Runs on</strong> e <strong>Paid by</strong>. L’attività la eseguono le app di agenti del computer che fa il lavoro, quindi <strong>Paid by</strong> indica di chi sono gli account che pagano: di una persona o di una chiave dell’organizzazione.',
          ],
        },
        stations: {
          title: 'Stazioni',
          blocks: [
            'Una stazione è un computer che prende attività dall’organizzazione: un Mac condiviso, o una macchina senza schermo che esegue <code>rig-server</code>.',
            'Una stazione lavora sul branch di cui è stato fatto push: clona il repository o ne scarica le modifiche. Le modifiche di cui non hai fatto push non arrivano mai a una stazione. RigOne ti chiede di fare push del branch o di tenere l’attività su questo Mac.',
            'Su una stazione, accedi a RigOne, GitHub e alle app di agenti con account destinati al lavoro dell’organizzazione, non con i tuoi account personali.',
            'Per condividere un Mac, apri <strong>Computers</strong> e scegli un livello in <strong>Share this Mac</strong>: <strong>Don’t share this Mac</strong>, <strong>Only my teams</strong>, <strong>My teams in this organization</strong> o <strong>Organization work</strong>. Imposti anche gli orari, il limite di spesa, di chi è il piano che paga e se il Mac accetta lavoro solo quando è collegato alla corrente.',
            'Un utente macOS separato, solo per RigOne, tiene i tuoi file, le password e gli accessi lontani dai passi del team. È un consiglio, non un requisito.',
          ],
        },
        logs: {
          title: 'Che cosa vede l’organizzazione',
          blocks: [
            'Il log dei passi resta sul computer che ha fatto il lavoro. L’organizzazione vede i messaggi, le domande, l’avanzamento e il risultato.',
          ],
        },
        add: {
          title: 'Aggiungere un computer',
          blocks: [
            'In <strong>Settings → Organizations</strong> apri l’organizzazione, poi <strong>Computers → Add a computer</strong>. Ci sono tre scelte: <strong>On this computer</strong>, <strong>On another computer (command)</strong> e <strong>Server from MonoOne</strong>.',
            '<strong>On another computer (command)</strong> prepara un comando per <code>rig-server</code>, cioè RigOne senza finestra, su Ubuntu o in Docker. Lo crea un titolare o un amministratore. Il comando funziona una sola volta e scade presto; se scade, creane uno nuovo.',
            'Su quel computer, accedi a <code>rig-server</code> con un account separato che entrerà nell’organizzazione. Incolla il comando in un terminale Bash privato con la cronologia disattivata, poi avvia <code>rig-server</code>. Il computer compare quindi nell’elenco.',
          ],
        },
        offline: {
          title: 'Quando un computer non è più disponibile',
          blocks: [
            'Se un computer che esegue un’attività va in stop, smette di rispondere, oppure RigOne su quel computer si chiude o si aggiorna, RigOne può spostare il lavoro su un altro computer dell’organizzazione. L’attività indica allora da quale computer arriva il lavoro e perché.',
            '<strong>Computers</strong> mostra ogni computer come <strong>Working</strong>, <strong>Idle</strong>, <strong>Leaving</strong>, <strong>Asleep</strong> o <strong>Offline</strong>. Se chiudi il coperchio di un Mac alimentato a batteria, il Mac va offline.',
          ],
        },
      },
    },
    servers: {
      title: 'Server di MonoOne',
      summary: 'Un server di MonoOne è una macchina separata per una sola organizzazione. Funziona come qualsiasi altro computer dell’organizzazione.',
      sections: {
        machine: {
          title: 'La macchina',
          blocks: [
            'Ogni organizzazione riceve una propria macchina virtuale su Amazon Web Services, nella regione di Stoccolma (eu-north-1). Compare in <strong>Computers</strong> quando è pronta.',
            'I piani si distinguono per le dimensioni della macchina e del disco:',
            [
              '<strong>{planStart}</strong>: {specsStart}, {priceStart} al mese.',
              '<strong>{planBusiness}</strong>: {specsBusiness}, {priceBusiness} al mese.',
              '<strong>{planPro}</strong>: {specsPro}, {pricePro} al mese.',
            ],
            'I prezzi sono IVA esclusa. Con la fatturazione annuale si paga {discount} in meno.',
          ],
        },
        sleep: {
          title: 'Stop e riattivazione',
          blocks: [
            'Il server va in stop dopo {idle} minuti senza lavoro e si riattiva quando l’organizzazione gli invia un’attività.',
          ],
        },
        ai: {
          title: 'Chi paga che cosa',
          blocks: [
            'MonoOne paga la macchina. Tu paghi i modelli di IA che usano gli agenti sul server, direttamente ai loro fornitori, con i tuoi account.',
            'Sul server puoi accedere con un abbonamento del fornitore o usare una chiave API. Per il lavoro che si svolge senza di te consigliamo una chiave API, se il fornitore la offre.',
          ],
        },
        buy: {
          title: 'Acquistare un server',
          blocks: [
            'Il titolare dell’organizzazione acquista un server in RigOne, in <strong>Add a computer → Server from MonoOne</strong> o con <strong>{openApp}</strong> nella <a href="{pricing}">pagina dei prezzi</a>. Il pagamento avviene tramite Stripe.',
            'Un server funziona con Free o Team. È un abbonamento separato.',
            'Con l’acquisto accetti le <a href="{terms}">condizioni dei servizi a pagamento</a> e l’<a href="{dpa}">accordo sul trattamento dei dati</a>. MonoOne tratta i dati dell’organizzazione sul server per tuo conto.',
          ],
        },
        end: {
          title: 'Quando il piano termina',
          blocks: [
            'Prima che il servizio termini, puoi scaricare i dati dal server. Al termine, MonoOne elimina il server insieme al suo disco ed elimina i backup alla scadenza del loro periodo di conservazione. Se lo chiedi, MonoOne conferma l’eliminazione.',
          ],
        },
      },
    },
    engines: {
      title: 'Motori e modelli locali',
      summary: 'RigOne avvia gli agenti di programmazione che installi e a cui accedi personalmente: Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI e agenti ACP.',
      sections: {
        apps: {
          title: 'App di agenti',
          blocks: [
            'RigOne funziona con Claude Code, Codex, OpenCode, Gemini CLI e Antigravity CLI. Installa quelli che vuoi ed esegui l’accesso a ciascuno in un terminale. Ogni esecuzione usa il tuo piano o la tua chiave presso quel fornitore.',
            'Attiva o disattiva ciascuno in <strong>Settings → Agent apps</strong>. Se RigOne non ne trova uno, installalo, poi premi <strong>Retry</strong> nella barra laterale.',
          ],
        },
        acp: {
          title: 'Agenti ACP',
          blocks: [
            'Funzionano anche altri agenti di programmazione che usano l’Agent Client Protocol (ACP). Attivali in <strong>Settings → ACP agents</strong>. RigOne cerca quelli installati su questo Mac, e <strong>Custom ACP agent</strong> aggiunge i tuoi.',
            'Gli agenti ACP non hanno i controlli dei comandi di RigOne. A proteggere i tuoi file sono invece le loro copie di lavoro e le richieste di approvazione che vedi.',
          ],
        },
        local: {
          title: 'Modelli locali',
          blocks: [
            'Ollama e LM Studio non sono motori a sé. Mettono a disposizione modelli sul tuo Mac, e un motore li usa.',
            'Scegli un modello di questo Mac nell’elenco dei modelli di un agente. Claude Code non può eseguire un modello di questo Mac; per farlo usa Codex.',
            'Un modello su questo Mac si raggiunge su localhost, 127.0.0.1 o [::1] con un numero di porta. Di solito Ollama è in ascolto su <code>http://127.0.0.1:11434</code>, LM Studio su <code>http://127.0.0.1:1234</code>.',
          ],
        },
        missing: {
          title: 'Un motore che manca su un altro computer',
          blocks: [
            'Ogni computer ha le proprie app di agenti. Su un computer che non ha quella di cui un agente ha bisogno, l’agente compare come <strong>not on this computer</strong>. Installa l’app su quel computer o esegui l’accesso, oppure scegline un’altra.',
          ],
        },
      },
    },
    routines: {
      title: 'Routine e webhook',
      summary: 'Una routine di team invia un messaggio o crea un’attività nel momento che scegli. Con un indirizzo pubblico, anche i servizi su internet possono avviarla.',
      sections: {
        routine: {
          title: 'Routine',
          blocks: [
            'Una routine appartiene a un team. Invia un messaggio o crea un’attività nel momento che scegli: ogni qualche minuto, ogni ora, ogni giorno, nei giorni feriali, ogni settimana o con una riga cron.',
            'Apri le routine del team e scegli <strong>Add routine</strong>.',
          ],
        },
        address: {
          title: 'Un indirizzo pubblico',
          blocks: [
            'La routine di un team in un’organizzazione può avere un indirizzo pubblico. Scegli <strong>Turn on public address</strong>. I servizi su internet possono quindi avviare la routine con una richiesta POST firmata.',
            '<strong>Turn off</strong> lo disattiva: i servizi non possono più avviare la routine da internet.',
          ],
        },
        signature: {
          title: 'Richieste firmate',
          blocks: [
            'Dai l’indirizzo e il segreto di firma al servizio che invia le richieste. Ogni routine ha il proprio segreto. Il servizio firma le richieste secondo Standard Webhooks, e RigOne rifiuta una richiesta con una firma sbagliata.',
            '<strong>Make new secret</strong> sostituisce il segreto. Quello attuale smette subito di funzionare.',
          ],
        },
        waiting: {
          title: 'Quando il computer è in stop',
          blocks: [
            'La routine gira su un computer dell’organizzazione. Quando quel computer è in stop, la richiesta lo aspetta.',
          ],
        },
        requests: {
          title: 'Richieste recenti',
          blocks: [
            '<strong>Recent requests</strong> elenca che cosa è arrivato e com’è andata: <strong>Waits for this computer</strong>, <strong>Started the routine</strong>, <strong>Refused</strong> o <strong>Did not work</strong>.',
            '<strong>Send again</strong> consegna di nuovo una richiesta.',
          ],
        },
      },
    },
    chrome: {
      title: 'Pannello di Chrome e plugin',
      summary: 'L’estensione RigOne permette agli agenti di lavorare nelle schede di Chrome che condividi e a te di chattare con loro dal pannello laterale. I plugin aggiungono solo le parti che vuoi.',
      sections: {
        panel: {
          title: 'L’estensione per Chrome',
          blocks: [
            'Aggiungi l’estensione RigOne al profilo di Chrome che usi per lavoro, poi collegala in <strong>Settings → Chrome</strong>.',
            'Gli agenti lavorano solo nelle schede che condividi o che lasci aprire a loro, con i tuoi accessi. RigOne ti chiede conferma prima di lavorare su un nuovo sito, e puoi riprenderti una scheda in qualsiasi momento. Non digita password, codici o numeri di carta.',
            'Che cosa fa l’estensione con i dati: la sua <a href="{chromePrivacy}">informativa sulla privacy</a> (in inglese).',
          ],
        },
        chat: {
          title: 'Chat nel pannello laterale',
          blocks: [
            'Apri il pannello di RigOne dalla barra degli strumenti di Chrome. In <strong>Chat</strong> scegli una cartella e un agente, poi scrivi il tuo messaggio. <strong>Attach current tab</strong> dà all’agente la pagina in cui ti trovi.',
            'Una chat è una <strong>Private chat</strong> o una <strong>Organization task</strong>. Quando l’agente mostra una richiesta, rispondi prima di inviare il messaggio successivo.',
          ],
        },
        plugins: {
          title: 'Plugin',
          blocks: [
            'I plugin si trovano in <strong>Settings → Plugins</strong>, con le schede <strong>Installed</strong> e <strong>Store</strong>. I pacchetti dello store sono firmati, e la modifica ha effetto dopo il riavvio di RigOne.',
            'Quali plugin esistono: la <a href="{plugins}">pagina dei plugin</a>. Il toolkit per chi scrive plugin è distribuito con licenza MIT, vedi <a href="{license}">Licenza</a>.',
          ],
        },
      },
    },
    billing: {
      title: 'Piani e fatturazione',
      summary: 'RigOne è gratuito. Un’organizzazione paga solo per avere più persone o per un server di MonoOne.',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            'L’app è gratuita, anche per lavoro. Un’organizzazione con il piano Free può avere fino a {freeSeats} persone.',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team costa {priceTeam} per persona al mese. Scegli tu il numero di posti a pagamento.',
            'Con la fatturazione annuale, ogni piano a pagamento costa {discount} in meno: Team costa allora {priceTeamYear} per persona al mese.',
          ],
        },
        servers: {
          title: 'Server',
          blocks: [
            '{planStart} costa {priceStart}, {planBusiness} {priceBusiness} e {planPro} {pricePro} al mese. Che cosa include ciascuno: <a href="{servers}">Server di MonoOne</a>.',
          ],
        },
        tax: {
          title: 'Prezzi e IVA',
          blocks: [
            'I prezzi sono in euro, IVA esclusa. Stripe Tax calcola l’imposta in base ai tuoi dati di fatturazione e verifica le partite IVA dell’UE tramite VIES. Vedi il totale prima di pagare.',
            'Il titolare dell’organizzazione paga con Stripe in RigOne e trova le fatture nel portale di fatturazione Stripe.',
          ],
        },
        cancel: {
          title: 'Annullare l’abbonamento',
          blocks: [
            'Annulla in RigOne prima del rinnovo. Mantieni l’accesso fino alla fine del periodo pagato. Team e un server si annullano separatamente.',
            'Tutti i piani a confronto: <a href="{pricing}">Prezzi</a>.',
          ],
        },
      },
    },
    license: {
      title: 'Licenza',
      summary: 'RigOne è gratuito, anche per lavoro. Le versioni pubblicate con licenza AGPL-3.0 restano soggette a quella licenza; l’EULA si applica dalla prima versione con una schermata di accettazione.',
      sections: {
        free: {
          title: 'Gratuito, anche per lavoro',
          blocks: [
            'Puoi usare RigOne senza pagare, privatamente, in un’azienda e nel lavoro per i clienti. Paghi i tuoi fornitori di IA, e MonoOne solo se scegli Team o un server.',
          ],
        },
        agpl: {
          title: 'Versioni con licenza AGPL-3.0',
          blocks: [
            'Ogni versione precedente alla prima che, al primo avvio, ti chiede di accettare la licenza in una schermata è stata pubblicata con licenza GNU AGPL-3.0. Quelle versioni restano soggette alla AGPL-3.0, con i diritti che concede, compreso il diritto al loro codice sorgente.',
          ],
        },
        eula: {
          title: 'L’EULA',
          blocks: [
            'Dalla prima versione con una schermata di accettazione si applica il <a href="{eula}">contratto di licenza (EULA)</a> e il codice sorgente è chiuso. Lo accetti quando apri quella versione per la prima volta.',
            'I servizi a pagamento sono regolati dalle <a href="{terms}">condizioni dei servizi a pagamento</a>.',
          ],
        },
        mit: {
          title: 'Toolkit per i plugin',
          blocks: [
            'Il toolkit per chi scrive plugin (SDK) e i plugin di esempio sono distribuiti con licenza MIT. L’EULA non li copre.',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: 'Note legali',
    documentsLabel: 'Documenti legali',
    onThisPage: 'In questa pagina',
    updated: 'Ultimo aggiornamento',
    version: 'Versione {version}',
    bindingHtml: 'Questa traduzione ha valore informativo. Fa fede la <a href="{polish}">versione polacca</a>.',
    bindingSelf: 'Questa versione fa fede.',
    extensionPrivacy: 'Privacy di RigOne for Chrome',
    controller: {
      role: {
        eula: 'Licenziante',
        terms: 'Fornitore',
        privacy: 'Titolare del trattamento',
        dpa: 'Responsabile del trattamento',
      },
      entity: '{name}, imprenditore individuale che opera con la ditta “{firm}” (marchio {brand})',
      address: 'Indirizzo',
      country: 'Polonia',
    },
    documents: {
      eula: { short: 'Contratto di licenza (EULA)' },
      terms: { short: 'Condizioni dei servizi a pagamento' },
      privacy: { short: 'Informativa sulla privacy' },
      dpa: { short: 'Accordo sul trattamento dei dati (DPA)' },
    },
    eula: {
      title: 'Contratto di licenza (EULA) — RigOne',
      description: 'Le condizioni alle quali puoi usare gratuitamente l’app RigOne per macOS, anche al lavoro: ambito della licenza, versioni AGPL, telemetria, responsabilità e legge applicabile.',
      breadcrumb: 'Contratto di licenza',
      heading: 'Contratto di licenza con l’utente finale (EULA)',
      lead: 'Questo contratto stabilisce le condizioni alle quali puoi usare l’app RigOne per macOS. RigOne è gratuito, anche per lavorare in un’azienda e per i clienti. Al primo avvio di una versione soggetta al contratto, lo accetti con un clic nella schermata di accettazione.',
      sections: {
        scope: {
          title: 'Parti e oggetto del contratto',
          blocks: [
            'Il contratto è concluso tra il licenziante indicato sopra, che pubblica RigOne con il marchio MonoOne (“MonoOne”, “noi”), e la persona o l’azienda che installa o apre RigOne (“tu”). Se lo accetti per conto di un’azienda o di un’altra organizzazione, dichiari di poterla rappresentare a questo fine.',
            'Il contratto riguarda l’app RigOne per macOS con i suoi aggiornamenti, la documentazione e i plugin inclusi nell’app (il “Programma”). Il Programma è un contenuto digitale ai sensi della legge polacca sui diritti dei consumatori, cioè dati prodotti e forniti in formato digitale. Le funzioni di un account MonoOne sono servizi digitali; le descrive il punto 6.',
            'Concludi il contratto facendo clic su <strong>Accept</strong> nella finestra che RigOne mostra la prima volta che lo apri. La finestra rimanda al testo completo del contratto, che si trova anche in questa pagina e che puoi salvare o stampare in qualsiasi momento.',
          ],
        },
        versions: {
          title: 'Versioni con licenza AGPL e versioni con questo contratto',
          blocks: [
            'Tutte le versioni di RigOne precedenti alla prima che, al primo avvio, richiede di accettare questo contratto tramite una schermata sono state pubblicate con la licenza GNU Affero General Public License versione 3 (AGPL-3.0). Queste versioni restano soggette ad AGPL-3.0, anche dopo la pubblicazione di versioni più recenti, insieme ai diritti che quella licenza dà a chi le riceve, compreso il diritto al codice sorgente di queste versioni.',
            'Questo contratto si applica dalla prima versione che, al primo avvio, richiede di accettarlo tramite una schermata. Accettandolo, usi una tale versione alle condizioni di questo contratto. Ciò non modifica i tuoi diritti sulle copie delle versioni pubblicate con AGPL-3.0.',
            'Gli strumenti per gli autori di plugin (SDK) e i plugin di esempio sono messi a disposizione con la licenza MIT, il cui testo li accompagna. Questo contratto non li riguarda.',
          ],
        },
        license: {
          title: 'Licenza',
          blocks: [
            'Ti concediamo una licenza non esclusiva e gratuita per usare il Programma, senza limiti territoriali, per la durata del contratto (punto 12). La licenza comprende l’uso privato e commerciale, anche in un’azienda e nel lavoro per i clienti.',
            'In base alla licenza puoi:',
            [
              'scaricare il Programma dalle fonti indicate su questo sito e installarlo su un numero qualsiasi di Mac usati da te o dalla tua organizzazione;',
              'avviare, visualizzare e usare il Programma, compresa la sua riproduzione permanente o temporanea nella misura in cui il suo uso lo richiede (art. 74, comma 4, punto 1, della legge polacca sul diritto d’autore e sui diritti connessi);',
              'fare una copia di backup se è necessaria per usare il Programma (art. 75, comma 2, punto 1, della stessa legge).',
            ],
            'La licenza non è trasferibile e non comprende il diritto di concedere sublicenze. Ogni persona della tua organizzazione che usa il Programma accetta questo contratto a proprio nome la prima volta che lo apre.',
            'Tutti i diritti che il contratto non concede espressamente restano a noi. La licenza non comprende i nomi e i marchi RigOne, MonoOne e IndexOne.',
          ],
        },
        limits: {
          title: 'Che cosa la licenza non comprende',
          blocks: [
            'Senza il nostro consenso non puoi:',
            [
              'decompilare, disassemblare o ricostruire in altro modo il codice sorgente del Programma, fatto salvo il paragrafo seguente;',
              'tradurre, adattare o modificare il Programma, compreso rimuovere o aggirare la sua firma e le sue protezioni;',
              'distribuire, noleggiare o prestare il Programma o sue copie; puoi invece condividere un link a questo sito, da cui ognuno scarica il Programma da sé;',
              'rimuovere o modificare le indicazioni su diritto d’autore, licenze e autori;',
              'usare il Programma in modo illecito o in modo che violi i diritti altrui.',
            ],
            'Queste limitazioni non si applicano agli atti che la legge polacca sul diritto d’autore e sui diritti connessi consente senza il consenso del titolare dei diritti. In particolare, mantieni il diritto di osservare, studiare e testare il funzionamento del Programma per comprenderne le idee e i principi, e di riprodurre il codice o tradurne la forma quando ciò è necessario per ottenere l’interoperabilità di un programma creato autonomamente, alle condizioni dell’art. 75, commi 2 e 3, della stessa legge. Le clausole contrarie a queste norme sono nulle (art. 76).',
            'Le limitazioni non si applicano neppure ai componenti open source, soggetti alle proprie licenze (punto 5).',
          ],
        },
        components: {
          title: 'Componenti di terzi, app degli agenti e modelli',
          blocks: [
            'Il Programma contiene componenti open source. Ognuno è soggetto alla propria licenza, e l’elenco dei componenti con i testi delle licenze accompagna il Programma. Se la licenza di un componente ti dà diritti più ampi di questo contratto, per quel componente si applica la sua licenza.',
            'RigOne avvia app degli agenti come Claude Code, Codex, OpenCode o Gemini CLI e si collega ai fornitori di modelli e ai servizi che scegli tu. Li installi, vi accedi e li paghi in base ai tuoi contratti con i rispettivi fornitori. Questo contratto non ti dà alcun diritto su di essi, e non siamo responsabili del loro funzionamento, della loro disponibilità né dei loro costi.',
          ],
        },
        services: {
          title: 'Account MonoOne, servizi a pagamento e dati personali',
          blocks: [
            'Il Programma funziona senza account. Boards, organizzazioni, progetti di team, condivisione e Remote access richiedono un account MonoOne. Queste funzioni sono servizi digitali che forniamo gratuitamente alle condizioni di questo contratto.',
            'I servizi a pagamento, come il piano Team e i server di MonoOne, sono forniti in base alle <a href="{terms}">condizioni dei servizi a pagamento</a>. Quando usi un server di MonoOne, trattiamo i dati della tua organizzazione come responsabile del trattamento in base all’<a href="{dpa}">accordo sul trattamento dei dati</a>.',
            'Come trattiamo i dati personali è descritto nell’<a href="{privacy}">informativa sulla privacy</a>.',
          ],
        },
        content: {
          title: 'Il tuo codice e i tuoi file',
          blocks: [
            'Non acquisiamo alcun diritto sul codice, sui file o su altri contenuti su cui lavori in RigOne, né sui risultati del lavoro degli agenti. Il Programma funziona sul tuo Mac, nelle cartelle che apri.',
            'Gli agenti possono creare, modificare ed eliminare file ed eseguire comandi nelle tue cartelle. RigOne mostra queste modifiche perché tu le controlli, ma sei tu a decidere che cosa accetti e che cosa pubblichi. Prima che gli agenti lavorino su dati importanti, fanne una copia di backup.',
          ],
        },
        telemetry: {
          title: 'Telemetria',
          blocks: [
            'Il Programma non invia telemetria, analisi statistiche né rapporti sugli arresti anomali, né a noi né ad altri. Le connessioni che il Programma stabilisce, per esempio per scaricare gli aggiornamenti e l’elenco dei plugin o per fornire le funzioni dell’account, sono descritte nell’<a href="{privacy}">informativa sulla privacy</a>.',
            'Se un giorno il Programma dovesse raccogliere dati di utilizzo, descriveremo prima, in una nuova versione di questo contratto e dell’informativa sulla privacy, quali dati raccoglie, quando e per quale finalità. La raccolta avverrà solo con il tuo consenso, e potrai disattivarla in qualsiasi momento nelle impostazioni dell’app.',
          ],
        },
        updates: {
          title: 'Aggiornamenti',
          blocks: [
            'Pubblichiamo gli aggiornamenti nelle release di questo sito su GitHub, e RigOne li scarica da lì (Settings → About). Le note di rilascio su questo sito descrivono che cosa cambia ogni versione.',
            'Se sei un consumatore, ti informiamo degli aggiornamenti, compresi quelli di sicurezza, necessari a mantenere il Programma conforme al contratto, e delle conseguenze della loro mancata installazione. Non rispondiamo di un difetto di conformità che derivi unicamente dal fatto che non installi un tale aggiornamento entro un tempo ragionevole (art. 43k, commi 3 e 4, della legge polacca sui diritti dei consumatori).',
          ],
        },
        warranty: {
          title: 'Nessuna garanzia',
          blocks: [
            'Il Programma è gratuito e lo mettiamo a disposizione così com’è. Nella misura consentita dalla legge, non garantiamo che funzioni senza interruzioni o errori, che soddisfi le tue aspettative o che funzioni con ogni app degli agenti e ogni modello.',
            'Se sei un consumatore o un imprenditore individuale con i diritti del consumatore, mantieni tutti i diritti che non possono essere esclusi per contratto, in particolare quelli previsti dal capo 5b della legge polacca sui diritti dei consumatori sulla conformità al contratto dei contenuti digitali e dei servizi digitali. Le clausole meno favorevoli per te rispetto alla legge non ti vincolano (art. 7 della stessa legge).',
          ],
        },
        liability: {
          title: 'Responsabilità',
          blocks: [
            'Non rispondiamo dei danni derivanti dall’uso del Programma o dall’impossibilità di usarlo, compresa la perdita di dati, di codice o di profitti e gli effetti delle azioni degli agenti e dei comandi che approvi, salvo che il danno sia stato causato da noi intenzionalmente.',
            'Questa limitazione non si applica ai danni alla persona, alla responsabilità verso un consumatore o un imprenditore individuale con i diritti del consumatore che la legge non consente di escludere o di limitare in modo sostanziale (art. 385³, punti 1 e 2, e art. 385⁵ del codice civile polacco), né agli altri casi in cui la legge vieta di limitare la responsabilità.',
          ],
        },
        term: {
          title: 'Durata e cessazione',
          blocks: [
            'Il contratto è a tempo indeterminato. Puoi farlo cessare in qualsiasi momento rimuovendo il Programma da tutti i tuoi computer.',
            'Possiamo recedere dal contratto per giusta causa, in particolare per una grave violazione del punto 4, con un preavviso di 30 giorni.',
            'Quando il contratto cessa, smetti di usare il Programma ed elimini le sue copie. I file che il Programma ha salvato sul tuo Mac ti appartengono e restano. La cessazione del contratto non incide sui tuoi diritti sulle versioni pubblicate con AGPL-3.0.',
          ],
        },
        changes: {
          title: 'Versioni del contratto e modifiche al Programma',
          blocks: [
            'La versione e la data dell’ultima modifica del contratto sono in cima a questa pagina. Quando pubblichiamo una nuova versione, RigOne ti chiede di accettarla la prima volta che apri la versione del Programma a cui si applica. Se non la accetti, puoi continuare a usare la versione installata alle condizioni precedenti.',
            'Possiamo modificare il Programma e le funzioni gratuite dell’account per i seguenti motivi legittimi:',
            [
              'per mantenerne la sicurezza o correggere un errore;',
              'per adeguarli alle modifiche della legge, di macOS o dei servizi con cui funzionano, comprese le app degli agenti e i fornitori di modelli;',
              'per svilupparli aggiungendo, modificando o ritirando funzioni.',
            ],
            'Una modifica non ti costa nulla, e la annunciamo nelle note di rilascio. Se sei un consumatore e una modifica incide in modo sostanziale e negativo sul tuo accesso a un servizio digitale o sul suo uso, ti informeremo in anticipo, e hai i diritti previsti dall’art. 43q della legge polacca sui diritti dei consumatori.',
          ],
        },
        law: {
          title: 'Legge applicabile e controversie',
          blocks: [
            'Il contratto è regolato dalla legge polacca. Se sei un consumatore con residenza abituale in un altro Paese, la scelta della legge polacca non ti priva della protezione delle norme imperative della legge di quel Paese (art. 6, par. 2, del regolamento Roma I).',
            'Le controversie con le imprese sono decise dal tribunale competente per la sede del licenziante a Człuchów. Ciò non vale per i consumatori né per gli imprenditori individuali con i diritti del consumatore: le loro controversie sono decise dal tribunale competente secondo la legge, e un consumatore di un altro Paese dell’Unione europea può citarci anche davanti ai tribunali del luogo in cui vive (art. 18 del regolamento Bruxelles I bis).',
            'Un consumatore può anche ricorrere a procedure extragiudiziali di risoluzione delle controversie. L’Ufficio polacco per la concorrenza e la tutela dei consumatori elenca gli enti che aiutano in questo su <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Il contratto è redatto in polacco e fa fede quella versione. Le altre versioni linguistiche sono traduzioni a scopo informativo.',
          ],
        },
        contact: {
          title: 'Contatti',
          blocks: [
            'Per le questioni relative a questo contratto, scrivi all’indirizzo postale del licenziante indicato in cima a questa pagina.',
            'Le domande che non contengono dati personali e le segnalazioni di errori possono andare nel <a href="{issues}">sistema pubblico di segnalazioni</a>. Non pubblicare lì dati personali, dati dell’account né segreti.',
          ],
        },
      },
    },
    terms: {
      title: 'Condizioni dei servizi a pagamento — RigOne',
      description: 'Le regole del piano Team e dei server di MonoOne: piani, pagamenti, durata e rinnovo, disdetta, rimborsi, diritto di recesso e reclami.',
      breadcrumb: 'Condizioni dei servizi a pagamento',
      heading: 'Condizioni dei servizi a pagamento',
      lead: 'Queste condizioni stabiliscono le regole dei servizi a pagamento di RigOne: il piano Team e i server di MonoOne. Descrivono i piani, i pagamenti, la durata e il rinnovo, la disdetta, i rimborsi, il diritto di recesso e i reclami. I servizi a pagamento non sono ancora in vendita.',
      sections: {
        scope: {
          title: 'Fornitore e ambito',
          blocks: [
            'I servizi a pagamento sono forniti dal fornitore indicato sopra, che pubblica RigOne con il marchio MonoOne (“MonoOne”, “noi”). Queste condizioni stabiliscono le regole per la fornitura di questi servizi per via elettronica e fanno parte del contratto che concludi con noi (“tu”, il “Cliente”).',
            'L’app RigOne è gratuita. Il <a href="{eula}">contratto di licenza (EULA)</a> si applica dalla prima versione con schermata di accettazione. Queste condizioni non modificano il contratto. Il trattamento dei dati personali è descritto nell’<a href="{privacy}">informativa sulla privacy</a>, e il trattamento dei dati delle organizzazioni sui server di MonoOne nell’<a href="{dpa}">accordo sul trattamento dei dati</a>.',
            'I servizi a pagamento non sono ancora in vendita. Fino al loro lancio, queste condizioni hanno scopo informativo e non costituiscono un’offerta. Prima di concludere un contratto le vedrai di nuovo e accetterai la versione in vigore in quel momento.',
          ],
        },
        definitions: {
          title: 'Definizioni',
          blocks: [
            [
              '<strong>Consumatore</strong> — una persona fisica che conclude con noi un contratto non direttamente collegato alla propria attività imprenditoriale o professionale;',
              '<strong>Imprenditore individuale con i diritti del consumatore</strong> — una persona fisica che conclude un contratto direttamente collegato alla propria attività imprenditoriale, quando dal contratto risulta che esso non ha per lei carattere professionale (art. 7aa della legge polacca sui diritti dei consumatori, art. 385⁵ del codice civile polacco); ha i diritti descritti ai punti 10 e 11;',
              '<strong>Organizzazione</strong> — l’organizzazione in RigOne per cui il Cliente acquista il servizio, insieme ai suoi membri;',
              '<strong>Contenuto digitale</strong> — dati prodotti e forniti in formato digitale (art. 2, punto 5, della legge polacca sui diritti dei consumatori);',
              '<strong>Servizio digitale</strong> — un servizio che consente di creare, trattare, conservare dati in formato digitale o di accedervi, di condividerli o di interagire con essi in altro modo (art. 2, punto 5a, della stessa legge);',
              '<strong>Periodo di fatturazione</strong> — un mese o un anno, pagato in anticipo.',
            ],
            'I servizi a pagamento di queste condizioni sono servizi digitali forniti in modo continuativo. L’app RigOne è un contenuto digitale che forniamo gratuitamente.',
          ],
        },
        plans: {
          title: 'Piani',
          blocks: [
            'Offriamo questi piani:',
            [
              '<strong>Free</strong> — l’app RigOne e le funzioni dell’account MonoOne senza costi;',
              '<strong>Team</strong> — un piano per un’organizzazione, addebitato per ogni persona dell’organizzazione;',
              '<strong>Server Start, Server Business e Server Pro</strong> — un server di MonoOne: una macchina virtuale separata per una sola organizzazione su Amazon Web Services, nella regione di Stoccolma (eu-north-1), su cui RigOne esegue i compiti dell’organizzazione. I piani differiscono per dimensione della macchina e del disco.',
            ],
            'Il server va in sospensione dopo 5 minuti senza lavoro e si riattiva quando l’organizzazione gli invia un compito. Noi paghiamo la macchina; tu paghi i modelli di IA che gli agenti usano sul server direttamente ai loro fornitori, con i tuoi account. Sul server puoi accedere con l’abbonamento di un fornitore o usare una chiave API; consigliamo una chiave API.',
            'Mostriamo l’ambito dei piani e i loro prezzi prima dell’acquisto. I prezzi sono in euro. Ai consumatori mostriamo il prezzo IVA inclusa. Un’impresa di un altro Paese dell’Unione europea con una partita IVA UE valida riceve una fattura con inversione contabile.',
          ],
        },
        requirements: {
          title: 'Requisiti tecnici',
          blocks: [
            'Per usare i servizi a pagamento ti servono:',
            [
              'un Mac con chip Apple, macOS 13 o successivo e una versione aggiornata dell’app RigOne;',
              'un account MonoOne e una connessione a internet;',
              'un browser web per pagare nella pagina di pagamento di Stripe;',
              'account presso i fornitori delle app degli agenti o dei modelli che vuoi usare, anche su un server di MonoOne.',
            ],
            'Non puoi fornire contenuti illeciti tramite i servizi.',
          ],
        },
        order: {
          title: 'Conclusione del contratto',
          blocks: [
            'Concludi il contratto nell’app RigOne:',
            [
              'scegli un piano e un periodo di fatturazione;',
              'accetti queste condizioni e, per un server di MonoOne, anche l’accordo sul trattamento dei dati; registriamo la versione e il momento dell’accettazione;',
              'se sei un consumatore o un imprenditore individuale con i diritti del consumatore e vuoi che iniziamo a fornire il servizio prima della scadenza del termine di recesso, lo chiedi espressamente (punto 10);',
              'paghi nella pagina di pagamento di Stripe, che si apre nel tuo browser.',
            ],
            'Il contratto è concluso quando il pagamento è confermato. Inviamo la conferma del contratto, insieme a queste condizioni e a una registrazione della tua richiesta di iniziare il servizio in anticipo, all’indirizzo e-mail del tuo account MonoOne.',
            'Mettiamo a disposizione il servizio subito dopo la conclusione del contratto, salvo che il punto 10 disponga diversamente. Un server di MonoOne compare nell’elenco dei computer dell’organizzazione quando è pronto.',
          ],
        },
        payment: {
          title: 'Pagamenti e fatture',
          blocks: [
            'I pagamenti sono gestiti da Stripe (Stripe Payments Europe, Ltd., Irlanda). La pagina di pagamento mostra i metodi di pagamento disponibili. Paghi ogni periodo di fatturazione in anticipo, all’inizio del periodo.',
            'Stripe calcola l’IVA ed emette una fattura, che ricevi via e-mail. Se acquisti come impresa, inserisci nella pagina di pagamento la denominazione, l’indirizzo e la partita IVA; verifichiamo le partite IVA UE nel sistema VIES.',
            'Se il pagamento per il periodo successivo non va a buon fine, te lo comunichiamo via e-mail. Se il pagamento continua a non arrivare, possiamo sospendere il servizio a pagamento fino al pagamento. La sospensione non elimina i dati dell’organizzazione.',
          ],
        },
        renewal: {
          title: 'Durata e rinnovo',
          blocks: [
            'Paghi un piano mensilmente o annualmente. Con il pagamento annuale il prezzo mensile è più basso; mostriamo entrambi i prezzi prima dell’acquisto.',
            'Il contratto si rinnova automaticamente per un altro periodo di fatturazione della stessa durata finché non lo disdici (punto 8). L’app mostra la data e l’importo del rinnovo.',
            'Possiamo modificare il prezzo per i periodi futuri solo a causa di variazioni dei costi dell’infrastruttura, delle imposte o della legge. Annunciamo un nuovo prezzo via e-mail almeno 30 giorni prima dell’inizio del periodo a cui si applica. Se non lo accetti, puoi disdire prima del rinnovo senza costi.',
          ],
        },
        cancel: {
          title: 'Disdetta e cambio di piano',
          blocks: [
            'Puoi disdire un piano in qualsiasi momento nell’app o scrivendo all’indirizzo postale del fornitore. La disdetta ha effetto alla fine del periodo di fatturazione in corso: fino ad allora mantieni il servizio a pagamento, dopo il contratto non si rinnova e l’organizzazione passa al piano Free.',
            'Quando un piano server termina, spegniamo il server ed eliminiamo i dati che contiene secondo l’accordo sul trattamento dei dati. Prima che il piano termini, puoi scaricare ciò che ti serve.',
            'Cambi il piano o il numero di persone nell’app. Prima che tu confermi una modifica, mostriamo quando ha effetto e come cambia l’addebito.',
          ],
        },
        refunds: {
          title: 'Rimborsi',
          blocks: [
            'Dopo la disdetta non rimborsiamo la parte non utilizzata di un periodo di fatturazione pagato. Rimborsiamo invece il denaro:',
            [
              'dopo il recesso dal contratto (punto 10);',
              'dopo una riduzione del prezzo o un recesso per difetto di conformità del servizio al contratto (punto 11);',
              'quando recedi dal contratto a causa di una modifica del servizio (punto 13) o di queste condizioni (punto 15) — per la parte non utilizzata del periodo;',
              'quando smettiamo di fornire il servizio per motivi non imputabili a te — per la parte non utilizzata del periodo.',
            ],
            'Effettuiamo i rimborsi senza indebito ritardo e al più tardi entro 14 giorni, con lo stesso metodo di pagamento usato per pagare, salvo che tu accetti espressamente un altro metodo che non ti comporti costi.',
          ],
        },
        withdrawal: {
          title: 'Diritto di recesso',
          blocks: [
            'Se sei un consumatore o un imprenditore individuale con i diritti del consumatore, puoi recedere da un contratto concluso a distanza entro 14 giorni dal giorno della sua conclusione, senza indicarne il motivo e senza costi, salvo quanto descritto di seguito (artt. 27 e 28, punto 2, della legge polacca sui diritti dei consumatori).',
            'Per recedere, inviaci una dichiarazione di recesso all’indirizzo postale del fornitore indicato in cima a questa pagina. Puoi, ma non sei obbligato a, usare il modulo tipo dell’allegato n. 2 della legge polacca sui diritti dei consumatori. Per rispettare il termine basta inviare la dichiarazione prima della sua scadenza (art. 30).',
            'I servizi a pagamento sono servizi digitali. Se prima della scadenza dei 14 giorni ci chiedi espressamente di iniziare il servizio e prendi atto che perderai il diritto di recesso una volta che il servizio sarà stato interamente prestato (art. 21, comma 2), lo iniziamo subito. Se recedi dopo una tale richiesta, paghi il servizio prestato fino al recesso, in proporzione alla sua portata (art. 35). Il diritto di recesso si estingue quando il servizio è stato interamente prestato con il tuo previo consenso espresso (art. 38, comma 1, punto 1). Senza una tale richiesta, iniziamo il servizio trascorsi 14 giorni dalla conclusione del contratto.',
            'Diverso è il caso dei contenuti digitali a pagamento non forniti su un supporto materiale: il diritto di recesso si estingue quando iniziamo a fornirli con il tuo previo consenso espresso, dopo averti informato che perdi questo diritto, cosa di cui prendi atto, e dopo averti inviato una conferma (art. 38, comma 1, punto 13). L’app RigOne è gratuita, quindi questa regola non la riguarda.',
            'Il punto 9 descrive il rimborso dopo il recesso.',
          ],
        },
        conformity: {
          title: 'Conformità del servizio al contratto',
          blocks: [
            'Rispondiamo della conformità del servizio a pagamento al contratto per tutto il tempo in cui, secondo il contratto, dobbiamo fornirlo (art. 43l, comma 3, della legge polacca sui diritti dei consumatori).',
            'Se sei un consumatore o un imprenditore individuale con i diritti del consumatore e il servizio non è conforme al contratto, puoi:',
            [
              'chiedere che sia reso conforme; lo facciamo entro un tempo ragionevole, senza notevoli inconvenienti per te e a nostre spese (art. 43m);',
              'dichiarare la riduzione del prezzo o il recesso dal contratto nei casi previsti dall’art. 43n, in particolare quando non rendiamo il servizio conforme. Non puoi recedere quando il difetto di conformità è di lieve entità.',
            ],
            'Rimborsiamo l’importo dovuto dopo una riduzione del prezzo o un recesso entro 14 giorni dal ricevimento della tua dichiarazione (art. 43o, comma 6). Non addebitiamo nulla per il tempo in cui il servizio non era conforme al contratto.',
          ],
        },
        complaints: {
          title: 'Reclami',
          blocks: [
            'Invia un reclamo all’indirizzo postale del fornitore indicato in cima a questa pagina. Descrivi di che cosa si tratta e che cosa chiedi, e indica l’indirizzo e-mail del tuo account MonoOne, così che possiamo collegarlo al tuo contratto.',
            'Rispondiamo entro 14 giorni dal ricevimento del reclamo, su carta o via e-mail. Se sei un consumatore e non rispondiamo entro questo termine, il reclamo si considera accolto (art. 7a della legge polacca sui diritti dei consumatori). Applichiamo lo stesso termine di risposta a tutti i Clienti.',
          ],
        },
        changes: {
          title: 'Modifiche ai servizi',
          blocks: [
            'Possiamo modificare un servizio a pagamento, quando ciò non è necessario per mantenerlo conforme al contratto, solo per i seguenti motivi legittimi:',
            [
              'per mantenere la sicurezza del servizio o dei dati;',
              'a causa di una modifica della legge o di una decisione di un’autorità;',
              'a causa di una modifica delle condizioni o dell’offerta dei fornitori i cui servizi usiamo, in particolare Amazon Web Services e Stripe;',
              'per sviluppare il servizio aggiungendo funzioni o cambiandone il funzionamento.',
            ],
            'Una modifica non ti costa nulla, e ti informiamo di ognuna in modo chiaro (art. 43p). Se una modifica incide in modo sostanziale e negativo sul tuo accesso al servizio o sul suo uso, te lo comunichiamo via e-mail con un ragionevole anticipo. Un consumatore può allora recedere dal contratto senza preavviso entro 30 giorni dalla modifica o dalla comunicazione (art. 43q).',
          ],
        },
        use: {
          title: 'Regole d’uso',
          blocks: [
            'Quando usi i servizi a pagamento:',
            [
              'non fornisci tramite essi contenuti illeciti e non li usi per violare i diritti altrui;',
              'rispetti le condizioni dei fornitori delle app degli agenti e dei modelli che usi, anche su un server di MonoOne;',
              'proteggi i dati di accesso al tuo account e le chiavi e gli account dei fornitori che configuri;',
              'non tenti di accedere ai server, ai dati o agli account di altre organizzazioni.',
            ],
            'Se violi gravemente queste regole, ti chiederemo di smettere, e se la violazione continua possiamo recedere dal contratto con un preavviso di 14 giorni. Se una violazione minaccia direttamente la sicurezza del servizio o di altre organizzazioni, possiamo sospendere subito l’accesso nella misura necessaria e te lo comunichiamo senza ritardo.',
          ],
        },
        amendments: {
          title: 'Modifiche a queste condizioni',
          blocks: [
            'La versione e la data dell’ultima modifica di queste condizioni sono in cima a questa pagina. Possiamo modificarle per motivi validi: una modifica della legge, una modifica del servizio descritta al punto 13 o una modifica dei metodi di pagamento.',
            'Ti comunichiamo una modifica via e-mail almeno 14 giorni prima che entri in vigore. Se non la accetti, puoi recedere dal contratto prima di quella data con effetto dal giorno in cui la modifica entra in vigore, e ricevi un rimborso per la parte non utilizzata del periodo.',
          ],
        },
        disputes: {
          title: 'Legge applicabile, controversie e contatti',
          blocks: [
            'Il contratto è regolato dalla legge polacca. Un consumatore di un altro Paese mantiene la protezione delle norme imperative della legge del Paese in cui ha la residenza abituale (art. 6, par. 2, del regolamento Roma I).',
            'Le controversie con le imprese sono decise dal tribunale competente per la sede del fornitore a Człuchów. Ciò non vale per i consumatori né per gli imprenditori individuali con i diritti del consumatore: le loro controversie sono decise dal tribunale competente secondo la legge, e un consumatore di un altro Paese dell’Unione europea può citarci anche davanti ai tribunali del luogo in cui vive (art. 18 del regolamento Bruxelles I bis).',
            'Un consumatore può anche ricorrere a procedure extragiudiziali di risoluzione delle controversie. L’Ufficio polacco per la concorrenza e la tutela dei consumatori elenca gli enti che aiutano in questo su <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Per le questioni relative ai servizi a pagamento, scrivi all’indirizzo postale del fornitore indicato in cima a questa pagina. Fa fede la versione polacca di queste condizioni; le altre versioni linguistiche sono traduzioni a scopo informativo.',
          ],
        },
      },
    },
    privacy: {
      title: 'Informativa sulla privacy — RigOne',
      description: 'Quali dati trattano il sito di RigOne, l’app per Mac e un account MonoOne, dove sono conservati, chi li riceve e come esercitare i tuoi diritti secondo il GDPR.',
      breadcrumb: 'Informativa sulla privacy',
      heading: 'Informativa sulla privacy',
      lead: 'Questa informativa spiega quali dati personali vengono trattati quando visiti questo sito, usi l’app RigOne sul tuo Mac o accedi a un account MonoOne: per quale finalità, su quale base giuridica, chi li riceve, per quanto tempo sono conservati e quali diritti hai.',
      sections: {
        scope: {
          title: 'Chi è responsabile e cosa copre l’informativa',
          blocks: [
            'Il titolare del trattamento dei tuoi dati personali è l’impresa indicata sopra, che pubblica RigOne con il marchio MonoOne (“MonoOne”, “noi”). Questa informativa riguarda:',
            [
              'questo sito e le sue versioni linguistiche;',
              'l’app RigOne per macOS, comprese le funzioni che richiedono un account MonoOne: Boards, organizzazioni e progetti di team, condivisione e Remote access;',
              'i download, le note di rilascio e le segnalazioni nel repository pubblico GitHub di questo sito.',
            ],
            'L’estensione RigOne for Chrome ha una propria <a href="{extensionPrivacy}">informativa sulla privacy</a>, in inglese. Le app degli agenti, i fornitori di modelli e gli altri servizi che colleghi trattano i dati secondo le proprie condizioni (punto 4).',
          ],
        },
        website: {
          title: 'Il sito',
          blocks: [
            'Questo sito è un insieme di pagine statiche ospitate da GitHub su GitHub Pages. Quando apri una pagina, il browser invia a GitHub i normali dati della richiesta: il tuo indirizzo IP, l’indirizzo della pagina, l’ora e il tipo di browser e di dispositivo.',
            'GitHub tratta questi dati per fornire e proteggere il servizio, come descritto nel <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. GitHub Pages non ci fornisce questi log.',
            'Il sito non ha analisi statistiche, pubblicità né tracciamento. Caratteri, icone e immagini provengono dal sito stesso, quindi una visita non invia nulla ad altre aziende.',
            'Il browser conserva due impostazioni per questo sito:',
            [
              'il cookie <code>rig-one-locale</code> ricorda la tua lingua;',
              'la voce <code>rig-one-theme</code> nella memoria locale ricorda l’aspetto chiaro, scuro o di sistema.',
            ],
            'Sono necessarie per ciò che hai chiesto, quindi non richiedono consenso. Puoi cancellarle dal browser in qualsiasi momento.',
            'I download e le note di rilascio sono forniti da GitHub. Le <a href="{issues}">segnalazioni</a> sono pubbliche: ciò che scrivi lì, insieme al tuo nome utente GitHub, è visibile a tutti, quindi non pubblicare dati personali né segreti.',
          ],
        },
        app: {
          title: 'L’app RigOne sul tuo Mac',
          blocks: [
            'RigOne funziona sul tuo Mac e lavora nelle cartelle che apri. Agenti, workflow, skill, note, impostazioni, cronologia delle esecuzioni e log sono file sul tuo Mac (<a href="{files}">Files on disk</a>).',
            'I token dell’account, le chiavi dei dispositivi e le chiavi delle bacheche sono conservati nel Portachiavi di macOS. Non riceviamo nulla di tutto ciò, a meno che tu non usi una funzione descritta al punto 5.',
            'La schermata Analytics è calcolata sul tuo Mac. <strong>Copy diagnostics</strong> in Settings → About copia soltanto un rapporto negli appunti; controllalo prima di incollarlo in un luogo pubblico.',
            'La modalità vocale riconosce il parlato con il riconoscimento vocale integrato in macOS, sul tuo Mac. Il testo riconosciuto va all’app dell’agente che usi, come qualsiasi altro messaggio (punto 4).',
            'Le voci con cui parla RigOne vengono scaricate da Hugging Face, che riceve il tuo indirizzo IP durante il download.',
            'Per cancellare i dati dell’app, elimina le cartelle indicate nella documentazione. Spostare l’app nel Cestino non elimina i tuoi file.',
          ],
        },
        providers: {
          title: 'App degli agenti, fornitori di modelli e connessioni',
          blocks: [
            'RigOne avvia le app degli agenti che installi e a cui accedi, come Claude Code, Codex, OpenCode o Gemini CLI. Queste inviano ciò che leggono, compresi codice e file delle tue cartelle, ai loro fornitori di modelli con i tuoi account, esattamente come quando le esegui in un terminale. Lo stesso vale per un gateway di modelli che configuri e per i servizi che un trigger o una connessione raggiunge con la tua chiave, come Linear o Discord.',
            'Non siamo parte di questi scambi e non riceviamo questi dati. Ogni fornitore li tratta secondo le proprie condizioni e la propria informativa sulla privacy, che accetti con quel fornitore. Un modello locale, per esempio tramite Ollama, mantiene i prompt sul tuo Mac.',
          ],
        },
        account: {
          title: 'Account MonoOne, Boards, organizzazioni e Remote access',
          blocks: [
            'Boards, organizzazioni, progetti di team, condivisione e Remote access richiedono un account MonoOne; il resto di RigOne funziona senza.',
            'Che cosa condividi e chi può leggerlo:',
            [
              'ciò che aggiungi a una bacheca, a un’organizzazione o a un progetto di team è visibile ai membri di quella bacheca o organizzazione. Il server MonoOne lo conserva in chiaro, protetto da HTTPS durante la trasmissione, così che tutti i membri vedano lo stesso stato. Non è cifrato end-to-end e il server può leggerlo;',
              'i messaggi che RigOne scambia tra i Mac dei membri di un’organizzazione, e quelli tra il tuo Mac e il telefono con Remote access, possono leggerli solo quei dispositivi. Sono cifrati end-to-end: il server li inoltra e non può leggerli;',
              'la posizione di una cartella sul tuo Mac non viene mai condivisa. Prima di condividere qualsiasi cosa, RigOne sostituisce la tua cartella home con <code>~</code>, rimuove il testo che sembra un segreto e ti mostra ciò che lascerà il tuo Mac.',
            ],
            'Per queste funzioni trattiamo:',
            [
              'dati dell’account: il tuo indirizzo e-mail, un identificativo utente e i codici di accesso inviati via e-mail e, se li attivi, i codici di un’app di autenticazione e una frase di recupero;',
              'Boards: elementi, commenti, attività e chi li ha creati;',
              'organizzazioni e progetti di team: i loro nomi, i membri con i loro indirizzi e-mail e ruoli, gli inviti, le impostazioni dei progetti e le skill, gli agenti, i workflow, i materiali e le definizioni delle connessioni che condividi;',
              'i messaggi tra i Mac dei membri di un’organizzazione, che il server conserva solo fino alla consegna;',
              'Remote access: i dispositivi abbinati e i loro nomi e, se consenti le notifiche, un token per le notifiche push.',
            ],
            'La password è verificata con il protocollo OPAQUE, quindi non ci viene mai inviata.',
            'Il server MonoOne funziona su Amazon Web Services nella regione di Stoccolma (eu-north-1), nell’Unione europea.',
          ],
        },
        updates: {
          title: 'Aggiornamenti, plugin e altri download',
          blocks: [
            'Quando cerchi aggiornamenti in Settings → About, RigOne scarica le informazioni sull’aggiornamento e l’aggiornamento stesso dalle release di questo sito su GitHub. Lo store dei plugin legge il proprio elenco da questo sito, e una skill importata da GitHub viene scaricata da GitHub. Ognuna di queste richieste fornisce a GitHub il tuo indirizzo IP e i normali dati della richiesta, come sul sito (punto 2).',
          ],
        },
        telemetry: {
          title: 'Telemetria',
          blocks: [
            'RigOne non invia telemetria, analisi statistiche né rapporti sugli arresti anomali, né a noi né ad altri.',
            'Se un giorno volessimo raccogliere dati di utilizzo, lo faremo solo con il tuo consenso e dopo aver aggiornato questa informativa, e potrai disattivarlo nelle impostazioni dell’app.',
          ],
        },
        bases: {
          title: 'Finalità e basi giuridiche',
          blocks: [
            [
              'fornire le funzioni dell’account che usi (l’account, Boards, le organizzazioni, la condivisione e Remote access) e mantenere sicuro l’accesso: esecuzione di un contratto, art. 6, par. 1, lett. b) GDPR;',
              'gestire pagamenti e fatture dei servizi a pagamento: esecuzione di un contratto, art. 6, par. 1, lett. b) GDPR, e i nostri obblighi legali in materia fiscale e contabile, art. 6, par. 1, lett. c) GDPR;',
              'inviare un invito all’indirizzo e-mail inserito da un membro di un’organizzazione e mostrare i membri gli uni agli altri: il legittimo interesse dell’organizzazione e nostro a consentire ai team di lavorare insieme, art. 6, par. 1, lett. f) GDPR;',
              'fornire il sito, gli aggiornamenti e l’elenco dei plugin e proteggerli dagli abusi: il nostro legittimo interesse a un servizio funzionante e sicuro, art. 6, par. 1, lett. f) GDPR;',
              'ricordare la tua lingua e l’aspetto del sito: il nostro legittimo interesse a mostrarti la versione che hai scelto, art. 6, par. 1, lett. f) GDPR;',
              'rispondere alle richieste sui tuoi diritti e documentare come le abbiamo gestite: un obbligo legale, art. 6, par. 1, lett. c) GDPR;',
              'accertare, esercitare o difendere un diritto in sede giudiziaria: il nostro legittimo interesse, art. 6, par. 1, lett. f) GDPR.',
            ],
            'Fornirci i dati è facoltativo. Senza un account non puoi usare le funzioni del punto 5; tutto il resto funziona.',
          ],
        },
        recipients: {
          title: 'Chi riceve i dati',
          blocks: [
            'Condividiamo dati personali solo con fornitori che gestiscono parti del servizio per nostro conto, e solo nella misura in cui ne hanno bisogno:',
            [
              'Amazon Web Services: hosting del server MonoOne nella regione di Stoccolma;',
              'Cloudflare (R2): conservazione dei backup cifrati del database del server MonoOne. I backup vengono cifrati prima di lasciare il server;',
              'Resend: invio di e-mail, come codici di accesso e inviti;',
              'Apple (Apple Push Notification service) e Google (Firebase Cloud Messaging): consegna delle notifiche a un telefono abbinato. Una notifica contiene un testo fisso e generico e un link, mai i tuoi contenuti;',
              'Stripe: pagamenti, IVA e fatture dei servizi a pagamento, quando li lanceremo e ne acquisterai uno (punto 13);',
              'GitHub: hosting di questo sito, dei download, delle informazioni sugli aggiornamenti e dell’elenco dei plugin.',
            ],
            'I membri di un’organizzazione vedono ciò che condividi con essa (punto 5). Non vendiamo dati personali e non li usiamo per la pubblicità.',
            'GitHub, Resend e Cloudflare hanno sede negli Stati Uniti, e anche Apple, Google e Stripe possono trattare dati lì. GitHub trasferisce dati dall’Unione europea sulla base dell’EU–U.S. Data Privacy Framework e delle clausole contrattuali tipo, come descrive la sua informativa sulla privacy. I dati lasciano lo Spazio economico europeo solo con le garanzie richieste dal capo V del GDPR; puoi chiederci informazioni su di esse (punto 15).',
          ],
        },
        retention: {
          title: 'Per quanto tempo conserviamo i dati',
          blocks: [
            [
              'file sul tuo Mac: finché non li elimini;',
              'dati dell’account, di Boards e delle organizzazioni: finché esiste il tuo account e usi queste funzioni. Quando il tuo account viene eliminato, lo cancelliamo insieme alle tue bacheche e ai tuoi token per le notifiche push;',
              'backup cifrati del database del server: 30 giorni dalla loro creazione, quindi i dati eliminati dal server spariscono dai backup al più tardi dopo questo periodo;',
              'messaggi tra i Mac dei membri di un’organizzazione: fino alla consegna, al massimo 7 giorni;',
              'richieste al sito e download: come descritto nell’informativa sulla privacy di GitHub;',
              'corrispondenza sui tuoi diritti: per il tempo necessario a rispondere e a difenderci da eventuali pretese, entro i termini di prescrizione previsti dalla legge polacca.',
            ],
            'RigOne non ha ancora un pulsante per eliminare un account MonoOne. Per far eliminare il tuo account, scrivici (punto 15).',
          ],
        },
        rights: {
          title: 'I tuoi diritti',
          blocks: [
            'In base al GDPR hai il diritto di:',
            [
              'accedere ai tuoi dati e riceverne una copia (art. 15);',
              'ottenerne la rettifica (art. 16);',
              'ottenerne la cancellazione (art. 17);',
              'limitarne il trattamento (art. 18);',
              'ricevere i dati che ci hai fornito in un formato leggibile da dispositivo automatico (art. 20);',
              'opporti, per motivi connessi alla tua situazione particolare, al trattamento basato sul nostro legittimo interesse (art. 21).',
            ],
            'Per esercitare questi diritti, scrivici (punto 15). Rispondiamo entro un mese; per richieste complesse possiamo prorogare il termine di altri due mesi e ti spiegheremo perché.',
            'Puoi proporre reclamo al Presidente dell’Ufficio polacco per la protezione dei dati personali (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>) o all’autorità di controllo del Paese in cui vivi o lavori.',
          ],
        },
        decisions: {
          title: 'Decisioni automatizzate',
          blocks: [
            'Non prendiamo decisioni che ti riguardano basate unicamente su un trattamento automatizzato, compresa la profilazione, che producano effetti giuridici nei tuoi confronti o incidano in modo analogo significativamente sulla tua persona.',
          ],
        },
        paid: {
          title: 'Servizi a pagamento',
          blocks: [
            'RigOne è gratuito. Oggi non vendiamo piani né server a pagamento, quindi non trattiamo dati di pagamento. Le regole dei servizi a pagamento sono stabilite nelle <a href="{terms}">condizioni dei servizi a pagamento</a>. Trattiamo i dati di un’organizzazione su un server di MonoOne per conto del cliente, come responsabile del trattamento, in base all’<a href="{dpa}">accordo sul trattamento dei dati</a>.',
            'I pagamenti dei servizi a pagamento, come i piani per team e i server forniti da MonoOne, saranno gestiti da Stripe (Stripe Payments Europe, Ltd., Irlanda). Quando acquisti un servizio, inserisci nella pagina di pagamento di Stripe:',
            [
              'i dati della carta o di un altro metodo di pagamento;',
              'il tuo nome o quello dell’azienda e l’indirizzo di fatturazione;',
              'la partita IVA, se la indichi.',
            ],
            'Stripe elabora il pagamento, calcola l’IVA ed emette la fattura. Non riceviamo i dati completi della carta: vediamo lo stato del pagamento e dell’abbonamento e i dati necessari per la fattura. Per i propri obblighi, come la prevenzione delle frodi, Stripe agisce come titolare autonomo secondo la sua <a href="https://stripe.com/privacy">informativa sulla privacy</a>.',
            'Conserviamo le fatture e gli altri documenti contabili per il tempo richiesto dalla normativa fiscale e contabile, di regola 5 anni dalla fine dell’anno solare in cui scadeva il pagamento dell’imposta.',
          ],
        },
        changes: {
          title: 'Modifiche a questa informativa',
          blocks: [
            'La versione e la data dell’ultima modifica sono in cima a questa pagina. Quando cambia il modo in cui trattiamo i dati, pubblichiamo qui una nuova versione prima che la modifica entri in vigore.',
            'Questa informativa è pubblicata in più lingue. Fa fede la versione polacca; le altre sono traduzioni a scopo informativo.',
          ],
        },
        contact: {
          title: 'Contatti',
          blocks: [
            'Per questa informativa o per i tuoi dati, scrivi all’indirizzo postale del titolare indicato in cima a questa pagina.',
            'Le domande che non contengono dati personali possono andare anche nel <a href="{issues}">sistema pubblico di segnalazioni</a>. Non pubblicare lì dati personali, dati dell’account né segreti.',
          ],
        },
      },
    },
    dpa: {
      title: 'Accordo sul trattamento dei dati (DPA) — RigOne',
      description: 'Il modello di accordo sul trattamento dei dati personali (art. 28 GDPR) per i server di MonoOne: oggetto, durata, tipi di dati, misure di sicurezza, sub-responsabili, audit e cancellazione dei dati.',
      breadcrumb: 'Accordo sul trattamento dei dati',
      heading: 'Accordo sul trattamento dei dati personali',
      lead: 'Questo è il modello di accordo sul trattamento dei dati (art. 28 GDPR) per i server di MonoOne. Il Cliente che acquista un server per la propria organizzazione è il titolare del trattamento dei dati trattati su quel server, e noi li trattiamo per suo conto. I server di MonoOne non sono ancora in vendita; l’accordo si conclude all’acquisto di un server.',
      sections: {
        conclusion: {
          title: 'Parti e conclusione',
          blocks: [
            'L’accordo è concluso tra il Cliente che acquista un server di MonoOne in base alle <a href="{terms}">condizioni dei servizi a pagamento</a> (il “Titolare”) e il fornitore indicato sopra (il “Responsabile”, “noi”).',
            'Il Titolare conclude l’accordo accettandolo nell’app RigOne al momento dell’acquisto del server; registriamo la versione dell’accordo e il momento dell’accettazione. L’accordo ha forma elettronica, come consente l’art. 28, par. 9, GDPR.',
            'Termini come dati personali, trattamento, titolare del trattamento, responsabile del trattamento e violazione dei dati personali hanno il significato loro attribuito dal regolamento (UE) 2016/679 (il “GDPR”).',
          ],
        },
        subject: {
          title: 'Oggetto, natura e finalità del trattamento',
          blocks: [
            'Il Titolare ci affida il trattamento dei dati personali nella misura necessaria a fornire il server di MonoOne descritto nelle condizioni: mantenere una macchina virtuale separata per l’organizzazione del Titolare ed eseguire su di essa RigOne, che svolge i compiti di quell’organizzazione.',
            'Il trattamento comprende la conservazione dei dati sul disco del server e nei suoi backup, la loro lettura e modifica da parte degli agenti che svolgono i compiti, l’invio dei risultati ai dispositivi dei membri dell’organizzazione e la cancellazione dei dati. L’unica finalità del trattamento è fornire questo servizio.',
            'I compiti sul server sono svolti dalle app degli agenti che il Titolare configura con i propri account presso i fornitori di modelli. Questi fornitori trattano i dati in base ai loro contratti con il Titolare e non sono nostri sub-responsabili.',
          ],
        },
        duration: {
          title: 'Durata',
          blocks: [
            'L’accordo si applica per tutto il tempo in cui viene fornito il server di MonoOne e, in seguito, fino alla cancellazione o alla restituzione dei dati secondo il punto 13.',
          ],
        },
        data: {
          title: 'Tipi di dati e categorie di interessati',
          blocks: [
            'È il Titolare a decidere quali dati finiscono sul server. Possono comprendere in particolare:',
            [
              'dati dei membri dell’organizzazione: nomi o nomi utente, indirizzi e-mail, ruoli e chi ha richiesto un compito;',
              'dati contenuti in repository di codice, file, compiti, messaggi e risultati del lavoro degli agenti, compresi i dati degli autori delle modifiche nella cronologia dei repository;',
              'dati delle persone a cui si riferiscono i contenuti del Titolare, come i suoi clienti, utenti o dipendenti;',
              'credenziali per i servizi che il Titolare configura sul server, come chiavi API e token.',
            ],
            'Le categorie di interessati sono i membri dell’organizzazione del Titolare e le persone i cui dati compaiono in quei contenuti. Il Titolare non inserisce sul server categorie particolari di dati (art. 9 GDPR) né dati relativi a condanne penali (art. 10 GDPR), salvo che abbia una base giuridica per farlo e concordi con noi garanzie aggiuntive.',
          ],
        },
        instructions: {
          title: 'Istruzioni del Titolare',
          blocks: [
            'Trattiamo i dati soltanto su istruzione documentata del Titolare, anche per quanto riguarda il trasferimento verso un Paese terzo, salvo che lo richieda il diritto dell’Unione o di uno Stato membro. In tal caso informiamo il Titolare di tale obbligo giuridico prima del trattamento, a meno che quel diritto lo vieti (art. 28, par. 3, lett. a) GDPR).',
            'Sono istruzioni questo accordo, le condizioni, le impostazioni e le azioni del Titolare e dei membri della sua organizzazione in RigOne, compresi i compiti inviati al server, e le altre istruzioni che ci vengono date per iscritto o in forma documentale.',
            'Informiamo senza ritardo il Titolare se, a nostro parere, un’istruzione viola il GDPR o altre norme sulla protezione dei dati.',
          ],
        },
        confidentiality: {
          title: 'Riservatezza',
          blocks: [
            'Hanno accesso ai dati solo le persone che ne hanno bisogno per fornire il servizio e per mantenere e proteggere il server, e solo nella misura necessaria. Ognuna di esse si è impegnata alla riservatezza o ha un obbligo legale di riservatezza (art. 28, par. 3, lett. b) GDPR).',
            'Non guardiamo i contenuti sul server, salvo che ciò sia necessario per risolvere un guasto, che il Titolare ce lo chieda o che lo richieda la legge.',
          ],
        },
        security: {
          title: 'Misure tecniche e organizzative',
          blocks: [
            'Applichiamo misure che garantiscono un livello di sicurezza adeguato al rischio (art. 32 GDPR), in particolare:',
            [
              'una macchina virtuale separata per ogni organizzazione, con un proprio ruolo di autorizzazioni e senza accesso ai dati di altre organizzazioni;',
              'la cifratura del disco del server e dei suoi backup;',
              'la cifratura delle connessioni; il server non accetta connessioni in entrata da internet ed è lui a collegarsi al server MonoOne;',
              'chiavi e token conservati in un archivio cifrato la cui chiave è protetta dal servizio di gestione delle chiavi di AWS;',
              'autorizzazioni amministrative limitate al minimo necessario;',
              'backup del disco che consentono di ripristinare l’accesso ai dati dopo un guasto;',
              'aggiornamenti regolari del software del server e valutazione dell’efficacia di queste misure.',
            ],
            'I dati dell’organizzazione sul server non sono cifrati end-to-end, perché il server deve leggerli per svolgere i compiti. Possiamo modificare le misure purché non riduciamo il livello di sicurezza.',
          ],
        },
        subprocessors: {
          title: 'Sub-responsabili del trattamento',
          blocks: [
            'Il Titolare ci concede un’autorizzazione generale a ricorrere ad altri responsabili del trattamento (art. 28, par. 2, GDPR). Attualmente si tratta di:',
            [
              'Amazon Web Services: la macchina virtuale del server, il suo disco e i backup, e la gestione delle chiavi, nella regione di Stoccolma (eu-north-1).',
            ],
            'Comunichiamo al Titolare via e-mail, almeno 30 giorni prima, ogni aggiunta o sostituzione prevista di un sub-responsabile. Il Titolare può opporsi in quel periodo. Se non riusciamo a trovare un accordo, può recedere dal contratto per il server con effetto prima della modifica e riceve un rimborso per la parte non utilizzata del periodo.',
            'Imponiamo a ogni sub-responsabile, per contratto, gli stessi obblighi di protezione dei dati di questo accordo e restiamo responsabili verso il Titolare del loro adempimento (art. 28, par. 4, GDPR).',
          ],
        },
        transfers: {
          title: 'Luogo del trattamento',
          blocks: [
            'Conserviamo i dati sul server nell’Unione europea, nella regione di Stoccolma (eu-north-1). Non li trasferiamo al di fuori dello Spazio economico europeo, salvo su istruzione del Titolare o con le garanzie richieste dal capo V del GDPR.',
            'Quando un compito del Titolare si collega a un servizio al di fuori dello Spazio economico europeo, come un fornitore di modelli, i dati sono trasferiti su istruzione del Titolare e in base al suo contratto con quel fornitore.',
          ],
        },
        assistance: {
          title: 'Assistenza al Titolare',
          blocks: [
            'Tenendo conto della natura del trattamento, aiutiamo il Titolare a:',
            [
              'rispondere alle richieste degli interessati che esercitano i diritti previsti dal capo III del GDPR; una richiesta che ci arriva viene inoltrata al Titolare senza ingiustificato ritardo e non vi rispondiamo noi stessi (art. 28, par. 3, lett. e) GDPR);',
              'adempiere ai propri obblighi previsti dagli artt. 32–36 GDPR, comprese le valutazioni d’impatto sulla protezione dei dati e la consultazione preventiva dell’autorità di controllo, nei limiti delle informazioni a nostra disposizione (art. 28, par. 3, lett. f) GDPR).',
            ],
          ],
        },
        breaches: {
          title: 'Violazioni dei dati personali',
          blocks: [
            'Dopo essere venuti a conoscenza di una violazione dei dati personali, la notifichiamo al Titolare senza ingiustificato ritardo (art. 33, par. 2, GDPR), così che possa notificarla all’autorità di controllo entro 72 ore.',
            'La notifica comprende, ove possibile, la natura della violazione, le categorie e il numero approssimativo di interessati e di registrazioni coinvolti, le probabili conseguenze, le misure adottate o proposte e un punto di contatto. Le informazioni che non si possono fornire subito vengono fornite in fasi successive.',
          ],
        },
        audit: {
          title: 'Informazioni e audit',
          blocks: [
            'Mettiamo a disposizione del Titolare tutte le informazioni necessarie per dimostrare il rispetto dell’art. 28 GDPR e consentiamo e contribuiamo alle attività di revisione, comprese le ispezioni, svolte dal Titolare o da un revisore da lui incaricato (art. 28, par. 3, lett. h) GDPR).',
            'Un audit va annunciato almeno 14 giorni prima con una descrizione del suo ambito. Si svolge nei giorni lavorativi, in modo da non disturbare i servizi di altri clienti né rivelarne i dati, e il revisore si impegna alla riservatezza. I costi dell’audit sono a carico del Titolare, salvo che l’audit riveli una violazione sostanziale di questo accordo.',
          ],
        },
        end: {
          title: 'Fine dell’accordo e cancellazione dei dati',
          blocks: [
            'Quando il servizio del server termina, a scelta del Titolare cancelliamo o restituiamo tutti i dati personali e cancelliamo tutte le copie esistenti, salvo che il diritto dell’Unione o di uno Stato membro preveda la conservazione dei dati (art. 28, par. 3, lett. g) GDPR).',
            'Prima che il servizio termini, il Titolare può scaricare i dati dal server da sé. Salvo sue diverse istruzioni, quando il servizio termina eliminiamo il server insieme al suo disco, e cancelliamo i backup alla scadenza del loro periodo di conservazione. Su richiesta del Titolare confermiamo la cancellazione.',
          ],
        },
        final: {
          title: 'Responsabilità e disposizioni finali',
          blocks: [
            'Le parti rispondono dei danni causati dal trattamento secondo l’art. 82 GDPR. Per le altre questioni si applicano le condizioni dei servizi a pagamento, comprese le disposizioni sui diritti dei consumatori e degli imprenditori individuali con i diritti del consumatore; in materia di protezione dei dati personali questo accordo prevale sulle condizioni.',
            'Modifichiamo questo accordo con le stesse regole delle condizioni, e una modifica non può ridurre il livello di protezione dei dati. L’accordo è regolato dalla legge polacca, e le controversie sono decise dal tribunale indicato nelle condizioni.',
            'Fa fede la versione polacca dell’accordo; le altre versioni linguistiche sono traduzioni a scopo informativo. Per le questioni relative a questo accordo, scrivi all’indirizzo postale del Responsabile indicato in cima a questa pagina.',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "Crea app con agenti IA.",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>. Sito con licenza <a href="{license}">AGPL-3.0</a>.',
  },
} satisfies SiteContent
