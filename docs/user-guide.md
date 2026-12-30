# Using RigOne

RigOne is a Mac app where coding agents — Claude Code, Codex, OpenCode, Gemini CLI and more — work
for you as a team. You give them a job, they work in their own copies of your code, RigOne checks the
result, and you decide what to keep. This guide describes RigOne 1.70.

New here? Start with [Getting started](#getting-started). To build your own agents, follow the
[tutorial](#tutorial-your-first-run-step-by-step). Read the rest when you need it.

## Getting started

Install RigOne, open a project and give an agent its first task. It takes about ten minutes.

### What you need

- A Mac with **Apple Silicon** and **macOS 13** or later.
- At least one agent app: **Claude Code**, **Codex**, **OpenCode**, **Gemini CLI**, **Antigravity
  CLI** or **GitHub Copilot CLI**. RigOne can install one and sign you in, and runs use your own plan
  with each vendor.
- A project folder on your Mac, usually a Git repository.

### Install

1. Download `RigOne_<version>_aarch64.dmg` from the [latest
   release](https://github.com/monoone-dev/rig-one-landing-page/releases/latest).
2. Open the DMG and drag **RigOne** into **Applications**.
3. Open RigOne from Applications.

The app is signed with Apple Developer ID and notarized by Apple. If macOS says it "cannot be opened"
or "is damaged", do not work around it: delete the file, download it again, and [open an
issue](https://github.com/monoone-dev/rig-one-landing-page/issues/new) if it happens again. After the
first install, RigOne [updates itself](#updating).

### Check the download (optional)

Each release lists the SHA-256 of its DMG. In Terminal:

```bash
shasum -a 256 ~/Downloads/RigOne_<version>_aarch64.dmg
spctl --assess --type open --context context:primary-signature -v ~/Downloads/RigOne_<version>_aarch64.dmg
```

The first line must match the checksum in the [changelog](https://rig-one.io/changelog/). The second
must say `accepted` and `source=Notarized Developer ID`.

### First launch

1. Read and accept the license agreement. RigOne asks again only when the agreement changes.
2. Pick an agent app from the ready cards. RigOne installs it and signs you in.
3. Follow the short tour, or press **Skip tour**. You can replay it from **Settings → Runs**.

To see that everything works, open **Settings → Health check**. It says what is missing and has a
button to fix it.

![Settings → Health check: Everything important is working, with each agent app and tool RigOne uses, and Check again.](../public/screenshots/settings-health.webp)

macOS asks for permissions the first time RigOne needs them, for example for your project folders and
notifications. The app follows your macOS language and speaks nine languages; change it in **Settings
→ Appearance**. This guide uses the English names of buttons and screens.

### Your first task

1. Press **⌘O**, choose your project folder and press **Save**.
2. Open [OneBrain](#onebrain) at the top of the side panel.
3. Ask something simple, such as "Explain how this project works and how to run its tests."

OneBrain answers and does not edit your files. When you are ready to change something, tell it what
you need. It hands the change to a task in its own copy of your code.

## Tutorial: your first run, step by step

Build three agents, connect them into a workflow, run it, and then hand a whole goal to Auto. Any
folder with code works. Plan on about fifteen minutes, most of it watching the agents.

### Step 1: open a project

Press **⌘O**, or choose **Add a project folder…** in the project menu at the top of the side panel.
Press **Choose folder**, pick your project, give it a **Name** and press **Save**. RigOne opens a new
task that asks **What should I do?**

![The new task screen of a project with no tasks yet: What should I do?, a goal typed in the box, and the modes, Materials, the agent app and the model under it.](../public/screenshots/tutorial-welcome.webp)

If no agent app is ready, open **Settings → Agent apps**, install one there and sign in. Then press
**Check again** in **Settings → Health check**.

### Step 2: make an agent with one job

Open **Project workshop** in the rail on the left, then **Agents** (⌘1), and press **Create agent**.
Give it a **Name**, a one-line **What it does** and **Instructions** in your own words. On the
**Model** tab pick an agent app with a model and effort. On **Access**, keep **Look only** unless the
agent has to write code.

![The New agent form on the Role tab, with the tabs Model, Access, Skills and connections and Advanced beside it: an agent called Reviewer with what it does and its instructions filled in, and Cancel and Save.](../public/screenshots/tutorial-agent.webp)

For a first workflow, make three agents: one that finds the cause, one that writes the fix, and a
reviewer. Prefer to edit rather than write? **Create from description** drafts an agent from one
sentence, and the [Marketplace](#marketplace) has ready ones.

### Step 3: put agents in a row

Open **Workflows** (⌘2) and press **Create workflow**. Use **Add** on the canvas to place a step for
each agent, and draw arrows between them. An arrow means "runs after" — nothing else. Two steps after
the same step start together.

![The canvas of Ship a feature: Reproduce, then Fix, then Tests pass and Second opinion side by side.](../public/screenshots/canvas.webp)

After the step that changes code, add **A step that runs a check** with the command that proves the
work, such as `npm test`. RigOne runs it itself; the agent does not get to say it passed.

### Step 4: start the run

Open a task in **Tasks** (⌘3) and type `/run` with the workflow's name, or press **Show workflow**.
The plan on the right lists every step and what it waits for. At the bottom of the plan are
**Agents** — how many may work at once — and **Run workflow**. Press **Run workflow**.

![Ship a feature ready to run in its task: the plan on the right with four waiting steps, each naming the step it runs after, and Run workflow and Agents 3 at the bottom of the plan.](../public/screenshots/tutorial-ready.webp)

Before the first step starts, RigOne checks the whole graph and tells you if a step's model, effort
or permissions will not work — so no time or money is spent on a run that cannot finish.

### Step 5: watch, and answer when asked

The middle of the screen shows what every agent says and does. The plan shows each step's state.

![The Tasks screen while Ship a feature runs: what each agent said in the stream, and the plan on the right with three steps done, Second opinion waiting for an answer, the passed check and two changed files.](../public/screenshots/run.webp)

When an agent asks something, the question appears with numbered answers. Everything that does not
depend on your answer keeps going. **Stop** ends every agent of the run.

### Step 6: take the result

Each step ends **done**, **failed**, **stopped** or **not run**. Everything the agents changed waits
on its own branch in your project. Review it as you would a colleague's, and merge it when you are
happy with it.

If **Learn from this run** was on, open **Playbook** and press **Keep** on the notes worth keeping.

### Step 7: hand a whole goal to Auto

**Before your first Auto run**, open **Settings → Auto**. **Full access for agents (YOLO)** is on by
default: agents act without asking and use your sign-ins. Turn it off if you want each agent app to
ask first. See [Full access](#full-access).

Press **＋** next to **Tasks** (⌘N), choose **Auto**, write the goal in one sentence and press
**Run**.

![The new task screen with Auto chosen: a goal asking RigOne to let people export their invoices as CSV from the billing page, with tests, the Auto profile next to the modes, and the line saying that RigOne plans the goal, chooses agents and coordinates their work.](../public/screenshots/tutorial-auto.webp)

OneBrain picks the agents, builds workflows for each part of the goal and keeps going until checks
and reviews prove the work. Questions for you collect in **Needs you**. Read more in [Auto](#auto).

### Tips

- **One job per agent.** Small agents are easier to reuse and to fix.
- **Only the writer writes.** Keep readers and reviewers on **Look only**.
- **Prove every change.** Put a check after each step that changes code.
- **Mix vendors.** A second opinion from another vendor catches what one model misses.
- **Watch the cost.** The spend beside the model shows what a task has cost so far; see [Analytics
  and costs](#analytics-and-costs).
- **Not sure how to start?** Ask [OneBrain](#onebrain). It plans with you and chooses the way.
- **Let RigOne draft the setup.** [Generate project setup](#generate-project-setup) proposes agents
  and workflows from your repository.

## The window

On the left is a narrow **rail** of icons, then the **side panel** with your project, then the screen
you opened. Project tabs run along the top when more than one project is open.

![The list opened with ⌘K over the window: every section with its G shortcut, including Today, Teams, Playbook and Materials, and the rail and side panel behind it.](../public/screenshots/search.webp)

### The rail

Point at an icon to see its name: **Search** (⌘K), **Home**, **Today**, **Project workshop**,
**Terminal** (⌘`), voice, your phone and **Settings**. You can pin tools from the workshop next to
Today. A question that waits for you shows here as a tile that grows into the question panel.

### The side panel

- **The project menu** at the top switches projects and adds new ones.
- [OneBrain](#onebrain), [Today](#today), [Marketplace](#marketplace) and [Teams](#teams) come next.
- **Tasks** lists your tasks, by state or by repository, with your pinned and recent ones. **＋** (⌘N)
  starts a new one. Tasks come back after a restart.
- At the bottom: plan limits of your agent apps.

Under the message field you see the folder and the branch a task works on.

![Project branches opened under the message field: main, and the branch of a step copy.](../public/screenshots/github-panel.webp)

### Project workshop

**Project workshop** holds everything you build for a project. You can pin it to the side panel.

| Place | Shortcut | For |
| --- | --- | --- |
| [Overview](#overview) | G P | The whole project on one page |
| [Agents](#agents) | ⌘1 | The roles that do the work |
| [Workflows](#workflows) | ⌘2 | Steps in a row, on a canvas |
| [Triggers](#triggers) | ⌘5 | Runs that start on their own |
| [Playbook](#playbook) | ⌘6 | Notes and skills that go into prompts |
| [Materials](#materials) | ⌘7 | Material prepared for steps |
| [Skills](#skills) | — | The skills your project gives its agents |
| [Lab](#lab) | ⌘8 | Test agents on your own cases (a plugin) |
| [Analytics](#analytics-and-costs) | — | What agents spent, and on what |
| [Generate project setup](#generate-project-setup) | — | Draft agents and workflows from your repository |

### Terminal

**⌘`** opens a terminal in your project folder, in a drawer under the screen you are on.

## Concepts

The same words appear on screen, in messages and in this guide.

| Word | Meaning |
| --- | --- |
| **Project** | A folder on your Mac that you added to RigOne. |
| **Agent app** | The program that does the work, such as Claude Code or Codex. |
| **Agent** | A role: one job, its instructions, an agent app, a model and permissions. |
| **Workflow** | A saved graph of steps you can run again. |
| **Step** | One tile in a workflow. An arrow between steps means "runs after". |
| **Task** | One line of work in the side panel: a conversation, a run or an Auto goal. |
| **Run** | One execution of a workflow. |
| **Check** | A command RigOne runs itself to see whether the work holds. |
| **OneBrain** | One place per project that takes your request and hands work to the right agents. |
| **Auto** | OneBrain plans, runs and verifies a whole goal for you. |
| **Team** | Agents with roles that keep working on one area, with routines and results. |
| **Routine** | Work a team repeats at a set time. |
| **Today** | What waits for you and what your teams did, on one page. |
| **Project workshop** | The place for a project's agents, workflows, triggers, Playbook and more. |
| **Needs you** | One list of every decision waiting for you. |
| **Note** | Something learned in a run, used in future prompts once you approve it. |
| **Skill** | Instructions an agent uses when they fit, kept in a `SKILL.md` file. |
| **Materials** | Named sets of text, images and PDFs prepared for the steps that need them. |
| **Connection** | A tool server an agent may use, such as a browser or an issue tracker. |
| **Marketplace** | Ready agents, plugins, connections, skills and workflows to add. |
| **Organization** | People who share projects, computers and a library of skills, agents and workflows. |
| **Plugin** | A signed package that adds a part to RigOne, such as Lab or Discord. |
| **Spend** | What agents cost, counted per task and in Analytics. |

## OneBrain

**OneBrain** is one place per project that takes your request and hands work to the right agents. It
sits at the top of the side panel. Say what you need in your own words; you do not have to choose
between a task, a goal and a team first.

![OneBrain in client-website asking How can I help with this project?, with a request typed about a CSV export, an email when an invoice is paid and the date format, and Materials, Connections, Where and the branch under it.](../public/screenshots/one-brain.webp)

- **It answers, plans or delegates.** It can work alone, plan with you, start [Auto](#auto) or
  propose a [team](#teams). It also works with the teams your project already has.
- **Changes go to tasks.** OneBrain does not edit files itself. Each change becomes a task in its own
  copy of your code, and tasks can run side by side.
- **It asks first.** Another agent app, account or premium model needs your OK, unless you named it.
- **You choose where work runs.** With an organization connected, that is this Mac, a server or
  automatic.

### From a task to your branch

A task card in OneBrain lets you merge the task's work, open its pull request or move the changes to
your folder. **When a task is done** decides this for the whole project: **Merge it right away**,
**Open the pull request and wait for me** or **Leave the changes in the folder**.

### Results

**Results** keeps every task's full report and OneBrain's long answers. Questions are cards you
answer on the spot, live tasks have their own group, and finished work has one row per task, grouped
by day. Search by file or pull request, and mark what you have read.

### Start over

**Start over** clears the OneBrain conversation. Its memory, earlier conversations and running tasks
stay.

## Tasks

**Tasks** (⌘3) is where you give work to agents: talk to one agent, run a workflow, hand a goal to
Auto and answer what agents ask.

### A new task

Write what you want under **What should I do?** and pick how it runs:

- **Auto** — RigOne picks the agents and works until the goal is verified. See [Auto](#auto).
- **Plan first** — RigOne writes a task list first; nothing runs until you start it.
- **One agent** — one agent works on it in this folder.

With **Auto** you can also turn on **Design first**: RigOne studies your screens, asks questions and
shows a preview you comment on. Building starts when you approve the design.

![A new task in client-website: a goal typed under What should I do?, the modes, Materials · None, the agent app, model and effort, and the tasks in the side panel.](../public/screenshots/tasks.webp)

Under the field:

- **＋** adds files or photos (⌘U) or a folder. You can also drag them onto the field.
- **Materials** attaches a set of materials, and **Connections** picks the tools this task may use.
- **Where** picks the computer the task runs on, and the branch on the right the folder it works in.
- **Record screen** records up to 15 minutes; see [Screen recordings](#screen-recordings).
- The model button picks the agent app, model and effort.

![The model button opened: the agent app, the models Claude Code offers, the effort slider and YOLO mode.](../public/screenshots/model-picker.webp)

### Talking to an agent

Enter always takes your message. While the agent is busy, your messages wait in order, and you can
edit, move or remove them before they go out. While an agent works, **Stop** takes the place of
**Send**.

| Command | Does |
| --- | --- |
| `/run` | Start a workflow |
| `/ask` | Start one agent |
| `/tasks` | Break the goal into tasks you review before anything runs |
| `/start` | Start a command and keep it running |
| `/history` | What has run in this folder |
| `/stop` | Stop the run that is going |

Type `/` for every command and skill, and **@** to point at a place in the project or to call one of
your saved project agents.

- **What changed.** Each answer lists the files it changed. Read the changes, comment on them, or
  **Undo** them.
- **Conversation length.** A ring shows how full the conversation is. When it fills up, the agent
  keeps a summary and continues on a **Fresh page**.

### Past conversations

**⌘K** searches your conversations in every project. Reopen one to carry on where it stopped. A new
conversation gets a title on its own; a name you set yourself is kept.

### Review a plan before it runs

Ask for a plan and it opens on a canvas beside the conversation. Click a block or select text to
comment on it, answer the agent's questions by picking an option, and send your notes; the agent
revises the plan. When it is right, choose **Build it in Auto** or **Break into tasks**.

### Running a workflow

Type `/run` or press **Show workflow** in a task's header. **Agents** at the bottom of the plan sets
how many may work at once. Then press **Run workflow**.

RigOne first checks every step's model, effort and permissions, and names a step that will not work.
For a heads-up about cost, turn on **Warn about spending** in [Settings → Runs](#runs). RigOne warns;
it does not stop the run.

### Watching a run

- **The stream** in the middle shows what each agent said, in order. Each command an agent ran folds
  under its line; click the arrow to see the command and its output.
- **The plan** on the right shows every step's state and what it waits for. Click a step to open it.
- **Questions** appear at their step with numbered answers. Everything else keeps going.
- **Outcomes** — every step ends **done**, **failed**, **stopped** or **not run**.

**Settings → Appearance → Conversation view** shows the stream as a **Terminal** log or as **Agent
chat** bubbles.

### When work is interrupted

RigOne picks work up again after a usage limit, a lost network, a crash or a restart. Turn this off
with **Go on with interrupted work** in **Settings → Auto**. Work you stopped or paused stays that
way, and a run paused for an update waits for **Continue**. Your Mac stays awake while an agent
works.

### Stopping

**Stop** ends every running agent and checks that the processes are really gone. **Interrupt** stops
only what the agent is doing now, so it can answer you.

## Auto

Give OneBrain a goal in one sentence and choose **Auto**. It picks the agents and skills it needs,
builds a workflow for each part of the goal, runs them and keeps going until every part is verified.
You can keep talking to it while it works.

![An Auto goal, Export invoices as CSV, at work: OneBrain asking which date format the CSV should use, and Agents & work on the right with 2 of 5 parts done under Needs you, Working now, Waiting to start and Done, and Open workflow.](../public/screenshots/run-panel.webp)

- **Done means proven.** A part counts as done only when checks and a review prove it. An agent
  saying so is not enough.
- **Agents & work** on the right shows every part of the goal under **Needs you**, **Working now**,
  **Waiting to start** and **Done**. Open a part to see what it does and what went wrong.
- **Goals are saved.** A stopped goal can be resumed later, and a running goal carries on after
  RigOne restarts.
- **Results** wait on a branch. Auto can push and open a pull request only when you allow it.
- **One plan, one picture.** A goal's plan opens as one workflow with a start and an end. Click a
  part in the list to zoom to its steps; **Show everything** shows the whole plan again.

### Auto profile

**Auto profile** decides how strong the models Auto may give each kind of step are: **Low**,
**Balanced**, **Max** or **Ultra**. Ultra also allows the strongest models for plans, analyses and
final reviews. The choice is remembered per project.

### When an agent app runs out of usage

RigOne saves the work so far and carries on in another agent app you allowed. Set the order under
**Fallback models** in **Settings → Models**, or for one agent in its own form. **Settings → Auto**
sets from which percent of a plan RigOne warns and switches agent apps. If no other app may take
over, the work waits for the reset.

![Plan limits of Claude Code: the 5-hour limit at 34% and the weekly limit at 21%.](../public/screenshots/plan-limits.webp)

### Pause, take over, stop

- **Take over** stops OneBrain's current reply; running workflows keep going.
- **Pause Auto** starts no new work until you press **Resume**.
- **Stop Auto** asks first, then saves the goal where it reached.

### Full access

**Full access for agents (YOLO)** in **Settings → Auto** lets agents act without asking, using your
sign-ins, like when you run them with YOLO in a terminal. **It is on by default.** Every step still
works in its own copy of your code. Turn it off to let each agent app use its own, safer permission
mode. **YOLO mode** in the model button makes the same choice for one conversation.

### Needs you

Every decision that waits for you sits in one list, **Needs you**: questions, approvals, design
reviews and results to confirm. Send your answer, or **Dismiss** a question without answering it.
macOS tells you when a decision waits while RigOne is in the background.

### Design review

When a part changes the interface, **Needs you** shows **Design review** with the agent's screenshots
of each changed screen, before and after.

- **Comment on a spot.** Click the screenshot where something should change, write what, and send it.
  The same agent fixes it.
- **Open preview** starts the page, when the project has one, so you can try it.
- Approve it when it is right.

### When a part keeps failing

RigOne stops repeating the same try and asks what to do. A part you accept as it is stays marked
**Accepted with a recorded gap**, so the goal never looks more finished than it is. You can also set
**A final check** for a project: commands RigOne runs once on the finished result, before the goal
closes.

## Today

**Today** (⌘4) is one page to open in the morning.

![Today: a question waiting under Waits for you, asking whether the page should open with monthly or yearly prices, with an answer for each and a field for your own words, then Since your last visit and Now.](../public/screenshots/today.webp)

- **Waits for you** — questions, results and alarms from your teams. Answer them here.
- **Since your last visit** — what finished while you were away.
- **Now** — what is working, and which teams keep watch.

## Projects side by side

Every project you open becomes a tab. Up to three projects can sit side by side in one tab, each with
its own tasks and runs — a run keeps going in one while you work in another.

![Two projects side by side in one split tab: client-website, where Ship a feature waits for an answer from Second opinion, and docs-site, with a new Auto task being written.](../public/screenshots/projects.webp)

- **⌘⌥\\** shows another project beside the one you are in.
- **Drag a tab** onto another to join them, or onto the empty strip to take it out.
- **Drag the edge** between panes to resize; a double-click shares the width evenly.
- A dot on a tab says whether the project is working or waiting for you.

Tabs and panes come back after a restart. To rename or remove a project, use the project menu.

### Task windows (experimental)

Turn on **Task windows** in **Settings → Feature flags** to keep up to ten tasks, from any project,
on one screen. Open a task in a window from its menu, then split, move, swap and resize the windows
with keyboard shortcuts, much like panes in a terminal multiplexer. Settings set how many windows fit
on one screen and how they are arranged. The feature is off until you turn it on.

## Search and keyboard shortcuts

**⌘K** finds everything: places, commands, workflows and messages. Type a sentence, a command or a
file name to search the conversations of every project, also closed ones, Auto goals and team chats.
Pick a result to open that message. The first search index can take a few minutes to build.

**⌘F** searches the conversation you have open. Press **?** outside a text field for a short list of
shortcuts, and **⌘/** for all of them.

| Keys | Does |
| --- | --- |
| ⌘K | Find anything, in every project |
| ⌘F | Find in the open conversation |
| ⌘N | New task |
| ⇧⌘N | New team |
| ⌘1 … ⌘9 | Agents, Workflows, Tasks, Today, Triggers, Playbook, Materials, Lab, Settings |
| G, then a letter | Go to a place, such as G A for Agents, G I for Today or G E for Teams |
| ⌘T | Open a project |
| ⌘O | Add a project folder |
| ⌘⌥\\ | Show another project beside this one |
| ⌘⌥1 … ⌘⌥9 | Pick an open project |
| ⌘` | Terminal |
| ⌘, | Settings |
| ⌘U | Add files or photos to your message |
| Esc | Close |

## Reviewing a step

Click a step in the plan to open it. You see what it was given, what it said, what it changed and
what it cost. Under **Changed lines** it reads like a review in your editor.

![The Fix step of Ship a feature: the changed lines of validate.ts and its test, a comment on a line, and one comment waiting to be sent to the agent.](../public/screenshots/review.webp)

- **Comment on a line.** Click a line, write a comment, then **Send comments to the agent**. The
  agent gets one message naming every file and line, and carries on.
- **Open in editor** opens the file at that line in your own editor.
- **Functions and types changed** are listed with every place that uses them.
- **Preview this step.** Type your start command — such as `npm run dev -- --port $PORT` — and press
  **Start the app from this step**, then **Open preview**.
- **Saved versions.** RigOne keeps a version after each turn. **Go back to this version** restores
  one, and keeps what is there now too.

![The Fix step: two functions and types changed, the sign-up page of the app running from the step under Preview this step, and three saved versions of the files.](../public/screenshots/review-tools.webp)

If two steps changed the same file differently, nothing is mixed: RigOne names the step and the
files, and keeps both versions.

## Checks and reviews

When a step finishes, RigOne runs the checks itself. It does not ask the agent whether it worked. You
see three things apart: **what the agent said**, **what the checks found** and **what you approved**.

- **"Nothing ran" is never a pass.** A command that ends without an error but ran no tests does not
  count.
- **Old failures are not blamed on the change.** A failed check runs again on the code without the
  change, to tell old failures from new ones.
- **Unstable tests** outside the change pass with a warning that names them.
- **No repeated work.** A check that already passed on the same code is reused.
- **A clear reason.** A failed check says first which tests failed or what stopped it.

A **review** is a step where another agent — often from another vendor — reads the work. In Auto, a
failed review sends the work back for a fix.

**Formal checks** is a plugin from the [Marketplace](#marketplace) that checks the rules of a project
on demand from an Auto goal.

## Where the changes go

Each step works in its own copy of your code, so agents never trip over each other. When the run
ends, the work is combined on one new branch in your project.

- A workflow pushes nothing. A pull request is opened only when you ask for it or allow it.
- Nothing reaches your own branch until you merge it — or until you choose **Merge it right away**
  for a project; see [OneBrain](#from-a-task-to-your-branch).
- RigOne can watch an open pull request and tell you what happens to it.
- If two steps changed one file differently, both copies are kept and RigOne tells you where.
- Old copies are cleaned up on their own when the disk runs low (see [Storage](#storage)).

## Analytics and costs

RigOne counts what your agents spend: per task, and over time in **Analytics**. Totals include every
turn whose price RigOne knows. A task that shows **$0.00** may still have used tokens.

### What a task has spent

**Task options** beside the message field show **Spent on this task**: the cost of the whole task
with the workflows it started, the tokens, how much came from cache and the agent time. The same
panel shows the folder, where the task runs and who can see it.

![Task options of Ship a feature: Materials, Repositories, Usage with Spent on this task $0.60, 231k tokens with 82% from cache and four minutes of agent time, and Task details.](../public/screenshots/task-spend.webp)

A step shows its own cost in its header, too (see [Reviewing a step](#reviewing-a-step)).

### The Analytics screen

Open **Analytics** from the Project workshop or with ⌘K. Pick a **Period**: **7 days**, **30 days**,
**90 days**, **All time** or **Custom** — click two dates to set a range.

![The Analytics screen over 30 days: $183.52 spent in 408 agent turns, 44.3M tokens with 81% read from cache, 9 tasks and 11 hours of agent time, a bar chart of spend per day, Apps with Claude Code, Codex, Gemini CLI and OpenCode, Models, Effort and People, and Spend per task led by Export invoices as CSV.](../public/screenshots/analytics.webp)

- **The totals** — **Spent**, **Tokens** (with how much was read from cache), **Tasks** (with the
  average per task) and **Agent time** (with the model used most).
- **Spend per day** — a bar for each day in the period.
- **Apps**, **Models**, **Effort** and **People** — how many agent turns went where, and what they
  cost.
- **Spend per task** — every task with its project, apps, turns and tokens, most expensive first.

Good to know:

- A turn whose price RigOne does not know is not in the total, and Analytics says so.
- OneBrain's turns record no person, so they show as **Not recorded** under people.

## Agents

An agent is a role you define once and use in any workflow. **Agents** (⌘1, in the Project workshop)
lists them with their access, model and effort. Click one to read it; press **Edit** to change it.

![Builder opened read-only: its instructions, model, access, and skills and connections, with Share, Evaluate, Duplicate, Delete and Edit at the top.](../public/screenshots/agent-detail.webp)

### What an agent holds

- **Role** — a **Name**, **What it does** and **Instructions**.
- **Model** — the agent app, model and effort. The list comes from your installed app. You can also
  send it through your own **Model gateway**, use a local model through Ollama or LM Studio, and set
  **Fallback models** that take over at a usage limit.
- **Access** — **Can it change files**: **Look only**, **Ask first** or **Work freely**. **Can it
  reach the web**: no, or read and search.
- **Give up after** — 10 minutes, 30 minutes or no limit.
- **Skills and connections** — what it may use beyond its instructions, including which of your own
  plugins and MCP servers it gets: all, chosen ones, or none.

![Edit Builder on the Model tab: Runs with Claude Code, Model source, Model gateway Straight to the agent app, the models with Refresh models, the effort and Give up after.](../public/screenshots/agent-edit.webp)

**Evaluate** tries the agent in the [Lab](#lab). **Duplicate** copies it.

### Create from description

**Create from description** drafts an agent from one sentence. The draft says what it guessed and
why, so you can fix it before you save.

### Bring a setup from another project

**Import setup** reads a project's own agent-app files — `.claude/`, `.codex/`, `.agents/` — and
turns them into RigOne agents, skills and workflows. It only reads files; nothing runs. To copy from
another RigOne project, choose **Import setup from project** in the Project workshop. Secrets and
history are never copied.

![The Agents screen: Scout, Builder, Needle and Second opinion in a list, each with its file access, model and effort, under Create from description.](../public/screenshots/agents.webp)

## Workflows

A workflow is what you build on the canvas and run again. **Workflows** (⌘2, in the Project workshop)
lists them with their steps and how the last run ended. The play button runs one straight away.

![The Workflows screen: Ship a feature, Fix a bug and Review a pull request under Saved workflows, each with its description, steps, agents, how often it was used and its last run, and Share, Run, Duplicate and Delete.](../public/screenshots/workflows.webp)

### The canvas

Steps are tiles, joined by arrows that mean "runs after". **Add** offers five kinds of step:

- **A step an agent does** — a piece of the work.
- **A step that leaves a command running** — starts your app so later steps can test it.
- **A step that runs a check** — RigOne runs a command and records what it found.
- **A step that asks you** — the run waits for your answer.
- **A way back, to try again** — a loop from a check back to the fix, with a limit.

Two steps after the same step run at the same time. A step with several arrows in reads every handoff
it receives. A step can also run several copies of itself (×3) when you want more than one take. A
badge in the header counts what needs fixing, each with a button that fixes it.

### The step panel

Pick a tile to set it up in the panel on the right: **Who does this**, a **Name** and **What to do**.
More settings — where it works, timeout, what happens **If this step does not pass** — fold away
until you need them. A check step has its **Command to run** and the tests it must confirm.

![The step Fix selected on the canvas of Ship a feature, with its panel beside it: Builder under Who does this, its name and what to do, Materials, 13 more settings and Delete step.](../public/screenshots/workflow-step.webp)

**Workflow settings** in the header sets which files a fresh copy brings along and the workflow's
context.

![Workflow settings open beside the canvas of Ship a feature: its description, Files in fresh copies with Protect working copies, and additional input patterns with Preview selected files.](../public/screenshots/workflow-panel.webp)

## Triggers

**Triggers** (⌘5) start a workflow without you pressing Run. There are three sources: a **Schedule**,
such as every hour, every 5 hours or every day at a set time; **Linear**, where an issue newly
assigned to you starts one run; and **Discord**, where a mention of your bot starts one (with the
Discord plugin from the [Marketplace](#marketplace)).

![Triggers › Edit Linear trigger on its own page: Connector Linear, the environment variable with Test connection, When an issue is assigned to you, the workspace, Check every and the workflow, with Delete, Cancel and Save.](../public/screenshots/trigger-form.webp)

Press **Create trigger** and choose the connector. A schedule needs only the time, the workspace and
the workflow. For Linear, set:

- **Environment variable name** — where your Linear key is. RigOne also reads it from
  `~/.rig-one/env` when the app has no such variable. **Test connection** checks it.
- **Workspace** — the folder the run works in.
- **Check every** — 1, 5, 15 or 60 minutes.
- **Workflow** — what runs.

One issue starts one run, even after a restart. Issues already assigned before you create the trigger
do not start runs. A disabled trigger shows how many issues wait to start and lets you discard them.
Triggers work while RigOne is open.

A **Discord** trigger asks for the **channel ID** and the environment variable that holds the bot
token, and can test the connection. A message that mentions the bot becomes the task; agents in the
run can reply in Discord, and the bot never starts a run from its own messages.

![The Triggers screen: a Linear trigger that starts Fix a bug every 5 minutes, a Discord trigger that starts Ship a feature when the bot is mentioned, both switched on, and a Linear trigger for Review a pull request every 15 minutes, switched off.](../public/screenshots/triggers.webp)

## Marketplace

**Marketplace**, in the side panel, has ready parts for your project under **Agents**, **Plugins**,
**Connections**, **Skills** and **Workflows**.

![The Marketplace on its Agents tab: Who do you need today?, with Code reviewer, Bug hunter, Security auditor and Release manager, each with Add.](../public/screenshots/marketplace.webp)

- **Agents** — read how one works before you **Add** it to your project. Ready agents only read
  through your connections.
- **Plugins** — signed packages that add a part to RigOne; RigOne refuses anything else. **Lab**
  comes installed. A change works after RigOne restarts.
- **Connections** — services such as GitHub or Linear. You sign in with the service or paste a key;
  see [Connections](#connections).

## Overview

**Overview** (G P) shows the whole project on one page. **Summary** comes first: **Needs your
attention**, a short list of what to look at, and one line each for **Score**, **Agents**,
**Workflows**, **Playbook**, **Changes** and **Triggers**. Tabs hold the details.

![Overview of client-website on the Summary tab: Needs your attention, and below it a line each for Score, Agents, Workflows, Playbook, Changes and Triggers.](../public/screenshots/project.webp)

- **Score** — how easily agents find their way in this project; see [Score](#score).
- **Repository** — branch, changes, branches, size on disk and largest folders.
- **Agents** and **Workflows** — with a **Fix** button where something needs a change.
- **Playbook** — instruction files, skills and new lessons to review.
- **Automation** — triggers and the Auto rules.

**Open in** opens the project in your editor.

![The Repository tab of the Overview: the branch main up to date, nothing to commit and the last commit, local and remote branches with the step copies, the size on disk and the largest folders.](../public/screenshots/overview-repository.webp)

### Generate project setup

**Generate project setup**, in the [Project workshop](#project-workshop), reads your repository and
proposes agents, skills and workflows for it. Add your own guidance if you like, press **Generate
project setup**, and talk to the lead agent to adjust. Nothing changes until you choose **Apply
setup**; **Undo** brings back the files from before.

![Generate project setup on the Instructions tab: guidance for the lead agent typed in, the three stages Understand the project, Build the setup and Check and refine, and the project folder below.](../public/screenshots/project-setup.webp)

## Score

**Score** tells you how easily agents find their way around a project, out of 100. An agent reads the
repository — instructions, layout, tests, scripts, checks — and rates it on the things that make
agent work go well or badly here. Every weak spot comes with what to change, and one click starts a
task that changes it.

![The Score tab of the Overview: 78 out of 100, Agents find their way, with a few rough spots, and the criteria with the weakest, Fast test feedback, open on its finding and recommendations.](../public/screenshots/score.webp)

### Analyse a project

Open **Overview** (G P) → **Score** and press **Analyse project**. Once the project has a score, the
button says **Analyse now**.

- The agent **only reads**. It cannot change a file or run a command.
- The tab shows how long it has run and what it is reading.
- It takes a few minutes and stops after 20. **Stop analysis** cancels it at any time.
- If it fails or you stop it, the previous result stays.

### What it rates

There is no fixed checklist. The agent picks **4 to 10 criteria** that matter for this project — for
example the agent instructions, how fast tests give feedback, one command that checks everything,
clear patterns in the frontend and backend, naming, and written-down decisions. Each criterion gets a
score from 0 to 100, and the total is their plain average.

| Score | What it says |
| --- | --- |
| 90–100 | Agents move through this project without friction |
| 75–89 | Agents find their way, with a few rough spots |
| 50–74 | Agents get stuck in several places |
| 0–49 | Agents struggle to find their way here |

Green from 75, amber from 50, red below.

### Read the result

The card at the top shows the total, a short summary and which agent did the analysis. The criteria
follow, weakest first. Open one to see its **finding** — what the agent saw, naming the files — and
its **Recommendations**.

The score also shows in the Overview **Summary**. A criterion under 50 appears there under **Needs
your attention** as the **Weakest point**.

### Fix a weak spot

**Run a fix** (▷) beside a criterion opens a new task named **Fix:** and the criterion, and hands the
agent the finding and the recommendations, asking it to make the change and check that it works. It
is an ordinary task: you watch it, answer its questions and review what it changed. Analyse again
afterwards to see the new score.

### Good to know

- [Settings → Score](#score-settings) can repeat the analysis on a schedule or turn Score off.
- The analysis uses your own Claude Code or Codex sign-in, with a strong model at high effort. It
  counts against your plan like any other run.
- The result is `.rig-one/score.json` in the project. Each analysis replaces the last one.

## Lab

**Lab** (⌘8) tells you whether a change to an agent, skill or workflow made the work better — on
cases from your own code, not a generic benchmark. Lab is a [plugin](#marketplace), installed by
default; with it off, its screen and search entry are gone.

![The Lab set Scout on sign-up bugs on its own page: cases in two columns, Scout today and Scout with Opus, with passed and did-not-pass marks, What tells the columns apart and What did not pass.](../public/screenshots/lab.webp)

1. **Evaluate** on an agent or skill, or **Evaluate workflow**, creates a set.
2. **Write cases** — RigOne drafts cases from your project; **Accept** the good ones. You can pick
   the agent that writes the cases and the fixes.
3. **Columns** — the same agent with one thing changed, such as the model.
4. **Run** — every case runs in every column and gets **passed** or **did not pass**.
5. **Propose a fix** under **What did not pass** suggests better instructions.

![The Lab: sets listed by kind in the tabs Agents, Workflows and Skills, with two agent sets.](../public/screenshots/lab-sets.webp)

## Playbook

**Playbook** (⌘6) is what agents carry into their prompts. You stay in control: nothing an agent
learns is used until you approve it.

![The Playbook screen: Health above the tabs Waiting for you, Instructions and notes, Skills, Shared files and Earlier notes, and suggested notes waiting for Keep or Discard.](../public/screenshots/knowledge.webp)

- **Waiting for you** — notes agents suggested. **Keep** or **Discard** each one.
- **Instructions and notes** — your instruction files (`AGENTS.md`, `CLAUDE.md`) and kept notes. They
  go into every prompt. **Stop using** takes a note out.
- **Skills** — used when they fit the work. **Add a skill** from a link, your own text, or a
  sentence.
- **Shared files** — what steps passed to each other, as plain files.
- **Earlier notes** — notes this project kept before.

![The Instructions and notes tab of Playbook: AGENTS.md and CLAUDE.md with their sizes, and two notes in use, each with Stop using.](../public/screenshots/knowledge-always.webp)

### Health

**Health** says how much every prompt carries and flags knowledge that is too much, out of date or
not pulling its weight, with a button to fix each finding.

![Playbook Health: five things to look at, with the notes folded under each and Take out of prompts or Review them, above the tabs.](../public/screenshots/knowledge-health.webp)

## Materials

**Materials** (⌘7) holds named sets of material for agents: requirements, notes, screenshots, PDFs.

![The Materials screen: Active and Archived, three sets — two ready, each with Share, and one not prepared yet — each with Archive, and the field to name a new set.](../public/screenshots/context.webp)

1. Name a set and press **＋ Create**.
2. Paste text or screenshots, or **Add files**.
3. Press **Prepare materials** — an agent organises it into topics, findings and open questions.
4. Attach the set to a step, a workflow or a conversation (**Materials** under the message field).

A run keeps the version it started with, so preparing a set again never changes a run in progress.

## Skills

**Skills** shows the skills your project gives its agents, read from `.claude/skills` and
`.agents/skills`. It is read-only; to add one, use **Add a skill** in [Playbook](#playbook).

![The Skills screen: three skills of the project in a list, and release-notes open on the right, read only, with its instructions and Share.](../public/screenshots/skills.webp)

## Teams

A **team** is a group of agents with roles that keeps working on one area — a launch, customer
replies, invoices. A team belongs to a project folder, and each member can use a different agent app
and model.

![The Website launch team on its Work tab: a task that needs attention with Stop, two tasks to do, two finished ones and the activity since the last visit, with the Launch lead, Copywriter, Page builder and Quality checker beside them.](../public/screenshots/teams.webp)

### Start a team

Press **New team** (⇧⌘N) and say in one sentence what to look after or what to prepare. RigOne plans
the team in about half a minute. You can also start from a template, found by role or by result.
Check the members and press **Create team**.

### Work with a team

| Tab | Holds |
| --- | --- |
| **Results** | What the team finished. Accept a result or ask for changes |
| **Work** | What needs you, what happens now, what comes next and what is finished |
| **Calendar** | Routines and planned work |
| **Chat** | Talk to the lead of the team, or to one member |

- **Routines** repeat work, such as every weekday morning. Agree on them in chat or press **Add
  routine**. They run while RigOne is open; a team on a server runs without your Mac.
- **Keeps watch** — a team can watch something and act only when it changes.
- **Failed tasks.** Close a failed task that nobody will repeat. You can restore it later, also from
  your phone.
- **Files.** Give the team materials and connections. Preview what it makes right in RigOne.
- **Share with a link** publishes a read-only copy of a result. Anyone with the link can read it
  until the link expires or you revoke it.

### Rules and costs

**Customize** opens the settings of a team: its people and models, tools, what it knows, costs and
goals, where it works and what it may do. Tools that only read run straight away. Tools that write
ask you first, and you can allow one for good or go back to **Ask me every time**. A team stops when
it reaches its spending limit.

**Close team** puts a team away with its history, and **Restore** brings it back.

## Team projects

A folder can stay private, or belong to a project of an organization so a team shares one setup. This
needs a RigOne account; a private folder works without one.

### Organizations

**Settings → Your organizations** lists your organizations and the invitations waiting for you.
**Create organization** makes one. Open it and press **Invite person** to add people by email. People
are **Owner**, **Admin** or **Member**.

| Page | For |
| --- | --- |
| **Members and invitations** | Who belongs to the organization |
| **Project access** | Who can open which project |
| **Materials and library** | What members share |
| **Computers** | Macs and servers that run its tasks |
| **Connections** | Services its agents may use |
| **Plan and payments** | The plan of the organization |
| **Security** | Encryption and email domains |
| **Activity** | What happened, and who did it |

### Encryption

By default the server can read what members share. An owner or admin can change that under
**Security** with **Turn on encryption**. From then on, only approved computers can read shared
conversations and the library.

- **You cannot turn it off.**
- Members can read and save again after you approve their computers and they update RigOne.
- Keep at least two approved computers. If all of them are lost, nobody can recover the content.
- Readable copies saved earlier stay on the server until you press **Delete unencrypted copies from
  the server**. This cannot be undone.
- The server still sees names, members and roles.

### Connect a folder

Open the project menu at the top of the side panel and choose **Connect to organization**. Pick the
**Organization** and a **Project**, or **Create project**, then **Connect**. The project list then
shows the organization under the folder, or **Private**. **Disconnect folder** removes only the link
on this Mac. Where the folder lives is kept on each computer and never shared.

### Share skills, agents and workflows

**Share** on a skill, an agent, a set of materials or a workflow offers it to the others. Pick the
**Organization** and **Project**, then **Review files** shows exactly what leaves your Mac. RigOne
stops when a file has something that looks like a secret or a path to a personal folder.

Members see it in the **Organization library** and add it to their own project. When you change it,
**Update shared version** replaces the version they see.

### Work on other computers

**Settings → Organization → Computers** lists the Macs and servers that can run your organization's
tasks. Share your Mac there, or send a task to another computer. You can move a whole team between
your Mac and the organization's server, with its rules, library and history. A team on the server
keeps working while your Mac sleeps.

## Settings

**Settings** (⌘9 or ⌘,) sets what RigOne does by default. People most often come here to:

- [install or update an agent app](#agent-apps)
- [change what agents may do without asking](#auto-settings)
- [connect a service](#connections), such as GitHub or Linear
- [change the theme or the language](#appearance)
- [free disk space](#storage)
- [report a problem](#about)

The pages come in six groups:

| Group | Pages |
| --- | --- |
| **Work** | Runs, Auto, Chrome, Limits, Screen recordings |
| **Project** | Project, Score, Connections |
| **Agents** | Agent apps, Models, and a page for each agent app |
| **Account** | Account, About you, GitHub, Remote access |
| **Organization** | Your organizations, and the pages of the one you pick |
| **App** | Appearance, Voice, Keyboard shortcuts, Task windows, Feature flags, Storage, Health check, About |

### Runs

- **Warn about spending** and the amount to warn at. Off by default. RigOne warns; it does not stop
  the run.
- **Minutes for task planning** — breaking a goal into tasks stops after this long.
- **Past runs to keep per project**, and **Learn from runs by default**.
- **Sound** — play a sound when a run ends or an Auto goal is finished.

![Settings → Runs: Warn about spending, Minutes for task planning, Past runs to keep per project, Learn from runs by default, the sound and the tour.](../public/screenshots/settings-runs.webp)

### Auto settings

- **Access** — **Full access for agents (YOLO)** and **Go on with interrupted work**.
- **Usage limits** — **Warn about usage limits**, and from which percent of a plan to **Switch agent
  apps**.
- **Computer and browser** — agents can use apps on your Mac and pages in a browser. Using apps needs
  the macOS **Screen Recording** and **Accessibility** permissions, and you choose the apps. The
  browser tools need Node.js and Google Chrome, and never touch your own Chrome profile.
- **Allowed credential files** lists files steps may read, such as a private registry `.npmrc`.

![Settings → Auto: Access with Full access for agents and Go on with interrupted work, Usage limits, and Computer and browser with the macOS permissions and the apps agents may control.](../public/screenshots/settings-auto.webp)

### Chrome

Let agents work in your own Chrome, with your sign-ins. Press **Connect Chrome**, add the RigOne
extension, then share one tab, a tab group or a whole Chrome profile you use for work from the RigOne
panel in Chrome. Here you choose who may use each shared tab, and **Take the tab back** at any time.

### Screen recordings

Record your screen and voice in the message field to show an agent what you mean. The transcript is
made on your Mac. The agent reads it and looks at the frames it needs. This page downloads the
transcript model, shows the macOS permissions and deletes recordings. They are deleted with their
conversation, or after 30 days.

### Limits

How much runs at once on this Mac: agents, checks and builds. RigOne suggests numbers for your
computer.

![Settings → Limits: Computer limits with the CPU in use, How many agents at once?, Checks at once, Builds at once and Other computers.](../public/screenshots/settings-limits.webp)

### Project

The default agent app, model and effort for new conversations, the default agent for Auto, which
instruction files (`AGENTS.md`, `CLAUDE.md`) agents read, and what happens **When a task is done**.

![Settings → Project: Default conversation with a tab for each agent app, the models and the effort, Screen recordings and Default agent.](../public/screenshots/settings-project.webp)

### Score settings

These settings apply to every project; see [Score](#score).

- **Score projects** turns Score on or off. Off, it disappears from the Overview and never runs.
- **Analyse again** repeats the analysis every day, week or month, or **Only when I ask** (the
  default). It covers only projects that already have a score, while RigOne is open.
- **Analyse with** picks the agent. **Auto** takes the strongest one you have, or choose Claude Code
  or Codex. OpenCode is not used for Score.

![Settings → Score: Score projects switched on, Analyse again every week, and Analyse with Auto, Claude Code or Codex.](../public/screenshots/settings-score.webp)

### Connections

The services and tool servers (MCP) agents may use in this project, each with a switch. **Add from
catalog** offers common services, such as GitHub, Linear and Google Calendar; under **More options** you add your own server or **Import
connections** from your Claude Code or Codex settings. Keys and sign-ins are kept in the macOS
Keychain.

You choose connections for each task, or turn on **Always add to new tasks**. Tools that only read
run straight away. Tools that write ask you first.

![Settings → Connections: Add from catalog, and github, linear and playwright, each with a switch.](../public/screenshots/settings-connections.webp)

### Agent apps

Install, sign in to and update your agent apps in one place — RigOne only updates an app nobody is
using. Pick the editor **Open in** uses, and add **Model gateways** such as LiteLLM.

![Settings → Agent apps: Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI and GitHub Copilot CLI, with Update all, automatic updates and the editor.](../public/screenshots/settings-agent-apps.webp)

| Agent app | Good to know |
| --- | --- |
| **Claude Code**, **Codex** | You can add several accounts and choose one for a project |
| **OpenCode** | Uses the providers you signed in to there |
| **Gemini CLI**, **Antigravity CLI** | With a Google AI Pro or Ultra plan, use Antigravity CLI |
| **GitHub Copilot CLI** | Uses your Copilot plan |
| **ACP agents** | Other agents that speak ACP, such as Cursor, Goose or Qwen, or your own |

Each app has its own page with its sign-in, default model, tool servers and how much of its plan is
used. **Models** sets the **Fallback models** that take over when an app reaches its limit.

![Settings → Claude Code: Setup with its version and sign-in, Updates, Usage with the 5-hour and weekly use of the plan, and the models, tool servers, plugins and skills Claude Code has set up.](../public/screenshots/settings-provider.webp)

### Account and GitHub

**Account** is your RigOne account for [organizations](#team-projects), sharing and Remote access.
**About you** shows what your agents remember about you, and lets you clear it. **GitHub** shows
which GitHub account RigOne uses for this project and what it may do.

![Settings → GitHub: the account acme-dev with Open on GitHub and Refresh, and its username, name, account type, sign-in, permissions, the account for client-website and the accounts signed in on this Mac.](../public/screenshots/settings-github.webp)

### Appearance

![Settings → Appearance: Theme with Seasons, Desert, No background and Create your own, a theme for each place, Reduce motion, the app language, the mode and the accent color.](../public/screenshots/settings.webp)

- **Theme** — **Seasons**, the default, follows the date, **Desert** is a world of its own, and **No
  background** keeps it plain. Set one theme everywhere, or a different one for Marketplace, Teams,
  Conversations and OneBrain.
- **Create your own** — describe a world in one sentence and RigOne makes it, with a live preview. It
  checks that text stays readable by day and by night. You can rename or delete your own themes.
- The app language, light or dark mode, the accent color, **Reduce motion** and the **Conversation
  view** (**Terminal** or **Agent chat**).

### Voice

Talk to RigOne instead of typing: open screens, press buttons, dictate messages and hear short
answers. Turn voice on from the rail, or hold **Ctrl+Shift+Space** to talk. Here you choose the
language, the voice that reads the answers and the model behind it. Voice needs macOS 26 or later.

### Storage

How much disk RigOne uses, part by part — work copies, the build cache, run records, evidence and
conversations — and how much can be freed. **Clean now** removes what builds can make again. Old
evidence is removed on its own, a finished Auto goal frees its temporary copies, and RigOne also
cleans up on its own when the disk runs low.

![Settings → Storage: the space each part uses — work copies, build cache, run records, evidence, conversations and OneBrain workspaces — the free space on the disk, and Clean now with the last clean-up.](../public/screenshots/settings-storage.webp)

### Feature flags

Parts of RigOne that are still being tried out, such as [Task windows](#task-windows-experimental)
and **Whiteboard**. They are off until you turn them on, and may change or disappear.

### About

Your version, **updates** (see [Updating](#updating)), and **Copy diagnostics** for a bug report.
**Report a problem** sends a report to the RigOne team without an account, and shows you all of it
before it goes out.

## Remote access

Follow and steer your work from your phone or tablet while RigOne runs on your Mac. Messages between
the two are end-to-end encrypted. It needs a RigOne account.

![Settings → Remote access: connected, one paired iPhone with View and control and Revoke, what your phone can do, Face ID or Touch ID always on, and the projects available remotely.](../public/screenshots/settings-remote.webp)

### Pair a phone

1. Sign in under **Settings → Account**.
2. In **Settings → Remote access**, turn on **Allow remote access**.
3. Press **Add a phone or tablet** and scan the code. On iPhone, add the page to your Home Screen
   first.
4. Check that the codes match, choose **View and control** or **View only**, and press **Allow**.

![Add a phone or tablet over Settings → Remote access: a QR code to scan, Copy link, and the time left before the code expires.](../public/screenshots/remote-pair.webp)

### What your phone can do

- Answer questions and approvals waiting in **Needs you**, also those of your teams.
- Start an Auto goal, message OneBrain, or stop work.
- Start a conversation or plan work.
- See usage limits and how busy your Mac is.
- Follow teams that run on a server and answer them, also while your Mac sleeps.
- See the RigOne version on both sides and start an update on the Mac, if your phone app supports it.

A page says whether what it shows is confirmed by your Mac. Every action you send shows where it
stands: saved on the phone, waiting for the Mac, accepted, applied, refused or result unknown. An
action with an unknown result is never sent a second time on its own.

Face ID or Touch ID is always on. Full Auto access can only be granted on the Mac. **Revoke** removes
a device at any time, and **Projects available remotely** chooses what the phone can reach.

## Safety model

How RigOne protects your code and your data, and what leaves your Mac. The setting that matters most
is [Full access](#full-access): it is on by default and lets agents act without asking.

- **Your own branch is safe.** Agents work in copies. Their changes reach your branch when you merge
  them, or on their own only if you chose **Merge it right away**.
- **Clashing changes are never mixed.** If two steps changed the same thing, the next step does not
  start and both copies are kept.
- **Stop means stop.** RigOne ends every process an agent started and checks that it is gone.
- **Secrets stay out of sight.** Prompts and secrets are never put on a command line, where other
  programs could read them.
- **Agents see only what they need.** They get a short list of environment variables, unless full
  access is on.
- **Surprises do not break a run.** A message RigOne does not know is recorded and skipped.

### What leaves your Mac

RigOne runs on your Mac and works in your folders. RigOne itself sends no analytics: the Analytics
screen is worked out on your Mac.

| What | Who can read it |
| --- | --- |
| **What an agent reads** | The provider of its agent app, exactly as in a terminal |
| **Triggers and connections** | The service you connected, with your key or sign-in |
| **What you share with an organization** | Its members and, unless [encryption](#encryption) is on, the MonoOne server |
| **Remote access** | Only your Mac and your phone. Messages between them are end-to-end encrypted |
| **A result shared with a link** | Anyone with the link, until it expires (30 days at most) or you revoke it |
| **A problem report** | The RigOne team, only when you send it. You see all of it first |

RigOne also downloads the plugin list from rig-one.io and keeps the last copy for offline use. The
[privacy policy](https://rig-one.io/privacy/) has the details.

## Updating

RigOne can update itself. Open **Settings → About** and press **Check for updates**, then **Download
update**. Every update is verified before it installs.

- **Update now** installs it straight away. RigOne says first how much running work it would
  interrupt.
- **Update when nothing runs** waits until your agents finish.

After the restart, Auto goals carry on by themselves. A paused run shows **Paused for the update**
with **Continue**. If the license agreement changed, RigOne asks you to accept the new version.

Coming from a version older than 1.13.3? Download the DMG from the [latest
release](https://github.com/monoone-dev/rig-one-landing-page/releases/latest) once and replace the
app in Applications. Your agents, workflows and projects stay where they are. What changed in each
version is in the [changelog](https://rig-one.io/changelog/).

After a crash RigOne opens again and offers to send one report about it.

Agent apps are updated separately, in **Settings → Agent apps**.

## Files on disk

RigOne keeps your work in files on your Mac. Almost all of them are plain text you can read.

| What | Where |
| --- | --- |
| Your agents, workflows, skills, notes, triggers, materials and settings | `~/.rig-one/` |
| Keys for model gateways and triggers | `~/.rig-one/env` |
| A project's notes, run history and score | `.rig-one/` in the project |
| One run: plan, handoffs, answers, logs and results | `.rig-one/runs/<time>__<id>/` |
| The search index — safe to delete, it is rebuilt | `.rig-one/rig-one.db` |

Connection keys and sign-ins are kept in the macOS Keychain, not in these files.

**Before you commit `.rig-one/`**, look at what is in it. Notes are meant to be shared. Runs hold
prompts, answers and logs, which can contain private information, so keep them and the search index
out of Git.

## Troubleshooting

**An agent app is not ready.** Open **Settings → Health check**. Install or sign in to the app in
**Settings → Agent apps**, then press **Check again**.

**A run refuses to start and names a step.** Usually a model your agent app no longer offers, or a
connection that is off. Fix that step and start again.

**Gemini CLI does not answer with a Google AI Pro or Ultra plan.** Google no longer serves those
plans there. Use **Antigravity CLI**.

**Auto seems stuck.** Open **Needs you** — a question may be waiting. A step that waits says what
for: a free place, a build, or a usage-limit reset.

**A step cannot read a credential file.** Add it to **Allowed credential files** in **Settings →
Auto**.

**A task says it spent $0.00.** Nothing with a known price has run in this task yet. Analytics leaves
out turns whose price RigOne does not know.

**Organizations, sharing or Remote access ask me to sign in.** They are the parts that need an
account. Sign in under **Settings → Account**.

**Where are my boards?** Boards were removed in RigOne 1.67. Use [OneBrain](#onebrain),
[Teams](#teams) and tasks to plan and follow work.

**My phone shows the pairing screen again.** Remove the phone in **Settings → Remote access** and
pair it again.

**RigOne asks me to accept the license agreement again.** The agreement has a new version. Read it
and accept it to go on.

**An organization says my computer waits for approval.** The organization uses
[encryption](#encryption). Read the code on your screen to an owner or admin, who approves it.

**Something else.** Press **Report a problem** in **Settings → About**, or [open an
issue](https://github.com/monoone-dev/rig-one-landing-page/issues/new) with your RigOne and macOS
versions and what you expected. Issues are public: never paste keys, private code or diagnostics you
have not read.

## Uninstall

1. If you used Remote access, revoke your devices in **Settings → Remote access**.
2. Quit RigOne and move `/Applications/RigOne.app` to the Trash. Your files stay.
3. To remove your data too, delete `~/.rig-one/` and the `.rig-one/` folders in your projects. **This
   permanently deletes your agents, workflows, notes and run history.**

Branches left by runs are ordinary Git branches; delete them with Git if you no longer need them.

Uninstalling does not delete your RigOne account or what you shared with an organization. To have the
account deleted, write to us as the [privacy policy](https://rig-one.io/privacy/) describes.
