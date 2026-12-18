// The shape of every language file. `en.ts` is the source; TypeScript refuses a language file
// that misses a key, so no section can silently fall back to English.

export interface PageMeta {
  title: string
  description: string
}

export interface SubPageMeta extends PageMeta {
  breadcrumb: string
}

export interface Strength {
  title: string
  body: string
  others: string
}

export interface Card {
  title: string
  body: string
}

export type HomeStepId = 'goal' | 'workflow' | 'run' | 'review' | 'result'

export type FeatureId =
  | 'canvas' | 'parallel' | 'run' | 'review' | 'preview' | 'projects' | 'auto' | 'agents' | 'rig'
  | 'knowledge' | 'checks' | 'branches' | 'boards' | 'analytics' | 'remote' | 'triggers' | 'lab' | 'evidence'
  | 'plans' | 'design' | 'organization' | 'chrome' | 'store'

export type FeatureGroupId = 'auto' | 'workflows' | 'review' | 'project' | 'organization' | 'chrome' | 'channels' | 'plugins'

/** The app screenshots in public/screenshots/<id>.webp, in the order of `screens` in app/data/shared.ts. */
export type ScreenId = 'run' | 'run-panel' | 'review' | 'review-tools' | 'projects' | 'canvas' | 'project' | 'agent-detail' | 'knowledge' | 'settings'
  | 'boards' | 'analytics' | 'trigger-form' | 'lab' | 'settings-remote' | 'score' | 'tutorial-ready' | 'task-spend' | 'github-panel'

export type PluginId = 'lab' | 'discord'

export type PluginStatus = 'included' | 'store' | 'soon'

export type HonestId = 'scopes' | 'cancel' | 'timeouts' | 'secrets' | 'env' | 'unknown' | 'green' | 'files'

/** The products RigOne is compared with, in the order of `competitors` in app/data/shared.ts. */
export type CompetitorId = 'openbot' | 'orca' | 'paseo' | 'superset' | 'conductor' | 'nimbalyst' | 'chatgpt' | 'cursor'

export type ComparisonGroupId = 'where' | 'agents' | 'workflows' | 'verify' | 'review' | 'team' | 'cost'

export type ComparisonRowId =
  | 'platforms' | 'local' | 'remote' | 'source' | 'agents' | 'mix' | 'graph' | 'triggers' | 'concurrency'
  | 'spend' | 'checks' | 'review' | 'editor' | 'terminal' | 'preview' | 'prs' | 'trackers' | 'boards' | 'price'

/** How RigOne stands on a row against the strongest of the other products. */
export type Verdict = 'ahead' | 'level' | 'behind'

/** RigOne, then the eight named products — in the order of `competitors` in app/data/shared.ts. */
export type ComparisonCells = [string, string, string, string, string, string, string, string, string]

export type LegalDocumentId = 'eula' | 'terms' | 'privacy' | 'dpa'

export type EulaSectionId =
  | 'scope' | 'versions' | 'license' | 'limits' | 'components' | 'services' | 'content' | 'telemetry'
  | 'updates' | 'warranty' | 'liability' | 'term' | 'changes' | 'law' | 'contact'

export type TermsSectionId =
  | 'scope' | 'definitions' | 'plans' | 'requirements' | 'order' | 'payment' | 'renewal' | 'cancel'
  | 'refunds' | 'withdrawal' | 'conformity' | 'complaints' | 'changes' | 'use' | 'amendments' | 'disputes'

export type DpaSectionId =
  | 'conclusion' | 'subject' | 'duration' | 'data' | 'instructions' | 'confidentiality' | 'security'
  | 'subprocessors' | 'transfers' | 'assistance' | 'breaches' | 'audit' | 'end' | 'final'

export type PrivacySectionId =
  | 'scope' | 'website' | 'app' | 'providers' | 'account' | 'updates' | 'telemetry' | 'bases'
  | 'recipients' | 'retention' | 'rights' | 'decisions' | 'paid' | 'changes' | 'contact'

export type LegalBlock = string | string[]

export interface LegalSection {
  title: string
  blocks: LegalBlock[]
}

export type LegalPage<Id extends string> = SubPageMeta & {
  heading: string
  lead: string
  sections: Record<Id, LegalSection>
}

/** The translated docs pages, in the order of `guides` in app/data/guides.ts. */
export type GuideId = 'start' | 'organizations' | 'computers' | 'servers' | 'engines' | 'routines' | 'chrome' | 'billing' | 'license'

