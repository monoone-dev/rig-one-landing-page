import type { SiteContent } from './types'

export default {
  tour: {
    title: "Buduj aplikacje z agentami AI.",
    sub: "W trybie Auto RigOne dobiera agenta i model do każdego kroku.",
    product: "Produkt",
    teams: "Zespoły",
    price: "Cennik",
    download: "Pobierz RigOne",
    how: "Jak działa RigOne?",
    example: "Przykład",
    autoTitle: "Jedno zadanie dla kilku agentów",
    autoBody: "Auto układa plan i rozdziela pracę. Widzisz, kto nad czym pracuje i które kroki są już gotowe.",
    tryBoard: "Wypróbuj tablicę",
    request: "Dodaj widok tablicy do listy zadań.",
    plan: "Analiza listy",
    build: "Przeciąganie kart",
    check: "Sprawdzenie statusów",
    done: "Gotowe",
    running: "W toku",
    wait: "Czeka",
    teamTitle: "Dobierz zespół do projektu",
    teamBody: "Jeden agent planuje zmiany, drugi pisze kod, trzeci go sprawdza. Każdy może korzystać z innego narzędzia i modelu.",
    meet: "Poznaj agentów",
    flowTitle: "Zapisz workflow na kolejne poprawki",
    flowBody: "Połącz kroki w edytorze. Gdy agent poprawi kod, testy i recenzja mogą ruszyć równolegle.",
    replay: "Odtwórz naprawę",
    bug: "Odtwórz błąd",
    fix: "Popraw kod",
    tests: "Testy",
    review: "Recenzja",
    limits: "Limity",
    limitTitle: "Co, jeśli skończy się limit?",
    limitBody: "Wybierz modele zapasowe. Po wyczerpaniu limitu RigOne automatycznie wybierze z Twojej listy pierwszy dostępny model z innej aplikacji.",
    switchModel: "Pokaż zmianę modelu",
    reset: "Po odnowieniu limitu",
    ready: "Dostępny",
    active: "W użyciu",
    out: "Limit wyczerpany",
    primary: "główny",
    backup: "zapasowy",
    boardTitle: "Jak Auto buduje tablicę zadań?",
    list: "Lista",
    board: "Tablica",
    todo: "Do zrobienia",
    search: "Wyszukiwanie",
    mobile: "Widok mobilny",
    login: "Logowanie",
    theme: "Tryb ciemny",
    menu: "Menu",
    move: "Przenieś do",
    role1: "Sprawdza, gdzie lista zapisuje status zadania.",
    role2: "Dodaje tablicę i zapisuje każdą zmianę kolumny.",
    role3: "Sprawdza, czy po przeniesieniu karty zmienia się też status na liście.",
    step1: "Orion sprawdza listę. Każde zadanie ma już status, więc można go użyć do podziału kart na kolumny.",
    step2: "Mika dodaje tablicę. Przeciągnij kartę albo kliknij ją i wybierz nowy status.",
    step3: "Iris sprawdza, czy oba widoki pokazują ten sam status. Wróć do listy i porównaj.",
    works: "Po odświeżeniu strony karta wraca do poprzedniej kolumny. Zobacz, jak zespół naprawia błąd.",
    free: "Z RigOne możesz korzystać za darmo, również w pracy. Za dostęp do modeli płacisz osobno, zgodnie ze swoim planem u dostawcy.",
    q1: "Czy mogę zacząć z jednym agentem?",
    a1: "Tak. Otwórz folder projektu, wybierz agenta i opisz zadanie.",
    q2: "Kiedy warto użyć workflow?",
    a2: "Auto zaplanuje nowe zadanie. Zapisz workflow, gdy chcesz powtarzać te same kroki przy każdej zmianie.",
    q3: "Co jeśli żaden model zapasowy nie jest dostępny?",
    a3: "Praca może się zatrzymać. Listę modeli zapasowych ustawisz dla całej aplikacji lub konkretnego agenta.",
    cta: "Co chcesz zbudować?",
    back: "Wstecz",
    next: "Dalej",
  },
  meta: {
    home: {
      title: "RigOne — Buduj aplikacje z agentami AI.",
      description: "W trybie Auto RigOne dobiera agenta i model do każdego kroku. Jedno zadanie dla kilku agentów",
    },
    features: {
      title: 'Funkcje RigOne: Auto, workflowy, przegląd, organizacje i Chrome',
      description: 'Cele Auto, które RigOne sam sprawdza, wizualne workflowy, przegląd zmian jak w IDE, organizacje ze wspólnymi tablicami, agenci w Twoich kartach Chrome, wyzwalacze z Lineara i Discorda oraz sklep z podpisanymi pluginami.',
      breadcrumb: 'Możliwości',
    },
    docs: {
      title: 'Dokumentacja RigOne: instalacja, samouczek i każdy ekran',
      description: 'Zainstaluj RigOne i przejdź krótki samouczek: stwórz agenta, zbuduj workflow, uruchom go i przekaż cel do Auto. Do tego Score, tablice, projekty zespołu i koszty.',
      breadcrumb: 'Dokumentacja',
    },
    compare: {
      title: 'RigOne a OpenBot, Orca, Paseo, Superset i inne',
      description: 'RigOne w porównaniu z OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, aplikacją ChatGPT i Cursor Cloud Agents: co robi i kiedy lepiej pasuje inne narzędzie.',
      breadcrumb: 'Porównanie',
    },
    plugins: {
      title: 'Pluginy RigOne: ewaluacje w Lab i wyzwalacze z Discorda',
      description: 'Części RigOne, które włączasz i wyłączasz: Lab porównuje wersje agentów na twoich przypadkach, a podpisany plugin Discord uruchamia graf, gdy ktoś wspomni twojego bota.',
      breadcrumb: 'Pluginy',
    },
    changelog: {
      title: 'Lista zmian RigOne: informacje o wydaniach i sumy kontrolne',
      description: 'Każde wydanie RigOne: co się zmieniło, co zrobić przy aktualizacji i suma kontrolna podpisanej, notaryzowanej paczki.',
      breadcrumb: 'Lista zmian',
    },
    download: {
      title: 'Pobierz RigOne na macOS: podpisana wersja i SHA-256',
      description: 'Pobierz podpisaną i notaryzowaną aplikację RigOne na Maca z Apple Silicon, sprawdź jej SHA-256 i zainstaluj. Za darmo, także do pracy.',
      breadcrumb: 'Pobierz',
    },
    ogImageAlt: 'RigOne — Centrum dowodzenia agentami kodującymi. Prowadź je jak zespół, przeglądaj każdą linię.',
  },
  common: {
    skipToContent: 'Przejdź do treści',
    homeAria: 'RigOne — strona główna',
    primaryNav: 'Menu główne',
    footerNav: 'Stopka',
    language: 'Język',
    englishOnly: 'Ta strona jest napisana po angielsku.',
    enlarge: 'Otwórz w pełnym rozmiarze',
    actualSize: 'Rzeczywisty rozmiar',
    fitToScreen: 'Dopasuj do okna',
  },
  nav: {
    features: 'Możliwości',
    docs: 'Dokumentacja',
    compare: 'Porównanie',
    plugins: 'Pluginy',
    faq: 'FAQ',
    changelog: 'Lista zmian',
    github: 'GitHub',
    issues: 'Zgłoś problem',
    download: 'Pobierz',
  },
  pricing: {
    title: 'Cennik',
    metaTitle: 'Cennik RigOne dla zespołów i serwerów',
    lead: 'Zacznij za darmo na Macu. Dodaj miejsca w organizacji lub wybierz osobny serwer obsługiwany przez MonoOne.',
    period: 'Okres rozliczeniowy',
    month: 'Miesięcznie',
    year: 'Rocznie',
    net: 'Ceny netto w EUR, bez VAT.',
    teamTitle: 'Plany organizacji',
    teamBody: 'Wybierz, ile osób może dołączyć.',
    serverTitle: 'Serwery od MonoOne',
    serverBody: 'Dedykowana maszyna dla organizacji, rozliczana osobno od Team.',
    freeLimit: 'Do {seats} osób w organizacji.',
    teamLimit: 'Wybierz do {seats} płatnych miejsc.',
    specs: '{cpu} vCPU, {ram} GiB RAM, {disk} GiB dysku',
    perSeatMonth: 'za osobę / mies.',
    perServerMonth: 'za serwer / mies.',
    annualSeat: '{total} za osobę, płatne rocznie',
    annualServer: '{total} za serwer, płatne rocznie',
    openApp: 'Otwórz w RigOne',
    download: 'Pobierz RigOne',
    handoff: 'Właściciel organizacji przechodzi do RigOne, sprawdza dostępność i widzi pełną kwotę przed płatnością w Stripe. Potrzebujesz aplikacji na Maca?',
    compare: 'Porównaj plany',
    plan: 'Plan',
    members: 'Członkowie',
    machine: 'Gdzie pracują agenci',
    separatePlan: 'Według planu organizacji',
    upTo: 'Do {seats}',
    ownMachine: 'Własny komputer',
    costsTitle: 'Za co płacisz',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Serwer Start',
      server_business: 'Serwer Biznes',
      server_pro: 'Serwer Pro',
    },
    costs: [
      { title: 'Ty płacisz za modele AI', body: 'Korzystaj z Claude Code, Codex, Gemini, Antigravity, OpenCode lub silników przez ACP. Połącz subskrypcję albo klucz API, zależnie od dostawcy. Lokalne modele z Ollama lub LM Studio działają ze zgodnymi silnikami. Ewentualne opłaty za AI rozlicza dostawca na Twoim koncie.' },
      { title: 'MonoOne pokrywa koszt maszyny', body: 'Cena serwera obejmuje dedykowaną maszynę. Za infrastrukturę płaci MonoOne. Do zadań bez nadzoru zalecamy klucz API, jeśli dostawca go obsługuje.' },
    ],
    faqTitle: 'Najczęstsze pytania',
    faq: [
      { question: 'Czy do serwera potrzebuję Team?', answer: 'Serwer możesz wybrać z planem Free lub Team. Team dodaje miejsca, a serwer ma osobną subskrypcję.' },
      { question: 'Jak naliczany jest VAT?', answer: 'Podane ceny są kwotami netto. Stripe oblicza należny podatek na podstawie danych rozliczeniowych i sprawdza unijne numery VAT w VIES. Pełną kwotę zobaczysz przed płatnością.' },
      { question: 'Gdzie znajdę faktury?', answer: 'Właściciel organizacji może przeglądać faktury i pobierać PDF-y w portalu rozliczeniowym Stripe dostępnym w RigOne.' },
      { question: 'Jak zrezygnować?', answer: 'Zrezygnuj w RigOne przed odnowieniem. Dostęp trwa do końca opłaconego okresu. Team i serwer można anulować osobno.' },
    ],
  },
  theme: {
    label: 'Motyw',
    light: 'Jasny',
    dark: 'Ciemny',
    system: 'Systemowy',
  },
  home: {
    titleStrong: 'Przekaż zadanie zespołowi agentów kodujących.',
    titleSoft: 'RigOne uruchamia testy. Ty czytasz każdą zmienioną linię.',
    sub: 'Darmowa aplikacja na Maca dla Claude Code, Codex, OpenCode, Gemini CLI i Antigravity CLI, która korzysta z Twojego planu u każdego dostawcy.',
    download: 'Pobierz na macOS',
    version: 'Wersja {version}',
    facts: 'Za darmo · macOS 13 lub nowszy · Apple Silicon · podpisana i notaryzowana',
    docs: 'Przeczytaj dokumentację',
    steps: {
      title: 'Jedno zadanie od początku do końca',
      lead: 'W przykładowym projekcie client-website ten sam adres e-mail można zarejestrować dwa razy. Cztery prawdziwe ekrany i jedno nagranie aplikacji pokazują poprawkę. Wybierz ekran, aby otworzyć go w pełnym rozmiarze.',
      label: 'Kroki jednego zadania',
      items: {
        goal: {
          title: 'Zacznij zadanie od workflow',
          body: 'RigOne dobiera do zadania zapisany workflow, a Ty możesz go zmienić, zanim naciśniesz Run workflow.',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: 'Zobacz każdy krok na kanwie',
          body: 'Strzałka znaczy „uruchom po”: po Fix testy i druga opinia z Codex działają jednocześnie. Zaznacz krok, aby zmienić, co robi.',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne uruchamia testy, Ty odpowiadasz',
          body: 'RigOne sam uruchamia npm test, a pytanie czeka na Ciebie, podczas gdy praca, która od odpowiedzi nie zależy, idzie dalej.',
          where: 'Plan · Checks',
        },
        review: {
          title: 'Przeczytaj każdą zmienioną linię',
          body: 'Krok pokazuje, ile kosztował. Skomentuj dowolną linię i wyślij komentarze agentowi.',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: 'Scal wynik, kiedy zechcesz',
          body: 'Wszystko, co zmienili agenci, czeka na osobnej gałęzi. Nic nie trafia do main, dopóki jej nie scalisz.',
          where: 'Project branches',
        },
      },
      video: {
        alt: 'Nagranie: na kanwie Ship a feature zostaje zaznaczony krok Fix, do jego polecenia dochodzi „Add a test that fails before the fix.”, a karta na kanwie pokazuje nowe polecenie.',
        play: 'Odtwórz nagranie',
        caption: 'Nagranie z RigOne {version}, bez dźwięku',
      },
    },
    planned: {
      label: 'Planowane',
      title: 'Planowane, nie ma ich w wersji {version}',
      lead: 'Pracujemy nad tym. Niczego z tej listy nie ma w aplikacji, którą możesz dziś pobrać.',
      items: [
        { title: 'Komputery', body: 'Wyślij zadanie na innego Maca w swojej organizacji i pracuj dalej na swoim. Za modele płaci właściciel tamtego Maca.' },
        { title: 'Serwer dla zespołu', body: 'RigOne bez okna na serwerze: Twoim własnym albo takim, który prowadzi dla Ciebie MonoOne.' },
        { title: 'Płatne plany dla zespołów', body: 'Plany dla zespołów i serwerów. Sama aplikacja zostaje darmowa, także do pracy.' },
      ],
    },
    install: {
      title: 'Zainstaluj i sprawdź plik',
      lead: 'Potrzebny jest Mac z Apple Silicon i macOS 13 lub nowszym oraz co najmniej jedna zainstalowana i zalogowana aplikacja agenta.',
      steps: [
        'Otwórz DMG i przeciągnij RigOne do folderu Aplikacje.',
        'W Terminalu uruchom shasum -a 256 na pliku i porównaj wynik z sumą SHA-256 na tej stronie.',
        'Otwórz RigOne. Settings → Health check pokazuje, które aplikacje agentów są gotowe.',
      ],
      file: 'Plik',
      checksum: 'SHA-256',
      copy: 'Kopiuj sumę',
      copied: 'Skopiowano',
      copyFailed: 'Nie udało się skopiować. Zaznacz sumę i skopiuj ją ręcznie.',
      changelog: 'Informacje o wydaniu',
      features: 'Zobacz wszystkie funkcje',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: 'Uruchom workflow albo najpierw go omów',
        body: 'Wypowiedzi wszystkich agentów po kolei, obok planu z pytaniem, które zatrzymało bieg. Ustaw, ilu agentów może pracować naraz, a potem naciśnij Run workflow.',
        alt: 'Ekran Tasks w trakcie biegu Ship a feature: wypowiedzi agentów w strumieniu, trzy kroki gotowe w planie po prawej, a Second opinion pyta, czy wysłać poprawkę teraz, czy najpierw posprzątać.',
      },
      review: {
        tab: 'Review',
        title: 'Krok, który przeglądasz jak pull request',
        body: 'Każdy plik i każda linia zmienione przez krok. Kliknij linię, żeby ją skomentować; komentarze trafiają do agenta jako jedna wiadomość, która podaje każdy plik i linię.',
        alt: 'Krok Fix w Ship a feature: zmienione linie validate.ts i jego testu, komentarz w linii 15 z prośbą o usuwanie spacji o zerowej szerokości oraz Send comments to the agent.',
      },
      'review-tools': {
        tab: 'Preview',
        title: 'Podgląd, wersje i funkcje, których dotknął',
        body: 'Uruchom aplikację z folderu kroku i otwórz podgląd, wróć do wcześniejszej wersji jego plików i zobacz, gdzie jest używana każda zmieniona funkcja.',
        alt: 'Krok Fix: dwie zmienione funkcje, każda używana w dwóch miejscach, aplikacja uruchomiona z kroku pod lokalnym adresem z Open preview oraz trzy zapisane wersje plików.',
      },
      projects: {
        tab: 'Projects',
        title: 'Dwa projekty obok siebie',
        body: 'Projekty otwierają się jako karty; ustaw do trzech obok siebie. Tu bieg w jednym projekcie czeka na odpowiedź, a w drugim powstaje cel Auto.',
        alt: 'Dwa projekty obok siebie: client-website, gdzie Ship a feature czeka na odpowiedź od Second opinion, oraz docs-site z nowym zadaniem Auto w trakcie pisania.',
      },
      'agent-detail': {
        tab: 'Agents',
        title: 'Cała rola na jednym ekranie',
        body: 'Jej instrukcje, aplikacja agenta — Claude Code, Codex, OpenCode lub Gemini CLI — z modelem i wysiłkiem, czy może zmieniać pliki i sięgać do sieci, oraz kiedy się poddaje.',
        alt: 'Agent Builder otwarty do odczytu: instrukcje, Claude Code z modelem i wysiłkiem, co może zmieniać i do czego sięgać oraz skille i połączenia, z Share, Evaluate, Duplicate, Delete i Edit.',
      },
      canvas: {
        tab: 'Canvas',
        title: 'Workflow, który widać',
        body: 'Kroki na kanwie połączone strzałkami, które znaczą „uruchamia się po”. Po Fix testy i druga opinia od drugiego dostawcy biegną jednocześnie.',
        alt: 'Kanwa Ship a feature: Reproduce, potem Fix, potem obok siebie Tests pass i Second opinion.',
      },
      project: {
        tab: 'Overview',
        title: 'Cały projekt na jednej stronie',
        body: 'Najpierw podsumowanie — liczby i to, co wymaga twojej uwagi — a potem osobne zakładki: Score, Repository, Agents, Workflows, Playbook i Automation.',
        alt: 'Overview projektu client-website na zakładce Summary: Score 78, czterech agentów, trzy workflowy, dziewięć elementów w Playbook, brak zmian i dwa wyzwalacze, a pod Needs your attention dwie nowe lekcje.',
      },
      knowledge: {
        tab: 'Playbook',
        title: 'Co wiedzą twoi agenci — za twoją zgodą',
        body: 'Notatki zaproponowane przez agenta czekają w Playbook na Keep albo Discard. Zatwierdzone trafiają do każdego promptu; umiejętności są używane, gdy pasują do pracy.',
        alt: 'Ekran Playbook: Health w dobrym stanie, zakładka dla każdego rodzaju wiedzy i dwie proponowane notatki czekające na Keep albo Discard.',
      },
      settings: {
        tab: 'Settings',
        title: 'Ustawienia we własnym oknie',
        body: 'Kategorie dla pracy, projektów, agentów, konta i aplikacji oraz Health check, który mówi, co działa, i strona Storage, która pokazuje, na co RigOne zajmuje miejsce na dysku, i pozwala je zwolnić w jednym miejscu. Wybierz tryb jasny, ciemny lub zgodny z macOS, to, jak bardzo prześwituje pulpit, i kolor akcentu.',
        alt: 'Settings → Appearance: język aplikacji, System, Light albo Dark, przezroczystość okna, kolory akcentu i widok rozmowy.',
      },
      'run-panel': {
        tab: 'Auto',
        title: 'Cel podzielony na części, które widać',
        body: 'Lead pyta tylko o to, co musi; Agents & work pokazuje każdą część celu w grupach Needs attention, In progress, Up next i Finished, z tym, co robi teraz i ile jeszcze zostało.',
        alt: 'Cel Auto „Export invoices as CSV”: Lead pyta, jakiego formatu daty ma użyć CSV, a po prawej Agents & work z pięcioma częściami, jedna w toku rozwinięta z zakresem i Open workflow.',
      },
      'boards': {
        tab: 'Boards',
        title: 'Zaplanuj pracę, potem przekaż ją agentom',
        body: 'Epiki, funkcje, historyjki użytkownika, zadania i błędy na tablicy wspólnej dla zespołu. Każda karta pokazuje koszt swojej pracy, a funkcja sumuje wszystko, co jest pod nią.',
        alt: 'Tablica sprintu Product roadmap: Sprint 12 z datami, liczbą dni do końca i postępem oraz kolumny epików, funkcji, historyjek, zadań i błędów, każda karta z rodzajem, identyfikatorem i kosztem.',
      },
      score: {
        tab: 'Score',
        title: 'Jak łatwo agenci znajdują drogę',
        body: 'Agent czyta projekt i ocenia go w skali do 100 według kryteriów, które się tu liczą, zaczynając od najsłabszego. Do każdego są zalecenia i przycisk, który uruchamia zadanie naprawy.',
        alt: 'Zakładka Score w Overview: 78 na 100, „Agents find their way, with a few rough spots”, i sześć kryteriów; najsłabsze, Fast test feedback, jest rozwinięte z ustaleniem i dwoma zaleceniami.',
      },
      'analytics': {
        tab: 'Analytics',
        title: 'Zobacz, dokąd idą pieniądze i tokeny',
        body: 'Wydatki, tokeny, zadania i czas agentów za 7, 30 lub 90 dni, dzień po dniu, z podziałem na aplikację, model, wysiłek, osobę i projekt, z najdroższymi zadaniami na górze.',
        alt: 'Ekran Analytics za 30 dni: Spent, Tokens, Tasks i Agent time, wydatki dziennie, użycie według aplikacji, modelu, wysiłku, osoby i projektu oraz zadania według wydatków.',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'Zgłoszenie z Linear uruchamia bieg',
        body: 'Wybierz workflow, przestrzeń roboczą i jak często sprawdzać. Jedno zgłoszenie uruchamia jeden bieg, także po restarcie.',
        alt: 'Triggers › Edit Linear trigger: konektor Linear, zmienna środowiskowa z Test connection, zgłoszenie przypisane do ciebie, przestrzeń robocza, Check every i workflow.',
      },
      'lab': {
        tab: 'Lab',
        title: 'Zmierz zmianę na własnych przypadkach',
        body: 'Uruchom te same przypadki w kolumnach, które różnią się jedną rzeczą, np. modelem, i zobacz, co przeszło.',
        alt: 'Zestaw Lab „Scout on sign-up bugs”: przypadki w dwóch kolumnach, Scout today i Scout with Opus, ze znacznikami passed i did not pass oraz What did not pass z Propose a fix.',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: 'Twój Mac na telefonie',
        body: 'Sparuj telefon albo tablet kodem, wybierz View and control albo View only i zdecyduj, do których projektów ma dostęp.',
        alt: 'Settings → Remote access: Allow remote access włączone i połączone, sparowany telefon z View and control i Revoke, Add a phone or tablet oraz projekty dostępne zdalnie.',
      },
      'tutorial-ready': {
        tab: 'Uruchomienie',
        title: 'Workflow gotowy do uruchomienia',
        body: 'RigOne dobiera do zadania zapisany workflow; plan pokazuje każdy krok i krok, po którym rusza.',
        alt: 'Ship a feature gotowy do uruchomienia w client-website: informacja, że RigOne wybrał ten workflow, plan z czterema czekającymi krokami, każdy z nazwą kroku, po którym rusza, oraz Run workflow z Agents 3.',
      },
      'task-spend': {
        tab: 'Koszt',
        title: 'Ile kosztowało zadanie',
        body: 'Spent on this task liczy każdą turę agenta w zadaniu, także w workflow, które uruchomiło.',
        alt: 'Ship a feature w trakcie, z otwartym Spent on this task nad strumieniem: 0,6000 $ z dwóch tur agentów, 231 tys. tokenów, 82% z pamięci podręcznej i 4 minuty pracy agentów.',
      },
      'github-panel': {
        tab: 'Gałęzie',
        title: 'Gdzie czeka wynik',
        body: 'Project branches pokazuje main i gałęzie, na których przebiegi zostawiły zmiany.',
        alt: 'Okno client-website z otwartym Project branches na dole panelu bocznego: main oraz rig-one/ship-a-feature/fix, gałąź kroku Fix z Ship a feature, w kopii fix-4c1e.',
      },
    },
  },
  honest: {
    title: 'Awarie to awarie produktu, nie szum w terminalu',
    lead: 'Czego RigOne nie robi po cichu.',
    items: {
      scopes: { title: 'Dwa kroki, które zmieniły ten sam plik inaczej,', body: 'zatrzymują krok po nich, a obie wersje zostają zachowane.' },
      cancel: { title: 'Anulowanie', body: 'kończy całą grupę procesów, a potem sprawdza, że nie żyje.' },
      timeouts: { title: 'Przekroczenia czasu', body: 'przechodzą przez to samo nadzorowane zamykanie co anulowanie.' },
      secrets: { title: 'Prompty i sekrety', body: 'jadą przez stdin, nigdy przez argumenty wiersza poleceń.' },
      env: { title: 'Środowiska procesów potomnych', body: 'są budowane od nowa z jawnej listy dozwolonych zmiennych, chyba że YOLO mode daje agentom pełny dostęp.' },
      unknown: { title: 'Nieznane zdarzenia od dostawcy', body: 'są zapisywane i pomijane, zamiast wywracać bieg.' },
      green: { title: 'Zielony kod wyjścia', body: 'bez dowodu, że testy się wykonały, nie jest uznawany za zielone sprawdzenie.' },
      files: { title: 'Pliki są źródłem prawdy;', body: 'indeks SQLite można usunąć i zbudować od nowa.' },
    },
  },
  features: {
    title: 'IDE dla agentów kodujących, w jednym oknie',
    lead: 'RigOne buduje, uruchamia, przegląda i zapisuje pracę agentów kodujących. Oto, co dziś robi każda część.',
    groupsLabel: 'Grupy funkcji',
    groups: {
      auto: {
        title: 'Auto',
        lead: 'Daj Leadowi cel w jednym zdaniu. O tym, czy praca jest sprawdzona, decyduje RigOne.',
        planned: [],
      },
      workflows: {
        title: 'Workflowy i przebiegi',
        lead: 'Ułóż kroki raz, uruchamiaj je ponownie i czytaj każdy przebieg.',
        planned: [],
      },
      review: {
        title: 'Przegląd i wynik',
        lead: 'Przeczytaj, co się zmieniło, zanim cokolwiek trafi do Twojej gałęzi.',
        planned: [],
      },
      project: {
        title: 'Twój projekt',
        lead: 'Agenci, wiedza, testy na Twoim kodzie i koszt tego wszystkiego, trzymane razem z projektem.',
        planned: [],
      },
      organization: {
        title: 'Organizacja',
        lead: 'Udostępnij projekt, jego tablice i konfigurację osobom, z którymi pracujesz.',
        planned: [
          { title: 'Komputery', body: 'Wyślij zadanie na innego Maca w swojej organizacji i pracuj dalej na swoim. Za modele płaci właściciel tamtego Maca.' },
          { title: 'Serwer dla zespołu', body: 'RigOne bez okna na serwerze: Twoim własnym albo takim, który prowadzi dla Ciebie MonoOne.' },
          { title: 'Płatne plany dla zespołów', body: 'Plany dla zespołów i serwerów. Sama aplikacja zostaje darmowa, także do pracy.' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: 'Pozwól agentom pracować w kartach przeglądarki, które wybierzesz.',
        planned: [
          { title: 'Czat w panelu Chrome', body: 'Rozmawiaj z agentami z panelu RigOne w Chrome, z otwartą kartą jako kontekstem.' },
        ],
      },
      channels: {
        title: 'Kanały i telefon',
        lead: 'Uruchamiaj pracę z Lineara albo Discorda i śledź ją w telefonie.',
        planned: [
          { title: 'Więcej kanałów wiadomości', body: 'E-mail, Slack, Telegram i WhatsApp jako miejsca, w których praca się zaczyna i do których wracają odpowiedzi, tak jak dziś Discord.' },
        ],
      },
      plugins: {
        title: 'Pluginy',
        lead: 'Instaluj tylko te części, których używasz.',
        planned: [
          { title: 'Pluginy innych wydawców', body: 'Pluginy od zweryfikowanych wydawców obok tych od MonoOne oraz szablony agentów, zespołów, umiejętności i workflowów.' },
        ],
      },
    },
    items: {
      canvas: {
        title: 'Wizualne workflow',
        body: 'Zbuduj workflow na kanwie i zapisz go jako graf, który można uruchomić ponownie. Krok może być agentem, sprawdzeniem albo punktem kontrolnym, w którym decydujesz ty.',
        points: [
          'Strzałka oznacza „uruchom po” — kolejność wynika z grafu',
          'Pętle, ścieżki warunkowe i ponowienia z limitem',
          'Krok z kilkoma wchodzącymi strzałkami czyta każde otrzymane przekazanie',
          'Uruchom kilka kopii jednego kroku (×3), gdy potrzeba więcej niż jednego podejścia',
        ],
      },
      parallel: {
        title: 'Prawdziwie równoległe biegi',
        body: 'Niezależne gałęzie nakładają się w czasie, zamiast czekać w kolejce do jednego wykonawcy.',
        points: [
          'Wybierz, ilu agentów może pracować naraz',
          'Opcjonalne ostrzeżenie, gdy bieg dojdzie do ustawionej kwoty',
          'Modele i poziomy wysiłku są sprawdzane z zainstalowaną aplikacją agenta, zanim ruszy jakikolwiek krok',
          'Limity planu każdej zalogowanej aplikacji agenta na dole panelu bocznego',
        ],
      },
      run: {
        title: 'Bieg, który da się czytać',
        body: 'Wypowiedzi wszystkich agentów po kolei, z pytaniem, które zatrzymało bieg, przypiętym tam, gdzie na nie odpowiesz. Plan obok podaje, na który krok czeka każda karta.',
        points: [
          'Pytania, uruchomione komendy, wyjście i koszty są w jednym miejscu',
          'Wyniki mówią, co się stało: gotowe, nieudane, zatrzymane lub nieuruchomione',
          'Agent prowadzący może coś z tobą omówić — pracę rozpoczyna tylko /run',
          'Model i wybór Auto, Plan first albo One agent są pod polem wiadomości',
          'Wydatki zadania do tej pory, obok modelu; kliknij, żeby zobaczyć tokeny i podział na agentów',
          'Każda odpowiedź pokazuje model i wysiłek, które ją napisały',
          'Dodawaj pliki, zdjęcia albo foldery przyciskiem plusa lub upuść je na rozmowę',
          'Enter zawsze przyjmuje wiadomość; gdy Lead jest zajęty, czeka ona w kolejce, aż zostanie dostarczona',
          'Wspomnij w wiadomości jednego z zapisanych agentów projektu, żeby go wywołać; działa z własnymi ustawieniami',
          'History znajduje i ponownie otwiera wcześniejsze rozmowy projektu; nowa rozmowa dostaje czytelny tytuł po pierwszej odpowiedzi',
        ],
      },
      review: {
        title: 'Przegląd kroku jak w IDE',
        body: 'Otwórz krok i przeczytaj, co zmienił, jako pliki, fragmenty i linie. Komentarz do linii wraca do agenta, który ją napisał, a zakończony krok pracuje dalej we własnym folderze.',
        points: [
          'Kliknij linię, napisz komentarz, potem Send comments to the agent',
          'Komentarze stają się jedną wiadomością, która podaje każdy plik i linię',
          'Otwórz zmieniony plik na jego linii w swoim edytorze',
          'Kroki w konflikcie: wynik podaje pominięty krok i pliki, na których doszło do konfliktu',
          'Koszt kroku obok jego statusu',
        ],
      },
      preview: {
        title: 'Wypróbuj zmianę, zanim ją weźmiesz',
        body: 'Uruchom aplikację z własnego folderu kroku i obejrzyj ją, zobacz, które funkcje się zmieniły i gdzie są używane, i wróć do dowolnej wersji plików.',
        points: [
          'RigOne uruchamia twoją komendę z wolnym portem w PORT',
          'Open preview we własnym oknie albo w przeglądarce',
          'Zapisana wersja po każdej turze; powrót zachowuje też bieżącą',
          'Zmienione funkcje i typy, każde z miejscami, które ich używają',
        ],
      },
      projects: {
        title: 'Kilka projektów naraz',
        body: 'Otwórz każdy projekt jako kartę i pokaż do trzech obok siebie, każdy z własnymi zadaniami, biegami i pytaniami. Praca trwa dalej w każdym z nich.',
        points: [
          'Karta pokazuje, czy jej projekt pracuje, czy czeka na ciebie',
          '⌘⌥\\ otwiera następny projekt obok bieżącego',
          'Karty i panele wracają po ponownym uruchomieniu',
          'Przeciągnij kartę na inną, żeby pokazać oba projekty w jednej dzielonej karcie; kolorowy kafelek odróżnia projekty',
          'Eksperymentalne okna zadań: do dziesięciu zadań z dowolnych projektów na jednym ekranie, dzielone, przenoszone i zmieniane w rozmiarze z klawiatury',
        ],
      },
      auto: {
        title: 'Od jednego zdania do sprawdzonego wyniku',
        body: 'Daj Leadowi cel. Auto dobiera potrzebne role i umiejętności, buduje zwykłe workflow dla każdej części i działa, aż sprawdzenia i przeglądy potwierdzą pracę. O tym, czy cel jest sprawdzony, decyduje RigOne, nie Lead.',
        points: [
          'Każda decyzja, która czeka na ciebie, jest na jednej liście: Needs you',
          'Profile od Low do Ultra decydują, jak mocne modele Auto może dać każdemu rodzajowi kroku',
          'Jedno końcowe sprawdzenie na repozytorium przed dostarczeniem, a test, który już przeszedł, nie jest uruchamiany ponownie',
          'Gdy aplikacji agenta skończy się limit w trakcie kroku, krok działa dalej w innej dozwolonej aplikacji, z dotychczasową pracą',
          'Napisz „zatwierdzam wszystko” albo „approve everything”, a nic w tym celu nie będzie już czekać na twoją zgodę',
          'Pause Auto i Resume; w jednym folderze mogą pracować naraz do trzech celów',
          'YOLO mode daje agentom pełny dostęp na całą rozmowę; domyślne ustawienie jest w Settings → Auto',
          'Cele wznawiają się same po ponownym uruchomieniu albo aktualizacji; zamknięcie aplikacji mówi, ile trwającej pracy przerwie',
        ],
      },
      plans: {
        title: 'Przejrzyj plan, zanim ruszy',
        body: 'Zanim Auto zacznie, agent może napisać plan jako interaktywną stronę obok rozmowy. Zaznacz tekst, skomentuj i odeślij uwagi, a potem zbuduj uzgodniony plan w Auto albo podziel go na zadania.',
        points: [
          'Komentarze zostają przy zaznaczonym tekście, a ich liczba jest zawsze aktualna',
          'Zbuduj plan w Auto albo zamień go na zadania',
          'Plan Auto otwiera się jako jeden workflow z początkiem i końcem, każda część we własnym kolorze',
          'Kliknij część, żeby przybliżyć jej kroki; Show everything wraca do całego planu',
        ],
      },
      design: {
        title: 'Przejrzyj ekran, gdy agent go zmienia',
        body: 'Gdy część zmienia interfejs, Needs you pokazuje Design review. Otwiera się na zrzutach ekranu agenta, zrobionych po zalogowaniu i z realistycznymi danymi. Przypnij komentarze, a ten sam agent je poprawi, gdy przegląd jest nadal otwarty.',
        points: [
          'Projekty ze stroną internetową mogą przełączyć się na Live i wskazać element w działającej aplikacji',
          'Nowe zrzuty zastępują stare; stan przed i po zostaje zachowany',
          'Przegląd mówi, co się zmieniło i gdzie patrzeć w aplikacji',
          'Approve design kończy pracę nad tym wyglądem; sprawdzenia działają na zatwierdzonej wersji',
        ],
      },
      agents: {
        title: 'Agenci do wielokrotnego użytku',
        body: 'Opisz rolę raz i używaj jej w każdym workflow. Cała rola — jej słowa, model i dostęp do plików — jest na ekranie, gdy ją otworzysz.',
        points: [
          'Claude Code, Codex, OpenCode lub Gemini CLI, z modelem, wysiłkiem, limitem czasu i dostępem do sieci',
          'Dostęp do plików od „tylko patrzenie” w górę',
          'Serwery narzędzi (połączenia) i umiejętności wybierane spośród tych, które ma projekt',
          'Wybierz, które z twoich własnych pluginów i serwerów MCP dostaje rola: wszystkie, część albo żadne',
          'Własna bramka modeli albo lokalny model przez Ollamę',
          'Import ustawień z innego projektu bez kopiowania sekretów i historii',
        ],
      },
      knowledge: {
        title: 'Wiedza przypisana do projektu',
        body: 'Notatki i umiejętności leżą na dysku razem z projektem. Notatka zaproponowana przez agenta czeka w Playbook i trafia do przyszłego promptu dopiero po zatwierdzeniu.',
        points: [
          'Notatki trafiają do każdego promptu; umiejętności są używane, gdy pasują do pracy',
          'Skills pokazuje, co dają agentom .claude/skills i .agents/skills projektu',
          'Materials: nazwane zestawy tekstu, Markdown, obrazów i PDF dla kroków, które ich potrzebują',
          'Zobacz, z jakich materiałów bieg naprawdę skorzystał',
          'Health pokazuje, ile niesie każdy prompt, i wskazuje wiedzę zbyt dużą, nieaktualną albo nieużywaną',
        ],
      },
      checks: {
        title: 'Sprawdzenia uruchamiane przez samo RigOne',
        body: 'Gdy krok się kończy, RigOne uruchamia sprawdzenia — nie pyta agenta, czy się udało. To, co powiedział agent, co wykazały sprawdzenia i co zostało zatwierdzone, nigdy się nie miesza.',
        points: [
          '„Nic się nie wykonało” to osobny wynik, nigdy zaliczenie',
          'Przegląd przez agenta innego dostawcy czyta pracę; w Auto nieudany przegląd odsyła ją do poprawki',
          'Ten sam błąd dwa razy zatrzymuje ponowienia',
          'Czerwona kontrola jest powtarzana na kodzie bez zmiany, żeby odróżnić stare błędy od nowych',
          'Niestabilne testy poza zmianą przechodzą z ostrzeżeniem, które je wymienia',
          'Kryterium akceptacji może wskazać test, który go dowodzi',
        ],
      },
      branches: {
        title: 'Zmiany czekają na własnej gałęzi',
        body: 'Każdy krok pracuje na własnej kopii kodu, więc agenci nie wchodzą sobie w drogę. Gdy bieg się kończy, praca czeka na gałęzi w projekcie.',
        points: [
          'Nic nie jest wypychane, chyba że pozwolisz Auto wypchnąć zmiany i otworzyć pull request',
          'Nic nie trafia na twoją gałąź, dopóki tego nie weźmiesz',
          'Prawdziwy konflikt podaje gałęzie, na których zachowano pracę',
        ],
      },
      boards: {
        title: 'Wspólne tablice dla ludzi i agentów',
        body: 'Planuj epiki, funkcje, historyjki użytkownika, zadania i błędy na tablicy Kanban albo ze sprintami. Uruchom element jako workflow albo cel Auto na tym Macu; jego postęp, odpowiedzi agentów i koszt widzi każdy.',
        points: [
          'Elementy się zagnieżdżają: epiki zawierają funkcje, funkcje historyjki, a historyjki zadania i błędy',
          'Każda karta pokazuje koszt i tokeny, a historyjka, funkcja lub epik sumuje wszystko, co jest pod nimi',
          'Sprinty z kompaktowym nagłówkiem, backlog pogrupowany według sprintów, własne kolumny i szablon dla każdego rodzaju',
          'Filtr po osobie lub rodzaju; rozmowa może dodać swoją pracę do tablicy, z krótkim tytułem i kryteriami akceptacji',
          'Każdy w organizacji widzi każdą jej tablicę, projekt i element biblioteki',
          'Organizacje dzielą umiejętności, role agentów i workflow przez bibliotekę; udostępniony element zaktualizujesz do nowej wersji w oknie udostępniania',
          'Wymaga konta MonoOne, tak jak Remote access',
        ],
      },
      analytics: {
        title: 'Wiesz, ile kosztowało każde zadanie',
        body: 'RigOne liczy wydatki agentów w trakcie pracy. Każde zadanie pokazuje swoje wydatki obok modelu, a Analytics sumuje je za wybrany okres.',
        points: [
          'Wydatki, tokeny, zadania i czas agentów za 7, 30 lub 90 dni, za cały czas albo wybrane daty',
          'Wydatki dziennie oraz tury agentów według aplikacji, modelu, wysiłku, osoby i projektu',
          'Każde zadanie według wydatków, najdroższe na górze',
          'Ile odczytano z cache i co napisali agenci',
          'Liczone na twoim Macu z twoich własnych biegów; nic nie jest nigdzie wysyłane',
        ],
      },
      triggers: {
        title: 'Wyzwalacze i odzyskiwanie',
        body: 'Uruchom workflow, gdy dostaniesz przypisane zgłoszenie w Linear, sprawdzane co 1, 5, 15 lub 60 minut, albo gdy ktoś wspomni twojego bota na kanale Discorda. Przerwana praca jest odzyskiwana tą samą ścieżką startu, nie drugim silnikiem.',
        points: [
          'Jedno zgłoszenie uruchamia jeden bieg, nawet po restarcie',
          'Klucze są odczytywane ze zmiennej środowiskowej, nigdy nie są zapisywane w wyzwalaczu',
          'Usunięcie wyzwalacza widocznie anuluje to, co czekało',
          'Wyłączony wyzwalacz pokazuje, ile zgłoszeń czeka, i pozwala je odrzucić',
        ],
      },
      lab: {
        title: 'Wypróbuj agenta na własnym kodzie',
        body: 'Wybierz agenta, workflow albo skill, a RigOne napisze przypadki testowe z twojego projektu, żeby było widać, czy zmiana poprawiła pracę.',
        points: [
          'Przypadki pochodzą z twojego kodu, nie z ogólnego benchmarku',
          'Porównaj agenta przed edycją i po niej',
          'Zestawy dla agentów, workflowów i skilli w zakładkach, każdy otwiera się na osobnej stronie',
          'Wybierz agenta, który pisze przypadki i poprawki',
        ],
      },
      rig: {
        title: 'Jedna strona dla całego projektu',
        body: 'Kto pracuje w tym projekcie, jak, co wie i jak łatwo agenci się w nim odnajdują. Podsumowanie mówi, co wymaga twojej uwagi; zakładki mieszczą Score, Repository, Agents, Workflows, Playbook i Automation.',
        points: [
          'Score: agent czyta projekt i ocenia go w skali do 100, najpierw najsłabsze obszary, każdy z rekomendacjami i przyciskiem, który uruchamia poprawkę',
          'Najpierw fakty o repozytorium: gałąź, zmiany, gałęzie, rozmiar na dysku i przestrzenie robocze',
          'Otwórz projekt w swoim edytorze prosto z przeglądu',
          'Generate project setup przygotowuje agentów i workflowy z repozytorium; nic się nie zmienia, dopóki nie wybierzesz Apply setup',
          'Workflow, który wymaga zmiany, mówi o tym, z przyciskiem Fix tam, gdzie RigOne może to zrobić',
          'Nowe lekcje z biegów czekają tu na Keep albo Discard',
          'Zmień nazwę projektu albo usuń go z menu projektu',
        ],
      },
      remote: {
        title: 'twoje biegi w telefonie',
        body: 'Sparuj telefon lub tablet kodem i śledź pracę z dowolnego miejsca. Każdy projekt otwiera się na rozmowie z Leadem: odpowiadaj na to, co Lead ci przekaże, uruchom cel Auto, napisz do Leada albo zatrzymaj pracę.',
        points: [
          'Każda wysłana akcja mówi, na jakim jest etapie: czeka na Maca, przyjęta, wykonana albo odrzucona',
          'Strona mówi, czy to, co pokazuje, potwierdził twój Mac',
          'Face ID lub Touch ID jest zawsze włączone',
          'Pisanie poza kopią i pełny dostęp Auto zatwierdzasz tylko na Macu',
          'Wybierz, które projekty są dostępne, i odbierz dostęp urządzeniu w każdej chwili',
          'Wymaga konta MonoOne, tak jak Boards',
        ],
      },
      evidence: {
        title: 'Ślad, który przeżywa terminal',
        body: 'Każdy bieg zostawia folder, który można otworzyć: co przekazał każdy krok, pełne odpowiedzi, logi i plik z wynikami.',
        points: [
          'Rachunki biegów i pełne załączniki przy długich odpowiedziach',
          'Dowód, że anulowane procesy naprawdę zniknęły',
          'Paczka diagnostyczna do skopiowania jednym kliknięciem',
        ],
      },
      organization: {
        title: 'Organizacje i projekty zespołu',
        body: 'Utwórz organizację, zaproś osoby e-mailem i podłącz folder do jednego z jej projektów. Tablice, projekty i udostępnione elementy biblioteki są wtedy takie same dla wszystkich w organizacji.',
        points: [
          'Role to Owner, Admin i Member; zaproszona osoba dołącza jako Member',
          'Folder zostaje prywatny, dopóki go nie podłączysz, a jego położenie na Twoim Macu nigdy nie jest udostępniane',
          'Udostępniaj umiejętności, role agentów, materiały, workflowy i definicje połączeń projektowi, organizacji albo wybranym osobom',
          'Review files pokazuje dokładnie, co opuszcza Twojego Maca: katalog domowy staje się ~, a tekst wyglądający na sekret jest usuwany',
          'Udostępnione elementy mają wersje: zmiana czeka na zatwierdzenie, zanim zostanie opublikowana',
          'Wymaga konta MonoOne; prywatny folder działa bez niego',
        ],
      },
      chrome: {
        title: 'Agenci w Twoim Chrome',
        body: 'Podłącz Chrome w Settings → Chrome, a potem udostępnij jedną kartę, grupę kart albo wszystkie karty profilu Chrome, którego używasz do pracy. Agenci działają w udostępnionych kartach, z Twoimi zalogowaniami.',
        points: [
          'Wybierz, który zespół albo która praca może korzystać z udostępnionej karty',
          'Karty otwarte później nie są udostępniane',
          'Panel RigOne w Chrome pokazuje połączenie, prośby, udostępnione karty i to, co robią agenci',
          'W każdej chwili zakończ udostępnianie w Chrome albo odbierz kartę w RigOne',
          'Gdy wynik akcji jest niepewny, RigOne oddaje Ci kartę i nie powtarza akcji',
          'Jedna karta nie wymaga dostępu do wszystkich witryn; grupa kart albo cały profil go wymaga',
          'Rozszerzenie RigOne dla Chrome instaluje się osobno; z samodzielnym Gemini CLI nie zostało jeszcze sprawdzone',
        ],
      },
      store: {
        title: 'Sklep z podpisanymi pluginami',
        body: 'Settings → Plugins działa jak sklep, z kartami Installed i Store oraz wyszukiwaniem. Lab jest zainstalowany od początku, Discord jest w sklepie.',
        points: [
          'Każdy plugin ma własną stronę: autora, wymagania, zrzuty ekranu oraz Install albo Uninstall',
          'Pakiety są podpisane, a RigOne odrzuca wszystko inne',
          'Plugin może mieć własne ustawienia, dawać agentom narzędzia i zasilać wyzwalacze; jego klucze zostają w jego własnym procesie',
          'Wyłączenie pluginu nigdy nie kasuje jego plików',
          'Zmiana działa po ponownym uruchomieniu RigOne',
        ],
      },
    },
    chromePrivacy: 'Polityka prywatności RigOne dla Chrome',
    storeLink: 'Zobacz wszystkie pluginy',
  },
  plugins: {
    title: 'Zainstaluj tylko to, czego używasz',
    lead: 'RigOne domyślnie robi jedną rzecz: układasz graf agentów i go uruchamiasz. Wszystko inne to plugin, który możesz wyłączyć, a wyłączenie nigdy nie kasuje jego plików.',
    howTo: 'Plugin instalujesz ze sklepu w Ustawienia, Pluginy. Pakiety są podpisane, a RigOne odrzuca wszystko inne. Zmiana działa po ponownym uruchomieniu RigOne.',
    status: { included: 'W zestawie', store: 'W sklepie', soon: 'Wkrótce' },
    items: {
      lab: {
        title: 'Lab',
        body: 'Wypróbuj agentów na zestawie własnych przypadków i porównaj, jak radzi sobie każda wersja, zanim powierzysz jej prawdziwą pracę.',
        points: [
        'Zestawy przypadków w twoim projekcie',
        'Wyniki każdej wersji obok siebie',
        'Zainstalowany domyślnie',
        ],
      },
      discord: {
        title: 'Discord',
        body: 'Wspomnij swojego bota na kanale Discorda, a RigOne uruchomi wybrany graf z wiadomością jako zadaniem.',
        points: [
        'Podpisany pakiet ze sklepu, z własną stroną i ustawieniami',
        'Pyta o kanał i zmienną, w której jest token bota, i testuje połączenie',
        'Startuje tylko po wzmiance o bocie, nigdy od jego własnych wiadomości',
        'Agenci biegu mogą odpisać na Discordzie',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne i OpenBot — porównanie',
    lead: 'OpenBot, Orca, Paseo i pozostałe dobrze radzą sobie z wieloma agentami naraz. RigOne powstało z myślą o tym, co dalej: zapisanym workflow, który przekazuje pracę między dostawcami, i sprawdzeniach, które RigOne uruchamia samo, zanim cokolwiek uzna się za gotowe.',
    actions: { table: 'Porównaj wiersz po wierszu' },
    strengths: {
      title: 'Co wyróżnia RigOne',
      lead: 'Porównujemy funkcje opisane w publicznej dokumentacji produktów.',
      items: [
        {
          title: 'Workflow, które budujesz raz i uruchamiasz ponownie',
          body: 'Narysuj kroki na kanwie: agentów, sprawdzenia i punkty kontrolne, w których decydujesz ty. Pętle, warunki i ponowienia z limitem są częścią grafu, więc kolejny bieg idzie tą samą ścieżką.',
          others: 'Gdzie indziej: OpenBot też zapisuje wizualne workflow z warunkami, pętlami i akceptacjami, ale bez kroku, który uruchamia twoje polecenia. Orca ma grafy zadań tylko w eksperymentalnym trybie wiersza poleceń.',
        },
        {
          title: 'Gotowe znaczy sprawdzone, a nie zadeklarowane',
          body: 'Gdy krok się kończy, RigOne samo uruchamia sprawdzenia. To, co powiedział agent, co wykazały sprawdzenia i co zatwierdzasz ty, pozostaje osobno, a „nic się nie wykonało” nigdy nie jest zaliczeniem.',
          others: 'Gdzie indziej: status CI po fakcie albo agent, który testuje własną pracę.',
        },
        {
          title: 'Kilku dostawców w jednym biegu, w tempie, które ustawiasz',
          body: 'Niech Claude Code pisze, Codex przegląda, a OpenCode testuje, a każdy przekazuje pracę następnemu w jednym biegu. Wybierz, ilu agentów pracuje naraz, i dostań ostrzeżenie, gdy bieg osiągnie ustawioną kwotę.',
          others: 'Gdzie indziej: często agenci obok siebie, po jednym na przestrzeń roboczą. Paseo i OpenBot też przekazują pracę między dostawcami, a OpenBot pozwala również ograniczyć liczbę wątków działających naraz.',
        },
      ],
    },
    extras: {
      title: 'Także w zestawie',
      items: [
        { title: 'Za darmo, podpisane i notaryzowane', body: 'Do pobrania i używania za darmo. Podpisane certyfikatem Apple Developer ID i notaryzowane przez Apple. Biegi korzystają z twoich własnych planów agentów.' },
        { title: 'Wynik czeka na ciebie', body: 'Kroki pracują na własnej kopii kodu, a wynik czeka na gałęzi, dopóki go nie weźmiesz. Auto może też wypchnąć własną gałąź i otworzyć pull request.' },
        { title: 'Przegląd kroku jak w IDE', body: 'Skomentuj zmienioną linię, a komentarz wróci do agenta, który ją napisał.' },
        { title: 'Ślad po każdym biegu', body: 'Folder z tym, co przekazał każdy krok, pełnymi odpowiedziami, logami i plikiem wyników.' },
      ],
    },
    verdicts: { ahead: 'RigOne lepiej', level: 'Mniej więcej równo', behind: 'RigOne gorzej' },
    losses: {
      title: 'Kiedy inne narzędzie może pasować lepiej',
      lead: 'RigOne ma węższy zakres niż niektóre z tych narzędzi. Oto, czego dziś nie robi, więc możesz wybrać, wiedząc o tym.',
      items: [
        { title: 'Tylko Mac, tylko Apple Silicon', body: 'OpenBot, Orca, Paseo, Nimbalyst i aplikacja ChatGPT działają też na Windows i Linuksie. OpenBot i Orca obsługują także Maki z procesorami Intel.' },
        { title: 'Kiedy kod źródłowy będzie zamknięty', body: 'RigOne jest bezpłatne, także w firmie. Każde wydanie sprzed pierwszego wydania z obowiązkową akceptacją na ekranie umowy licencyjnej (EULA) pozostaje na licencji AGPL-3.0. Od tego wydania obowiązuje ta umowa, a kod jest zamknięty. Orca i Nimbalyst mają licencję MIT, Paseo — Apache 2.0, a OpenBot udostępnia kod na licencji niekomercyjnej.' },
        { title: 'Mniej agentów', body: 'Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI i agenci obsługujący ACP. OpenBot, Orca, Paseo i Superset uruchamiają lub wymieniają ich znacznie więcej.' },
        { title: 'Brak wbudowanego edytora i terminala', body: 'RigOne otwiera plik w twoim własnym edytorze. Orca, Paseo i Nimbalyst mają wbudowane jedno i drugie; OpenBot i większość pozostałych mają terminal.' },
        { title: 'Pull requesty głównie przez Auto', body: 'Praca czeka na lokalnej gałęzi; Auto może wypchnąć własną gałąź i otworzyć pull request. Zwykły bieg nie ma do tego przycisku. Orca, Paseo, Superset, Conductor i Cursor otwierają pull requesty z każdego zadania, a kilka z nich je scala.' },
        { title: 'Mało wyzwalaczy, tylko przy otwartej aplikacji', body: 'Workflow może uruchomić zgłoszenie Linear, powtarzany odstęp od minuty do pięciu godzin albo wzmianka na Discordzie z wtyczką, dopóki RigOne jest otwarte. OpenBot, Paseo i Cursor startują też o wyznaczonych godzinach lub z GitHuba i Slacka, a OpenBot może to robić na serwerze.' },
        { title: 'Dostęp z telefonu przez stronę WWW', body: 'Wymaga konta MonoOne. Paseo ma aplikacje na iOS i Androida bez konta; OpenBot, Nimbalyst, ChatGPT i Cursor też mają aplikacje.' },
        { title: 'Ostrzeżenie o kosztach, nie limit', body: 'RigOne pokazuje koszt każdego zadania i ostrzega, gdy bieg osiągnie daną kwotę, ale go nie zatrzymuje. Cursor zatrzymuje się na limicie wydatków.' },
      ],
    },
    table: {
      title: 'Wiersz po wierszu',
      lead: 'Ukryj produkty, które cię nie interesują, albo pokaż tylko wiersze, w których RigOne wypada lepiej lub gorzej.',
      caption: 'RigOne w porównaniu z OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, aplikacją ChatGPT i Cursor Cloud Agents',
      capability: 'Możliwość',
      products: 'Produkty',
      rows: 'Wiersze',
      all: 'Wszystkie',
      note: 'Każdy wiersz porównuje RigOne z najmocniejszym z pozostałych ośmiu. Liczy się jako przewaga tylko wtedy, gdy żaden inny produkt nie dokumentuje tego samego; „Nie podano” nie liczy się jako „nie”.',
    },
    labels: { yes: 'Tak', partial: 'Częściowo', no: 'Nie', unknown: 'Nie podano' },
    notStated: 'Nie podano publicznie',
    groups: {
      where: 'Gdzie działa',
      agents: 'Agenci',
      workflows: 'Workflow i biegi',
      verify: 'Weryfikacja',
      review: 'Przegląd i narzędzia',
      team: 'Zespoły i integracje',
      cost: 'Koszt',
    },
    rows: {
      platforms: {
        criterion: 'Platformy',
        cells: ['macOS 13+, tylko Apple Silicon', 'macOS, Windows, Linux; także serwer i Docker', 'macOS, Windows, Linux', 'macOS, Windows, Linux, WWW', 'macOS; Linux eksperymentalnie', 'macOS', 'macOS, Windows, Linux', 'macOS, Windows; Linux w wersji preview', 'Chmura; komputer, WWW i telefon'],
      },
      local: {
        criterion: 'Działa na twoim komputerze i w twoim folderze',
        cells: ['', 'Każdy agent ma własny folder. Możesz dodać inne lub pracować na serwerze', 'Także przez SSH i na maszynach w chmurze', 'Albo daemon na dowolnej maszynie', 'Przestrzenie w chmurze w Team', 'Przestrzenie w chmurze w Pro', '', 'Plus czaty w chmurze', 'Maszyny w chmurze albo twój komputer'],
      },
      remote: {
        criterion: 'Śledzenie i sterowanie z telefonu',
        cells: ['Strona WWW; wymaga konta', 'Aplikacje na iPhone’a i Androida oraz WWW; wymaga konta', 'Aplikacja towarzysząca na iOS i Androida, beta', 'iOS, Android i WWW; bez konta', 'Aplikacja na iOS w Pro', 'Aplikacja mobilna w Pro', 'Aplikacja na iOS', 'Aplikacja ChatGPT na iOS', 'WWW, iOS i Android'],
      },
      source: {
        criterion: 'Otwarty kod źródłowy',
        cells: ['Bezpłatne. AGPL-3.0 dla każdego wydania sprzed pierwszego z ekranem akceptacji. EULA i zamknięty kod od tego wydania', 'Kod dostępny, PolyForm Noncommercial', 'MIT', 'Apache 2.0', 'Kod dostępny, Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: 'Agenci, których może uruchamiać',
        cells: ['Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI i agenci ACP; lokalne modele przez Ollama', 'Claude, Codex, Grok, OpenCode, Gemini, Cursor i inni, także przez ACP; Ollama, LM Studio', 'Dowolny agent CLI; wymienionych około 30', '7 wbudowanych, 30+ przez ACP', '21 wymienionych plus dowolny agent CLI', 'Claude Code, Codex, Cursor, OpenCode', 'Claude Code, Codex; OpenCode i Copilot w wersji alfa', 'Tylko Codex', 'Własny agent Cursora'],
      },
      mix: {
        criterion: 'Różni dostawcy przekazują sobie pracę',
        cells: ['Kroki różnych dostawców w jednym biegu', 'Agenci różnych dostawców piszą do siebie i zlecają sobie pracę', 'Jeden prompt do kilku agentów; osobno dla każdego wykonawcy w eksperymentalnej orkiestracji', 'Agenci uruchamiają agentów innych dostawców i piszą do nich', 'Obok siebie w jednej przestrzeni', 'Kilku na przestrzeń, jeden na kartę czatu', 'Równoległe sesje, po jednym agencie', '', ''],
      },
      graph: {
        criterion: 'Zapisany wieloetapowy workflow do ponownego uruchomienia',
        cells: ['Wizualny graf z pętlami, warunkami i ponowieniami', 'Wizualne workflow z warunkami, pętlami i akceptacjami', 'Grafy zadań w eksperymentalnej orkiestracji CLI', 'Agent orkiestruje na podstawie promptu; nic nie jest zapisywane', 'Presety i skrypty setup', 'Skrypty setup, run i archive', 'Polecenia slash i skille', 'Zaplanowane zadania i skrypty setup', 'Automatyzacja uruchamia jednego agenta'],
      },
      triggers: {
        criterion: 'Uruchamianie według harmonogramu lub zdarzenia',
        cells: ['Zgłoszenia Linear, co 1 min do 5 godz., Discord przez wtyczkę; tylko przy otwartej aplikacji', 'Harmonogramy, webhooki, GitHub, Slack, Discord, Telegram', 'Harmonogramy, ze sprawdzeniem przed każdym uruchomieniem', 'Harmonogramy; wzmianki z GitHuba, Slacka i Discorda w becie', 'Automatyzacje w Pro', '', '', 'Zaplanowane zadania; Linear i Slack uruchamiają czaty w chmurze', 'Harmonogramy i zdarzenia z GitHuba, Slacka, Linear i innych'],
      },
      concurrency: {
        criterion: 'Limit agentów pracujących naraz',
        cells: ['Ustawiany na bieg', 'Limit wątków działających naraz', '', '', '', '', '', '', 'Dowolnie wielu równolegle'],
      },
      spend: {
        criterion: 'Ostrzeżenie lub limit wydatków',
        cells: ['Wydatki na zadanie i element tablicy, Analytics, ostrzeżenie na bieg; bieg nie ma limitu', 'Szacowany koszt według modelu, agenta i dnia', 'Ostrzeżenia o limitach zapytań, szacowany koszt', 'Limity i salda', '', '', '', 'Limity planu, dodatkowe kredyty', 'Limit wydatków'],
      },
      checks: {
        criterion: 'Sprawdzenia uruchamiane przez narzędzie, niezależnie od deklaracji agenta',
        cells: ['„Nic się nie wykonało” nigdy nie jest zaliczeniem', 'Skrypt przed zaplanowaną rutyną; akceptacje w workflow', 'Pokazuje status CI; sprawdzenie przed zaplanowanymi uruchomieniami', 'Uruchamia nazwane skrypty; pokazuje sprawdzenia pull requestów', '', 'Pokazuje CI i sprawdzenia pull requestów', '', '', 'Agent sam testuje swoją pracę i wysyła wideo'],
      },
      review: {
        criterion: 'Przegląd linia po linii z komentarzami do agenta',
        cells: ['Komentarze wracają do agenta, który napisał linię', 'Diffy w czacie; komentarzy do linii nie podano', 'Komentarze wracają do agenta', 'Przegląd diffu; komentarze do linii nie podano', 'Komentowanie, edycja i commit', 'Podgląd diffu', 'Diffy w treści, przegląd pull requestów', 'Komentarze do linii, stage i revert', 'Przegląd pull requestu'],
      },
      preview: {
        criterion: 'Podgląd aplikacji',
        cells: ['Uruchamia twoją aplikację na wolnym porcie', 'Wbudowana przeglądarka sterowana przez agentów', 'Wbudowana przeglądarka z trybem projektowania', 'Wbudowana przeglądarka', 'Panel przeglądarki', '', 'Panel przeglądarki', 'Przeglądarka i computer use', 'Zrzuty ekranu, wideo, zdalny pulpit'],
      },
      editor: {
        criterion: 'Wbudowany edytor kodu',
        cells: ['Otwiera twój własny edytor na właściwej linii', 'Podgląd plików bez edycji', 'Edytor w stylu VS Code', 'Edycja plików', 'Przekazuje do twojego IDE', '', 'Edytory kodu i wizualne', '', 'Edytor Cursor'],
      },
      terminal: {
        criterion: 'Wbudowany terminal',
        cells: ['Wyjście agenta jako log, bez powłoki', 'Terminal w panelu bocznym', 'Terminale z akceleracją GPU', 'Terminale w podzielonych panelach', 'Karty, podziały, zachowane sesje', 'Jeden na przestrzeń', '', '', 'Zdalny pulpit maszyny wirtualnej'],
      },
      prs: {
        criterion: 'Otwieranie i scalanie pull requestów',
        cells: ['Auto wypycha własną gałąź i może otworzyć PR; poza tym gałąź lokalna', 'Agenci używają git i gh; workflow komentują je i recenzują', 'Otwieranie, scalanie, automatyczne scalanie', 'GitHub, GitLab, Gitea i inne', 'Agenci otwierają je przez gh', 'Otwieranie, scalanie i archiwizacja', 'Przegląd pull requestów', 'Commit i push', 'Pull requesty gotowe do scalenia'],
      },
      trackers: {
        criterion: 'Trackery zgłoszeń i czat',
        cells: ['Linear i Discord, jako wyzwalacze', 'GitHub, Slack, Discord, Telegram, WhatsApp; Linear i Jira jako aplikacje', 'GitHub, GitLab, Linear, Jira', 'Zgłoszenia z GitHuba; Slack i Discord przez Hub', 'Linear i Slack w Pro', 'Zgłoszenia z Linear i GitHuba', 'Przez serwery MCP', 'Linear, Slack, GitHub', 'Linear, GitHub, Slack, Bitbucket'],
      },
      boards: {
        criterion: 'Wspólna tablica zadań',
        cells: ['Od epików po błędy, sprinty, koszt elementu, tablice organizacji; wymaga konta', 'Wspólne kanały i lista wątków, na której widać, co czeka na ciebie', 'Tablice Jira w aplikacji', 'Przez wtyczki', '', 'Tryb wieloosobowy w Pro', 'Kanban sesji, tracker zadań, wiki zespołu', '', ''],
      },
      price: {
        criterion: 'Cena',
        cells: ['Za darmo; korzysta z twoich planów agentów', 'Prywatnie za darmo; przy płatności co miesiąc licencja do pracy od 10 €, serwer od 30 € za miesiąc', 'Za darmo; Enterprise na zapytanie', 'Za darmo; Hub Pro 15 USD za stanowisko miesięcznie', 'Za darmo; Pro 20 USD, Team 60 USD za osobę miesięcznie', 'Za darmo; Pro 50 USD miesięcznie, Teams 60 USD za osobę', 'Za darmo; wiki zespołu 20 USD za osobę, w becie za darmo', 'W każdym planie ChatGPT, także Free', 'Plan Cursora; użycie według stawek modeli'],
      },
    },
    picks: {
      title: 'Który wybrać',
      lead: 'Każde z nich to dobre narzędzie. Oto kiedy wybralibyśmy każde z nich.',
      rigone: 'Wybierz RigOne, gdy praca to ciąg kroków uruchamiany ponownie, ze sprawdzeniami, które uruchamia samo narzędzie, na Macu.',
      website: 'Strona WWW',
    },
    products: {
      openbot: { kind: 'Aplikacja desktopowa i serwer, kod dostępny', pick: 'Wybierz OpenBot, gdy potrzebujesz stałych agentów na macOS, Windows, Linuksie lub serwerze, z aplikacjami na telefon i kanałami takimi jak Slack i WhatsApp. Do pracy zarobkowej potrzebna jest płatna licencja.' },
      orca: { kind: 'Aplikacja desktopowa, MIT', pick: 'Wybierz Orcę dla najszerszej obsługi agentów, Windows i Linuksa, wbudowanego edytora i terminala oraz pull requestów scalanych z aplikacji.' },
      paseo: { kind: 'Komputer, telefon i WWW, Apache 2.0', pick: 'Wybierz Paseo, by sterować agentami z natywnych aplikacji na telefon lub z WWW bez konta, uruchamiać je na dowolnej maszynie i mieć wszystko na otwartym kodzie.' },
      superset: { kind: 'Aplikacja desktopowa, kod dostępny', pick: 'Wybierz Superset, by uruchamiać wielu różnych agentów wiersza poleceń w worktree, z CLI, SDK i serwerem MCP wokół nich.' },
      conductor: { kind: 'Aplikacja na Maca', pick: 'Wybierz Conductor dla dopracowanej aplikacji na Maca ze sprawdzeniami, pull requestami i scalaniem w jednym miejscu oraz trybem wieloosobowym w Pro.' },
      nimbalyst: { kind: 'Aplikacja desktopowa, MIT', pick: 'Wybierz Nimbalyst dla wizualnych edytorów Markdown, diagramów i makiet obok sesji agentów, na każdym systemie desktopowym.' },
      chatgpt: { kind: 'Codex w aplikacji desktopowej ChatGPT', pick: 'Wybierz aplikację ChatGPT, jeśli już korzystasz z Codex: jest w każdym planie ChatGPT, z computer use i sterowaniem z telefonu.' },
      cursor: { kind: 'Agenci w chmurze w Cursorze', pick: 'Wybierz Cursor Cloud Agents dla agentów w maszynach w chmurze, które startują od zdarzeń z GitHuba, Slacka lub Linear i odsyłają wideo ze swojej pracy.' },
    },
    footnoteHtml: 'Na podstawie publicznej dokumentacji, README i cenników każdego produktu, sprawdzone w październiku 2026; OpenBot (wersja 0.88.0, także jej kod) w grudniu 2026. Te produkty zmieniają się co tydzień, więc część wierszy się zestarzeje. Widzisz błąd? <a href="{issues}">Daj nam znać</a>.',
  },
  faq: {
    title: 'Częste pytania',
    leadHtml: 'Więcej w <a href="{docs}">dokumentacji</a>. Czegoś brakuje? <a href="{issues}">Zgłoś problem</a>.',
    items: [
      {
        question: 'Czego potrzeba, żeby uruchomić RigOne?',
        answer: 'Maca z Apple Silicon i macOS 13 lub nowszym oraz co najmniej jednej zainstalowanej i zalogowanej aplikacji agenta: Claude Code, Codex, OpenCode, Gemini CLI lub Antigravity CLI.',
      },
      {
        question: 'Czy RigOne gdzieś wysyła mój kod?',
        answer: 'Samo RigOne działa na twoim Macu i pracuje w twoim folderze. Uruchamiani agenci, na przykład Claude Code, Codex, OpenCode, Gemini CLI lub Antigravity CLI, wysyłają czytany kod do swoich dostawców tak samo, jak przy pracy w terminalu. Konta wymagają tylko Boards, organizacje i Remote access; zadania i komentarze z tablic są przechowywane na serwerze MonoOne, żeby wszyscy z dostępem widzieli tę samą tablicę.',
      },
      {
        question: 'Ile kosztuje RigOne i jaka licencja obowiązuje?',
        answer: 'RigOne można pobrać i używać za darmo. Biegi korzystają z twojego planu w Claude Code, Codex, OpenCode, Gemini CLI lub Antigravity CLI. RigOne pokazuje wydatki na każde zadanie i może ostrzec, gdy bieg osiągnie ustawioną kwotę. Każde wydanie sprzed pierwszego, które przy pierwszym uruchomieniu wymaga zaakceptowania umowy licencyjnej (EULA) na ekranie, pozostaje na licencji AGPL-3.0. EULA obowiązuje od tego wydania.',
      },
      {
        question: 'Czy RigOne to IDE?',
        answer: 'To IDE do pracy agentów. Planujesz, uruchamiasz i przeglądasz w nim: każdą zmienioną linię kroku, komentarze, które wracają do jego agenta, zapisane wersje, podgląd aplikacji i kilka projektów obok siebie. Gdy chcesz samodzielnie pisać kod, RigOne otwiera plik na właściwej linii w twoim edytorze.',
      },
      {
        question: 'Jak sprawdzić, ile kosztują agenci?',
        answer: 'Każde zadanie pokazuje swoje wydatki obok modelu; kliknij je, żeby zobaczyć tokeny, użycie cache, czas agentów i podział na agentów. Analytics sumuje je według dnia, aplikacji, modelu, wysiłku, osoby i projektu, a każda karta na tablicy pokazuje koszt swojej pracy, sumowany przez historyjki, funkcje i epiki.',
      },
      {
        question: 'Czy można pracować nad kilkoma projektami naraz?',
        answer: 'Tak. Każdy projekt otwiera się jako karta, a do trzech może stać obok siebie w jednym oknie. Biegi i cele Auto pracują dalej w każdym projekcie, a każda karta pokazuje, kiedy któryś czeka na ciebie.',
      },
      {
        question: 'Czy agent wypchnie coś do mojego repozytorium?',
        answer: 'Wyniki czekają na gałęzi w twoim projekcie i to ty decydujesz, kiedy je wziąć. Auto może też bez dodatkowego pytania wypchnąć tę pracę na własną gałąź na GitHubie i otworzyć pull request; taka publikacja nigdy nie trafia na gałąź domyślną. Agenci działają z twoimi uprawnieniami i logowaniami, więc traktuj ich jak sesję w terminalu.',
      },
      {
        question: 'Czy można używać tylko Claude Code albo tylko Codex?',
        answer: 'Tak. Wystarczy jedna zainstalowana i zalogowana aplikacja agenta: Claude Code, Codex, OpenCode, Gemini CLI lub Antigravity CLI. Łączenie ich przydaje się, gdy jeden dostawca ma pisać, a drugi dać drugą opinię.',
      },
      {
        question: 'Czy aplikacja jest w moim języku?',
        answer: 'Tak, w tych samych dziewięciu językach co ta strona. Aplikacja idzie za językiem macOS, a inny można wybrać w Settings → Appearance. To, co agenci piszą w biegu, zostaje po angielsku.',
      },
      {
        question: 'Czy jest wersja na Windows, Linux albo Intel?',
        answer: 'Obecnie nie. RigOne powstało dla macOS 13 lub nowszego na Apple Silicon.',
      },
      {
        question: 'Jak zaktualizować RigOne?',
        answer: 'RigOne aktualizuje się samo: Settings → About sprawdza, pobiera i instaluje podpisane aktualizacje oraz najpierw mówi, ile trwającej pracy przerwałaby aktualizacja. Z wersji starszej niż 1.13.3 pobierz nowy DMG jeden raz i zastąp aplikację w folderze Aplikacje. RigOne może też zaktualizować Claude Code, Codex i OpenCode w Settings → Agent apps.',
      },
    ],
  },
  cta: {
    title: 'Twoi agenci, jedno IDE',
    lead: 'Za darmo na Macach z Apple Silicon. Podpisane certyfikatem Apple Developer ID i notaryzowane przez Apple.',
    download: 'Pobierz na macOS',
    docs: 'Przeczytaj dokumentację',
    compare: 'Jak wypada w porównaniu',
    note: 'Wymaga zainstalowanego i zalogowanego Claude Code, Codex, OpenCode lub Gemini CLI.',
  },
  changelog: {
    title: 'Co się zmieniło, wydanie po wydaniu',
    lead: 'Każde wydanie mówi, co się zmieniło, co zrobić przy aktualizacji, i podaje sumę kontrolną podpisanej paczki.',
    download: 'Pobierz najnowszą wersję',
    github: 'Wydania na GitHubie',
    latest: 'Najnowsza',
    englishNote: 'Opisy wydań są napisane po angielsku.',
    versions: 'Wersje',
    show: 'Pokaż wydania',
    all: 'Wszystkie',
    featureReleases: 'Funkcje',
    patchReleases: 'Poprawki',
    count: 'Wydania:',
    empty: 'Brak wydań tego rodzaju.',
    showOlder: 'Pokaż starsze wydania',
    package: 'Paczka',
    copyChecksum: 'Kopiuj SHA-256',
    copied: 'Skopiowano',
  },
  billingReturn: {
    title: 'Płatność · RigOne',
    description: 'Wróć do RigOne po opłaceniu planu.',
    paid: { title: 'Płatność przyjęta', lead: 'Wróć do RigOne. Plan włączy się za chwilę.' },
    cancelled: { title: 'Płatność anulowana', lead: 'Nic nie zostało pobrane. Wróć do RigOne, żeby wybrać plan jeszcze raz.' },
    portal: { title: 'Dane rozliczeń zapisane', lead: 'Wróć do RigOne.' },
    unknown: { title: 'Wróć do RigOne', lead: 'Możesz zamknąć tę stronę i wrócić do aplikacji.' },
    where: 'W RigOne otwórz Ustawienia → Organizacje → Plan i płatności. Kliknij Odśwież, jeśli plan jeszcze się nie zmienił.',
    help: 'Plany i płatności',
  },
  download: {
    title: 'Pobierz RigOne',
    lead: 'Jedna podpisana i notaryzowana aplikacja na Maca z Apple Silicon. Jest darmowa, także do pracy, i uruchamia Twoje aplikacje agentów na Twoim własnym planie u każdego dostawcy.',
    released: 'Wersja {version} · wydana {date}',
    requirements: {
      title: 'Czego potrzebujesz',
      items: [
        'Maca z Apple Silicon (M1 lub nowszym) i macOS 13 lub nowszym. Tryb głosowy wymaga macOS 26 lub nowszego.',
        'Co najmniej jednej aplikacji agenta, zainstalowanej i zalogowanej: Claude Code, Codex, OpenCode, Gemini CLI albo Antigravity CLI.',
        'Folderu projektu na Macu, zwykle repozytorium Git.',
      ],
    },
    verify: {
      title: 'Sprawdź plik w Terminalu',
      lead: 'Uruchom obie komendy w folderze, w którym jest plik DMG:',
      after: 'Pierwsza linia musi zgadzać się z SHA-256 powyżej. Druga musi zawierać accepted i source=Notarized Developer ID.',
    },
    updates: {
      title: 'Aktualizacje',
      body: 'Po pierwszej instalacji RigOne aktualizuje się sam. Settings → About sprawdza, czy jest nowa wersja, a każda aktualizacja jest weryfikowana kluczem podpisu RigOne, zanim się zainstaluje.',
    },
    license: {
      body: 'Każde wydanie sprzed pierwszego, które przy pierwszym uruchomieniu wymaga zaakceptowania umowy licencyjnej (EULA) na ekranie, pozostaje na licencji AGPL-3.0. EULA obowiązuje od tego wydania.',
      link: 'Przeczytaj umowę licencyjną',
    },
    chrome: {
      title: 'RigOne dla Chrome',
      body: 'Opcjonalne rozszerzenie, dzięki któremu agenci pracują w udostępnionych kartach. Instaluje się je osobno i podłącza w Settings → Chrome.',
      privacy: 'Polityka prywatności',
    },
    older: {
      title: 'Wcześniejsze wersje',
      body: 'Każde wydanie z opisem zmian i SHA-256 pliku DMG.',
      changelog: 'Lista zmian',
      github: 'Wszystkie wydania na GitHubie',
    },
  },
  docs: {
    eyebrow: 'Dokumentacja',
    title: 'Jak korzystać z RigOne',
    lead: 'Zainstaluj, zbuduj workflow, uruchom go na projekcie i przeczytaj, co się stało.',
    tutorial: 'Zacznij samouczek krok po kroku',
    onThisPage: 'Na tej stronie',
    overview: 'Przegląd',
    search: 'Szukaj w dokumentacji',
    noMatches: 'Żadna strona nie pasuje do wyszukiwania.',
    menu: 'Spis treści',
    readTime: '{minutes} min czytania',
    previous: 'Poprzednia',
    next: 'Następna',
    pager: 'Poprzednia i następna strona',
    englishNote: 'Poniższe strony są napisane po angielsku.',
    helpHtml: 'Coś tu jest niejasne lub błędne? <a href="{issues}">Zgłoś problem</a>.',
    guidesGroup: 'Podstawy',
    metaTitle: '{title} — dokumentacja RigOne',
  },
  guides: {
    start: {
      title: 'Pierwsze kroki',
      summary: 'Zainstaluj RigOne na Macu, w razie potrzeby załóż konto i zacznij pierwsze zadanie.',
      sections: {
        install: {
          title: 'Instalacja',
          blocks: [
            'RigOne działa na Macu z Apple Silicon i macOS {minMacOS} lub nowszym. Jest bezpłatne, także w pracy.',
            [
              'Pobierz plik DMG ze <a href="{download}">strony pobierania</a>.',
              'Otwórz go i przeciągnij <strong>RigOne</strong> do folderu <strong>Applications</strong>.',
              'Uruchom RigOne z folderu Applications.',
            ],
            'RigOne nie ma własnych modeli. Uruchamia zainstalowanych przez Ciebie agentów kodujących, takich jak Claude Code czy Codex, a oni korzystają z Twojego planu u każdego dostawcy. Zainstaluj co najmniej jednego agenta i zaloguj się do niego w terminalu. Zobacz <a href="{engines}">Silniki i lokalne modele</a>.',
          ],
        },
        account: {
          title: 'Konto',
          blocks: [
            'RigOne działa na Twoim Macu bez konta. Organizacje, inne komputery, udostępnianie i dostęp zdalny wymagają konta RigOne.',
            'Otwórz <strong>Settings → Account</strong> i wybierz <strong>Create an account</strong> albo <strong>Sign in</strong>. RigOne wyśle kod na Twój adres e-mail, aby go potwierdzić.',
            'Konto przechowuje serwer RigOne pod adresem <code>api.rig-one.io</code>. To nie jest konto innych aplikacji MonoOne. Jeśli wcześniej do logowania w RigOne służyło Ci konto MonoOne, załóż nowe konto RigOne.',
          ],
        },
        task: {
          title: 'Pierwsze zadanie',
          blocks: [
            'Otwórz folder projektu, a potem naciśnij <strong>+</strong> lub <strong>⌘N</strong>. Otworzy się nowe zadanie z włączonym trybem Auto.',
            'Opisz zwykłymi słowami, czego chcesz, i wyślij wiadomość. W trakcie pracy widzisz każdy krok, a gdy potrzebna jest decyzja, RigOne pyta Ciebie. W projekcie z Gitem każde zadanie z kodem dostaje własną kopię na nowej gałęzi, więc Twoja gałąź zostaje bez zmian, dopóki nie weźmiesz wyniku.',
            '<a href="{tutorial}">Samouczek krok po kroku</a> (po angielsku) pokazuje cały bieg od początku do końca.',
          ],
        },
        modes: {
          title: 'One agent, Plan first i Auto',
          blocks: [
            'Nad polem wiadomości wybierasz, jak działa zadanie:',
            [
              '<strong>Auto</strong>: RigOne planuje realizację celu, dobiera agentów i koordynuje ich pracę.',
              '<strong>Plan first</strong>: agent proponuje zadania do Twojego przeglądu. Nic się nie zaczyna, dopóki ich nie uruchomisz.',
              '<strong>One agent</strong>: Twoja wiadomość trafia prosto do wybranej aplikacji agenta. Agent pracuje z kontekstem Twojego projektu, umiejętnościami i połączeniami.',
            ],
            'Polecenia takie jak <code>/run</code>, <code>/ask</code> i <code>/tasks</code> dają Ci ręczną kontrolę.',
          ],
        },
      },
    },
    organizations: {
      title: 'Organizacje',
      summary: 'Organizacja pozwala ludziom pracować nad wspólnymi projektami. Dołączenie do niej niczego nie udostępnia, dopóki nie podłączysz do niej folderu.',
      sections: {
        label: {
          title: 'Etykieta na folderze',
          blocks: [
            'Organizacja to etykieta, którą nadajesz folderowi. Folder należy do jednej organizacji albo zostaje oznaczony jako <strong>Private</strong>.',
            'Dołączenie do organizacji nie udostępnia Twoich folderów ani tego Maca. Aby udostępnić folder, otwórz menu projektu i wybierz <strong>Connect to organization</strong>.',
            'Do organizacji trafiają tylko nowe rozmowy w podłączonym folderze. Wcześniejsze rozmowy zostają na Twoim Macu.',
            'Aby założyć organizację, otwórz <strong>Settings → Organizations</strong> i wybierz <strong>Create organization</strong>.',
          ],
        },
        private: {
          title: 'Zadania prywatne',
          blocks: [
            'Nowe zadanie w podłączonym folderze ma przełącznik <strong>Private task</strong>. Gdy go włączysz, zadanie zostaje na tym Macu. Organizacja go nie widzi.',
            'Zadanie prywatne zawsze działa na tym Macu.',
          ],
        },
        roles: {
          title: 'Role i dostęp',
          blocks: [
            'Każda osoba w organizacji ma rolę <strong>Owner</strong>, <strong>Admin</strong> albo <strong>Member</strong>. Właściciele i administratorzy zapraszają osoby i wybierają, które zespoły mają dostęp do każdego projektu.',
            'Dostęp do zespołu ma cztery poziomy:',
            [
              '<strong>None</strong>: zespół jest przed tymi osobami ukryty.',
              '<strong>View</strong>: czytają rozmowę i wyniki, ale nie mogą pisać.',
              '<strong>Chat</strong>: czytają i piszą na kanale zespołu.',
              '<strong>Manage</strong>: mogą też zmieniać zespół i to, kto ma do niego dostęp.',
            ],
            'Właściciele i administratorzy mają dostęp wynikający z ich roli. Organizacja musi mieć co najmniej jednego właściciela, więc ostatni właściciel przed odejściem przekazuje tę rolę komuś innemu.',
          ],
        },
        invite: {
          title: 'Zapraszanie osób',
          blocks: [
            'Zaproś osobę e-mailem albo przekaż jej kod zaproszenia. Kod ma 8 znaków i jest dostępny także jako link i kod QR. Działa przez 7 dni.',
            'Zaproszona osoba wpisuje kod lub link w <strong>Settings → Organizations</strong>. Do dołączenia potrzebne jest konto RigOne, a zaproszenie czeka, aż ta osoba się zaloguje.',
            'Kod, który został użyty, unieważniony albo wygasł, przestaje działać. Poproś administratora o nowy.',
          ],
        },
        domains: {
          title: 'Dołączanie przez domenę e-mail',
          blocks: [
            'W sekcji <strong>Email domains</strong> organizacja może dodać domenę, na przykład example.com. RigOne podaje rekord TXT, który dodajesz tam, gdzie zarządzasz domeną, a potem go sprawdza.',
            'Osoby ze zweryfikowanym adresem w tej domenie widzą propozycję dołączenia. Dołączenie nigdy nie udostępnia ich folderów ani ich Maca.',
            'Daną domenę może zweryfikować tylko jedna organizacja.',
          ],
        },
      },
    },
    computers: {
      title: 'Komputery i stacje',
      summary: 'Zadanie działa na tym Macu, chyba że wyślesz je na inny komputer organizacji. Zanim się zacznie, pokazuje, gdzie działa i kto płaci.',
      sections: {
        where: {
          title: 'Gdzie działa zadanie',
          blocks: [
            'Nowe zadanie działa na tym Macu (<strong>This Mac</strong>). W folderze podłączonym do organizacji możesz też wybrać <strong>Automatic</strong>, aby organizacja sama dobrała komputer, albo wskazać konkretny komputer po nazwie.',
            'Aby wysłać zadanie na inny komputer, wybierz <strong>One agent</strong>.',
            'Możesz też wymagać określonego systemu: macOS, Linux albo Windows.',
          ],
        },
        paid: {
          title: 'Kto płaci',
          blocks: [
            'Zanim zadanie się zacznie, pokazuje <strong>Runs on</strong> i <strong>Paid by</strong>. Zadanie obsługują aplikacje agentów na komputerze, który wykonuje pracę, więc <strong>Paid by</strong> wskazuje, czyje konta płacą: konkretnej osoby albo organizacji przez jej klucz.',
          ],
        },
        stations: {
          title: 'Stacje',
          blocks: [
            'Stacja to komputer, który przyjmuje zadania od organizacji: wspólny Mac albo maszyna bez ekranu, na której działa <code>rig-server</code>.',
            'Stacja pracuje na wypchniętej gałęzi: klonuje repozytorium albo pobiera z niego zmiany. Niewypchnięte zmiany nigdy nie trafiają na stację. RigOne poprosi Cię wtedy o wypchnięcie gałęzi albo o zostawienie zadania na tym Macu.',
            'Na stacji zaloguj się do RigOne, GitHuba i aplikacji agentów kontami przeznaczonymi do pracy organizacji, a nie prywatnymi.',
            'Aby udostępnić Maca, otwórz <strong>Computers</strong> i wybierz poziom w <strong>Share this Mac</strong>: <strong>Don’t share this Mac</strong>, <strong>Only my teams</strong>, <strong>My teams in this organization</strong> albo <strong>Organization work</strong>. Ustawiasz też godziny pracy, limit kosztów, czyj plan płaci i czy Mac przyjmuje pracę tylko podłączony do zasilania.',
            'Osobny użytkownik macOS tylko dla RigOne oddziela Twoje pliki, hasła i zalogowania od kroków zespołu. To zalecenie, a nie wymóg.',
          ],
        },
        logs: {
          title: 'Co widzi organizacja',
          blocks: [
            'Log kroków zostaje na komputerze, który wykonał pracę. Organizacja widzi wiadomości, pytania, postęp i wynik.',
          ],
        },
        add: {
          title: 'Dodawanie komputera',
          blocks: [
            'W <strong>Settings → Organizations</strong> otwórz organizację, a potem <strong>Computers → Add a computer</strong>. Do wyboru są trzy opcje: <strong>On this computer</strong>, <strong>On another computer (command)</strong> i <strong>Server from MonoOne</strong>.',
            '<strong>On another computer (command)</strong> przygotowuje polecenie dla <code>rig-server</code>, czyli RigOne bez okna, na Ubuntu albo w Dockerze. Tworzy je właściciel lub administrator. Polecenie działa raz i szybko wygasa; jeśli wygaśnie, utwórz nowe.',
            'Na tamtym komputerze zaloguj się do <code>rig-server</code> osobnym kontem, które dołączy do organizacji. Wklej polecenie do prywatnego terminala Bash z wyłączoną historią, a potem uruchom <code>rig-server</code>. Komputer pojawi się wtedy na liście.',
          ],
        },
        offline: {
          title: 'Gdy komputer znika',
          blocks: [
            'Jeśli komputer, na którym działa zadanie, przejdzie w uśpienie, przestanie odpowiadać albo RigOne zostanie na nim zamknięte lub zaktualizowane, RigOne może przenieść pracę na inny komputer organizacji. Zadanie pokazuje wtedy, z którego komputera przyszła praca i dlaczego.',
            '<strong>Computers</strong> pokazuje stan każdego komputera: <strong>Working</strong>, <strong>Idle</strong>, <strong>Leaving</strong>, <strong>Asleep</strong> albo <strong>Offline</strong>. Mac zasilany z baterii po zamknięciu pokrywy przechodzi w tryb offline.',
          ],
        },
      },
    },
    servers: {
      title: 'Serwery od MonoOne',
      summary: 'Serwer od MonoOne to osobna maszyna dla jednej organizacji. Działa jak każdy inny komputer organizacji.',
      sections: {
        machine: {
          title: 'Maszyna',
          blocks: [
            'Każda organizacja dostaje własną maszynę wirtualną w Amazon Web Services, w regionie Sztokholm (eu-north-1). Gdy jest gotowa, pojawia się w <strong>Computers</strong>.',
            'Plany różnią się wielkością maszyny i dysku:',
            [
              '<strong>{planStart}</strong>: {specsStart}, {priceStart} miesięcznie.',
              '<strong>{planBusiness}</strong>: {specsBusiness}, {priceBusiness} miesięcznie.',
              '<strong>{planPro}</strong>: {specsPro}, {pricePro} miesięcznie.',
            ],
            'Ceny nie zawierają VAT. Przy rozliczeniu rocznym koszt jest niższy o {discount}.',
          ],
        },
        sleep: {
          title: 'Usypianie i budzenie',
          blocks: [
            'Serwer usypia po {idle} minutach bezczynności i budzi się, gdy organizacja wyśle mu zadanie.',
          ],
        },
        ai: {
          title: 'Kto za co płaci',
          blocks: [
            'MonoOne płaci za maszynę. Za modele AI, z których korzystają agenci na serwerze, płacisz bezpośrednio ich dostawcom, z własnych kont.',
            'Na serwerze możesz zalogować się subskrypcją dostawcy albo użyć klucza API. Do pracy, która toczy się bez Ciebie, zalecamy klucz API, jeśli dostawca go oferuje.',
          ],
        },
        buy: {
          title: 'Zakup serwera',
          blocks: [
            'Właściciel organizacji kupuje serwer w RigOne, w <strong>Add a computer → Server from MonoOne</strong> albo przyciskiem <strong>{openApp}</strong> na <a href="{pricing}">stronie cennika</a>. Płatność obsługuje Stripe.',
            'Serwer działa z planem Free albo Team. To osobna subskrypcja.',
            'Przy zakupie akceptujesz <a href="{terms}">regulamin usług płatnych</a> i <a href="{dpa}">umowę powierzenia</a>. MonoOne przetwarza dane organizacji na serwerze w Twoim imieniu.',
          ],
        },
        end: {
          title: 'Gdy plan się kończy',
          blocks: [
            'Przed końcem usługi możesz pobrać dane z serwera. Po jej zakończeniu MonoOne usuwa serwer razem z dyskiem, a kopie zapasowe usuwa, gdy upłynie okres ich przechowywania. Jeśli poprosisz, MonoOne potwierdzi usunięcie.',
          ],
        },
      },
    },
    engines: {
      title: 'Silniki i lokalne modele',
      summary: 'RigOne uruchamia agentów kodujących, których instalujesz i do których logujesz się samodzielnie: Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI i agentów ACP.',
      sections: {
        apps: {
          title: 'Aplikacje agentów',
          blocks: [
            'RigOne współpracuje z Claude Code, Codex, OpenCode, Gemini CLI i Antigravity CLI. Zainstaluj te, których chcesz używać, i zaloguj się do każdej w terminalu. Każdy bieg korzysta z Twojego planu lub klucza u danego dostawcy.',
            'Każdą z nich włączysz lub wyłączysz w <strong>Settings → Agent apps</strong>. Jeśli RigOne którejś nie znajduje, zainstaluj ją, a potem naciśnij <strong>Retry</strong> na pasku bocznym.',
          ],
        },
        acp: {
          title: 'Agenci ACP',
          blocks: [
            'Działają też inni agenci kodujący, którzy obsługują Agent Client Protocol (ACP). Włącz ich w <strong>Settings → ACP agents</strong>. RigOne wyszukuje agentów zainstalowanych na tym Macu, a <strong>Custom ACP agent</strong> dodaje Twojego własnego.',
            'Agenci ACP nie przechodzą sprawdzania poleceń przez RigOne. Twoje pliki chronią w zamian ich kopie robocze i karty akceptacji, które widzisz.',
          ],
        },
        local: {
          title: 'Lokalne modele',
          blocks: [
            'Ollama i LM Studio nie są osobnymi silnikami. Udostępniają modele na Twoim Macu, a korzysta z nich silnik.',
            'Model z tego Maca wybierz na liście modeli agenta. Claude Code nie uruchomi modelu z tego Maca; do tego użyj Codex.',
            'Model na tym Macu jest dostępny pod adresem localhost, 127.0.0.1 lub [::1] z numerem portu. Ollama zwykle nasłuchuje pod <code>http://127.0.0.1:11434</code>, a LM Studio pod <code>http://127.0.0.1:1234</code>.',
          ],
        },
        missing: {
          title: 'Silnik, którego brakuje na innym komputerze',
          blocks: [
            'Każdy komputer ma własne aplikacje agentów. Na komputerze bez aplikacji, której potrzebuje agent, ten agent ma oznaczenie <strong>not on this computer</strong>. Zainstaluj tam tę aplikację lub zaloguj się do niej albo wybierz inną.',
          ],
        },
      },
    },
    routines: {
      title: 'Rutyny i webhooki',
      summary: 'Rutyna zespołu wysyła wiadomość albo tworzy zadanie o wybranej porze. Gdy ma publiczny adres, mogą ją uruchamiać także usługi w internecie.',
      sections: {
        routine: {
          title: 'Rutyny',
          blocks: [
            'Rutyna należy do zespołu. Wysyła wiadomość albo tworzy zadanie o wybranej porze: co kilka minut, co godzinę, codziennie, w dni robocze, co tydzień albo według wyrażenia cron.',
            'Otwórz rutyny zespołu i wybierz <strong>Add routine</strong>.',
          ],
        },
        address: {
          title: 'Publiczny adres',
          blocks: [
            'Rutyna zespołu w organizacji może mieć publiczny adres. Wybierz <strong>Turn on public address</strong>. Usługi w internecie mogą wtedy uruchamiać rutynę podpisanym żądaniem POST.',
            '<strong>Turn off</strong> wyłącza adres: usługi nie mogą już uruchamiać rutyny z internetu.',
          ],
        },
        signature: {
          title: 'Podpisane żądania',
          blocks: [
            'Przekaż usłudze, która wysyła żądania, adres i sekret do podpisywania. Każda rutyna ma własny sekret. Usługa podpisuje żądania zgodnie ze Standard Webhooks, a RigOne odrzuca żądanie z błędnym podpisem.',
            '<strong>Make new secret</strong> zastępuje sekret nowym. Dotychczasowy przestaje działać od razu.',
          ],
        },
        waiting: {
          title: 'Gdy komputer śpi',
          blocks: [
            'Rutyna działa na komputerze organizacji. Gdy ten komputer śpi, żądanie na niego czeka.',
          ],
        },
        requests: {
          title: 'Ostatnie żądania',
          blocks: [
            '<strong>Recent requests</strong> pokazuje, co przyszło i z jakim skutkiem: <strong>Waits for this computer</strong>, <strong>Started the routine</strong>, <strong>Refused</strong> albo <strong>Did not work</strong>.',
            '<strong>Send again</strong> dostarcza żądanie jeszcze raz.',
          ],
        },
      },
    },
    chrome: {
      title: 'Panel Chrome i pluginy',
      summary: 'Rozszerzenie RigOne pozwala agentom pracować w kartach Chrome, które udostępniasz, a Tobie rozmawiać z nimi w panelu bocznym. Pluginy dodają tylko te części, których chcesz.',
      sections: {
        panel: {
          title: 'Rozszerzenie dla Chrome',
          blocks: [
            'Dodaj rozszerzenie RigOne do profilu Chrome, którego używasz do pracy, a potem połącz je w <strong>Settings → Chrome</strong>.',
            'Agenci pracują tylko w kartach, które udostępnisz lub pozwolisz im otworzyć, z Twoimi zalogowaniami. RigOne pyta Cię, zanim zacznie pracę w nowej witrynie, a kartę możesz odebrać w każdej chwili. Rozszerzenie nie wpisuje haseł, kodów ani numerów kart płatniczych.',
            'Co rozszerzenie robi z danymi, opisuje jego <a href="{chromePrivacy}">polityka prywatności</a> (po angielsku).',
          ],
        },
        chat: {
          title: 'Czat w panelu bocznym',
          blocks: [
            'Otwórz panel RigOne z paska narzędzi Chrome. W <strong>Chat</strong> wybierz folder i agenta, a potem napisz wiadomość. <strong>Attach current tab</strong> przekazuje agentowi stronę, na której jesteś.',
            'Czat to <strong>Private chat</strong> albo <strong>Organization task</strong>. Gdy agent wyświetli w panelu kartę, odpowiedz na nią, zanim wyślesz kolejną wiadomość.',
          ],
        },
        plugins: {
          title: 'Pluginy',
          blocks: [
            'Pluginy znajdziesz w <strong>Settings → Plugins</strong>, na kartach <strong>Installed</strong> i <strong>Store</strong>. Pakiety ze sklepu są podpisane, a zmiana działa po ponownym uruchomieniu RigOne.',
            'Jakie pluginy są dostępne, pokazuje <a href="{plugins}">strona pluginów</a>. Zestaw narzędzi dla autorów pluginów jest na licencji MIT, zobacz stronę <a href="{license}">Licencja</a>.',
          ],
        },
      },
    },
    billing: {
      title: 'Plany i płatności',
      summary: 'RigOne jest bezpłatne. Organizacja płaci tylko za większą liczbę osób albo za serwer od MonoOne.',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            'Aplikacja jest bezpłatna, także w pracy. Organizacja w planie Free może mieć do {freeSeats} osób.',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team kosztuje {priceTeam} za osobę miesięcznie. Liczbę płatnych miejsc wybierasz Ty.',
            'Przy rozliczeniu rocznym każdy płatny plan kosztuje o {discount} mniej: Team kosztuje wtedy {priceTeamYear} za osobę miesięcznie.',
          ],
        },
        servers: {
          title: 'Serwery',
          blocks: [
            '{planStart} kosztuje {priceStart}, {planBusiness} {priceBusiness}, a {planPro} {pricePro} miesięcznie. Co obejmuje każdy z nich, opisuje strona <a href="{servers}">Serwery od MonoOne</a>.',
          ],
        },
        tax: {
          title: 'Ceny i VAT',
          blocks: [
            'Ceny są w euro i nie zawierają VAT. Stripe Tax oblicza podatek na podstawie Twoich danych rozliczeniowych i sprawdza unijne numery VAT w VIES. Pełną kwotę widzisz przed płatnością.',
            'Właściciel organizacji płaci przez Stripe w RigOne, a faktury znajduje w portalu rozliczeniowym Stripe.',
          ],
        },
        cancel: {
          title: 'Rezygnacja',
          blocks: [
            'Zrezygnuj w RigOne przed odnowieniem. Dostęp zachowujesz do końca opłaconego okresu. Z planu Team i z serwera rezygnuje się osobno.',
            'Wszystkie plany obok siebie: <a href="{pricing}">Cennik</a>.',
          ],
        },
      },
    },
    license: {
      title: 'Licencja',
      summary: 'RigOne jest bezpłatne, także w pracy. Wydania opublikowane na licencji AGPL-3.0 pozostają na niej; EULA obowiązuje od pierwszego wydania z ekranem akceptacji.',
      sections: {
        free: {
          title: 'Bezpłatne, także w pracy',
          blocks: [
            'Możesz używać RigOne bez opłat: prywatnie, w firmie i przy pracy dla klientów. Płacisz swoim dostawcom AI, a MonoOne tylko wtedy, gdy wybierzesz Team albo serwer.',
          ],
        },
        agpl: {
          title: 'Wydania na licencji AGPL-3.0',
          blocks: [
            'Każde wydanie sprzed pierwszego, które przy pierwszym uruchomieniu prosi o zaakceptowanie licencji na ekranie, zostało opublikowane na licencji GNU AGPL-3.0. Te wydania pozostają na AGPL-3.0, z prawami, które ta licencja daje, w tym z prawem do ich kodu źródłowego.',
          ],
        },
        eula: {
          title: 'Umowa licencyjna (EULA)',
          blocks: [
            'Od pierwszego wydania z ekranem akceptacji obowiązuje <a href="{eula}">umowa licencyjna (EULA)</a>, a kod źródłowy jest zamknięty. Akceptujesz ją przy pierwszym uruchomieniu tego wydania.',
            'Usługi płatne podlegają <a href="{terms}">regulaminowi usług płatnych</a>.',
          ],
        },
        mit: {
          title: 'Zestaw narzędzi dla autorów pluginów',
          blocks: [
            'Zestaw narzędzi dla autorów pluginów (SDK) i przykładowe pluginy są na licencji MIT. EULA ich nie obejmuje.',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: 'Dokumenty prawne',
    documentsLabel: 'Dokumenty prawne',
    onThisPage: 'Na tej stronie',
    updated: 'Ostatnia zmiana',
    version: 'Wersja {version}',
    bindingHtml: 'To tłumaczenie ma charakter informacyjny. Wiążąca jest <a href="{polish}">wersja polska</a>.',
    bindingSelf: 'Ta wersja jest wiążąca.',
    extensionPrivacy: 'Prywatność RigOne for Chrome',
    controller: {
      role: {
        eula: 'Licencjodawca',
        terms: 'Usługodawca',
        privacy: 'Administrator',
        dpa: 'Podmiot przetwarzający',
      },
      entity: '{name}, prowadzący działalność gospodarczą pod firmą „{firm}” (marka {brand})',
      address: 'Adres',
      country: 'Polska',
    },
    documents: {
      eula: { short: 'Umowa licencyjna (EULA)' },
      terms: { short: 'Regulamin usług płatnych' },
      privacy: { short: 'Polityka prywatności' },
      dpa: { short: 'Umowa powierzenia (DPA)' },
    },
    eula: {
      title: 'Umowa licencyjna (EULA) — RigOne',
      description: 'Na jakich zasadach możesz bezpłatnie używać aplikacji RigOne na macOS, także w firmie: zakres licencji, wersje na AGPL, telemetria, odpowiedzialność i prawo właściwe.',
      breadcrumb: 'Umowa licencyjna',
      heading: 'Umowa licencyjna użytkownika końcowego (EULA)',
      lead: 'Ta umowa określa, na jakich zasadach możesz używać aplikacji RigOne na macOS. RigOne jest bezpłatne, także do pracy w firmie i dla klientów. Przy pierwszym uruchomieniu wersji objętej tą umową akceptujesz ją jednym kliknięciem na ekranie akceptacji.',
      sections: {
        scope: {
          title: 'Strony i przedmiot umowy',
          blocks: [
            'Umowę zawierają licencjodawca wskazany powyżej, który wydaje RigOne pod marką MonoOne („MonoOne”, „my”), oraz osoba lub firma, która instaluje albo uruchamia RigOne („Ty”). Jeżeli akceptujesz umowę w imieniu firmy lub innej organizacji, oświadczasz, że możesz ją w tym zakresie reprezentować.',
            'Umowa dotyczy aplikacji RigOne na macOS wraz z jej aktualizacjami, dokumentacją i wtyczkami dołączonymi do aplikacji („Program”). Program jest treścią cyfrową w rozumieniu ustawy o prawach konsumenta, czyli danymi wytwarzanymi i dostarczanymi w postaci cyfrowej. Funkcje konta MonoOne są usługami cyfrowymi; opisuje je punkt 6.',
            'Umowę zawierasz, klikając <strong>Akceptuję</strong> w oknie, które RigOne pokazuje przy pierwszym uruchomieniu. Okno prowadzi do pełnego tekstu umowy, który jest też na tej stronie i który możesz w każdej chwili zapisać lub wydrukować.',
          ],
        },
        versions: {
          title: 'Wersje na licencji AGPL i wersje na tej umowie',
          blocks: [
            'Wszystkie wersje RigOne sprzed pierwszego wydania, które przy pierwszym uruchomieniu wymaga zaakceptowania tej umowy na ekranie, zostały wydane na licencji GNU Affero General Public License w wersji 3 (AGPL-3.0). Te wersje nadal podlegają AGPL-3.0, także po wydaniu nowszych, razem z prawami, które ta licencja daje ich odbiorcom, w tym z prawem do kodu źródłowego tych wersji.',
            'Ta umowa obowiązuje od pierwszego wydania, które przy pierwszym uruchomieniu wymaga jej zaakceptowania na ekranie. Akceptując ją, korzystasz z takiej wersji na warunkach tej umowy. Nie zmienia to Twoich praw do kopii wersji wydanych na AGPL-3.0.',
            'Zestaw narzędzi dla autorów wtyczek (SDK) i przykładowe wtyczki są udostępniane na licencji MIT, której tekst jest do nich dołączony. Ta umowa ich nie obejmuje.',
          ],
        },
        license: {
          title: 'Licencja',
          blocks: [
            'Udzielamy Ci niewyłącznej i nieodpłatnej licencji na korzystanie z Programu, bez ograniczeń terytorialnych, na czas trwania umowy (punkt 12). Licencja obejmuje użytek prywatny i komercyjny, także w firmie i przy pracy dla klientów.',
            'W ramach licencji możesz:',
            [
              'pobrać Program ze źródeł wskazanych na tej stronie i zainstalować go na dowolnej liczbie komputerów Mac, z których korzystasz Ty lub Twoja organizacja;',
              'uruchamiać, wyświetlać i stosować Program, w tym trwale lub czasowo go zwielokrotniać w zakresie, w jakim wymaga tego korzystanie z niego (art. 74 ust. 4 pkt 1 ustawy o prawie autorskim i prawach pokrewnych);',
              'sporządzić kopię zapasową, jeżeli jest to niezbędne do korzystania z Programu (art. 75 ust. 2 pkt 1 tej ustawy).',
            ],
            'Licencja jest niezbywalna i nie obejmuje prawa do udzielania sublicencji. Każda osoba w Twojej organizacji, która używa Programu, akceptuje tę umowę we własnym imieniu przy pierwszym uruchomieniu.',
            'Prawa, których umowa wyraźnie nie przyznaje, pozostają przy nas. Licencja nie obejmuje nazw i oznaczeń RigOne, MonoOne i IndexOne.',
          ],
        },
        limits: {
          title: 'Czego licencja nie obejmuje',
          blocks: [
            'Bez naszej zgody nie możesz:',
            [
              'dekompilować, deasemblować ani w inny sposób odtwarzać kodu źródłowego Programu, z zastrzeżeniem akapitu poniżej;',
              'tłumaczyć, przystosowywać ani zmieniać Programu, w tym usuwać lub obchodzić jego podpisu i zabezpieczeń;',
              'rozpowszechniać, najmować ani użyczać Programu lub jego kopii; możesz za to przekazywać odnośnik do tej strony, z której każdy pobiera Program sam;',
              'usuwać ani zmieniać informacji o prawach autorskich, licencjach i autorach;',
              'używać Programu w sposób sprzeczny z prawem lub naruszający prawa innych osób.',
            ],
            'Ograniczenia nie dotyczą czynności, na które ustawa o prawie autorskim i prawach pokrewnych pozwala bez zgody uprawnionego. Zachowujesz w szczególności prawo do obserwowania, badania i testowania działania Programu w celu poznania jego idei i zasad oraz do zwielokrotniania kodu lub tłumaczenia jego formy, gdy jest to niezbędne do osiągnięcia współdziałania niezależnie stworzonego programu, na warunkach art. 75 ust. 2 i 3 tej ustawy. Postanowienia sprzeczne z tymi przepisami są nieważne (art. 76).',
            'Ograniczenia nie dotyczą też komponentów open source, do których stosuje się ich własne licencje (punkt 5).',
          ],
        },
        components: {
          title: 'Komponenty osób trzecich, aplikacje agentów i modele',
          blocks: [
            'Program zawiera komponenty open source. Każdy z nich podlega własnej licencji, a ich wykaz z treścią licencji jest dołączony do Programu. Jeżeli licencja komponentu daje Ci szersze prawa niż ta umowa, w zakresie tego komponentu stosuje się jego licencję.',
            'RigOne uruchamia aplikacje agentów, takie jak Claude Code, Codex, OpenCode czy Gemini CLI, i łączy się z dostawcami modeli oraz usługami, które sam wskazujesz. Instalujesz je, logujesz się do nich i płacisz za nie na podstawie własnych umów z ich dostawcami. Ta umowa nie daje Ci do nich żadnych praw, a my nie odpowiadamy za ich działanie, dostępność ani koszty.',
          ],
        },
        services: {
          title: 'Konto MonoOne, usługi płatne i dane osobowe',
          blocks: [
            'Program działa bez konta. Boards, organizacje, projekty zespołowe, udostępnianie i dostęp zdalny wymagają konta MonoOne. Te funkcje są usługami cyfrowymi, które świadczymy bezpłatnie na warunkach tej umowy.',
            'Usługi płatne, takie jak plan Team i serwery od MonoOne, świadczymy na podstawie <a href="{terms}">regulaminu usług płatnych</a>. Gdy korzystasz z serwera od MonoOne, przetwarzamy dane Twojej organizacji jako podmiot przetwarzający, na podstawie <a href="{dpa}">umowy powierzenia</a>.',
            'Jak przetwarzamy dane osobowe, opisuje <a href="{privacy}">polityka prywatności</a>.',
          ],
        },
        content: {
          title: 'Twój kod i Twoje pliki',
          blocks: [
            'Nie nabywamy żadnych praw do kodu, plików i innych treści, nad którymi pracujesz w RigOne, ani do wyników pracy agentów. Program pracuje na Twoim Macu, w folderach, które sam otwierasz.',
            'Agenci mogą tworzyć, zmieniać i usuwać pliki oraz uruchamiać polecenia w Twoich folderach. RigOne pokazuje te zmiany do przejrzenia, ale to Ty decydujesz, co przyjmujesz i co publikujesz. Zanim agenci zaczną pracę na ważnych danych, zrób ich kopię zapasową.',
          ],
        },
        telemetry: {
          title: 'Telemetria',
          blocks: [
            'Program nie wysyła telemetrii, analityki ani raportów o awariach ani do nas, ani do nikogo innego. Połączenia, które Program nawiązuje, na przykład w celu pobrania aktualizacji i listy wtyczek albo obsługi funkcji konta, opisuje <a href="{privacy}">polityka prywatności</a>.',
            'Jeżeli Program ma zacząć zbierać dane o użyciu, najpierw opiszemy w nowej wersji tej umowy i polityki prywatności, jakie dane zbiera, kiedy i w jakim celu. Zbieranie nastąpi wyłącznie za Twoją zgodą, a wyłączysz je w dowolnej chwili w ustawieniach aplikacji.',
          ],
        },
        updates: {
          title: 'Aktualizacje',
          blocks: [
            'Aktualizacje publikujemy w wydaniach tej strony w serwisie GitHub, a RigOne pobiera je stamtąd (Settings → About). Co zmienia każda wersja, opisują notatki do wydania na tej stronie.',
            'Jeżeli jesteś konsumentem, informujemy Cię o aktualizacjach, w tym aktualizacjach zabezpieczeń, niezbędnych do zachowania zgodności Programu z umową, i o skutkach ich niezainstalowania. Nie odpowiadamy za brak zgodności wynikający wyłącznie z tego, że nie zainstalujesz takiej aktualizacji w rozsądnym czasie (art. 43k ust. 3 i 4 ustawy o prawach konsumenta).',
          ],
        },
        warranty: {
          title: 'Brak gwarancji',
          blocks: [
            'Program jest bezpłatny i udostępniamy go w takim stanie, w jakim jest. W zakresie dozwolonym przez prawo nie zapewniamy, że będzie działał bez przerw i błędów, spełni Twoje oczekiwania albo będzie współpracował z każdą aplikacją agenta i każdym modelem.',
            'Jeżeli jesteś konsumentem albo przedsiębiorcą na prawach konsumenta, zachowujesz wszystkie uprawnienia, których nie można wyłączyć umową, w szczególności uprawnienia z rozdziału 5b ustawy o prawach konsumenta dotyczące zgodności treści cyfrowej i usług cyfrowych z umową. Postanowienia mniej korzystne niż ustawa nie wiążą Cię (art. 7 tej ustawy).',
          ],
        },
        liability: {
          title: 'Odpowiedzialność',
          blocks: [
            'Nie odpowiadamy za szkody wynikające z korzystania z Programu albo z niemożności korzystania z niego, w tym za utratę danych, kodu lub zysków oraz za skutki działań agentów i poleceń, które zatwierdzisz, chyba że szkodę wyrządziliśmy umyślnie.',
            'To ograniczenie nie dotyczy szkody na osobie ani odpowiedzialności wobec konsumenta lub przedsiębiorcy na prawach konsumenta, której prawo nie pozwala wyłączyć ani istotnie ograniczyć (art. 385³ pkt 1 i 2 oraz art. 385⁵ Kodeksu cywilnego), ani innych przypadków, w których prawo zakazuje ograniczenia odpowiedzialności.',
          ],
        },
        term: {
          title: 'Czas trwania i zakończenie umowy',
          blocks: [
            'Umowa obowiązuje bezterminowo. Możesz ją zakończyć w każdej chwili, usuwając Program ze wszystkich swoich komputerów.',
            'Możemy wypowiedzieć umowę z ważnego powodu, w szczególności gdy rażąco naruszasz punkt 4, z zachowaniem 30-dniowego terminu wypowiedzenia.',
            'Po zakończeniu umowy przestajesz używać Programu i usuwasz jego kopie. Pliki, które Program zapisał na Twoim Macu, należą do Ciebie i zostają. Zakończenie umowy nie wpływa na Twoje prawa do wersji wydanych na AGPL-3.0.',
          ],
        },
        changes: {
          title: 'Wersje umowy i zmiany Programu',
          blocks: [
            'Wersja i data ostatniej zmiany umowy są na górze strony. Gdy wydamy nową wersję umowy, RigOne poprosi o jej akceptację przy pierwszym uruchomieniu wersji Programu, której dotyczy. Jeżeli jej nie zaakceptujesz, możesz dalej używać zainstalowanej wersji na dotychczasowych warunkach.',
            'Program i bezpłatne funkcje konta możemy zmieniać z następujących uzasadnionych przyczyn:',
            [
              'aby zapewnić bezpieczeństwo albo usunąć błąd;',
              'aby dostosować je do zmian prawa, systemu macOS albo usług, z którymi współpracują, w tym aplikacji agentów i dostawców modeli;',
              'aby je rozwijać, dodając, zmieniając lub wycofując funkcje.',
            ],
            'Zmiana nie wiąże się dla Ciebie z kosztami, a informujemy o niej w notatkach do wydania. Jeżeli jesteś konsumentem, a zmiana istotnie i negatywnie wpływa na Twój dostęp do usługi cyfrowej lub korzystanie z niej, poinformujemy Cię o niej z wyprzedzeniem i przysługują Ci prawa z art. 43q ustawy o prawach konsumenta.',
          ],
        },
        law: {
          title: 'Prawo właściwe i spory',
          blocks: [
            'Do umowy stosuje się prawo polskie. Jeżeli jesteś konsumentem i masz miejsce zwykłego pobytu w innym państwie, wybór prawa polskiego nie pozbawia Cię ochrony, którą dają Ci bezwzględnie obowiązujące przepisy prawa tego państwa (art. 6 ust. 2 rozporządzenia Rzym I).',
            'Spory z przedsiębiorcami rozstrzyga sąd właściwy dla siedziby licencjodawcy w Człuchowie. Nie dotyczy to konsumentów ani przedsiębiorców na prawach konsumenta: ich spory rozstrzyga sąd właściwy według przepisów ustawy, a konsument z innego państwa Unii Europejskiej może pozwać nas także przed sądem miejsca swojego zamieszkania (art. 18 rozporządzenia Bruksela I bis).',
            'Konsument może też skorzystać z pozasądowych sposobów rozwiązywania sporów. Instytucje, które w tym pomagają, wymienia Urząd Ochrony Konkurencji i Konsumentów na stronie <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Umowa jest sporządzona w języku polskim i ta wersja jest wiążąca. Pozostałe wersje językowe są tłumaczeniami informacyjnymi.',
          ],
        },
        contact: {
          title: 'Kontakt',
          blocks: [
            'W sprawach tej umowy napisz na adres pocztowy licencjodawcy podany na górze strony.',
            'Pytania bez danych osobowych i zgłoszenia błędów możesz zostawić w <a href="{issues}">publicznym systemie zgłoszeń</a>. Nie umieszczaj tam danych osobowych, danych konta ani sekretów.',
          ],
        },
      },
    },
    terms: {
      title: 'Regulamin usług płatnych — RigOne',
      description: 'Zasady planu Team i serwerów od MonoOne: plany, płatności, okres i odnowienie, rezygnacja, zwroty, prawo odstąpienia od umowy i reklamacje.',
      breadcrumb: 'Regulamin usług płatnych',
      heading: 'Regulamin usług płatnych',
      lead: 'Regulamin określa zasady usług płatnych RigOne: planu Team i serwerów od MonoOne. Opisuje plany, płatności, okres i odnowienie, rezygnację, zwroty, prawo odstąpienia od umowy i reklamacje. Usługi płatne nie są jeszcze sprzedawane.',
      sections: {
        scope: {
          title: 'Usługodawca i zakres regulaminu',
          blocks: [
            'Usługi płatne świadczy usługodawca wskazany powyżej, który wydaje RigOne pod marką MonoOne („MonoOne”, „my”). Regulamin określa zasady świadczenia tych usług drogą elektroniczną i jest częścią umowy, którą z nami zawierasz („Ty”, „Klient”).',
            'Aplikacja RigOne jest bezpłatna. <a href="{eula}">Umowa licencyjna (EULA)</a> obowiązuje od pierwszego wydania z ekranem akceptacji. Niniejszy regulamin nie zmienia tej umowy. Przetwarzanie danych osobowych opisuje <a href="{privacy}">polityka prywatności</a>, a przetwarzanie danych organizacji na serwerach od MonoOne — <a href="{dpa}">umowa powierzenia</a>.',
            'Usługi płatne nie są jeszcze w sprzedaży. Do czasu ich uruchomienia regulamin ma charakter informacyjny i nie jest ofertą. Przed zawarciem umowy zobaczysz go ponownie i zaakceptujesz wersję obowiązującą w tej chwili.',
          ],
        },
        definitions: {
          title: 'Pojęcia',
          blocks: [
            [
              '<strong>Konsument</strong> — osoba fizyczna zawierająca z nami umowę niezwiązaną bezpośrednio z jej działalnością gospodarczą lub zawodową;',
              '<strong>Przedsiębiorca na prawach konsumenta</strong> — osoba fizyczna zawierająca umowę bezpośrednio związaną z jej działalnością gospodarczą, gdy z umowy wynika, że nie ma ona dla niej charakteru zawodowego (art. 7aa ustawy o prawach konsumenta, art. 385⁵ Kodeksu cywilnego); ma prawa opisane w punktach 10 i 11;',
              '<strong>Organizacja</strong> — organizacja w RigOne, dla której Klient kupuje usługę, razem z jej członkami;',
              '<strong>Treść cyfrowa</strong> — dane wytwarzane i dostarczane w postaci cyfrowej (art. 2 pkt 5 ustawy o prawach konsumenta);',
              '<strong>Usługa cyfrowa</strong> — usługa pozwalająca na wytwarzanie, przetwarzanie i przechowywanie danych w postaci cyfrowej lub dostęp do nich, na wspólne korzystanie z nich albo na inne formy interakcji za ich pomocą (art. 2 pkt 5a tej ustawy);',
              '<strong>Okres rozliczeniowy</strong> — miesiąc albo rok, za który płacisz z góry.',
            ],
            'Usługi płatne z tego regulaminu są usługami cyfrowymi świadczonymi w sposób ciągły. Treścią cyfrową jest aplikacja RigOne, którą dostarczamy bezpłatnie.',
          ],
        },
        plans: {
          title: 'Plany',
          blocks: [
            'Oferujemy plany:',
            [
              '<strong>Free</strong> — aplikacja RigOne i funkcje konta MonoOne bez opłat;',
              '<strong>Team</strong> — plan dla organizacji, rozliczany za każdą osobę w organizacji;',
              '<strong>Serwer Start, Serwer Biznes i Serwer Pro</strong> — serwer od MonoOne: osobna maszyna wirtualna dla jednej organizacji w Amazon Web Services, w regionie Sztokholm (eu-north-1), na której RigOne wykonuje zadania organizacji. Plany różnią się wielkością maszyny i dysku.',
            ],
            'Serwer usypia po 5 minutach bezczynności i budzi się, gdy organizacja kieruje do niego zadanie. Płacimy za maszynę, a Ty płacisz za modele AI, z których korzystają agenci na serwerze, bezpośrednio ich dostawcom, na podstawie własnych kont. Na serwerze możesz zalogować subskrypcję dostawcy albo użyć klucza API; zalecamy klucz API.',
            'Zakres planów i ceny pokazujemy przed zakupem. Ceny są w euro. Konsumentom pokazujemy cenę z podatkiem VAT. Firmie z innego państwa Unii Europejskiej z ważnym numerem VAT-UE wystawiamy fakturę z odwrotnym obciążeniem.',
          ],
        },
        requirements: {
          title: 'Wymagania techniczne',
          blocks: [
            'Do korzystania z usług płatnych potrzebujesz:',
            [
              'komputera Mac z procesorem Apple, systemem macOS 13 lub nowszym i aktualną wersją aplikacji RigOne;',
              'konta MonoOne i dostępu do internetu;',
              'przeglądarki internetowej, aby zapłacić na stronie płatności Stripe;',
              'kont u dostawców aplikacji agentów lub modeli, których chcesz używać, także na serwerze od MonoOne.',
            ],
            'Za pośrednictwem usług nie wolno dostarczać treści o charakterze bezprawnym.',
          ],
        },
        order: {
          title: 'Zawarcie umowy',
          blocks: [
            'Umowę zawierasz w aplikacji RigOne:',
            [
              'wybierasz plan i okres rozliczeniowy;',
              'akceptujesz ten regulamin, a przy serwerze od MonoOne także umowę powierzenia; zapisujemy wersję i czas akceptacji;',
              'jeżeli jesteś konsumentem albo przedsiębiorcą na prawach konsumenta i chcesz, abyśmy zaczęli świadczyć usługę przed upływem terminu na odstąpienie od umowy, wyraźnie o to prosisz (punkt 10);',
              'płacisz na stronie płatności Stripe, która otwiera się w przeglądarce.',
            ],
            'Umowa zostaje zawarta z chwilą potwierdzenia płatności. Potwierdzenie zawarcia umowy, razem z tym regulaminem i informacją o Twoim żądaniu wcześniejszego rozpoczęcia usługi, wysyłamy na adres e-mail konta MonoOne.',
            'Usługę udostępniamy niezwłocznie po zawarciu umowy, chyba że punkt 10 stanowi inaczej. Serwer od MonoOne pojawia się na liście komputerów organizacji, gdy jest gotowy.',
          ],
        },
        payment: {
          title: 'Płatności i faktury',
          blocks: [
            'Płatności obsługuje Stripe (Stripe Payments Europe, Ltd., Irlandia). Dostępne metody płatności widzisz na stronie płatności. Za okres rozliczeniowy płacisz z góry, na jego początku.',
            'Stripe oblicza podatek VAT i wystawia fakturę, którą otrzymujesz e-mailem. Jeżeli kupujesz jako firma, podaj na stronie płatności nazwę, adres i numer VAT; numer VAT-UE sprawdzamy w systemie VIES.',
            'Jeżeli płatność za kolejny okres się nie powiedzie, informujemy Cię o tym e-mailem. Gdy mimo to opłata nie wpłynie, możemy zawiesić usługę płatną do czasu zapłaty. Zawieszenie nie usuwa danych organizacji.',
          ],
        },
        renewal: {
          title: 'Okres i odnowienie',
          blocks: [
            'Plan opłacasz miesięcznie albo rocznie. Przy płatności rocznej cena za miesiąc jest niższa; obie ceny pokazujemy przed zakupem.',
            'Umowa odnawia się automatycznie na kolejny taki sam okres rozliczeniowy, dopóki z niej nie zrezygnujesz (punkt 8). Datę odnowienia i kwotę widzisz w aplikacji.',
            'Cenę na kolejne okresy możemy zmienić wyłącznie z powodu zmiany kosztów infrastruktury, podatków lub przepisów. Nową cenę ogłaszamy e-mailem co najmniej 30 dni przed początkiem okresu, którego dotyczy. Jeżeli się na nią nie zgadzasz, możesz bez kosztów zrezygnować przed odnowieniem.',
          ],
        },
        cancel: {
          title: 'Rezygnacja i zmiana planu',
          blocks: [
            'Z planu możesz zrezygnować w każdej chwili w aplikacji albo pisząc na adres pocztowy usługodawcy. Rezygnacja działa na koniec bieżącego okresu rozliczeniowego: do tego dnia korzystasz z opłaconej usługi, potem umowa się nie odnawia, a organizacja przechodzi na plan Free.',
            'Po zakończeniu planu serwera wyłączamy serwer, a zapisane na nim dane usuwamy na zasadach umowy powierzenia. Przed końcem planu możesz pobrać to, czego potrzebujesz.',
            'Plan lub liczbę osób zmieniasz w aplikacji. Przed potwierdzeniem zmiany pokazujemy, od kiedy działa i jak zmienia się opłata.',
          ],
        },
        refunds: {
          title: 'Zwroty',
          blocks: [
            'Po rezygnacji nie zwracamy opłaty za niewykorzystaną część opłaconego okresu rozliczeniowego. Zwracamy pieniądze:',
            [
              'po odstąpieniu od umowy (punkt 10);',
              'po obniżeniu ceny albo odstąpieniu od umowy z powodu braku zgodności usługi z umową (punkt 11);',
              'gdy wypowiesz umowę z powodu zmiany usługi (punkt 13) albo regulaminu (punkt 15) — za niewykorzystaną część okresu;',
              'gdy zakończymy świadczenie usługi z przyczyn, które nie leżą po Twojej stronie — za niewykorzystaną część okresu.',
            ],
            'Zwrotu dokonujemy niezwłocznie, nie później niż w ciągu 14 dni, przy użyciu takiego samego sposobu płatności, jakiego użyto przy zapłacie, chyba że wyraźnie zgodzisz się na inny sposób, który nie wiąże się dla Ciebie z kosztami.',
          ],
        },
        withdrawal: {
          title: 'Prawo odstąpienia od umowy',
          blocks: [
            'Jeżeli jesteś konsumentem albo przedsiębiorcą na prawach konsumenta, możesz odstąpić od umowy zawartej na odległość w ciągu 14 dni od dnia jej zawarcia, bez podawania przyczyny i bez kosztów, z wyjątkiem opisanym niżej (art. 27 i art. 28 pkt 2 ustawy o prawach konsumenta).',
            'Aby odstąpić od umowy, wyślij nam oświadczenie o odstąpieniu na adres pocztowy usługodawcy podany na górze strony. Możesz, ale nie musisz, skorzystać z wzoru formularza z załącznika nr 2 do ustawy o prawach konsumenta. Do zachowania terminu wystarczy wysłanie oświadczenia przed jego upływem (art. 30).',
            'Usługi płatne są usługami cyfrowymi. Jeżeli przed upływem 14 dni wyraźnie zażądasz rozpoczęcia usługi i przyjmiesz do wiadomości, że po jej pełnym wykonaniu utracisz prawo odstąpienia (art. 21 ust. 2), zaczniemy ją świadczyć od razu. Gdy po takim żądaniu odstąpisz od umowy, płacisz za usługę świadczoną do chwili odstąpienia, proporcjonalnie do jej zakresu (art. 35). Prawo odstąpienia wygasa, gdy usługa zostanie w pełni wykonana za Twoją wyraźną i uprzednią zgodą (art. 38 ust. 1 pkt 1). Bez takiego żądania zaczniemy świadczyć usługę po upływie 14 dni od zawarcia umowy.',
            'Inaczej jest z płatną treścią cyfrową niedostarczaną na nośniku materialnym: prawo odstąpienia wygasa, gdy zaczniemy ją dostarczać za Twoją wyraźną i uprzednią zgodą, po poinformowaniu Cię o utracie tego prawa, którą przyjmiesz do wiadomości, i po przesłaniu Ci potwierdzenia (art. 38 ust. 1 pkt 13). Aplikacja RigOne jest bezpłatna, więc ta zasada jej nie dotyczy.',
            'Zwrot płatności po odstąpieniu opisuje punkt 9.',
          ],
        },
        conformity: {
          title: 'Zgodność usługi z umową',
          blocks: [
            'Odpowiadamy za zgodność usługi płatnej z umową przez cały czas, w którym zgodnie z umową mamy ją świadczyć (art. 43l ust. 3 ustawy o prawach konsumenta).',
            'Jeżeli jesteś konsumentem albo przedsiębiorcą na prawach konsumenta, a usługa jest niezgodna z umową, możesz:',
            [
              'żądać doprowadzenia jej do zgodności z umową; robimy to w rozsądnym czasie, bez nadmiernych niedogodności dla Ciebie i na nasz koszt (art. 43m);',
              'złożyć oświadczenie o obniżeniu ceny albo o odstąpieniu od umowy w przypadkach z art. 43n, w szczególności gdy nie doprowadzimy usługi do zgodności z umową. Od umowy nie można odstąpić, gdy brak zgodności jest nieistotny.',
            ],
            'Kwotę należną po obniżeniu ceny albo odstąpieniu od umowy zwracamy w ciągu 14 dni od otrzymania Twojego oświadczenia (art. 43o ust. 6). Nie żądamy zapłaty za czas, w którym usługa była niezgodna z umową.',
          ],
        },
        complaints: {
          title: 'Reklamacje',
          blocks: [
            'Reklamację wyślij na adres pocztowy usługodawcy podany na górze strony. Opisz, czego dotyczy i czego żądasz, oraz podaj adres e-mail konta MonoOne, abyśmy mogli przypisać ją do umowy.',
            'Odpowiadamy w ciągu 14 dni od otrzymania reklamacji, na papierze albo e-mailem. Jeżeli jesteś konsumentem, a nie odpowiemy w tym terminie, uważa się, że uznaliśmy reklamację (art. 7a ustawy o prawach konsumenta). Ten sam termin odpowiedzi stosujemy wobec wszystkich Klientów.',
          ],
        },
        changes: {
          title: 'Zmiany usług',
          blocks: [
            'Usługę płatną możemy zmienić, gdy nie jest to niezbędne do zachowania jej zgodności z umową, wyłącznie z następujących uzasadnionych przyczyn:',
            [
              'aby zapewnić bezpieczeństwo usługi lub danych;',
              'z powodu zmiany przepisów albo decyzji organu;',
              'z powodu zmiany warunków lub oferty dostawców, z których usług korzystamy, w szczególności Amazon Web Services i Stripe;',
              'aby rozwijać usługę, dodając funkcje albo zmieniając sposób ich działania.',
            ],
            'Zmiana nie wiąże się dla Ciebie z żadnymi kosztami, a o każdej informujemy jasno i zrozumiale (art. 43p). Jeżeli zmiana istotnie i negatywnie wpływa na Twój dostęp do usługi lub korzystanie z niej, informujemy Cię o niej e-mailem z odpowiednim wyprzedzeniem. Konsument może wtedy wypowiedzieć umowę bez zachowania terminu wypowiedzenia w ciągu 30 dni od zmiany albo od poinformowania o niej (art. 43q).',
          ],
        },
        use: {
          title: 'Zasady korzystania',
          blocks: [
            'Korzystając z usług płatnych:',
            [
              'nie dostarczasz za ich pośrednictwem treści o charakterze bezprawnym i nie używasz ich do naruszania praw innych osób;',
              'przestrzegasz warunków dostawców aplikacji agentów i modeli, z których korzystasz, także na serwerze od MonoOne;',
              'chronisz dane logowania do konta oraz klucze i konta dostawców, które konfigurujesz;',
              'nie próbujesz uzyskać dostępu do serwerów, danych ani kont innych organizacji.',
            ],
            'Jeżeli rażąco naruszasz te zasady, wezwiemy Cię do zaprzestania naruszeń, a gdy naruszenia trwają, możemy wypowiedzieć umowę z zachowaniem 14-dniowego terminu wypowiedzenia. Gdy naruszenie bezpośrednio zagraża bezpieczeństwu usługi lub innych organizacji, możemy od razu wstrzymać dostęp w potrzebnym zakresie i niezwłocznie Cię o tym informujemy.',
          ],
        },
        amendments: {
          title: 'Zmiany regulaminu',
          blocks: [
            'Wersja i data ostatniej zmiany regulaminu są na górze strony. Regulamin możemy zmienić z ważnych przyczyn: z powodu zmiany przepisów, zmiany usługi opisanej w punkcie 13 albo zmiany sposobu płatności.',
            'O zmianie informujemy e-mailem co najmniej 14 dni przed jej wejściem w życie. Jeżeli jej nie akceptujesz, możesz przed tą datą wypowiedzieć umowę ze skutkiem na dzień wejścia zmiany w życie i otrzymasz zwrot za niewykorzystaną część okresu.',
          ],
        },
        disputes: {
          title: 'Prawo właściwe, spory i kontakt',
          blocks: [
            'Do umowy stosuje się prawo polskie. Konsument z innego państwa zachowuje ochronę, którą dają mu bezwzględnie obowiązujące przepisy prawa państwa jego zwykłego pobytu (art. 6 ust. 2 rozporządzenia Rzym I).',
            'Spory z przedsiębiorcami rozstrzyga sąd właściwy dla siedziby usługodawcy w Człuchowie. Nie dotyczy to konsumentów ani przedsiębiorców na prawach konsumenta: ich spory rozstrzyga sąd właściwy według przepisów ustawy, a konsument z innego państwa Unii Europejskiej może pozwać nas także przed sądem miejsca swojego zamieszkania (art. 18 rozporządzenia Bruksela I bis).',
            'Konsument może też skorzystać z pozasądowych sposobów rozwiązywania sporów. Instytucje, które w tym pomagają, wymienia Urząd Ochrony Konkurencji i Konsumentów na stronie <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'W sprawach usług płatnych napisz na adres pocztowy usługodawcy podany na górze strony. Wiążąca jest polska wersja regulaminu; pozostałe wersje językowe są tłumaczeniami informacyjnymi.',
          ],
        },
      },
    },
    privacy: {
      title: 'Polityka prywatności — RigOne',
      description: 'Jakie dane przetwarzają strona RigOne, aplikacja na Maca i konto MonoOne, gdzie są przechowywane, kto je otrzymuje i jak skorzystać z praw z RODO.',
      breadcrumb: 'Polityka prywatności',
      heading: 'Polityka prywatności',
      lead: 'Ta polityka wyjaśnia, jakie dane osobowe są przetwarzane, gdy odwiedzasz tę stronę, korzystasz z aplikacji RigOne na Macu albo logujesz się do konta MonoOne: w jakim celu, na jakiej podstawie prawnej, kto je otrzymuje, jak długo są przechowywane i jakie masz prawa.',
      sections: {
        scope: {
          title: 'Kto odpowiada za dane i czego dotyczy polityka',
          blocks: [
            'Administratorem Twoich danych osobowych jest przedsiębiorca wskazany powyżej, który wydaje RigOne pod marką MonoOne („MonoOne”, „my”). Polityka obejmuje:',
            [
              'tę stronę internetową i jej wersje językowe;',
              'aplikację RigOne na macOS, w tym funkcje wymagające konta MonoOne: Boards, organizacje i projekty zespołowe, udostępnianie oraz dostęp zdalny (Remote access);',
              'pliki do pobrania, informacje o wydaniach i zgłoszenia w publicznym repozytorium tej strony w serwisie GitHub.',
            ],
            'Rozszerzenie RigOne for Chrome ma własną <a href="{extensionPrivacy}">politykę prywatności</a>, w języku angielskim. Aplikacje agentów, dostawcy modeli i inne podłączone przez Ciebie usługi przetwarzają dane na własnych zasadach (punkt 4).',
          ],
        },
        website: {
          title: 'Strona internetowa',
          blocks: [
            'Ta strona to zestaw statycznych stron udostępnianych przez GitHub w usłudze GitHub Pages. Gdy otwierasz stronę, przeglądarka wysyła do GitHub zwykłe dane żądania: adres IP, adres strony, czas oraz rodzaj przeglądarki i urządzenia.',
            'GitHub przetwarza te dane, aby dostarczyć i chronić usługę, zgodnie z dokumentem <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. GitHub Pages nie udostępnia nam tych logów.',
            'Strona nie ma analityki, reklam ani śledzenia. Czcionki, ikony i obrazy pochodzą z samej strony, więc wizyta nie wysyła niczego do innych firm.',
            'Przeglądarka przechowuje dla tej strony dwa ustawienia:',
            [
              'plik cookie <code>rig-one-locale</code> zapamiętuje wybrany język;',
              'wpis <code>rig-one-theme</code> w pamięci lokalnej przeglądarki zapamiętuje wygląd jasny, ciemny albo systemowy.',
            ],
            'Są niezbędne do działania, o które prosisz, więc nie wymagają zgody. Możesz je w każdej chwili usunąć w przeglądarce.',
            'Pliki do pobrania i informacje o wydaniach udostępnia GitHub. <a href="{issues}">Zgłoszenia</a> są publiczne: to, co tam napiszesz, razem z nazwą użytkownika GitHub, widzi każdy, więc nie umieszczaj tam danych osobowych ani sekretów.',
          ],
        },
        app: {
          title: 'Aplikacja RigOne na Macu',
          blocks: [
            'RigOne działa na Twoim Macu i pracuje w otwieranych przez Ciebie folderach. Agenci, workflow, umiejętności, notatki, ustawienia, historia uruchomień i logi to pliki na Twoim Macu (<a href="{files}">Files on disk</a>).',
            'Tokeny konta, klucze urządzeń i klucze tablic są przechowywane w pęku kluczy macOS. Nie otrzymujemy żadnych z tych danych, chyba że korzystasz z funkcji opisanych w punkcie 5.',
            'Ekran Analytics jest liczony na Twoim Macu. <strong>Copy diagnostics</strong> w Settings → About tylko kopiuje raport do schowka; sprawdź go, zanim wkleisz go w publicznym miejscu.',
            'Tryb głosowy rozpoznaje mowę za pomocą rozpoznawania mowy wbudowanego w macOS, na Twoim Macu. Rozpoznany tekst trafia do używanej aplikacji agenta jak każda inna wiadomość (punkt 4).',
            'Głosy, którymi mówi RigOne, są pobierane z Hugging Face, który podczas pobierania otrzymuje Twój adres IP.',
            'Aby usunąć dane aplikacji, usuń foldery wskazane w dokumentacji. Przeniesienie aplikacji do Kosza zostawia Twoje pliki.',
          ],
        },
        providers: {
          title: 'Aplikacje agentów, dostawcy modeli i połączenia',
          blocks: [
            'RigOne uruchamia zainstalowane i zalogowane przez Ciebie aplikacje agentów, takie jak Claude Code, Codex, OpenCode czy Gemini CLI. Wysyłają one to, co czytają, w tym kod i pliki z Twoich folderów, do swoich dostawców modeli w ramach Twoich własnych kont, tak samo jak przy uruchomieniu w terminalu. Dotyczy to również skonfigurowanej przez Ciebie bramki modeli oraz usług, z którymi wyzwalacz albo połączenie łączy się Twoim kluczem, na przykład Linear czy Discord.',
            'Nie jesteśmy stroną tej wymiany i nie otrzymujemy tych danych. Każdy dostawca przetwarza je na podstawie własnego regulaminu i polityki prywatności, które akceptujesz u tego dostawcy. Model lokalny, na przykład przez Ollama, zostawia polecenia na Twoim Macu.',
          ],
        },
        account: {
          title: 'Konto MonoOne, Boards, organizacje i dostęp zdalny',
          blocks: [
            'Boards, organizacje, projekty zespołowe, udostępnianie i dostęp zdalny wymagają konta MonoOne; reszta RigOne działa bez niego.',
            'Co udostępniasz i kto może to odczytać:',
            [
              'to, co dodajesz do tablicy, organizacji lub projektu zespołowego, widzą członkowie tej tablicy lub organizacji. Serwer MonoOne przechowuje te dane w postaci jawnej, chronione w drodze przez HTTPS, aby każdy członek widział ten sam stan. Nie są szyfrowane end-to-end i serwer może je odczytać;',
              'wiadomości, które RigOne wymienia między Macami członków organizacji, oraz wiadomości między Twoim Macem a telefonem w dostępie zdalnym mogą odczytać tylko te urządzenia. Są szyfrowane end-to-end: serwer je przekazuje i nie może ich odczytać;',
              'położenie folderu na Twoim Macu nigdy nie jest udostępniane. Zanim cokolwiek zostanie udostępnione, RigOne zastępuje folder domowy znakiem <code>~</code>, usuwa tekst wyglądający na sekret i pokazuje, co opuści Twojego Maca.',
            ],
            'W ramach tych funkcji przetwarzamy:',
            [
              'dane konta: adres e-mail, identyfikator użytkownika i kody logowania wysyłane e-mailem oraz, jeśli je włączysz, kody z aplikacji uwierzytelniającej i frazę odzyskiwania;',
              'Boards: elementy, komentarze, aktywność i ich autorów;',
              'organizacje i projekty zespołowe: ich nazwy, członków wraz z adresami e-mail i rolami, zaproszenia, ustawienia projektów oraz udostępniane przez Ciebie umiejętności, agentów, workflow, materiały i definicje połączeń;',
              'wiadomości między Macami członków organizacji, które serwer przechowuje tylko do chwili doręczenia;',
              'dostęp zdalny: sparowane urządzenia i ich nazwy oraz, jeśli zezwolisz na powiadomienia, token powiadomień push.',
            ],
            'Hasło jest sprawdzane protokołem OPAQUE, więc nigdy do nas nie trafia.',
            'Serwer MonoOne działa w Amazon Web Services w regionie Sztokholm (eu-north-1), w Unii Europejskiej.',
          ],
        },
        updates: {
          title: 'Aktualizacje, wtyczki i inne pobrania',
          blocks: [
            'Gdy sprawdzasz aktualizacje w Settings → About, RigOne pobiera informacje o aktualizacji i samą aktualizację z wydań tej strony w serwisie GitHub. Sklep wtyczek pobiera swoją listę z tej strony, a umiejętność importowana z GitHub jest pobierana z GitHub. Każde takie żądanie przekazuje GitHub Twój adres IP i zwykłe dane żądania, jak na stronie (punkt 2).',
          ],
        },
        telemetry: {
          title: 'Telemetria',
          blocks: [
            'RigOne nie wysyła telemetrii, analityki ani raportów o awariach ani do nas, ani do nikogo innego.',
            'Jeśli kiedyś zechcemy zbierać dane o użyciu, zrobimy to wyłącznie za Twoją zgodą i po aktualizacji tej polityki, a wyłączysz to w ustawieniach aplikacji.',
          ],
        },
        bases: {
          title: 'Cele i podstawy prawne',
          blocks: [
            [
              'świadczenie funkcji konta, z których korzystasz (konto, Boards, organizacje, udostępnianie i dostęp zdalny), oraz bezpieczeństwo logowania: wykonanie umowy, art. 6 ust. 1 lit. b RODO;',
              'płatności i faktury za usługi płatne: wykonanie umowy, art. 6 ust. 1 lit. b RODO, oraz nasze obowiązki prawne wynikające z przepisów podatkowych i o rachunkowości, art. 6 ust. 1 lit. c RODO;',
              'wysłanie zaproszenia na adres e-mail podany przez członka organizacji i pokazywanie członków sobie nawzajem: prawnie uzasadniony interes organizacji i nasz, polegający na umożliwieniu wspólnej pracy zespołów, art. 6 ust. 1 lit. f RODO;',
              'udostępnianie strony, aktualizacji i listy wtyczek oraz ich ochrona przed nadużyciami: nasz prawnie uzasadniony interes w działającej i bezpiecznej usłudze, art. 6 ust. 1 lit. f RODO;',
              'zapamiętanie języka i wyglądu strony: nasz prawnie uzasadniony interes w pokazaniu wybranej przez Ciebie wersji, art. 6 ust. 1 lit. f RODO;',
              'odpowiadanie na żądania dotyczące Twoich praw i dokumentowanie sposobu ich załatwienia: obowiązek prawny, art. 6 ust. 1 lit. c RODO;',
              'ustalenie, dochodzenie lub obrona roszczeń: nasz prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO.',
            ],
            'Podanie danych jest dobrowolne. Bez konta nie skorzystasz z funkcji z punktu 5; wszystko inne działa.',
          ],
        },
        recipients: {
          title: 'Kto otrzymuje dane',
          blocks: [
            'Przekazujemy dane osobowe wyłącznie dostawcom, którzy obsługują dla nas części usługi, i tylko w potrzebnym im zakresie:',
            [
              'Amazon Web Services: utrzymanie serwera MonoOne w regionie Sztokholm;',
              'Cloudflare (R2): przechowywanie zaszyfrowanych kopii zapasowych bazy danych serwera MonoOne. Kopie są szyfrowane, zanim opuszczą serwer;',
              'Resend: wysyłka e-maili, na przykład kodów logowania i zaproszeń;',
              'Apple (Apple Push Notification service) i Google (Firebase Cloud Messaging): dostarczanie powiadomień na sparowany telefon. Powiadomienie zawiera stały, ogólny tekst i odnośnik, nigdy Twoje treści;',
              'Stripe: płatności, podatek VAT i faktury za usługi płatne, gdy je uruchomimy i z nich skorzystasz (punkt 13);',
              'GitHub: utrzymanie tej strony, plików do pobrania, informacji o aktualizacjach i listy wtyczek.',
            ],
            'Członkowie organizacji widzą to, co jej udostępniasz (punkt 5). Nie sprzedajemy danych osobowych i nie używamy ich do reklamy.',
            'GitHub, Resend i Cloudflare mają siedziby w Stanach Zjednoczonych, a Apple, Google i Stripe także mogą przetwarzać tam dane. GitHub przekazuje dane z Unii Europejskiej na podstawie EU–U.S. Data Privacy Framework i standardowych klauzul umownych, jak opisuje to jego oświadczenie o prywatności. Dane opuszczają Europejski Obszar Gospodarczy wyłącznie z zabezpieczeniami wymaganymi przez rozdział V RODO; możesz zapytać nas o nie (punkt 15).',
          ],
        },
        retention: {
          title: 'Jak długo przechowujemy dane',
          blocks: [
            [
              'pliki na Twoim Macu: do chwili, gdy je usuniesz;',
              'dane konta, Boards i organizacji: dopóki istnieje Twoje konto i korzystasz z tych funkcji. Po usunięciu konta usuwamy je razem z Twoimi tablicami i tokenami powiadomień push;',
              'zaszyfrowane kopie zapasowe bazy danych serwera: 30 dni od wykonania kopii, więc dane usunięte z serwera znikają z kopii najpóźniej po tym czasie;',
              'wiadomości między Macami członków organizacji: do chwili doręczenia, najdłużej 7 dni;',
              'żądania do strony i pobrania: zgodnie z oświadczeniem o prywatności GitHub;',
              'korespondencja w sprawie Twoich praw: tak długo, jak potrzebujemy jej do odpowiedzi i obrony przed roszczeniami, w granicach terminów przedawnienia według prawa polskiego.',
            ],
            'RigOne nie ma jeszcze przycisku usunięcia konta MonoOne. Aby usunąć konto, napisz do nas (punkt 15).',
          ],
        },
        rights: {
          title: 'Twoje prawa',
          blocks: [
            'Na podstawie RODO masz prawo do:',
            [
              'dostępu do swoich danych i otrzymania ich kopii (art. 15);',
              'ich sprostowania (art. 16);',
              'ich usunięcia (art. 17);',
              'ograniczenia ich przetwarzania (art. 18);',
              'otrzymania przekazanych nam danych w formacie nadającym się do odczytu maszynowego (art. 20);',
              'wniesienia sprzeciwu, z przyczyn związanych z Twoją szczególną sytuacją, wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie (art. 21).',
            ],
            'Aby skorzystać z tych praw, napisz do nas (punkt 15). Odpowiadamy w ciągu miesiąca; w złożonych sprawach możemy przedłużyć ten termin o kolejne dwa miesiące i poinformujemy Cię o przyczynach.',
            'Możesz wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>) albo do organu nadzorczego w państwie, w którym mieszkasz lub pracujesz.',
          ],
        },
        decisions: {
          title: 'Zautomatyzowane decyzje',
          blocks: [
            'Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu, które wywołują wobec Ciebie skutki prawne lub w podobny sposób istotnie na Ciebie wpływają.',
          ],
        },
        paid: {
          title: 'Usługi płatne',
          blocks: [
            'RigOne jest bezpłatne. Dziś nie sprzedajemy płatnych planów ani serwerów, więc nie przetwarzamy danych płatniczych. Zasady usług płatnych opisuje <a href="{terms}">regulamin usług płatnych</a>. Dane organizacji na serwerze od MonoOne przetwarzamy w imieniu klienta jako podmiot przetwarzający, na podstawie <a href="{dpa}">umowy powierzenia</a>.',
            'Płatności za usługi płatne, takie jak plany zespołowe i serwery od MonoOne, będzie obsługiwać Stripe (Stripe Payments Europe, Ltd., Irlandia). Kupując usługę, podajesz na stronie płatności Stripe:',
            [
              'dane karty lub innej metody płatności;',
              'imię i nazwisko albo nazwę firmy oraz adres rozliczeniowy;',
              'numer VAT, jeśli go podasz.',
            ],
            'Stripe przetwarza płatność, oblicza VAT i wystawia fakturę. Pełnych danych karty nie otrzymujemy: widzimy stan płatności i subskrypcji oraz dane potrzebne do faktury. W zakresie własnych obowiązków, na przykład zapobiegania oszustwom, Stripe działa jako odrębny administrator według swojej <a href="https://stripe.com/privacy">polityki prywatności</a>.',
            'Faktury i inne dokumenty księgowe przechowujemy tak długo, jak wymagają tego przepisy podatkowe i o rachunkowości, co do zasady 5 lat od końca roku kalendarzowego, w którym upłynął termin płatności podatku.',
          ],
        },
        changes: {
          title: 'Zmiany polityki',
          blocks: [
            'Wersja i data ostatniej zmiany są na górze tej strony. Gdy zmienia się sposób przetwarzania danych, publikujemy tutaj nową wersję, zanim zmiana zacznie obowiązywać.',
            'Polityka jest publikowana w kilku językach. Wiążąca jest wersja polska; pozostałe są tłumaczeniami informacyjnymi.',
          ],
        },
        contact: {
          title: 'Kontakt',
          blocks: [
            'W sprawie tej polityki lub swoich danych napisz na adres pocztowy administratora podany na górze tej strony.',
            'Pytania bez danych osobowych możesz też zadać w <a href="{issues}">publicznym systemie zgłoszeń</a>. Nie umieszczaj tam danych osobowych, danych konta ani sekretów.',
          ],
        },
      },
    },
    dpa: {
      title: 'Umowa powierzenia przetwarzania danych (DPA) — RigOne',
      description: 'Wzór umowy powierzenia przetwarzania danych osobowych (art. 28 RODO) dla serwerów od MonoOne: przedmiot, czas, rodzaje danych, środki bezpieczeństwa, podprzetwarzający, audyt i usunięcie danych.',
      breadcrumb: 'Umowa powierzenia',
      heading: 'Umowa powierzenia przetwarzania danych osobowych',
      lead: 'To wzór umowy powierzenia (art. 28 RODO) dla serwerów od MonoOne. Klient, który kupuje serwer dla swojej organizacji, jest administratorem danych przetwarzanych na tym serwerze, a my przetwarzamy je w jego imieniu. Serwery od MonoOne nie są jeszcze sprzedawane; umowę zawiera się przy zakupie serwera.',
      sections: {
        conclusion: {
          title: 'Strony i zawarcie umowy',
          blocks: [
            'Umowę zawierają Klient, który kupuje serwer od MonoOne na podstawie <a href="{terms}">regulaminu usług płatnych</a> („Administrator”), oraz usługodawca wskazany powyżej („Podmiot przetwarzający”, „my”).',
            'Administrator zawiera umowę, akceptując ją w aplikacji RigOne przy zakupie serwera; zapisujemy wersję umowy i czas akceptacji. Umowa ma formę elektroniczną, którą dopuszcza art. 28 ust. 9 RODO.',
            'Pojęcia takie jak dane osobowe, przetwarzanie, administrator, podmiot przetwarzający i naruszenie ochrony danych osobowych mają znaczenie nadane im w rozporządzeniu (UE) 2016/679 („RODO”).',
          ],
        },
        subject: {
          title: 'Przedmiot, charakter i cel przetwarzania',
          blocks: [
            'Administrator powierza nam przetwarzanie danych osobowych w zakresie potrzebnym do świadczenia usługi serwera od MonoOne opisanej w regulaminie: utrzymania osobnej maszyny wirtualnej dla organizacji Administratora i uruchamiania na niej RigOne, który wykonuje zadania tej organizacji.',
            'Przetwarzanie obejmuje przechowywanie danych na dysku serwera i w jego kopiach zapasowych, ich odczyt i zmianę przez agentów wykonujących zadania, przesyłanie wyników na urządzenia członków organizacji oraz usuwanie danych. Jedynym celem przetwarzania jest świadczenie tej usługi.',
            'Zadania na serwerze wykonują aplikacje agentów, które Administrator konfiguruje na własnych kontach u dostawców modeli. Ci dostawcy przetwarzają dane na podstawie umów z Administratorem i nie są naszymi podprzetwarzającymi.',
          ],
        },
        duration: {
          title: 'Czas trwania',
          blocks: [
            'Umowa obowiązuje przez czas świadczenia usługi serwera od MonoOne, a po jej zakończeniu do chwili usunięcia albo zwrotu danych zgodnie z punktem 13.',
          ],
        },
        data: {
          title: 'Rodzaje danych i kategorie osób',
          blocks: [
            'O tym, jakie dane trafiają na serwer, decyduje Administrator. Mogą to być w szczególności:',
            [
              'dane członków organizacji: imiona i nazwiska lub nazwy użytkowników, adresy e-mail, role oraz informacje o tym, kto zlecił zadanie;',
              'dane zawarte w repozytoriach kodu, plikach, zadaniach, wiadomościach i wynikach pracy agentów, w tym dane autorów zmian w historii repozytoriów;',
              'dane osób, których dotyczą treści przetwarzane przez Administratora, na przykład jego klientów, użytkowników lub pracowników;',
              'dane uwierzytelniające do usług, które Administrator konfiguruje na serwerze, takie jak klucze API i tokeny.',
            ],
            'Kategorie osób to członkowie organizacji Administratora oraz osoby, których dane znajdują się w tych treściach. Administrator nie umieszcza na serwerze szczególnych kategorii danych (art. 9 RODO) ani danych dotyczących wyroków skazujących (art. 10 RODO), chyba że ma do tego podstawę prawną i uzgodni z nami dodatkowe zabezpieczenia.',
          ],
        },
        instructions: {
          title: 'Polecenia Administratora',
          blocks: [
            'Przetwarzamy dane wyłącznie na udokumentowane polecenie Administratora, także w zakresie przekazywania ich do państwa trzeciego, chyba że obowiązek taki nakłada na nas prawo Unii lub państwa członkowskiego. Wtedy przed rozpoczęciem przetwarzania informujemy Administratora o tym obowiązku, o ile prawo tego nie zabrania (art. 28 ust. 3 lit. a RODO).',
            'Poleceniami są ta umowa, regulamin, ustawienia i działania Administratora oraz członków jego organizacji w RigOne, w tym zadania kierowane na serwer, a także inne polecenia przekazane nam na piśmie lub w postaci dokumentowej.',
            'Niezwłocznie informujemy Administratora, jeżeli naszym zdaniem jego polecenie narusza RODO lub inne przepisy o ochronie danych.',
          ],
        },
        confidentiality: {
          title: 'Poufność',
          blocks: [
            'Dostęp do danych mają wyłącznie osoby, które potrzebują go do świadczenia usługi oraz utrzymania i ochrony serwera, i tylko w potrzebnym zakresie. Każda z nich zobowiązała się do zachowania tajemnicy albo podlega ustawowemu obowiązkowi zachowania tajemnicy (art. 28 ust. 3 lit. b RODO).',
            'Nie przeglądamy treści na serwerze, chyba że jest to potrzebne do usunięcia awarii, Administrator o to prosi albo wymaga tego prawo.',
          ],
        },
        security: {
          title: 'Środki techniczne i organizacyjne',
          blocks: [
            'Stosujemy środki zapewniające stopień bezpieczeństwa odpowiadający ryzyku (art. 32 RODO), w szczególności:',
            [
              'osobną maszynę wirtualną dla każdej organizacji, z osobną rolą uprawnień i bez dostępu do danych innych organizacji;',
              'szyfrowanie dysku serwera i jego kopii zapasowych;',
              'szyfrowanie połączeń; serwer nie przyjmuje połączeń przychodzących z internetu, tylko sam łączy się z serwerem MonoOne;',
              'przechowywanie kluczy i tokenów w zaszyfrowanym sejfie, którego klucz chroni usługa zarządzania kluczami AWS;',
              'uprawnienia administracyjne ograniczone do niezbędnego minimum;',
              'kopie zapasowe dysku, które pozwalają przywrócić dostęp do danych po awarii;',
              'regularne aktualizacje oprogramowania serwera i ocenę skuteczności tych środków.',
            ],
            'Dane organizacji na serwerze nie są szyfrowane end-to-end, bo serwer musi je odczytać, aby wykonywać zadania. Środki możemy zmieniać, o ile nie obniżamy poziomu bezpieczeństwa.',
          ],
        },
        subprocessors: {
          title: 'Dalsze powierzenie',
          blocks: [
            'Administrator udziela nam ogólnej zgody na korzystanie z usług innych podmiotów przetwarzających (art. 28 ust. 2 RODO). Obecnie jest to:',
            [
              'Amazon Web Services: maszyna wirtualna serwera, jej dysk i kopie zapasowe oraz zarządzanie kluczami, w regionie Sztokholm (eu-north-1).',
            ],
            'O zamiarze dodania lub zastąpienia podprzetwarzającego informujemy Administratora e-mailem co najmniej 30 dni wcześniej. Administrator może w tym czasie zgłosić sprzeciw. Jeżeli nie dojdziemy do porozumienia, może wypowiedzieć umowę o serwer ze skutkiem przed wprowadzeniem zmiany i otrzymuje zwrot za niewykorzystaną część okresu.',
            'Na każdego podprzetwarzającego nakładamy w umowie te same obowiązki ochrony danych co w tej umowie i odpowiadamy wobec Administratora za ich wykonanie (art. 28 ust. 4 RODO).',
          ],
        },
        transfers: {
          title: 'Miejsce przetwarzania',
          blocks: [
            'Dane na serwerze przechowujemy w Unii Europejskiej, w regionie Sztokholm (eu-north-1). Nie przekazujemy ich poza Europejski Obszar Gospodarczy, chyba że na polecenie Administratora albo z zabezpieczeniami wymaganymi przez rozdział V RODO.',
            'Gdy zadanie Administratora łączy się z usługą spoza Europejskiego Obszaru Gospodarczego, na przykład z dostawcą modeli, dane są przekazywane na polecenie Administratora i na podstawie jego umowy z tym dostawcą.',
          ],
        },
        assistance: {
          title: 'Pomoc Administratorowi',
          blocks: [
            'Uwzględniając charakter przetwarzania, pomagamy Administratorowi:',
            [
              'odpowiadać na żądania osób, których dane dotyczą, w zakresie ich praw z rozdziału III RODO; żądanie, które trafi do nas, przekazujemy Administratorowi bez zbędnej zwłoki i nie odpowiadamy na nie sami (art. 28 ust. 3 lit. e RODO);',
              'wywiązywać się z obowiązków z art. 32–36 RODO, w tym przy ocenie skutków dla ochrony danych i uprzednich konsultacjach z organem nadzorczym, w zakresie dostępnych nam informacji (art. 28 ust. 3 lit. f RODO).',
            ],
          ],
        },
        breaches: {
          title: 'Naruszenia ochrony danych',
          blocks: [
            'Po stwierdzeniu naruszenia ochrony danych osobowych zgłaszamy je Administratorowi bez zbędnej zwłoki (art. 33 ust. 2 RODO), tak aby mógł zgłosić je organowi nadzorczemu w terminie 72 godzin.',
            'Zgłoszenie zawiera, w miarę możliwości, opis charakteru naruszenia, kategorie i przybliżoną liczbę osób i wpisów, których dotyczy, możliwe konsekwencje, zastosowane lub proponowane środki zaradcze oraz punkt kontaktowy. Informacje, których nie da się podać od razu, przekazujemy sukcesywnie.',
          ],
        },
        audit: {
          title: 'Informacje i audyty',
          blocks: [
            'Udostępniamy Administratorowi informacje niezbędne do wykazania spełnienia obowiązków z art. 28 RODO oraz umożliwiamy audyty, w tym inspekcje, przeprowadzane przez Administratora lub upoważnionego przez niego audytora, i współpracujemy przy nich (art. 28 ust. 3 lit. h RODO).',
            'Audyt zgłasza się co najmniej 14 dni wcześniej, z opisem jego zakresu. Odbywa się w dni robocze, w sposób, który nie zakłóca usług innych klientów i nie ujawnia ich danych, a audytor zobowiązuje się do zachowania poufności. Koszty audytu ponosi Administrator, chyba że audyt wykaże istotne naruszenie tej umowy.',
          ],
        },
        end: {
          title: 'Zakończenie i usunięcie danych',
          blocks: [
            'Po zakończeniu usługi serwera, zależnie od decyzji Administratora, usuwamy albo zwracamy mu wszystkie dane osobowe oraz usuwamy wszystkie ich istniejące kopie, chyba że prawo Unii lub państwa członkowskiego nakazuje ich przechowywanie (art. 28 ust. 3 lit. g RODO).',
            'Przed końcem usługi Administrator może sam pobrać dane z serwera. Jeżeli nie poleci inaczej, po zakończeniu usługi usuwamy serwer razem z dyskiem, a kopie zapasowe usuwamy, gdy upłynie okres ich przechowywania. Na prośbę Administratora potwierdzamy usunięcie danych.',
          ],
        },
        final: {
          title: 'Odpowiedzialność i postanowienia końcowe',
          blocks: [
            'Strony odpowiadają za szkody spowodowane przetwarzaniem na zasadach art. 82 RODO. W pozostałych sprawach stosuje się regulamin usług płatnych, w tym postanowienia o prawach konsumentów i przedsiębiorców na prawach konsumenta; w sprawach ochrony danych osobowych ta umowa ma pierwszeństwo przed regulaminem.',
            'Umowę zmieniamy na zasadach zmian regulaminu, a zmiana nie może obniżyć poziomu ochrony danych. Do umowy stosuje się prawo polskie, a spory rozstrzyga sąd wskazany w regulaminie.',
            'Wiążąca jest polska wersja umowy; pozostałe wersje językowe są tłumaczeniami informacyjnymi. W sprawach tej umowy napisz na adres pocztowy Podmiotu przetwarzającego podany na górze strony.',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "Buduj aplikacje z agentami AI.",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>. Strona na licencji <a href="{license}">AGPL-3.0</a>.',
  },
} satisfies SiteContent
