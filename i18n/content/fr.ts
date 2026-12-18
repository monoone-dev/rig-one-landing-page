import type { SiteContent } from './types'

export default {
  tour: {
    title: "Créez des applis avec des agents IA.",
    sub: "En mode Auto, RigOne choisit un agent et un modèle à chaque étape.",
    product: "Produit",
    teams: "Équipes",
    price: "Tarifs",
    download: "Télécharger RigOne",
    how: "Comment fonctionne RigOne ?",
    example: "Exemple",
    autoTitle: "Une tâche, plusieurs agents",
    autoBody: "Auto établit un plan et répartit le travail. Vous voyez qui fait quoi et les étapes déjà terminées.",
    tryBoard: "Essayer le tableau",
    request: "Ajoute une vue tableau à la liste des tâches.",
    plan: "Analyse de la liste",
    build: "Glisser-déposer",
    check: "Vérification",
    done: "Terminé",
    running: "En cours",
    wait: "En attente",
    teamTitle: "Composez votre équipe",
    teamBody: "Un agent prépare le plan, un autre écrit le code et un troisième le relit. Chacun peut utiliser un outil et un modèle différents.",
    meet: "Voir les agents",
    flowTitle: "Réutilisez votre workflow",
    flowBody: "Reliez les étapes dans l’éditeur. Une fois le code corrigé, les tests et la revue peuvent avancer en parallèle.",
    replay: "Voir la correction",
    bug: "Reproduire le bug",
    fix: "Corriger le code",
    tests: "Tests",
    review: "Revue",
    limits: "Limites",
    limitTitle: "Limite atteinte ?",
    limitBody: "Choisissez des modèles de secours. RigOne sélectionne automatiquement le premier modèle disponible de votre liste qui utilise une autre application.",
    switchModel: "Voir le changement",
    reset: "Après réinitialisation",
    ready: "Disponible",
    active: "Actif",
    out: "Limite atteinte",
    primary: "principal",
    backup: "secours",
    boardTitle: "Comment Auto crée un tableau",
    list: "Liste",
    board: "Tableau",
    todo: "À faire",
    search: "Recherche",
    mobile: "Vue mobile",
    login: "Connexion",
    theme: "Mode sombre",
    menu: "Menu",
    move: "Déplacer vers",
    role1: "Repère où la liste enregistre le statut des tâches.",
    role2: "Crée le tableau et enregistre chaque déplacement.",
    role3: "Vérifie que la liste reflète les déplacements de cartes.",
    step1: "Orion constate que chaque tâche a un statut. Chaque statut devient une colonne.",
    step2: "Mika crée le tableau. Faites glisser une carte ou sélectionnez-la pour changer son statut.",
    step3: "Iris vérifie que le statut correspond dans les deux vues. Comparez avec la liste.",
    works: "Après actualisation, la carte revient dans sa colonne d’origine. Voyez comment l’équipe corrige le problème.",
    free: "RigOne est gratuit, y compris en entreprise. Les fournisseurs de modèles facturent séparément selon votre forfait.",
    q1: "Un seul agent suffit-il ?",
    a1: "Oui. Ouvrez le dossier du projet, choisissez un agent et décrivez la tâche.",
    q2: "Quand utiliser un workflow ?",
    a2: "Auto planifie une nouvelle tâche. Enregistrez un workflow pour répéter les mêmes étapes.",
    q3: "Et si aucun modèle de secours n’est disponible ?",
    a3: "Le travail peut s’interrompre. Définissez une liste pour l’application ou pour chaque agent.",
    cta: "Que voulez-vous créer ?",
    back: "Précédent",
    next: "Suivant",
  },
  meta: {
    home: {
      title: "RigOne — Créez des applis avec des agents IA.",
      description: "En mode Auto, RigOne choisit un agent et un modèle à chaque étape. Une tâche, plusieurs agents",
    },
    features: {
      title: 'Fonctionnalités de RigOne : Auto, flux, relecture, organisations et Chrome',
      description: 'Des objectifs Auto que RigOne vérifie lui-même, des flux visuels, une relecture comme dans un IDE, des organisations avec des tableaux partagés, des agents dans vos onglets Chrome, des déclencheurs Linear et Discord et une boutique de plugins signés.',
      breadcrumb: 'Fonctions',
    },
    docs: {
      title: 'Documentation de RigOne : installation, tutoriel et chaque écran',
      description: 'Installez RigOne et suivez un court tutoriel : créez un agent et un flux, lancez-le, confiez un objectif à Auto. Plus Score, tableaux, projets d’équipe et coûts.',
      breadcrumb: 'Documentation',
    },
    compare: {
      title: 'RigOne face à OpenBot, Orca, Paseo, Superset et d’autres',
      description: 'RigOne comparé à OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, l’app ChatGPT et Cursor Cloud Agents : ce qu’il fait, et quand un autre outil convient mieux.',
      breadcrumb: 'Comparer',
    },
    plugins: {
      title: 'Plugins RigOne : évaluations Lab et déclencheurs Discord',
      description: 'Les parties de RigOne que vous activez ou désactivez : Lab compare des versions d’agents sur vos propres cas, et le plugin Discord signé lance un workflow quand quelqu’un mentionne votre bot.',
      breadcrumb: 'Plugins',
    },
    changelog: {
      title: 'Journal des versions de RigOne : notes et sommes de contrôle',
      description: 'Chaque version de RigOne : ce qui a changé, ce qu’il faut faire en mettant à jour, et la somme de contrôle du build signé et notarisé.',
      breadcrumb: 'Journal des versions',
    },
    download: {
      title: 'Télécharger RigOne pour macOS : version signée et SHA-256',
      description: 'Téléchargez l’app RigOne signée et notarisée pour les Mac Apple Silicon, vérifiez son SHA-256 et installez-la. Gratuite, y compris au travail.',
      breadcrumb: 'Télécharger',
    },
    ogImageAlt: 'RigOne — Le centre de contrôle des agents de code. Faites-les travailler en équipe, relisez chaque ligne.',
  },
  common: {
    skipToContent: 'Aller au contenu',
    homeAria: 'Accueil RigOne',
    primaryNav: 'Menu principal',
    footerNav: 'Pied de page',
    language: 'Langue',
    englishOnly: 'Cette page est rédigée en anglais.',
    enlarge: 'Ouvrir en grand',
    actualSize: 'Taille réelle',
    fitToScreen: 'Ajuster à la fenêtre',
  },
  nav: {
    features: 'Fonctions',
    docs: 'Docs',
    compare: 'Comparer',
    plugins: 'Plugins',
    faq: 'FAQ',
    changelog: 'Versions',
    github: 'GitHub',
    issues: 'Signaler un problème',
    download: 'Télécharger',
  },
  pricing: {
    title: 'Tarifs',
    metaTitle: 'Tarifs RigOne pour les équipes et les serveurs gérés',
    lead: 'Commencez gratuitement sur votre Mac. Ajoutez des places à votre organisation ou choisissez un serveur distinct géré par MonoOne.',
    period: 'Période de facturation',
    month: 'Mensuelle',
    year: 'Annuelle',
    net: 'Tarifs en EUR, hors TVA.',
    teamTitle: 'Offres pour les organisations',
    teamBody: 'Choisissez combien de personnes peuvent vous rejoindre.',
    serverTitle: 'Serveurs gérés',
    serverBody: 'Une machine dédiée à votre organisation, facturée séparément de Team.',
    freeLimit: 'Jusqu’à {seats} personnes dans votre organisation.',
    teamLimit: 'Choisissez jusqu’à {seats} places payantes.',
    specs: '{cpu} vCPU, {ram} Gio de RAM, {disk} Gio de disque',
    perSeatMonth: 'par place / mois',
    perServerMonth: 'par serveur / mois',
    annualSeat: '{total} par place, facturé à l’année',
    annualServer: '{total} par serveur, facturé à l’année',
    openApp: 'Ouvrir dans RigOne',
    download: 'Télécharger RigOne',
    handoff: 'Le propriétaire de l’organisation vérifie la disponibilité et le total dans RigOne avant de payer avec Stripe. Besoin de l’app pour Mac ?',
    compare: 'Comparer les offres',
    plan: 'Offre',
    members: 'Membres',
    machine: 'Où travaillent les agents',
    separatePlan: 'Selon l’offre de l’organisation',
    upTo: 'Jusqu’à {seats}',
    ownMachine: 'Votre ordinateur',
    costsTitle: 'Qui paie quoi',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Serveur Start',
      server_business: 'Serveur Business',
      server_pro: 'Serveur Pro',
    },
    costs: [
      { title: 'Vous payez pour les modèles d’IA', body: 'Utilisez Claude Code, Codex, Gemini, Antigravity, OpenCode ou les moteurs via ACP. Connectez un abonnement ou une clé API selon le fournisseur. Les modèles locaux d’Ollama ou de LM Studio fonctionnent avec les moteurs compatibles. Les éventuels frais d’IA sont facturés par le fournisseur sur votre compte.' },
      { title: 'MonoOne prend en charge la machine', body: 'Le prix du serveur couvre une machine dédiée. MonoOne paie l’infrastructure. Pour les tâches sans surveillance, privilégiez une clé API si le fournisseur l’accepte.' },
    ],
    faqTitle: 'Questions fréquentes',
    faq: [
      { question: 'Faut-il Team pour choisir un serveur ?', answer: 'Vous pouvez choisir un serveur avec Free ou Team. Team ajoute des places et le serveur relève d’un abonnement distinct.' },
      { question: 'Comment est calculée la TVA ?', answer: 'Les tarifs sont hors TVA. Stripe calcule la taxe applicable à partir de vos coordonnées de facturation et vérifie les numéros de TVA de l’UE via VIES. Le total est affiché avant le paiement.' },
      { question: 'Où trouver mes factures ?', answer: 'Le propriétaire de l’organisation peut consulter et télécharger les factures en PDF dans le portail de facturation Stripe accessible depuis RigOne.' },
      { question: 'Comment résilier ?', answer: 'Résiliez dans RigOne avant le renouvellement. Vous conservez l’accès jusqu’à la fin de la période payée. Vous pouvez résilier Team et le serveur séparément.' },
    ],
  },
  theme: {
    label: 'Thème',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
  },
  home: {
    titleStrong: 'Confiez une tâche à une équipe d’agents de code.',
    titleSoft: 'RigOne lance les tests. Vous lisez chaque ligne modifiée.',
    sub: 'Une app Mac gratuite pour Claude Code, Codex, OpenCode, Gemini CLI et Antigravity CLI, qui utilise votre propre forfait chez chaque fournisseur.',
    download: 'Télécharger pour macOS',
    version: 'Version {version}',
    facts: 'Gratuit · macOS 13 ou plus récent · Apple Silicon · signée et notarisée',
    docs: 'Lire la documentation',
    steps: {
      title: 'Une tâche, du début à la fin',
      lead: 'Dans le projet de démonstration client-website, la même adresse e-mail peut s’inscrire deux fois. Quatre vrais écrans et un enregistrement de l’app suivent la correction. Choisissez un écran pour l’ouvrir en taille réelle.',
      label: 'Les étapes d’une tâche',
      items: {
        goal: {
          title: 'Lancer la tâche avec un workflow',
          body: 'RigOne choisit un workflow enregistré pour la tâche, et vous pouvez le changer avant d’appuyer sur Run workflow.',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: 'Voir chaque étape sur un canevas',
          body: 'Une flèche veut dire « s’exécute après » : après Fix, les tests et un second avis de Codex tournent en même temps. Sélectionnez une étape pour changer ce qu’elle fait.',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne lance les tests, vous répondez',
          body: 'RigOne lance npm test lui-même, et une question vous attend pendant que le travail qui n’en dépend pas continue.',
          where: 'Plan · Checks',
        },
        review: {
          title: 'Lire chaque ligne modifiée',
          body: 'L’étape montre ce qu’elle a coûté. Commentez n’importe quelle ligne et envoyez vos commentaires à l’agent.',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: 'Fusionner le résultat au moment voulu',
          body: 'Tout ce que les agents ont changé attend sur une branche à part. Rien n’arrive dans main tant que vous ne l’avez pas fusionnée.',
          where: 'Project branches',
        },
      },
      video: {
        alt: 'Enregistrement : sur le canevas de Ship a feature, l’étape Fix est sélectionnée, « Add a test that fails before the fix. » est ajouté à sa consigne, et la carte du canevas affiche la nouvelle consigne.',
        play: 'Lire l’enregistrement',
        caption: 'Enregistrement de RigOne {version}, sans son',
      },
    },
    planned: {
      label: 'Prévu',
      title: 'Prévu, absent de la version {version}',
      lead: 'Nous y travaillons. Rien de tout cela n’est dans l’app que vous pouvez télécharger aujourd’hui.',
      items: [
        { title: 'Ordinateurs', body: 'Envoyez une tâche à un autre Mac de votre organisation et continuez sur le vôtre. Le propriétaire de ce Mac paie les modèles.' },
        { title: 'Un serveur pour votre équipe', body: 'RigOne sans fenêtre sur un serveur : le vôtre, ou un serveur que MonoOne gère pour vous.' },
        { title: 'Des forfaits payants pour les équipes', body: 'Des forfaits pour les équipes et les serveurs. L’app elle-même reste gratuite, y compris pour le travail.' },
      ],
    },
    install: {
      title: 'Installez-la, puis vérifiez le fichier',
      lead: 'Il faut un Mac Apple Silicon sous macOS 13 ou plus récent, et au moins une app d’agent installée et connectée.',
      steps: [
        'Ouvrez le DMG et glissez RigOne dans Applications.',
        'Dans le Terminal, lancez shasum -a 256 sur le fichier et comparez le résultat avec la somme SHA-256 de cette page.',
        'Ouvrez RigOne. Settings → Health check indique quelles apps d’agents sont prêtes.',
      ],
      file: 'Fichier',
      checksum: 'SHA-256',
      copy: 'Copier la somme',
      copied: 'Copiée',
      copyFailed: 'Copie impossible. Sélectionnez la somme et copiez-la à la main.',
      changelog: 'Notes de version',
      features: 'Voir toutes les fonctions',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: 'Lancez un flux, ou parlez-en d’abord',
        body: 'Ce que chaque agent a dit, dans l’ordre, à côté du plan avec la question qui a arrêté l’exécution. Choisissez combien d’agents travaillent à la fois, puis appuyez sur Run workflow.',
        alt: 'L’écran Tasks pendant l’exécution de Ship a feature : ce que chaque agent a dit dans le fil, trois étapes terminées dans le plan à droite, et Second opinion qui demande s’il faut livrer le correctif maintenant ou nettoyer d’abord.',
      },
      review: {
        tab: 'Review',
        title: 'Une étape que vous relisez comme une pull request',
        body: 'Chaque fichier et chaque ligne que l’étape a modifiés. Cliquez sur une ligne pour la commenter ; les commentaires partent vers l’agent en un seul message qui nomme chaque fichier et ligne.',
        alt: 'L’étape Fix de Ship a feature : les lignes modifiées de validate.ts et de son test, un commentaire sur la ligne 15 qui demande de retirer les espaces de largeur nulle, et Send comments to the agent.',
      },
      'review-tools': {
        tab: 'Preview',
        title: 'Aperçu, versions et fonctions touchées',
        body: 'Démarrez l’app depuis le dossier de l’étape et ouvrez l’aperçu, revenez à une version antérieure de ses fichiers, et voyez où chaque fonction modifiée est utilisée.',
        alt: 'L’étape Fix : deux fonctions modifiées utilisées chacune à deux endroits, l’app qui tourne depuis l’étape à une adresse locale avec Open preview, et trois versions enregistrées des fichiers.',
      },
      projects: {
        tab: 'Projects',
        title: 'Deux projets côte à côte',
        body: 'Les projets s’ouvrent en onglets ; placez-en jusqu’à trois les uns à côté des autres. Ici, une exécution attend une réponse dans un projet pendant qu’un objectif Auto s’écrit dans un autre.',
        alt: 'Deux projets côte à côte : client-website, où Ship a feature attend une réponse de Second opinion, et docs-site, avec une nouvelle tâche Auto en cours d’écriture.',
      },
      'agent-detail': {
        tab: 'Agents',
        title: 'Tout le rôle sur un seul écran',
        body: 'Ses instructions, l’app d’agent — Claude Code, Codex, OpenCode ou Gemini CLI — avec son modèle et son effort, s’il peut modifier des fichiers ou aller sur le web, et quand il abandonne.',
        alt: 'L’agent Builder ouvert en lecture : ses instructions, Claude Code avec son modèle et son effort, ce qu’il peut modifier et atteindre, ses skills et connexions, avec Share, Evaluate, Duplicate, Delete et Edit.',
      },
      canvas: {
        tab: 'Canvas',
        title: 'Un flux que vous voyez',
        body: 'Des étapes sur un canevas, reliées par des flèches qui signifient « s’exécute après ». Après Fix, les tests et un second avis de l’autre fournisseur tournent en même temps.',
        alt: 'Le canevas de Ship a feature : Reproduce, puis Fix, puis Tests pass et Second opinion côte à côte.',
      },
      project: {
        tab: 'Overview',
        title: 'Tout le projet sur une page',
        body: 'D’abord un résumé — les chiffres et ce qui demande votre attention — puis un onglet pour Score, Repository, Agents, Workflows, Playbook et Automation.',
        alt: 'Overview de client-website sur l’onglet Summary : un Score de 78, quatre agents, trois workflows, neuf éléments dans Playbook, aucun changement et deux déclencheurs, et deux nouvelles leçons sous Needs your attention.',
      },
      knowledge: {
        tab: 'Playbook',
        title: 'Ce que savent vos agents, avec votre accord',
        body: 'Les notes qu’un agent propose attendent dans Playbook votre Keep ou Discard. Les notes approuvées vont dans chaque prompt ; les compétences servent quand elles conviennent.',
        alt: 'L’écran Playbook : Health en bon état, un onglet par type de connaissance et deux notes suggérées en attente de Keep ou Discard.',
      },
      settings: {
        tab: 'Settings',
        title: 'Des réglages dans leur propre fenêtre',
        body: 'Des catégories pour le travail, les projets, les agents, le compte et l’app, avec un Health check qui dit ce qui fonctionne et une page Storage qui détaille l’espace disque utilisé par RigOne et le libère en un seul endroit. Choisissez clair, sombre ou selon macOS, la part du bureau visible à travers la fenêtre et une couleur d’accent.',
        alt: 'Settings → Appearance : la langue de l’app, System, Light ou Dark, la transparence de la fenêtre, les couleurs d’accent et la vue de conversation.',
      },
      'run-panel': {
        tab: 'Auto',
        title: 'Un objectif découpé en parties que vous suivez',
        body: 'Le Lead ne demande que l’essentiel ; Agents & work montre chaque partie de l’objectif sous Needs attention, In progress, Up next et Finished, avec ce qu’elle fait et le temps restant.',
        alt: 'Un objectif Auto, Export invoices as CSV : le Lead demande quel format de date utiliser dans le CSV, et à droite Agents & work avec cinq parties, l’une en cours ouverte sur son périmètre et Open workflow.',
      },
      'boards': {
        tab: 'Boards',
        title: 'Planifiez le travail, puis confiez-le aux agents',
        body: 'Epics, fonctionnalités, user stories, tâches et bugs sur un tableau partagé par l’équipe. Chaque carte affiche ce que son travail a coûté, et une fonctionnalité additionne tout ce qu’elle contient.',
        alt: 'Un tableau de sprint, Product roadmap : le Sprint 12 avec ses dates, les jours restants et l’avancement, et des colonnes d’epics, fonctionnalités, stories, tâches et bugs, chaque carte avec son type, son ID et son coût.',
      },
      score: {
        tab: 'Score',
        title: 'À quel point les agents s’y retrouvent',
        body: 'Un agent lit le projet et le note sur 100 selon les critères qui comptent ici, en commençant par le plus faible. Chacun vient avec des recommandations et un bouton qui lance une tâche pour le corriger.',
        alt: 'L’onglet Score de l’Overview : 78 sur 100, Agents find their way, with a few rough spots, et six critères, dont le plus faible, Fast test feedback, ouvert sur son constat et deux recommandations.',
      },
      'analytics': {
        tab: 'Analytics',
        title: 'Voyez où vont l’argent et les tokens',
        body: 'Dépense, tokens, tâches et temps d’agent sur 7, 30 ou 90 jours, jour par jour, et répartis par app, modèle, effort, personne et projet, avec les tâches les plus chères en tête.',
        alt: 'L’écran Analytics sur 30 jours : Spent, Tokens, Tasks et Agent time, dépense par jour, usage par app, modèle, effort, personne et projet, et tâches par dépense.',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'Un ticket Linear lance une exécution',
        body: 'Choisissez le workflow, l’espace de travail et la fréquence de vérification. Un ticket lance une exécution, même après un redémarrage.',
        alt: 'Triggers › Edit Linear trigger : le connecteur Linear, la variable d’environnement avec Test connection, un ticket qui vous est assigné, l’espace de travail, Check every et le workflow.',
      },
      'lab': {
        tab: 'Lab',
        title: 'Mesurez un changement sur vos propres cas',
        body: 'Lancez les mêmes cas dans des colonnes qui diffèrent d’une chose, comme le modèle, et voyez ce qui passe.',
        alt: 'L’ensemble du Lab Scout on sign-up bugs : des cas dans deux colonnes, Scout today et Scout with Opus, avec les marques passed et did not pass, et What did not pass avec Propose a fix.',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: 'Votre Mac, depuis votre téléphone',
        body: 'Associez un téléphone ou une tablette avec un code, choisissez View and control ou View only, et les projets accessibles.',
        alt: 'Settings → Remote access : Allow remote access activé et connecté, un téléphone associé avec View and control et Revoke, Add a phone or tablet et les projets accessibles à distance.',
      },
      'tutorial-ready': {
        tab: 'Lancer',
        title: 'Un workflow prêt à lancer',
        body: 'RigOne choisit un workflow enregistré pour la tâche ; le plan montre chaque étape et celle après laquelle elle s’exécute.',
        alt: 'Ship a feature prêt à lancer dans client-website : la note indiquant que RigOne a choisi ce workflow, le plan avec quatre étapes en attente, chacune avec l’étape après laquelle elle s’exécute, et Run workflow avec Agents 3.',
      },
      'task-spend': {
        tab: 'Dépenses',
        title: 'Ce qu’une tâche a coûté',
        body: 'Spent on this task compte chaque tour d’agent de la tâche, y compris dans les workflows qu’elle a lancés.',
        alt: 'Ship a feature en cours, avec Spent on this task ouvert au-dessus du flux : 0,6000 $ pour deux tours d’agent, 231k tokens, 82 % depuis le cache et 4 minutes de temps d’agent.',
      },
      'github-panel': {
        tab: 'Branches',
        title: 'Où le résultat attend',
        body: 'Project branches montre main et les branches où vos exécutions ont laissé leurs changements.',
        alt: 'La fenêtre de client-website avec Project branches ouvert en bas du panneau latéral : main et rig-one/ship-a-feature/fix, la branche de l’étape Fix de Ship a feature, dans la copie fix-4c1e.',
      },
    },
  },
  honest: {
    title: 'Les échecs sont des défauts du produit, pas du bruit de terminal',
    lead: 'Ce que RigOne refuse de faire en silence.',
    items: {
      scopes: { title: 'Deux étapes qui ont modifié un fichier différemment', body: 'arrêtent l’étape suivante, et les deux copies sont conservées.' },
      cancel: { title: 'L’annulation', body: 'arrête tout le groupe de processus, puis vérifie qu’il est bien mort.' },
      timeouts: { title: 'Les délais dépassés', body: 'passent par le même arrêt supervisé que l’annulation.' },
      secrets: { title: 'Prompts et secrets', body: 'passent par stdin, jamais par les arguments de la ligne de commande.' },
      env: { title: 'Les environnements des processus enfants', body: 'sont reconstruits à partir d’une liste explicite, sauf si YOLO mode donne aux agents un accès complet.' },
      unknown: { title: 'Les événements inconnus d’un fournisseur', body: 'sont enregistrés et ignorés au lieu de faire planter l’exécution.' },
      green: { title: 'Un code de sortie vert', body: 'sans preuve que les tests ont tourné n’est pas accepté comme vérification verte.' },
      files: { title: 'Les fichiers font foi ;', body: 'l’index SQLite peut être supprimé et reconstruit.' },
    },
  },
  features: {
    title: 'Un IDE pour agents de code, dans une seule fenêtre',
    lead: 'RigOne construit, exécute, relit et enregistre le travail des agents de code. Voici ce que fait chaque partie aujourd’hui.',
    groupsLabel: 'Groupes de fonctionnalités',
    groups: {
      auto: {
        title: 'Auto',
        lead: 'Donnez un objectif au Lead en une phrase. C’est RigOne qui décide quand le travail est vérifié.',
        planned: [],
      },
      workflows: {
        title: 'Flux et exécutions',
        lead: 'Définissez les étapes une fois, relancez-les et lisez chaque exécution.',
        planned: [],
      },
      review: {
        title: 'Relecture et résultat',
        lead: 'Lisez ce qui a changé avant que quoi que ce soit n’arrive dans votre branche.',
        planned: [],
      },
      project: {
        title: 'Votre projet',
        lead: 'Agents, connaissances, tests sur votre propre code et ce que tout cela a coûté, rangés avec le projet.',
        planned: [],
      },
      organization: {
        title: 'Organisation',
        lead: 'Partagez un projet, ses tableaux et sa configuration avec les personnes avec qui vous travaillez.',
        planned: [
          { title: 'Ordinateurs', body: 'Envoyez une tâche à un autre Mac de votre organisation et continuez sur le vôtre. Le propriétaire de ce Mac paie les modèles.' },
          { title: 'Un serveur pour votre équipe', body: 'RigOne sans fenêtre sur un serveur : le vôtre, ou un serveur que MonoOne gère pour vous.' },
          { title: 'Des forfaits payants pour les équipes', body: 'Des forfaits pour les équipes et les serveurs. L’app elle-même reste gratuite, y compris pour le travail.' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: 'Laissez les agents travailler dans les onglets du navigateur que vous choisissez.',
        planned: [
          { title: 'Discussion dans le panneau Chrome', body: 'Parlez à vos agents depuis le panneau RigOne dans Chrome, avec l’onglet ouvert comme contexte.' },
        ],
      },
      channels: {
        title: 'Canaux et téléphone',
        lead: 'Lancez du travail depuis Linear ou Discord et suivez-le depuis votre téléphone.',
        planned: [
          { title: 'Plus de canaux de messagerie', body: 'E-mail, Slack, Telegram et WhatsApp comme endroits où le travail commence et où reviennent les réponses, comme Discord aujourd’hui.' },
        ],
      },
      plugins: {
        title: 'Plugins',
        lead: 'N’installez que les parties dont vous vous servez.',
        planned: [
          { title: 'Plugins d’autres éditeurs', body: 'Des plugins d’éditeurs vérifiés à côté de ceux de MonoOne, et des modèles d’agents, d’équipes, de compétences et de flux.' },
        ],
      },
    },
    items: {
      canvas: {
        title: 'Flux visuels',
        body: 'Composez un flux sur une toile et enregistrez-le comme un graphe que vous pouvez relancer. Une étape peut être un agent, une vérification ou un point de contrôle où vous décidez.',
        points: [
          'Une flèche veut dire « s’exécute après » — l’ordre vient du graphe',
          'Boucles, chemins conditionnels et reprises avec une limite',
          'Une étape qui reçoit plusieurs flèches lit chaque passation reçue',
          'Lancez plusieurs copies d’une étape (×3) quand vous voulez plus d’une version',
        ],
      },
      parallel: {
        title: 'De vraies exécutions en parallèle',
        body: 'Les branches indépendantes se chevauchent dans le temps au lieu d’attendre leur tour derrière un seul exécutant.',
        points: [
          'Choisissez combien d’agents peuvent travailler à la fois',
          'Un avertissement facultatif quand une exécution atteint un montant choisi',
          'Les modèles et niveaux d’effort sont vérifiés auprès de votre app d’agent installée avant toute étape',
          'Les limites de forfait de chaque app d’agent connectée, en bas du panneau latéral',
        ],
      },
      run: {
        title: 'Une exécution que l’on peut lire',
        body: 'Ce que chaque agent a dit, dans l’ordre, avec la question qui a arrêté l’exécution épinglée là où vous y répondrez. Le plan à côté nomme l’étape que chaque carte attend.',
        points: [
          'Questions, commandes lancées, sorties et dépenses restent ensemble',
          'Les résultats disent ce qui s’est passé : terminé, échoué, arrêté ou non lancé',
          'Un agent principal peut en discuter avec vous — seul /run lance le travail',
          'Le modèle et le choix entre Auto, Plan first ou One agent sont sous le champ du message',
          'Ce que la tâche a dépensé jusqu’ici, à côté du modèle ; un clic affiche les tokens et la part de chaque agent',
          'Chaque réponse indique le modèle et l’effort qui l’ont écrite',
          'Ajoutez fichiers, photos ou dossiers avec le bouton plus, ou déposez-les sur la conversation',
          'Entrée prend toujours votre message ; si le Lead est occupé, il attend, dans l’ordre, jusqu’à être remis',
          'Mentionnez dans un message un des agents enregistrés du projet pour l’appeler ; il tourne avec ses propres réglages',
          'History retrouve et rouvre les conversations passées du projet ; une nouvelle reçoit un titre clair après sa première réponse',
        ],
      },
      review: {
        title: 'Relisez une étape comme dans un IDE',
        body: 'Ouvrez une étape et lisez ce qu’elle a changé, en fichiers, blocs et lignes. Un commentaire sur une ligne retourne à l’agent qui l’a écrite, et une étape terminée continue dans son propre dossier.',
        points: [
          'Cliquez sur une ligne, écrivez un commentaire, puis Send comments to the agent',
          'Les commentaires forment un seul message qui nomme chaque fichier et ligne',
          'Ouvrez un fichier modifié à sa ligne dans votre éditeur',
          'Étapes en conflit : le résultat nomme l’étape écartée et les fichiers en conflit',
          'Ce que l’étape a coûté, à côté de son état',
        ],
      },
      preview: {
        title: 'Essayez le changement avant de le prendre',
        body: 'Démarrez l’app depuis le dossier de l’étape et regardez-la, voyez quelles fonctions ont changé et où elles sont utilisées, et revenez à n’importe quelle version des fichiers.',
        points: [
          'RigOne lance votre commande avec un port libre dans PORT',
          'Open preview dans sa propre fenêtre, ou dans votre navigateur',
          'Une version enregistrée après chaque tour ; revenir en arrière garde aussi la version actuelle',
          'Fonctions et types modifiés, chacun avec les endroits qui l’utilisent',
        ],
      },
      projects: {
        title: 'Plusieurs projets à la fois',
        body: 'Ouvrez chaque projet dans un onglet et affichez-en jusqu’à trois côte à côte, chacun avec ses tâches, ses exécutions et ses questions. Le travail continue dans chacun d’eux.',
        points: [
          'Un onglet montre si son projet travaille ou vous attend',
          '⌘⌥\\ ouvre le projet suivant à côté de celui où vous êtes',
          'Les onglets et panneaux reviennent après un redémarrage',
          'Glissez un onglet sur un autre pour les voir dans un onglet partagé ; une pastille de couleur distingue les projets',
          'Fenêtres de tâches expérimentales : jusqu’à dix tâches de n’importe quel projet sur un écran, divisées, déplacées et redimensionnées au clavier',
        ],
      },
      auto: {
        title: 'D’une phrase à un résultat vérifié',
        body: 'Donnez un objectif au Lead. Auto choisit les rôles et les compétences nécessaires, construit des flux ordinaires pour chaque partie et continue jusqu’à ce que les vérifications et les revues prouvent le travail. C’est RigOne qui décide qu’un objectif est vérifié, pas le Lead.',
        points: [
          'Chaque décision qui vous attend est dans une seule liste : Needs you',
          'Des profils de Low à Ultra fixent la puissance des modèles qu’Auto peut donner à chaque type d’étape',
          'Une seule vérification finale par dépôt avant la livraison, et un test déjà réussi n’est pas relancé',
          'Quand une app d’agent n’a plus d’usage en pleine étape, l’étape continue dans une autre app que vous avez autorisée, avec le travail déjà fait',
          'Écrivez « approve everything » et plus rien dans cet objectif n’attend votre approbation',
          'Pause Auto et Resume ; jusqu’à trois objectifs travaillent à la fois dans un dossier',
          'YOLO mode donne aux agents un accès complet pour toute la conversation ; Settings → Auto fixe la valeur par défaut',
          'Les objectifs reprennent seuls après un redémarrage ou une mise à jour ; quitter indique combien de travail en cours serait interrompu',
        ],
      },
      plans: {
        title: 'Relisez le plan avant qu’il ne tourne',
        body: 'Avant le départ d’Auto, un agent peut écrire le plan sous forme de page interactive à côté de la conversation. Sélectionnez du texte, commentez et renvoyez vos notes, puis construisez le plan convenu dans Auto ou découpez-le en tâches.',
        points: [
          'Les commentaires restent sur le texte sélectionné, et leur nombre reste à jour',
          'Construisez le plan dans Auto, ou transformez-le en tâches',
          'Un plan Auto s’ouvre comme un seul flux avec un début et une fin, chaque partie dans sa couleur',
          'Cliquez sur une partie pour zoomer sur ses étapes ; Show everything revient au plan entier',
        ],
      },
      design: {
        title: 'Relisez un écran pendant que l’agent le modifie',
        body: 'Quand une partie modifie l’interface, Needs you affiche Design review. La revue s’ouvre sur les captures d’écran de l’agent, prises avec une session ouverte et des données réalistes. Épinglez des commentaires, et le même agent les corrige pendant que la revue reste ouverte.',
        points: [
          'Les projets avec une page web peuvent passer en Live et choisir un élément dans l’app en cours',
          'Les nouvelles captures remplacent les anciennes ; l’avant et l’après sont gardés',
          'La revue dit ce qui a changé et où regarder dans l’app',
          'Approve design clôt ce design ; les vérifications tournent sur la version approuvée',
        ],
      },
      agents: {
        title: 'Des agents réutilisables',
        body: 'Définissez un rôle une fois et réutilisez-le dans chaque flux. Tout le rôle — ses consignes, son modèle, son accès aux fichiers — est à l’écran quand vous l’ouvrez.',
        points: [
          'Claude Code, Codex, OpenCode ou Gemini CLI, avec modèle, effort, délai et accès au web',
          'Accès aux fichiers à partir de « lecture seule »',
          'Serveurs d’outils (connexions) et compétences choisis parmi ceux du projet',
          'Choisissez quels plugins et serveurs MCP à vous un rôle reçoit : tous, certains ou aucun',
          'Une passerelle de modèles à vous, ou un modèle local via Ollama',
          'Importez une configuration d’un autre projet sans copier secrets ni historique',
        ],
      },
      knowledge: {
        title: 'Un savoir propre au projet',
        body: 'Notes et compétences vivent sur le disque avec le projet. Une note suggérée par un agent attend dans Playbook et n’arrive dans un prompt futur qu’après votre accord.',
        points: [
          'Les notes vont dans chaque prompt ; les compétences servent quand elles conviennent au travail',
          'Skills montre ce que .claude/skills et .agents/skills du projet donnent à ses agents',
          'Materials : des jeux nommés de texte, de Markdown, d’images et de PDF pour les étapes qui en ont besoin',
          'Voyez quels supports une exécution a vraiment utilisés',
          'Health indique ce que porte chaque prompt et signale les connaissances trop lourdes, périmées ou inutilisées',
        ],
      },
      checks: {
        title: 'Des vérifications lancées par RigOne lui-même',
        body: 'Quand une étape se termine, RigOne lance les vérifications — il ne demande pas à l’agent si cela a marché. Ce qu’a dit l’agent, ce qu’ont trouvé les vérifications et ce que vous avez approuvé ne sont jamais confondus.',
        points: [
          '« Rien n’a tourné » est un résultat à part, jamais une réussite',
          'Une revue par un autre fournisseur lit le travail ; dans Auto, une revue échouée le renvoie en réparation',
          'La même erreur deux fois arrête les reprises',
          'Une vérification rouge est relancée sur le code sans le changement, pour séparer les anciens échecs des nouveaux',
          'Les tests instables hors du changement passent avec un avertissement qui les nomme',
          'Un critère d’acceptation peut nommer le test qui le prouve',
        ],
      },
      branches: {
        title: 'Les changements attendent sur leur propre branche',
        body: 'Chaque étape travaille dans sa propre copie de votre code, pour que les agents ne se gênent pas. À la fin de l’exécution, le travail attend sur une branche de votre projet.',
        points: [
          'Rien n’est poussé, sauf si vous laissez Auto pousser et ouvrir une pull request',
          'Rien n’arrive sur votre propre branche tant que vous ne le prenez pas',
          'Un vrai conflit nomme les branches où le travail est gardé',
        ],
      },
      boards: {
        title: 'Des tableaux partagés pour les personnes et les agents',
        body: 'Planifiez epics, fonctionnalités, user stories, tâches et bugs sur un tableau Kanban ou par sprints. Lancez un élément comme flux ou comme objectif Auto sur ce Mac ; sa progression, les réponses des agents et son coût s’affichent pour tous.',
        points: [
          'Les éléments s’imbriquent : les epics contiennent des fonctionnalités, les fonctionnalités des stories, les stories des tâches et des bugs',
          'Chaque carte affiche son coût et ses tokens, et une story, une fonctionnalité ou une epic additionne tout ce qu’elle contient',
          'Des sprints avec un en-tête compact, un backlog groupé par sprint, vos propres colonnes et un modèle pour chaque type',
          'Filtrez par personne ou par type ; une conversation peut placer son travail sur un tableau, avec un titre court et des critères d’acceptation',
          'Chaque membre d’une organisation voit tous les tableaux, projets et éléments de bibliothèque qu’elle possède',
          'Les organisations partagent compétences, rôles d’agent et flux via une bibliothèque ; passez un élément partagé à une nouvelle version depuis la fenêtre de partage',
          'Demande un compte MonoOne, comme Remote access',
        ],
      },
      analytics: {
        title: 'Sachez ce que chaque tâche a coûté',
        body: 'RigOne compte ce que vos agents dépensent pendant qu’ils travaillent. Chaque tâche affiche sa dépense à côté du modèle, et Analytics l’additionne sur la période choisie.',
        points: [
          'Dépense, tokens, tâches et temps d’agent sur 7, 30 ou 90 jours, depuis le début ou à vos dates',
          'Dépense par jour, et tours d’agent par app, modèle, effort, personne et projet',
          'Toutes les tâches par dépense, la plus chère en premier',
          'Ce qui a été lu depuis le cache, et ce que les agents ont écrit',
          'Calculé sur votre Mac à partir de vos propres exécutions ; rien n’est envoyé nulle part',
        ],
      },
      triggers: {
        title: 'Déclencheurs et reprise',
        body: 'Lancez un flux quand un ticket Linear vous est assigné, vérifié toutes les 1, 5, 15 ou 60 minutes, ou quand quelqu’un mentionne votre bot dans un salon Discord. Le travail interrompu est repris par le même chemin de démarrage, pas par un second moteur.',
        points: [
          'Un ticket lance une exécution, même après un redémarrage',
          'Les clés sont lues dans une variable d’environnement, jamais stockées dans le déclencheur',
          'Supprimer un déclencheur annule ce qui attendait, de façon visible',
          'Un déclencheur désactivé montre combien de tickets attendent et permet de les écarter',
        ],
      },
      lab: {
        title: 'Essayez un agent sur votre propre code',
        body: 'Choisissez un agent, un workflow ou un skill et RigOne rédige des cas de test à partir de votre projet, pour voir si un changement a amélioré le travail.',
        points: [
          'Les cas viennent de votre code, pas d’un benchmark générique',
          'Comparez un agent avant et après l’avoir modifié',
          'Des ensembles pour agents, workflows et skills, en onglets, chacun sur sa propre page',
          'Choisissez l’agent qui écrit les cas et les corrections',
        ],
      },
      rig: {
        title: 'Une page pour tout le projet',
        body: 'Qui travaille dans ce projet, comment, ce qu’il sait et avec quelle facilité les agents s’y retrouvent. Le résumé dit ce qui demande votre attention ; les onglets contiennent Score, Repository, Agents, Workflows, Playbook et Automation.',
        points: [
          'Score : un agent lit le projet et le note sur 100, les points faibles d’abord, chacun avec des recommandations et un bouton qui lance une correction',
          'D’abord les infos du dépôt : branche, changements, branches, taille sur le disque et espaces de travail',
          'Ouvrez le projet dans votre éditeur depuis la vue d’ensemble',
          'Generate project setup prépare agents et flux à partir du dépôt ; rien ne change tant que vous ne choisissez pas Apply setup',
          'Un flux qui demande un changement le dit, avec Fix quand RigOne peut le faire',
          'Les nouvelles leçons des exécutions attendent ici votre Keep ou Discard',
          'Renommez ou retirez un projet depuis le menu du projet',
        ],
      },
      remote: {
        title: 'Vos exécutions, depuis votre téléphone',
        body: 'Associez un téléphone ou une tablette avec un code et suivez votre travail de partout. Chaque projet s’ouvre sur sa conversation avec le Lead : répondez à ce que le Lead vous transmet, lancez un objectif Auto, écrivez au Lead ou arrêtez le travail.',
        points: [
          'Chaque action envoyée dit où elle en est : en attente du Mac, acceptée, appliquée ou refusée',
          'Une page indique si ce qu’elle montre est confirmé par votre Mac',
          'Face ID ou Touch ID toujours actif',
          'Écrire hors d’une copie et l’accès complet d’Auto ne s’approuvent que sur le Mac',
          'Choisissez les projets disponibles et retirez l’accès à un appareil à tout moment',
          'Demande un compte MonoOne, comme Boards',
        ],
      },
      evidence: {
        title: 'Des traces qui survivent au terminal',
        body: 'Chaque exécution laisse un dossier que vous pouvez ouvrir : ce que chaque étape a transmis, les réponses complètes, les journaux et un fichier de résultats.',
        points: [
          'Reçus d’exécution et pièces jointes complètes pour les longues réponses',
          'La preuve que les processus annulés ont vraiment disparu',
          'Un paquet de diagnostic à copier en un clic',
        ],
      },
      organization: {
        title: 'Organisations et projets d’équipe',
        body: 'Créez une organisation, invitez des personnes par e-mail et reliez un dossier à l’un de ses projets. Ses tableaux, ses projets et les éléments partagés de sa bibliothèque sont alors les mêmes pour tous ses membres.',
        points: [
          'Les rôles sont Owner, Admin et Member ; une invitation rejoint en tant que Member',
          'Un dossier reste privé tant que vous ne le reliez pas, et son emplacement sur votre Mac n’est jamais partagé',
          'Partagez compétences, rôles d’agent, matériaux, flux et définitions de connexion avec un projet, l’organisation ou des personnes choisies',
          'Review files montre exactement ce qui quitte votre Mac : votre dossier personnel devient ~ et le texte qui ressemble à un secret est retiré',
          'Les éléments partagés ont des versions : une modification attend une approbation avant d’être publiée',
          'Nécessite un compte MonoOne ; un dossier privé fonctionne sans',
        ],
      },
      chrome: {
        title: 'Des agents dans votre Chrome',
        body: 'Connectez Chrome dans Settings → Chrome, puis partagez un onglet, un groupe d’onglets ou tous les onglets d’un profil Chrome que vous utilisez pour travailler. Les agents agissent dans les onglets partagés, avec vos propres connexions.',
        points: [
          'Choisissez quelle équipe ou quel travail peut utiliser un onglet partagé',
          'Les onglets ouverts ensuite ne sont pas partagés',
          'Le panneau RigOne dans Chrome montre la connexion, les demandes, les onglets partagés et ce que font les agents',
          'Arrêtez le partage depuis Chrome ou reprenez un onglet dans RigOne à tout moment',
          'Quand le résultat d’une action est incertain, RigOne vous rend l’onglet et ne la répète pas',
          'Un seul onglet ne demande pas d’accès à tous les sites ; un groupe d’onglets ou un profil entier, si',
          'L’extension RigOne pour Chrome s’installe à part ; avec Gemini CLI autonome, elle n’est pas encore vérifiée',
        ],
      },
      store: {
        title: 'Une boutique de plugins signés',
        body: 'Settings → Plugins fonctionne comme une boutique, avec les onglets Installed et Store et une recherche. Lab est installé d’office ; Discord est dans la boutique.',
        points: [
          'Chaque plugin a sa propre page : son auteur, ce qu’il demande, des captures, et Install ou Uninstall',
          'Les paquets sont signés, et RigOne refuse tout le reste',
          'Un plugin peut avoir ses propres réglages, donner des outils aux agents et alimenter des déclencheurs ; ses clés restent dans son propre processus',
          'Désactiver un plugin ne supprime jamais ses fichiers',
          'Le changement s’applique après le redémarrage de RigOne',
        ],
      },
    },
    chromePrivacy: 'Politique de confidentialité de RigOne for Chrome',
    storeLink: 'Voir tous les plugins',
  },
  plugins: {
    title: 'N’installez que ce que vous utilisez',
    lead: 'Par défaut, RigOne fait une chose : vous disposez un graphe d’agents et vous l’exécutez. Tout le reste est un plugin que vous pouvez désactiver, et le désactiver ne supprime jamais ses fichiers.',
    howTo: 'Installez un plugin depuis la boutique dans Réglages, Plugins. Les paquets sont signés, et RigOne refuse tout le reste. Le changement s’applique après le redémarrage de RigOne.',
    status: { included: 'Inclus', store: 'Dans la boutique', soon: 'Bientôt' },
    items: {
      lab: {
        title: 'Lab',
        body: 'Essayez des agents sur vos propres cas et comparez chaque version avant de lui confier du vrai travail.',
        points: [
        'Des ensembles de cas dans votre projet',
        'Les résultats de chaque version côte à côte',
        'Installé par défaut',
        ],
      },
      discord: {
        title: 'Discord',
        body: 'Mentionnez votre bot dans un salon Discord et RigOne lance le workflow choisi, avec le message comme tâche.',
        points: [
        'Un paquet signé de la boutique, avec sa propre page et ses réglages',
        'Demande le salon et la variable qui contient le jeton du bot, puis teste la connexion',
        'Ne démarre que lorsque le bot est mentionné, jamais sur ses propres messages',
        'Les agents de l’exécution peuvent répondre sur Discord',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne et OpenBot : le comparatif',
    lead: 'OpenBot, Orca, Paseo et les autres savent bien occuper de nombreux agents. RigOne est conçu pour la suite : un flux enregistré qui fait passer le travail d’un fournisseur à l’autre, et des vérifications que RigOne lance lui-même avant que quoi que ce soit compte comme terminé.',
    actions: { table: 'Comparer ligne par ligne' },
    strengths: {
      title: 'Ce qui distingue RigOne',
      lead: 'Nous comparons les fonctions décrites dans la documentation publique de chaque produit.',
      items: [
        {
          title: 'Des flux que vous construisez une fois et relancez',
          body: 'Dessinez les étapes sur une toile : agents, vérifications et points de contrôle où vous décidez. Boucles, conditions et reprises limitées font partie du graphe, donc l’exécution suivante suit le même chemin.',
          others: 'Ailleurs : OpenBot enregistre aussi des flux visuels avec conditions, boucles et validations, mais sans étape qui lance vos commandes. Orca n’a des graphes de tâches que dans un mode expérimental en ligne de commande.',
        },
        {
          title: 'Terminé veut dire vérifié, pas seulement annoncé',
          body: 'Quand une étape se termine, RigOne lance lui-même les vérifications. Ce que l’agent a dit, ce que les vérifications ont trouvé et ce que vous avez approuvé restent séparés, et « rien n’a tourné » n’est jamais une réussite.',
          others: 'Ailleurs : l’état de la CI après coup, ou l’agent qui teste son propre travail.',
        },
        {
          title: 'Plusieurs fournisseurs dans une exécution, au rythme que vous fixez',
          body: 'Laissez Claude Code écrire, Codex relire et OpenCode tester, chacun passant son travail au suivant dans une seule exécution. Choisissez combien d’agents travaillent à la fois, et recevez un avertissement quand une exécution atteint un montant que vous avez fixé.',
          others: 'Ailleurs : souvent des agents côte à côte, un par espace de travail. Paseo et OpenBot font aussi passer le travail d’un fournisseur à l’autre, et OpenBot permet en plus de limiter le nombre de fils actifs en même temps.',
        },
      ],
    },
    extras: {
      title: 'Aussi inclus',
      items: [
        { title: 'Gratuit, signé et notarisé', body: 'Gratuit à télécharger et à utiliser. Signé avec un Apple Developer ID et notarisé par Apple. Les exécutions utilisent vos propres abonnements d’agent.' },
        { title: 'Le résultat vous attend', body: 'Les étapes travaillent dans leur propre copie du code et le résultat attend sur une branche jusqu’à ce que vous le preniez. Auto peut aussi pousser sa propre branche et ouvrir une pull request.' },
        { title: 'Relire une étape comme dans un IDE', body: 'Commentez une ligne modifiée et le commentaire revient à l’agent qui l’a écrite.' },
        { title: 'Des preuves après chaque exécution', body: 'Un dossier avec ce que chaque étape a transmis, les réponses complètes, les journaux et un fichier de résultats.' },
      ],
    },
    verdicts: { ahead: 'RigOne devant', level: 'À peu près à égalité', behind: 'RigOne derrière' },
    losses: {
      title: 'Quand un autre outil peut mieux vous convenir',
      lead: 'RigOne fait moins de choses que certains de ces outils. Voici ce qu’il ne fait pas aujourd’hui, pour que vous choisissiez en connaissance de cause.',
      items: [
        { title: 'Mac uniquement, Apple Silicon uniquement', body: 'OpenBot, Orca, Paseo, Nimbalyst et l’app ChatGPT tournent aussi sous Windows et Linux. OpenBot et Orca prennent aussi en charge les Mac Intel.' },
        { title: 'Quand le code source devient fermé', body: 'RigOne est gratuit, y compris en entreprise. Toutes les versions antérieures à la première qui exige d’accepter le contrat de licence (EULA) à l’écran restent sous licence AGPL-3.0. Dès cette version, ce contrat s’applique et le code source est fermé. Orca et Nimbalyst sont sous licence MIT, Paseo sous Apache 2.0, et OpenBot publie son code sous une licence non commerciale.' },
        { title: 'Moins d’agents', body: 'Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI et les agents compatibles ACP. OpenBot, Orca, Paseo et Superset en lancent ou en listent bien davantage.' },
        { title: 'Ni éditeur ni terminal intégrés', body: 'RigOne ouvre le fichier dans votre propre éditeur. Orca, Paseo et Nimbalyst intègrent les deux ; OpenBot et la plupart des autres ont un terminal.' },
        { title: 'Des pull requests surtout via Auto', body: 'Le travail attend sur une branche locale ; Auto peut pousser sa propre branche et ouvrir une pull request. Une exécution ordinaire n’a pas de bouton pour cela. Orca, Paseo, Superset, Conductor et Cursor ouvrent des pull requests depuis n’importe quelle tâche, et plusieurs les fusionnent.' },
        { title: 'Peu de déclencheurs, app ouverte seulement', body: 'Un ticket Linear, un intervalle d’une minute à cinq heures ou une mention Discord avec son plugin peuvent lancer un flux, tant que RigOne est ouvert. OpenBot, Paseo et Cursor démarrent aussi à heures fixes ou depuis GitHub et Slack, et OpenBot peut le faire sur un serveur.' },
        { title: 'Accès depuis le téléphone par une page web', body: 'Il faut un compte MonoOne. Paseo a des apps iOS et Android sans compte ; OpenBot, Nimbalyst, ChatGPT et Cursor ont aussi des apps.' },
        { title: 'Un avertissement de dépense, pas une limite', body: 'RigOne affiche le coût de chaque tâche et prévient quand une exécution atteint un montant, sans l’arrêter. Cursor s’arrête à une limite de dépense.' },
      ],
    },
    table: {
      title: 'Ligne par ligne',
      lead: 'Masquez les produits qui ne vous intéressent pas, ou n’affichez que les lignes où RigOne est devant ou derrière.',
      caption: 'RigOne comparé à OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, l’app ChatGPT et Cursor Cloud Agents',
      capability: 'Fonction',
      products: 'Produits',
      rows: 'Lignes',
      all: 'Tout',
      note: 'Chaque ligne compare RigOne au plus fort des huit autres. Elle ne compte comme « devant » que si aucun autre produit ne documente la même chose ; « Non précisé » ne compte pas comme un non.',
    },
    labels: { yes: 'Oui', partial: 'En partie', no: 'Non', unknown: 'Non précisé' },
    notStated: 'Non précisé publiquement',
    groups: {
      where: 'Où il tourne',
      agents: 'Agents',
      workflows: 'Flux et exécutions',
      verify: 'Vérification',
      review: 'Relecture et outils',
      team: 'Équipes et intégrations',
      cost: 'Coût',
    },
    rows: {
      platforms: {
        criterion: 'Plateformes',
        cells: ['macOS 13+, Apple Silicon uniquement', 'macOS, Windows, Linux ; aussi serveur et Docker', 'macOS, Windows, Linux', 'macOS, Windows, Linux, web', 'macOS ; Linux expérimental', 'macOS', 'macOS, Windows, Linux', 'macOS, Windows ; Linux en préversion', 'Cloud ; bureau, web et téléphone'],
      },
      local: {
        criterion: 'Fonctionne sur votre propre machine et dans votre dossier',
        cells: ['', 'Chaque agent a son dossier. Vous pouvez en ajouter d’autres ou travailler sur un serveur', 'Aussi via SSH et sur des VM cloud', 'Ou un daemon sur n’importe quelle machine', 'Espaces cloud avec Team', 'Espaces cloud avec Pro', '', 'Plus des discussions cloud', 'VM cloud, ou votre propre machine'],
      },
      remote: {
        criterion: 'Suivre et piloter depuis un téléphone',
        cells: ['Une page web ; demande un compte', 'Apps iPhone et Android et web ; compte requis', 'Compagnon iOS et Android, en bêta', 'iOS, Android et web ; sans compte', 'App iOS avec Pro', 'App mobile avec Pro', 'App iOS', 'App ChatGPT pour iOS', 'Web, iOS et Android'],
      },
      source: {
        criterion: 'Open source',
        cells: ['Gratuit. AGPL-3.0 pour toutes les versions antérieures à la première avec un écran d’acceptation. EULA et code source fermé dès cette version', 'Code disponible, PolyForm Noncommercial', 'MIT', 'Apache 2.0', 'Code consultable, Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: 'Agents qu’il peut lancer',
        cells: ['Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI et agents ACP ; modèles locaux via Ollama', 'Claude, Codex, Grok, OpenCode, Gemini, Cursor et d’autres, aussi via ACP ; Ollama, LM Studio', 'Tout agent CLI ; une trentaine listés', '7 intégrés, plus de 30 via ACP', '21 listés, plus tout agent CLI', 'Claude Code, Codex, Cursor, OpenCode', 'Claude Code, Codex ; OpenCode et Copilot en alpha', 'Codex uniquement', 'L’agent maison de Cursor'],
      },
      mix: {
        criterion: 'Des fournisseurs différents se passent le travail',
        cells: ['Étapes de fournisseurs différents dans une exécution', 'Des agents de fournisseurs différents s’écrivent et se délèguent du travail', 'Un prompt pour plusieurs agents ; par exécutant dans l’orchestration expérimentale', 'Des agents lancent des agents d’autres fournisseurs et leur écrivent', 'Côte à côte dans un espace', 'Plusieurs par espace, un par onglet de discussion', 'Sessions en parallèle, un agent chacune', '', ''],
      },
      graph: {
        criterion: 'Flux en plusieurs étapes enregistré et relançable',
        cells: ['Graphe visuel avec boucles, conditions et reprises', 'Flux visuels avec conditions, boucles et validations', 'Graphes de tâches dans l’orchestration CLI expérimentale', 'Un agent orchestre à partir d’un prompt ; rien n’est enregistré', 'Préréglages et scripts de préparation', 'Scripts de préparation, d’exécution et d’archivage', 'Commandes slash et compétences', 'Tâches planifiées et scripts de préparation', 'Une automatisation lance un agent'],
      },
      triggers: {
        criterion: 'Lancement planifié ou sur événement',
        cells: ['Tickets Linear, toutes les 1 min à 5 h, Discord par plugin ; app ouverte seulement', 'Plannings, webhooks, GitHub, Slack, Discord, Telegram', 'Plannings, avec une vérification avant chaque exécution', 'Plannings ; mentions GitHub, Slack et Discord en bêta', 'Automatisations avec Pro', '', '', 'Tâches planifiées ; Linear et Slack lancent des discussions cloud', 'Plannings et événements GitHub, Slack, Linear et autres'],
      },
      concurrency: {
        criterion: 'Limite d’agents au travail en même temps',
        cells: ['Fixée par exécution', 'Limite de fils actifs en même temps', '', '', '', '', '', '', 'Autant en parallèle que vous voulez'],
      },
      spend: {
        criterion: 'Avertissement ou limite de dépense',
        cells: ['Dépense par tâche et par élément de tableau, Analytics, un avertissement par exécution ; pas de limite par exécution', 'Coût estimé par modèle, agent et jour', 'Alertes de limite d’usage, coût estimé', 'Quotas et soldes', '', '', '', 'Limites du forfait, crédits supplémentaires', 'Une limite de dépense'],
      },
      checks: {
        criterion: 'Vérifications lancées par l’outil, distinctes de ce qu’affirme l’agent',
        cells: ['« Rien n’a tourné » n’est jamais une réussite', 'Un script avant les routines planifiées ; validations dans les flux', 'Affiche l’état de la CI ; une vérification avant les exécutions planifiées', 'Lance des scripts nommés ; affiche les vérifications des pull requests', '', 'Affiche la CI et les vérifications des pull requests', '', '', 'L’agent teste son propre travail et envoie une vidéo'],
      },
      review: {
        criterion: 'Relecture ligne par ligne avec commentaires à l’agent',
        cells: ['Les commentaires reviennent à l’agent qui a écrit la ligne', 'Diffs dans le chat ; commentaires par ligne non précisés', 'Les commentaires reviennent à l’agent', 'Relecture du diff ; commentaires de ligne non précisés', 'Commenter, modifier et committer', 'Visionneuse de diff', 'Diffs intégrés, relecture de pull requests', 'Commentaires de ligne, indexer et annuler', 'Relire la pull request'],
      },
      preview: {
        criterion: 'Aperçu de l’app',
        cells: ['Démarre votre app sur un port libre', 'Navigateur intégré piloté par les agents', 'Navigateur intégré avec un mode design', 'Navigateur intégré', 'Panneau navigateur', '', 'Panneau navigateur', 'Navigateur et contrôle de l’ordinateur', 'Captures, vidéo, bureau à distance'],
      },
      editor: {
        criterion: 'Éditeur de code intégré',
        cells: ['Ouvre votre propre éditeur à la ligne', 'Aperçu des fichiers en lecture seule', 'Éditeur façon VS Code', 'Modification de fichiers', 'Passe la main à votre IDE', '', 'Éditeurs de code et visuels', '', 'L’éditeur Cursor'],
      },
      terminal: {
        criterion: 'Terminal intégré',
        cells: ['Sortie des agents sous forme de journal, sans shell', 'Terminal dans un panneau latéral', 'Terminaux accélérés par GPU', 'Terminaux en panneaux divisés', 'Onglets, divisions, sessions conservées', 'Un par espace', '', '', 'Bureau à distance de la VM'],
      },
      prs: {
        criterion: 'Ouvrir et fusionner des pull requests',
        cells: ['Auto pousse sa branche et peut l’ouvrir ; sinon une branche locale', 'Les agents utilisent git et gh ; les flux les commentent et les relisent', 'Ouvrir, fusionner, fusion automatique', 'GitHub, GitLab, Gitea et d’autres', 'Les agents les ouvrent avec gh', 'Ouvrir, fusionner et archiver', 'Relecture de pull requests', 'Commit et push', 'Pull requests prêtes à fusionner'],
      },
      trackers: {
        criterion: 'Suivi des tickets et messagerie',
        cells: ['Linear et Discord, comme déclencheurs', 'GitHub, Slack, Discord, Telegram, WhatsApp ; Linear et Jira en apps', 'GitHub, GitLab, Linear, Jira', 'Tickets GitHub ; Slack et Discord via Hub', 'Linear et Slack avec Pro', 'Tickets Linear et GitHub', 'Via des serveurs MCP', 'Linear, Slack, GitHub', 'Linear, GitHub, Slack, Bitbucket'],
      },
      boards: {
        criterion: 'Tableau de tâches partagé',
        cells: ['Des epics aux bugs, sprints, coût par élément, tableaux d’organisation ; demande un compte', 'Canaux partagés et liste des fils qui montre ce qui vous attend', 'Tableaux Jira dans l’app', 'Via des plugins', '', 'Multijoueur avec Pro', 'Kanban des sessions, suivi des tâches, wiki d’équipe', '', ''],
      },
      price: {
        criterion: 'Prix',
        cells: ['Gratuit ; utilise vos propres forfaits d’agent', 'Gratuit à titre personnel ; en paiement mensuel, licence professionnelle dès 10 € par mois et serveur dès 30 €', 'Gratuit ; Enterprise sur demande', 'Gratuit ; Hub Pro 15 $ par siège et par mois', 'Gratuit ; Pro 20 $, Team 60 $ par personne et par mois', 'Gratuit ; Pro 50 $ par mois, Teams 60 $ par personne', 'Gratuit ; wiki d’équipe 20 $ par personne, gratuit en bêta', 'Dans chaque forfait ChatGPT, Free compris', 'Un forfait Cursor ; usage aux tarifs des modèles'],
      },
    },
    picks: {
      title: 'Lequel choisir',
      lead: 'Chacun de ces outils est bon. Voici quand nous choisirions chacun d’eux.',
      rigone: 'Choisissez RigOne quand le travail est une suite d’étapes que vous relancez, avec des vérifications que l’outil lance lui-même, sur un Mac.',
      website: 'Site web',
    },
    products: {
      openbot: { kind: 'App de bureau et serveur, code disponible', pick: 'Choisissez OpenBot pour des agents permanents sur macOS, Windows, Linux ou un serveur, avec des apps pour téléphone et des canaux comme Slack et WhatsApp. Un usage professionnel demande une licence payante.' },
      orca: { kind: 'App de bureau, MIT', pick: 'Choisissez Orca pour la plus large prise en charge d’agents, Windows et Linux, un éditeur et un terminal intégrés, et des pull requests fusionnées depuis l’app.' },
      paseo: { kind: 'Bureau, téléphone et web, Apache 2.0', pick: 'Choisissez Paseo pour piloter des agents depuis des apps natives pour téléphone ou depuis le web sans compte, les lancer sur n’importe quelle machine et rester entièrement open source.' },
      superset: { kind: 'App de bureau, code consultable', pick: 'Choisissez Superset pour lancer de nombreux agents en ligne de commande différents dans des worktrees, avec une CLI, un SDK et un serveur MCP autour.' },
      conductor: { kind: 'App pour Mac', pick: 'Choisissez Conductor pour une app Mac soignée qui réunit vérifications, pull requests et fusion, avec le multijoueur dans Pro.' },
      nimbalyst: { kind: 'App de bureau, MIT', pick: 'Choisissez Nimbalyst pour des éditeurs visuels de Markdown, de diagrammes et de maquettes à côté de vos sessions d’agent, sur n’importe quel ordinateur de bureau.' },
      chatgpt: { kind: 'Codex dans l’app de bureau ChatGPT', pick: 'Choisissez l’app ChatGPT si vous utilisez déjà Codex : elle est incluse dans chaque forfait ChatGPT, avec le contrôle de l’ordinateur et le pilotage depuis votre téléphone.' },
      cursor: { kind: 'Agents cloud dans Cursor', pick: 'Choisissez Cursor Cloud Agents pour des agents dans des VM cloud qui démarrent sur des événements GitHub, Slack ou Linear et renvoient une vidéo de leur travail.' },
    },
    footnoteHtml: 'D’après la documentation publique, le README et les tarifs de chaque produit, vérifiés en octobre 2026 ; OpenBot (version 0.88.0, code compris) en décembre 2026. Ces produits évoluent chaque semaine, certaines lignes vont donc vieillir. Une erreur ? <a href="{issues}">Dites-le-nous</a>.',
  },
  faq: {
    title: 'Questions fréquentes',
    leadHtml: 'Plus de détails dans la <a href="{docs}">documentation</a>. Il manque quelque chose ? <a href="{issues}">Ouvrez un ticket</a>.',
    items: [
      {
        question: 'De quoi ai-je besoin pour utiliser RigOne ?',
        answer: 'Un Mac avec Apple Silicon et macOS 13 ou plus récent, et au moins une app d’agent installée et connectée : Claude Code, Codex, OpenCode, Gemini CLI ou Antigravity CLI.',
      },
      {
        question: 'RigOne envoie-t-il mon code quelque part ?',
        answer: 'RigOne lui-même tourne sur votre Mac et travaille dans votre dossier. Les agents que vous lancez, comme Claude Code, Codex, OpenCode, Gemini CLI ou Antigravity CLI, envoient le code qu’ils lisent à leurs fournisseurs exactement comme si vous les lanciez dans un terminal. Boards, les organisations et Remote access sont les seules parties qui demandent un compte ; les tâches et commentaires des tableaux sont gardés sur le serveur MonoOne, pour que toute personne ayant accès voie le même tableau.',
      },
      {
        question: 'Combien coûte RigOne et quelle licence s’applique ?',
        answer: 'RigOne est gratuit à télécharger et à utiliser. Les exécutions utilisent votre propre forfait Claude Code, Codex, OpenCode, Gemini CLI ou Antigravity CLI. RigOne affiche ce que chaque tâche a dépensé et peut vous prévenir quand une exécution atteint un montant choisi. Toutes les versions antérieures à la première qui exige d’accepter le contrat de licence (EULA) à l’écran au premier lancement restent sous licence AGPL-3.0. L’EULA s’applique dès cette version.',
      },
      {
        question: 'RigOne est-il un IDE ?',
        answer: 'C’est un IDE pour le travail des agents. Vous y planifiez, lancez et relisez : chaque ligne modifiée d’une étape, des commentaires qui retournent à son agent, des versions enregistrées, un aperçu de l’app et plusieurs projets côte à côte. Quand vous voulez taper du code vous-même, RigOne ouvre le fichier à sa ligne dans votre propre éditeur.',
      },
      {
        question: 'Comment voir ce que coûtent mes agents ?',
        answer: 'Chaque tâche affiche sa dépense à côté du modèle ; un clic montre les tokens, l’usage du cache, le temps d’agent et la part de chaque agent. Analytics additionne tout par jour, app, modèle, effort, personne et projet, et chaque carte du tableau affiche ce que son travail a coûté, cumulé à travers stories, fonctionnalités et epics.',
      },
      {
        question: 'Puis-je travailler sur plusieurs projets à la fois ?',
        answer: 'Oui. Chaque projet s’ouvre dans un onglet, et jusqu’à trois peuvent être côte à côte dans une seule fenêtre. Les exécutions et les objectifs Auto continuent dans chaque projet, et chaque onglet indique quand l’un d’eux vous attend.',
      },
      {
        question: 'Un agent va-t-il pousser vers mon dépôt ?',
        answer: 'Les résultats attendent sur une branche de votre projet et vous décidez quand les prendre. Auto peut aussi, sans redemander, pousser ce travail sur sa propre branche sur GitHub et ouvrir une pull request ; cette publication ne vise jamais votre branche par défaut. Les agents agissent avec vos droits et vos connexions : traitez-les comme une session de terminal.',
      },
      {
        question: 'Puis-je utiliser seulement Claude Code, ou seulement Codex ?',
        answer: 'Oui. Une seule app d’agent installée et connectée suffit : Claude Code, Codex, OpenCode, Gemini CLI ou Antigravity CLI. En mélanger plusieurs est utile quand un fournisseur écrit et qu’un autre donne un second avis.',
      },
      {
        question: 'L’app est-elle dans ma langue ?',
        answer: 'Oui, dans les neuf mêmes langues que ce site. Elle suit la langue de macOS, et vous pouvez en choisir une autre dans Settings → Appearance. Ce que les agents écrivent pendant une exécution reste en anglais.',
      },
      {
        question: 'Existe-t-il une version Windows, Linux ou Intel ?',
        answer: 'Pas aujourd’hui. RigOne est conçu pour macOS 13 ou plus récent sur Apple Silicon.',
      },
      {
        question: 'Comment mettre à jour RigOne ?',
        answer: 'RigOne se met à jour tout seul : Settings → About cherche, télécharge et installe les mises à jour signées, et indique d’abord combien de travail en cours une mise à jour interromprait. Depuis une version antérieure à 1.13.3, téléchargez une fois le nouveau DMG et remplacez l’application dans Applications. RigOne peut aussi mettre à jour Claude Code, Codex et OpenCode dans Settings → Agent apps.',
      },
    ],
  },
  cta: {
    title: 'Vos agents, un seul IDE',
    lead: 'Gratuit pour les Mac Apple Silicon. Signé avec un Apple Developer ID et notarisé par Apple.',
    download: 'Télécharger pour macOS',
    docs: 'Lire la documentation',
    compare: 'Voir la comparaison',
    note: 'Nécessite Claude Code, Codex, OpenCode ou Gemini CLI installé et connecté.',
  },
  changelog: {
    title: 'Ce qui a changé, version par version',
    lead: 'Chaque version indique ce qui a changé, ce qu’il faut faire en mettant à jour, et la somme de contrôle du build signé.',
    download: 'Télécharger la dernière version',
    github: 'Versions sur GitHub',
    latest: 'Dernière',
    englishNote: 'Les notes de version sont rédigées en anglais.',
    versions: 'Versions',
    show: 'Afficher les versions',
    all: 'Toutes',
    featureReleases: 'Fonctions',
    patchReleases: 'Correctifs',
    count: 'Versions :',
    empty: 'Aucune version de ce type.',
    showOlder: 'Afficher les versions plus anciennes',
    package: 'Paquet',
    copyChecksum: 'Copier le SHA-256',
    copied: 'Copié',
  },
  billingReturn: {
    title: 'Paiement · RigOne',
    description: 'Revenez à RigOne après avoir payé un forfait.',
    paid: { title: 'Paiement reçu', lead: 'Revenez à RigOne. Le forfait s’active dans un instant.' },
    cancelled: { title: 'Paiement annulé', lead: 'Rien n’a été débité. Revenez à RigOne pour choisir à nouveau un forfait.' },
    portal: { title: 'Informations de facturation enregistrées', lead: 'Revenez à RigOne.' },
    unknown: { title: 'Retour à RigOne', lead: 'Vous pouvez fermer cette page et revenir à l’application.' },
    where: 'Dans RigOne, ouvrez Réglages → Organisations → Plan et paiements. Cliquez sur Actualiser si le forfait n’a pas encore changé.',
    help: 'Forfaits et paiements',
  },
  download: {
    title: 'Télécharger RigOne',
    lead: 'Une seule app signée et notarisée pour les Mac Apple Silicon. Elle est gratuite, y compris au travail, et lance vos apps d’agents avec votre propre abonnement chez chaque fournisseur.',
    released: 'Version {version} · publiée le {date}',
    requirements: {
      title: 'Ce qu’il vous faut',
      items: [
        'Un Mac Apple Silicon (M1 ou plus récent) avec macOS 13 ou plus récent. Le mode vocal demande macOS 26 ou plus récent.',
        'Au moins une app d’agent, installée et connectée : Claude Code, Codex, OpenCode, Gemini CLI ou Antigravity CLI.',
        'Un dossier de projet sur votre Mac, en général un dépôt Git.',
      ],
    },
    verify: {
      title: 'Vérifier le fichier dans le Terminal',
      lead: 'Lancez les deux commandes dans le dossier qui contient le DMG :',
      after: 'La première ligne doit correspondre au SHA-256 ci-dessus. La seconde doit indiquer accepted et source=Notarized Developer ID.',
    },
    updates: {
      title: 'Mises à jour',
      body: 'Après la première installation, RigOne se met à jour tout seul. Settings → About cherche une nouvelle version, et chaque mise à jour est vérifiée avec la clé de signature de RigOne avant de s’installer.',
    },
    license: {
      body: 'Toutes les versions antérieures à la première qui exige d’accepter le contrat de licence (EULA) à l’écran au premier lancement restent sous licence AGPL-3.0. L’EULA s’applique dès cette version.',
      link: 'Lire le contrat de licence',
    },
    chrome: {
      title: 'RigOne for Chrome',
      body: 'Une extension facultative qui permet aux agents de travailler dans les onglets que vous partagez. Elle s’installe à part et se connecte dans Settings → Chrome.',
      privacy: 'Politique de confidentialité',
    },
    older: {
      title: 'Versions précédentes',
      body: 'Chaque version, avec ses notes et le SHA-256 de son DMG.',
      changelog: 'Nouveautés',
      github: 'Toutes les versions sur GitHub',
    },
  },
  docs: {
    eyebrow: 'Documentation',
    title: 'Utiliser RigOne',
    lead: 'Installez-le, créez un flux, lancez-le sur un projet et lisez ce qui s’est passé.',
    tutorial: 'Commencer le tutoriel pas à pas',
    onThisPage: 'Sur cette page',
    overview: 'Vue d’ensemble',
    search: 'Rechercher dans la documentation',
    noMatches: 'Aucune page ne correspond à la recherche.',
    menu: 'Sommaire',
    readTime: '{minutes} min de lecture',
    previous: 'Précédent',
    next: 'Suivant',
    pager: 'Page précédente et suivante',
    englishNote: 'Les pages ci-dessous sont rédigées en anglais.',
    helpHtml: 'Quelque chose n’est pas clair ou est faux ici ? <a href="{issues}">Ouvrez un ticket</a>.',
    guidesGroup: 'L’essentiel',
    metaTitle: '{title} — Documentation RigOne',
  },
  guides: {
    start: {
      title: 'Premiers pas',
      summary: 'Installez RigOne sur votre Mac, créez un compte si vous en avez besoin et lancez votre première tâche.',
      sections: {
        install: {
          title: 'Installation',
          blocks: [
            'RigOne fonctionne sur un Mac Apple Silicon avec macOS {minMacOS} ou plus récent. Il est gratuit, y compris au travail.',
            [
              'Téléchargez le DMG depuis la <a href="{download}">page de téléchargement</a>.',
              'Ouvrez-le et faites glisser <strong>RigOne</strong> dans <strong>Applications</strong>.',
              'Ouvrez RigOne depuis Applications.',
            ],
            'RigOne n’a pas de modèles à lui. Il lance les agents de code que vous installez, comme Claude Code ou Codex, et ceux-ci utilisent votre propre forfait chez chaque fournisseur. Installez-en au moins un et connectez-vous-y dans un terminal. Voir <a href="{engines}">Moteurs et modèles locaux</a>.',
          ],
        },
        account: {
          title: 'Compte',
          blocks: [
            'RigOne fonctionne sur votre Mac sans compte. Les organisations, les autres ordinateurs, le partage et l’accès à distance demandent un compte RigOne.',
            'Ouvrez <strong>Settings → Account</strong> et choisissez <strong>Create an account</strong> ou <strong>Sign in</strong>. RigOne envoie un code à votre adresse e-mail pour la confirmer.',
            'Le compte est géré par le serveur RigOne, à l’adresse <code>api.rig-one.io</code>. Ce n’est pas le compte des autres apps MonoOne. Si vous utilisiez auparavant un compte MonoOne pour vous connecter à RigOne, créez un nouveau compte RigOne.',
          ],
        },
        task: {
          title: 'Votre première tâche',
          blocks: [
            'Ouvrez un dossier de projet, puis appuyez sur <strong>+</strong> ou <strong>⌘N</strong>. Une nouvelle tâche s’ouvre avec Auto activé.',
            'Décrivez ce que vous voulez avec des mots simples et envoyez le message. Vous voyez chaque étape pendant le travail, et RigOne vous pose la question quand il a besoin d’une décision. Dans un projet Git, chaque tâche de code reçoit sa propre copie sur une nouvelle branche : votre branche reste telle quelle jusqu’à ce que vous récupériez le résultat.',
            'Le <a href="{tutorial}">tutoriel pas à pas</a> (en anglais) présente une exécution complète.',
          ],
        },
        modes: {
          title: 'Les modes One agent, Plan first et Auto',
          blocks: [
            'Au-dessus du champ de message, vous choisissez comment une tâche fonctionne :',
            [
              '<strong>Auto</strong> : RigOne planifie l’objectif, choisit les agents et coordonne leur travail.',
              '<strong>Plan first</strong> : l’agent propose des tâches que vous relisez. Rien ne démarre tant que vous ne les lancez pas.',
              '<strong>One agent</strong> : votre message va directement à l’app d’agent choisie. Elle travaille avec le contexte de votre projet, vos skills et vos connexions.',
            ],
            'Des commandes comme <code>/run</code>, <code>/ask</code> et <code>/tasks</code> vous donnent un contrôle manuel.',
          ],
        },
      },
    },
    organizations: {
      title: 'Organisations',
      summary: 'Une organisation permet de travailler à plusieurs sur des projets partagés. La rejoindre ne partage rien tant que vous n’y connectez pas un dossier.',
      sections: {
        label: {
          title: 'Une étiquette sur un dossier',
          blocks: [
            'Une organisation est une étiquette que vous posez sur un dossier. Un dossier appartient à une seule organisation ou reste <strong>Private</strong>.',
            'Rejoindre une organisation ne partage ni vos dossiers ni ce Mac. Pour partager un dossier, ouvrez le menu du projet et choisissez <strong>Connect to organization</strong>.',
            'Seules les nouvelles conversations d’un dossier connecté vont à l’organisation. Les conversations antérieures restent sur votre Mac.',
            'Pour en créer une, ouvrez <strong>Settings → Organizations</strong> et choisissez <strong>Create organization</strong>.',
          ],
        },
        private: {
          title: 'Tâches privées',
          blocks: [
            'Une nouvelle tâche dans un dossier connecté a un interrupteur <strong>Private task</strong>. Activez-le et la tâche reste sur ce Mac. L’organisation ne la voit pas.',
            'Une tâche privée s’exécute toujours sur ce Mac.',
          ],
        },
        roles: {
          title: 'Rôles et accès',
          blocks: [
            'Chaque personne d’une organisation a le rôle <strong>Owner</strong>, <strong>Admin</strong> ou <strong>Member</strong>. Les propriétaires et les administrateurs invitent des personnes et choisissent quelles équipes ont accès à chaque projet.',
            'L’accès à une équipe a quatre niveaux :',
            [
              '<strong>None</strong> : l’équipe est masquée pour la personne.',
              '<strong>View</strong> : la personne lit la conversation et les résultats, mais ne peut pas écrire.',
              '<strong>Chat</strong> : elle lit et écrit dans le canal de l’équipe.',
              '<strong>Manage</strong> : elle modifie aussi l’équipe et la liste des personnes qui y ont accès.',
            ],
            'Les propriétaires et les administrateurs tiennent leur accès de leur rôle. Une organisation a besoin d’au moins un propriétaire : le dernier propriétaire transmet donc la propriété avant de partir.',
          ],
        },
        invite: {
          title: 'Inviter des personnes',
          blocks: [
            'Invitez une personne par e-mail ou donnez-lui un code d’invitation. Le code compte 8 caractères et existe aussi sous forme de lien et de QR code. Il est valable 7 jours.',
            'La personne saisit le code ou le lien dans <strong>Settings → Organizations</strong>. Il faut un compte RigOne pour rejoindre l’organisation, et l’invitation attend pendant la connexion.',
            'Un code déjà utilisé, révoqué ou expiré ne fonctionne plus. Demandez-en un nouveau à un administrateur.',
          ],
        },
        domains: {
          title: 'Rejoindre par domaine e-mail',
          blocks: [
            'Dans <strong>Email domains</strong>, une organisation peut ajouter un domaine comme example.com. RigOne vous donne un enregistrement TXT à ajouter là où vous gérez le domaine, puis le vérifie.',
            'Les personnes qui ont une adresse vérifiée sur ce domaine se voient proposer de rejoindre l’organisation. Rejoindre ne partage jamais leurs dossiers ni leur Mac.',
            'Un domaine ne peut être vérifié que par une seule organisation.',
          ],
        },
      },
    },
    computers: {
      title: 'Ordinateurs et stations',
      summary: 'Une tâche s’exécute sur ce Mac, sauf si vous l’envoyez vers un autre ordinateur de votre organisation. Avant de démarrer, elle indique où elle s’exécute et qui paie.',
      sections: {
        where: {
          title: 'Où s’exécute une tâche',
          blocks: [
            'Une nouvelle tâche s’exécute sur <strong>This Mac</strong>. Dans un dossier connecté à une organisation, vous pouvez aussi choisir <strong>Automatic</strong>, pour que l’organisation choisisse un ordinateur, ou un ordinateur précis par son nom.',
            'Pour envoyer une tâche vers un autre ordinateur, choisissez <strong>One agent</strong>.',
            'Vous pouvez aussi exiger un système : macOS, Linux ou Windows.',
          ],
        },
        paid: {
          title: 'Qui paie',
          blocks: [
            'Avant de démarrer, une tâche affiche <strong>Runs on</strong> et <strong>Paid by</strong>. Ce sont les apps d’agents de l’ordinateur qui fait le travail qui exécutent la tâche ; <strong>Paid by</strong> indique donc à qui sont les comptes qui paient : une personne ou une clé de l’organisation.',
          ],
        },
        stations: {
          title: 'Stations',
          blocks: [
            'Une station est un ordinateur qui prend des tâches de l’organisation : un Mac partagé, ou une machine sans écran qui exécute <code>rig-server</code>.',
            'Une station travaille sur la branche poussée : elle clone le dépôt ou le met à jour avec un pull. Les changements que vous n’avez pas poussés ne vont jamais sur une station. RigOne vous demande de pousser la branche ou de garder la tâche sur ce Mac.',
            'Sur une station, connectez-vous à RigOne, à GitHub et aux apps d’agents avec des comptes prévus pour le travail de l’organisation, pas avec vos comptes personnels.',
            'Pour partager un Mac, ouvrez <strong>Computers</strong> et choisissez un niveau sous <strong>Share this Mac</strong> : <strong>Don’t share this Mac</strong>, <strong>Only my teams</strong>, <strong>My teams in this organization</strong> ou <strong>Organization work</strong>. Vous réglez aussi les horaires, la limite de coût, le forfait de qui paie et si le Mac ne prend du travail que sur secteur.',
            'Un compte utilisateur macOS distinct, réservé à RigOne, tient vos propres fichiers, mots de passe et connexions à l’écart des étapes d’équipe. C’est une recommandation, pas une obligation.',
          ],
        },
        logs: {
          title: 'Ce que voit l’organisation',
          blocks: [
            'Le journal des étapes reste sur l’ordinateur qui a fait le travail. L’organisation voit les messages, les questions, l’avancement et le résultat.',
          ],
        },
        add: {
          title: 'Ajouter un ordinateur',
          blocks: [
            'Dans <strong>Settings → Organizations</strong>, ouvrez l’organisation, puis <strong>Computers → Add a computer</strong>. Il y a trois choix : <strong>On this computer</strong>, <strong>On another computer (command)</strong> et <strong>Server from MonoOne</strong>.',
            '<strong>On another computer (command)</strong> prépare une commande pour <code>rig-server</code>, RigOne sans fenêtre, sur Ubuntu ou dans Docker. C’est un propriétaire ou un administrateur qui la crée. La commande ne fonctionne qu’une fois et expire vite ; si elle a expiré, créez-en une nouvelle.',
            'Sur cet ordinateur, connectez-vous à <code>rig-server</code> avec un compte distinct qui rejoindra l’organisation. Collez la commande dans un terminal Bash privé, avec l’historique désactivé, puis lancez <code>rig-server</code>. L’ordinateur apparaît alors dans la liste.',
          ],
        },
        offline: {
          title: 'Quand un ordinateur n’est plus disponible',
          blocks: [
            'Si un ordinateur qui exécute une tâche se met en veille, cesse de répondre, ou si RigOne s’y ferme ou se met à jour, RigOne peut déplacer le travail vers un autre ordinateur de l’organisation. La tâche indique alors de quel ordinateur vient le travail, et pourquoi.',
            '<strong>Computers</strong> affiche l’état de chaque ordinateur : <strong>Working</strong>, <strong>Idle</strong>, <strong>Leaving</strong>, <strong>Asleep</strong> ou <strong>Offline</strong>. Rabattre l’écran d’un Mac qui fonctionne sur batterie le met hors ligne.',
          ],
        },
      },
    },
    servers: {
      title: 'Serveurs de MonoOne',
      summary: 'Un serveur de MonoOne est une machine distincte réservée à une organisation. Il fonctionne comme n’importe quel autre ordinateur de l’organisation.',
      sections: {
        machine: {
          title: 'La machine',
          blocks: [
            'Chaque organisation reçoit sa propre machine virtuelle chez Amazon Web Services, dans la région de Stockholm (eu-north-1). Elle apparaît dans <strong>Computers</strong> quand elle est prête.',
            'Les offres diffèrent par la taille de la machine et du disque :',
            [
              '<strong>{planStart}</strong> : {specsStart}, {priceStart} par mois.',
              '<strong>{planBusiness}</strong> : {specsBusiness}, {priceBusiness} par mois.',
              '<strong>{planPro}</strong> : {specsPro}, {pricePro} par mois.',
            ],
            'Les prix sont hors TVA. Avec la facturation annuelle, vous payez {discount} de moins.',
          ],
        },
        sleep: {
          title: 'Veille et réveil',
          blocks: [
            'Le serveur se met en veille après {idle} minutes sans travail et se réveille quand l’organisation lui envoie une tâche.',
          ],
        },
        ai: {
          title: 'Qui paie quoi',
          blocks: [
            'MonoOne paie la machine. Vous payez les modèles d’IA qu’utilisent les agents du serveur, directement à leurs fournisseurs, avec vos propres comptes.',
            'Sur le serveur, vous pouvez vous connecter avec un abonnement du fournisseur ou utiliser une clé API. Pour le travail qui s’exécute sans vous, nous recommandons une clé API lorsque le fournisseur en propose une.',
          ],
        },
        buy: {
          title: 'Acheter un serveur',
          blocks: [
            'Le propriétaire de l’organisation achète un serveur dans RigOne, sous <strong>Add a computer → Server from MonoOne</strong> ou avec <strong>{openApp}</strong> sur la <a href="{pricing}">page des tarifs</a>. Le paiement passe par Stripe.',
            'Un serveur fonctionne avec Free ou Team. C’est un abonnement distinct.',
            'En achetant, vous acceptez les <a href="{terms}">conditions des services payants</a> et le <a href="{dpa}">contrat de sous-traitance</a>. MonoOne traite pour votre compte les données de l’organisation présentes sur le serveur.',
          ],
        },
        end: {
          title: 'À la fin de l’offre',
          blocks: [
            'Avant la fin du service, vous pouvez télécharger les données du serveur. À la fin du service, MonoOne supprime le serveur avec son disque, puis supprime les sauvegardes à l’expiration de leur durée de conservation. Sur demande, MonoOne confirme la suppression.',
          ],
        },
      },
    },
    engines: {
      title: 'Moteurs et modèles locaux',
      summary: 'RigOne lance les agents de code que vous installez et auxquels vous vous connectez vous-même : Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI et les agents ACP.',
      sections: {
        apps: {
          title: 'Apps d’agents',
          blocks: [
            'RigOne fonctionne avec Claude Code, Codex, OpenCode, Gemini CLI et Antigravity CLI. Installez ceux que vous voulez et connectez-vous à chacun dans un terminal. Chaque exécution utilise votre propre forfait ou votre propre clé chez ce fournisseur.',
            'Activez ou désactivez chacun dans <strong>Settings → Agent apps</strong>. Si RigOne n’en trouve pas un, installez-le, puis appuyez sur <strong>Retry</strong> dans la barre latérale.',
          ],
        },
        acp: {
          title: 'Agents ACP',
          blocks: [
            'D’autres agents de code qui parlent l’Agent Client Protocol (ACP) fonctionnent aussi. Activez-les dans <strong>Settings → ACP agents</strong>. RigOne cherche ceux qui sont installés sur ce Mac, et <strong>Custom ACP agent</strong> ajoute le vôtre.',
            'Les agents ACP n’ont pas les vérifications de commandes de RigOne. Ce sont leurs copies de travail et les cartes d’approbation que vous voyez qui protègent vos fichiers.',
          ],
        },
        local: {
          title: 'Modèles locaux',
          blocks: [
            'Ollama et LM Studio ne sont pas des moteurs à part entière. Ils servent des modèles sur votre Mac, et un moteur les utilise.',
            'Choisissez un modèle de ce Mac dans la liste des modèles d’un agent. Claude Code ne peut pas exécuter de modèle de ce Mac ; utilisez Codex pour cela.',
            'Un modèle sur ce Mac est joignable à localhost, 127.0.0.1 ou [::1] avec un numéro de port. Ollama écoute en général sur <code>http://127.0.0.1:11434</code>, LM Studio sur <code>http://127.0.0.1:1234</code>.',
          ],
        },
        missing: {
          title: 'Un moteur absent d’un autre ordinateur',
          blocks: [
            'Chaque ordinateur a ses propres apps d’agents. Sur un ordinateur qui n’a pas celle dont un agent a besoin, l’agent porte la mention <strong>not on this computer</strong>. Installez l’app sur cet ordinateur ou connectez-vous-y, ou choisissez-en une autre.',
          ],
        },
      },
    },
    routines: {
      title: 'Routines et webhooks',
      summary: 'Une routine d’équipe envoie un message ou crée une tâche au moment que vous choisissez. Avec une adresse publique, des services sur internet peuvent aussi la lancer.',
      sections: {
        routine: {
          title: 'Routines',
          blocks: [
            'Une routine appartient à une équipe. Elle envoie un message ou crée une tâche au moment que vous choisissez : à quelques minutes d’intervalle, toutes les heures, tous les jours, les jours ouvrés, chaque semaine, ou selon une ligne cron.',
            'Ouvrez les routines de l’équipe et choisissez <strong>Add routine</strong>.',
          ],
        },
        address: {
          title: 'Une adresse publique',
          blocks: [
            'La routine d’une équipe d’une organisation peut avoir une adresse publique. Choisissez <strong>Turn on public address</strong>. Des services sur internet peuvent alors lancer la routine avec une requête POST signée.',
            '<strong>Turn off</strong> y met fin : les services ne peuvent plus lancer la routine depuis internet.',
          ],
        },
        signature: {
          title: 'Requêtes signées',
          blocks: [
            'Donnez au service émetteur l’adresse et le secret de signature. Chaque routine a son propre secret. Le service signe les requêtes selon Standard Webhooks, et RigOne refuse une requête dont la signature est incorrecte.',
            '<strong>Make new secret</strong> remplace le secret. Le secret actuel cesse aussitôt de fonctionner.',
          ],
        },
        waiting: {
          title: 'Quand l’ordinateur est en veille',
          blocks: [
            'La routine s’exécute sur un ordinateur de l’organisation. Quand cet ordinateur est en veille, la requête l’attend.',
          ],
        },
        requests: {
          title: 'Requêtes récentes',
          blocks: [
            '<strong>Recent requests</strong> liste ce qui est arrivé et ce qui en est résulté : <strong>Waits for this computer</strong>, <strong>Started the routine</strong>, <strong>Refused</strong> ou <strong>Did not work</strong>.',
            '<strong>Send again</strong> livre de nouveau une requête.',
          ],
        },
      },
    },
    chrome: {
      title: 'Panneau Chrome et plugins',
      summary: 'L’extension RigOne permet aux agents de travailler dans les onglets Chrome que vous partagez, et vous permet de discuter avec eux depuis le panneau latéral. Les plugins n’ajoutent que les parties que vous voulez.',
      sections: {
        panel: {
          title: 'L’extension Chrome',
          blocks: [
            'Ajoutez l’extension RigOne au profil Chrome que vous utilisez pour le travail, puis connectez-la dans <strong>Settings → Chrome</strong>.',
            'Les agents travaillent uniquement dans les onglets que vous partagez ou que vous les laissez ouvrir, avec vos connexions. RigOne vous demande avant de travailler sur un nouveau site, et vous pouvez reprendre un onglet à tout moment. Il ne saisit ni mots de passe, ni codes, ni numéros de carte.',
            'Ce que l’extension fait des données : sa <a href="{chromePrivacy}">politique de confidentialité</a> (en anglais).',
          ],
        },
        chat: {
          title: 'Discuter dans le panneau latéral',
          blocks: [
            'Ouvrez le panneau RigOne depuis la barre d’outils de Chrome. Dans <strong>Chat</strong>, choisissez un dossier et un agent, puis écrivez votre message. <strong>Attach current tab</strong> donne à l’agent la page sur laquelle vous êtes.',
            'Une discussion est soit un <strong>Private chat</strong>, soit une <strong>Organization task</strong>. Quand l’agent ouvre une carte, répondez-y avant d’envoyer le message suivant.',
          ],
        },
        plugins: {
          title: 'Plugins',
          blocks: [
            'Les plugins se trouvent dans <strong>Settings → Plugins</strong>, avec les onglets <strong>Installed</strong> et <strong>Store</strong>. Les paquets de la boutique sont signés, et une modification prend effet après le redémarrage de RigOne.',
            'Les plugins disponibles : la <a href="{plugins}">page des plugins</a>. La boîte à outils pour les auteurs de plugins est sous licence MIT, voir <a href="{license}">Licence</a>.',
          ],
        },
      },
    },
    billing: {
      title: 'Offres et facturation',
      summary: 'RigOne est gratuit. Une organisation ne paie que pour avoir plus de personnes ou pour un serveur de MonoOne.',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            'L’app est gratuite, y compris au travail. Avec Free, une organisation compte jusqu’à {freeSeats} personnes.',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team coûte {priceTeam} par personne et par mois. Vous choisissez le nombre de places payantes.',
            'Avec la facturation annuelle, chaque offre payante coûte {discount} de moins : Team revient alors à {priceTeamYear} par personne et par mois.',
          ],
        },
        servers: {
          title: 'Serveurs',
          blocks: [
            '{planStart} coûte {priceStart}, {planBusiness} {priceBusiness} et {planPro} {pricePro} par mois. Ce que chacun comprend : <a href="{servers}">Serveurs de MonoOne</a>.',
          ],
        },
        tax: {
          title: 'Prix et TVA',
          blocks: [
            'Les prix sont en euros et hors TVA. Stripe Tax calcule la taxe à partir de vos coordonnées de facturation et vérifie les numéros de TVA de l’UE via VIES. Vous voyez le total avant de payer.',
            'Le propriétaire de l’organisation paie avec Stripe dans RigOne et trouve les factures dans le portail de facturation Stripe.',
          ],
        },
        cancel: {
          title: 'Résilier',
          blocks: [
            'Résiliez dans RigOne avant le renouvellement. Vous conservez l’accès jusqu’à la fin de la période payée. Team et un serveur se résilient séparément.',
            'Toutes les offres côte à côte : <a href="{pricing}">Tarifs</a>.',
          ],
        },
      },
    },
    license: {
      title: 'Licence',
      summary: 'RigOne est gratuit, y compris au travail. Les versions publiées sous AGPL-3.0 le restent ; l’EULA s’applique dès la première version dotée d’un écran d’acceptation.',
      sections: {
        free: {
          title: 'Gratuit, y compris au travail',
          blocks: [
            'Vous pouvez utiliser RigOne sans payer, à titre privé, en entreprise et dans le travail pour des clients. Vous payez vos fournisseurs d’IA, et MonoOne seulement si vous choisissez Team ou un serveur.',
          ],
        },
        agpl: {
          title: 'Versions sous AGPL-3.0',
          blocks: [
            'Toutes les versions antérieures à la première qui vous demande d’accepter la licence à l’écran au premier lancement ont été publiées sous GNU AGPL-3.0. Ces versions restent sous AGPL-3.0, avec les droits que cette licence donne, dont le droit à leur code source.',
          ],
        },
        eula: {
          title: 'L’EULA',
          blocks: [
            'Dès la première version dotée d’un écran d’acceptation, le <a href="{eula}">contrat de licence (EULA)</a> s’applique et le code source est fermé. Vous l’acceptez à la première ouverture de cette version.',
            'Les services payants relèvent des <a href="{terms}">conditions des services payants</a>.',
          ],
        },
        mit: {
          title: 'Boîte à outils pour plugins',
          blocks: [
            'La boîte à outils pour les auteurs de plugins (SDK) et les plugins d’exemple sont sous licence MIT. L’EULA ne les couvre pas.',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: 'Juridique',
    documentsLabel: 'Documents juridiques',
    onThisPage: 'Sur cette page',
    updated: 'Dernière modification',
    version: 'Version {version}',
    bindingHtml: 'Cette traduction est fournie à titre d’information. Seule la <a href="{polish}">version polonaise</a> fait foi.',
    bindingSelf: 'Cette version fait foi.',
    extensionPrivacy: 'Confidentialité de RigOne for Chrome',
    controller: {
      role: {
        eula: 'Concédant',
        terms: 'Prestataire',
        privacy: 'Responsable du traitement',
        dpa: 'Sous-traitant',
      },
      entity: '{name}, entrepreneur individuel exerçant sous la raison commerciale « {firm} » (marque {brand})',
      address: 'Adresse',
      country: 'Pologne',
    },
    documents: {
      eula: { short: 'Contrat de licence (EULA)' },
      terms: { short: 'Conditions des services payants' },
      privacy: { short: 'Politique de confidentialité' },
      dpa: { short: 'Contrat de sous-traitance (DPA)' },
    },
    eula: {
      title: 'Contrat de licence (EULA) — RigOne',
      description: 'Les conditions auxquelles vous pouvez utiliser gratuitement l’app RigOne pour macOS, y compris en entreprise : étendue de la licence, versions sous AGPL, télémétrie, responsabilité et droit applicable.',
      breadcrumb: 'Contrat de licence',
      heading: 'Contrat de licence utilisateur final (EULA)',
      lead: 'Ce contrat fixe les conditions auxquelles vous pouvez utiliser l’app RigOne pour macOS. RigOne est gratuit, y compris pour travailler en entreprise et pour des clients. Vous acceptez le contrat d’un clic sur l’écran d’acceptation au premier lancement d’une version couverte par ce contrat.',
      sections: {
        scope: {
          title: 'Parties et objet du contrat',
          blocks: [
            'Le contrat est conclu entre le concédant indiqué ci-dessus, qui publie RigOne sous la marque MonoOne (« MonoOne », « nous »), et la personne ou l’entreprise qui installe ou ouvre RigOne (« vous »). Si vous acceptez le contrat au nom d’une entreprise ou d’une autre organisation, vous déclarez pouvoir la représenter à cette fin.',
            'Le contrat porte sur l’app RigOne pour macOS, avec ses mises à jour, sa documentation et les plugins inclus dans l’app (le « Programme »). Le Programme est un contenu numérique au sens de la loi polonaise relative aux droits des consommateurs, c’est-à-dire des données produites et fournies sous forme numérique. Les fonctions d’un compte MonoOne sont des services numériques ; la section 6 les décrit.',
            'Vous concluez le contrat en cliquant sur <strong>Accept</strong> dans la fenêtre que RigOne affiche à la première ouverture. Cette fenêtre renvoie au texte complet du contrat, qui figure aussi sur cette page et que vous pouvez enregistrer ou imprimer à tout moment.',
          ],
        },
        versions: {
          title: 'Versions sous AGPL et versions sous ce contrat',
          blocks: [
            'Toutes les versions de RigOne antérieures à la première qui exige d’accepter ce contrat à l’écran au premier lancement ont été publiées sous la GNU Affero General Public License version 3 (AGPL-3.0). Ces versions restent sous AGPL-3.0, y compris après la publication de versions plus récentes, avec les droits que cette licence donne à leurs destinataires, dont le droit au code source de ces versions.',
            'Ce contrat s’applique dès la première version qui exige de l’accepter à l’écran au premier lancement. En l’acceptant, vous utilisez une telle version aux conditions de ce contrat. Cela ne modifie pas vos droits sur les copies des versions publiées sous AGPL-3.0.',
            'La boîte à outils pour les auteurs de plugins (SDK) et les plugins d’exemple sont mis à disposition sous la licence MIT, dont le texte les accompagne. Ce contrat ne les couvre pas.',
          ],
        },
        license: {
          title: 'Licence',
          blocks: [
            'Nous vous accordons une licence non exclusive et gratuite d’utilisation du Programme, sans limite territoriale, pour la durée du contrat (section 12). La licence couvre l’usage privé et commercial, y compris en entreprise et dans le travail pour des clients.',
            'Dans le cadre de la licence, vous pouvez :',
            [
              'télécharger le Programme depuis les sources indiquées sur ce site et l’installer sur un nombre quelconque de Mac utilisés par vous ou votre organisation ;',
              'lancer, afficher et utiliser le Programme, y compris le reproduire de manière permanente ou temporaire dans la mesure où son utilisation l’exige (article 74, paragraphe 4, point 1, de la loi polonaise sur le droit d’auteur et les droits voisins) ;',
              'faire une copie de sauvegarde lorsque cela est nécessaire pour utiliser le Programme (article 75, paragraphe 2, point 1, de cette loi).',
            ],
            'La licence n’est pas cessible et ne comprend pas le droit de concéder des sous-licences. Chaque personne de votre organisation qui utilise le Programme accepte ce contrat en son propre nom à la première ouverture.',
            'Tous les droits que le contrat n’accorde pas expressément restent les nôtres. La licence ne couvre pas les noms et signes RigOne, MonoOne et IndexOne.',
          ],
        },
        limits: {
          title: 'Ce que la licence ne couvre pas',
          blocks: [
            'Sans notre accord, vous ne pouvez pas :',
            [
              'décompiler, désassembler ou reconstituer d’une autre manière le code source du Programme, sous réserve du paragraphe ci-dessous ;',
              'traduire, adapter ou modifier le Programme, y compris supprimer ou contourner sa signature et ses protections ;',
              'distribuer, louer ou prêter le Programme ou ses copies ; vous pouvez en revanche partager un lien vers ce site, depuis lequel chacun télécharge le Programme lui-même ;',
              'supprimer ou modifier les mentions relatives aux droits d’auteur, aux licences et aux auteurs ;',
              'utiliser le Programme de manière illicite ou portant atteinte aux droits d’autrui.',
            ],
            'Ces restrictions ne s’appliquent pas aux actes que la loi polonaise sur le droit d’auteur et les droits voisins autorise sans le consentement du titulaire des droits. Vous conservez en particulier le droit d’observer, d’étudier et de tester le fonctionnement du Programme afin d’en comprendre les idées et les principes, ainsi que de reproduire le code ou d’en traduire la forme lorsque cela est nécessaire pour obtenir l’interopérabilité d’un programme créé de façon indépendante, aux conditions de l’article 75, paragraphes 2 et 3, de cette loi. Les clauses contraires à ces règles sont nulles (article 76).',
            'Les restrictions ne s’appliquent pas non plus aux composants open source, qui sont régis par leurs propres licences (section 5).',
          ],
        },
        components: {
          title: 'Composants de tiers, apps d’agents et modèles',
          blocks: [
            'Le Programme contient des composants open source. Chacun est régi par sa propre licence, et leur liste, avec le texte des licences, accompagne le Programme. Lorsque la licence d’un composant vous donne des droits plus étendus que ce contrat, c’est cette licence qui s’applique au composant.',
            'RigOne lance des apps d’agents comme Claude Code, Codex, OpenCode ou Gemini CLI et se connecte aux fournisseurs de modèles et aux services que vous choisissez. Vous les installez, vous vous y connectez et vous les payez dans le cadre de vos propres contrats avec leurs fournisseurs. Ce contrat ne vous donne aucun droit sur eux, et nous ne sommes pas responsables de leur fonctionnement, de leur disponibilité ni de leurs coûts.',
          ],
        },
        services: {
          title: 'Compte MonoOne, services payants et données personnelles',
          blocks: [
            'Le Programme fonctionne sans compte. Boards, les organisations, les projets d’équipe, le partage et l’accès à distance nécessitent un compte MonoOne. Ces fonctions sont des services numériques que nous fournissons gratuitement aux conditions de ce contrat.',
            'Les services payants, comme l’offre Team et les serveurs fournis par MonoOne, sont fournis selon les <a href="{terms}">conditions des services payants</a>. Lorsque vous utilisez un serveur fourni par MonoOne, nous traitons les données de votre organisation en tant que sous-traitant, sur la base du <a href="{dpa}">contrat de sous-traitance</a>.',
            'La façon dont nous traitons les données personnelles est décrite dans la <a href="{privacy}">politique de confidentialité</a>.',
          ],
        },
        content: {
          title: 'Votre code et vos fichiers',
          blocks: [
            'Nous n’acquérons aucun droit sur le code, les fichiers ou les autres contenus sur lesquels vous travaillez dans RigOne, ni sur les résultats du travail des agents. Le Programme fonctionne sur votre Mac, dans les dossiers que vous ouvrez.',
            'Les agents peuvent créer, modifier et supprimer des fichiers et exécuter des commandes dans vos dossiers. RigOne affiche ces modifications pour relecture, mais c’est vous qui décidez de ce que vous acceptez et de ce que vous publiez. Avant que des agents travaillent sur des données importantes, faites-en une sauvegarde.',
          ],
        },
        telemetry: {
          title: 'Télémétrie',
          blocks: [
            'Le Programme n’envoie ni télémétrie, ni données d’analyse, ni rapports de plantage, ni à nous ni à qui que ce soit. Les connexions qu’établit le Programme, par exemple pour télécharger les mises à jour et la liste des plugins ou pour fournir les fonctions du compte, sont décrites dans la <a href="{privacy}">politique de confidentialité</a>.',
            'Si le Programme doit un jour collecter des données d’utilisation, nous décrirons d’abord, dans une nouvelle version de ce contrat et de la politique de confidentialité, quelles données il collecte, quand et dans quel but. La collecte n’aura lieu qu’avec votre consentement, et vous pourrez la désactiver à tout moment dans les réglages de l’app.',
          ],
        },
        updates: {
          title: 'Mises à jour',
          blocks: [
            'Nous publions les mises à jour dans les versions publiées de ce site sur GitHub, et RigOne les télécharge depuis cet emplacement (Settings → About). Les notes de version sur ce site décrivent ce que change chaque version.',
            'Si vous êtes un consommateur, nous vous informons des mises à jour, y compris des mises à jour de sécurité, nécessaires pour maintenir la conformité du Programme au contrat, ainsi que des conséquences de leur non-installation. Nous ne sommes pas responsables d’un défaut de conformité qui résulte uniquement du fait que vous n’installez pas une telle mise à jour dans un délai raisonnable (article 43k, paragraphes 3 et 4, de la loi polonaise relative aux droits des consommateurs).',
          ],
        },
        warranty: {
          title: 'Absence de garantie',
          blocks: [
            'Le Programme est gratuit et nous le mettons à disposition en l’état. Dans la mesure permise par la loi, nous ne garantissons pas qu’il fonctionnera sans interruption ni erreur, qu’il répondra à vos attentes ou qu’il fonctionnera avec chaque app d’agent et chaque modèle.',
            'Si vous êtes un consommateur ou un entrepreneur individuel bénéficiant des droits du consommateur, vous conservez tous les droits qui ne peuvent pas être exclus par contrat, en particulier ceux du chapitre 5b de la loi polonaise relative aux droits des consommateurs sur la conformité des contenus numériques et des services numériques au contrat. Les clauses moins favorables pour vous que cette loi ne vous lient pas (article 7 de cette loi).',
          ],
        },
        liability: {
          title: 'Responsabilité',
          blocks: [
            'Nous ne sommes pas responsables des dommages résultant de l’utilisation du Programme ou de l’impossibilité de l’utiliser, y compris la perte de données, de code ou de bénéfices et les effets des actions des agents et des commandes que vous approuvez, sauf si nous avons causé le dommage intentionnellement.',
            'Cette limitation ne s’applique pas aux dommages corporels, à la responsabilité envers un consommateur ou un entrepreneur individuel bénéficiant des droits du consommateur que la loi ne permet pas d’exclure ni de limiter de manière significative (article 385³, points 1 et 2, et article 385⁵ du Code civil polonais), ni aux autres cas dans lesquels la loi interdit de limiter la responsabilité.',
          ],
        },
        term: {
          title: 'Durée et fin du contrat',
          blocks: [
            'Le contrat est conclu pour une durée indéterminée. Vous pouvez y mettre fin à tout moment en supprimant le Programme de tous vos ordinateurs.',
            'Nous pouvons résilier le contrat pour un motif sérieux, en particulier une violation grave de la section 4, avec un préavis de 30 jours.',
            'À la fin du contrat, vous cessez d’utiliser le Programme et supprimez ses copies. Les fichiers que le Programme a enregistrés sur votre Mac vous appartiennent et restent en place. La fin du contrat n’affecte pas vos droits sur les versions publiées sous AGPL-3.0.',
          ],
        },
        changes: {
          title: 'Versions du contrat et modifications du Programme',
          blocks: [
            'La version et la date de la dernière modification du contrat figurent en haut de cette page. Lorsque nous publions une nouvelle version, RigOne vous demande de l’accepter la première fois que vous ouvrez la version du Programme à laquelle elle s’applique. Si vous ne l’acceptez pas, vous pouvez continuer à utiliser la version installée aux conditions précédentes.',
            'Nous pouvons modifier le Programme et les fonctions gratuites du compte pour les motifs légitimes suivants :',
            [
              'pour en assurer la sécurité ou corriger une erreur ;',
              'pour les adapter aux évolutions de la loi, de macOS ou des services avec lesquels ils fonctionnent, y compris les apps d’agents et les fournisseurs de modèles ;',
              'pour les faire évoluer en ajoutant, modifiant ou retirant des fonctions.',
            ],
            'Une modification ne vous coûte rien, et nous l’annonçons dans les notes de version. Si vous êtes un consommateur et qu’une modification affecte de manière significative et négative votre accès à un service numérique ou son utilisation, nous vous en informerons à l’avance, et vous disposez des droits prévus à l’article 43q de la loi polonaise relative aux droits des consommateurs.',
          ],
        },
        law: {
          title: 'Droit applicable et litiges',
          blocks: [
            'Le contrat est régi par le droit polonais. Si vous êtes un consommateur ayant votre résidence habituelle dans un autre pays, le choix du droit polonais ne vous prive pas de la protection que vous assurent les dispositions impératives du droit de ce pays (article 6, paragraphe 2, du règlement Rome I).',
            'Les litiges avec des professionnels sont tranchés par le tribunal compétent pour le siège du concédant à Człuchów. Cela ne s’applique pas aux consommateurs ni aux entrepreneurs individuels bénéficiant des droits du consommateur : leurs litiges sont tranchés par le tribunal compétent selon la loi, et un consommateur d’un autre pays de l’Union européenne peut aussi nous assigner devant les tribunaux du lieu où il vit (article 18 du règlement Bruxelles I bis).',
            'Un consommateur peut aussi recourir au règlement extrajudiciaire des litiges. L’Office polonais de la concurrence et de la protection des consommateurs indique les organismes qui y aident sur <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Le contrat est rédigé en polonais et cette version fait foi. Les autres versions linguistiques sont des traductions fournies à titre d’information.',
          ],
        },
        contact: {
          title: 'Contact',
          blocks: [
            'Pour toute question concernant ce contrat, écrivez à l’adresse postale du concédant indiquée en haut de cette page.',
            'Les questions sans données personnelles et les signalements de bugs peuvent être déposés dans le <a href="{issues}">système de signalement public</a>. N’y publiez ni données personnelles, ni informations de compte, ni secrets.',
          ],
        },
      },
    },
    terms: {
      title: 'Conditions des services payants — RigOne',
      description: 'Les règles de l’offre Team et des serveurs fournis par MonoOne : offres, paiements, durée et renouvellement, résiliation, remboursements, droit de rétractation et réclamations.',
      breadcrumb: 'Conditions des services payants',
      heading: 'Conditions des services payants',
      lead: 'Ces conditions fixent les règles des services payants de RigOne : l’offre Team et les serveurs fournis par MonoOne. Elles décrivent les offres, les paiements, la durée et le renouvellement, la résiliation, les remboursements, le droit de rétractation et les réclamations. Les services payants ne sont pas encore en vente.',
      sections: {
        scope: {
          title: 'Prestataire et champ d’application',
          blocks: [
            'Les services payants sont fournis par le prestataire indiqué ci-dessus, qui publie RigOne sous la marque MonoOne (« MonoOne », « nous »). Ces conditions fixent les règles de fourniture de ces services par voie électronique et font partie du contrat que vous concluez avec nous (« vous », le « Client »).',
            'L’app RigOne est gratuite. Le <a href="{eula}">contrat de licence (EULA)</a> s’applique dès la première version avec un écran d’acceptation. Les présentes conditions ne modifient pas ce contrat. Le traitement des données personnelles est décrit dans la <a href="{privacy}">politique de confidentialité</a>, et le traitement des données des organisations sur les serveurs fournis par MonoOne dans le <a href="{dpa}">contrat de sous-traitance</a>.',
            'Les services payants ne sont pas encore en vente. Jusqu’à leur lancement, ces conditions sont fournies à titre d’information et ne constituent pas une offre. Avant de conclure un contrat, vous les verrez à nouveau et accepterez la version en vigueur à ce moment-là.',
          ],
        },
        definitions: {
          title: 'Définitions',
          blocks: [
            [
              '<strong>Consommateur</strong> — une personne physique qui conclut avec nous un contrat sans lien direct avec son activité commerciale ou professionnelle ;',
              '<strong>Entrepreneur individuel bénéficiant des droits du consommateur</strong> — une personne physique qui conclut un contrat directement lié à son activité commerciale lorsqu’il ressort du contrat qu’il n’a pas pour elle de caractère professionnel (article 7aa de la loi polonaise relative aux droits des consommateurs, article 385⁵ du Code civil polonais) ; elle dispose des droits décrits aux sections 10 et 11 ;',
              '<strong>Organisation</strong> — l’organisation dans RigOne pour laquelle le Client achète le service, avec ses membres ;',
              '<strong>Contenu numérique</strong> — des données produites et fournies sous forme numérique (article 2, point 5, de la loi polonaise relative aux droits des consommateurs) ;',
              '<strong>Service numérique</strong> — un service permettant de créer, de traiter ou de stocker des données sous forme numérique ou d’y accéder, de partager ces données ou d’interagir d’une autre manière avec elles (article 2, point 5a, de cette loi) ;',
              '<strong>Période de facturation</strong> — un mois ou une année, que vous payez d’avance.',
            ],
            'Les services payants visés par ces conditions sont des services numériques fournis de manière continue. L’app RigOne est un contenu numérique que nous fournissons gratuitement.',
          ],
        },
        plans: {
          title: 'Offres',
          blocks: [
            'Nous proposons les offres suivantes :',
            [
              '<strong>Free</strong> — l’app RigOne et les fonctions du compte MonoOne sans frais ;',
              '<strong>Team</strong> — une offre pour une organisation, facturée par personne de l’organisation ;',
              '<strong>Serveur Start, Serveur Business et Serveur Pro</strong> — un serveur fourni par MonoOne : une machine virtuelle distincte pour une seule organisation chez Amazon Web Services, dans la région de Stockholm (eu-north-1), sur laquelle RigOne exécute les tâches de l’organisation. Les offres diffèrent par la taille de la machine et du disque.',
            ],
            'Le serveur se met en veille après 5 minutes sans activité et se réveille lorsque l’organisation lui envoie une tâche. Nous payons la machine ; vous payez les modèles d’IA qu’utilisent les agents sur le serveur directement à leurs fournisseurs, avec vos propres comptes. Sur le serveur, vous pouvez vous connecter avec un abonnement d’un fournisseur ou utiliser une clé API ; nous recommandons une clé API.',
            'Nous indiquons le contenu des offres et leurs prix avant l’achat. Les prix sont en euros. Les consommateurs voient le prix TVA comprise. Une entreprise d’un autre pays de l’Union européenne disposant d’un numéro de TVA intracommunautaire valide reçoit une facture en autoliquidation.',
          ],
        },
        requirements: {
          title: 'Exigences techniques',
          blocks: [
            'Pour utiliser les services payants, vous avez besoin :',
            [
              'd’un Mac avec Apple Silicon, de macOS 13 ou plus récent et d’une version à jour de l’app RigOne ;',
              'd’un compte MonoOne et d’une connexion internet ;',
              'd’un navigateur web pour payer sur la page de paiement de Stripe ;',
              'de comptes chez les fournisseurs des apps d’agents ou des modèles que vous voulez utiliser, y compris sur un serveur fourni par MonoOne.',
            ],
            'Vous ne pouvez pas fournir de contenu illicite par l’intermédiaire des services.',
          ],
        },
        order: {
          title: 'Conclusion du contrat',
          blocks: [
            'Vous concluez le contrat dans l’app RigOne :',
            [
              'vous choisissez une offre et une période de facturation ;',
              'vous acceptez ces conditions et, pour un serveur fourni par MonoOne, également le contrat de sous-traitance ; nous enregistrons la version et l’heure de l’acceptation ;',
              'si vous êtes un consommateur ou un entrepreneur individuel bénéficiant des droits du consommateur et souhaitez que nous commencions le service avant la fin du délai de rétractation, vous le demandez expressément (section 10) ;',
              'vous payez sur la page de paiement de Stripe, qui s’ouvre dans votre navigateur.',
            ],
            'Le contrat est conclu lorsque le paiement est confirmé. Nous envoyons la confirmation du contrat, avec ces conditions et une trace de votre demande de commencement anticipé du service, à l’adresse e-mail de votre compte MonoOne.',
            'Nous mettons le service à disposition immédiatement après la conclusion du contrat, sauf disposition contraire de la section 10. Un serveur fourni par MonoOne apparaît dans la liste des ordinateurs de l’organisation lorsqu’il est prêt.',
          ],
        },
        payment: {
          title: 'Paiements et factures',
          blocks: [
            'Les paiements sont traités par Stripe (Stripe Payments Europe, Ltd., Irlande). La page de paiement affiche les moyens de paiement disponibles. Vous payez chaque période de facturation d’avance, à son début.',
            'Stripe calcule la TVA et émet une facture, que vous recevez par e-mail. Si vous achetez en tant qu’entreprise, saisissez sur la page de paiement votre nom, votre adresse et votre numéro de TVA ; nous vérifions les numéros de TVA intracommunautaires dans le système VIES.',
            'Si le paiement de la période suivante échoue, nous vous en informons par e-mail. Si le paiement n’arrive toujours pas, nous pouvons suspendre le service payant jusqu’à son règlement. La suspension ne supprime pas les données de l’organisation.',
          ],
        },
        renewal: {
          title: 'Durée et renouvellement',
          blocks: [
            'Vous payez une offre mensuellement ou annuellement. Avec le paiement annuel, le prix par mois est plus bas ; nous affichons les deux prix avant l’achat.',
            'Le contrat se renouvelle automatiquement pour une nouvelle période de facturation de même durée jusqu’à ce que vous le résiliiez (section 8). L’app affiche la date et le montant du renouvellement.',
            'Nous ne pouvons modifier le prix des périodes futures qu’en raison de changements des coûts d’infrastructure, des impôts ou de la loi. Nous annonçons un nouveau prix par e-mail au moins 30 jours avant le début de la période à laquelle il s’applique. Si vous ne l’acceptez pas, vous pouvez résilier sans frais avant le renouvellement.',
          ],
        },
        cancel: {
          title: 'Résiliation et changement d’offre',
          blocks: [
            'Vous pouvez résilier une offre à tout moment dans l’app ou en écrivant à l’adresse postale du prestataire. La résiliation prend effet à la fin de la période de facturation en cours : jusque-là, vous conservez le service payé ; ensuite, le contrat n’est pas renouvelé et l’organisation passe à l’offre Free.',
            'À la fin d’une offre de serveur, nous arrêtons le serveur et supprimons les données qu’il contient conformément au contrat de sous-traitance. Avant la fin de l’offre, vous pouvez télécharger ce dont vous avez besoin.',
            'Vous changez d’offre ou de nombre de personnes dans l’app. Avant que vous confirmiez un changement, nous indiquons quand il prend effet et comment le montant facturé évolue.',
          ],
        },
        refunds: {
          title: 'Remboursements',
          blocks: [
            'Après une résiliation, nous ne remboursons pas la partie non utilisée d’une période de facturation payée. Nous remboursons en revanche :',
            [
              'après une rétractation (section 10) ;',
              'après une réduction du prix ou une résolution du contrat pour défaut de conformité du service au contrat (section 11) ;',
              'lorsque vous résiliez le contrat en raison d’une modification du service (section 13) ou de ces conditions (section 15) — pour la partie non utilisée de la période ;',
              'lorsque nous cessons de fournir le service pour des raisons qui ne vous sont pas imputables — pour la partie non utilisée de la période.',
            ],
            'Nous remboursons sans retard injustifié et au plus tard dans un délai de 14 jours, en utilisant le même moyen de paiement que celui utilisé pour payer, sauf si vous acceptez expressément un autre moyen qui ne vous coûte rien.',
          ],
        },
        withdrawal: {
          title: 'Droit de rétractation',
          blocks: [
            'Si vous êtes un consommateur ou un entrepreneur individuel bénéficiant des droits du consommateur, vous pouvez vous rétracter d’un contrat conclu à distance dans un délai de 14 jours à compter du jour de sa conclusion, sans donner de motif et sans frais, sauf dans les cas décrits ci-dessous (article 27 et article 28, point 2, de la loi polonaise relative aux droits des consommateurs).',
            'Pour vous rétracter, envoyez-nous une déclaration de rétractation à l’adresse postale du prestataire indiquée en haut de cette page. Vous pouvez, sans y être obligé, utiliser le modèle de formulaire figurant à l’annexe 2 de la loi polonaise relative aux droits des consommateurs. Il suffit d’envoyer la déclaration avant l’expiration du délai (article 30).',
            'Les services payants sont des services numériques. Si, avant la fin des 14 jours, vous nous demandez expressément de commencer le service et reconnaissez que vous perdrez le droit de rétractation une fois le service pleinement exécuté (article 21, paragraphe 2), nous le commençons immédiatement. Si vous vous rétractez après une telle demande, vous payez le service fourni jusqu’à la rétractation, proportionnellement à son étendue (article 35). Le droit de rétractation prend fin lorsque le service a été pleinement exécuté avec votre accord exprès et préalable (article 38, paragraphe 1, point 1). Sans une telle demande, nous commençons le service une fois écoulés 14 jours depuis la conclusion du contrat.',
            'Il en va autrement du contenu numérique payant qui n’est pas fourni sur un support matériel : le droit de rétractation prend fin lorsque nous commençons à le fournir avec votre accord exprès et préalable, après vous avoir informé de la perte de ce droit, ce dont vous prenez acte, et après vous avoir envoyé une confirmation (article 38, paragraphe 1, point 13). L’app RigOne est gratuite, cette règle ne s’applique donc pas à elle.',
            'La section 9 décrit le remboursement après une rétractation.',
          ],
        },
        conformity: {
          title: 'Conformité du service au contrat',
          blocks: [
            'Nous sommes responsables de la conformité du service payant au contrat pendant toute la durée pendant laquelle nous devons le fournir selon le contrat (article 43l, paragraphe 3, de la loi polonaise relative aux droits des consommateurs).',
            'Si vous êtes un consommateur ou un entrepreneur individuel bénéficiant des droits du consommateur et que le service n’est pas conforme au contrat, vous pouvez :',
            [
              'exiger sa mise en conformité ; nous y procédons dans un délai raisonnable, sans inconvénient majeur pour vous et à nos frais (article 43m) ;',
              'déclarer une réduction du prix ou la résolution du contrat dans les cas prévus à l’article 43n, en particulier lorsque nous ne mettons pas le service en conformité. Vous ne pouvez pas résoudre le contrat lorsque le défaut de conformité est mineur.',
            ],
            'Nous remboursons le montant dû après une réduction du prix ou une résolution du contrat dans un délai de 14 jours à compter de la réception de votre déclaration (article 43o, paragraphe 6). Nous ne facturons pas la période pendant laquelle le service n’était pas conforme au contrat.',
          ],
        },
        complaints: {
          title: 'Réclamations',
          blocks: [
            'Envoyez une réclamation à l’adresse postale du prestataire indiquée en haut de cette page. Décrivez son objet et ce que vous demandez, et indiquez l’adresse e-mail de votre compte MonoOne afin que nous puissions la rattacher à votre contrat.',
            'Nous répondons dans un délai de 14 jours à compter de la réception de la réclamation, sur papier ou par e-mail. Si vous êtes un consommateur et que nous ne répondons pas dans ce délai, la réclamation est réputée acceptée (article 7a de la loi polonaise relative aux droits des consommateurs). Nous appliquons le même délai de réponse à tous les Clients.',
          ],
        },
        changes: {
          title: 'Modifications des services',
          blocks: [
            'Nous ne pouvons modifier un service payant, lorsque cela n’est pas nécessaire pour maintenir sa conformité au contrat, que pour les motifs légitimes suivants :',
            [
              'pour assurer la sécurité du service ou des données ;',
              'en raison d’une modification de la loi ou d’une décision d’une autorité ;',
              'en raison d’une modification des conditions ou de l’offre des fournisseurs dont nous utilisons les services, en particulier Amazon Web Services et Stripe ;',
              'pour faire évoluer le service en ajoutant des fonctions ou en modifiant leur fonctionnement.',
            ],
            'Une modification ne vous coûte rien, et nous vous informons clairement de chacune (article 43p). Si une modification affecte de manière significative et négative votre accès au service ou son utilisation, nous vous en informons par e-mail suffisamment à l’avance. Un consommateur peut alors résilier le contrat sans préavis dans un délai de 30 jours à compter de la modification ou de l’information à son sujet (article 43q).',
          ],
        },
        use: {
          title: 'Règles d’utilisation',
          blocks: [
            'Lorsque vous utilisez les services payants, vous :',
            [
              'ne fournissez pas de contenu illicite par leur intermédiaire et ne les utilisez pas pour porter atteinte aux droits d’autrui ;',
              'respectez les conditions des fournisseurs des apps d’agents et des modèles que vous utilisez, y compris sur un serveur fourni par MonoOne ;',
              'protégez les identifiants de connexion de votre compte ainsi que les clés et comptes de fournisseurs que vous configurez ;',
              'ne tentez pas d’accéder aux serveurs, aux données ou aux comptes d’autres organisations.',
            ],
            'Si vous enfreignez gravement ces règles, nous vous demanderons d’y mettre fin et, si l’infraction se poursuit, nous pouvons résilier le contrat avec un préavis de 14 jours. Si une infraction menace directement la sécurité du service ou d’autres organisations, nous pouvons suspendre l’accès immédiatement dans la mesure nécessaire et vous en informons sans délai.',
          ],
        },
        amendments: {
          title: 'Modifications de ces conditions',
          blocks: [
            'La version et la date de la dernière modification de ces conditions figurent en haut de cette page. Nous pouvons les modifier pour des motifs sérieux : une modification de la loi, une modification du service décrite à la section 13 ou une modification des moyens de paiement.',
            'Nous vous informons d’une modification par e-mail au moins 14 jours avant son entrée en vigueur. Si vous ne l’acceptez pas, vous pouvez résilier le contrat avant cette date avec effet au jour de l’entrée en vigueur de la modification, et vous êtes remboursé de la partie non utilisée de la période.',
          ],
        },
        disputes: {
          title: 'Droit applicable, litiges et contact',
          blocks: [
            'Le contrat est régi par le droit polonais. Un consommateur d’un autre pays conserve la protection des dispositions impératives du droit du pays de sa résidence habituelle (article 6, paragraphe 2, du règlement Rome I).',
            'Les litiges avec des professionnels sont tranchés par le tribunal compétent pour le siège du prestataire à Człuchów. Cela ne s’applique pas aux consommateurs ni aux entrepreneurs individuels bénéficiant des droits du consommateur : leurs litiges sont tranchés par le tribunal compétent selon la loi, et un consommateur d’un autre pays de l’Union européenne peut aussi nous assigner devant les tribunaux du lieu où il vit (article 18 du règlement Bruxelles I bis).',
            'Un consommateur peut aussi recourir au règlement extrajudiciaire des litiges. L’Office polonais de la concurrence et de la protection des consommateurs indique les organismes qui y aident sur <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Pour toute question concernant les services payants, écrivez à l’adresse postale du prestataire indiquée en haut de cette page. La version polonaise de ces conditions fait foi ; les autres versions linguistiques sont des traductions fournies à titre d’information.',
          ],
        },
      },
    },
    privacy: {
      title: 'Politique de confidentialité — RigOne',
      description: 'Ce que traitent le site RigOne, l’app pour Mac et un compte MonoOne, où les données sont conservées, qui les reçoit et comment exercer vos droits au titre du RGPD.',
      breadcrumb: 'Politique de confidentialité',
      heading: 'Politique de confidentialité',
      lead: 'Cette politique explique quelles données personnelles sont traitées lorsque vous visitez ce site, utilisez l’app RigOne sur votre Mac ou vous connectez à un compte MonoOne : dans quel but, sur quelle base légale, qui les reçoit, combien de temps elles sont conservées et quels sont vos droits.',
      sections: {
        scope: {
          title: 'Qui est responsable et ce que couvre cette politique',
          blocks: [
            'Le responsable du traitement de vos données personnelles est l’entreprise indiquée ci-dessus, qui publie RigOne sous la marque MonoOne (« MonoOne », « nous »). Cette politique couvre :',
            [
              'ce site et ses versions linguistiques ;',
              'l’app RigOne pour macOS, y compris les fonctions qui nécessitent un compte MonoOne : Boards, organisations et projets d’équipe, partage et accès à distance (Remote access) ;',
              'les téléchargements, les notes de version et les signalements dans le dépôt GitHub public de ce site.',
            ],
            'L’extension RigOne for Chrome a sa propre <a href="{extensionPrivacy}">politique de confidentialité</a>, en anglais. Les apps d’agents, les fournisseurs de modèles et les autres services que vous connectez traitent les données selon leurs propres conditions (section 4).',
          ],
        },
        website: {
          title: 'Le site',
          blocks: [
            'Ce site est un ensemble de pages statiques hébergées par GitHub sur GitHub Pages. Lorsque vous ouvrez une page, votre navigateur envoie à GitHub les données habituelles de la requête : votre adresse IP, l’adresse de la page, l’heure ainsi que le type de navigateur et d’appareil.',
            'GitHub traite ces données pour fournir et protéger le service, comme le décrit le <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. GitHub Pages ne nous donne pas accès à ces journaux.',
            'Le site n’a ni outil d’analyse, ni publicité, ni suivi. Les polices, icônes et images proviennent du site lui-même : une visite n’envoie donc rien à d’autres entreprises.',
            'Votre navigateur conserve deux réglages pour ce site :',
            [
              'le cookie <code>rig-one-locale</code> mémorise votre langue ;',
              'l’entrée <code>rig-one-theme</code> du stockage local mémorise l’apparence claire, sombre ou système.',
            ],
            'Ils sont nécessaires à ce que vous avez demandé et ne requièrent donc pas de consentement. Vous pouvez les supprimer à tout moment dans votre navigateur.',
            'Les téléchargements et les notes de version sont fournis par GitHub. Les <a href="{issues}">signalements</a> sont publics : ce que vous y écrivez, avec votre nom d’utilisateur GitHub, est visible de tous. N’y publiez ni données personnelles ni secrets.',
          ],
        },
        app: {
          title: 'L’app RigOne sur votre Mac',
          blocks: [
            'RigOne fonctionne sur votre Mac et travaille dans les dossiers que vous ouvrez. Vos agents, workflows, skills, notes, réglages, historique d’exécution et journaux sont des fichiers sur votre Mac (<a href="{files}">Files on disk</a>).',
            'Les jetons du compte, les clés des appareils et les clés des tableaux sont conservés dans le trousseau macOS. Nous ne recevons rien de tout cela, sauf si vous utilisez une fonction décrite à la section 5.',
            'L’écran Analytics est calculé sur votre Mac. <strong>Copy diagnostics</strong> dans Settings → About copie seulement un rapport dans le presse-papiers ; vérifiez-le avant de le coller dans un lieu public.',
            'Le mode vocal reconnaît la parole grâce à la reconnaissance vocale intégrée à macOS, sur votre Mac. Le texte reconnu est envoyé à l’app d’agent que vous utilisez, comme tout autre message (section 4).',
            'Les voix avec lesquelles RigOne parle sont téléchargées depuis Hugging Face, qui reçoit votre adresse IP lors du téléchargement.',
            'Pour supprimer les données de l’app, supprimez les dossiers indiqués dans la documentation. Placer l’app dans la Corbeille conserve vos fichiers.',
          ],
        },
        providers: {
          title: 'Apps d’agents, fournisseurs de modèles et connexions',
          blocks: [
            'RigOne lance les apps d’agents que vous installez et auxquelles vous êtes connecté, comme Claude Code, Codex, OpenCode ou Gemini CLI. Elles envoient ce qu’elles lisent, y compris du code et des fichiers de vos dossiers, à leurs fournisseurs de modèles avec vos propres comptes, exactement comme lorsque vous les lancez dans un terminal. Il en va de même pour une passerelle de modèles que vous configurez et pour les services qu’un déclencheur ou une connexion contacte avec votre clé, comme Linear ou Discord.',
            'Nous ne sommes pas partie à ces échanges et ne recevons pas ces données. Chaque fournisseur les traite selon ses propres conditions et sa propre politique de confidentialité, que vous acceptez auprès de lui. Un modèle local, par exemple via Ollama, garde les requêtes sur votre Mac.',
          ],
        },
        account: {
          title: 'Compte MonoOne, Boards, organisations et accès à distance',
          blocks: [
            'Boards, les organisations, les projets d’équipe, le partage et l’accès à distance nécessitent un compte MonoOne ; le reste de RigOne fonctionne sans.',
            'Ce que vous partagez et qui peut le lire :',
            [
              'ce que vous ajoutez à un tableau, une organisation ou un projet d’équipe est visible par les membres de ce tableau ou de cette organisation. Le serveur MonoOne le conserve en clair, protégé par HTTPS pendant le transfert, afin que chaque membre voie le même état. Ce contenu n’est pas chiffré de bout en bout, et le serveur peut le lire ;',
              'les messages que RigOne échange entre les Mac des membres d’une organisation, et ceux entre votre Mac et votre téléphone avec l’accès à distance, ne peuvent être lus que par ces appareils. Ils sont chiffrés de bout en bout : le serveur les transmet et ne peut pas les lire ;',
              'l’emplacement d’un dossier sur votre Mac n’est jamais partagé. Avant tout partage, RigOne remplace votre dossier personnel par <code>~</code>, supprime le texte qui ressemble à un secret et vous montre ce qui quittera votre Mac.',
            ],
            'Pour ces fonctions, nous traitons :',
            [
              'les données du compte : votre adresse e-mail, un identifiant d’utilisateur et les codes de connexion envoyés par e-mail et, si vous les activez, les codes d’une app d’authentification et une phrase de récupération ;',
              'Boards : les éléments, les commentaires, l’activité et leurs auteurs ;',
              'les organisations et projets d’équipe : leurs noms, les membres avec leurs adresses e-mail et leurs rôles, les invitations, les réglages des projets ainsi que les skills, agents, workflows, matériaux et définitions de connexions que vous partagez ;',
              'les messages entre les Mac des membres d’une organisation, que le serveur ne conserve que jusqu’à leur remise ;',
              'l’accès à distance : vos appareils associés et leurs noms et, si vous autorisez les notifications, un jeton de notification push.',
            ],
            'Votre mot de passe est vérifié avec le protocole OPAQUE : il ne nous est donc jamais envoyé.',
            'Le serveur MonoOne fonctionne chez Amazon Web Services dans la région de Stockholm (eu-north-1), dans l’Union européenne.',
          ],
        },
        updates: {
          title: 'Mises à jour, plugins et autres téléchargements',
          blocks: [
            'Lorsque vous recherchez des mises à jour dans Settings → About, RigOne télécharge les informations de mise à jour et la mise à jour depuis les versions publiées de ce site sur GitHub. La boutique de plugins lit sa liste sur ce site, et un skill importé depuis GitHub est téléchargé depuis GitHub. Chacune de ces requêtes transmet à GitHub votre adresse IP et les données habituelles de la requête, comme sur le site (section 2).',
          ],
        },
        telemetry: {
          title: 'Télémétrie',
          blocks: [
            'RigOne n’envoie ni télémétrie, ni données d’analyse, ni rapports de plantage, ni à nous ni à qui que ce soit.',
            'Si nous souhaitons un jour collecter des données d’utilisation, nous le ferons uniquement avec votre consentement et après avoir mis à jour cette politique, et vous pourrez le désactiver dans les réglages de l’app.',
          ],
        },
        bases: {
          title: 'Finalités et bases légales',
          blocks: [
            [
              'fournir les fonctions de compte que vous utilisez (le compte, Boards, les organisations, le partage et l’accès à distance) et sécuriser la connexion : exécution d’un contrat, article 6, paragraphe 1, point b) du RGPD ;',
              'traiter les paiements et les factures des services payants : exécution d’un contrat, article 6, paragraphe 1, point b) du RGPD, et nos obligations légales en matière fiscale et comptable, article 6, paragraphe 1, point c) du RGPD ;',
              'envoyer une invitation à l’adresse e-mail saisie par un membre d’une organisation et montrer les membres les uns aux autres : intérêt légitime de l’organisation et le nôtre à permettre aux équipes de travailler ensemble, article 6, paragraphe 1, point f) du RGPD ;',
              'fournir le site, les mises à jour et la liste des plugins et les protéger contre les abus : notre intérêt légitime à un service fonctionnel et sûr, article 6, paragraphe 1, point f) du RGPD ;',
              'mémoriser votre langue et votre apparence sur le site : notre intérêt légitime à vous montrer la version choisie, article 6, paragraphe 1, point f) du RGPD ;',
              'répondre aux demandes relatives à vos droits et garder une trace de leur traitement : obligation légale, article 6, paragraphe 1, point c) du RGPD ;',
              'constater, exercer ou défendre des droits en justice : notre intérêt légitime, article 6, paragraphe 1, point f) du RGPD.',
            ],
            'La fourniture de données est facultative. Sans compte, vous ne pouvez pas utiliser les fonctions de la section 5 ; tout le reste fonctionne.',
          ],
        },
        recipients: {
          title: 'Qui reçoit les données',
          blocks: [
            'Nous ne communiquons des données personnelles qu’aux prestataires qui exploitent pour nous une partie du service, et seulement dans la mesure où ils en ont besoin :',
            [
              'Amazon Web Services : hébergement du serveur MonoOne dans la région de Stockholm ;',
              'Cloudflare (R2) : stockage des sauvegardes chiffrées de la base de données du serveur MonoOne. Les sauvegardes sont chiffrées avant de quitter le serveur ;',
              'Resend : envoi d’e-mails, comme les codes de connexion et les invitations ;',
              'Apple (Apple Push Notification service) et Google (Firebase Cloud Messaging) : envoi de notifications vers un téléphone associé. Une notification contient un texte fixe et générique et un lien, jamais votre contenu ;',
              'Stripe : paiements, TVA et factures des services payants, lorsque nous les lancerons et que vous en achèterez un (section 13) ;',
              'GitHub : hébergement de ce site, des téléchargements, des informations de mise à jour et de la liste des plugins.',
            ],
            'Les membres d’une organisation voient ce que vous partagez avec elle (section 5). Nous ne vendons pas de données personnelles et ne les utilisons pas à des fins publicitaires.',
            'GitHub, Resend et Cloudflare sont établis aux États-Unis, et Apple, Google et Stripe peuvent également y traiter des données. GitHub transfère les données depuis l’Union européenne sur la base de l’EU–U.S. Data Privacy Framework et de clauses contractuelles types, comme le décrit sa déclaration de confidentialité. Les données ne quittent l’Espace économique européen qu’avec les garanties exigées par le chapitre V du RGPD ; vous pouvez nous interroger à ce sujet (section 15).',
          ],
        },
        retention: {
          title: 'Durée de conservation',
          blocks: [
            [
              'fichiers sur votre Mac : jusqu’à ce que vous les supprimiez ;',
              'données du compte, de Boards et des organisations : tant que votre compte existe et que vous utilisez ces fonctions. Lorsque votre compte est supprimé, nous le supprimons avec vos tableaux et vos jetons de notification push ;',
              'sauvegardes chiffrées de la base de données du serveur : 30 jours à compter de leur création ; les données supprimées du serveur disparaissent donc des sauvegardes au plus tard après ce délai ;',
              'messages entre les Mac des membres d’une organisation : jusqu’à leur remise, 7 jours au plus ;',
              'requêtes vers le site et téléchargements : comme le décrit la déclaration de confidentialité de GitHub ;',
              'correspondance relative à vos droits : aussi longtemps que nécessaire pour répondre et nous défendre contre des réclamations, dans les délais de prescription du droit polonais.',
            ],
            'RigOne n’a pas encore de bouton pour supprimer un compte MonoOne. Pour faire supprimer votre compte, écrivez-nous (section 15).',
          ],
        },
        rights: {
          title: 'Vos droits',
          blocks: [
            'Au titre du RGPD, vous avez le droit :',
            [
              'd’accéder à vos données et d’en recevoir une copie (article 15) ;',
              'de les faire rectifier (article 16) ;',
              'de les faire effacer (article 17) ;',
              'de faire limiter leur traitement (article 18) ;',
              'de recevoir les données que vous nous avez fournies dans un format lisible par machine (article 20) ;',
              'de vous opposer, pour des raisons tenant à votre situation particulière, à un traitement fondé sur notre intérêt légitime (article 21).',
            ],
            'Pour exercer ces droits, écrivez-nous (section 15). Nous répondons dans un délai d’un mois ; pour les demandes complexes, nous pouvons prolonger ce délai de deux mois et vous en indiquerons les raisons.',
            'Vous pouvez introduire une réclamation auprès du Président de l’Office polonais de protection des données personnelles (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>) ou auprès de l’autorité de contrôle du pays où vous vivez ou travaillez.',
          ],
        },
        decisions: {
          title: 'Décisions automatisées',
          blocks: [
            'Nous ne prenons à votre sujet aucune décision fondée exclusivement sur un traitement automatisé, y compris le profilage, produisant des effets juridiques vous concernant ou vous affectant de manière significative de façon similaire.',
          ],
        },
        paid: {
          title: 'Services payants',
          blocks: [
            'RigOne est gratuit. Nous ne vendons aujourd’hui ni offres ni serveurs payants : nous ne traitons donc aucune donnée de paiement. Les règles des services payants sont fixées dans les <a href="{terms}">conditions des services payants</a>. Nous traitons les données d’une organisation sur un serveur fourni par MonoOne pour le compte du client, en tant que sous-traitant, sur la base du <a href="{dpa}">contrat de sous-traitance</a>.',
            'Les paiements des services payants, comme les offres d’équipe et les serveurs fournis par MonoOne, seront traités par Stripe (Stripe Payments Europe, Ltd., Irlande). Lorsque vous achetez un service, vous saisissez sur la page de paiement de Stripe :',
            [
              'les données de votre carte ou d’un autre moyen de paiement ;',
              'votre nom ou celui de votre entreprise et votre adresse de facturation ;',
              'votre numéro de TVA, si vous l’indiquez.',
            ],
            'Stripe traite le paiement, calcule la TVA et émet la facture. Nous ne recevons pas les données complètes de votre carte : nous voyons l’état du paiement et de l’abonnement ainsi que les données nécessaires à la facture. Pour ses propres obligations, comme la prévention de la fraude, Stripe agit en tant que responsable de traitement distinct selon sa <a href="https://stripe.com/privacy">politique de confidentialité</a>.',
            'Nous conservons les factures et autres pièces comptables aussi longtemps que le droit fiscal et comptable l’exige, en principe 5 ans à compter de la fin de l’année civile au cours de laquelle l’impôt était exigible.',
          ],
        },
        changes: {
          title: 'Modifications de cette politique',
          blocks: [
            'La version et la date de la dernière modification figurent en haut de cette page. Lorsque notre façon de traiter les données change, nous publions ici une nouvelle version avant que la modification ne prenne effet.',
            'Cette politique est publiée en plusieurs langues. Seule la version polonaise fait foi ; les autres sont des traductions fournies à titre d’information.',
          ],
        },
        contact: {
          title: 'Contact',
          blocks: [
            'Pour toute question sur cette politique ou sur vos données, écrivez à l’adresse postale du responsable du traitement indiquée en haut de cette page.',
            'Les questions qui ne contiennent aucune donnée personnelle peuvent aussi être posées dans le <a href="{issues}">système de signalement public</a>. N’y publiez ni données personnelles, ni informations de compte, ni secrets.',
          ],
        },
      },
    },
    dpa: {
      title: 'Contrat de sous-traitance (DPA) — RigOne',
      description: 'Le modèle de contrat de sous-traitance des données personnelles (article 28 du RGPD) pour les serveurs fournis par MonoOne : objet, durée, types de données, mesures de sécurité, sous-traitants ultérieurs, audits et suppression des données.',
      breadcrumb: 'Contrat de sous-traitance',
      heading: 'Contrat de sous-traitance des données personnelles',
      lead: 'Voici le modèle de contrat de sous-traitance (article 28 du RGPD) pour les serveurs fournis par MonoOne. Un Client qui achète un serveur pour son organisation est le responsable du traitement des données traitées sur ce serveur, et nous les traitons pour son compte. Les serveurs fournis par MonoOne ne sont pas encore en vente ; le contrat est conclu lors de l’achat d’un serveur.',
      sections: {
        conclusion: {
          title: 'Parties et conclusion du contrat',
          blocks: [
            'Le contrat est conclu entre le Client qui achète un serveur fourni par MonoOne sur la base des <a href="{terms}">conditions des services payants</a> (le « Responsable du traitement ») et le prestataire indiqué ci-dessus (le « Sous-traitant », « nous »).',
            'Le Responsable du traitement conclut le contrat en l’acceptant dans l’app RigOne lors de l’achat du serveur ; nous enregistrons la version du contrat et l’heure de l’acceptation. Le contrat a la forme électronique, que permet l’article 28, paragraphe 9, du RGPD.',
            'Les termes tels que données personnelles, traitement, responsable du traitement, sous-traitant et violation de données personnelles ont le sens que leur donne le règlement (UE) 2016/679 (le « RGPD »).',
          ],
        },
        subject: {
          title: 'Objet, nature et finalité du traitement',
          blocks: [
            'Le Responsable du traitement nous confie le traitement de données personnelles dans la mesure nécessaire à la fourniture d’un serveur par MonoOne, telle que décrite dans les conditions : maintenir une machine virtuelle distincte pour l’organisation du Responsable du traitement et y faire fonctionner RigOne, qui exécute les tâches de cette organisation.',
            'Le traitement comprend la conservation des données sur le disque du serveur et dans ses sauvegardes, leur lecture et leur modification par les agents qui exécutent les tâches, l’envoi des résultats vers les appareils des membres de l’organisation et la suppression des données. La seule finalité du traitement est la fourniture de ce service.',
            'Les tâches sur le serveur sont exécutées par des apps d’agents que le Responsable du traitement configure avec ses propres comptes chez des fournisseurs de modèles. Ces fournisseurs traitent les données sur la base de leurs contrats avec le Responsable du traitement et ne sont pas nos sous-traitants ultérieurs.',
          ],
        },
        duration: {
          title: 'Durée',
          blocks: [
            'Le contrat s’applique pendant toute la durée de fourniture du serveur par MonoOne et, ensuite, jusqu’à la suppression ou la restitution des données conformément à la section 13.',
          ],
        },
        data: {
          title: 'Types de données et catégories de personnes concernées',
          blocks: [
            'Le Responsable du traitement décide des données placées sur le serveur. Il peut s’agir en particulier :',
            [
              'des données des membres de l’organisation : noms ou noms d’utilisateur, adresses e-mail, rôles et auteur de la demande d’une tâche ;',
              'des données contenues dans les dépôts de code, les fichiers, les tâches, les messages et les résultats du travail des agents, y compris les données des auteurs de modifications dans l’historique des dépôts ;',
              'des données des personnes que concernent les contenus du Responsable du traitement, comme ses clients, utilisateurs ou employés ;',
              'des identifiants d’accès aux services que le Responsable du traitement configure sur le serveur, comme des clés API et des jetons.',
            ],
            'Les catégories de personnes concernées sont les membres de l’organisation du Responsable du traitement et les personnes dont les données figurent dans ces contenus. Le Responsable du traitement ne place sur le serveur ni catégories particulières de données (article 9 du RGPD) ni données relatives aux condamnations pénales (article 10 du RGPD), sauf s’il dispose d’une base légale pour le faire et convient avec nous de garanties supplémentaires.',
          ],
        },
        instructions: {
          title: 'Instructions du Responsable du traitement',
          blocks: [
            'Nous ne traitons les données que sur instruction documentée du Responsable du traitement, y compris en ce qui concerne les transferts vers un pays tiers, à moins que le droit de l’Union ou d’un État membre ne nous y oblige. Dans ce cas, nous informons le Responsable du traitement de cette obligation juridique avant le traitement, sauf si ce droit l’interdit (article 28, paragraphe 3, point a), du RGPD).',
            'Constituent des instructions ce contrat, les conditions, les réglages et les actions du Responsable du traitement et des membres de son organisation dans RigOne, y compris les tâches envoyées au serveur, ainsi que les autres instructions qui nous sont données par écrit ou sous forme documentaire.',
            'Nous informons sans délai le Responsable du traitement si, selon nous, une instruction enfreint le RGPD ou d’autres dispositions relatives à la protection des données.',
          ],
        },
        confidentiality: {
          title: 'Confidentialité',
          blocks: [
            'Seules les personnes qui ont besoin d’accéder aux données pour fournir le service et pour maintenir et protéger le serveur y ont accès, et uniquement dans la mesure nécessaire. Chacune d’elles s’est engagée à respecter la confidentialité ou est soumise à une obligation légale de confidentialité (article 28, paragraphe 3, point b), du RGPD).',
            'Nous ne consultons pas les contenus du serveur, sauf si cela est nécessaire pour corriger une panne, si le Responsable du traitement nous le demande ou si la loi l’exige.',
          ],
        },
        security: {
          title: 'Mesures techniques et organisationnelles',
          blocks: [
            'Nous appliquons des mesures garantissant un niveau de sécurité adapté au risque (article 32 du RGPD), en particulier :',
            [
              'une machine virtuelle distincte pour chaque organisation, avec son propre rôle d’autorisations et sans accès aux données des autres organisations ;',
              'le chiffrement du disque du serveur et de ses sauvegardes ;',
              'le chiffrement des connexions ; le serveur n’accepte aucune connexion entrante depuis internet et se connecte lui-même au serveur MonoOne ;',
              'la conservation des clés et des jetons dans un coffre chiffré dont la clé est protégée par le service de gestion des clés d’AWS ;',
              'des droits d’administration limités au strict nécessaire ;',
              'des sauvegardes du disque qui permettent de rétablir l’accès aux données après une panne ;',
              'la mise à jour régulière des logiciels du serveur et l’évaluation de l’efficacité de ces mesures.',
            ],
            'Les données de l’organisation sur le serveur ne sont pas chiffrées de bout en bout, car le serveur doit les lire pour exécuter les tâches. Nous pouvons modifier les mesures à condition de ne pas abaisser le niveau de sécurité.',
          ],
        },
        subprocessors: {
          title: 'Sous-traitance ultérieure',
          blocks: [
            'Le Responsable du traitement nous donne une autorisation générale de recourir à d’autres sous-traitants (article 28, paragraphe 2, du RGPD). Actuellement, il s’agit de :',
            [
              'Amazon Web Services : la machine virtuelle du serveur, son disque et ses sauvegardes, ainsi que la gestion des clés, dans la région de Stockholm (eu-north-1).',
            ],
            'Nous informons le Responsable du traitement par e-mail au moins 30 jours à l’avance de tout projet d’ajout ou de remplacement d’un sous-traitant ultérieur. Le Responsable du traitement peut s’y opposer pendant ce délai. Si nous ne parvenons pas à un accord, il peut résilier le contrat relatif au serveur avec effet avant la modification et est remboursé de la partie non utilisée de la période.',
            'Nous imposons par contrat à chaque sous-traitant ultérieur les mêmes obligations de protection des données que dans ce contrat et restons responsables envers le Responsable du traitement de leur exécution (article 28, paragraphe 4, du RGPD).',
          ],
        },
        transfers: {
          title: 'Lieu du traitement',
          blocks: [
            'Nous conservons les données du serveur dans l’Union européenne, dans la région de Stockholm (eu-north-1). Nous ne les transférons pas en dehors de l’Espace économique européen, sauf sur instruction du Responsable du traitement ou avec les garanties exigées par le chapitre V du RGPD.',
            'Lorsqu’une tâche du Responsable du traitement se connecte à un service situé en dehors de l’Espace économique européen, comme un fournisseur de modèles, les données sont transférées sur instruction du Responsable du traitement et sur la base de son contrat avec ce fournisseur.',
          ],
        },
        assistance: {
          title: 'Assistance au Responsable du traitement',
          blocks: [
            'Compte tenu de la nature du traitement, nous aidons le Responsable du traitement à :',
            [
              'répondre aux demandes des personnes concernées qui exercent leurs droits prévus au chapitre III du RGPD ; une demande qui nous parvient est transmise au Responsable du traitement dans les meilleurs délais et nous n’y répondons pas nous-mêmes (article 28, paragraphe 3, point e), du RGPD) ;',
              'respecter ses obligations prévues aux articles 32 à 36 du RGPD, y compris pour les analyses d’impact relatives à la protection des données et la consultation préalable de l’autorité de contrôle, dans la limite des informations dont nous disposons (article 28, paragraphe 3, point f), du RGPD).',
            ],
          ],
        },
        breaches: {
          title: 'Violations de données personnelles',
          blocks: [
            'Après avoir pris connaissance d’une violation de données personnelles, nous la notifions au Responsable du traitement dans les meilleurs délais (article 33, paragraphe 2, du RGPD), afin qu’il puisse la notifier à l’autorité de contrôle dans un délai de 72 heures.',
            'La notification comprend, dans la mesure du possible, la nature de la violation, les catégories et le nombre approximatif de personnes concernées et d’enregistrements concernés, les conséquences probables, les mesures prises ou proposées et un point de contact. Les informations qui ne peuvent pas être fournies en une seule fois le sont de manière échelonnée.',
          ],
        },
        audit: {
          title: 'Informations et audits',
          blocks: [
            'Nous mettons à la disposition du Responsable du traitement toutes les informations nécessaires pour démontrer le respect de l’article 28 du RGPD et permettons la réalisation d’audits, y compris d’inspections, par le Responsable du traitement ou un auditeur qu’il a mandaté, et y contribuons (article 28, paragraphe 3, point h), du RGPD).',
            'Un audit est annoncé au moins 14 jours à l’avance avec une description de son étendue. Il a lieu les jours ouvrables, d’une manière qui ne perturbe pas les services des autres clients et ne divulgue pas leurs données, et l’auditeur s’engage à respecter la confidentialité. Le Responsable du traitement supporte le coût de l’audit, sauf si celui-ci révèle une violation substantielle de ce contrat.',
          ],
        },
        end: {
          title: 'Fin du contrat et suppression des données',
          blocks: [
            'À la fin du service de serveur, selon le choix du Responsable du traitement, nous supprimons toutes les données personnelles ou les lui restituons et supprimons toutes les copies existantes, sauf si le droit de l’Union ou d’un État membre exige la conservation des données (article 28, paragraphe 3, point g), du RGPD).',
            'Avant la fin du service, le Responsable du traitement peut télécharger lui-même les données depuis le serveur. Sauf instruction contraire, à la fin du service, nous supprimons le serveur avec son disque, et nous supprimons les sauvegardes à l’expiration de leur durée de conservation. À la demande du Responsable du traitement, nous confirmons la suppression.',
          ],
        },
        final: {
          title: 'Responsabilité et dispositions finales',
          blocks: [
            'Les parties sont responsables des dommages causés par le traitement conformément à l’article 82 du RGPD. Les autres questions sont régies par les conditions des services payants, y compris les dispositions relatives aux droits des consommateurs et des entrepreneurs individuels bénéficiant des droits du consommateur ; en matière de protection des données personnelles, ce contrat prime sur les conditions.',
            'Nous modifions ce contrat selon les mêmes règles que les conditions, et une modification ne peut pas abaisser le niveau de protection des données. Le contrat est régi par le droit polonais, et les litiges sont tranchés par le tribunal indiqué dans les conditions.',
            'La version polonaise du contrat fait foi ; les autres versions linguistiques sont des traductions fournies à titre d’information. Pour toute question concernant ce contrat, écrivez à l’adresse postale du Sous-traitant indiquée en haut de cette page.',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "Créez des applis avec des agents IA.",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>. Site sous licence <a href="{license}">AGPL-3.0</a>.',
  },
} satisfies SiteContent