/** The sections of each translated docs page; each one is an "On this page" entry. */
export interface GuideSectionIds {
  start: 'install' | 'account' | 'task' | 'modes'
  organizations: 'label' | 'private' | 'roles' | 'invite' | 'domains'
  computers: 'where' | 'paid' | 'stations' | 'logs' | 'add' | 'offline'
  servers: 'machine' | 'sleep' | 'ai' | 'buy' | 'end'
  engines: 'apps' | 'acp' | 'local' | 'missing'
  routines: 'routine' | 'address' | 'signature' | 'waiting' | 'requests'
  chrome: 'panel' | 'chat' | 'plugins'
  billing: 'free' | 'team' | 'servers' | 'tax' | 'cancel'
  license: 'free' | 'agpl' | 'eula' | 'mit'
}

/**
 * One translated docs page. Blocks may hold <strong>, <code> and links; `{…}` placeholders are
 * filled with links and prices (see GuideValues in app/data/guides.ts).
 */
export interface GuidePage<Id extends string> {
  title: string
  /** One or two sentences: under the title, on the overview and as the meta description. */
  summary: string
  sections: Record<Id, LegalSection>
}

export type Guides = { [K in GuideId]: GuidePage<GuideSectionIds[K]> }

export interface SiteContent {
  pricing: PricingContent
  tour: {
    title: string
    sub: string
    product: string
    teams: string
    price: string
    download: string
    how: string
    example: string
    autoTitle: string
    autoBody: string
    tryBoard: string
    request: string
    plan: string
    build: string
    check: string
    done: string
    running: string
    wait: string
    teamTitle: string
    teamBody: string
    meet: string
    flowTitle: string
    flowBody: string
    replay: string
    bug: string
    fix: string
    tests: string
    review: string
    limits: string
    limitTitle: string
    limitBody: string
    switchModel: string
    reset: string
    ready: string
    active: string
    out: string
    primary: string
    backup: string
    boardTitle: string
    list: string
    board: string
    todo: string
    search: string
    mobile: string
    login: string
    theme: string
    menu: string
    move: string
    role1: string
    role2: string
    role3: string
    step1: string
    step2: string
    step3: string
    works: string
    free: string
    q1: string
    a1: string
    q2: string
    a2: string
    q3: string
    a3: string
    cta: string
    back: string
    next: string
  }
  meta: {
    home: PageMeta
    features: SubPageMeta
    docs: SubPageMeta
    compare: SubPageMeta
    plugins: SubPageMeta
    changelog: SubPageMeta
    download: SubPageMeta
    ogImageAlt: string
  }
  common: {
    skipToContent: string
    homeAria: string
    primaryNav: string
    footerNav: string
    language: string
    englishOnly: string
    /** Opens a screenshot in the full-size preview. */
    enlarge: string
    actualSize: string
    fitToScreen: string
  }
  nav: {
    features: string
    docs: string
    compare: string
    plugins: string
    faq: string
    changelog: string
    github: string
    issues: string
    download: string
  }
  theme: {
    label: string
    light: string
    dark: string
    system: string
  }
  home: {
    titleStrong: string
    titleSoft: string
    sub: string
    download: string
    version: string
    facts: string
    docs: string
    steps: {
      title: string
      lead: string
      label: string
      items: Record<HomeStepId, Card & { where: string }>
      video: { alt: string, play: string, caption: string }
    }
    planned: {
      label: string
      title: string
      lead: string
      items: [Card, Card, Card]
    }
    install: {
      title: string
      lead: string
      steps: [string, string, string]
      file: string
      checksum: string
      copy: string
      copied: string
      copyFailed: string
      changelog: string
      features: string
    }
  }
  screens: {
    /** `tab` names the button, `alt` describes the picture. */
    items: Record<ScreenId, Card & { tab: string, alt: string }>
  }
  honest: {
    title: string
    lead: string
    items: Record<HonestId, Card>
  }
  features: {
    title: string
    lead: string
    /** Label of the list of groups under the title. */
    groupsLabel: string
    /** `planned` lists what is not in the released app yet, shown apart from the features. */
    groups: Record<FeatureGroupId, { title: string, lead: string, planned: Card[] }>
    items: Record<FeatureId, Card & { points: string[] }>
    chromePrivacy: string
    storeLink: string
  }
  plugins: {
    title: string
    lead: string
    /** How a person turns a plugin on or off in the app. */
    howTo: string
    status: Record<PluginStatus, string>
    items: Record<PluginId, Card & { points: string[] }>
  }
  compare: {
    title: string
    lead: string
    /** The two buttons under the page title: download, and a jump to the table. */
    actions: { table: string }
    /** What RigOne does that the others do not, each beside a screenshot. */
    strengths: {
      title: string
      lead: string
      /** `others` says what the other products offer instead. */
      items: [Strength, Strength, Strength]
    }
    /** Smaller reasons, where RigOne is level with the best but still worth knowing. */
    extras: { title: string, items: [Card, Card, Card, Card] }
    verdicts: Record<Verdict, string>
    /** Where another product fits better: RigOne's gaps, then who should pick what. */
    losses: { title: string, lead: string, items: Card[] }
    table: {
      title: string
      lead: string
      caption: string
      capability: string
      products: string
      rows: string
      all: string
      /** How a row's verdict is decided, under the filters. */
      note: string
    }
    labels: { yes: string, partial: string, no: string, unknown: string }
    notStated: string
    groups: Record<ComparisonGroupId, string>
    rows: Record<ComparisonRowId, { criterion: string, cells: ComparisonCells }>
    /** Who should pick which product. `kind` is shown under the product's name in the table. */
    picks: { title: string, lead: string, rigone: string, website: string }
    products: Record<CompetitorId, { kind: string, pick: string }>
    /** `{issues}` is replaced with the issue tracker URL. */
    footnoteHtml: string
  }
  faq: {
    title: string
    /** `{docs}` and `{issues}` are replaced with links. */
    leadHtml: string
    items: { question: string, answer: string }[]
  }
  cta: {
    title: string
    lead: string
    download: string
    docs: string
    compare: string
    note: string
  }
  changelog: {
    title: string
    lead: string
    download: string
    github: string
    latest: string
    englishNote: string
    /** Heading of the list of versions beside the releases. */
    versions: string
    /** Label of the filter, then its three choices. */
    show: string
    all: string
    featureReleases: string
    patchReleases: string
    /** Shown before the number of releases listed, e.g. "Releases: 12". */
    count: string
    empty: string
    showOlder: string
    package: string
    copyChecksum: string
    copied: string
  }
  download: {
    title: string
    lead: string
    /** Under the button: the version and its date, `{version}` and `{date}`. */
    released: string
    requirements: { title: string, items: string[] }
    verify: { title: string, lead: string, after: string }
    updates: { title: string, body: string }
    license: { body: string, link: string }
    chrome: { title: string, body: string, privacy: string }
    older: { title: string, body: string, changelog: string, github: string }
  }
  billingReturn: {
    title: string
    description: string
    paid: { title: string, lead: string }
    cancelled: { title: string, lead: string }
    portal: { title: string, lead: string }
    unknown: { title: string, lead: string }
    where: string
    help: string
  }
  docs: {
    eyebrow: string
    title: string
    lead: string
    /** Link from the header to the tutorial section of the guide. */
    tutorial: string
    onThisPage: string
    /** Link to /docs/ itself, first in the navigation. */
    overview: string
    /** Placeholder and label of the field that filters the navigation. */
    search: string
    noMatches: string
    /** The button that opens the navigation on a phone. */
    menu: string
    /** `{minutes}` is replaced with the page's reading time. */
    readTime: string
    previous: string
    next: string
    /** Label of the previous / next links under a page. */
    pager: string
    /** Above the English pages of the guide, on the overview, in every other language. */
    englishNote: string
    /** `{issues}` is replaced with the issue tracker URL. */
    helpHtml: string
    /** Title of the group of translated pages, first in the navigation and on the overview. */
    guidesGroup: string
    /** The `<title>` of a translated page; `{title}` is the page's title. */
    metaTitle: string
  }
  /** The translated docs pages, /docs/<slug>/ (slugs in app/data/guides.ts). */
  guides: Guides
  legal: {
    eyebrow: string
    documentsLabel: string
    onThisPage: string
    updated: string
    version: string
    bindingHtml: string
    bindingSelf: string
    extensionPrivacy: string
    /** `role` names the party shown above each document: licensor, provider, controller or processor. */
    controller: { role: Record<LegalDocumentId, string>, entity: string, address: string, country: string }
    documents: Record<LegalDocumentId, { short: string }>
    eula: LegalPage<EulaSectionId>
    terms: LegalPage<TermsSectionId>
    privacy: LegalPage<PrivacySectionId>
    dpa: LegalPage<DpaSectionId>
  }
  footer: {
    tagline: string
    /** `{year}`, `{org}` and `{license}` are replaced. */
    legalHtml: string
  }
}

export type PricingPlanId = 'free' | 'team' | 'server_start' | 'server_business' | 'server_pro'

export interface PricingContent {
  title: string
  metaTitle: string
  lead: string
  period: string
  month: string
  year: string
  net: string
  teamTitle: string
  teamBody: string
  serverTitle: string
  serverBody: string
  plans: Record<PricingPlanId, string>
  freeLimit: string
  teamLimit: string
  specs: string
  perSeatMonth: string
  perServerMonth: string
  annualSeat: string
  annualServer: string
  openApp: string
  download: string
  handoff: string
  compare: string
  plan: string
  members: string
  machine: string
  separatePlan: string
  upTo: string
  ownMachine: string
  costsTitle: string
  costs: [Card, Card]
  faqTitle: string
  faq: { question: string, answer: string }[]
}
