import type { SiteContent } from './types'

export default {
  tour: {
    title: "Build apps with AI agents.",
    sub: "In Auto mode, RigOne picks an agent and a model for each step.",
    product: "Product",
    teams: "Teams",
    price: "Pricing",
    download: "Download RigOne",
    how: "How does RigOne work?",
    example: "Example",
    autoTitle: "One task, several agents",
    autoBody: "Auto makes a plan and assigns the work. See who’s working on each step and what’s done.",
    tryBoard: "Try the board",
    request: "Add a board view to my task list.",
    plan: "Review the list",
    build: "Drag and drop",
    check: "Check statuses",
    done: "Done",
    running: "In progress",
    wait: "Waiting",
    teamTitle: "Choose your team",
    teamBody: "One agent plans the change, another writes the code and a third reviews it. Each can use a different tool and model.",
    meet: "Meet the agents",
    flowTitle: "Save a workflow for the next fix",
    flowBody: "Connect steps in the editor. Once the code is ready, tests and review can run in parallel.",
    replay: "Replay the fix",
    bug: "Reproduce bug",
    fix: "Fix code",
    tests: "Tests",
    review: "Review",
    limits: "Limits",
    limitTitle: "Hit a usage limit?",
    limitBody: "Set up backup models. RigOne automatically picks the first available model on your list that runs in a different app.",
    switchModel: "Show the switch",
    reset: "After the limit resets",
    ready: "Available",
    active: "In use",
    out: "Limit reached",
    primary: "primary",
    backup: "backup",
    boardTitle: "How Auto builds a task board",
    list: "List",
    board: "Board",
    todo: "To do",
    search: "Search",
    mobile: "Mobile view",
    login: "Sign in",
    theme: "Dark mode",
    menu: "Menu",
    move: "Move to",
    role1: "Finds where the list stores task status.",
    role2: "Builds the board and saves each move.",
    role3: "Checks that moving a card updates the list too.",
    step1: "Orion finds that each task already has a status. Those statuses can become columns.",
    step2: "Mika adds the board. Drag a card or select it to change its status.",
    step3: "Iris checks that the status matches in both views. Switch back to the list to check.",
    works: "After a refresh, a card jumps back to its old column. Follow the team as they fix it.",
    free: "RigOne is free, including for commercial use. Your model providers charge separately under their own plans.",
    q1: "Can I start with one agent?",
    a1: "Yes. Open a project folder, choose an agent and describe the task.",
    q2: "When should I use a workflow?",
    a2: "Use Auto to plan a new task. Save a workflow to repeat the same steps on every change.",
    q3: "What if no backup is available?",
    a3: "Work may pause. You can set a backup list for the whole app or for a specific agent.",
    cta: "What will you build?",
    back: "Previous",
    next: "Next",
  },
  meta: {
    home: {
      title: "RigOne — Build apps with AI agents.",
      description: "In Auto mode, RigOne picks an agent and a model for each step. One task, several agents",
    },
    features: {
      title: 'RigOne features: Auto, workflows, review, organizations and Chrome',
      description: 'Auto goals that RigOne verifies itself, visual workflows, review like in an IDE, organizations with shared boards, agents in your Chrome tabs, Linear and Discord triggers, and a signed plugin store.',
      breadcrumb: 'Features',
    },
    docs: {
      title: 'RigOne docs: install, tutorial and every screen',
      description: 'Install RigOne and follow a short tutorial: make an agent, build a workflow, run it and hand a goal to Auto. Plus Score, boards, team projects and costs.',
      breadcrumb: 'Documentation',
    },
    compare: {
      title: 'RigOne vs OpenBot, Orca, Paseo, Superset and more',
      description: 'RigOne compared with OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, the ChatGPT app and Cursor Cloud Agents: what it does, and where another tool fits better.',
      breadcrumb: 'Compare',
    },
    plugins: {
      title: 'RigOne plugins: Lab evaluations and Discord triggers',
      description: 'Parts of RigOne you can turn on or off: Lab compares agent versions on your own cases, and the signed Discord plugin starts a workflow when someone mentions your bot.',
      breadcrumb: 'Plugins',
    },
    changelog: {
      title: 'RigOne changelog: release notes and checksums',
      description: 'Every RigOne release: what changed, what to do when you update, and the checksum of the signed, notarized build.',
      breadcrumb: 'Changelog',
    },
    download: {
      title: 'Download RigOne for macOS: signed build and SHA-256',
      description: 'Download the signed, notarized RigOne app for Apple Silicon Macs, check its SHA-256 and install it. Free, also for work.',
      breadcrumb: 'Download',
    },
    ogImageAlt: 'RigOne — The control room for coding agents. Run them as a team, review every line.',
  },
  common: {
    skipToContent: 'Skip to content',
    homeAria: 'RigOne home',
    primaryNav: 'Main menu',
    footerNav: 'Footer',
    language: 'Language',
    englishOnly: 'This page is written in English.',
    enlarge: 'Open full size',
    actualSize: 'Actual size',
    fitToScreen: 'Fit to window',
  },
  nav: {
    features: 'Features',
    docs: 'Docs',
    compare: 'Compare',
    plugins: 'Plugins',
    faq: 'FAQ',
    changelog: 'Changelog',
    github: 'GitHub',
    issues: 'Report an issue',
    download: 'Download',
  },
  pricing: {
    title: 'Pricing',
    metaTitle: 'RigOne pricing for teams and managed servers',
    lead: 'Start free on your Mac. Add seats for your organization or choose a separate server run by MonoOne.',
    period: 'Billing period',
    month: 'Monthly',
    year: 'Yearly',
    net: 'Prices in EUR, excluding VAT.',
    teamTitle: 'Organization plans',
    teamBody: 'Choose how many people can join.',
    serverTitle: 'Managed servers',
    serverBody: 'A dedicated machine for your organization, billed separately from Team.',
    freeLimit: 'Up to {seats} people in your organization.',
    teamLimit: 'Choose up to {seats} paid seats.',
    specs: '{cpu} vCPU, {ram} GiB RAM, {disk} GiB disk',
    perSeatMonth: 'per seat / month',
    perServerMonth: 'per server / month',
    annualSeat: '{total} per seat, billed yearly',
    annualServer: '{total} per server, billed yearly',
    openApp: 'Open in RigOne',
    download: 'Download RigOne',
    handoff: 'The organization owner continues in RigOne, checks availability and reviews the total before paying with Stripe. Need the Mac app?',
    compare: 'Compare plans',
    plan: 'Plan',
    members: 'Members',
    machine: 'Where agents run',
    separatePlan: 'From your organization plan',
    upTo: 'Up to {seats}',
    ownMachine: 'Your own computer',
    costsTitle: 'What you pay for',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Server Start',
      server_business: 'Server Business',
      server_pro: 'Server Pro',
    },
    costs: [
      { title: 'You pay for AI', body: 'Use Claude Code, Codex, Gemini, Antigravity, OpenCode or engines via ACP. Connect a subscription or an API key, depending on the provider. Local models from Ollama or LM Studio work with compatible engines. The provider bills any AI charges to your account.' },
      { title: 'MonoOne covers the machine', body: 'The server price covers a dedicated machine. MonoOne pays for the infrastructure. We recommend an API key for unattended jobs when the provider supports it.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { question: 'Do I need Team to choose a server?', answer: 'You can choose a server with Free or Team. Team adds seats and the server is a separate subscription.' },
      { question: 'How is VAT calculated?', answer: 'The prices shown exclude VAT. Stripe calculates applicable tax from your billing details and checks EU VAT IDs through VIES. You see the total before paying.' },
      { question: 'Where do I find my invoices?', answer: 'The organization owner can view invoices and download PDFs from the Stripe billing portal in RigOne.' },
      { question: 'How do I cancel?', answer: 'Cancel in RigOne before renewal. You keep access through the end of the paid period. You can cancel Team and the server separately.' },
    ],
  },
  theme: {
    label: 'Theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
  home: {
    titleStrong: 'Hand a task to a team of coding agents.',
    titleSoft: 'RigOne runs the tests. You read every changed line.',
    sub: 'A free Mac app for Claude Code, Codex, OpenCode, Gemini CLI and Antigravity CLI that uses your own plan with each vendor.',
    download: 'Download for macOS',
    version: 'Version {version}',
    facts: 'Free · macOS 13 or later · Apple Silicon · signed and notarized',
    docs: 'Read the docs',
    steps: {
      title: 'One task, start to finish',
      lead: 'In the demo project client-website, the same email can sign up twice. Four real screens and one recording of the app follow the fix. Select a screen to open it full size.',
      label: 'The steps of one task',
      items: {
        goal: {
          title: 'Start the task with a workflow',
          body: 'RigOne picks a saved workflow for the task, and you can change it before you press Run workflow.',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: 'See every step on a canvas',
          body: 'An arrow means “runs after”: after Fix, the tests and a second opinion from Codex run at the same time. Select a step to change what it does.',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne runs the tests, you answer',
          body: 'RigOne runs npm test itself, and a question waits for you while work that does not need the answer goes on.',
          where: 'Plan · Checks',
        },
        review: {
          title: 'Read every changed line',
          body: 'The step shows what it cost. Comment on any line and send your comments to the agent.',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: 'Merge the result when you are ready',
          body: 'Everything the agents changed waits on a branch of its own. Nothing reaches main until you merge it.',
          where: 'Project branches',
        },
      },
      video: {
        alt: 'Recording: on the canvas of Ship a feature, the Fix step is selected, “Add a test that fails before the fix.” is added to what it does, and the card on the canvas shows the new instruction.',
        play: 'Play the recording',
        caption: 'Recording from RigOne {version}, no sound',
      },
    },
    planned: {
      label: 'Planned',
      title: 'Planned, not in version {version}',
      lead: 'We are working on these. None of them is in the app you can download today.',
      items: [
        { title: 'Computers', body: 'Send a task to another Mac in your organization and keep working on yours. The owner of that Mac pays for the models.' },
        { title: 'A server for your team', body: 'RigOne without a window on a server: your own, or one that MonoOne runs for you.' },
        { title: 'Paid plans for teams', body: 'Plans for teams and servers. The app itself stays free, also for work.' },
      ],
    },
    install: {
      title: 'Install it, then check the file',
      lead: 'You need an Apple Silicon Mac with macOS 13 or later, and at least one agent app installed and signed in.',
      steps: [
        'Open the DMG and drag RigOne into Applications.',
        'In Terminal, run shasum -a 256 on the file and compare the result with the SHA-256 on this page.',
        'Open RigOne. Settings → Health check shows which agent apps are ready.',
      ],
      file: 'File',
      checksum: 'SHA-256',
      copy: 'Copy checksum',
      copied: 'Copied',
      copyFailed: 'Could not copy. Select the checksum and copy it by hand.',
      changelog: 'Release notes',
      features: 'See every feature',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: 'Run a workflow, or talk it through first',
        body: 'What every agent said, in order, beside the plan with the question that stopped the run. Choose how many agents may work at once, then press Run workflow.',
        alt: 'The Tasks screen while Ship a feature runs: what each agent said in the stream, three steps done in the plan on the right, and Second opinion asking whether to ship the fix now or add the cleanup first.',
      },
      review: {
        tab: 'Review',
        title: 'A step you can review like a pull request',
        body: 'Every file and line the step changed. Click a line to comment on it; the comments go to the agent as one message that names each file and line.',
        alt: 'The Fix step of Ship a feature: the changed lines of validate.ts and its test, a comment on line 15 asking to strip zero-width spaces, and Send comments to the agent.',
      },
      'review-tools': {
        tab: 'Preview',
        title: 'Preview, versions and the functions it touched',
        body: 'Start the app from the step’s folder and open the preview, go back to an earlier version of its files, and see where each changed function is used.',
        alt: 'The Fix step: two changed functions used in two places each, the app running from the step at a local address with Open preview, and three saved versions of the files.',
      },
      projects: {
        tab: 'Projects',
        title: 'Two projects side by side',
        body: 'Projects open as tabs; put up to three next to each other. Here a run waits for an answer in one project while an Auto goal is written in another.',
        alt: 'Two projects side by side: client-website, where Ship a feature waits for an answer from Second opinion, and docs-site, with a new Auto task being written.',
      },
      'agent-detail': {
        tab: 'Agents',
        title: 'The whole role on one screen',
        body: 'Its instructions, the agent app — Claude Code, Codex, OpenCode or Gemini CLI — with its model and effort, whether it may change files or reach the web, and when it gives up.',
        alt: 'The agent Builder opened read-only: its instructions, Claude Code with its model and effort, what it may change and reach, and its skills and connections, with Share, Evaluate, Duplicate, Delete and Edit.',
      },
      canvas: {
        tab: 'Canvas',
        title: 'A workflow you can see',
        body: 'Steps on a canvas, joined by arrows that mean “runs after”. After Fix, the tests and a second opinion from the other vendor run at the same time.',
        alt: 'The canvas of Ship a feature: Reproduce, then Fix, then Tests pass and Second opinion side by side.',
      },
      project: {
        tab: 'Overview',
        title: 'The whole project on one page',
        body: 'A summary first — the figures and what needs your attention — then a tab each for Score, Repository, Agents, Workflows, Playbook and Automation.',
        alt: 'Overview of client-website on the Summary tab: a score of 78, four agents, three workflows, nine Playbook items, no changes and two triggers, and two new lessons under Needs your attention.',
      },
      knowledge: {
        tab: 'Playbook',
        title: 'What your agents know, approved by you',
        body: 'Notes an agent suggests wait in Playbook for your Keep or Discard. Approved notes go into every prompt; skills are used when they fit the work.',
        alt: 'The Playbook screen: Health in good shape, a tab for each kind of knowledge, and two suggested notes waiting for Keep or Discard.',
      },
      settings: {
        tab: 'Settings',
        title: 'Settings in a window of its own',
        body: 'Categories for work, projects, agents, your account and the app, with a Health check that says what works and a Storage page that breaks down the disk RigOne uses and cleans it up in one place. Choose light, dark or following macOS, how much of the desktop shows through, and an accent colour.',
        alt: 'Settings → Appearance: the app language, System, Light or Dark, window transparency, the accent colours and the conversation view.',
      },
      'run-panel': {
        tab: 'Auto',
        title: 'A goal, split into parts you can follow',
        body: 'The Lead asks only what it must; Agents & work shows every part of the goal under Needs attention, In progress, Up next and Finished, with what it does now and how long is left.',
        alt: 'An Auto goal, Export invoices as CSV: the Lead asking which date format the CSV should use, and Agents & work on the right with five parts, one in progress opened on its scope and Open workflow.',
      },
      'boards': {
        tab: 'Boards',
        title: 'Plan the work, then hand it to agents',
        body: 'Epics, features, user stories, tasks and bugs on a board your team shares. Every card shows what its work cost, and a feature adds up everything under it.',
        alt: 'A sprint board, Product roadmap: Sprint 12 with its dates, days left and progress, and columns of epics, features, stories, tasks and bugs, each card with its kind, its ID and what it cost.',
      },
      score: {
        tab: 'Score',
        title: 'How easily agents find their way',
        body: 'An agent reads the project and rates it out of 100 on the criteria that matter here, weakest first. Each comes with recommendations and a button that starts a task to fix it.',
        alt: 'The Score tab of the Overview: 78 out of 100, Agents find their way, with a few rough spots, and six criteria with the weakest, Fast test feedback, open on its finding and two recommendations.',
      },
      'analytics': {
        tab: 'Analytics',
        title: 'See where the money and tokens go',
        body: 'Spend, tokens, tasks and agent time for 7, 30 or 90 days, per day, and split by app, model, effort, person and project, with the most expensive tasks first.',
        alt: 'The Analytics screen over 30 days: Spent, Tokens, Tasks and Agent time, spend per day, usage per app, model, effort, person and project, and tasks by spend.',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'A Linear issue starts a run',
        body: 'Pick the workflow, the workspace and how often to check. One issue starts one run, even after a restart.',
        alt: 'Triggers › Edit Linear trigger: the Linear connector, the environment variable with Test connection, an issue assigned to you, the workspace, Check every and the workflow.',
      },
      'lab': {
        tab: 'Lab',
        title: 'Measure a change on your own cases',
        body: 'Run the same cases in columns that differ in one thing, such as the model, and see what passed.',
        alt: 'The Lab set Scout on sign-up bugs: cases in two columns, Scout today and Scout with Opus, with passed and did-not-pass marks, and What did not pass with Propose a fix.',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: 'Your Mac, from your phone',
        body: 'Pair a phone or tablet with a code, choose View and control or View only, and pick which projects it may reach.',
        alt: 'Settings → Remote access: Allow remote access on and connected, a paired phone with View and control and Revoke, Add a phone or tablet, and the projects available remotely.',
      },
      'tutorial-ready': {
        tab: 'Run',
        title: 'A workflow ready to run',
        body: 'RigOne picks a saved workflow for the task; the plan shows each step and the step it runs after.',
        alt: 'Ship a feature ready to run in client-website: the note that RigOne picked this workflow, the plan with four waiting steps, each naming the step it runs after, and Run workflow with Agents 3.',
      },
      'task-spend': {
        tab: 'Spend',
        title: 'What a task cost',
        body: 'Spent on this task counts every agent turn of the task, including the workflows it started.',
        alt: 'Ship a feature while it runs, with Spent on this task open over the stream: $0.6000 from two agent turns, 231k tokens, 82% from cache and 4 minutes of agent time.',
      },
      'github-panel': {
        tab: 'Branches',
        title: 'Where the result waits',
        body: 'Project branches lists main and the branches your runs left their changes on.',
        alt: 'The client-website window with Project branches open at the bottom of the side panel: main and rig-one/ship-a-feature/fix, the branch of the Fix step of Ship a feature, in the copy fix-4c1e.',
      },
    },
  },
  honest: {
    title: 'Failures are product failures, not terminal noise',
    lead: 'What RigOne refuses to do quietly.',
    items: {
      scopes: { title: 'Two steps that changed one file differently', body: 'stop the step after them, and both copies are kept.' },
      cancel: { title: 'Cancellation', body: 'ends the whole process group and then verifies that it is dead.' },
      timeouts: { title: 'Timeouts', body: 'go through the same supervised shutdown as cancellation.' },
      secrets: { title: 'Prompts and secrets', body: 'go through stdin, never command-line arguments.' },
      env: { title: 'Child environments', body: 'are rebuilt from an explicit allowlist, unless YOLO mode gives agents your full access.' },
      unknown: { title: 'Unknown vendor events', body: 'are recorded and ignored instead of crashing the run.' },
      green: { title: 'A green exit code', body: 'without proof that tests ran is not accepted as a green check.' },
      files: { title: 'Files are the source of truth;', body: 'the SQLite index can be deleted and rebuilt.' },
    },
  },
  features: {
    title: 'An IDE for coding agents, in one window',
    lead: 'RigOne builds, runs, reviews and records the work of coding agents. Here is what each part does today.',
    groupsLabel: 'Feature groups',
    groups: {
      auto: {
        title: 'Auto',
        lead: 'Give the Lead a goal in one sentence. RigOne decides when the work is verified.',
        planned: [],
      },
      workflows: {
        title: 'Workflows and runs',
        lead: 'Lay out the steps once, run them again, and read every run.',
        planned: [],
      },
      review: {
        title: 'Review and results',
        lead: 'Read what changed before anything reaches your branch.',
        planned: [],
      },
      project: {
        title: 'Your project',
        lead: 'Agents, knowledge, tests on your own code and what it all cost, kept with the project.',
        planned: [],
      },
      organization: {
        title: 'Organization',
        lead: 'Share a project, its boards and its setup with the people you work with.',
        planned: [
          { title: 'Computers', body: 'Send a task to another Mac in your organization and keep working on yours. The owner of that Mac pays for the models.' },
          { title: 'A server for your team', body: 'RigOne without a window on a server: your own, or one that MonoOne runs for you.' },
          { title: 'Paid plans for teams', body: 'Plans for teams and servers. The app itself stays free, also for work.' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: 'Let agents work in the browser tabs you choose.',
        planned: [
          { title: 'Chat in the Chrome panel', body: 'Talk to your agents from the RigOne panel in Chrome, with the tab you are on as context.' },
        ],
      },
      channels: {
        title: 'Channels and your phone',
        lead: 'Start work from Linear or Discord, and follow it from your phone.',
        planned: [
          { title: 'More messaging channels', body: 'Email, Slack, Telegram and WhatsApp as places where work starts and answers come back, as Discord does today.' },
        ],
      },
      plugins: {
        title: 'Plugins',
        lead: 'Install only the parts you use.',
        planned: [
          { title: 'Plugins from other publishers', body: 'Plugins from verified publishers beside the ones from MonoOne, and templates for agents, teams, skills and workflows.' },
        ],
      },
    },
    items: {
      canvas: {
        title: 'Visual workflows',
        body: 'Build a workflow on a canvas and save it as a graph you can run again. A step can be an agent, a check or a checkpoint where you decide.',
        points: [
          'An arrow means “runs after” — order comes from the graph',
          'Loops, conditional paths and retries with a limit',
          'A step with several arrows in reads every handoff it receives',
          'Run several copies of one step (×3) when you want more than one take',
        ],
      },
      parallel: {
        title: 'Real parallel runs',
        body: 'Independent branches overlap in time instead of taking turns behind a single worker.',
        points: [
          'Choose how many agents may work at once',
          'An optional warning when a run reaches an amount you set',
          'Models and effort levels are checked against your installed agent app before any step starts',
          'Plan limits of each signed-in agent app at the bottom of the side panel',
        ],
      },
      run: {
        title: 'A run you can read',
        body: 'What every agent said, in order, with the question that stopped the run pinned where you will answer it. The plan beside it names the step each card waits for.',
        points: [
          'Questions, spawned commands, output and spend stay together',
          'Outcomes say what happened: done, failed, stopped or not run',
          'A lead agent can talk things through with you — only /run starts work',
          'The model, and a choice of Auto, Plan first or One agent, sit under the message field',
          'What the task has spent so far, beside the model; click it for tokens and a split per agent',
          'Each reply shows the model and effort that wrote it',
          'Add files, photos or folders with the plus button, or drop them onto the conversation',
          'Enter always takes your message; while the Lead is busy it waits, in order, until it is delivered',
          'Mention one of your saved project agents in a message to call it; it runs with its own settings',
          'History finds and reopens past conversations of the project; a new one gets a clear title after its first reply',
        ],
      },
      review: {
        title: 'Review a step like in an IDE',
        body: 'Open a step and read what it changed as files, hunks and lines. A comment on a line goes back to the agent that wrote it, and a finished step carries on in its own folder.',
        points: [
          'Click a line, write a comment, then Send comments to the agent',
          'Comments become one message that names every file and line',
          'Open a changed file at its line in your editor',
          'Steps that clash: the result names the step left out and the files it clashed on',
          'What the step cost, next to its status',
        ],
      },
      preview: {
        title: 'Try the change before you take it',
        body: 'Start the app from the step’s own folder and look at it, see which functions changed and where they are used, and go back to any version of the files.',
        points: [
          'RigOne starts your command with a free port in PORT',
          'Open preview in a window of its own, or in your browser',
          'A saved version after every turn; going back keeps the current one too',
          'Changed functions and types, each with the places that use it',
        ],
      },
      projects: {
        title: 'Several projects at once',
        body: 'Open each project as a tab and show up to three side by side, each with its own tasks, runs and questions. Work keeps going in every one of them.',
        points: [
          'A tab shows whether its project is working or waiting for you',
          '⌘⌥\\ opens the next project beside the one you are in',
          'Tabs and panes come back after a restart',
          'Drag a tab onto another to show both in one split tab; a colour tile tells projects apart',
          'Experimental task windows: up to ten tasks from any project on one screen, split, moved and resized from the keyboard',
        ],
      },
      auto: {
        title: 'From one sentence to a verified result',
        body: 'Give the Lead a goal. Auto picks the roles and skills it needs, builds ordinary workflows for each part and keeps going until checks and reviews prove the work. RigOne decides when a goal is verified, not the Lead.',
        points: [
          'Every decision that waits for you sits in one list: Needs you',
          'Profiles from Low to Ultra decide how strong the models Auto gives each kind of step may be',
          'One final check per repository before delivery, and a test that already passed is not run again',
          'When an agent app runs out of usage mid-step, the step carries on in another app you allowed, with the work so far',
          'Write “approve everything” and nothing in that goal waits for your approval again',
          'Pause Auto and Resume; up to three goals work in one folder at a time',
          'YOLO mode gives agents full access for the whole conversation; Settings → Auto sets the default',
          'Goals resume on their own after a restart or an update; quitting says how much running work it would cut off',
        ],
      },
      plans: {
        title: 'Review the plan before it runs',
        body: 'Before Auto starts, an agent can write the plan as an interactive page beside the conversation. Select text, comment and send your notes back, then build the agreed plan in Auto or break it into tasks.',
        points: [
          'Comments stay on the text you selected, and their count stays in sync',
          'Build the plan in Auto, or turn it into tasks',
          'An Auto plan opens as one workflow with a start and an end, each part in its own colour',
          'Click a part to zoom to its steps; Show everything returns to the whole plan',
        ],
      },
      design: {
        title: 'Review a screen while the agent changes it',
        body: 'When a part changes the interface, Needs you shows Design review. It opens on the agent’s screenshots, taken signed in with realistic data. Pin comments, and the same agent fixes them while the review stays open.',
        points: [
          'Projects with a web page can switch to Live and pick an element on the running app',
          'New screenshots replace the old ones; before and after are kept',
          'The review says what changed and where to look in the app',
          'Approve design ends that design; checks run on the approved version',
        ],
      },
      agents: {
        title: 'Reusable agents',
        body: 'Define a role once and reuse it in every workflow. The whole role — its words, its model, its file access — is on screen when you open it.',
        points: [
          'Claude Code, Codex, OpenCode or Gemini CLI, with model, effort, timeout and web access',
          'File access from “look only” upwards',
          'Tool servers (connections) and skills picked from what the project has',
          'Choose which of your own plugins and MCP servers a role gets: all, some or none',
          'A model gateway of your own, or a local model through Ollama',
          'Import a setup from another project without copying secrets or history',
        ],
      },
      knowledge: {
        title: 'Project-scoped knowledge',
        body: 'Notes and skills live on disk with the project. A note an agent suggests waits in Playbook and reaches a future prompt only after you approve it.',
        points: [
          'Notes go into every prompt; skills are used when they fit the work',
          'Skills lists what the project’s .claude/skills and .agents/skills give its agents',
          'Materials: named sets of text, Markdown, images and PDFs for the steps that need them',
          'See which materials a run actually used',
          'Health says how much every prompt carries and flags knowledge that is too big, out of date or unused',
        ],
      },
      checks: {
        title: 'Checks RigOne runs itself',
        body: 'When a step finishes, RigOne runs the checks — it does not ask the agent whether it worked. What the agent said, what the checks found and what you approved are never confused.',
        points: [
          '“Nothing ran” is its own outcome, never a pass',
          'A review by another vendor reads the work; in Auto a failed review sends it back for repair',
          'The same error twice stops the retries',
          'A red check runs again on the code without the change, to tell old failures from new ones',
          'Flaky tests outside the change pass with a warning that names them',
          'An acceptance criterion can name the test that proves it',
        ],
      },
      branches: {
        title: 'Changes wait on their own branch',
        body: 'Each step works in its own copy of your code, so agents cannot trip over each other. When the run ends, the work waits on a branch in your project.',
        points: [
          'Nothing is pushed unless you let Auto push and open a pull request',
          'Nothing reaches your own branch until you take it',
          'A real conflict names the branches where the work is kept',
        ],
      },
      boards: {
        title: 'Shared boards for people and agents',
        body: 'Plan epics, features, user stories, tasks and bugs on a Kanban or sprint board. Start an item as a workflow or an Auto goal on this Mac; its progress, the agents’ replies and its cost show for everyone.',
        points: [
          'Items nest: epics hold features, features hold stories, stories hold tasks and bugs',
          'Every card shows its cost and tokens, and a story, feature or epic adds up everything under it',
          'Sprints with a compact header, a backlog grouped by sprint, your own columns and a template for each kind',
          'Filter by person or kind; a conversation can put its work on a board, with a short title and acceptance criteria',
          'Everyone in an organization sees every board, project and library item it owns',
          'Organizations share skills, agent roles and workflows through a library; update a shared item to a new version from the share dialog',
          'Needs a MonoOne account, as Remote access does',
        ],
      },
      analytics: {
        title: 'Know what every task cost',
        body: 'RigOne counts what your agents spend as they work. Each task shows its spend beside the model, and Analytics adds it up over the period you choose.',
        points: [
          'Spent, tokens, tasks and agent time for 7, 30 or 90 days, all time or your own dates',
          'Spend per day, and agent turns per app, model, effort, person and project',
          'Every task by spend, most expensive first',
          'How much was read from cache, and what agents wrote',
          'Worked out on your Mac from your own runs; nothing is sent anywhere',
        ],
      },
      triggers: {
        title: 'Triggers and recovery',
        body: 'Start a workflow when a Linear issue is assigned to you, checked every 1, 5, 15 or 60 minutes, or when someone mentions your bot in a Discord channel. Interrupted work is recovered through the same start path, not a second engine.',
        points: [
          'One issue starts one run, even after a restart',
          'Keys are read from an environment variable, never stored in the trigger',
          'Deleting a trigger cancels what was waiting, visibly',
          'A disabled trigger shows how many issues wait and lets you discard them',
        ],
      },
      lab: {
        title: 'Try an agent on your own code',
        body: 'Pick an agent, a workflow or a skill and RigOne drafts test cases from your project, so you can see whether a change made the work better.',
        points: [
          'Cases come from your code, not a generic benchmark',
          'Compare an agent before and after you edit it',
          'Sets for agents, workflows and skills, in tabs, each open on its own page',
          'Pick the agent that writes the cases and the fixes',
        ],
      },
      rig: {
        title: 'One page for the whole project',
        body: 'Who works in this project, how, what they know and how easily agents find their way. The summary says what needs your attention; tabs hold Score, Repository, Agents, Workflows, Playbook and Automation.',
        points: [
          'Score: an agent reads the project and rates it out of 100, weakest areas first, each with recommendations and a button that starts a fix',
          'Repository facts first: branch, changes, branches, size on disk and workspaces',
          'Open the project in your editor from the overview',
          'Generate project setup drafts agents and workflows from the repository; nothing changes until you choose Apply setup',
          'A workflow that needs a change says so, with Fix where RigOne can do it',
          'New lessons from runs wait here for Keep or Discard',
          'Rename or remove a project from the project menu',
        ],
      },
      remote: {
        title: 'Your runs, from your phone',
        body: 'Pair a phone or tablet with a code and follow your work from anywhere. Each project opens on its Lead conversation: answer what the Lead passes on to you, start an Auto goal, message the Lead or stop work.',
        points: [
          'Every action you send says where it stands: waiting for the Mac, accepted, applied or refused',
          'A page says whether what it shows is confirmed by your Mac',
          'Face ID or Touch ID is always on',
          'Writing outside a copy and full Auto access are approved only on the Mac',
          'Choose which projects are available, and revoke a device at any time',
          'Needs a MonoOne account, as Boards does',
        ],
      },
      evidence: {
        title: 'Evidence that outlives the terminal',
        body: 'Every run leaves a folder you can open: what each step handed over, the full answers, logs and a results file.',
        points: [
          'Run receipts and full attachments for long answers',
          'Proof that cancelled processes are really gone',
          'A diagnostic bundle you can copy in one click',
        ],
      },
      organization: {
        title: 'Organizations and team projects',
        body: 'Create an organization, invite people by email and connect a folder to one of its projects. Its boards, projects and shared library items are then the same for everyone in it.',
        points: [
          'People are Owner, Admin or Member; an invitation joins as a Member',
          'A folder stays private until you connect it, and where it lives on your Mac is never shared',
          'Share skills, agent roles, materials, workflows and connection definitions with a project, the organization or selected people',
          'Review files shows exactly what leaves your Mac: your home folder becomes ~ and text that looks like a secret is removed',
          'Shared items have versions: a change waits for approval before it is published',
          'Needs a MonoOne account; a private folder works without one',
        ],
      },
      chrome: {
        title: 'Agents in your Chrome',
        body: 'Connect Chrome in Settings → Chrome, then share one tab, a tab group or every tab of a Chrome profile you use for work. Agents act in the tabs you share, with your own sign-ins.',
        points: [
          'Choose which team or piece of work may use a shared tab',
          'Tabs you open later are not shared',
          'The RigOne panel in Chrome shows the connection, requests, shared tabs and what agents are doing',
          'Stop sharing from Chrome or take a tab back in RigOne at any time',
          'When the result of an action is uncertain, RigOne hands the tab back to you and does not repeat it',
          'One tab needs no access to all sites; a tab group or a whole profile does',
          'The RigOne extension for Chrome is installed separately; with the standalone Gemini CLI it is not verified yet',
        ],
      },
      store: {
        title: 'A store of signed plugins',
        body: 'Settings → Plugins works like a store, with Installed and Store tabs and search. Lab comes installed; Discord is in the store.',
        points: [
          'Each plugin has its own page: its author, what it needs, screenshots, and Install or Uninstall',
          'Packages are signed, and RigOne refuses anything else',
          'A plugin can have its own settings, give agents tools and feed triggers; its keys stay in its own process',
          'Turning a plugin off never deletes its files',
          'The change works after RigOne restarts',
        ],
      },
    },
    chromePrivacy: 'Privacy policy of RigOne for Chrome',
    storeLink: 'See every plugin',
  },
  plugins: {
    title: 'Install only what you use',
    lead: 'RigOne does one thing by default: you lay out a graph of agents and run it. Everything else is a plugin you can turn off, and turning one off never deletes its files.',
    howTo: 'Install a plugin from the store in Settings, Plugins. Packages are signed, and RigOne refuses anything else. The change works after RigOne restarts.',
    status: { included: 'Included', store: 'In the store', soon: 'Coming soon' },
    items: {
      lab: {
        title: 'Lab',
        body: 'Try agents on a set of your own cases and compare how each version does before you trust it with real work.',
        points: [
        'Sets of cases kept in your project',
        'Side-by-side results for each version',
        'Installed by default',
        ],
      },
      discord: {
        title: 'Discord',
        body: 'Mention your bot in a Discord channel and RigOne starts the workflow you chose, with the message as the task.',
        points: [
        'A signed package from the store, with its own page and settings',
        'Asks for the channel and the variable that holds the bot token, and tests the connection',
        'Starts only when the bot is mentioned, never from its own messages',
        'Agents in the run can reply in Discord',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne and OpenBot compared',
    lead: 'OpenBot, Orca, Paseo and the others are good at keeping many agents busy. RigOne is built for what comes next: a saved workflow that passes work between vendors, and checks that RigOne runs itself before anything counts as done.',
    actions: { table: 'Compare row by row' },
    strengths: {
      title: 'What sets RigOne apart',
      lead: 'We compare features described in each product’s public documentation.',
      items: [
        {
          title: 'Workflows you build once and run again',
          body: 'Draw the steps on a canvas: agents, checks, and checkpoints where you decide. Loops, conditions and retries with a limit are part of the graph, so the next run follows the same path.',
          others: 'Elsewhere: OpenBot also saves visual workflows with conditions, loops and approvals, but has no step that runs your commands. Orca has task graphs only in an experimental command-line mode.',
        },
        {
          title: 'Done means checked, not claimed',
          body: 'When a step finishes, RigOne runs the checks itself. What the agent said, what the checks found and what you approved stay apart, and “nothing ran” is never a pass.',
          others: 'Elsewhere: CI status after the fact, or the agent testing its own work.',
        },
        {
          title: 'Several vendors in one run, at a pace you set',
          body: 'Let Claude Code write, Codex review and OpenCode test, each handing its work to the next in one run. Choose how many agents work at once, and get a warning when a run reaches an amount you set.',
          others: 'Elsewhere: often agents side by side, one per workspace. Paseo and OpenBot also pass work between vendors, and OpenBot can also limit how many threads run at once.',
        },
      ],
    },
    extras: {
      title: 'Also in the box',
      items: [
        { title: 'Free, signed and notarized', body: 'Free to download and use. Signed with Apple Developer ID and notarized by Apple. Runs use your own agent plans.' },
        { title: 'Results wait for you', body: 'Steps work in their own copy of the code, and the result waits on a branch until you take it. Auto can also push its own branch and open a pull request.' },
        { title: 'Review a step like in an IDE', body: 'Comment on a changed line and the comment goes back to the agent that wrote it.' },
        { title: 'Evidence after every run', body: 'A folder with what each step handed over, the full answers, logs and a results file.' },
      ],
    },
    verdicts: { ahead: 'RigOne ahead', level: 'About level', behind: 'RigOne behind' },
    losses: {
      title: 'When another tool may fit you better',
      lead: 'RigOne is narrower than some of these tools. This is what it does not do today, so you can choose knowing it.',
      items: [
        { title: 'Mac only, Apple Silicon only', body: 'OpenBot, Orca, Paseo, Nimbalyst and the ChatGPT app also run on Windows and Linux. OpenBot and Orca support Intel Macs too.' },
        { title: 'When the source becomes closed', body: 'RigOne is free, including at work. Every release before the first one that requires acceptance on a license screen remains under AGPL-3.0. Starting with that release, the EULA applies and the source is closed. Orca and Nimbalyst are MIT, Paseo is Apache 2.0, and OpenBot publishes its code under a noncommercial license.' },
        { title: 'Fewer agents', body: 'Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI and agents that speak ACP. OpenBot, Orca, Paseo and Superset run or list many more.' },
        { title: 'No editor or terminal inside', body: 'RigOne opens the file in your own editor. Orca, Paseo and Nimbalyst have both built in; OpenBot and most others have a terminal.' },
        { title: 'Pull requests mainly through Auto', body: 'Work waits on a local branch; Auto can push its own branch and open a pull request. An ordinary run has no button for it. Orca, Paseo, Superset, Conductor and Cursor open pull requests from any task, and several merge them.' },
        { title: 'Few triggers, only while open', body: 'A Linear issue, a repeat interval from one minute to five hours, or a Discord mention with its plugin can start a workflow, while RigOne is open. OpenBot, Paseo and Cursor also run at set times or start from GitHub and Slack, and OpenBot can do it on a server.' },
        { title: 'Phone access through a web page', body: 'It needs a MonoOne account. Paseo has iOS and Android apps without an account; OpenBot, Nimbalyst, ChatGPT and Cursor have apps too.' },
        { title: 'A spend warning, not a limit', body: 'RigOne shows what every task cost and warns when a run reaches an amount, but does not stop it. Cursor stops at a spend limit.' },
      ],
    },
    table: {
      title: 'Row by row',
      lead: 'Hide products you do not care about, or show only the rows where RigOne is ahead or behind.',
      caption: 'RigOne compared with OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, the ChatGPT app and Cursor Cloud Agents',
      capability: 'Capability',
      products: 'Products',
      rows: 'Rows',
      all: 'All',
      note: 'Each row compares RigOne with the strongest of the other eight. It counts as ahead only when no other product documents the same thing; “Not stated” is not counted as a no.',
    },
    labels: { yes: 'Yes', partial: 'Partly', no: 'No', unknown: 'Not stated' },
    notStated: 'Not stated publicly',
    groups: {
      where: 'Where it runs',
      agents: 'Agents',
      workflows: 'Workflows and runs',
      verify: 'Verification',
      review: 'Review and tools',
      team: 'Teams and integrations',
      cost: 'Cost',
    },
    rows: {
      platforms: {
        criterion: 'Platforms',
        cells: ['macOS 13+, Apple Silicon only', 'macOS, Windows, Linux; also server and Docker', 'macOS, Windows, Linux', 'macOS, Windows, Linux, web', 'macOS; Linux experimental', 'macOS', 'macOS, Windows, Linux', 'macOS, Windows; Linux preview', 'Cloud; desktop, web and phone'],
      },
      local: {
        criterion: 'Works on your own machine and folder',
        cells: ['', 'Each agent has its own folder. You can add others, or work on a server', 'Also over SSH and on cloud VMs', 'Or a daemon on any machine', 'Cloud workspaces on Team', 'Cloud workspaces on Pro', '', 'Plus cloud chats', 'Cloud VMs, or your own machine'],
      },
      remote: {
        criterion: 'Follow and steer from a phone',
        cells: ['A web page; needs an account', 'iPhone and Android apps and web; needs an account', 'iOS and Android companion, beta', 'iOS, Android and web; no account', 'iOS app on Pro', 'Mobile app on Pro', 'iOS app', 'ChatGPT iOS app', 'Web, iOS and Android'],
      },
      source: {
        criterion: 'Open source',
        cells: ['Free. AGPL-3.0 for every release before the first one with an acceptance screen. EULA and closed source from that release on', 'Source-available, PolyForm Noncommercial', 'MIT', 'Apache 2.0', 'Source-available, Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: 'Agents it can run',
        cells: ['Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI and ACP agents; local models through Ollama', 'Claude, Codex, Grok, OpenCode, Gemini, Cursor and more, plus ACP; Ollama, LM Studio', 'Any CLI agent; about 30 listed', '7 built in, 30+ through ACP', '21 listed, plus any CLI agent', 'Claude Code, Codex, Cursor, OpenCode', 'Claude Code, Codex; OpenCode and Copilot in alpha', 'Codex only', 'Cursor’s own agent'],
      },
      mix: {
        criterion: 'Different vendors hand work to each other',
        cells: ['Steps by different vendors in one run', 'Agents of different vendors message and delegate to each other', 'One prompt to several agents; per worker in experimental orchestration', 'Agents start and message agents of other vendors', 'Side by side in one workspace', 'Several per workspace, one per chat tab', 'Parallel sessions, one agent each', '', ''],
      },
      graph: {
        criterion: 'Saved multi-step workflow you run again',
        cells: ['Visual graph with loops, conditions and retries', 'Visual workflows with conditions, loops and approval steps', 'Task graphs in experimental CLI orchestration', 'An agent orchestrates from a prompt; nothing saved', 'Presets and setup scripts', 'Setup, run and archive scripts', 'Slash commands and skills', 'Scheduled tasks and setup scripts', 'An automation runs one agent'],
      },
      triggers: {
        criterion: 'Runs on a schedule or an event',
        cells: ['Linear issues, every 1 min to 5 h, Discord by plugin; only while the app is open', 'Schedules, webhooks, GitHub, Slack, Discord, Telegram', 'Schedules, with a check before each run', 'Schedules; GitHub, Slack and Discord mentions in beta', 'Automations on Pro', '', '', 'Scheduled tasks; Linear and Slack start cloud chats', 'Schedules and events from GitHub, Slack, Linear and more'],
      },
      concurrency: {
        criterion: 'Limit on agents working at once',
        cells: ['Set per run', 'A limit on threads running at once', '', '', '', '', '', '', 'As many in parallel as you want'],
      },
      spend: {
        criterion: 'Spend warning or limit',
        cells: ['Spend per task and board item, Analytics, a warning per run; no limit on a run', 'Estimated cost by model, agent and day', 'Rate-limit warnings, estimated cost', 'Quotas and balances', '', '', '', 'Plan limits, extra credits', 'A spend limit'],
      },
      checks: {
        criterion: 'Checks run by the tool, apart from the agent’s claim',
        cells: ['“Nothing ran” is never a pass', 'A script before scheduled routines; approval steps in workflows', 'Shows CI status; a check before scheduled runs', 'Runs named scripts; shows pull-request checks', '', 'Shows CI and pull-request checks', '', '', 'The agent tests its own work and sends video'],
      },
      review: {
        criterion: 'Line-by-line review with comments to the agent',
        cells: ['Comments go back to the agent that wrote the line', 'Diffs in chat; line comments not stated', 'Comments go back to the agent', 'Diff review; line comments not stated', 'Comment, edit and commit', 'Diff viewer', 'Inline diffs, pull-request review', 'Line comments, stage and revert', 'Review the pull request'],
      },
      preview: {
        criterion: 'Preview the app',
        cells: ['Starts your app on a free port', 'Built-in browser the agents control', 'Built-in browser with a design mode', 'Built-in browser', 'Browser pane', '', 'Browser pane', 'Browser and computer use', 'Screenshots, video, remote desktop'],
      },
      editor: {
        criterion: 'Built-in code editor',
        cells: ['Opens your own editor at the line', 'Read-only file preview', 'VS Code-style editor', 'File editing', 'Hands off to your IDE', '', 'Code and visual editors', '', 'The Cursor editor'],
      },
      terminal: {
        criterion: 'Built-in terminal',
        cells: ['Agent output as a log, no shell', 'Terminal in a side panel', 'GPU-accelerated terminals', 'Split-pane terminals', 'Tabs, splits, kept sessions', 'One per workspace', '', '', 'Remote desktop of the VM'],
      },
      prs: {
        criterion: 'Open and merge pull requests',
        cells: ['Auto pushes its own branch and can open one; otherwise a local branch', 'Agents use git and gh; workflows comment on and review them', 'Open, merge, auto-merge', 'GitHub, GitLab, Gitea and more', 'Agents open them with gh', 'Open, merge and archive', 'Pull-request review', 'Commit and push', 'Merge-ready pull requests'],
      },
      trackers: {
        criterion: 'Issue trackers and chat',
        cells: ['Linear and Discord, as triggers', 'GitHub, Slack, Discord, Telegram, WhatsApp; Linear and Jira as apps', 'GitHub, GitLab, Linear, Jira', 'GitHub issues; Slack and Discord through Hub', 'Linear and Slack on Pro', 'Linear and GitHub issues', 'Through MCP servers', 'Linear, Slack, GitHub', 'Linear, GitHub, Slack, Bitbucket'],
      },
      boards: {
        criterion: 'Shared task board',
        cells: ['Epics to bugs, sprints, cost per item, organization boards; needs an account', 'Shared channels, and a thread list that shows what needs you', 'Jira boards inside the app', 'Through plugins', '', 'Multiplayer on Pro', 'Session kanban, task tracker, team wiki', '', ''],
      },
      price: {
        criterion: 'Price',
        cells: ['Free; uses your own agent plans', 'Free for personal use; billed monthly: work license from €10 a month, server from €30', 'Free; Enterprise on request', 'Free; Hub Pro $15 per seat a month', 'Free; Pro $20, Team $60 per user a month', 'Free; Pro $50 a month, Teams $60 per user', 'Free; team wiki $20 per user, free in beta', 'In every ChatGPT plan, Free included', 'A Cursor plan; usage at model rates'],
      },
    },
    picks: {
      title: 'Which one to pick',
      lead: 'Each of these is a good tool. This is when we would choose each one.',
      rigone: 'Pick RigOne when the work is a sequence of steps you run again, with checks the tool runs itself, on a Mac.',
      website: 'Website',
    },
    products: {
      openbot: { kind: 'Desktop app and server, source-available', pick: 'Pick OpenBot for persistent agents on macOS, Windows, Linux or a server, with phone apps and chat channels such as Slack and WhatsApp. Using it at work needs a paid license.' },
      orca: { kind: 'Desktop app, MIT', pick: 'Pick Orca for the widest agent support, Windows and Linux, a built-in editor and terminal, and pull requests merged from the app.' },
      paseo: { kind: 'Desktop, phone and web, Apache 2.0', pick: 'Pick Paseo to steer agents from native phone apps or the web without an account, run them on any machine, and keep everything open source.' },
      superset: { kind: 'Desktop app, source-available', pick: 'Pick Superset to run many different command-line agents in worktrees, with a CLI, an SDK and an MCP server around them.' },
      conductor: { kind: 'Mac app', pick: 'Pick Conductor for a polished Mac app with checks, pull requests and merging in one place, and multiplayer on Pro.' },
      nimbalyst: { kind: 'Desktop app, MIT', pick: 'Pick Nimbalyst for visual editors for Markdown, diagrams and mockups beside your agent sessions, on any desktop.' },
      chatgpt: { kind: 'Codex in the ChatGPT desktop app', pick: 'Pick the ChatGPT app if you already use Codex: it comes with every ChatGPT plan, with computer use and control from your phone.' },
      cursor: { kind: 'Cloud agents in Cursor', pick: 'Pick Cursor Cloud Agents for agents in cloud VMs that start from GitHub, Slack or Linear events and send back video of their work.' },
    },
    footnoteHtml: 'From each product’s public documentation, README and pricing, checked in October 2026; OpenBot (version 0.88.0, its source too) in December 2026. These products ship every week, so some rows will age. Found a mistake? <a href="{issues}">Tell us</a>.',
  },
  faq: {
    title: 'Questions people ask',
    leadHtml: 'More in the <a href="{docs}">documentation</a>. Something missing? <a href="{issues}">Open an issue</a>.',
    items: [
      {
        question: 'What do I need to run RigOne?',
        answer: 'A Mac with Apple Silicon and macOS 13 or later, and at least one agent app installed and signed in: Claude Code, Codex, OpenCode, Gemini CLI or Antigravity CLI.',
      },
      {
        question: 'Does RigOne send my code anywhere?',
        answer: 'RigOne itself runs on your Mac and works in your folder. The agents you start, such as Claude Code, Codex, OpenCode, Gemini CLI or Antigravity CLI, send the code they read to their providers exactly as they would if you ran them in a terminal. Boards, organizations and Remote access are the only parts that need an account; board tasks and comments are kept on the MonoOne server, so everyone with access sees the same board.',
      },
      {
        question: 'How much does RigOne cost and which license applies?',
        answer: 'RigOne is free to download and use. Runs use your own plan with Claude Code, Codex, OpenCode, Gemini CLI or Antigravity CLI. RigOne shows what each task spent and can warn you when a run reaches an amount you set. Every release before the first one that requires you to accept the license agreement (EULA) on a screen at first launch remains under AGPL-3.0. The EULA applies starting with that release.',
      },
      {
        question: 'Is RigOne an IDE?',
        answer: 'It is an IDE for agent work. You plan, run and review there: every changed line of a step, comments that go back to its agent, saved versions, a preview of the app and several projects side by side. When you want to type code yourself, RigOne opens the file at its line in your own editor.',
      },
      {
        question: 'How do I see what my agents cost?',
        answer: 'Every task shows what it has spent beside the model; click it for tokens, cache use, agent time and a split per agent. Analytics adds it up by day, app, model, effort, person and project, and each board card shows what its work cost, summed up through stories, features and epics.',
      },
      {
        question: 'Can I work on several projects at once?',
        answer: 'Yes. Each project opens as a tab, and up to three can sit side by side in one window. Runs and Auto goals keep working in every project, and each tab shows when one is waiting for you.',
      },
      {
        question: 'Will an agent push to my repository?',
        answer: 'Results wait on a branch in your project, and you decide when to take them. Auto can also push that work to its own branch on GitHub and open a pull request without asking again; this publishing never targets your default branch. Agents run with your access and your sign-ins, so treat them like a terminal session.',
      },
      {
        question: 'Can I use only Claude Code, or only Codex?',
        answer: 'Yes. One installed and signed-in agent app is enough: Claude Code, Codex, OpenCode, Gemini CLI or Antigravity CLI. Mixing them is useful when you want one vendor to write and another to give a second opinion.',
      },
      {
        question: 'Is the app in my language?',
        answer: 'Yes, in the same nine languages as this site. It follows the macOS language, and you can choose another in Settings → Appearance. What agents write in a run stays in English.',
      },
      {
        question: 'Is there a Windows, Linux or Intel version?',
        answer: 'Not today. RigOne is built for macOS 13 or later on Apple Silicon.',
      },
      {
        question: 'How do I update RigOne?',
        answer: 'RigOne updates itself: Settings → About checks for, downloads and installs signed updates, and says first how much running work an update would interrupt. From a version before 1.13.3, download the new DMG once and replace the app in Applications. RigOne can also update Claude Code, Codex and OpenCode in Settings → Agent apps.',
      },
    ],
  },
  cta: {
    title: 'Your agents, one IDE',
    lead: 'Free for Apple Silicon Macs. Signed with Apple Developer ID and notarized by Apple.',
    download: 'Download for macOS',
    docs: 'Read the docs',
    compare: 'How it compares',
    note: 'Needs Claude Code, Codex, OpenCode or Gemini CLI installed and signed in.',
  },
  changelog: {
    title: 'What changed, release by release',
    lead: 'Each release says what changed, what to do when you update, and the checksum of the signed build.',
    download: 'Download the latest',
    github: 'Releases on GitHub',
    latest: 'Latest',
    englishNote: 'Release notes are written in English.',
    versions: 'Versions',
    show: 'Show releases',
    all: 'All',
    featureReleases: 'Features',
    patchReleases: 'Fixes',
    count: 'Releases:',
    empty: 'No releases of this kind.',
    showOlder: 'Show older releases',
    package: 'Package',
    copyChecksum: 'Copy SHA-256',
    copied: 'Copied',
  },
  billingReturn: {
    title: 'Payment · RigOne',
    description: 'Go back to RigOne after paying for a plan.',
    paid: { title: 'Payment received', lead: 'Go back to RigOne. The plan turns on in a moment.' },
    cancelled: { title: 'Payment cancelled', lead: 'Nothing was charged. Go back to RigOne to choose a plan again.' },
    portal: { title: 'Billing details saved', lead: 'Go back to RigOne.' },
    unknown: { title: 'Back to RigOne', lead: 'You can close this page and go back to the app.' },
    where: 'In RigOne, open Settings → Organizations → Plan and payments. Click Refresh if the plan has not changed yet.',
    help: 'Plans and payments',
  },
  download: {
    title: 'Download RigOne',
    lead: 'One signed and notarized app for Apple Silicon Macs. It is free, also for work, and runs your agent apps on your own plan with each vendor.',
    released: 'Version {version} · released {date}',
    requirements: {
      title: 'What you need',
      items: [
        'A Mac with Apple Silicon (M1 or later) and macOS 13 or later. Voice mode needs macOS 26 or later.',
        'At least one agent app, installed and signed in: Claude Code, Codex, OpenCode, Gemini CLI or Antigravity CLI.',
        'A project folder on your Mac, usually a Git repository.',
      ],
    },
    verify: {
      title: 'Check the file in Terminal',
      lead: 'Run both commands in the folder that holds the DMG:',
      after: 'The first line must match the SHA-256 above. The second must say accepted and source=Notarized Developer ID.',
    },
    updates: {
      title: 'Updates',
      body: 'After the first install RigOne updates itself. Settings → About checks for a new version, and every update is verified against the RigOne signing key before it installs.',
    },
    license: {
      body: 'Every release before the first one that requires you to accept the license agreement (EULA) on a screen at first launch remains under AGPL-3.0. The EULA applies starting with that release.',
      link: 'Read the license agreement',
    },
    chrome: {
      title: 'RigOne for Chrome',
      body: 'An optional extension that lets agents work in the tabs you share. It is installed separately; connect it in Settings → Chrome.',
      privacy: 'Privacy policy',
    },
    older: {
      title: 'Earlier versions',
      body: 'Every release, with its notes and the SHA-256 of its DMG.',
      changelog: 'Changelog',
      github: 'All releases on GitHub',
    },
  },
  docs: {
    eyebrow: 'Documentation',
    title: 'Using RigOne',
    lead: 'Install it, build a workflow, run it against a project and read what happened.',
    tutorial: 'Start the step-by-step tutorial',
    onThisPage: 'On this page',
    overview: 'Overview',
    search: 'Search the docs',
    noMatches: 'No pages match your search.',
    menu: 'Contents',
    readTime: '{minutes} min read',
    previous: 'Previous',
    next: 'Next',
    pager: 'Previous and next page',
    englishNote: 'The pages below are written in English.',
    helpHtml: 'Something unclear or wrong here? <a href="{issues}">Open an issue</a>.',
    guidesGroup: 'Essentials',
    metaTitle: '{title} — RigOne docs',
  },
  guides: {
    start: {
      title: 'First steps',
      summary: 'Install RigOne on your Mac, create an account if you need one, and start your first task.',
      sections: {
        install: {
          title: 'Install',
          blocks: [
            'RigOne runs on a Mac with Apple Silicon and macOS {minMacOS} or later. It is free, also at work.',
            [
              'Download the DMG from the <a href="{download}">download page</a>.',
              'Open it and drag <strong>RigOne</strong> into <strong>Applications</strong>.',
              'Open RigOne from Applications.',
            ],
            'RigOne has no models of its own. It starts the coding agents you install, such as Claude Code or Codex, and they use your own plan with each provider. Install at least one and sign in to it in a terminal. See <a href="{engines}">Engines and local models</a>.',
          ],
        },
        account: {
          title: 'Account',
          blocks: [
            'RigOne works on your Mac without an account. Organizations, other computers, sharing and remote access need a RigOne account.',
            'Open <strong>Settings → Account</strong> and choose <strong>Create an account</strong> or <strong>Sign in</strong>. RigOne sends a code to your email address to confirm it.',
            'The account is kept by the RigOne server at <code>api.rig-one.io</code>. It is not the account of other MonoOne apps. If you signed in to RigOne with a MonoOne account before, create a new RigOne account.',
          ],
        },
        task: {
          title: 'Your first task',
          blocks: [
            'Open a project folder, then press <strong>+</strong> or <strong>⌘N</strong>. A new task opens with Auto on.',
            'Describe what you want in plain words and send it. You see each step while it works, and RigOne asks you when it needs a decision. In a project with Git, each code task gets its own copy on a new branch, so your own branch stays as it was until you take the result.',
            'The <a href="{tutorial}">step-by-step tutorial</a> (in English) walks through a whole run.',
          ],
        },
        modes: {
          title: 'One agent, Plan first and Auto',
          blocks: [
            'Above the message field you choose how a task works:',
            [
              '<strong>Auto</strong>: RigOne plans the goal, chooses agents and coordinates their work.',
              '<strong>Plan first</strong>: the agent proposes tasks for you to review. Nothing starts until you run them.',
              '<strong>One agent</strong>: your message goes straight to the agent app you picked. It works with your project context, skills and connections.',
            ],
            'Commands such as <code>/run</code>, <code>/ask</code> and <code>/tasks</code> give you manual control.',
          ],
        },
      },
    },
    organizations: {
      title: 'Organizations',
      summary: 'An organization lets people work on shared projects. Joining one shares nothing until you connect a folder to it.',
      sections: {
        label: {
          title: 'A label on a folder',
          blocks: [
            'An organization is a label you put on a folder. A folder belongs to one organization or stays <strong>Private</strong>.',
            'Joining an organization does not share your folders or this Mac. To share a folder, open the project menu and choose <strong>Connect to organization</strong>.',
            'Only new conversations in a connected folder go to the organization. Conversations from before stay on your Mac.',
            'To start one, open <strong>Settings → Organizations</strong> and choose <strong>Create organization</strong>.',
          ],
        },
        private: {
          title: 'Private tasks',
          blocks: [
            'A new task in a connected folder has a <strong>Private task</strong> switch. Turn it on and the task stays on this Mac. The organization does not see it.',
            'A private task always runs on this Mac.',
          ],
        },
        roles: {
          title: 'Roles and access',
          blocks: [
            'Each person in an organization is an <strong>Owner</strong>, <strong>Admin</strong> or <strong>Member</strong>. Owners and admins invite people and choose which teams reach each project.',
            'Access to a team has four levels:',
            [
              '<strong>None</strong>: the team is hidden from them.',
              '<strong>View</strong>: they read the conversation and the results, but cannot write.',
              '<strong>Chat</strong>: they read and write in the team’s channel.',
              '<strong>Manage</strong>: they also change the team and who has access.',
            ],
            'Owners and admins get their access with their role. An organization needs at least one owner, so the last owner hands over ownership before leaving.',
          ],
        },
        invite: {
          title: 'Invite people',
          blocks: [
            'Invite a person by email, or give them an invite code. The code has 8 characters and also comes as a link and a QR code. It works for 7 days.',
            'The person enters the code or the link in <strong>Settings → Organizations</strong>. Joining needs a RigOne account, and the invite waits while they sign in.',
            'A code that was used, revoked or has expired no longer works. Ask an admin for a new one.',
          ],
        },
        domains: {
          title: 'Join by email domain',
          blocks: [
            'Under <strong>Email domains</strong>, an organization can add a domain such as example.com. RigOne gives you a TXT record to add where you manage the domain, then checks it.',
            'People with a verified address at that domain see an offer to join. Joining never shares their folders or their Mac.',
            'One domain can be verified by one organization only.',
          ],
        },
      },
    },
    computers: {
      title: 'Computers and stations',
      summary: 'A task runs on this Mac unless you send it to another computer of your organization. Before it starts, it shows where it runs and who pays.',
      sections: {
        where: {
          title: 'Where a task runs',
          blocks: [
            'A new task runs on <strong>This Mac</strong>. In a folder connected to an organization you can also choose <strong>Automatic</strong>, so the organization picks a computer, or one computer by its name.',
            'To send a task to another computer, choose <strong>One agent</strong>.',
            'You can also require a system: macOS, Linux or Windows.',
          ],
        },
        paid: {
          title: 'Paid by',
          blocks: [
            'Before a task starts, it shows <strong>Runs on</strong> and <strong>Paid by</strong>. The agent apps of the computer that does the work run the task, so <strong>Paid by</strong> names whose accounts pay: a person or an organization key.',
          ],
        },
        stations: {
          title: 'Stations',
          blocks: [
            'A station is a computer that takes tasks from the organization: a shared Mac, or a machine without a screen that runs <code>rig-server</code>.',
            'A station works on the pushed branch: it clones or pulls the repository. Changes you have not pushed never go to a station. RigOne asks you to push the branch or to keep the task on this Mac.',
            'On a station, sign in to RigOne, GitHub and the agent apps with accounts meant for the organization’s work, not your personal ones.',
            'To share a Mac, open <strong>Computers</strong> and choose a level under <strong>Share this Mac</strong>: <strong>Don’t share this Mac</strong>, <strong>Only my teams</strong>, <strong>My teams in this organization</strong> or <strong>Organization work</strong>. You also set the hours, the cost limit, whose plan pays and whether the Mac takes work only on power.',
            'A separate macOS user just for RigOne keeps your own files, passwords and sign-ins away from team steps. It is a recommendation, not a requirement.',
          ],
        },
        logs: {
          title: 'What the organization sees',
          blocks: [
            'The step log stays on the computer that did the work. The organization sees the messages, questions, progress and the result.',
          ],
        },
        add: {
          title: 'Add a computer',
          blocks: [
            'In <strong>Settings → Organizations</strong>, open the organization, then <strong>Computers → Add a computer</strong>. There are three choices: <strong>On this computer</strong>, <strong>On another computer (command)</strong> and <strong>Server from MonoOne</strong>.',
            '<strong>On another computer (command)</strong> prepares a command for <code>rig-server</code>, RigOne without a window, on Ubuntu or in Docker. An owner or admin creates it. The command works once and expires soon; if it does, create a new one.',
            'On that computer, sign in to <code>rig-server</code> with a separate account that will join the organization. Paste the command into a private Bash terminal with history off, then start <code>rig-server</code>. The computer then shows in the list.',
          ],
        },
        offline: {
          title: 'When a computer goes away',
          blocks: [
            'If a computer that runs a task goes to sleep, stops answering, or RigOne on it closes or updates, RigOne can move the work to another computer of the organization. The task then says which computer the work came from and why.',
            '<strong>Computers</strong> shows each computer as <strong>Working</strong>, <strong>Idle</strong>, <strong>Leaving</strong>, <strong>Asleep</strong> or <strong>Offline</strong>. Closing the lid on battery takes a Mac offline.',
          ],
        },
      },
    },
    servers: {
      title: 'Servers from MonoOne',
      summary: 'A server from MonoOne is a separate machine for one organization. It works like any other computer of the organization.',
      sections: {
        machine: {
          title: 'The machine',
          blocks: [
            'Each organization gets its own virtual machine at Amazon Web Services in the Stockholm region (eu-north-1). It shows in <strong>Computers</strong> when it is ready.',
            'The plans differ in the size of the machine and the disk:',
            [
              '<strong>{planStart}</strong>: {specsStart}, {priceStart} per month.',
              '<strong>{planBusiness}</strong>: {specsBusiness}, {priceBusiness} per month.',
              '<strong>{planPro}</strong>: {specsPro}, {pricePro} per month.',
            ],
            'Prices exclude VAT. Yearly billing costs {discount} less.',
          ],
        },
        sleep: {
          title: 'Sleep and wake',
          blocks: [
            'The server goes to sleep after {idle} minutes without work and wakes up when the organization sends it a task.',
          ],
        },
        ai: {
          title: 'Who pays for what',
          blocks: [
            'MonoOne pays for the machine. You pay for the AI models the agents on the server use, directly to their providers, with your own accounts.',
            'On the server you can sign in with a provider subscription or use an API key. We recommend an API key for work that runs without you, where the provider offers one.',
          ],
        },
        buy: {
          title: 'Buy a server',
          blocks: [
            'The organization owner buys a server in RigOne, under <strong>Add a computer → Server from MonoOne</strong> or with <strong>{openApp}</strong> on the <a href="{pricing}">pricing page</a>. Payment goes through Stripe.',
            'A server works with Free or Team. It is a separate subscription.',
            'When you buy, you accept the <a href="{terms}">terms of paid services</a> and the <a href="{dpa}">data processing agreement</a>. MonoOne processes the organization’s data on the server on your behalf.',
          ],
        },
        end: {
          title: 'When the plan ends',
          blocks: [
            'Before the service ends, you can download the data from the server. When it ends, MonoOne deletes the server together with its disk, and deletes backups when their retention period runs out. Ask, and MonoOne confirms the deletion.',
          ],
        },
      },
    },
    engines: {
      title: 'Engines and local models',
      summary: 'RigOne starts the coding agents you install and sign in to yourself: Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI and ACP agents.',
      sections: {
        apps: {
          title: 'Agent apps',
          blocks: [
            'RigOne works with Claude Code, Codex, OpenCode, Gemini CLI and Antigravity CLI. Install the ones you want and sign in to each in a terminal. Each run uses your own plan or key with that provider.',
            'Turn each one on or off in <strong>Settings → Agent apps</strong>. If RigOne cannot find one, install it, then press <strong>Retry</strong> in the sidebar.',
          ],
        },
        acp: {
          title: 'ACP agents',
          blocks: [
            'Other coding agents that speak the Agent Client Protocol (ACP) work too. Turn them on in <strong>Settings → ACP agents</strong>. RigOne looks for the ones installed on this Mac, and <strong>Custom ACP agent</strong> adds your own.',
            'ACP agents have no RigOne command checks. Their working copies and the approval cards you see protect your files instead.',
          ],
        },
        local: {
          title: 'Local models',
          blocks: [
            'Ollama and LM Studio are not engines of their own. They serve models on your Mac, and an engine uses them.',
            'Choose a model from this Mac in the model list of an agent. Claude Code cannot run a model from this Mac; use Codex for that.',
            'A model on this Mac is reached at localhost, 127.0.0.1 or [::1] with a port number. Ollama usually listens at <code>http://127.0.0.1:11434</code>, LM Studio at <code>http://127.0.0.1:1234</code>.',
          ],
        },
        missing: {
          title: 'An engine another computer lacks',
          blocks: [
            'Each computer has its own agent apps. On a computer without the one an agent needs, the agent shows as <strong>not on this computer</strong>. Install or sign in to the app there, or pick another one.',
          ],
        },
      },
    },
    routines: {
      title: 'Routines and webhooks',
      summary: 'A team routine sends a message or makes a task at a time you choose. With a public address, services on the internet can start it too.',
      sections: {
        routine: {
          title: 'Routines',
          blocks: [
            'A routine belongs to a team. It sends a message or makes a task at a time you choose: every few minutes, every hour, every day, on weekdays, every week, or by a cron line.',
            'Open the team’s routines and choose <strong>Add routine</strong>.',
          ],
        },
        address: {
          title: 'A public address',
          blocks: [
            'A routine of a team in an organization can have a public address. Choose <strong>Turn on public address</strong>. Services on the internet can then start the routine with a signed POST request.',
            '<strong>Turn off</strong> ends it: services can no longer start the routine from the internet.',
          ],
        },
        signature: {
          title: 'Signed requests',
          blocks: [
            'Give the sending service the address and the signing secret. Each routine has its own secret. The service signs requests the Standard Webhooks way, and RigOne refuses a request with a wrong signature.',
            '<strong>Make new secret</strong> replaces the secret. The current one stops working at once.',
          ],
        },
        waiting: {
          title: 'When the computer sleeps',
          blocks: [
            'The routine runs on a computer of the organization. When that computer sleeps, the request waits for it.',
          ],
        },
        requests: {
          title: 'Recent requests',
          blocks: [
            '<strong>Recent requests</strong> lists what arrived and what came of it: <strong>Waits for this computer</strong>, <strong>Started the routine</strong>, <strong>Refused</strong> or <strong>Did not work</strong>.',
            '<strong>Send again</strong> delivers a request once more.',
          ],
        },
      },
    },
    chrome: {
      title: 'Chrome panel and plugins',
      summary: 'The RigOne extension lets agents work in the Chrome tabs you share, and lets you chat with them from the side panel. Plugins add only the parts you want.',
      sections: {
        panel: {
          title: 'The Chrome extension',
          blocks: [
            'Add the RigOne extension to the Chrome profile you use for work, then connect it in <strong>Settings → Chrome</strong>.',
            'Agents work only in the tabs you share or let them open, with your sign-ins. RigOne asks you before it works on a new site, and you can take a tab back at any time. It does not type passwords, codes or card numbers.',
            'What the extension does with data: its <a href="{chromePrivacy}">privacy policy</a> (in English).',
          ],
        },
        chat: {
          title: 'Chat in the side panel',
          blocks: [
            'Open the RigOne panel from the Chrome toolbar. In <strong>Chat</strong>, choose a folder and an agent, then write your message. <strong>Attach current tab</strong> gives the agent the page you are on.',
            'A chat is a <strong>Private chat</strong> or an <strong>Organization task</strong>. When the agent opens a card, answer it before you send the next message.',
          ],
        },
        plugins: {
          title: 'Plugins',
          blocks: [
            'Plugins are in <strong>Settings → Plugins</strong>, with the <strong>Installed</strong> and <strong>Store</strong> tabs. Packages from the store are signed, and the change works after RigOne restarts.',
            'Which plugins there are: the <a href="{plugins}">plugins page</a>. The toolkit for plugin authors is under the MIT License, see <a href="{license}">License</a>.',
          ],
        },
      },
    },
    billing: {
      title: 'Plans and billing',
      summary: 'RigOne is free. An organization pays only for more people or for a server from MonoOne.',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            'The app is free, also at work. An organization on Free has up to {freeSeats} people.',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team costs {priceTeam} per person per month. You choose the number of paid seats.',
            'Billed yearly, every paid plan costs {discount} less: Team is then {priceTeamYear} per person per month.',
          ],
        },
        servers: {
          title: 'Servers',
          blocks: [
            '{planStart} costs {priceStart}, {planBusiness} {priceBusiness} and {planPro} {pricePro} per month. What each one includes: <a href="{servers}">Servers from MonoOne</a>.',
          ],
        },
        tax: {
          title: 'Prices and VAT',
          blocks: [
            'Prices are in euro and exclude VAT. Stripe Tax calculates the tax from your billing details and checks EU VAT IDs through VIES. You see the total before you pay.',
            'The organization owner pays with Stripe in RigOne and finds the invoices in the Stripe billing portal.',
          ],
        },
        cancel: {
          title: 'Cancel',
          blocks: [
            'Cancel in RigOne before renewal. You keep access until the end of the paid period. Team and a server are cancelled separately.',
            'Every plan side by side: <a href="{pricing}">Pricing</a>.',
          ],
        },
      },
    },
    license: {
      title: 'License',
      summary: 'RigOne is free, also at work. Releases published under AGPL-3.0 stay under it; the EULA applies from the first release with an acceptance screen.',
      sections: {
        free: {
          title: 'Free, also at work',
          blocks: [
            'You may use RigOne without paying, privately, at a company and in work for clients. You pay your AI providers, and MonoOne only if you choose Team or a server.',
          ],
        },
        agpl: {
          title: 'Releases under AGPL-3.0',
          blocks: [
            'Every release before the first one that asks you to accept the license on a screen at first launch was published under the GNU AGPL-3.0. Those releases stay under AGPL-3.0, with the rights it gives, including the right to their source code.',
          ],
        },
        eula: {
          title: 'The EULA',
          blocks: [
            'From the first release with an acceptance screen, the <a href="{eula}">license agreement (EULA)</a> applies and the source is closed. You accept it when you first open that release.',
            'Paid services follow the <a href="{terms}">terms of paid services</a>.',
          ],
        },
        mit: {
          title: 'Plugin toolkit',
          blocks: [
            'The toolkit for plugin authors (SDK) and the example plugins are under the MIT License. The EULA does not cover them.',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: 'Legal',
    documentsLabel: 'Legal documents',
    onThisPage: 'On this page',
    updated: 'Last updated',
    version: 'Version {version}',
    bindingHtml: 'This translation is for information. The <a href="{polish}">Polish version</a> is binding.',
    bindingSelf: 'This version is binding.',
    extensionPrivacy: 'RigOne for Chrome privacy',
    controller: {
      role: {
        eula: 'Licensor',
        terms: 'Provider',
        privacy: 'Controller',
        dpa: 'Processor',
      },
      entity: '{name}, sole trader doing business as “{firm}” (brand {brand})',
      address: 'Address',
      country: 'Poland',
    },
    documents: {
      eula: { short: 'License agreement (EULA)' },
      terms: { short: 'Terms of paid services' },
      privacy: { short: 'Privacy policy' },
      dpa: { short: 'Data processing agreement (DPA)' },
    },
    eula: {
      title: 'License agreement (EULA) — RigOne',
      description: 'The terms on which you may use the RigOne app for macOS free of charge, including at work: scope of the license, AGPL releases, telemetry, liability and governing law.',
      breadcrumb: 'License agreement',
      heading: 'End user license agreement (EULA)',
      lead: 'This agreement sets out the terms on which you may use the RigOne app for macOS. RigOne is free, including for work at a company and for clients. You accept the agreement with one click on the acceptance screen when you first launch a version it covers.',
      sections: {
        scope: {
          title: 'Parties and subject of the agreement',
          blocks: [
            'The agreement is made between the licensor named above, who publishes RigOne under the MonoOne brand (“MonoOne”, “we”), and the person or company that installs or opens RigOne (“you”). If you accept it on behalf of a company or other organization, you confirm that you may represent it for this purpose.',
            'The agreement covers the RigOne app for macOS with its updates, documentation and the plugins included in the app (the “Program”). The Program is digital content within the meaning of the Polish Consumer Rights Act, that is, data produced and supplied in digital form. The features of a MonoOne account are digital services; section 6 describes them.',
            'You enter into the agreement by clicking <strong>Accept</strong> in the window RigOne shows the first time you open it. The window links to the full text of the agreement, which is also on this page and which you can save or print at any time.',
          ],
        },
        versions: {
          title: 'Versions under the AGPL and versions under this agreement',
          blocks: [
            'Every RigOne version before the first release that requires acceptance of this agreement on the license screen at first launch was released under the GNU Affero General Public License version 3 (AGPL-3.0). Those versions remain under AGPL-3.0, also after newer ones are released, together with the rights that license gives their recipients, including the right to the source code of those versions.',
            'This agreement applies starting with the first release that requires acceptance on the license screen at first launch. By accepting it, you use such a version on the terms of this agreement. This does not change your rights to copies of versions released under AGPL-3.0.',
            'The toolkit for plugin authors (SDK) and the example plugins are made available under the MIT License, whose text accompanies them. This agreement does not cover them.',
          ],
        },
        license: {
          title: 'License',
          blocks: [
            'We grant you a non-exclusive, free-of-charge license to use the Program, without territorial limits, for the term of the agreement (section 12). The license covers private and commercial use, including at a company and in work for clients.',
            'Under the license you may:',
            [
              'download the Program from the sources named on this website and install it on any number of Macs used by you or your organization;',
              'run, display and use the Program, including reproducing it permanently or temporarily to the extent its use requires (Article 74(4)(1) of the Polish Act on Copyright and Related Rights);',
              'make a backup copy where this is necessary to use the Program (Article 75(2)(1) of that Act).',
            ],
            'The license is not transferable and does not include the right to grant sublicenses. Each person in your organization who uses the Program accepts this agreement in their own name when they first open it.',
            'All rights not expressly granted by the agreement remain with us. The license does not cover the names and marks RigOne, MonoOne and IndexOne.',
          ],
        },
        limits: {
          title: 'What the license does not cover',
          blocks: [
            'Without our consent you may not:',
            [
              'decompile, disassemble or otherwise reconstruct the source code of the Program, subject to the paragraph below;',
              'translate, adapt or modify the Program, including removing or circumventing its signature and protections;',
              'distribute, rent or lend the Program or copies of it; you may instead share a link to this website, from which anyone downloads the Program themselves;',
              'remove or change notices about copyright, licenses and authors;',
              'use the Program unlawfully or in a way that infringes the rights of others.',
            ],
            'These restrictions do not apply to acts the Polish Act on Copyright and Related Rights allows without the rightholder’s consent. In particular, you keep the right to observe, study and test how the Program works in order to understand its ideas and principles, and to reproduce the code or translate its form where this is necessary to achieve interoperability of an independently created program, on the conditions of Article 75(2) and (3) of that Act. Provisions contrary to those rules are void (Article 76).',
            'The restrictions also do not apply to open source components, which are governed by their own licenses (section 5).',
          ],
        },
        components: {
          title: 'Third-party components, agent apps and models',
          blocks: [
            'The Program contains open source components. Each is governed by its own license, and a list of them with the license texts accompanies the Program. Where a component’s license gives you broader rights than this agreement, that license applies to the component.',
            'RigOne starts agent apps such as Claude Code, Codex, OpenCode or Gemini CLI, and connects to the model providers and services you choose. You install them, sign in to them and pay for them under your own agreements with their providers. This agreement gives you no rights to them, and we are not responsible for how they work, their availability or their costs.',
          ],
        },
        services: {
          title: 'MonoOne account, paid services and personal data',
          blocks: [
            'The Program works without an account. Boards, organizations, team projects, sharing and Remote access need a MonoOne account. These features are digital services we provide free of charge on the terms of this agreement.',
            'Paid services, such as the Team plan and servers from MonoOne, are provided under the <a href="{terms}">terms of paid services</a>. When you use a server from MonoOne, we process your organization’s data as a processor under the <a href="{dpa}">data processing agreement</a>.',
            'How we process personal data is described in the <a href="{privacy}">privacy policy</a>.',
          ],
        },
        content: {
          title: 'Your code and your files',
          blocks: [
            'We acquire no rights to the code, files or other content you work on in RigOne, or to the results of the agents’ work. The Program works on your Mac, in the folders you open.',
            'Agents can create, change and delete files and run commands in your folders. RigOne shows these changes for review, but you decide what you accept and what you publish. Before agents work on important data, back it up.',
          ],
        },
        telemetry: {
          title: 'Telemetry',
          blocks: [
            'The Program sends no telemetry, analytics or crash reports, to us or to anyone else. The connections the Program makes, for example to download updates and the plugin list or to provide account features, are described in the <a href="{privacy}">privacy policy</a>.',
            'If the Program is ever to collect usage data, we will first describe in a new version of this agreement and of the privacy policy what data it collects, when and for what purpose. Collection will happen only with your consent, and you can turn it off at any time in the app’s settings.',
          ],
        },
        updates: {
          title: 'Updates',
          blocks: [
            'We publish updates in this website’s releases on GitHub, and RigOne downloads them from there (Settings → About). The release notes on this website describe what each version changes.',
            'If you are a consumer, we inform you about updates, including security updates, that are necessary to keep the Program in conformity with the agreement, and about the consequences of not installing them. We are not liable for a lack of conformity that results solely from you not installing such an update within a reasonable time (Article 43k(3) and (4) of the Polish Consumer Rights Act).',
          ],
        },
        warranty: {
          title: 'No warranty',
          blocks: [
            'The Program is free and we make it available as it is. To the extent the law allows, we do not promise that it will work without interruptions or errors, meet your expectations or work with every agent app and every model.',
            'If you are a consumer or a sole trader with consumer rights, you keep all rights that cannot be excluded by contract, in particular those under Chapter 5b of the Polish Consumer Rights Act on the conformity of digital content and digital services with the contract. Provisions less favorable to you than the Act do not bind you (Article 7 of that Act).',
          ],
        },
        liability: {
          title: 'Liability',
          blocks: [
            'We are not liable for damage resulting from using or being unable to use the Program, including loss of data, code or profit and the effects of agents’ actions and commands you approve, unless we caused the damage intentionally.',
            'This limitation does not apply to personal injury, to liability towards a consumer or a sole trader with consumer rights that the law does not allow to be excluded or materially limited (Articles 385³(1) and (2) and 385⁵ of the Polish Civil Code), or to other cases in which the law prohibits limiting liability.',
          ],
        },
        term: {
          title: 'Term and termination',
          blocks: [
            'The agreement is for an indefinite term. You can end it at any time by removing the Program from all your computers.',
            'We may terminate the agreement for good cause, in particular a serious breach of section 4, with 30 days’ notice.',
            'When the agreement ends, you stop using the Program and delete its copies. The files the Program saved on your Mac belong to you and stay. Ending the agreement does not affect your rights to versions released under AGPL-3.0.',
          ],
        },
        changes: {
          title: 'Versions of the agreement and changes to the Program',
          blocks: [
            'The version and date of the last change of the agreement are at the top of this page. When we issue a new version, RigOne asks you to accept it the first time you open the version of the Program it applies to. If you do not accept it, you may keep using the installed version on the previous terms.',
            'We may change the Program and the free account features for the following legitimate reasons:',
            [
              'to keep them secure or fix an error;',
              'to adapt them to changes in the law, in macOS or in the services they work with, including agent apps and model providers;',
              'to develop them by adding, changing or withdrawing features.',
            ],
            'A change costs you nothing, and we announce it in the release notes. If you are a consumer and a change materially and negatively affects your access to or use of a digital service, we will tell you in advance, and you have the rights under Article 43q of the Polish Consumer Rights Act.',
          ],
        },
        law: {
          title: 'Governing law and disputes',
          blocks: [
            'Polish law governs the agreement. If you are a consumer habitually resident in another country, the choice of Polish law does not deprive you of the protection of the mandatory rules of that country’s law (Article 6(2) of the Rome I Regulation).',
            'Disputes with businesses are decided by the court with jurisdiction over the licensor’s seat in Człuchów. This does not apply to consumers or sole traders with consumer rights: their disputes are decided by the court with jurisdiction under the law, and a consumer from another European Union country may also sue us in the courts of the place where they live (Article 18 of the Brussels I bis Regulation).',
            'A consumer may also use out-of-court dispute resolution. The Polish Office of Competition and Consumer Protection lists the institutions that help with this at <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'The agreement is drawn up in Polish and that version is binding. The other language versions are translations for information.',
          ],
        },
        contact: {
          title: 'Contact',
          blocks: [
            'For matters concerning this agreement, write to the licensor’s postal address at the top of this page.',
            'Questions without personal data and bug reports can go to the <a href="{issues}">public issue tracker</a>. Do not post personal data, account details or secrets there.',
          ],
        },
      },
    },
    terms: {
      title: 'Terms of paid services — RigOne',
      description: 'The rules for the Team plan and servers from MonoOne: plans, payments, term and renewal, cancellation, refunds, the right of withdrawal and complaints.',
      breadcrumb: 'Terms of paid services',
      heading: 'Terms of paid services',
      lead: 'These terms set out the rules for RigOne’s paid services: the Team plan and servers from MonoOne. They describe the plans, payments, term and renewal, cancellation, refunds, the right of withdrawal and complaints. Paid services are not on sale yet.',
      sections: {
        scope: {
          title: 'Provider and scope',
          blocks: [
            'Paid services are provided by the provider named above, who publishes RigOne under the MonoOne brand (“MonoOne”, “we”). These terms set out the rules for providing those services electronically and form part of the agreement you make with us (“you”, the “Customer”).',
            'The RigOne app is free. The <a href="{eula}">license agreement (EULA)</a> applies from the first release with an acceptance screen, and these terms do not change it. The processing of personal data is described in the <a href="{privacy}">privacy policy</a>, and the processing of organization data on servers from MonoOne in the <a href="{dpa}">data processing agreement</a>.',
            'Paid services are not on sale yet. Until they launch, these terms are for information and are not an offer. Before you make an agreement, you will see them again and accept the version in force at that moment.',
          ],
        },
        definitions: {
          title: 'Definitions',
          blocks: [
            [
              '<strong>Consumer</strong> — a natural person who makes an agreement with us that is not directly related to their business or profession;',
              '<strong>Sole trader with consumer rights</strong> — a natural person who makes an agreement directly related to their business where the agreement shows that it is not of a professional nature for them (Article 7aa of the Polish Consumer Rights Act, Article 385⁵ of the Polish Civil Code); they have the rights described in sections 10 and 11;',
              '<strong>Organization</strong> — the organization in RigOne for which the Customer buys the service, together with its members;',
              '<strong>Digital content</strong> — data produced and supplied in digital form (Article 2(5) of the Polish Consumer Rights Act);',
              '<strong>Digital service</strong> — a service that allows the creation, processing or storage of, or access to, data in digital form, the sharing of such data, or other interaction with it (Article 2(5a) of that Act);',
              '<strong>Billing period</strong> — a month or a year, paid in advance.',
            ],
            'The paid services in these terms are digital services supplied continuously. The RigOne app is digital content, which we supply free of charge.',
          ],
        },
        plans: {
          title: 'Plans',
          blocks: [
            'We offer these plans:',
            [
              '<strong>Free</strong> — the RigOne app and the MonoOne account features at no charge;',
              '<strong>Team</strong> — a plan for an organization, charged per person in the organization;',
              '<strong>Server Start, Server Business and Server Pro</strong> — a server from MonoOne: a separate virtual machine for one organization at Amazon Web Services, in the Stockholm region (eu-north-1), on which RigOne carries out the organization’s tasks. The plans differ in the size of the machine and the disk.',
            ],
            'The server goes to sleep after 5 minutes without work and wakes up when the organization sends it a task. We pay for the machine; you pay for the AI models the agents on the server use directly to their providers, under your own accounts. On the server you can sign in with a provider subscription or use an API key; we recommend an API key.',
            'We show the scope of the plans and their prices before you buy. Prices are in euros. Consumers see the price including VAT. A business from another European Union country with a valid EU VAT number receives a reverse-charge invoice.',
          ],
        },
        requirements: {
          title: 'Technical requirements',
          blocks: [
            'To use the paid services you need:',
            [
              'a Mac with Apple silicon, macOS 13 or later and a current version of the RigOne app;',
              'a MonoOne account and an internet connection;',
              'a web browser to pay on the Stripe payment page;',
              'accounts with the providers of the agent apps or models you want to use, including on a server from MonoOne.',
            ],
            'You may not supply unlawful content through the services.',
          ],
        },
        order: {
          title: 'Making the agreement',
          blocks: [
            'You make the agreement in the RigOne app:',
            [
              'you choose a plan and a billing period;',
              'you accept these terms and, for a server from MonoOne, also the data processing agreement; we record the version and time of acceptance;',
              'if you are a consumer or a sole trader with consumer rights and want us to start the service before the withdrawal period ends, you expressly ask for it (section 10);',
              'you pay on the Stripe payment page, which opens in your browser.',
            ],
            'The agreement is made when the payment is confirmed. We send confirmation of the agreement, together with these terms and a record of your request to start the service early, to the email address of your MonoOne account.',
            'We make the service available immediately after the agreement is made, unless section 10 provides otherwise. A server from MonoOne appears in the organization’s list of computers when it is ready.',
          ],
        },
        payment: {
          title: 'Payments and invoices',
          blocks: [
            'Payments are handled by Stripe (Stripe Payments Europe, Ltd., Ireland). The payment page shows the available payment methods. You pay for each billing period in advance, at its start.',
            'Stripe calculates VAT and issues an invoice, which you receive by email. If you buy as a business, enter your name, address and VAT number on the payment page; we check EU VAT numbers in the VIES system.',
            'If the payment for the next period fails, we tell you by email. If the payment still does not arrive, we may suspend the paid service until it is paid. Suspension does not delete the organization’s data.',
          ],
        },
        renewal: {
          title: 'Term and renewal',
          blocks: [
            'You pay for a plan monthly or yearly. With yearly payment the price per month is lower; we show both prices before you buy.',
            'The agreement renews automatically for another billing period of the same length until you cancel it (section 8). The app shows the renewal date and amount.',
            'We may change the price for future periods only because of changes in infrastructure costs, taxes or the law. We announce a new price by email at least 30 days before the start of the period it applies to. If you do not agree to it, you can cancel before renewal at no cost.',
          ],
        },
        cancel: {
          title: 'Cancellation and plan changes',
          blocks: [
            'You can cancel a plan at any time in the app or by writing to the provider’s postal address. Cancellation takes effect at the end of the current billing period: until then you keep the paid service, after that the agreement does not renew and the organization moves to the Free plan.',
            'When a server plan ends, we shut the server down and delete the data on it according to the data processing agreement. Before the plan ends, you can download what you need.',
            'You change the plan or the number of people in the app. Before you confirm a change, we show when it takes effect and how the charge changes.',
          ],
        },
        refunds: {
          title: 'Refunds',
          blocks: [
            'After cancellation we do not refund the unused part of a paid billing period. We do refund money:',
            [
              'after withdrawal from the agreement (section 10);',
              'after a price reduction or withdrawal because the service does not conform to the agreement (section 11);',
              'when you terminate the agreement because of a change to the service (section 13) or to these terms (section 15) — for the unused part of the period;',
              'when we stop providing the service for reasons not on your side — for the unused part of the period.',
            ],
            'We make refunds without undue delay and within 14 days at the latest, using the same payment method that was used to pay, unless you expressly agree to another method that costs you nothing.',
          ],
        },
        withdrawal: {
          title: 'Right of withdrawal',
          blocks: [
            'If you are a consumer or a sole trader with consumer rights, you may withdraw from an agreement made at a distance within 14 days of the day it was made, without giving a reason and without cost, except as described below (Articles 27 and 28(2) of the Polish Consumer Rights Act).',
            'To withdraw, send us a withdrawal statement to the provider’s postal address at the top of this page. You may, but do not have to, use the model form in Annex 2 to the Polish Consumer Rights Act. Sending the statement before the deadline is enough (Article 30).',
            'The paid services are digital services. If before the 14 days end you expressly ask us to start the service and acknowledge that you will lose the right of withdrawal once it has been fully performed (Article 21(2)), we start it right away. If you withdraw after such a request, you pay for the service provided up to the withdrawal, in proportion to its scope (Article 35). The right of withdrawal ends when the service has been fully performed with your express prior consent (Article 38(1)(1)). Without such a request, we start the service once 14 days have passed since the agreement was made.',
            'Paid digital content not supplied on a tangible medium is different: the right of withdrawal ends when we start supplying it with your express prior consent, after informing you that you lose this right, which you acknowledge, and after sending you a confirmation (Article 38(1)(13)). The RigOne app is free, so this rule does not apply to it.',
            'Section 9 describes the refund after withdrawal.',
          ],
        },
        conformity: {
          title: 'Conformity of the service with the agreement',
          blocks: [
            'We are responsible for the paid service conforming to the agreement throughout the time we are to provide it under the agreement (Article 43l(3) of the Polish Consumer Rights Act).',
            'If you are a consumer or a sole trader with consumer rights and the service does not conform to the agreement, you may:',
            [
              'demand that it is brought into conformity; we do this within a reasonable time, without significant inconvenience to you and at our cost (Article 43m);',
              'declare a price reduction or withdrawal from the agreement in the cases set out in Article 43n, in particular when we do not bring the service into conformity. You cannot withdraw when the lack of conformity is minor.',
            ],
            'We refund the amount due after a price reduction or withdrawal within 14 days of receiving your statement (Article 43o(6)). We do not charge for the time when the service did not conform to the agreement.',
          ],
        },
        complaints: {
          title: 'Complaints',
          blocks: [
            'Send a complaint to the provider’s postal address at the top of this page. Describe what it is about and what you ask for, and give the email address of your MonoOne account so we can match it to your agreement.',
            'We reply within 14 days of receiving the complaint, on paper or by email. If you are a consumer and we do not reply within that time, the complaint is deemed accepted (Article 7a of the Polish Consumer Rights Act). We apply the same reply time to all Customers.',
          ],
        },
        changes: {
          title: 'Changes to the services',
          blocks: [
            'We may change a paid service, where this is not necessary to keep it in conformity with the agreement, only for the following legitimate reasons:',
            [
              'to keep the service or data secure;',
              'because of a change in the law or a decision of an authority;',
              'because of a change in the terms or offer of the providers whose services we use, in particular Amazon Web Services and Stripe;',
              'to develop the service by adding features or changing how they work.',
            ],
            'A change costs you nothing, and we tell you about each one clearly (Article 43p). If a change materially and negatively affects your access to or use of the service, we tell you by email reasonably in advance. A consumer may then terminate the agreement without notice within 30 days of the change or of being told about it (Article 43q).',
          ],
        },
        use: {
          title: 'Rules of use',
          blocks: [
            'When you use the paid services, you:',
            [
              'do not supply unlawful content through them or use them to infringe the rights of others;',
              'comply with the terms of the providers of the agent apps and models you use, including on a server from MonoOne;',
              'protect your account sign-in details and the provider keys and accounts you configure;',
              'do not try to access the servers, data or accounts of other organizations.',
            ],
            'If you seriously breach these rules, we will ask you to stop, and if the breach continues we may terminate the agreement with 14 days’ notice. If a breach directly threatens the security of the service or of other organizations, we may suspend access right away to the extent needed and tell you without delay.',
          ],
        },
        amendments: {
          title: 'Changes to these terms',
          blocks: [
            'The version and date of the last change of these terms are at the top of this page. We may change them for good reasons: a change in the law, a change to the service described in section 13, or a change in payment methods.',
            'We tell you about a change by email at least 14 days before it takes effect. If you do not accept it, you may terminate the agreement before that date with effect from the day the change takes effect, and you receive a refund for the unused part of the period.',
          ],
        },
        disputes: {
          title: 'Governing law, disputes and contact',
          blocks: [
            'Polish law governs the agreement. A consumer from another country keeps the protection of the mandatory rules of the law of the country where they habitually reside (Article 6(2) of the Rome I Regulation).',
            'Disputes with businesses are decided by the court with jurisdiction over the provider’s seat in Człuchów. This does not apply to consumers or sole traders with consumer rights: their disputes are decided by the court with jurisdiction under the law, and a consumer from another European Union country may also sue us in the courts of the place where they live (Article 18 of the Brussels I bis Regulation).',
            'A consumer may also use out-of-court dispute resolution. The Polish Office of Competition and Consumer Protection lists the institutions that help with this at <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'For matters concerning paid services, write to the provider’s postal address at the top of this page. The Polish version of these terms is binding; the other language versions are translations for information.',
          ],
        },
      },
    },
    privacy: {
      title: 'Privacy policy — RigOne',
      description: 'What the RigOne website, the Mac app and a MonoOne account process, where the data is kept, who receives it and how to use your rights under the GDPR.',
      breadcrumb: 'Privacy policy',
      heading: 'Privacy policy',
      lead: 'This policy explains which personal data is processed when you visit this website, use the RigOne app on your Mac or sign in to a MonoOne account: for what purpose, on what legal basis, who receives it, how long it is kept and what rights you have.',
      sections: {
        scope: {
          title: 'Who is responsible and what this covers',
          blocks: [
            'The controller of your personal data is the business named above, which publishes RigOne under the brand MonoOne (“MonoOne”, “we”). This policy covers:',
            [
              'this website and its language versions;',
              'the RigOne app for macOS, including the features that need a MonoOne account: Boards, organizations and team projects, sharing and Remote access;',
              'downloads, release notes and issue reports in the public GitHub repository of this website.',
            ],
            'The RigOne for Chrome extension has its own <a href="{extensionPrivacy}">privacy policy</a>, in English. Agent apps, model providers and other services you connect process data under their own terms (section 4).',
          ],
        },
        website: {
          title: 'The website',
          blocks: [
            'This website is a set of static pages hosted on GitHub Pages by GitHub. When you open a page, your browser sends GitHub the usual request data: your IP address, the page address, the time, and your browser and device type.',
            'GitHub processes this data to deliver and protect the service, as described in the <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. GitHub Pages does not give us these logs.',
            'The website has no analytics, no advertising and no tracking. Fonts, icons and images come from the website itself, so a visit sends nothing to other companies.',
            'Your browser keeps two settings for this website:',
            [
              'the cookie <code>rig-one-locale</code> remembers your language;',
              'the <code>rig-one-theme</code> entry in local storage remembers the light, dark or system appearance.',
            ],
            'They are needed for what you asked for, so they need no consent. You can delete them in your browser at any time.',
            'Downloads and release notes are served by GitHub. <a href="{issues}">Issue reports</a> are public: what you write there, with your GitHub user name, is visible to everyone, so do not post personal data or secrets.',
          ],
        },
        app: {
          title: 'The RigOne app on your Mac',
          blocks: [
            'RigOne runs on your Mac and works in the folders you open. Your agents, workflows, skills, notes, settings, run history and logs are files on your Mac (<a href="{files}">Files on disk</a>).',
            'Account tokens, device keys and board keys are kept in the macOS Keychain. We do not receive any of this unless you use a feature described in section 5.',
            'The Analytics screen is computed on your Mac. <strong>Copy diagnostics</strong> in Settings → About only copies a report to your clipboard; check it before you paste it anywhere public.',
            'Voice mode recognizes speech with the speech recognition built into macOS, on your Mac. The recognized text goes to the agent app you use, like any other message (section 4).',
            'The voices RigOne speaks with are downloaded from Hugging Face, which receives your IP address when they are downloaded.',
            'To delete the app’s data, delete the folders listed in the documentation. Moving the app to the Trash keeps your files.',
          ],
        },
        providers: {
          title: 'Agent apps, model providers and connections',
          blocks: [
            'RigOne starts the agent apps you install and sign in to, such as Claude Code, Codex, OpenCode or Gemini CLI. They send what they read, including code and files from your folders, to their model providers under your own accounts, exactly as when you run them in a terminal. The same goes for a model gateway you set up, and for services a trigger or a connection reaches with your key, such as Linear or Discord.',
            'We are not a party to these exchanges and do not receive this data. Each provider processes it under its own terms and privacy policy, which you accept with that provider. A local model, for example through Ollama, keeps the prompts on your Mac.',
          ],
        },
        account: {
          title: 'MonoOne account, Boards, organizations and Remote access',
          blocks: [
            'Boards, organizations, team projects, sharing and Remote access need a MonoOne account; the rest of RigOne works without one.',
            'What you share and who can read it:',
            [
              'what you add to a board, an organization or a team project is seen by the members of that board or organization. The MonoOne server keeps it as plain data, protected by HTTPS on the way, so that every member sees the same state. It is not end-to-end encrypted, and the server can read it;',
              'messages that RigOne exchanges between the Macs of an organization’s members, and messages between your Mac and your phone in Remote access, can be read only by those devices. They are end-to-end encrypted: the server forwards them and cannot read them;',
              'where a folder lives on your Mac is never shared. Before anything is shared, RigOne replaces your home folder with <code>~</code>, removes text that looks like a secret and shows you what will leave your Mac.',
            ],
            'For these features we process:',
            [
              'account data: your email address, a user identifier and sign-in codes sent by email and, if you turn them on, authenticator app codes and a recovery phrase;',
              'Boards: items, comments, activity and who made them;',
              'organizations and team projects: their names, members with their email addresses and roles, invitations, project settings, and the skills, agents, workflows, materials and connection definitions you share;',
              'messages between the Macs of an organization’s members, which the server keeps only until they are delivered;',
              'Remote access: your paired devices and their names and, if you allow notifications, a push notification token.',
            ],
            'Your password is checked with the OPAQUE protocol, so it is never sent to us.',
            'The MonoOne server runs on Amazon Web Services in the Stockholm region (eu-north-1), in the European Union.',
          ],
        },
        updates: {
          title: 'Updates, plugins and other downloads',
          blocks: [
            'When you check for updates in Settings → About, RigOne downloads the update information and the update from this website’s releases on GitHub. The plugin store reads its list from this website, and a skill imported from GitHub is downloaded from GitHub. Each of these requests gives GitHub your IP address and the usual request data, as on the website (section 2).',
          ],
        },
        telemetry: {
          title: 'Telemetry',
          blocks: [
            'RigOne sends no telemetry, analytics or crash reports to us or to anyone else.',
            'If we ever want to collect usage data, we will do it only with your consent and after updating this policy, and you will be able to turn it off in the app’s settings.',
          ],
        },
        bases: {
          title: 'Purposes and legal bases',
          blocks: [
            [
              'providing the account features you use (the account, Boards, organizations, sharing and Remote access) and keeping sign-in secure: performance of a contract, art. 6(1)(b) GDPR;',
              'payments and invoices for paid services: performance of a contract, art. 6(1)(b) GDPR, and our legal obligations under tax and accounting law, art. 6(1)(c) GDPR;',
              'sending an invitation to the email address a member of an organization enters, and showing members to each other: the legitimate interest of the organization and ours in letting teams work together, art. 6(1)(f) GDPR;',
              'delivering the website, updates and the plugin list and protecting them from abuse: our legitimate interest in a working and secure service, art. 6(1)(f) GDPR;',
              'remembering your language and appearance on the website: our legitimate interest in showing you the version you chose, art. 6(1)(f) GDPR;',
              'answering requests about your rights and keeping a record of how we handled them: a legal obligation, art. 6(1)(c) GDPR;',
              'establishing, pursuing or defending legal claims: our legitimate interest, art. 6(1)(f) GDPR.',
            ],
            'Giving us data is voluntary. Without an account you cannot use the features in section 5; everything else works.',
          ],
        },
        recipients: {
          title: 'Who receives the data',
          blocks: [
            'We share personal data only with providers that run parts of the service for us, and only as far as they need it:',
            [
              'Amazon Web Services: hosting of the MonoOne server in the Stockholm region;',
              'Cloudflare (R2): storing encrypted backups of the MonoOne server database. Backups are encrypted before they leave the server;',
              'Resend: sending emails, such as sign-in codes and invitations;',
              'Apple (Apple Push Notification service) and Google (Firebase Cloud Messaging): delivering notifications to a paired phone. A notification carries a fixed, generic text and a link, never your content;',
              'Stripe: payments, VAT and invoices for paid services, once we launch them and you buy one (section 13);',
              'GitHub: hosting of this website, the downloads, the update information and the plugin list.',
            ],
            'Members of an organization see what you share with it (section 5). We do not sell personal data and do not use it for advertising.',
            'GitHub, Resend and Cloudflare are based in the United States, and Apple, Google and Stripe may also process data there. GitHub transfers data from the European Union under the EU–U.S. Data Privacy Framework and standard contractual clauses, as its privacy statement describes. Data leaves the European Economic Area only with the safeguards required by Chapter V of the GDPR; you can ask us about them (section 15).',
          ],
        },
        retention: {
          title: 'How long data is kept',
          blocks: [
            [
              'files on your Mac: until you delete them;',
              'account, Boards and organization data: while your account exists and you use these features. When your account is deleted, we delete it with your boards and your push notification tokens;',
              'encrypted backups of the server database: 30 days from when the backup is made, so data deleted from the server is gone from backups after that time at the latest;',
              'messages between the Macs of an organization’s members: until they are delivered, at most 7 days;',
              'requests to the website and downloads: as described in GitHub’s privacy statement;',
              'correspondence about your rights: as long as we need it to answer and to defend against claims, within the limitation periods of Polish law.',
            ],
            'RigOne has no button to delete a MonoOne account yet. To have your account deleted, write to us (section 15).',
          ],
        },
        rights: {
          title: 'Your rights',
          blocks: [
            'Under the GDPR you have the right to:',
            [
              'access your data and receive a copy of it (art. 15);',
              'have it corrected (art. 16);',
              'have it deleted (art. 17);',
              'restrict its processing (art. 18);',
              'receive the data you gave us in a machine-readable format (art. 20);',
              'object, on grounds relating to your particular situation, to processing based on our legitimate interest (art. 21).',
            ],
            'To use these rights, write to us (section 15). We answer within one month; for complex requests we can extend this by two more months and will tell you why.',
            'You can lodge a complaint with the President of the Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>) or with the supervisory authority where you live or work.',
          ],
        },
        decisions: {
          title: 'Automated decisions',
          blocks: [
            'We do not make decisions about you based solely on automated processing, including profiling, that have legal or similarly significant effects for you.',
          ],
        },
        paid: {
          title: 'Paid services',
          blocks: [
            'RigOne is free. We sell no paid plans or servers today, so we process no payment data. The rules for paid services are set out in the <a href="{terms}">terms of paid services</a>. We process an organization’s data on a server from MonoOne on the customer’s behalf, as a processor, under the <a href="{dpa}">data processing agreement</a>.',
            'Payments for paid services, such as team plans and servers from MonoOne, will be handled by Stripe (Stripe Payments Europe, Ltd., Ireland). When you buy a service, you enter these on Stripe’s payment page:',
            [
              'your card or other payment method details;',
              'your name or company name and billing address;',
              'your VAT number, if you give one.',
            ],
            'Stripe processes the payment, calculates VAT and issues the invoice. We do not receive your full card details: we see the payment and subscription status and the data needed for the invoice. For its own obligations, such as fraud prevention, Stripe acts as a separate controller under its <a href="https://stripe.com/privacy">privacy policy</a>.',
            'We keep invoices and other accounting records for as long as tax and accounting law requires, as a rule 5 years from the end of the calendar year in which the tax payment was due.',
          ],
        },
        changes: {
          title: 'Changes to this policy',
          blocks: [
            'The version and the date of the last change are at the top of this page. When the way we process data changes, we publish a new version here before the change takes effect.',
            'This policy is published in several languages. The Polish version is binding; the others are translations for information.',
          ],
        },
        contact: {
          title: 'Contact',
          blocks: [
            'Write about this policy or your data to the postal address of the controller at the top of this page.',
            'Questions that contain no personal data can also go to the <a href="{issues}">public issue tracker</a>. Do not post personal data, account details or secrets there.',
          ],
        },
      },
    },
    dpa: {
      title: 'Data processing agreement (DPA) — RigOne',
      description: 'The model data processing agreement (Article 28 GDPR) for servers from MonoOne: subject, duration, types of data, security measures, sub-processors, audits and deletion of data.',
      breadcrumb: 'Data processing agreement',
      heading: 'Data processing agreement',
      lead: 'This is the model data processing agreement (Article 28 GDPR) for servers from MonoOne. A Customer who buys a server for their organization is the controller of the data processed on that server, and we process it on their behalf. Servers from MonoOne are not on sale yet; the agreement is made when a server is bought.',
      sections: {
        conclusion: {
          title: 'Parties and conclusion',
          blocks: [
            'The agreement is made between the Customer who buys a server from MonoOne under the <a href="{terms}">terms of paid services</a> (the “Controller”) and the provider named above (the “Processor”, “we”).',
            'The Controller makes the agreement by accepting it in the RigOne app when buying the server; we record the version of the agreement and the time of acceptance. The agreement is in electronic form, which Article 28(9) GDPR allows.',
            'Terms such as personal data, processing, controller, processor and personal data breach have the meaning given to them in Regulation (EU) 2016/679 (the “GDPR”).',
          ],
        },
        subject: {
          title: 'Subject, nature and purpose of processing',
          blocks: [
            'The Controller entrusts us with processing personal data to the extent needed to provide the server from MonoOne described in the terms: keeping a separate virtual machine for the Controller’s organization and running RigOne on it, which carries out that organization’s tasks.',
            'Processing covers storing data on the server’s disk and in its backups, reading and changing it by agents carrying out tasks, sending results to the devices of the organization’s members, and deleting data. The only purpose of processing is to provide this service.',
            'Tasks on the server are carried out by agent apps the Controller configures with its own accounts at model providers. Those providers process data under their agreements with the Controller and are not our sub-processors.',
          ],
        },
        duration: {
          title: 'Duration',
          blocks: [
            'The agreement applies for as long as the server from MonoOne is provided and, after that, until the data is deleted or returned under section 13.',
          ],
        },
        data: {
          title: 'Types of data and categories of data subjects',
          blocks: [
            'The Controller decides what data goes onto the server. It may include in particular:',
            [
              'data of organization members: names or user names, email addresses, roles and who requested a task;',
              'data contained in code repositories, files, tasks, messages and the results of agents’ work, including data of the authors of changes in repository history;',
              'data of people the Controller’s content is about, such as its customers, users or employees;',
              'credentials for services the Controller configures on the server, such as API keys and tokens.',
            ],
            'The categories of data subjects are the members of the Controller’s organization and the people whose data appears in that content. The Controller does not put special categories of data (Article 9 GDPR) or data relating to criminal convictions (Article 10 GDPR) on the server, unless it has a legal basis for doing so and agrees additional safeguards with us.',
          ],
        },
        instructions: {
          title: 'Controller’s instructions',
          blocks: [
            'We process data only on documented instructions from the Controller, including with regard to transfers to a third country, unless Union or Member State law requires us to do so. In that case we inform the Controller of that legal requirement before processing, unless that law prohibits it (Article 28(3)(a) GDPR).',
            'Instructions are this agreement, the terms, the settings and actions of the Controller and the members of its organization in RigOne, including tasks sent to the server, and other instructions given to us in writing or in documentary form.',
            'We tell the Controller without delay if, in our opinion, an instruction infringes the GDPR or other data protection law.',
          ],
        },
        confidentiality: {
          title: 'Confidentiality',
          blocks: [
            'Only people who need access to provide the service and to maintain and protect the server have access to the data, and only to the extent needed. Each of them has committed to confidentiality or is under a statutory obligation of confidentiality (Article 28(3)(b) GDPR).',
            'We do not look at content on the server unless this is needed to fix a fault, the Controller asks us to, or the law requires it.',
          ],
        },
        security: {
          title: 'Technical and organizational measures',
          blocks: [
            'We apply measures that ensure a level of security appropriate to the risk (Article 32 GDPR), in particular:',
            [
              'a separate virtual machine for each organization, with its own permissions role and no access to other organizations’ data;',
              'encryption of the server’s disk and its backups;',
              'encryption of connections; the server accepts no incoming connections from the internet and itself connects to the MonoOne server;',
              'keys and tokens kept in an encrypted vault whose key is protected by the AWS key management service;',
              'administrative permissions limited to the necessary minimum;',
              'disk backups that allow access to data to be restored after a failure;',
              'regular updates of the server software and evaluation of the effectiveness of these measures.',
            ],
            'Organization data on the server is not end-to-end encrypted, because the server must read it to carry out tasks. We may change the measures as long as we do not lower the level of security.',
          ],
        },
        subprocessors: {
          title: 'Sub-processing',
          blocks: [
            'The Controller gives us general authorization to engage other processors (Article 28(2) GDPR). Currently this is:',
            [
              'Amazon Web Services: the server’s virtual machine, its disk and backups, and key management, in the Stockholm region (eu-north-1).',
            ],
            'We tell the Controller by email at least 30 days in advance about any intended addition or replacement of a sub-processor. The Controller may object during that time. If we cannot agree, it may terminate the server agreement with effect before the change and receives a refund for the unused part of the period.',
            'We impose on each sub-processor, by contract, the same data protection obligations as in this agreement and remain liable to the Controller for their performance (Article 28(4) GDPR).',
          ],
        },
        transfers: {
          title: 'Place of processing',
          blocks: [
            'We store the data on the server in the European Union, in the Stockholm region (eu-north-1). We do not transfer it outside the European Economic Area, except on the Controller’s instructions or with the safeguards required by Chapter V GDPR.',
            'When a task of the Controller connects to a service outside the European Economic Area, such as a model provider, data is transferred on the Controller’s instructions and under its agreement with that provider.',
          ],
        },
        assistance: {
          title: 'Assistance to the Controller',
          blocks: [
            'Taking into account the nature of the processing, we help the Controller:',
            [
              'respond to requests from data subjects exercising their rights under Chapter III GDPR; a request that reaches us is passed to the Controller without undue delay and we do not answer it ourselves (Article 28(3)(e) GDPR);',
              'meet its obligations under Articles 32 to 36 GDPR, including data protection impact assessments and prior consultation with the supervisory authority, to the extent of the information available to us (Article 28(3)(f) GDPR).',
            ],
          ],
        },
        breaches: {
          title: 'Personal data breaches',
          blocks: [
            'After becoming aware of a personal data breach, we notify the Controller without undue delay (Article 33(2) GDPR), so that it can notify the supervisory authority within 72 hours.',
            'The notification includes, where possible, the nature of the breach, the categories and approximate number of data subjects and records concerned, the likely consequences, the measures taken or proposed, and a contact point. Information that cannot be given at once is provided in phases.',
          ],
        },
        audit: {
          title: 'Information and audits',
          blocks: [
            'We make available to the Controller all information necessary to demonstrate compliance with Article 28 GDPR and allow for and contribute to audits, including inspections, by the Controller or an auditor it mandates (Article 28(3)(h) GDPR).',
            'An audit is announced at least 14 days in advance with a description of its scope. It takes place on working days, in a way that does not disrupt other customers’ services or disclose their data, and the auditor commits to confidentiality. The Controller bears the cost of the audit, unless it reveals a material breach of this agreement.',
          ],
        },
        end: {
          title: 'End of the agreement and deletion of data',
          blocks: [
            'When the server service ends, at the Controller’s choice we delete or return all personal data and delete all existing copies, unless Union or Member State law requires the data to be stored (Article 28(3)(g) GDPR).',
            'Before the service ends, the Controller can download the data from the server itself. Unless it instructs otherwise, when the service ends we delete the server together with its disk, and we delete backups when their retention period expires. At the Controller’s request we confirm the deletion.',
          ],
        },
        final: {
          title: 'Liability and final provisions',
          blocks: [
            'The parties are liable for damage caused by processing in accordance with Article 82 GDPR. Other matters are governed by the terms of paid services, including the provisions on the rights of consumers and sole traders with consumer rights; in matters of personal data protection this agreement takes precedence over the terms.',
            'We change this agreement on the same rules as the terms, and a change may not lower the level of data protection. Polish law governs the agreement, and disputes are decided by the court named in the terms.',
            'The Polish version of the agreement is binding; the other language versions are translations for information. For matters concerning this agreement, write to the Processor’s postal address at the top of this page.',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "Build apps with AI agents.",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>. Website under <a href="{license}">AGPL-3.0</a>.',
  },
} satisfies SiteContent
