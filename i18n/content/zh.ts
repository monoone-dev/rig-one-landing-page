import type { SiteContent } from './types'

export default {
  tour: {
    title: "与 AI 智能体一起开发应用。",
    sub: "在 Auto 模式下，RigOne 会为每一步选择智能体和模型。",
    product: "产品",
    teams: "团队",
    price: "价格",
    download: "下载 RigOne",
    how: "RigOne 如何工作？",
    example: "示例",
    autoTitle: "一项任务，多个智能体",
    autoBody: "Auto 制订计划并分配工作。你可以看到每一步由谁负责、哪些步骤已完成。",
    tryBoard: "试用看板",
    request: "为任务列表添加看板视图。",
    plan: "分析列表",
    build: "拖动卡片",
    check: "检查状态",
    done: "已完成",
    running: "进行中",
    wait: "等待中",
    teamTitle: "组建团队",
    teamBody: "一个智能体制订计划，另一个编写代码，第三个负责审查。每个智能体可以使用不同的工具和模型。",
    meet: "查看团队",
    flowTitle: "保存工作流以便复用",
    flowBody: "在编辑器中连接步骤。代码修复后，测试与审查可以并行执行。",
    replay: "重放修复过程",
    bug: "复现问题",
    fix: "修复代码",
    tests: "测试",
    review: "审查",
    limits: "限额",
    limitTitle: "达到限额怎么办？",
    limitBody: "设置备用模型。RigOne 会自动切换到列表中首个可在其他应用中使用的模型。",
    switchModel: "查看切换",
    reset: "限额重置后",
    ready: "可用",
    active: "使用中",
    out: "已达限额",
    primary: "主要",
    backup: "备用",
    boardTitle: "Auto 如何创建任务看板",
    list: "列表",
    board: "看板",
    todo: "待办",
    search: "搜索",
    mobile: "移动视图",
    login: "登录",
    theme: "深色模式",
    menu: "菜单",
    move: "移至",
    role1: "查找列表保存任务状态的位置。",
    role2: "创建看板，保存每一次卡片移动。",
    role3: "检查移动卡片后列表中的状态是否同步更新。",
    step1: "Orion 发现每个任务已有状态。看板可以按状态分列。",
    step2: "Mika 添加了看板。拖动或选择卡片即可更改状态。",
    step3: "Iris 检查两种视图中的状态是否一致。切换到列表进行比较。",
    works: "刷新后卡片回到原来的列。查看团队如何修复问题。",
    free: "RigOne 可免费用于个人和商业用途。模型供应商按你的套餐另行收费。",
    q1: "可以从一个智能体开始吗？",
    a1: "可以。打开项目文件夹，选择智能体并说明任务。",
    q2: "何时使用工作流？",
    a2: "让 Auto 规划新任务。要重复相同步骤时，将它们保存为工作流。",
    q3: "如果备用模型都不可用呢？",
    a3: "工作可能会暂停。你可以为整个应用或单个智能体设置备用列表。",
    cta: "你想开发什么？",
    back: "上一步",
    next: "下一步",
  },
  meta: {
    home: {
      title: "RigOne — 与 AI 智能体一起开发应用。",
      description: "在 Auto 模式下，RigOne 会为每一步选择智能体和模型。 一项任务，多个智能体",
    },
    features: {
      title: 'RigOne 功能：Auto、工作流、审查、组织和 Chrome',
      description: '由 RigOne 自己验证的 Auto 目标、可视化工作流、像 IDE 一样的审查、共享看板的组织、在你的 Chrome 标签页里工作的智能体、来自 Linear 和 Discord 的触发器，以及签名插件商店。',
      breadcrumb: '功能',
    },
    docs: {
      title: 'RigOne 文档：安装、教程和每个界面',
      description: '安装 RigOne 并跟着简短教程操作：创建智能体、搭建工作流、运行它，再把目标交给 Auto。另有 Score、看板、团队项目和花费的说明。',
      breadcrumb: '文档',
    },
    compare: {
      title: 'RigOne 与 OpenBot、Orca、Paseo、Superset 等产品对比',
      description: 'RigOne 与 OpenBot、Orca、Paseo、Superset、Conductor、Nimbalyst、ChatGPT 应用和 Cursor Cloud Agents 的对比：它能做什么，以及什么时候其他工具更合适。',
      breadcrumb: '对比',
    },
    plugins: {
      title: 'RigOne 插件：Lab 评估与 Discord 触发器',
      description: '可以开启或关闭的 RigOne 部分：Lab 用你自己的用例比较智能体版本，已签名的 Discord 插件在有人提及你的机器人时启动工作流。',
      breadcrumb: '插件',
    },
    changelog: {
      title: 'RigOne 更新日志：版本说明与校验和',
      description: 'RigOne 的每个版本：改了什么，更新时要做什么，以及已签名、已公证安装包的校验和。',
      breadcrumb: '更新日志',
    },
    download: {
      title: '下载 macOS 版 RigOne：已签名的版本和 SHA-256',
      description: '下载为 Apple Silicon Mac 签名并经过公证的 RigOne 应用，核对 SHA-256 后安装。免费，工作中使用也免费。',
      breadcrumb: '下载',
    },
    ogImageAlt: 'RigOne — 编码智能体的控制中心。让它们像团队一样协作，审查每一行。',
  },
  common: {
    skipToContent: '跳到正文',
    homeAria: 'RigOne 首页',
    primaryNav: '主菜单',
    footerNav: '页脚',
    language: '语言',
    englishOnly: '本页内容为英文。',
    enlarge: '查看大图',
    actualSize: '实际大小',
    fitToScreen: '适应窗口',
  },
  nav: {
    features: '功能',
    docs: '文档',
    compare: '对比',
    plugins: '插件',
    faq: '常见问题',
    changelog: '更新日志',
    github: 'GitHub',
    issues: '报告问题',
    download: '下载',
  },
  pricing: {
    title: '价格',
    metaTitle: 'RigOne 团队方案与托管服务器价格',
    lead: '在 Mac 上免费开始使用。可为组织增加成员名额，也可以单独选择由 MonoOne 管理的服务器。',
    period: '计费周期',
    month: '按月',
    year: '按年',
    net: '价格以欧元计，不含增值税。',
    teamTitle: '组织方案',
    teamBody: '选择允许加入组织的人数。',
    serverTitle: '托管服务器',
    serverBody: '为组织提供专用机器，费用与 Team 方案分开结算。',
    freeLimit: '组织最多可有 {seats} 名成员。',
    teamLimit: '最多可选 {seats} 个付费名额。',
    specs: '{cpu} vCPU、{ram} GiB 内存、{disk} GiB 磁盘',
    perSeatMonth: '每人 / 月',
    perServerMonth: '每台 / 月',
    annualSeat: '每人每年 {total}，按年收费',
    annualServer: '每台每年 {total}，按年收费',
    openApp: '在 RigOne 中打开',
    download: '下载 RigOne',
    handoff: '组织所有者在 RigOne 中确认能否购买及应付总额，再通过 Stripe 付款。需要 Mac 应用？',
    compare: '比较方案',
    plan: '方案',
    members: '成员',
    machine: '代理运行位置',
    separatePlan: '取决于组织方案',
    upTo: '最多 {seats} 人',
    ownMachine: '自己的电脑',
    costsTitle: '费用由谁承担',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Start 服务器',
      server_business: 'Business 服务器',
      server_pro: 'Pro 服务器',
    },
    costs: [
      { title: '你支付 AI 模型费用', body: '可使用 Claude Code、Codex、Gemini、Antigravity、OpenCode 或通过 ACP 接入的引擎。根据供应商的要求，连接订阅或使用 API 密钥。兼容的引擎可使用 Ollama 或 LM Studio 提供的本地模型。AI 用量如产生费用，由供应商向你的账户收取。' },
      { title: 'MonoOne 承担机器费用', body: '服务器价格涵盖专用机器，基础设施费用由 MonoOne 承担。如果供应商支持，建议为无人值守的任务使用 API 密钥。' },
    ],
    faqTitle: '常见问题',
    faq: [
      { question: '选择服务器必须使用 Team 吗？', answer: 'Free 和 Team 均可选购服务器。Team 用于增加成员名额，服务器单独订阅。' },
      { question: '增值税如何计算？', answer: '页面价格不含增值税。Stripe 根据账单信息计算适用税额，并通过 VIES 验证欧盟增值税号码。付款前会显示总额。' },
      { question: '在哪里查看发票？', answer: '组织所有者可从 RigOne 打开 Stripe 账单门户，查看发票并下载 PDF。' },
      { question: '如何取消？', answer: '请在续订前通过 RigOne 取消。已付费的服务可以使用到当前周期结束。Team 和服务器可分别取消。' },
    ],
  },
  theme: {
    label: '主题',
    light: '浅色',
    dark: '深色',
    system: '跟随系统',
  },
  home: {
    titleStrong: '把一个任务交给一组编程智能体。',
    titleSoft: 'RigOne 运行测试，你阅读每一行改动。',
    sub: '一款免费的 Mac 应用，支持 Claude Code、Codex、OpenCode、Gemini CLI 和 Antigravity CLI，使用你在各家服务商的订阅。',
    download: '下载 macOS 版',
    version: '版本 {version}',
    facts: '免费 · macOS 13 或更高版本 · Apple Silicon · 已签名并经过公证',
    docs: '阅读文档',
    steps: {
      title: '一个任务，从头到尾',
      lead: '在演示项目 client-website 中，同一个邮箱可以注册两次。应用的四个真实界面和一段录屏展示了修复过程。选择一个界面即可以全尺寸打开。',
      label: '一个任务的步骤',
      items: {
        goal: {
          title: '用一个工作流开始任务',
          body: 'RigOne 为任务挑选一个已保存的工作流，按下 Run workflow 之前你可以更换。',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: '在画布上查看每个步骤',
          body: '箭头表示“在之后运行”：Fix 之后，测试和来自 Codex 的第二意见同时运行。选中一个步骤即可修改它要做的事。',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne 运行测试，你来回答',
          body: 'RigOne 自己运行 npm test，问题会等你回答，不依赖答案的工作继续进行。',
          where: 'Plan · Checks',
        },
        review: {
          title: '阅读每一行改动',
          body: '每一步都显示它花了多少。你可以在任意一行上评论，并把评论发给智能体。',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: '准备好后再合并结果',
          body: '智能体的所有改动都在自己的分支上等待。你合并之前，main 不会有任何变化。',
          where: 'Project branches',
        },
      },
      video: {
        alt: '录屏：在 Ship a feature 的画布上选中 Fix 步骤，在它的指令中加入“Add a test that fails before the fix.”，画布上的卡片随即显示新的指令。',
        play: '播放录屏',
        caption: '来自 RigOne {version} 的录屏，无声音',
      },
    },
    planned: {
      label: '计划中',
      title: '计划中，{version} 版本尚未包含',
      lead: '我们正在开发这些功能。你今天能下载的应用中还没有它们。',
      items: [
        { title: '电脑', body: '把任务发送到你组织中的另一台 Mac，你自己的 Mac 可以继续工作。模型费用由那台 Mac 的所有者支付。' },
        { title: '为团队准备的服务器', body: '在服务器上无窗口运行 RigOne：可以是你自己的服务器，也可以由 MonoOne 为你运行。' },
        { title: '面向团队的付费方案', body: '面向团队和服务器的方案。应用本身仍然免费，工作中使用也免费。' },
      ],
    },
    install: {
      title: '安装，然后校验文件',
      lead: '你需要一台搭载 Apple Silicon、运行 macOS 13 或更高版本的 Mac，并至少安装并登录一个智能体应用。',
      steps: [
        '打开 DMG，把 RigOne 拖到“应用程序”。',
        '在终端中对该文件运行 shasum -a 256，并把结果与本页的 SHA-256 校验和对比。',
        '打开 RigOne。Settings → Health check 会显示哪些智能体应用已就绪。',
      ],
      file: '文件',
      checksum: 'SHA-256',
      copy: '复制校验和',
      copied: '已复制',
      copyFailed: '无法复制。请选中校验和并手动复制。',
      changelog: '发布说明',
      features: '查看全部功能',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: '运行工作流，或先商量一下',
        body: '每个智能体说了什么，按顺序排列，旁边是计划和让运行停下来的问题。设定同时工作的智能体数量，然后按 Run workflow。',
        alt: 'Ship a feature 运行中的 Tasks 界面：信息流中是每个智能体说的话，右侧计划里三个步骤已完成，Second opinion 正在问是现在发布修复还是先清理。',
      },
      review: {
        tab: 'Review',
        title: '像拉取请求一样审查一个步骤',
        body: '步骤改动的每个文件和每一行。点一行即可评论；评论会作为一条消息发给智能体，并注明每个文件和行。',
        alt: 'Ship a feature 的 Fix 步骤：validate.ts 及其测试中改动的行，第 15 行上要求去掉零宽空格的评论，以及 Send comments to the agent。',
      },
      'review-tools': {
        tab: 'Preview',
        title: '预览、版本和它改到的函数',
        body: '从步骤的文件夹启动应用并打开预览，回到它文件的早期版本，并查看每个改动的函数在哪里被用到。',
        alt: 'Fix 步骤：两个改动的函数，各在两处被用到；应用从该步骤在本地地址上运行，带有 Open preview；以及文件的三个已保存版本。',
      },
      projects: {
        tab: 'Projects',
        title: '两个项目并排',
        body: '项目以标签页打开，最多三个可以并排。这里一个项目中的运行在等待回答，另一个项目中正在写一个 Auto 目标。',
        alt: '两个项目并排：client-website 中 Ship a feature 在等 Second opinion 的回答，docs-site 中正在写一个新的 Auto 任务。',
      },
      'agent-detail': {
        tab: 'Agents',
        title: '整个角色都在一个界面上',
        body: '它的指令、所用的智能体应用（Claude Code、Codex、OpenCode 或 Gemini CLI）及模型和思考深度、能否修改文件或访问网络，以及何时放弃。',
        alt: '以只读方式打开的智能体 Builder：它的指令、Claude Code 及其模型和思考强度、可修改和可访问的范围、技能与连接，以及 Share、Evaluate、Duplicate、Delete 和 Edit。',
      },
      canvas: {
        tab: 'Canvas',
        title: '看得见的工作流',
        body: '画布上的步骤由箭头相连，箭头的意思是“在之后运行”。Fix 之后，测试和来自另一家服务商的第二意见同时运行。',
        alt: 'Ship a feature 的画布：Reproduce，然后 Fix，接着 Tests pass 和 Second opinion 并排运行。',
      },
      project: {
        tab: 'Overview',
        title: '整个项目，一页看完',
        body: '先是摘要——各项数字和需要你处理的事项——然后是 Score、Repository、Agents、Workflows、Playbook 和 Automation 各自的标签页。',
        alt: 'client-website 的 Overview（Summary 标签页）：Score 78、四个智能体、三个工作流、Playbook 中九项内容、没有改动、两个触发器，Needs your attention 下有两条新经验。',
      },
      knowledge: {
        tab: 'Playbook',
        title: '智能体知道什么，由你批准',
        body: '智能体建议的笔记在 Playbook 中等你选择 Keep 或 Discard。批准的笔记进入每一条提示词；技能在适合当前工作时使用。',
        alt: 'Playbook 界面：Health 状态良好，每类知识各有一个标签页，两条建议笔记等待 Keep 或 Discard。',
      },
      settings: {
        tab: 'Settings',
        title: '独立窗口中的设置',
        body: '按工作、项目、智能体、账户和应用分类，还有告诉你什么正常的 Health check，以及细分 RigOne 占用的磁盘空间并可在一处清理的 Storage 页面。可选浅色、深色或跟随 macOS，桌面透出的程度，以及强调色。',
        alt: 'Settings → Appearance：应用语言、System、Light 或 Dark、窗口透明度、强调色和对话视图。',
      },
      'run-panel': {
        tab: 'Auto',
        title: '把目标拆成可以跟进的部分',
        body: 'Lead 只问必须问的；Agents & work 把目标的每个部分归入 Needs attention、In progress、Up next 和 Finished，并显示它正在做什么、还需要多久。',
        alt: '一个 Auto 目标 Export invoices as CSV：Lead 询问 CSV 应使用哪种日期格式，右侧 Agents & work 列出五个部分，其中一个进行中的部分展开显示范围和 Open workflow。',
      },
      'boards': {
        tab: 'Boards',
        title: '先规划工作，再交给智能体',
        body: '史诗、功能、用户故事、任务和缺陷，放在团队共享的看板上。每张卡片显示其工作的花费，功能会汇总其下所有内容。',
        alt: '冲刺看板 Product roadmap：Sprint 12 的日期、剩余天数和进度，以及史诗、功能、故事、任务和缺陷各列，每张卡片标有类型、ID 和花费。',
      },
      score: {
        tab: 'Score',
        title: '智能体能多轻松地找到方向',
        body: '一个智能体阅读项目，按这里重要的标准给出满分 100 的评分，最弱的排在最前。每项都附有建议，以及一个启动修复任务的按钮。',
        alt: 'Overview 的 Score 标签页：100 分中的 78 分，Agents find their way, with a few rough spots，六项标准中最弱的 Fast test feedback 已展开，显示其发现和两条建议。',
      },
      'analytics': {
        tab: 'Analytics',
        title: '看清钱和 token 花在哪里',
        body: '7、30 或 90 天内的花费、token、任务和智能体时长，按天显示，并按应用、模型、思考深度、人员和项目拆分，最贵的任务排在最前。',
        alt: '30 天的 Analytics 界面：Spent、Tokens、Tasks 和 Agent time，每日花费，按应用、模型、思考深度、人员和项目的用量，以及按花费排序的任务。',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'Linear 问题触发一次运行',
        body: '选择工作流、工作区和检查频率。一个问题只触发一次运行，重启后也一样。',
        alt: 'Triggers › Edit Linear trigger：Linear 连接器、带 Test connection 的环境变量、分配给你的问题、工作区、Check every 和工作流。',
      },
      'lab': {
        tab: 'Lab',
        title: '用自己的用例衡量改动',
        body: '在只差一处（例如模型）的几列中运行相同用例，看看哪些通过了。',
        alt: 'Lab 测试集 Scout on sign-up bugs：Scout today 和 Scout with Opus 两列中的用例，带有 passed 和 did not pass 标记，以及带 Propose a fix 的 What did not pass。',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: '用手机连接你的 Mac',
        body: '用代码配对手机或平板，选择 View and control 或 View only，并决定它能访问哪些项目。',
        alt: 'Settings → Remote access：Allow remote access 已开启并已连接，一部带 View and control 和 Revoke 的已配对手机，Add a phone or tablet，以及可远程访问的项目。',
      },
      'tutorial-ready': {
        tab: '运行',
        title: '准备运行的工作流',
        body: 'RigOne 为任务挑选一个已保存的工作流；计划显示每个步骤以及它在哪个步骤之后运行。',
        alt: 'client-website 中准备运行的 Ship a feature：RigOne 选择了此工作流的提示，包含四个等待中步骤的计划（每个步骤注明在哪一步之后运行），以及带 Agents 3 的 Run workflow。',
      },
      'task-spend': {
        tab: '花费',
        title: '一个任务花了多少',
        body: 'Spent on this task 统计任务中每一轮智能体对话，包括它启动的工作流。',
        alt: '运行中的 Ship a feature，消息流上方打开了 Spent on this task：两轮智能体对话花费 $0.6000，231k token，82% 来自缓存，智能体时间 4 分钟。',
      },
      'github-panel': {
        tab: '分支',
        title: '结果在哪里等待',
        body: 'Project branches 列出 main 以及各次运行留下改动的分支。',
        alt: 'client-website 窗口，侧边栏底部打开了 Project branches：main 和 rig-one/ship-a-feature/fix（Ship a feature 中 Fix 步骤的分支，在副本 fix-4c1e 中）。',
      },
    },
  },
  honest: {
    title: '故障是产品故障，而不是终端里的噪音',
    lead: 'RigOne 拒绝悄悄做的事。',
    items: {
      scopes: { title: '两个步骤以不同方式修改同一文件时，', body: '后续步骤不会启动，两份副本都会保留。' },
      cancel: { title: '取消', body: '会终止整个进程组，然后核实它确实已经结束。' },
      timeouts: { title: '超时', body: '与取消走同一套受监管的关闭流程。' },
      secrets: { title: '提示词与密钥', body: '走 stdin，绝不走命令行参数。' },
      env: { title: '子进程的环境', body: '按明确的允许列表重新构建，除非 YOLO mode 给予智能体完全访问权限。' },
      unknown: { title: '未知的供应商事件', body: '会被记录并忽略，而不会让运行崩溃。' },
      green: { title: '绿色的退出码', body: '若拿不出测试确实跑过的证据，就不算一次通过的检查。' },
      files: { title: '文件才是事实来源；', body: 'SQLite 索引可以删除后重建。' },
    },
  },
  features: {
    title: '面向编程智能体的 IDE，都在一个窗口里',
    lead: 'RigOne 搭建、运行、审查并记录编程智能体的工作。下面是各部分目前能做的事。',
    groupsLabel: '功能分组',
    groups: {
      auto: {
        title: 'Auto',
        lead: '用一句话给 Lead 一个目标。工作是否已验证，由 RigOne 判断。',
        planned: [],
      },
      workflows: {
        title: '工作流与运行',
        lead: '把步骤编排一次，反复运行，并阅读每一次运行。',
        planned: [],
      },
      review: {
        title: '审查与结果',
        lead: '在任何内容进入你的分支之前，先读一遍改了什么。',
        planned: [],
      },
      project: {
        title: '你的项目',
        lead: '智能体、知识、在你自己代码上的测试，以及这一切花了多少钱，都和项目放在一起。',
        planned: [],
      },
      organization: {
        title: '组织',
        lead: '把项目、它的看板和配置分享给一起工作的人。',
        planned: [
          { title: '电脑', body: '把任务发送到你组织中的另一台 Mac，你自己的 Mac 可以继续工作。模型费用由那台 Mac 的所有者支付。' },
          { title: '为团队准备的服务器', body: '在服务器上无窗口运行 RigOne：可以是你自己的服务器，也可以由 MonoOne 为你运行。' },
          { title: '面向团队的付费方案', body: '面向团队和服务器的方案。应用本身仍然免费，工作中使用也免费。' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: '让智能体在你选定的浏览器标签页里工作。',
        planned: [
          { title: 'Chrome 面板中的对话', body: '在 Chrome 的 RigOne 面板里与智能体对话，以当前标签页作为上下文。' },
        ],
      },
      channels: {
        title: '渠道与手机',
        lead: '从 Linear 或 Discord 启动工作，并在手机上跟进。',
        planned: [
          { title: '更多消息渠道', body: '电子邮件、Slack、Telegram 和 WhatsApp 也能发起工作并接收回复，就像现在的 Discord 一样。' },
        ],
      },
      plugins: {
        title: '插件',
        lead: '只安装你用得到的部分。',
        planned: [
          { title: '其他发布者的插件', body: '除 MonoOne 的插件外，还有经过验证的发布者的插件，以及智能体、团队、技能和工作流的模板。' },
        ],
      },
    },
    items: {
      canvas: {
        title: '可视化工作流',
        body: '在画布上搭建工作流，存成一张可以反复运行的图。一个步骤可以是智能体、检查，或由你做决定的检查点。',
        points: [
          '箭头表示“在之后运行”——顺序来自图',
          '循环、条件分支，以及有上限的重试',
          '有多条箭头指入的步骤会读取它收到的每一份交接',
          '想要多个版本时，可以把一个步骤运行多份（×3）',
        ],
      },
      parallel: {
        title: '真正的并行运行',
        body: '互不依赖的分支在时间上重叠，而不是排队等同一个执行者。',
        points: [
          '选择同时可以工作的智能体数量',
          '可选：运行花费达到你设定的金额时发出提醒',
          '任何步骤开始之前，都会按你已安装的智能体应用核对模型和思考深度',
          '每个已登录的智能体应用的套餐限额，显示在侧边栏底部',
        ],
      },
      run: {
        title: '读得懂的运行',
        body: '每个智能体说了什么，按顺序排列，让运行停下来的问题就固定在你回答的地方。旁边的计划标出每张卡片在等哪一步。',
        points: [
          '问题、启动的命令、输出和花费都放在一起',
          '结果如实说明发生了什么：完成、失败、停止或未运行',
          '主导智能体可以先和你商量——只有 /run 才会开始工作',
          '模型以及 Auto、Plan first 或 One agent 的选择都在消息框下方',
          '任务目前的花费显示在模型旁边；点击可查看 token 和每个智能体的拆分',
          '每条回复都显示写出它的模型和思考深度',
          '用加号按钮添加文件、照片或文件夹，或直接拖到对话中',
          '回车总会接收你的消息；Lead 忙碌时，消息按顺序等待，直到送达',
          '在消息中提及你保存的某个项目智能体即可调用它；它按自己的设置运行',
          'History 可以查找并重新打开项目过去的对话；新对话在第一条回复后获得清楚的标题',
        ],
      },
      review: {
        title: '像在 IDE 里一样审查步骤',
        body: '打开一个步骤，按文件、代码块和行阅读它改了什么。某一行上的评论会发回写下这段代码的智能体，已完成的步骤会在自己的文件夹里继续工作。',
        points: [
          '点一行，写下评论，然后 Send comments to the agent',
          '评论合成一条消息，注明每个文件和行',
          '在编辑器中打开改动的文件并定位到那一行',
          '步骤冲突时：结果会写明被排除的步骤和发生冲突的文件',
          '步骤花了多少，就显示在状态旁边',
        ],
      },
      preview: {
        title: '先试用改动，再决定是否接收',
        body: '从步骤自己的文件夹启动应用并查看，看哪些函数改了、在哪里被用到，还可以回到文件的任何版本。',
        points: [
          'RigOne 启动你的命令，并通过 PORT 提供一个空闲端口',
          '用 Open preview 在独立窗口中打开，或在浏览器中打开',
          '每一轮之后保存一个版本；回退时也会保留当前版本',
          '改动的函数和类型，各自列出用到它的地方',
        ],
      },
      projects: {
        title: '同时打开多个项目',
        body: '每个项目以标签页打开，最多三个并排显示，每个都有自己的任务、运行和问题。每个项目里的工作都会继续进行。',
        points: [
          '标签页会显示它的项目是在工作还是在等你',
          '⌘⌥\\ 会在当前项目旁边打开下一个项目',
          '重启后标签页和窗格会回来',
          '把一个标签页拖到另一个上，即可在同一个分屏标签页中并排显示；彩色方块区分各个项目',
          '实验性的任务窗口：一个界面上最多十个来自任意项目的任务，可用键盘分屏、移动和调整大小',
        ],
      },
      auto: {
        title: '从一句话到经过验证的结果',
        body: '给 Lead 一个目标。Auto 选出所需的角色和技能，为每个部分搭建普通的工作流，一直推进到检查和审查证明工作成立。目标是否已验证由 RigOne 判断，而不是 Lead。',
        points: [
          '所有等你决定的事都在一个列表里：Needs you',
          '从 Low 到 Ultra 的配置档，决定 Auto 给每类步骤用的模型最强能到什么程度',
          '交付前每个仓库只做一次最终检查，已通过的测试不会再跑',
          '智能体应用在步骤中途用完额度时，该步骤会带着已完成的工作，在你允许的另一个应用中继续',
          '写下“approve everything”后，这个目标中不会再有任何事等你批准',
          'Pause Auto 与 Resume；同一个文件夹最多同时进行三个目标',
          'YOLO mode 让智能体在整个对话中拥有完全访问权限；默认值在 Settings → Auto 中设置',
          '重启或更新后目标会自动继续；退出时会说明将中断多少正在进行的工作',
        ],
      },
      plans: {
        title: '运行之前先审查计划',
        body: 'Auto 开始之前，智能体可以把计划写成对话旁边的一个交互式页面。选中文字、写评论并把意见发回去，然后在 Auto 中构建商定的计划，或把它拆成任务。',
        points: [
          '评论固定在你选中的文字上，评论数也保持同步',
          '在 Auto 中构建计划，或把它变成任务',
          'Auto 计划以一个有开始和结束的工作流打开，每个部分各有自己的颜色',
          '点击一个部分即可放大到它的步骤；Show everything 回到整个计划',
        ],
      },
      design: {
        title: '在智能体修改界面时审查它',
        body: '某个部分改动界面时，Needs you 会显示 Design review。它先打开智能体的截图，截图在登录状态下用接近真实的数据拍摄。钉上评论，同一个智能体就会在审查保持打开时修复它们。',
        points: [
          '有网页的项目可以切换到 Live，在运行中的应用上选取元素',
          '新截图会替换旧截图；修改前后的对比会保留',
          '审查会说明改了什么，以及在应用中该看哪里',
          'Approve design 结束这次设计；检查在批准的版本上运行',
        ],
      },
      agents: {
        title: '可复用的智能体',
        body: '角色只需定义一次，就能在每个工作流里复用。打开它时，整个角色——它的说明、模型和文件权限——都显示在屏幕上。',
        points: [
          'Claude Code、Codex、OpenCode 或 Gemini CLI，以及模型、思考深度、超时和网络访问',
          '文件访问权限从“只看”往上',
          '工具服务器（连接）和技能，从项目已有的里面挑选',
          '选择角色可以使用你自己的哪些插件和 MCP 服务器：全部、部分或不使用',
          '你自己的模型网关，或通过 Ollama 使用本地模型',
          '从另一个项目导入配置，不复制密钥和历史',
        ],
      },
      knowledge: {
        title: '属于项目的知识',
        body: '笔记和技能与项目一起存放在磁盘上。智能体建议的笔记会在 Playbook 中等待，只有经你批准后才会进入之后的提示词。',
        points: [
          '笔记进入每一条提示词；技能在适合当前工作时使用',
          'Skills 显示项目的 .claude/skills 和 .agents/skills 给了智能体什么',
          'Materials：用文本、Markdown、图片和 PDF 建立有名称的集合，供需要它们的步骤使用',
          '查看一次运行实际用了哪些 Materials',
          'Health 显示每个提示词携带多少内容，并标出过大、过时或未被使用的知识',
        ],
      },
      checks: {
        title: '由 RigOne 自己运行的检查',
        body: '步骤结束后，RigOne 会运行检查，而不是去问智能体有没有成功。智能体说了什么、检查发现了什么、你批准了什么，三者绝不混淆。',
        points: [
          '“什么都没运行”是单独的结果，绝不算通过',
          '由另一家厂商的智能体审阅工作；在 Auto 中，审阅未通过的工作会被退回修复',
          '同一个错误出现两次，就停止重试',
          '检查失败时，会在不含改动的代码上重跑一次，以区分旧问题和新问题',
          '改动范围之外的不稳定测试会带警告通过，警告会写明是哪些测试',
          '验收标准可以指明证明它的测试',
        ],
      },
      branches: {
        title: '改动留在自己的分支上',
        body: '每个步骤都在自己的一份代码副本里工作，所以智能体之间不会互相干扰。运行结束后，成果留在你项目里的一个分支上。',
        points: [
          '不会推送任何内容，除非你允许 Auto 推送并创建拉取请求',
          '在你接收之前，什么都不会进入你自己的分支',
          '真正发生冲突时，会写明保存成果的分支',
        ],
      },
      boards: {
        title: '人和智能体共用的看板',
        body: '在 Kanban 或冲刺看板上规划史诗、功能、用户故事、任务和缺陷。在这台 Mac 上把条目作为工作流或 Auto 目标启动；进度、智能体的回复和花费所有人都能看到。',
        points: [
          '条目可以嵌套：史诗包含功能，功能包含故事，故事包含任务和缺陷',
          '每张卡片显示花费和 token，故事、功能或史诗会汇总其下所有内容',
          '带紧凑标题栏的冲刺、按冲刺分组的待办列表、自定义列，以及每种类型的模板',
          '按人员或类型筛选；对话可以把工作放到看板上，并附上简短标题和验收标准',
          '组织中的每个人都能看到它拥有的所有看板、项目和库条目',
          '组织通过库共享技能、智能体角色和工作流；可在共享对话框中把共享条目更新到新版本',
          '需要 MonoOne 账户，Remote access 也一样',
        ],
      },
      analytics: {
        title: '清楚每个任务花了多少',
        body: 'RigOne 在智能体工作时统计其花费。每个任务在模型旁边显示花费，Analytics 按你选择的时间段汇总。',
        points: [
          '7、30 或 90 天、全部时间或自定日期内的花费、token、任务和智能体时长',
          '每日花费，以及按应用、模型、思考深度、人员和项目统计的智能体轮次',
          '所有任务按花费排序，最贵的在前',
          '从缓存读取了多少，以及智能体写了多少',
          '在你的 Mac 上根据你自己的运行计算；不会发送到任何地方',
        ],
      },
      triggers: {
        title: '触发器与恢复',
        body: '当有 Linear 问题分配给你时启动工作流，每 1、5、15 或 60 分钟检查一次；也可以在有人于 Discord 频道中提及你的机器人时启动。被中断的工作通过同一条启动路径恢复，而不是靠第二个引擎。',
        points: [
          '一个问题只启动一次运行，重启之后也一样',
          '密钥从环境变量读取，绝不保存在触发器中',
          '删除触发器会取消正在等待的内容，并且清楚可见',
          '已停用的触发器会显示有多少问题在等待，并让你丢弃它们',
        ],
      },
      lab: {
        title: '在你自己的代码上试用智能体',
        body: '选择一个智能体、工作流或技能，RigOne 会根据你的项目起草测试用例，让你看出改动是否让工作变好。',
        points: [
          '用例来自你的代码，而不是通用基准测试',
          '对比智能体在你修改前后的表现',
          '智能体、工作流和技能的测试集分标签页列出，每个测试集都有自己的页面',
          '选择编写用例和修复的智能体',
        ],
      },
      rig: {
        title: '一页掌握整个项目',
        body: '谁在这个项目里工作、如何工作、掌握哪些知识，以及智能体能否轻松上手。摘要列出需要你处理的事项；标签页包括 Score、Repository、Agents、Workflows、Playbook 和 Automation。',
        points: [
          'Score：智能体阅读项目并给出 100 分制评分，最弱的方面排在最前，每项都有建议和一个启动修复的按钮',
          '先列出仓库信息：当前分支、改动、分支列表、磁盘占用和工作区',
          '从概览中用你的编辑器打开项目',
          'Generate project setup 根据仓库起草智能体和工作流；在你选择 Apply setup 之前什么都不会改变',
          '需要修改的工作流会说明原因，RigOne 能修的地方有 Fix 按钮',
          '运行中学到的新经验在这里等你选择 Keep 或 Discard',
          '从项目菜单中重命名或移除项目',
        ],
      },
      remote: {
        title: '在手机上看你的运行',
        body: '用一个代码配对手机或平板，随时随地跟进工作。每个项目都会打开它的 Lead 对话：回答 Lead 转给你的事项、启动 Auto 目标、给 Lead 发消息或停止工作。',
        points: [
          '你发出的每个操作都会显示所处状态：等待 Mac、已接受、已应用或已拒绝',
          '页面会说明它显示的内容是否已由你的 Mac 确认',
          'Face ID 或 Touch ID 始终开启',
          '在副本外写入和 Auto 的完全访问只能在 Mac 上批准',
          '选择哪些项目可用，随时撤销某台设备',
          '需要 MonoOne 账户，Boards 也一样',
        ],
      },
      evidence: {
        title: '比终端留存更久的证据',
        body: '每次运行都会留下一个你可以打开的文件夹：每个步骤交接了什么、完整的回答、日志和一份结果文件。',
        points: [
          '运行回执，以及长回答的完整附件',
          '已取消的进程确实已经结束的证明',
          '一键复制的诊断包',
        ],
      },
      organization: {
        title: '组织与团队项目',
        body: '创建组织，通过电子邮件邀请成员，并把文件夹连接到组织的某个项目。之后，它的看板、项目和共享的库条目对组织里的每个人都一样。',
        points: [
          '角色有 Owner、Admin 和 Member；受邀者以 Member 身份加入',
          '在你连接之前，文件夹始终是私有的；它在你 Mac 上的位置从不共享',
          '可以把技能、智能体角色、资料、工作流和连接定义分享给项目、组织或指定的人',
          'Review files 会准确显示哪些内容离开你的 Mac：你的主文件夹会替换为 ~，看起来像密钥的文本会被移除',
          '共享条目有版本：改动在批准后才会发布',
          '需要 MonoOne 账户；私有文件夹无需账户即可使用',
        ],
      },
      chrome: {
        title: '在你的 Chrome 里工作的智能体',
        body: '在 Settings → Chrome 中连接 Chrome，然后分享一个标签页、一个标签页组，或你工作用的 Chrome 个人资料中的所有标签页。智能体在你分享的标签页中操作，使用你自己的登录状态。',
        points: [
          '选择哪个团队或哪项工作可以使用分享的标签页',
          '之后打开的标签页不会被分享',
          'Chrome 中的 RigOne 面板显示连接状态、请求、已分享的标签页以及智能体正在做什么',
          '随时可以在 Chrome 中停止分享，或在 RigOne 中收回标签页',
          '当操作结果不确定时，RigOne 会把标签页交还给你，并且不会重复该操作',
          '单个标签页不需要访问所有网站的权限；标签页组或整个个人资料需要',
          'RigOne 的 Chrome 扩展需要单独安装；与独立的 Gemini CLI 搭配尚未验证',
        ],
      },
      store: {
        title: '签名插件商店',
        body: 'Settings → Plugins 像商店一样，有 Installed 和 Store 两个标签页以及搜索。Lab 预装，Discord 在商店里。',
        points: [
          '每个插件都有自己的页面：作者、所需条件、截图，以及 Install 或 Uninstall',
          '插件包都经过签名，RigOne 会拒绝其他任何包',
          '插件可以有自己的设置，为智能体提供工具并为触发器提供事件；它的密钥只留在它自己的进程里',
          '关闭插件永远不会删除它的文件',
          '更改在 RigOne 重启后生效',
        ],
      },
    },
    chromePrivacy: 'RigOne for Chrome 隐私政策',
    storeLink: '查看所有插件',
  },
  plugins: {
    title: '只安装你用得到的',
    lead: 'RigOne 默认只做一件事：你排好智能体图并运行它。其他一切都是可以关闭的插件，关闭插件绝不会删除它的文件。',
    howTo: '在 设置、插件 的商店中安装插件。插件包都经过签名，RigOne 会拒绝其他任何包。更改在 RigOne 重启后生效。',
    status: { included: '已包含', store: '在商店中', soon: '即将推出' },
    items: {
      lab: {
        title: 'Lab',
        body: '先用一组你自己的用例试用智能体，比较每个版本的表现，再把真正的工作交给它。',
        points: [
        '用例集保存在你的项目中',
        '各版本结果并排显示',
        '默认已安装',
        ],
      },
      discord: {
        title: 'Discord',
        body: '在 Discord 频道中提及你的机器人，RigOne 就会以这条消息为任务启动你选择的工作流。',
        points: [
        '来自商店的已签名插件包，有自己的页面和设置',
        '会询问频道和保存机器人令牌的变量，并测试连接',
        '只有提及机器人时才会启动，绝不会由它自己的消息触发',
        '运行中的智能体可以在 Discord 中回复',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne 与 OpenBot 对比',
    lead: 'OpenBot、Orca、Paseo 等产品擅长让许多智能体同时忙起来。RigOne 面向的是下一步：一个保存好的工作流，在不同服务商之间传递工作，并且在任何结果算作完成之前，由 RigOne 自己运行检查。',
    actions: { table: '逐行对比' },
    strengths: {
      title: 'RigOne 的不同之处',
      lead: '我们比较的是各产品公开文档中描述的功能。',
      items: [
        {
          title: '搭建一次、反复运行的工作流',
          body: '在画布上画出步骤：智能体、检查，以及由你做决定的检查点。循环、条件和有次数上限的重试都是图的一部分，所以下一次运行会走同样的路径。',
          others: '其他产品：OpenBot 也能保存带条件、循环和审批的可视化工作流，但没有运行你的命令的步骤。Orca 只在实验性的命令行模式里有任务图。',
        },
        {
          title: '完成意味着已检查，而不是自称完成',
          body: '一个步骤结束后，RigOne 自己运行检查。智能体说了什么、检查发现了什么、你批准了什么，三者分开记录；“什么都没运行”绝不算通过。',
          others: '其他产品：事后看 CI 状态，或让智能体测试自己的工作。',
        },
        {
          title: '一次运行中使用多家服务商，节奏由你定',
          body: '让 Claude Code 写代码、Codex 审查、OpenCode 测试，在一次运行中依次把工作交给下一个。你可以选择同时有多少个智能体工作，并在运行达到你设定的金额时收到提醒。',
          others: '其他产品：常常是智能体并排摆放，每个工作区一个。Paseo 和 OpenBot 也能在服务商之间交接工作，OpenBot 还能限制同时运行的线程数。',
        },
      ],
    },
    extras: {
      title: '还包括',
      items: [
        { title: '免费、已签名并经过公证', body: '免费下载和使用。使用 Apple Developer ID 签名，并经 Apple 公证。运行使用你自己的智能体套餐。' },
        { title: '结果等你来取', body: '步骤在各自的代码副本里工作，结果留在一个分支上，直到你取用。Auto 也可以推送它自己的分支并创建拉取请求。' },
        { title: '像在 IDE 里一样审查步骤', body: '在改动的行上留下评论，评论会回到写这段代码的智能体那里。' },
        { title: '每次运行后都有证据', body: '一个文件夹，里面有每个步骤交接的内容、完整回答、日志和一个结果文件。' },
      ],
    },
    verdicts: { ahead: 'RigOne 领先', level: '大致持平', behind: 'RigOne 落后' },
    losses: {
      title: '什么时候另一款工具可能更适合你',
      lead: 'RigOne 的范围比其中一些工具窄。下面是它目前做不到的事，让你知情后再选择。',
      items: [
        { title: '只支持 Mac，且只支持 Apple Silicon', body: 'OpenBot、Orca、Paseo、Nimbalyst 和 ChatGPT 应用也能在 Windows 和 Linux 上运行。OpenBot 和 Orca 还支持 Intel Mac。' },
        { title: '源代码从哪个版本起不再公开', body: 'RigOne 可免费使用，包括用于工作。在首个要求在确认界面接受许可协议（EULA）的版本之前发布的所有版本继续采用 AGPL-3.0 许可。从该版本起，适用该协议且源代码不再公开。Orca 和 Nimbalyst 采用 MIT，Paseo 采用 Apache 2.0，OpenBot 以非商业许可证公开代码。' },
        { title: '智能体较少', body: 'Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI，以及支持 ACP 的智能体。OpenBot、Orca、Paseo 和 Superset 能运行或列出的要多得多。' },
        { title: '没有内置编辑器或终端', body: 'RigOne 在你自己的编辑器里打开文件。Orca、Paseo 和 Nimbalyst 两者都内置；OpenBot 和其他大多数有终端。' },
        { title: '拉取请求主要靠 Auto', body: '工作结果留在本地分支上；Auto 可以推送它自己的分支并创建拉取请求。普通运行没有这个按钮。Orca、Paseo、Superset、Conductor 和 Cursor 可以从任何任务创建拉取请求，其中几款还能合并。' },
        { title: '触发方式少，且须保持应用打开', body: 'Linear 问题、1 分钟到 5 小时的重复间隔，或装了插件后的 Discord 提及可以启动工作流，但 RigOne 必须开着。OpenBot、Paseo 和 Cursor 还能按指定时间启动，或由 GitHub 和 Slack 触发，OpenBot 还能在服务器上这样做。' },
        { title: '手机上通过网页访问', body: '需要 MonoOne 账户。Paseo 有无需账户的 iOS 和 Android 应用；OpenBot、Nimbalyst、ChatGPT 和 Cursor 也有应用。' },
        { title: '只有花费提醒，没有上限', body: 'RigOne 显示每个任务的花费，运行达到某个金额时会提醒，但不会停止运行。Cursor 会在达到花费上限时停止。' },
      ],
    },
    table: {
      title: '逐行对比',
      lead: '隐藏你不关心的产品，或只显示 RigOne 领先或落后的行。',
      caption: 'RigOne 与 OpenBot、Orca、Paseo、Superset、Conductor、Nimbalyst、ChatGPT 应用和 Cursor Cloud Agents 的对比',
      capability: '能力',
      products: '产品',
      rows: '行',
      all: '全部',
      note: '每一行都把 RigOne 与其他八款中最强的一款相比。只有在没有其他产品公开说明同样能力时，才算领先；“未说明”不算作否。',
    },
    labels: { yes: '是', partial: '部分', no: '否', unknown: '未说明' },
    notStated: '未公开说明',
    groups: {
      where: '运行环境',
      agents: '智能体',
      workflows: '工作流与运行',
      verify: '验证',
      review: '审查与工具',
      team: '团队与集成',
      cost: '费用',
    },
    rows: {
      platforms: {
        criterion: '平台',
        cells: ['macOS 13+，仅 Apple Silicon', 'macOS、Windows、Linux；也可用服务器和 Docker', 'macOS、Windows、Linux', 'macOS、Windows、Linux、网页', 'macOS；Linux 为实验性', 'macOS', 'macOS、Windows、Linux', 'macOS、Windows；Linux 为预览版', '云端；桌面、网页和手机'],
      },
      local: {
        criterion: '在你自己的机器和文件夹上工作',
        cells: ['', '每个智能体有自己的文件夹。可以添加其他文件夹，或在服务器上工作', '也可通过 SSH 和在云端虚拟机上', '或在任意机器上运行守护进程', 'Team 提供云端工作区', 'Pro 提供云端工作区', '', '另有云端对话', '云端虚拟机，或你自己的机器'],
      },
      remote: {
        criterion: '在手机上跟进和操控',
        cells: ['网页；需要账户', 'iPhone、Android 应用和网页版；需要账户', 'iOS 和 Android 配套应用，测试版', 'iOS、Android 和网页；无需账户', 'Pro 提供 iOS 应用', 'Pro 提供移动应用', 'iOS 应用', 'ChatGPT iOS 应用', '网页、iOS 和 Android'],
      },
      source: {
        criterion: '开源',
        cells: ['免费。首个带有许可确认界面的版本之前的所有版本采用 AGPL-3.0。自该版本起适用 EULA，源代码不再公开', '源码可见，PolyForm Noncommercial', 'MIT', 'Apache 2.0', '源码可见，Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: '可运行的智能体',
        cells: ['Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI 和 ACP 智能体；通过 Ollama 使用本地模型', 'Claude、Codex、Grok、OpenCode、Gemini、Cursor 等，也支持 ACP；Ollama、LM Studio', '任何 CLI 智能体；列出约 30 款', '内置 7 款，通过 ACP 支持 30 款以上', '列出 21 款，另支持任何 CLI 智能体', 'Claude Code、Codex、Cursor、OpenCode', 'Claude Code、Codex；OpenCode 和 Copilot 为 alpha 版', '仅 Codex', 'Cursor 自己的智能体'],
      },
      mix: {
        criterion: '不同服务商之间相互交接工作',
        cells: ['一次运行中的步骤可来自不同服务商', '不同服务商的智能体互发消息、委派工作', '一个提示发给多个智能体；实验性编排中按工作者分配', '智能体可启动其他服务商的智能体并向其发消息', '在同一工作区并排运行', '每个工作区多个，每个对话标签页一个', '并行会话，每个会话一个智能体', '', ''],
      },
      graph: {
        criterion: '可保存并反复运行的多步骤工作流',
        cells: ['带循环、条件和重试的可视化图', '带条件、循环和审批步骤的可视化工作流', '实验性 CLI 编排中的任务图', '由一个智能体根据提示编排；不保存', '预设和准备脚本', '准备、运行和归档脚本', '斜杠命令和技能', '定时任务和准备脚本', '一个自动化运行一个智能体'],
      },
      triggers: {
        criterion: '定时或由事件触发运行',
        cells: ['Linear 问题、每 1 分钟到 5 小时、Discord（插件）；仅在应用打开时', '定时、Webhook、GitHub、Slack、Discord、Telegram', '定时运行，每次运行前先检查', '定时运行；GitHub、Slack 和 Discord 提及为测试版', 'Pro 提供自动化', '', '', '定时任务；Linear 和 Slack 可启动云端对话', '定时运行，以及来自 GitHub、Slack、Linear 等的事件'],
      },
      concurrency: {
        criterion: '限制同时工作的智能体数量',
        cells: ['每次运行单独设定', '可限制同时运行的线程数', '', '', '', '', '', '', '想并行多少就并行多少'],
      },
      spend: {
        criterion: '花费提醒或上限',
        cells: ['每个任务和看板条目的花费、Analytics、每次运行一个提醒；单次运行没有上限', '按模型、智能体和日期估算费用', '速率限制提醒，预估费用', '配额和余额', '', '', '', '套餐限额，额外额度', '花费上限'],
      },
      checks: {
        criterion: '由工具运行的检查，与智能体的说法分开',
        cells: ['“什么都没运行”绝不算通过', '定时例行任务前运行脚本；工作流里有审批步骤', '显示 CI 状态；定时运行前先检查', '运行指定脚本；显示拉取请求检查', '', '显示 CI 和拉取请求检查', '', '', '由智能体测试自己的工作并发送视频'],
      },
      review: {
        criterion: '逐行审查，评论发回给智能体',
        cells: ['评论发回给写下那一行的智能体', '聊天中显示差异；未说明行内评论', '评论发回给智能体', '差异审查；未说明行内评论', '评论、编辑和提交', '差异查看器', '行内差异，拉取请求审查', '行内评论，暂存和还原', '审查拉取请求'],
      },
      preview: {
        criterion: '预览应用',
        cells: ['在空闲端口上启动你的应用', '由智能体操控的内置浏览器', '内置浏览器，带设计模式', '内置浏览器', '浏览器面板', '', '浏览器面板', '浏览器和电脑操作', '截图、视频、远程桌面'],
      },
      editor: {
        criterion: '内置代码编辑器',
        cells: ['在你自己的编辑器中打开并定位到那一行', '只读的文件预览', 'VS Code 风格的编辑器', '文件编辑', '交给你的 IDE', '', '代码编辑器和可视化编辑器', '', 'Cursor 编辑器'],
      },
      terminal: {
        criterion: '内置终端',
        cells: ['智能体输出以日志显示，没有 shell', '侧边面板里的终端', 'GPU 加速的终端', '分栏终端', '标签页、分栏、保留会话', '每个工作区一个', '', '', '虚拟机的远程桌面'],
      },
      prs: {
        criterion: '创建和合并拉取请求',
        cells: ['Auto 推送自己的分支并可创建；否则留在本地分支', '智能体使用 git 和 gh；工作流可评论和审查', '创建、合并、自动合并', 'GitHub、GitLab、Gitea 等', '智能体用 gh 创建', '创建、合并和归档', '拉取请求审查', '提交和推送', '可直接合并的拉取请求'],
      },
      trackers: {
        criterion: '问题跟踪和聊天工具',
        cells: ['Linear 和 Discord，作为触发器', 'GitHub、Slack、Discord、Telegram、WhatsApp；Linear 和 Jira 以应用接入', 'GitHub、GitLab、Linear、Jira', 'GitHub 问题；通过 Hub 支持 Slack 和 Discord', 'Pro 支持 Linear 和 Slack', 'Linear 和 GitHub 问题', '通过 MCP 服务器', 'Linear、Slack、GitHub', 'Linear、GitHub、Slack、Bitbucket'],
      },
      boards: {
        criterion: '共享任务看板',
        cells: ['从史诗到缺陷、冲刺、每个条目的花费、组织看板；需要账户', '共享频道，以及显示哪些事项在等你的线程列表', '应用内的 Jira 看板', '通过插件', '', 'Pro 支持多人协作', '会话看板、任务跟踪、团队 wiki', '', ''],
      },
      price: {
        criterion: '价格',
        cells: ['免费；使用你自己的智能体套餐', '个人使用免费；按月付费时，工作许可每月 10 欧元起，服务器每月 30 欧元起', '免费；Enterprise 需咨询', '免费；Hub Pro 每席位每月 15 美元', '免费；Pro 每人每月 20 美元，Team 每人每月 60 美元', '免费；Pro 每月 50 美元，Teams 每人 60 美元', '免费；团队 wiki 每人 20 美元，测试期间免费', '包含在所有 ChatGPT 套餐中，包括 Free', 'Cursor 套餐；用量按模型价格计费'],
      },
    },
    picks: {
      title: '该选哪一款',
      lead: '这些都是好工具。下面是我们会选择各自的场景。',
      rigone: '如果工作是一连串需要反复运行的步骤，需要由工具自己运行检查，而且在 Mac 上，就选 RigOne。',
      website: '网站',
    },
    products: {
      openbot: { kind: '桌面应用和服务器，源码可见', pick: '如果需要在 macOS、Windows、Linux 或服务器上长期运行的智能体，并配有手机应用以及 Slack、WhatsApp 等聊天渠道，选 OpenBot。在工作中使用需要付费许可。' },
      orca: { kind: '桌面应用，MIT', pick: '想要最广泛的智能体支持、Windows 和 Linux、内置编辑器和终端，以及在应用里合并拉取请求，就选 Orca。' },
      paseo: { kind: '桌面、手机和网页，Apache 2.0', pick: '想无需账户就用原生手机应用或网页操控智能体、在任意机器上运行它们，并且全部开源，就选 Paseo。' },
      superset: { kind: '桌面应用，源码可见', pick: '想在 worktree 中运行多种不同的命令行智能体，并配有 CLI、SDK 和 MCP 服务器，就选 Superset。' },
      conductor: { kind: 'Mac 应用', pick: '想要一款精致的 Mac 应用，把检查、拉取请求和合并放在一处，Pro 还支持多人协作，就选 Conductor。' },
      nimbalyst: { kind: '桌面应用，MIT', pick: '想在智能体会话旁使用 Markdown、图表和原型的可视化编辑器，并在任何桌面系统上使用，就选 Nimbalyst。' },
      chatgpt: { kind: 'ChatGPT 桌面应用中的 Codex', pick: '如果你已经在用 Codex，就选 ChatGPT 应用：所有 ChatGPT 套餐都包含它，还支持电脑操作和用手机控制。' },
      cursor: { kind: 'Cursor 中的云端智能体', pick: '想让智能体在云端虚拟机中运行、由 GitHub、Slack 或 Linear 事件启动，并发回工作视频，就选 Cursor Cloud Agents。' },
    },
    footnoteHtml: '依据各产品公开的文档、README 和价格，于 2026 年 10 月核对；OpenBot（0.88.0 版，含源码）于 2026 年 12 月核对。这些产品每周都在更新，有些行会过时。发现错误？<a href="{issues}">告诉我们</a>。',
  },
  faq: {
    title: '大家常问的问题',
    leadHtml: '更多内容见<a href="{docs}">文档</a>。没找到答案？<a href="{issues}">提交一个问题</a>。',
    items: [
      {
        question: '运行 RigOne 需要什么？',
        answer: '一台搭载 Apple Silicon、macOS 13 或更高版本的 Mac，以及至少一个已安装并登录的智能体应用：Claude Code、Codex、OpenCode、Gemini CLI 或 Antigravity CLI。',
      },
      {
        question: 'RigOne 会把我的代码发送到别处吗？',
        answer: 'RigOne 本身在你的 Mac 上运行，在你的文件夹里工作。你启动的智能体，如 Claude Code、Codex、OpenCode、Gemini CLI 或 Antigravity CLI，会像你在终端里运行它们时一样，把读取的代码发送给各自的提供方。只有 Boards、组织和 Remote access 需要账户；看板的任务和评论保存在 MonoOne 服务器上，所以每个有权限的人看到的都是同一个看板。',
      },
      {
        question: 'RigOne 收费吗？适用哪种许可？',
        answer: 'RigOne 可免费下载和使用。运行使用你自己的 Claude Code、Codex、OpenCode、Gemini CLI 或 Antigravity CLI 套餐。RigOne 会显示每个任务的花费，并可在运行花费达到你设定的金额时提醒你。在首个于首次启动时要求在确认界面接受许可协议（EULA）的版本之前发布的所有版本继续采用 AGPL-3.0 许可。从该版本起适用 EULA。',
      },
      {
        question: 'RigOne 是 IDE 吗？',
        answer: '它是面向智能体工作的 IDE。你在这里规划、运行和审查：步骤改动的每一行、发回其智能体的评论、已保存的版本、应用预览，以及并排的多个项目。想自己写代码时，RigOne 会在你自己的编辑器中打开文件并定位到那一行。',
      },
      {
        question: '怎样查看智能体花了多少？',
        answer: '每个任务都在模型旁边显示已花费的金额；点击可查看 token、缓存使用、智能体时长和每个智能体的拆分。Analytics 按天、应用、模型、思考深度、人员和项目汇总，每张看板卡片显示其工作的花费，并逐级汇总到故事、功能和史诗。',
      },
      {
        question: '可以同时处理多个项目吗？',
        answer: '可以。每个项目以标签页打开，一个窗口里最多三个并排。运行和 Auto 目标在每个项目中都会继续工作，有项目在等你时，标签页会显示出来。',
      },
      {
        question: '智能体会推送到我的仓库吗？',
        answer: '结果留在你项目的一个分支上，何时取用由你决定。Auto 也可以不再询问就把这些工作推送到 GitHub 上它自己的分支并创建拉取请求；这种发布绝不会指向你的默认分支。智能体以你的权限和登录身份运行，请把它们当作一个终端会话来对待。',
      },
      {
        question: '可以只用 Claude Code，或只用 Codex 吗？',
        answer: '可以。一个已安装并登录的智能体应用就够了：Claude Code、Codex、OpenCode、Gemini CLI 或 Antigravity CLI。想让一家写代码、另一家给出第二意见时，混用会很有帮助。',
      },
      {
        question: '应用有我的语言吗？',
        answer: '有，与本网站相同的九种语言。它跟随 macOS 的语言，也可以在 Settings → Appearance 中另选一种。智能体在运行中写下的内容仍为英文。',
      },
      {
        question: '有 Windows、Linux 或 Intel 版本吗？',
        answer: '目前没有。RigOne 是为运行 macOS 13 或更高版本的 Apple Silicon Mac 打造的。',
      },
      {
        question: '如何更新 RigOne？',
        answer: 'RigOne 会自动更新：Settings → About 会检查、下载并安装已签名的更新，并会先说明一次更新将中断多少正在进行的工作。如果你的版本早于 1.13.3，请下载一次新的 DMG，替换“应用程序”中的应用。RigOne 还可以在 Settings → Agent apps 中更新 Claude Code、Codex 和 OpenCode。',
      },
    ],
  },
  cta: {
    title: '你的智能体，一个 IDE',
    lead: '面向 Apple Silicon Mac，免费。使用 Apple Developer ID 签名，并经 Apple 公证。',
    download: '下载 macOS 版',
    docs: '阅读文档',
    compare: '对比看看',
    note: '需要已安装并登录 Claude Code、Codex、OpenCode 或 Gemini CLI。',
  },
  changelog: {
    title: '每个版本改了什么',
    lead: '每个版本都会说明改了什么、更新时要做什么，以及已签名安装包的校验和。',
    download: '下载最新版',
    github: 'GitHub 上的发布',
    latest: '最新',
    englishNote: '发布说明为英文。',
    versions: '版本',
    show: '显示版本',
    all: '全部',
    featureReleases: '功能',
    patchReleases: '修复',
    count: '版本数：',
    empty: '没有这类版本。',
    showOlder: '显示更早的版本',
    package: '安装包',
    copyChecksum: '复制 SHA-256',
    copied: '已复制',
  },
  billingReturn: {
    title: '付款 · RigOne',
    description: '为方案付款后返回 RigOne。',
    paid: { title: '已收到付款', lead: '请返回 RigOne。方案稍后即会生效。' },
    cancelled: { title: '付款已取消', lead: '未扣任何费用。返回 RigOne 可重新选择方案。' },
    portal: { title: '账单信息已保存', lead: '请返回 RigOne。' },
    unknown: { title: '返回 RigOne', lead: '你可以关闭此页面并返回应用。' },
    where: '在 RigOne 中打开 设置 → 组织 → 套餐与付款。如果方案尚未变化，请点击刷新。',
    help: '方案和付款',
  },
  download: {
    title: '下载 RigOne',
    lead: '一款为 Apple Silicon Mac 签名并经过公证的应用。它免费，工作中使用也免费，并用你在各家供应商的自有套餐运行你的智能体应用。',
    released: '版本 {version} · 发布于 {date}',
    requirements: {
      title: '你需要',
      items: [
        '一台搭载 Apple Silicon（M1 或更新）的 Mac，以及 macOS 13 或更高版本。语音模式需要 macOS 26 或更高版本。',
        '至少一个已安装并登录的智能体应用：Claude Code、Codex、OpenCode、Gemini CLI 或 Antigravity CLI。',
        '你 Mac 上的一个项目文件夹，通常是 Git 仓库。',
      ],
    },
    verify: {
      title: '在终端中核对文件',
      lead: '在存放 DMG 的文件夹中运行下面两条命令：',
      after: '第一行必须与上面的 SHA-256 一致。第二行必须显示 accepted 和 source=Notarized Developer ID。',
    },
    updates: {
      title: '更新',
      body: '首次安装后，RigOne 会自动更新。Settings → About 会检查新版本，每次更新在安装前都会用 RigOne 的签名密钥验证。',
    },
    license: {
      body: '在首个于首次启动时要求在确认界面接受许可协议（EULA）的版本之前发布的所有版本继续采用 AGPL-3.0 许可。从该版本起适用 EULA。',
      link: '阅读许可协议',
    },
    chrome: {
      title: 'RigOne for Chrome',
      body: '一个可选扩展，让智能体在你分享的标签页中工作。它需要单独安装，并在 Settings → Chrome 中连接。',
      privacy: '隐私政策',
    },
    older: {
      title: '早期版本',
      body: '每个版本及其说明和 DMG 的 SHA-256。',
      changelog: '更新日志',
      github: 'GitHub 上的所有版本',
    },
  },
  docs: {
    eyebrow: '文档',
    title: '使用 RigOne',
    lead: '安装它，搭建工作流，对着项目运行，再查看发生了什么。',
    tutorial: '开始分步教程',
    onThisPage: '本页内容',
    overview: '概览',
    search: '搜索文档',
    noMatches: '没有匹配的页面。',
    menu: '目录',
    readTime: '阅读约 {minutes} 分钟',
    previous: '上一页',
    next: '下一页',
    pager: '上一页和下一页',
    englishNote: '以下页面为英文。',
    helpHtml: '这里有不清楚或不对的地方？<a href="{issues}">提交一个问题</a>。',
    guidesGroup: '基础',
    metaTitle: '{title} — RigOne 文档',
  },
  guides: {
    start: {
      title: '入门',
      summary: '在 Mac 上安装 RigOne，按需创建账户，然后开始第一个任务。',
      sections: {
        install: {
          title: '安装',
          blocks: [
            'RigOne 运行在搭载 Apple Silicon、macOS {minMacOS} 或更高版本的 Mac 上。它免费，工作中使用也免费。',
            [
              '从<a href="{download}">下载页面</a>下载 DMG。',
              '打开它，把 <strong>RigOne</strong> 拖到 <strong>Applications</strong>。',
              '从 Applications 打开 RigOne。',
            ],
            'RigOne 自己没有模型。它启动你安装的编码智能体，例如 Claude Code 或 Codex，这些智能体使用你在各家供应商的自有套餐。至少安装一个，并在终端中登录。参见<a href="{engines}">引擎和本地模型</a>。',
          ],
        },
        account: {
          title: '账户',
          blocks: [
            'RigOne 在你的 Mac 上无需账户即可使用。组织、其他电脑、共享和远程访问需要 RigOne 账户。',
            '打开 <strong>Settings → Account</strong>，选择 <strong>Create an account</strong> 或 <strong>Sign in</strong>。RigOne 会向你的电子邮件地址发送一个验证码，以确认该地址。',
            '账户保存在 <code>api.rig-one.io</code> 上的 RigOne 服务器中。它不是其他 MonoOne 应用的账户。如果你之前用 MonoOne 账户登录过 RigOne，请创建一个新的 RigOne 账户。',
          ],
        },
        task: {
          title: '你的第一个任务',
          blocks: [
            '打开一个项目文件夹，然后按 <strong>+</strong> 或 <strong>⌘N</strong>。新任务打开时 Auto 已开启。',
            '用平常的话描述你想要什么，然后发送。工作过程中你能看到每一步，需要做决定时 RigOne 会询问你。在使用 Git 的项目中，每个代码任务都会在新分支上获得自己的副本，因此在你采用结果之前，你自己的分支保持不变。',
            '<a href="{tutorial}">分步教程</a>（英文）完整演示了一次运行。',
          ],
        },
        modes: {
          title: 'One agent、Plan first 和 Auto',
          blocks: [
            '在消息输入框上方，你可以选择任务的工作方式：',
            [
              '<strong>Auto</strong>：RigOne 为目标制订计划，选择智能体并协调它们的工作。',
              '<strong>Plan first</strong>：智能体提出任务供你审查。在你运行这些任务之前，什么都不会开始。',
              '<strong>One agent</strong>：你的消息直接发给你选择的智能体应用。它会使用你的项目上下文、技能和连接来工作。',
            ],
            '<code>/run</code>、<code>/ask</code> 和 <code>/tasks</code> 等命令让你手动控制。',
          ],
        },
      },
    },
    organizations: {
      title: '组织',
      summary: '组织让多人在共享项目上一起工作。加入组织后，在你把文件夹连接到组织之前，不会共享任何内容。',
      sections: {
        label: {
          title: '文件夹上的标签',
          blocks: [
            '组织是你给文件夹加上的标签。一个文件夹属于一个组织，或保持 <strong>Private</strong>。',
            '加入组织不会共享你的文件夹或这台 Mac。要共享文件夹，请打开项目菜单并选择 <strong>Connect to organization</strong>。',
            '只有已连接文件夹中的新对话会进入组织。之前的对话留在你的 Mac 上。',
            '要创建组织，请打开 <strong>Settings → Organizations</strong> 并选择 <strong>Create organization</strong>。',
          ],
        },
        private: {
          title: '私有任务',
          blocks: [
            '在已连接的文件夹中新建任务时，有一个 <strong>Private task</strong> 开关。打开它，任务就留在这台 Mac 上，组织看不到它。',
            '私有任务始终在这台 Mac 上运行。',
          ],
        },
        roles: {
          title: '角色和访问权限',
          blocks: [
            '组织中的每个人都是 <strong>Owner</strong>、<strong>Admin</strong> 或 <strong>Member</strong>。所有者和管理员邀请成员，并选择哪些团队可以访问每个项目。',
            '团队的访问权限分为四个级别：',
            [
              '<strong>None</strong>：他们看不到该团队。',
              '<strong>View</strong>：他们可以阅读对话和结果，但不能写消息。',
              '<strong>Chat</strong>：他们可以在团队频道中阅读和写消息。',
              '<strong>Manage</strong>：他们还可以更改团队设置以及谁有访问权限。',
            ],
            '所有者和管理员的访问权限随角色而来。组织至少需要一名所有者，因此最后一名所有者在离开前要移交所有权。',
          ],
        },
        invite: {
          title: '邀请成员',
          blocks: [
            '通过电子邮件邀请某人，或给对方一个邀请码。邀请码有 8 个字符，也以链接和二维码的形式提供，有效期为 7 天。',
            '对方在 <strong>Settings → Organizations</strong> 中输入邀请码或链接。加入需要 RigOne 账户，对方登录期间邀请会一直保留。',
            '已使用、已撤销或已过期的邀请码不再有效。请向管理员索取新的邀请码。',
          ],
        },
        domains: {
          title: '按电子邮件域名加入',
          blocks: [
            '在 <strong>Email domains</strong> 下，组织可以添加 example.com 这样的域名。RigOne 会给你一条 TXT 记录，你把它添加到管理该域名的地方，然后 RigOne 会进行检查。',
            '拥有该域名下已验证地址的人会看到加入组织的提示。加入绝不会共享他们的文件夹或 Mac。',
            '一个域名只能由一个组织验证。',
          ],
        },
      },
    },
    computers: {
      title: '电脑和工作站',
      summary: '任务在这台 Mac 上运行，除非你把它发送到组织中的另一台电脑。任务开始前会显示它在哪里运行以及由谁付费。',
      sections: {
        where: {
          title: '任务在哪里运行',
          blocks: [
            '新任务在 <strong>This Mac</strong> 上运行。在连接到组织的文件夹中，你还可以选择 <strong>Automatic</strong>，让组织挑选一台电脑，也可以按名称选择某一台电脑。',
            '要把任务发送到另一台电脑，请选择 <strong>One agent</strong>。',
            '你也可以指定所需的系统：macOS、Linux 或 Windows。',
          ],
        },
        paid: {
          title: '由谁付费',
          blocks: [
            '任务开始前会显示 <strong>Runs on</strong> 和 <strong>Paid by</strong>。任务由执行工作的那台电脑上的智能体应用运行，因此 <strong>Paid by</strong> 写明由谁的账户付费：某个人，或组织的密钥。',
          ],
        },
        stations: {
          title: '工作站',
          blocks: [
            '工作站是从组织接收任务的电脑：一台共享的 Mac，或一台运行 <code>rig-server</code> 的无屏幕机器。',
            '工作站基于已推送的分支工作：它会克隆或拉取仓库。你没有推送的更改永远不会到达工作站。RigOne 会请你推送分支，或把任务留在这台 Mac 上。',
            '在工作站上，请用专门用于组织工作的账户登录 RigOne、GitHub 和智能体应用，而不是用你的个人账户。',
            '要共享一台 Mac，请打开 <strong>Computers</strong>，在 <strong>Share this Mac</strong> 下选择一个级别：<strong>Don’t share this Mac</strong>、<strong>Only my teams</strong>、<strong>My teams in this organization</strong> 或 <strong>Organization work</strong>。你还可以设置时间段、费用上限、由谁的套餐付费，以及是否只在接通电源时接受工作。',
            '为 RigOne 单独创建一个 macOS 用户，可以让你自己的文件、密码和登录状态远离团队步骤。这是建议，不是要求。',
          ],
        },
        logs: {
          title: '组织能看到什么',
          blocks: [
            '步骤日志保留在执行工作的电脑上。组织能看到消息、问题、进度和结果。',
          ],
        },
        add: {
          title: '添加电脑',
          blocks: [
            '在 <strong>Settings → Organizations</strong> 中打开组织，然后打开 <strong>Computers → Add a computer</strong>。有三个选项：<strong>On this computer</strong>、<strong>On another computer (command)</strong> 和 <strong>Server from MonoOne</strong>。',
            '<strong>On another computer (command)</strong> 会为 <code>rig-server</code> 准备一条命令。<code>rig-server</code> 是没有窗口的 RigOne，运行在 Ubuntu 上或 Docker 中。命令由所有者或管理员创建。它只能使用一次，而且很快过期；过期后请创建新的命令。',
            '在那台电脑上，用一个将加入组织的单独账户登录 <code>rig-server</code>。把命令粘贴到一个关闭了历史记录的私有 Bash 终端中，然后启动 <code>rig-server</code>。这台电脑随后会出现在列表中。',
          ],
        },
        offline: {
          title: '电脑离开时',
          blocks: [
            '如果运行任务的电脑进入睡眠、停止响应，或者其上的 RigOne 关闭或更新，RigOne 可以把工作移到组织中的另一台电脑。任务随后会说明工作来自哪台电脑，以及原因。',
            '<strong>Computers</strong> 会把每台电脑显示为 <strong>Working</strong>、<strong>Idle</strong>、<strong>Leaving</strong>、<strong>Asleep</strong> 或 <strong>Offline</strong>。使用电池供电时合上盖子，Mac 就会离线。',
          ],
        },
      },
    },
    servers: {
      title: 'MonoOne 提供的服务器',
      summary: 'MonoOne 提供的服务器是供一个组织使用的独立机器。它的工作方式与组织中的其他电脑一样。',
      sections: {
        machine: {
          title: '机器',
          blocks: [
            '每个组织都会在 Amazon Web Services 斯德哥尔摩区域（eu-north-1）获得自己的虚拟机。准备就绪后，它会出现在 <strong>Computers</strong> 中。',
            '各方案的区别在于机器和磁盘的大小：',
            [
              '<strong>{planStart}</strong>：{specsStart}，每月 {priceStart}。',
              '<strong>{planBusiness}</strong>：{specsBusiness}，每月 {priceBusiness}。',
              '<strong>{planPro}</strong>：{specsPro}，每月 {pricePro}。',
            ],
            '价格不含增值税。按年计费便宜 {discount}。',
          ],
        },
        sleep: {
          title: '休眠和唤醒',
          blocks: [
            '服务器在 {idle} 分钟没有工作后进入休眠，组织向它发送任务时唤醒。',
          ],
        },
        ai: {
          title: '各项费用由谁支付',
          blocks: [
            '机器费用由 MonoOne 支付。服务器上的智能体所使用的 AI 模型，由你用自己的账户直接向其供应商付费。',
            '在服务器上，你可以登录供应商的订阅，也可以使用 API 密钥。如果供应商提供 API 密钥，我们建议在无人值守的工作中使用它。',
          ],
        },
        buy: {
          title: '购买服务器',
          blocks: [
            '组织所有者在 RigOne 中购买服务器：在 <strong>Add a computer → Server from MonoOne</strong> 下，或者在<a href="{pricing}">价格页面</a>上使用 <strong>{openApp}</strong>。付款通过 Stripe 进行。',
            '服务器可以与 Free 或 Team 一起使用。它是单独的订阅。',
            '购买即表示你接受<a href="{terms}">付费服务条款</a>和<a href="{dpa}">数据处理协议</a>。MonoOne 代表你处理服务器上的组织数据。',
          ],
        },
        end: {
          title: '方案结束时',
          blocks: [
            '服务结束前，你可以从服务器下载数据。服务结束时，MonoOne 会删除服务器及其磁盘，并在备份的保留期届满时删除备份。你提出要求后，MonoOne 会确认已删除。',
          ],
        },
      },
    },
    engines: {
      title: '引擎和本地模型',
      summary: 'RigOne 启动你自己安装并登录的编码智能体：Claude Code、Codex、OpenCode、Gemini CLI、Antigravity CLI 和 ACP 智能体。',
      sections: {
        apps: {
          title: '智能体应用',
          blocks: [
            'RigOne 支持 Claude Code、Codex、OpenCode、Gemini CLI 和 Antigravity CLI。安装你想用的应用，并在终端中逐一登录。每次运行都使用你在该供应商的自有套餐或密钥。',
            '在 <strong>Settings → Agent apps</strong> 中逐一开启或关闭它们。如果 RigOne 找不到某个应用，请先安装它，然后在侧边栏中按 <strong>Retry</strong>。',
          ],
        },
        acp: {
          title: 'ACP 智能体',
          blocks: [
            '其他支持 Agent Client Protocol (ACP) 的编码智能体也可以使用。在 <strong>Settings → ACP agents</strong> 中开启它们。RigOne 会查找这台 Mac 上已安装的 ACP 智能体，<strong>Custom ACP agent</strong> 可以添加你自己的智能体。',
            'ACP 智能体没有 RigOne 的命令检查。保护你文件的是它们的工作副本和你看到的审批卡片。',
          ],
        },
        local: {
          title: '本地模型',
          blocks: [
            'Ollama 和 LM Studio 本身不是引擎。它们在你的 Mac 上提供模型，由引擎来使用。',
            '在智能体的模型列表中选择这台 Mac 上的模型。Claude Code 无法运行这台 Mac 上的模型；请改用 Codex。',
            '这台 Mac 上的模型通过 localhost、127.0.0.1 或 [::1] 加端口号访问。Ollama 通常监听 <code>http://127.0.0.1:11434</code>，LM Studio 监听 <code>http://127.0.0.1:1234</code>。',
          ],
        },
        missing: {
          title: '另一台电脑缺少的引擎',
          blocks: [
            '每台电脑都有自己的智能体应用。在缺少智能体所需应用的电脑上，该智能体会显示为 <strong>not on this computer</strong>。请在那台电脑上安装或登录该应用，或者选择另一个应用。',
          ],
        },
      },
    },
    routines: {
      title: '例行任务和 Webhook',
      summary: '团队例行任务会在你选择的时间发送消息或创建任务。有了公开地址，互联网上的服务也可以启动它。',
      sections: {
        routine: {
          title: '例行任务',
          blocks: [
            '例行任务属于某个团队。它在你选择的时间发送消息或创建任务：每隔几分钟、每小时、每天、每个工作日、每周，或者按一行 cron 表达式。',
            '打开团队的例行任务，选择 <strong>Add routine</strong>。',
          ],
        },
        address: {
          title: '公开地址',
          blocks: [
            '组织中团队的例行任务可以有一个公开地址。选择 <strong>Turn on public address</strong>。之后，互联网上的服务可以用签名的 POST 请求启动该例行任务。',
            '<strong>Turn off</strong> 会关闭公开地址：服务不能再从互联网启动该例行任务。',
          ],
        },
        signature: {
          title: '签名请求',
          blocks: [
            '把地址和签名密钥交给发送请求的服务。每个例行任务都有自己的密钥。该服务按 Standard Webhooks 的方式为请求签名，RigOne 会拒绝签名错误的请求。',
            '<strong>Make new secret</strong> 会替换密钥。当前密钥立即失效。',
          ],
        },
        waiting: {
          title: '电脑睡眠时',
          blocks: [
            '例行任务在组织中的一台电脑上运行。那台电脑睡眠时，请求会等待它。',
          ],
        },
        requests: {
          title: '最近的请求',
          blocks: [
            '<strong>Recent requests</strong> 列出收到了哪些请求以及结果如何：<strong>Waits for this computer</strong>、<strong>Started the routine</strong>、<strong>Refused</strong> 或 <strong>Did not work</strong>。',
            '<strong>Send again</strong> 会再次投递一个请求。',
          ],
        },
      },
    },
    chrome: {
      title: 'Chrome 面板和插件',
      summary: 'RigOne 扩展让智能体在你分享的 Chrome 标签页中工作，也让你在侧边面板中与它们聊天。插件只添加你想要的部分。',
      sections: {
        panel: {
          title: 'Chrome 扩展',
          blocks: [
            '把 RigOne 扩展添加到你工作用的 Chrome 个人资料，然后在 <strong>Settings → Chrome</strong> 中连接它。',
            '智能体只在你分享或允许它们打开的标签页中工作，并使用你的登录状态。RigOne 在一个新网站上工作之前会先询问你，你也可以随时收回标签页。它不会输入密码、验证码或卡号。',
            '扩展如何处理数据：见它的<a href="{chromePrivacy}">隐私政策</a>（英文）。',
          ],
        },
        chat: {
          title: '在侧边面板中聊天',
          blocks: [
            '从 Chrome 工具栏打开 RigOne 面板。在 <strong>Chat</strong> 中选择文件夹和智能体，然后写下你的消息。<strong>Attach current tab</strong> 会把你当前所在的页面交给智能体。',
            '聊天可以是 <strong>Private chat</strong> 或 <strong>Organization task</strong>。当智能体打开一张卡片时，先回答它，再发送下一条消息。',
          ],
        },
        plugins: {
          title: '插件',
          blocks: [
            '插件位于 <strong>Settings → Plugins</strong>，有 <strong>Installed</strong> 和 <strong>Store</strong> 两个标签页。商店中的插件包都经过签名，更改在 RigOne 重启后生效。',
            '有哪些插件：见<a href="{plugins}">插件页面</a>。面向插件作者的工具包按照 MIT License 提供，见<a href="{license}">许可</a>。',
          ],
        },
      },
    },
    billing: {
      title: '方案和计费',
      summary: 'RigOne 免费。组织只需为更多成员或 MonoOne 提供的服务器付费。',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            '应用免费，工作中使用也免费。使用 Free 方案的组织最多可有 {freeSeats} 名成员。',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team 每人每月 {priceTeam}。你可以选择付费名额的数量。',
            '按年计费时，每个付费方案都便宜 {discount}：Team 为每人每月 {priceTeamYear}。',
          ],
        },
        servers: {
          title: '服务器',
          blocks: [
            '{planStart}每月 {priceStart}，{planBusiness}每月 {priceBusiness}，{planPro}每月 {pricePro}。各自包含的内容见<a href="{servers}">MonoOne 提供的服务器</a>。',
          ],
        },
        tax: {
          title: '价格和增值税',
          blocks: [
            '价格以欧元计，不含增值税。Stripe Tax 根据你的账单信息计算税额，并通过 VIES 验证欧盟增值税号码。付款前你会看到总额。',
            '组织所有者在 RigOne 中通过 Stripe 付款，并在 Stripe 账单门户中查看发票。',
          ],
        },
        cancel: {
          title: '取消',
          blocks: [
            '请在续订前在 RigOne 中取消。你可以使用到已付费周期结束。Team 和服务器需要分别取消。',
            '所有方案的对比：<a href="{pricing}">价格</a>。',
          ],
        },
      },
    },
    license: {
      title: '许可',
      summary: 'RigOne 免费，工作中使用也免费。以 AGPL-3.0 发布的版本继续采用该许可；从首个带有确认界面的版本起适用 EULA。',
      sections: {
        free: {
          title: '免费，工作中使用也免费',
          blocks: [
            '你可以免费使用 RigOne：个人使用、在公司使用，以及在为客户做的工作中使用。你向 AI 供应商付费；只有选择 Team 或服务器时，才向 MonoOne 付费。',
          ],
        },
        agpl: {
          title: '以 AGPL-3.0 发布的版本',
          blocks: [
            '在首个于首次启动时要求你在界面上接受许可的版本之前，所有版本都以 GNU AGPL-3.0 发布。这些版本继续采用 AGPL-3.0，并享有它所赋予的权利，包括获取其源代码的权利。',
          ],
        },
        eula: {
          title: 'EULA',
          blocks: [
            '从首个带有确认界面的版本起，适用<a href="{eula}">许可协议（EULA）</a>，源代码不再公开。你在首次打开该版本时接受它。',
            '付费服务遵循<a href="{terms}">付费服务条款</a>。',
          ],
        },
        mit: {
          title: '插件工具包',
          blocks: [
            '面向插件作者的工具包（SDK）和示例插件按照 MIT License 提供。EULA 不涵盖它们。',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: '法律文件',
    documentsLabel: '法律文件',
    onThisPage: '本页内容',
    updated: '最后更新',
    version: '版本 {version}',
    bindingHtml: '本译文仅供参考。具有约束力的是<a href="{polish}">波兰语版本</a>。',
    bindingSelf: '本版本具有约束力。',
    extensionPrivacy: 'RigOne for Chrome 隐私',
    controller: {
      role: {
        eula: '许可方',
        terms: '服务提供方',
        privacy: '控制者',
        dpa: '处理者',
      },
      entity: '{name}，以商号“{firm}”经营的个体经营者（品牌 {brand}）',
      address: '地址',
      country: '波兰',
    },
    documents: {
      eula: { short: '许可协议（EULA）' },
      terms: { short: '付费服务条款' },
      privacy: { short: '隐私政策' },
      dpa: { short: '数据处理协议（DPA）' },
    },
    eula: {
      title: '许可协议（EULA） — RigOne',
      description: '你可以按哪些条件免费使用 macOS 版 RigOne 应用（包括在工作中使用）：许可范围、AGPL 版本、遥测、责任和适用法律。',
      breadcrumb: '许可协议',
      heading: '最终用户许可协议（EULA）',
      lead: '本协议规定你可以按哪些条件使用 macOS 版 RigOne 应用。RigOne 是免费的，在公司工作和为客户工作时也同样免费。首次启动适用本协议的版本时，只需在确认界面点击一次即可接受本协议。',
      sections: {
        scope: {
          title: '协议双方和协议标的',
          blocks: [
            '本协议由上方列明的许可方（其以 MonoOne 品牌发布 RigOne，下称“MonoOne”或“我们”）与安装或打开 RigOne 的个人或公司（下称“你”）订立。如果你代表公司或其他组织接受本协议，即表示你确认你有权在此范围内代表该组织。',
            '本协议适用于 macOS 版 RigOne 应用及其更新、文档和应用随附的插件（下称“本程序”）。本程序是波兰《消费者权利法》所称的数字内容，即以数字形式生成和提供的数据。MonoOne 账户的功能属于数字服务，见第 6 节。',
            '你在 RigOne 首次打开时显示的窗口中点击 <strong>Accept</strong>，即订立本协议。该窗口链接到本协议全文；全文也在本页上，你可以随时保存或打印。',
          ],
        },
        versions: {
          title: 'AGPL 许可下的版本和本协议下的版本',
          blocks: [
            '在首个于首次启动时要求在确认界面接受本协议的版本之前，RigOne 的所有版本均按照 GNU Affero General Public License 第 3 版（AGPL-3.0）发布。即使发布了更新的版本，这些版本仍受 AGPL-3.0 约束，其接收者仍享有该许可赋予的权利，包括获取这些版本源代码的权利。',
            '本协议从首个在首次启动时要求在确认界面接受本协议的版本起适用。接受本协议后，你按照本协议的条款使用此类版本。这不会改变你对按 AGPL-3.0 发布的版本副本所享有的权利。',
            '面向插件作者的工具包（SDK）和示例插件按照 MIT License 提供，其许可文本随附于它们。本协议不涵盖它们。',
          ],
        },
        license: {
          title: '许可',
          blocks: [
            '我们授予你使用本程序的非独占、免费许可，不受地域限制，期限为本协议的有效期（第 12 节）。该许可涵盖私人和商业用途，包括在公司内使用和为客户工作时使用。',
            '根据该许可，你可以：',
            [
              '从本网站列明的来源下载本程序，并将其安装在你或你的组织使用的任意数量的 Mac 上；',
              '运行、显示和使用本程序，包括在使用所需的范围内永久或临时复制本程序（波兰《著作权及相关权利法》第74条第4款第1项）；',
              '在使用本程序所必需时制作备份副本（该法第75条第2款第1项）。',
            ],
            '该许可不可转让，也不包括授予再许可的权利。你的组织中每位使用本程序的人员在首次打开本程序时以自己的名义接受本协议。',
            '本协议未明确授予的所有权利均由我们保留。该许可不涵盖 RigOne、MonoOne 和 IndexOne 的名称和标志。',
          ],
        },
        limits: {
          title: '许可不涵盖的内容',
          blocks: [
            '未经我们同意，你不得：',
            [
              '对本程序进行反编译、反汇编或以其他方式重建其源代码，但须遵守下一段的规定；',
              '翻译、改编或修改本程序，包括移除或规避其签名和保护措施；',
              '分发、出租或出借本程序或其副本；但你可以分享本网站的链接，任何人都可以自行从这里下载本程序；',
              '移除或更改有关著作权、许可和作者的声明；',
              '以违法方式或侵犯他人权利的方式使用本程序。',
            ],
            '这些限制不适用于波兰《著作权及相关权利法》允许无需权利人同意即可进行的行为。特别是，你保留观察、研究和测试本程序的运行以了解其思想和原理的权利，以及在为实现独立创作的程序的互操作性所必需时，按照该法第75条第2款和第3款规定的条件复制代码或转换其形式的权利。违反这些规定的条款无效（第76条）。',
            '这些限制也不适用于开源组件，开源组件受其各自许可的约束（第 5 节）。',
          ],
        },
        components: {
          title: '第三方组件、智能体应用和模型',
          blocks: [
            '本程序包含开源组件。每个组件受其自身许可的约束，组件清单及许可文本随本程序提供。如果某个组件的许可赋予你比本协议更广泛的权利，则该组件适用其自身的许可。',
            'RigOne 会启动智能体应用，例如 Claude Code、Codex、OpenCode 或 Gemini CLI，并连接你选择的模型提供商和服务。你根据自己与其提供商之间的协议安装、登录并为其付费。本协议不授予你对它们的任何权利，我们也不对它们的运行、可用性或费用负责。',
          ],
        },
        services: {
          title: 'MonoOne 账户、付费服务和个人数据',
          blocks: [
            '本程序无需账户即可使用。Boards、组织、团队项目、共享和 Remote access 需要 MonoOne 账户。这些功能是我们按照本协议的条款免费提供的数字服务。',
            '付费服务（例如 Team 方案和 MonoOne 提供的服务器）按照<a href="{terms}">付费服务条款</a>提供。当你使用 MonoOne 提供的服务器时，我们作为处理者，依据<a href="{dpa}">数据处理协议</a>处理你的组织的数据。',
            '我们如何处理个人数据，见<a href="{privacy}">隐私政策</a>。',
          ],
        },
        content: {
          title: '你的代码和你的文件',
          blocks: [
            '对于你在 RigOne 中处理的代码、文件或其他内容，以及智能体的工作成果，我们不取得任何权利。本程序在你的 Mac 上、在你打开的文件夹中工作。',
            '智能体可以在你的文件夹中创建、更改和删除文件，并运行命令。RigOne 会展示这些更改供你审阅，但接受哪些更改、发布哪些内容由你决定。在智能体处理重要数据之前，请先备份这些数据。',
          ],
        },
        telemetry: {
          title: '遥测',
          blocks: [
            '本程序不会向我们或任何其他方发送遥测、分析数据或崩溃报告。本程序建立的连接（例如为下载更新和插件列表或为提供账户功能而建立的连接）见<a href="{privacy}">隐私政策</a>。',
            '如果本程序将来要收集使用数据，我们会先在本协议和隐私政策的新版本中说明它收集哪些数据、何时收集以及出于什么目的。收集仅在你同意后进行，你可以随时在应用设置中将其关闭。',
          ],
        },
        updates: {
          title: '更新',
          blocks: [
            '我们在本网站于 GitHub 上的发布中发布更新，RigOne 从那里下载更新（Settings → About）。本网站上的发布说明会说明每个版本的变更内容。',
            '如果你是消费者，我们会告知你为保持本程序符合本协议所必需的更新（包括安全更新），以及不安装这些更新的后果。如果不符合本协议仅仅是因为你未在合理时间内安装此类更新，我们不承担责任（波兰《消费者权利法》第43k条第3款和第4款）。',
          ],
        },
        warranty: {
          title: '不提供保证',
          blocks: [
            '本程序是免费的，我们按其现状提供。在法律允许的范围内，我们不承诺本程序会不间断、无错误地运行，符合你的期望，或能与每一款智能体应用和每一个模型配合使用。',
            '如果你是消费者或享有消费者权利的个体经营者，你保留所有不能通过合同排除的权利，特别是波兰《消费者权利法》第5b章规定的关于数字内容和数字服务符合合同的权利。对你不如该法有利的条款对你没有约束力（该法第7条）。',
          ],
        },
        liability: {
          title: '责任',
          blocks: [
            '对于因使用或无法使用本程序而造成的损害，包括数据、代码或利润的损失，以及智能体的行为和你批准的命令所造成的后果，我们不承担责任，除非损害系我们故意造成。',
            '这一限制不适用于人身伤害，不适用于法律不允许排除或实质性限制的、对消费者或享有消费者权利的个体经营者的责任（波兰《民法典》第385³条第1项和第2项以及第385⁵条），也不适用于法律禁止限制责任的其他情形。',
          ],
        },
        term: {
          title: '期限和终止',
          blocks: [
            '本协议无固定期限。你可以随时从你的所有电脑上移除本程序，从而终止本协议。',
            '我们可以基于正当理由终止本协议，特别是在你严重违反第 4 节时，但须提前 30 天通知。',
            '本协议终止后，你应停止使用本程序并删除其副本。本程序保存在你 Mac 上的文件归你所有，并会保留。本协议的终止不影响你对按 AGPL-3.0 发布的版本所享有的权利。',
          ],
        },
        changes: {
          title: '协议版本和本程序的变更',
          blocks: [
            '本协议的版本号和最后变更日期显示在本页顶部。当我们发布新版本的协议时，RigOne 会在你首次打开该协议所适用的本程序版本时请你接受。如果你不接受，可以继续按原有条款使用已安装的版本。',
            '我们可以基于以下正当理由更改本程序和免费的账户功能：',
            [
              '为保障安全或修复错误；',
              '为使其适应法律、macOS 或与其配合使用的服务（包括智能体应用和模型提供商）的变化；',
              '为发展它们，增加、更改或撤下功能。',
            ],
            '变更不会给你带来任何费用，我们会在发布说明中公布。如果你是消费者，且某项变更对你访问或使用数字服务产生重大不利影响，我们会提前告知你，你享有波兰《消费者权利法》第43q条规定的权利。',
          ],
        },
        law: {
          title: '适用法律和争议',
          blocks: [
            '本协议适用波兰法律。如果你是惯常居所在其他国家的消费者，选择波兰法律并不剥夺该国法律强制性规定给予你的保护（《罗马第一条例》第6条第2款）。',
            '与企业之间的争议由许可方所在地 Człuchów 有管辖权的法院裁决。这不适用于消费者或享有消费者权利的个体经营者：他们的争议由依法有管辖权的法院裁决，来自其他欧盟国家的消费者也可以在其居住地的法院起诉我们（《布鲁塞尔第一条例（重订）》第18条）。',
            '消费者也可以使用庭外争议解决途径。波兰竞争和消费者保护局在 <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a> 上列出了提供此类帮助的机构。',
            '本协议以波兰语订立，波兰语版本具有约束力。其他语言版本均为仅供参考的译文。',
          ],
        },
        contact: {
          title: '联系方式',
          blocks: [
            '关于本协议的事项，请写信至本页顶部所列许可方的邮寄地址。',
            '不含个人数据的问题和错误报告可以提交到<a href="{issues}">公开的问题跟踪系统</a>。请不要在那里发布个人数据、账户信息或机密信息。',
          ],
        },
      },
    },
    terms: {
      title: '付费服务条款 — RigOne',
      description: 'Team 方案和 MonoOne 提供的服务器的规则：方案、付款、期限和续订、取消、退款、撤回权和投诉。',
      breadcrumb: '付费服务条款',
      heading: '付费服务条款',
      lead: '本条款规定 RigOne 付费服务（Team 方案和 MonoOne 提供的服务器）的规则，说明方案、付款、期限和续订、取消、退款、撤回权和投诉。付费服务尚未开售。',
      sections: {
        scope: {
          title: '服务提供方和适用范围',
          blocks: [
            '付费服务由上方列明的服务提供方提供，该服务提供方以 MonoOne 品牌发布 RigOne（下称“MonoOne”或“我们”）。本条款规定以电子方式提供这些服务的规则，并构成你（下称“你”或“客户”）与我们订立的协议的一部分。',
            'RigOne 应用可免费使用。自首个带有许可确认界面的版本起，适用<a href="{eula}">许可协议（EULA）</a>。本条款不改变该协议。个人数据的处理见<a href="{privacy}">隐私政策</a>，MonoOne 提供的服务器上组织数据的处理见<a href="{dpa}">数据处理协议</a>。',
            '付费服务尚未开售。在推出之前，本条款仅供参考，不构成要约。在你订立协议之前，你会再次看到本条款，并接受届时有效的版本。',
          ],
        },
        definitions: {
          title: '定义',
          blocks: [
            [
              '<strong>消费者</strong>：与我们订立的协议与其经营或职业活动无直接关系的自然人；',
              '<strong>享有消费者权利的个体经营者</strong>：订立与其经营活动直接相关的协议、但从协议内容可以看出该协议对其不具有职业性质的自然人（波兰《消费者权利法》第7aa条、波兰《民法典》第385⁵条）；其享有第 10 节和第 11 节所述的权利；',
              '<strong>组织</strong>：客户为其购买服务的 RigOne 中的组织及其成员；',
              '<strong>数字内容</strong>：以数字形式生成和提供的数据（波兰《消费者权利法》第2条第5项）；',
              '<strong>数字服务</strong>：允许以数字形式生成、处理、存储或访问数据，共享此类数据，或以其他方式与此类数据交互的服务（该法第2条第5a项）；',
              '<strong>计费周期</strong>：预先付费的一个月或一年。',
            ],
            '本条款中的付费服务是持续提供的数字服务。RigOne 应用是我们免费提供的数字内容。',
          ],
        },
        plans: {
          title: '方案',
          blocks: [
            '我们提供以下方案：',
            [
              '<strong>Free</strong>：RigOne 应用和 MonoOne 账户功能，不收费；',
              '<strong>Team</strong>：面向组织的方案，按组织中的人数收费；',
              '<strong>Server Start、Server Business 和 Server Pro</strong>：MonoOne 提供的服务器，即在 Amazon Web Services 斯德哥尔摩区域（eu-north-1）为单个组织提供的独立虚拟机，RigOne 在其上执行该组织的任务。这些方案的区别在于机器和磁盘的大小。',
            ],
            '服务器在 5 分钟无工作后进入休眠，组织向其发送任务时唤醒。机器费用由我们支付；服务器上的智能体所使用的 AI 模型，由你以自己的账户直接向其提供商付费。在服务器上，你可以登录提供商的订阅，也可以使用 API 密钥；我们建议使用 API 密钥。',
            '我们在你购买前展示各方案的范围和价格。价格以欧元计。向消费者展示的价格包含增值税。来自其他欧盟国家、拥有有效欧盟增值税号的企业将收到适用反向征收的发票。',
          ],
        },
        requirements: {
          title: '技术要求',
          blocks: [
            '使用付费服务，你需要：',
            [
              '一台配备 Apple Silicon、运行 macOS 13 或更高版本并安装当前版本 RigOne 应用的 Mac；',
              '一个 MonoOne 账户和互联网连接；',
              '一个网页浏览器，用于在 Stripe 付款页面上付款；',
              '你想使用的智能体应用或模型的提供商账户，包括在 MonoOne 提供的服务器上使用的。',
            ],
            '你不得通过这些服务提供违法内容。',
          ],
        },
        order: {
          title: '订立协议',
          blocks: [
            '你在 RigOne 应用中订立协议：',
            [
              '选择方案和计费周期；',
              '接受本条款；对于 MonoOne 提供的服务器，还需接受数据处理协议；我们会记录接受的版本和时间；',
              '如果你是消费者或享有消费者权利的个体经营者，并希望我们在撤回期届满前开始提供服务，你需明确提出请求（第 10 节）；',
              '在浏览器中打开的 Stripe 付款页面上付款。',
            ],
            '付款确认后，协议即告订立。我们会将协议订立的确认，连同本条款以及你提前开始服务请求的记录，发送到你的 MonoOne 账户的电子邮件地址。',
            '除第 10 节另有规定外，我们在协议订立后立即提供服务。MonoOne 提供的服务器准备就绪后，会出现在组织的电脑列表中。',
          ],
        },
        payment: {
          title: '付款和发票',
          blocks: [
            '付款由 Stripe（Stripe Payments Europe, Ltd.，爱尔兰）处理。付款页面显示可用的付款方式。你在每个计费周期开始时预先支付该周期的费用。',
            'Stripe 计算增值税并开具发票，你会通过电子邮件收到发票。如果你以企业身份购买，请在付款页面上填写名称、地址和增值税号；我们在 VIES 系统中核验欧盟增值税号。',
            '如果下一周期的付款失败，我们会通过电子邮件告知你。如果仍未收到付款，我们可以暂停付费服务，直至付款为止。暂停不会删除组织的数据。',
          ],
        },
        renewal: {
          title: '期限和续订',
          blocks: [
            '你可以按月或按年支付方案费用。按年付款时每月价格更低；我们会在你购买前展示两种价格。',
            '协议会自动续订一个相同长度的计费周期，直至你取消为止（第 8 节）。应用会显示续订日期和金额。',
            '我们只能因基础设施成本、税收或法律的变化而更改未来周期的价格。我们会在新价格适用的周期开始前至少 30 天通过电子邮件公布新价格。如果你不同意，可以在续订前免费取消。',
          ],
        },
        cancel: {
          title: '取消和更改方案',
          blocks: [
            '你可以随时在应用中取消方案，或写信至服务提供方的邮寄地址取消。取消在当前计费周期结束时生效：在此之前你继续使用已付费的服务，之后协议不再续订，组织转为 Free 方案。',
            '服务器方案结束时，我们会关闭服务器，并按照数据处理协议删除其上的数据。在方案结束前，你可以下载所需的内容。',
            '你在应用中更改方案或人数。在你确认更改之前，我们会展示更改何时生效以及费用如何变化。',
          ],
        },
        refunds: {
          title: '退款',
          blocks: [
            '取消后，我们不退还已付计费周期中未使用部分的费用。我们会在以下情况下退款：',
            [
              '撤回协议后（第 10 节）；',
              '因服务不符合协议而降价或撤回协议后（第 11 节）；',
              '你因服务变更（第 13 节）或本条款变更（第 15 节）而终止协议时，退还周期中未使用部分的费用；',
              '我们因非你方原因停止提供服务时，退还周期中未使用部分的费用。',
            ],
            '我们会及时退款，最迟在 14 天内完成，使用与付款时相同的付款方式，除非你明确同意使用不会给你带来任何费用的其他方式。',
          ],
        },
        withdrawal: {
          title: '撤回权',
          blocks: [
            '如果你是消费者或享有消费者权利的个体经营者，你可以在远程订立的协议订立之日起 14 天内撤回该协议，无需说明理由，也无需承担费用，但下文所述情况除外（波兰《消费者权利法》第27条和第28条第2项）。',
            '如需撤回，请将撤回声明发送至本页顶部所列服务提供方的邮寄地址。你可以但不必使用波兰《消费者权利法》附件2中的示范表格。在期限届满前发出声明即可（第30条）。',
            '付费服务属于数字服务。如果你在 14 天届满前明确请求我们开始提供服务，并知悉服务全部履行后你将丧失撤回权（第21条第2款），我们会立即开始提供服务。如果你在提出此类请求后撤回协议，你需按服务范围的比例，为撤回前已提供的服务付费（第35条）。在你明确事先同意的情况下，服务全部履行后撤回权即告终止（第38条第1款第1项）。如果没有此类请求，我们会在协议订立满 14 天后开始提供服务。',
            '非以有形载体提供的付费数字内容则有所不同：在我们经你明确事先同意开始提供该内容、告知你将丧失此项权利且你已知悉，并向你发送确认后，撤回权即告终止（第38条第1款第13项）。RigOne 应用是免费的，因此该规则不适用于它。',
            '撤回后的退款见第 9 节。',
          ],
        },
        conformity: {
          title: '服务符合协议',
          blocks: [
            '在协议约定我们提供付费服务的整个期间内，我们对服务符合协议负责（波兰《消费者权利法》第43l条第3款）。',
            '如果你是消费者或享有消费者权利的个体经营者，且服务不符合协议，你可以：',
            [
              '要求使其符合协议；我们会在合理时间内完成，不给你造成重大不便，费用由我们承担（第43m条）；',
              '在第43n条规定的情形下，特别是在我们未使服务符合协议时，声明降价或撤回协议。如果不符合之处轻微，你不能撤回协议。',
            ],
            '降价或撤回后的应退金额，我们会在收到你的声明后 14 天内退还（第43o条第6款）。对于服务不符合协议的期间，我们不收取费用。',
          ],
        },
        complaints: {
          title: '投诉',
          blocks: [
            '请将投诉发送至本页顶部所列服务提供方的邮寄地址。请说明投诉涉及的内容和你的要求，并提供你的 MonoOne 账户的电子邮件地址，以便我们将投诉与你的协议对应起来。',
            '我们会在收到投诉后 14 天内以书面或电子邮件方式答复。如果你是消费者，而我们未在该期限内答复，则视为投诉已被接受（波兰《消费者权利法》第7a条）。我们对所有客户适用相同的答复期限。',
          ],
        },
        changes: {
          title: '服务的变更',
          blocks: [
            '在并非为保持付费服务符合协议所必需的情况下，我们只能基于以下正当理由更改付费服务：',
            [
              '为保障服务或数据的安全；',
              '因法律变更或主管机关的决定；',
              '因我们所使用服务的提供商（特别是 Amazon Web Services 和 Stripe）的条款或服务内容发生变化；',
              '为发展服务，增加功能或改变其运行方式。',
            ],
            '变更不会给你带来任何费用，我们会清楚地告知你每一项变更（第43p条）。如果某项变更对你访问或使用服务产生重大不利影响，我们会合理提前通过电子邮件告知你。届时，消费者可以在变更之日或收到变更通知之日起 30 天内无需提前通知即终止协议（第43q条）。',
          ],
        },
        use: {
          title: '使用规则',
          blocks: [
            '使用付费服务时，你应当：',
            [
              '不通过这些服务提供违法内容，也不利用它们侵犯他人权利；',
              '遵守你所使用的智能体应用和模型的提供商的条款，包括在 MonoOne 提供的服务器上；',
              '保护你的账户登录信息以及你配置的提供商密钥和账户；',
              '不试图访问其他组织的服务器、数据或账户。',
            ],
            '如果你严重违反这些规则，我们会要求你停止；如果违规行为持续，我们可以提前 14 天通知终止协议。如果违规行为直接威胁服务或其他组织的安全，我们可以在必要范围内立即暂停访问，并及时告知你。',
          ],
        },
        amendments: {
          title: '本条款的变更',
          blocks: [
            '本条款的版本号和最后变更日期显示在本页顶部。我们可以基于正当理由更改本条款：法律变更、第 13 节所述的服务变更或付款方式的变更。',
            '我们会在变更生效前至少 14 天通过电子邮件告知你。如果你不接受，可以在该日期之前终止协议，终止自变更生效之日起生效，你会获得周期中未使用部分的退款。',
          ],
        },
        disputes: {
          title: '适用法律、争议和联系方式',
          blocks: [
            '本协议适用波兰法律。来自其他国家的消费者仍受其惯常居所所在国法律强制性规定的保护（《罗马第一条例》第6条第2款）。',
            '与企业之间的争议由服务提供方所在地 Człuchów 有管辖权的法院裁决。这不适用于消费者或享有消费者权利的个体经营者：他们的争议由依法有管辖权的法院裁决，来自其他欧盟国家的消费者也可以在其居住地的法院起诉我们（《布鲁塞尔第一条例（重订）》第18条）。',
            '消费者也可以使用庭外争议解决途径。波兰竞争和消费者保护局在 <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a> 上列出了提供此类帮助的机构。',
            '关于付费服务的事项，请写信至本页顶部所列服务提供方的邮寄地址。本条款以波兰语版本为准；其他语言版本均为仅供参考的译文。',
          ],
        },
      },
    },
    privacy: {
      title: '隐私政策 — RigOne',
      description: 'RigOne 网站、Mac 应用和 MonoOne 账户处理哪些数据，数据存放在哪里，谁会收到，以及如何行使 GDPR 规定的权利。',
      breadcrumb: '隐私政策',
      heading: '隐私政策',
      lead: '本政策说明当你访问本网站、在 Mac 上使用 RigOne 应用或登录 MonoOne 账户时会处理哪些个人数据：处理目的、法律依据、接收方、保存期限以及你享有的权利。',
      sections: {
        scope: {
          title: '责任方与适用范围',
          blocks: [
            '你的个人数据的控制者是上方列明的经营者，该经营者以 MonoOne 品牌发布 RigOne（下称“MonoOne”或“我们”）。本政策适用于：',
            [
              '本网站及其各语言版本；',
              'macOS 版 RigOne 应用，包括需要 MonoOne 账户的功能：Boards、组织和团队项目、共享以及 Remote access；',
              '本网站公开 GitHub 仓库中的下载、发布说明和问题报告。',
            ],
            'RigOne for Chrome 扩展有其单独的<a href="{extensionPrivacy}">隐私政策</a>（英文）。智能体应用、模型提供商以及你连接的其他服务按照各自的条款处理数据（第 4 节）。',
          ],
        },
        website: {
          title: '网站',
          blocks: [
            '本网站是由 GitHub 通过 GitHub Pages 托管的一组静态页面。当你打开页面时，浏览器会向 GitHub 发送常规的请求数据：你的 IP 地址、页面地址、时间以及浏览器和设备类型。',
            'GitHub 为提供和保护服务而处理这些数据，具体见 <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>。GitHub Pages 不会向我们提供这些日志。',
            '本网站没有分析、广告或跟踪。字体、图标和图片均来自网站本身，因此访问不会向其他公司发送任何内容。',
            '你的浏览器会为本网站保存两项设置：',
            [
              'Cookie <code>rig-one-locale</code> 记住你选择的语言；',
              '本地存储中的 <code>rig-one-theme</code> 记住浅色、深色或跟随系统的外观。',
            ],
            '它们是实现你所请求功能所必需的，因此无需同意。你可以随时在浏览器中删除它们。',
            '下载和发布说明由 GitHub 提供。<a href="{issues}">问题报告</a>是公开的：你在那里写的内容连同你的 GitHub 用户名对所有人可见，因此请不要发布个人数据或机密信息。',
          ],
        },
        app: {
          title: '你 Mac 上的 RigOne 应用',
          blocks: [
            'RigOne 在你的 Mac 上运行，并在你打开的文件夹中工作。你的智能体、工作流、技能、笔记、设置、运行历史和日志都是你 Mac 上的文件（<a href="{files}">Files on disk</a>）。',
            '账户令牌、设备密钥和看板密钥保存在 macOS 钥匙串中。除非你使用第 5 节所述的功能，否则我们不会收到其中任何内容。',
            'Analytics 页面在你的 Mac 上计算。Settings → About 中的 <strong>Copy diagnostics</strong> 只会把报告复制到剪贴板；在将其粘贴到任何公开场合之前，请先检查内容。',
            '语音模式使用 macOS 内置的语音识别，在你的 Mac 上识别语音。识别出的文字会像其他消息一样发送给你使用的智能体应用（第 4 节）。',
            'RigOne 朗读时使用的语音从 Hugging Face 下载，下载时 Hugging Face 会收到你的 IP 地址。',
            '要删除应用的数据，请删除文档中列出的文件夹。将应用移到废纸篓不会删除你的文件。',
          ],
        },
        providers: {
          title: '智能体应用、模型提供商和连接',
          blocks: [
            'RigOne 会启动你安装并登录的智能体应用，例如 Claude Code、Codex、OpenCode 或 Gemini CLI。它们会以你自己的账户，把读取到的内容（包括你文件夹中的代码和文件）发送给各自的模型提供商，与你在终端中运行它们时完全相同。你设置的模型网关，以及触发器或连接使用你的密钥访问的服务（例如 Linear 或 Discord），也是如此。',
            '我们不是这些交换的一方，也不会收到这些数据。每个提供商按照你与其约定的条款和隐私政策处理数据。本地模型（例如通过 Ollama）会把提示词保留在你的 Mac 上。',
          ],
        },
        account: {
          title: 'MonoOne 账户、Boards、组织和 Remote access',
          blocks: [
            'Boards、组织、团队项目、共享和 Remote access 需要 MonoOne 账户；RigOne 的其余功能无需账户即可使用。',
            '你共享的内容以及谁能读取：',
            [
              '你添加到看板、组织或团队项目中的内容，该看板或组织的成员都能看到。MonoOne 服务器以明文形式保存这些内容，传输过程中受 HTTPS 保护，以便每位成员看到相同的状态。这些内容没有经过端到端加密，服务器可以读取；',
              'RigOne 在组织成员的 Mac 之间交换的消息，以及 Remote access 中你的 Mac 与手机之间的消息，只有这些设备能够读取。它们经过端到端加密：服务器只负责转发，无法读取；',
              '文件夹在你 Mac 上的位置永远不会被共享。在共享任何内容之前，RigOne 会把你的主文件夹替换为 <code>~</code>，删除看起来像机密的文本，并向你展示将离开你 Mac 的内容。',
            ],
            '为提供这些功能，我们处理：',
            [
              '账户数据：你的电子邮件地址、用户标识符和通过电子邮件发送的登录验证码，以及在你启用时的身份验证器应用验证码和恢复短语；',
              'Boards：条目、评论、动态及其创建者；',
              '组织和团队项目：名称、成员及其电子邮件地址和角色、邀请、项目设置，以及你共享的技能、智能体、工作流、资料和连接定义；',
              '组织成员的 Mac 之间的消息，服务器只在送达之前保存它们；',
              'Remote access：你配对的设备及其名称，以及在你允许通知时的推送通知令牌。',
            ],
            '你的密码通过 OPAQUE 协议验证，因此绝不会发送给我们。',
            'MonoOne 服务器运行在欧盟境内的 Amazon Web Services 斯德哥尔摩区域（eu-north-1）。',
          ],
        },
        updates: {
          title: '更新、插件和其他下载',
          blocks: [
            '当你在 Settings → About 中检查更新时，RigOne 会从本网站在 GitHub 上的发布中下载更新信息和更新本身。插件商店从本网站读取其列表，从 GitHub 导入的技能则从 GitHub 下载。每个此类请求都会像访问网站时一样，向 GitHub 提供你的 IP 地址和常规请求数据（第 2 节）。',
          ],
        },
        telemetry: {
          title: '遥测',
          blocks: [
            'RigOne 不会向我们或任何其他方发送遥测、分析数据或崩溃报告。',
            '如果将来我们希望收集使用数据，只会在征得你的同意并更新本政策之后进行，并且你可以在应用设置中将其关闭。',
          ],
        },
        bases: {
          title: '目的和法律依据',
          blocks: [
            [
              '提供你使用的账户功能（账户、Boards、组织、共享和 Remote access）并保障登录安全：履行合同，GDPR第6条第1款(b)项；',
              '处理付费服务的付款和发票：履行合同，GDPR第6条第1款(b)项；以及履行税务和会计法规规定的法律义务，GDPR第6条第1款(c)项；',
              '向组织成员输入的电子邮件地址发送邀请，并让成员彼此可见：组织和我们在支持团队协作方面的正当利益，GDPR第6条第1款(f)项；',
              '提供网站、更新和插件列表并防止滥用：我们在提供正常、安全服务方面的正当利益，GDPR第6条第1款(f)项；',
              '记住你在网站上选择的语言和外观：我们在向你展示你所选版本方面的正当利益，GDPR第6条第1款(f)项；',
              '答复有关你权利的请求并记录处理情况：法律义务，GDPR第6条第1款(c)项；',
              '确立、行使或抗辩法律主张：我们的正当利益，GDPR第6条第1款(f)项。',
            ],
            '提供数据是自愿的。没有账户就无法使用第 5 节中的功能；其他一切均可正常使用。',
          ],
        },
        recipients: {
          title: '数据接收方',
          blocks: [
            '我们只与为我们运行部分服务的提供商共享个人数据，并且仅限于其所需的范围：',
            [
              'Amazon Web Services：在斯德哥尔摩区域托管 MonoOne 服务器；',
              'Cloudflare（R2）：存储 MonoOne 服务器数据库的加密备份。备份在离开服务器之前即已加密；',
              'Resend：发送电子邮件，例如登录验证码和邀请；',
              'Apple（Apple Push Notification service）和 Google（Firebase Cloud Messaging）：向配对的手机发送通知。通知只包含固定的通用文字和一个链接，绝不包含你的内容；',
              'Stripe：在我们推出付费服务且你购买时，处理付款、增值税和发票（第 13 节）；',
              'GitHub：托管本网站、下载文件、更新信息和插件列表。',
            ],
            '组织成员可以看到你与该组织共享的内容（第 5 节）。我们不出售个人数据，也不将其用于广告。',
            'GitHub、Resend 和 Cloudflare 位于美国，Apple、Google 和 Stripe 也可能在美国处理数据。按照 GitHub 隐私声明的说明，GitHub 依据 EU–U.S. Data Privacy Framework 和标准合同条款从欧盟传输数据。数据仅在具备 GDPR 第五章所要求的保障措施时才会传出欧洲经济区；你可以向我们询问这些保障措施（第 15 节）。',
          ],
        },
        retention: {
          title: '数据保存期限',
          blocks: [
            [
              '你 Mac 上的文件：直到你删除为止；',
              '账户、Boards 和组织数据：在你的账户存续且你使用这些功能期间。账户被删除时，我们会将其连同你的看板和推送通知令牌一并删除；',
              '服务器数据库的加密备份：自备份之日起 30 天，因此从服务器删除的数据最迟在此期限后也会从备份中消失；',
              '组织成员 Mac 之间的消息：直到送达为止，最长 7 天；',
              '对网站的请求和下载：按照 GitHub 隐私声明的说明；',
              '有关你权利的往来通信：在我们答复和抗辩主张所需的期间内保存，并以波兰法律规定的时效期间为限。',
            ],
            'RigOne 目前还没有删除 MonoOne 账户的按钮。如需删除账户，请联系我们（第 15 节）。',
          ],
        },
        rights: {
          title: '你的权利',
          blocks: [
            '根据 GDPR，你有权：',
            [
              '访问你的数据并获取其副本（第 15 条）；',
              '要求更正数据（第 16 条）；',
              '要求删除数据（第 17 条）；',
              '要求限制处理（第 18 条）；',
              '以机器可读的格式获取你提供给我们的数据（第 20 条）；',
              '基于与你特定情况有关的理由，反对以我们的正当利益为依据的处理（第 21 条）。',
            ],
            '如需行使这些权利，请联系我们（第 15 节）。我们会在一个月内答复；对于复杂的请求，我们可以再延长两个月，并会告知你原因。',
            '你可以向波兰个人数据保护局局长（Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>）或你居住地、工作地的监管机构提出投诉。',
          ],
        },
        decisions: {
          title: '自动化决策',
          blocks: [
            '我们不会仅基于自动化处理（包括画像）作出对你产生法律效力或类似重大影响的决定。',
          ],
        },
        paid: {
          title: '付费服务',
          blocks: [
            'RigOne 是免费的。我们目前不销售付费方案或服务器，因此不处理支付数据。付费服务的规则见<a href="{terms}">付费服务条款</a>。对于 MonoOne 提供的服务器上的组织数据，我们作为处理者代表客户、依据<a href="{dpa}">数据处理协议</a>进行处理。',
            '付费服务（例如团队方案和 MonoOne 提供的服务器）的付款将由 Stripe（Stripe Payments Europe, Ltd.，爱尔兰）处理。购买服务时，你会在 Stripe 的付款页面上填写：',
            [
              '银行卡或其他付款方式的信息；',
              '你的姓名或公司名称以及账单地址；',
              '增值税号（如你提供）。',
            ],
            'Stripe 处理付款、计算增值税并开具发票。我们不会收到完整的银行卡信息：我们只能看到付款和订阅状态以及开具发票所需的数据。对于 Stripe 自身的义务（例如防范欺诈），Stripe 依据其<a href="https://stripe.com/privacy">隐私政策</a>作为独立的控制者处理数据。',
            '我们按照税务和会计法规的要求保存发票和其他会计凭证，原则上自税款缴纳期限届满当年年底起保存 5 年。',
          ],
        },
        changes: {
          title: '本政策的变更',
          blocks: [
            '版本号和最后变更日期显示在本页顶部。当我们处理数据的方式发生变化时，会在变更生效之前在此发布新版本。',
            '本政策以多种语言发布。具有约束力的是波兰语版本；其他版本均为仅供参考的译文。',
          ],
        },
        contact: {
          title: '联系方式',
          blocks: [
            '关于本政策或你的数据，请写信至本页顶部所列控制者的邮寄地址。',
            '不含个人数据的问题也可以提交到<a href="{issues}">公开的问题跟踪系统</a>。请不要在那里发布个人数据、账户信息或机密信息。',
          ],
        },
      },
    },
    dpa: {
      title: '数据处理协议（DPA） — RigOne',
      description: '适用于 MonoOne 提供的服务器的数据处理协议范本（GDPR第28条）：标的、期限、数据类型、安全措施、次级处理者、审计和数据删除。',
      breadcrumb: '数据处理协议',
      heading: '个人数据处理协议',
      lead: '这是适用于 MonoOne 提供的服务器的数据处理协议范本（GDPR第28条）。为其组织购买服务器的客户是该服务器上所处理数据的控制者，我们代表其处理这些数据。MonoOne 提供的服务器尚未开售；本协议在购买服务器时订立。',
      sections: {
        conclusion: {
          title: '协议双方和订立',
          blocks: [
            '本协议由依据<a href="{terms}">付费服务条款</a>购买 MonoOne 提供的服务器的客户（下称“控制者”）与上方列明的服务提供方（下称“处理者”或“我们”）订立。',
            '控制者在购买服务器时在 RigOne 应用中接受本协议，即订立本协议；我们会记录协议版本和接受时间。本协议采用电子形式，这是 GDPR第28条第9款所允许的。',
            '个人数据、处理、控制者、处理者和个人数据泄露等术语，具有条例（EU）2016/679（下称“GDPR”）赋予的含义。',
          ],
        },
        subject: {
          title: '处理的标的、性质和目的',
          blocks: [
            '控制者委托我们在提供付费服务条款所述的 MonoOne 提供的服务器所需的范围内处理个人数据：为控制者的组织维护一台独立的虚拟机，并在其上运行 RigOne，由 RigOne 执行该组织的任务。',
            '处理包括：在服务器磁盘及其备份中存储数据，由执行任务的智能体读取和更改数据，将结果发送到组织成员的设备，以及删除数据。处理的唯一目的是提供这项服务。',
            '服务器上的任务由控制者使用其在模型提供商处的自有账户配置的智能体应用执行。这些提供商依据其与控制者之间的协议处理数据，不是我们的次级处理者。',
          ],
        },
        duration: {
          title: '期限',
          blocks: [
            '本协议在 MonoOne 提供的服务器服务提供期间有效；服务结束后，直至数据按照第 13 节被删除或返还为止。',
          ],
        },
        data: {
          title: '数据类型和数据主体类别',
          blocks: [
            '哪些数据进入服务器由控制者决定。这些数据特别可能包括：',
            [
              '组织成员的数据：姓名或用户名、电子邮件地址、角色以及谁请求了任务；',
              '代码仓库、文件、任务、消息和智能体工作成果中包含的数据，包括仓库历史中变更作者的数据；',
              '控制者的内容所涉及人员的数据，例如其客户、用户或员工的数据；',
              '控制者在服务器上配置的服务的凭据，例如 API 密钥和令牌。',
            ],
            '数据主体类别为控制者组织的成员以及其数据出现在上述内容中的人员。控制者不会将特殊类别数据（GDPR第9条）或与刑事定罪有关的数据（GDPR第10条）放到服务器上，除非其具有这样做的法律依据并与我们约定额外的保障措施。',
          ],
        },
        instructions: {
          title: '控制者的指示',
          blocks: [
            '我们仅根据控制者有记录的指示处理数据，包括向第三国传输数据方面，除非欧盟或成员国法律要求我们这样做。在这种情况下，我们会在处理之前将该法律要求告知控制者，除非该法律禁止告知（GDPR第28条第3款(a)项）。',
            '指示包括：本协议、付费服务条款、控制者及其组织成员在 RigOne 中的设置和操作（包括发送到服务器的任务），以及以书面或文件形式向我们发出的其他指示。',
            '如果我们认为某项指示违反 GDPR 或其他数据保护法律，我们会及时告知控制者。',
          ],
        },
        confidentiality: {
          title: '保密',
          blocks: [
            '只有为提供服务以及维护和保护服务器而需要访问数据的人员才能访问数据，且仅限于所需范围。他们每个人都已承诺保密或负有法定保密义务（GDPR第28条第3款(b)项）。',
            '我们不会查看服务器上的内容，除非为排除故障所需、控制者要求或法律要求。',
          ],
        },
        security: {
          title: '技术和组织措施',
          blocks: [
            '我们采取能确保与风险相适应的安全水平的措施（GDPR第32条），特别是：',
            [
              '每个组织一台独立的虚拟机，具有独立的权限角色，无法访问其他组织的数据；',
              '对服务器磁盘及其备份进行加密；',
              '对连接进行加密；服务器不接受来自互联网的入站连接，而是由其自身连接到 MonoOne 服务器；',
              '密钥和令牌保存在加密的保管库中，保管库的密钥由 AWS 密钥管理服务保护；',
              '管理权限限制在必要的最低限度；',
              '磁盘备份，以便在故障后恢复对数据的访问；',
              '定期更新服务器软件，并评估这些措施的有效性。',
            ],
            '服务器上的组织数据未经端到端加密，因为服务器必须读取这些数据才能执行任务。只要不降低安全水平，我们可以更改这些措施。',
          ],
        },
        subprocessors: {
          title: '再委托处理',
          blocks: [
            '控制者给予我们聘用其他处理者的一般授权（GDPR第28条第2款）。目前为：',
            [
              'Amazon Web Services：服务器的虚拟机、其磁盘和备份以及密钥管理，位于斯德哥尔摩区域（eu-north-1）。',
            ],
            '如果我们计划增加或替换次级处理者，会至少提前 30 天通过电子邮件告知控制者。控制者可以在此期间提出异议。如果双方无法达成一致，控制者可以在变更之前终止服务器协议，并获得周期中未使用部分的退款。',
            '我们通过合同对每个次级处理者施加与本协议相同的数据保护义务，并就其履行情况对控制者承担责任（GDPR第28条第4款）。',
          ],
        },
        transfers: {
          title: '处理地点',
          blocks: [
            '我们将服务器上的数据存储在欧盟境内的斯德哥尔摩区域（eu-north-1）。除非根据控制者的指示或具备 GDPR 第五章要求的保障措施，我们不会将其传输到欧洲经济区以外。',
            '当控制者的任务连接到欧洲经济区以外的服务（例如模型提供商）时，数据根据控制者的指示并依据其与该提供商的协议传输。',
          ],
        },
        assistance: {
          title: '协助控制者',
          blocks: [
            '考虑到处理的性质，我们协助控制者：',
            [
              '答复数据主体行使 GDPR 第三章规定权利的请求；我们收到的请求会无不当延迟地转交控制者，我们不会自行答复（GDPR第28条第3款(e)项）；',
              '在我们所掌握信息的范围内，履行 GDPR第32条至第36条规定的义务，包括数据保护影响评估和事先咨询监管机构（GDPR第28条第3款(f)项）。',
            ],
          ],
        },
        breaches: {
          title: '个人数据泄露',
          blocks: [
            '在知悉个人数据泄露后，我们会无不当延迟地通知控制者（GDPR第33条第2款），以便其能在 72 小时内通知监管机构。',
            '通知在可能的情况下包括：泄露的性质、所涉数据主体和记录的类别及大致数量、可能的后果、已采取或拟采取的措施以及联系人。无法立即提供的信息将分阶段提供。',
          ],
        },
        audit: {
          title: '信息和审计',
          blocks: [
            '我们向控制者提供证明遵守 GDPR第28条所需的全部信息，并允许和协助控制者或其委托的审计人员进行审计，包括检查（GDPR第28条第3款(h)项）。',
            '审计须至少提前 14 天通知，并说明其范围。审计在工作日进行，方式不得干扰其他客户的服务或泄露其数据，审计人员须承诺保密。审计费用由控制者承担，除非审计发现本协议被重大违反。',
          ],
        },
        end: {
          title: '协议终止和数据删除',
          blocks: [
            '服务器服务结束时，我们根据控制者的选择删除或返还所有个人数据，并删除所有现有副本，除非欧盟或成员国法律要求存储这些数据（GDPR第28条第3款(g)项）。',
            '在服务结束前，控制者可以自行从服务器下载数据。除非控制者另有指示，服务结束时我们会删除服务器及其磁盘，并在备份保存期限届满时删除备份。应控制者要求，我们会确认删除。',
          ],
        },
        final: {
          title: '责任和最后条款',
          blocks: [
            '双方按照 GDPR第82条对处理造成的损害承担责任。其他事项适用付费服务条款，包括有关消费者和享有消费者权利的个体经营者权利的条款；在个人数据保护事项上，本协议优先于付费服务条款。',
            '我们按照与付费服务条款相同的规则更改本协议，且变更不得降低数据保护水平。本协议适用波兰法律，争议由付费服务条款中指定的法院裁决。',
            '本协议以波兰语版本为准；其他语言版本均为仅供参考的译文。关于本协议的事项，请写信至本页顶部所列处理者的邮寄地址。',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "与 AI 智能体一起开发应用。",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>。网站采用 <a href="{license}">AGPL-3.0</a> 许可。',
  },
} satisfies SiteContent
