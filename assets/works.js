// ============================================================
// 个人作品站 · 唯一数据真源
// 加作品只改这一个文件，首页 / 作品索引 / 详情页自动同步。
//
// 【脱敏约定】本文件是公开文件（会随站点部署）。
//   · 禁止写入本机绝对路径、本地笔记库目录名、内部代号、合同条款
//   · source 字段只写「公开可查的证据名」，机器可溯源路径只留在私有归档
//   · 所有数字必须来自简历 v13 / 原始材料，可回查
// ============================================================

// 以全局对象挂载（非 ES module）：直接双击 file:// 打开也能跑。
// ------------------------------------------------------------
// 自媒体账号 —— 获客入口
// 有真实账号的填真链接；没有的用 pending 占位，绝不伪造 URL。
// qr 字段：没有网页链接但可以用二维码访问的平台（如微信公众号），填站点内相对路径。
// 与 PROFILE.links 的区别：links 是「身份入口」，SOCIALS 是「内容阵地」
// （发什么、更新频率、适合谁看），用于首页自媒体板块。
// ------------------------------------------------------------
window.SOCIALS = [
  {
    id: "xhs",
    platform: "小红书",
    handle: "金沐瑶Freya",
    href: "https://www.xiaohongshu.com/user/profile/979054637",
    role: "主阵地",
    cadence: "日常更新",
    what: "AI 产品经理的真实工作日常：需求怎么拆、AI 怎么接进一线流程、踩过的坑复盘。",
    forWho: "想找 AI 产品岗 / 想让 AI 真落地的团队",
    pending: false,
  },
  {
    id: "github",
    platform: "GitHub",
    handle: "kingfreya96-lab",
    href: "https://github.com/kingfreya96-lab",
    role: "代码留痕",
    cadence: "项目驱动",
    what: "工程实践与代码：Prompt / Agent / RAG 相关的小项目与踩坑记录。",
    forWho: "想看技术可行性、想聊落地方案的同行",
    pending: false,
  },
  {
    id: "linkedin",
    platform: "领英",
    handle: "freya-kim-a3089121a",
    href: "https://www.linkedin.com/in/freya-kim-a3089121a/",
    role: "职业身份",
    cadence: "随简历同步",
    what: "职业经历与项目背景，求职与商务合作的第一入口。",
    forWho: "HR、猎头、想找我做事的甲方",
    pending: false,
  },
  {
    id: "wechat",
    platform: "微信公众号",
    handle: "未知域 UNKNOWN TERRITORY",
    href: "",
    role: "深度长文",
    cadence: "选题驱动，不追热点",
    what: "关于思想、技术与创造的深度长文：AI 落地实录、拆解与实验笔记。",
    forWho: "想系统读我观点，而不是刷碎片的人",
    qr: "assets/wechat-qr-2x.jpg",
    qrAlt: "微信公众号「未知域 UNKNOWN TERRITORY」二维码，扫码关注",
    pending: false,
  },
];

window.PROFILE = {
  name: "金芳芳",
  alias: "Freya",
  role: "AI 产品经理 · AI Agent 与垂直行业落地",
  tagline:
    "4 年 AI 产品经验，6 个产品从 0 到 1，覆盖教育、女性健康、文化消费、新能源、金融科技 5 个领域。",
  ledeHTML:
    '<p class="lede">4 年 AI 产品经验，6 个产品从 0 到 1，覆盖<span class="nb">教育</span>、<span class="nb">女性健康</span>、<span class="nb">文化消费</span>、<span class="nb">新能源</span>、<span class="nb">金融科技</span> 5 个领域。</p>' +
    '<p class="lede">我做的多数不是模型，而是<span class="nb">把模型塞进一个真实流程里</span>，让一线的人真的用起来。</p>',
  location: "杭州",
  education: "浙江大学 海洋地质 硕士",
  email: "Kingjfx22@163.com",
  stats: [
    { value: "4 年", label: "AI 产品经验" },
    { value: "10 个", label: "作品 / 项目" },
    { value: "6 个", label: "产品 0 → 1" },
    { value: "5 大", label: "覆盖行业" },
  ],
};

// ------------------------------------------------------------
// 我能接什么活 —— 获客导向的服务清单
// 每项服务都挂着对应作品，不做空泛承诺
// ------------------------------------------------------------
window.SERVICES = [
  {
    id: "define",
    index: "01",
    name: "产品 0 → 1 定义",
    promise: "从一个模糊想法，到一份能拿去融资、评审、上线的产品定义。",
    deliverables: [
      "定位与用户画像（把「谁在什么场景下非用它不可」写清楚）",
      "PRD + 功能架构 + 优先级排布",
      "商业模式与增长路径",
      "评测集（Evals）与埋点方案",
    ],
    fit: "有想法但没成型 / 要立项要评审 / 早期团队需要一份能对外的完整定义",
    cases: ["juejue", "a1-education"],
    metric: "13 篇文档级路演包 · 6 个产品 0→1",
  },
  {
    id: "land",
    index: "02",
    name: "AI 场景落地",
    promise: "不挑最炫的模型，挑一线的人真的愿意每天用的那个。",
    deliverables: [
      "流程拆解与 Agent 分工设计",
      "多模型调度与 RAG 检索方案",
      "效果评测与上线验收标准",
      "一线使用反馈回流闭环",
    ],
    fit: "已有 AI 想法但落不了地 / 模型换了三个还没人用 / 需要把 Demo 变成产品",
    cases: ["a1-education", "vmi-private", "ai-class-advisor"],
    metric: "4 段 Agent 链路 · 5 个协同 Agent",
  },
  {
    id: "system",
    index: "03",
    name: "AI 驱动的运营与内容系统",
    promise: "把重复的产出环节交给管线，把人的时间留给判断。",
    deliverables: [
      "AIGC 生成管线（提示词 → 素材 → 排期）",
      "多平台内容工作台与状态机",
      "私域用户分层与自动化运营",
      "数据复盘与选题回流",
    ],
    fit: "内容团队产能卡住 / 私域运营靠人肉 / 想把经验沉淀成系统",
    cases: ["smo-workbench", "wusheng", "xiaohongshu-ip"],
    metric: "13 个功能页 · 42% 社群转化提升",
  },
];

// ------------------------------------------------------------
// 场景诊断器 —— 访客选场景，返回可核验数字 + 相关作品
// 这是站点的核心交互：不是内容堆叠，是让访客对号入座
// ------------------------------------------------------------
window.SCENARIOS = [
  {
    id: "edu",
    label: "教育 / 学校 / 培训",
    tags: ["多 Agent 编排", "ToB SaaS", "三端联动"],
    judgment:
      "教育场景的难点不在模型，在于老师的时间。我的做法是先把老师的动作拆成链路，再决定哪一段交给 Agent。",
    numbers: [
      { value: "7.0 → 9.0", label: "课堂 AI 评分" },
      { value: "5+ 所", label: "学校实际部署" },
      { value: "60%+", label: "任务完成率" },
    ],
    cases: ["a1-education", "ai-class-advisor"],
  },
  {
    id: "health",
    label: "女性健康 / 私域运营",
    tags: ["RAG", "私域运营", "用户分层"],
    judgment:
      "私域不是拉群卖货，是把对的人在对的问题上找到答案。入口做意图判别，中间做检索，最后回到人。",
    numbers: [
      { value: "3.59% → 8.62%", label: "群回复率" },
      { value: "15.3% → 51.4%", label: "好友召回率" },
      { value: "370 个", label: "激活沉默群" },
    ],
    cases: ["vmi-private"],
  },
  {
    id: "culture",
    label: "非遗 / 文化消费 / 品牌",
    tags: ["AIGC 管线", "私域", "内容运营"],
    judgment:
      "工艺的价值不该被消耗在画图上。把纹样生成做成管线，人只做判断——品牌才能既守住工艺又把产能放开。",
    numbers: [
      { value: "+42%", label: "社群转化率" },
      { value: "+100%", label: "半年 GMV" },
      { value: "300+", label: "私域用户" },
    ],
    cases: ["wusheng", "xiaohongshu-ip"],
  },
  {
    id: "industry",
    label: "新能源 / 工业 / 硬件",
    tags: ["Python 建模", "故障预测", "ToB"],
    judgment:
      "硬件类 AI 的价值要落到可决策的结论上：预测准确率不是终点，能推动立项、能减少周期才算数。",
    numbers: [
      { value: "85%", label: "预测准确率" },
      { value: "100 台", label: "样机测试规模" },
      { value: "-30%", label: "机型迭代周期" },
    ],
    cases: ["qingtu"],
  },
  {
    id: "finance",
    label: "金融 / 政企 ToG",
    tags: ["ToG", "定价建模", "签单转化"],
    judgment:
      "ToB / ToG 的产品不是做出来就有人买。把定价与风控算清楚，再把决策门槛降到客户愿意迈一步。",
    numbers: [
      { value: "5 家", label: "签约企业" },
      { value: "1600 万", label: "合同潜在收入" },
      { value: "+30%", label: "锁价套餐转化" },
    ],
    cases: ["gasi"],
  },
  {
    id: "content",
    label: "自媒体 / 内容团队",
    tags: ["内容运营", "Vibe Coding", "工作台"],
    judgment:
      "内容团队真正的瓶颈是选题和状态管理，不是写作。把这两块系统化，产能才会稳定，而不是靠人肉催。",
    numbers: [
      { value: "13 页", label: "工作台功能页" },
      { value: "7 态", label: "内容流转状态机" },
      { value: "8000", label: "单号粉丝峰值" },
    ],
    cases: ["smo-workbench", "xiaohongshu-ip"],
  },
  {
    id: "other",
    label: "还不确定 / 我的场景很特别",
    tags: ["需求澄清", "可行性评估"],
    judgment:
      "先别急着选场景。大多数项目的问题不在技术选型，在需求本身没被拆过一遍——先聊 30 分钟再决定做什么。",
    numbers: [
      { value: "30 分钟", label: "免费场景梳理" },
      { value: "1 份", label: "问题拆解清单" },
      { value: "0 承诺", label: "先不谈方案" },
    ],
    cases: [],
  },
];

// ------------------------------------------------------------
// 我的方法 —— 五个步骤，每个步骤挂着证明它的作品
// 首页做成可点交互：点步骤 → 看解释 + 看证据
// ------------------------------------------------------------
window.METHOD = [
  {
    id: "s1",
    step: "拆",
    title: "先拆流程，不聊模型",
    body:
      "把「想让 AI 干什么」翻译成一串具体的人的动作。这一步做完，一半的「AI 需求」会自己消失——因为你发现真正要解决的不是模型能力。",
    proof: "钉钉教育版：先拆老师的备课、评课、家访三段动作，才定了四段 Agent 链路",
    case: "a1-education",
  },
  {
    id: "s2",
    step: "选",
    title: "按场景选模型，不按热度",
    body:
      "多模型调度是常态：实时对话走快模型，报告生成走长上下文，判别任务走小模型。按场景选，省 token 也提响应质量。",
    proof: "同一套私域助手：豆包 + 百炼 + 豆蔻协同，按环节分配",
    case: "vmi-private",
  },
  {
    id: "s3",
    step: "构",
    title: "把产品定义写完整",
    body:
      "定位、用户、边界、PRD、评测集、埋点、商业模式——一套文档做到能评审、能融资、能照着开发，而不是一页 PPT。",
    proof: "觉觉：13 篇路演包，含 Evals 测试集与埋点方案",
    case: "juejue",
  },
  {
    id: "s4",
    step: "落",
    title: "交付到一线的手里",
    body:
      "能不能上线不是终点，一线愿不愿意用才是。目标要能被真实的人完成，异常要有兜底，反馈要能回流到下一版。",
    proof: "自媒体工作台：选题库直接读知识库原始文件，不脱离素材",
    case: "smo-workbench",
  },
  {
    id: "s5",
    step: "量",
    title: "用数字说话，也用复盘说话",
    body:
      "跑通的数据要留下口径，失败的项目要留下结论。跑赢一半不算赢——闭环没跑通就是没跑通。",
    proof: "中医药小红书 IP：数据跑赢但闭环没通，复盘把「内容不等于生意」写进了结论",
    case: "xiaohongshu-ip",
  },
];

// ------------------------------------------------------------
// 作品 —— 10 个作品
// 字段：id / order / title / subtitle / tag / tagType / period / stage /
//       summary / highlights / metrics / evidence / confidentiality /
//       industries / service / anatomy / source / tags
// anatomy = 作品解剖的四段（背景 → 判断 → 动作 → 结果），详情页做成可点流程
// ------------------------------------------------------------
window.WORKS = [
  {
    id: "juejue",
    order: 1,
    demo: true,
    title: "觉觉",
    subtitle: "AI-native 自我觉察与成长伙伴",
    tag: "自有产品",
    tagType: "own",
    period: "2026",
    stage: "可运行对话原型 + 完整路演包 v1.2",
    summary:
      "不是又一个日记 App。觉觉以「事后叙述」为入口——你讲一件刚发生的事，它帮你照见你在人、事、关系里的真实反应，然后把你带回当下。",
    highlights: [
      "定义了三支柱体系：观察自己 → 关系觉醒 → 个人成长，每条觉察都挂在用户原话上，可验证也可划掉",
      "明确划出边界：不是日记 App、不是心理咨询、不是聊天机器人、不是关系分析器",
      "从 0 到 1 产出 13 篇完整文档：定位 / 用户画像 / 功能架构 / PRD / 商业模式 / 竞品 / 增长 / 埋点 / 需求池 / Evals 测试集 / 路演脚本",
      "做出能点的对话原型与 IP 形象资产，把产品从文档推到可演示状态",
    ],
    metrics: [
      { value: "13 篇", label: "路演包文档" },
      { value: "3 支柱", label: "产品体系" },
      { value: "12 份", label: "Evals 测试集用例" },
    ],
    evidence: [
      { label: "可运行对话原型", note: "单文件 HTML，双击即开，可实际对话" },
      { label: "路演包 v1.2", note: "13 篇文档，含路演脚本与 Evals 测试集" },
      { label: "IP 视觉资产", note: "角色 6 帧切图 + contact sheet" },
    ],
    confidentiality: "自有项目，可完全公开",
    industries: ["content", "other"],
    service: "define",
    anatomy: [
      { k: "背景", v: "自我觉察类 AI 产品普遍停在「陪聊」。用户不缺一个树洞，缺的是能真正照见自己反应的工具。" },
      { k: "判断", v: "入口必须是「事后叙述」而不是「每日打卡」——人对刚发生的事有表达欲，对待办清单没有。" },
      { k: "动作", v: "定义三支柱体系与四重边界；写完 13 篇文档；做出可对话原型与 IP 形象资产。" },
      { k: "结果", v: "从零想法到可演示状态，具备对外评审与继续开发的条件。" },
    ],
    cover: "assets/works/juejue-cover-focus.png",
    coverAlt: "觉觉路演「产品形态」页：五个 Tab，一条心流——对话、记忆、觉醒、图谱、我的",
    screenshots: [
      { src: "assets/works/juejue-roadshow-hero.png", caption: "路演首屏 · 关系镜子：AI 帮你看见你和他人的关系模式" },
      { src: "assets/works/juejue-cover-tabs.png", caption: "产品形态 · 五个 Tab，一条心流" },
      { src: "assets/works/juejue-graph.png", tall: true, caption: "关系图谱 · 6 位人物、5 个事件节点连成一张可回看的网" },
      { src: "assets/works/juejue-memory.png", tall: true, caption: "记忆页 · 每条线索标注依据，可补充或修正" },
      { src: "assets/works/juejue-awaken.png", tall: true, caption: "关系觉醒 · 让 AI 指出你反复出现的关系模式" },
      { src: "assets/works/juejue-chat.png", tall: true, caption: "首页对话 · 以「事后叙述」为入口的真实交互" },
      { src: "assets/works/juejue-roadshow-chain.png", caption: "价值链 · 日常记录 → 记忆积累 → 关系觉醒 → 关系图谱" },
      { src: "assets/works/juejue-roadshow-tabs.png", caption: "产品形态 · 五个 Tab，一条心流" },
      { src: "assets/works/juejue-roadshow-persona.png", caption: "用户画像 · 三张面孔，同一种需要（P0/P1/P2）" },
      { src: "assets/works/juejue-roadshow-biz.png", caption: "商业模式 · 从免费体验到订阅" },
      { src: "assets/works/juejue-roadshow-value.png", caption: "核心机制 · 三个竞品做不到的事" },
      { src: "assets/works/juejue-profile.png", tall: true, caption: "我的 · 陪伴天数、已记录经历与记忆管理入口" }
    ],
    source: "公开作品集 · 觉觉路演包 v1.2",
    tags: ["产品定义", "0→1", "AI 陪伴", "IP"],
  },
  {
    id: "smo-workbench",
    order: 2,
    demo: true,
    title: "自媒体运营工作台",
    subtitle: "多账号内容运营系统（React + Vite + TypeScript）",
    tag: "自有产品",
    tagType: "own",
    period: "2026",
    stage: "可运行 · 13 个功能页 + Node 服务端",
    summary:
      "给自己搭的工具：一个工作台管住多平台账号的选题库、创作进度、发布排期与数据复盘，并和 Obsidian 知识库双向同步。",
    highlights: [
      "13 个完整页面：总览 / 选题 / 日历 / 发布 / 数据分析 / 分发 / 素材 / 评论 / 热点跟拍 / 今日 / 助手 / 账号 / 设置",
      "内容状态机按实际生产流程重排为 7 态（选题中 → 已确认 → 创作中 → 审核中 → 待发布 → 已发布 → 已搁置）",
      "Node 服务端持久化选题库与热点数据流，前端 TypeScript + Tailwind",
      "选题库直接读取 Obsidian 知识库文件，选题不脱离原始素材",
    ],
    metrics: [
      { value: "13 页", label: "功能页面" },
      { value: "7 态", label: "内容流转状态机" },
      { value: "7 账号", label: "纳管账号" },
    ],
    evidence: [
      { label: "完整代码仓库", note: "React 18 + Vite 5 + TS + Tailwind + Node server" },
      { label: "已构建产物", note: "已生成可部署的 dist" },
      { label: "功能清单文档", note: "含已实现 / 待改造 / 规划中三态标注" },
    ],
    confidentiality: "自有项目，可完全公开",
    industries: ["content", "other"],
    service: "system",
    anatomy: [
      { k: "背景", v: "多平台账号的选题、进度、发布、数据各记在一处，每次开新号都要重建一遍流程。" },
      { k: "判断", v: "瓶颈不是写作，是选题与状态。所以系统的核心是选题库 + 状态机，不是编辑器。" },
      { k: "动作", v: "把内容流转重排为 7 态；前端 React + TS + Tailwind，后端 Node 持久化；选题库直接读知识库文件。" },
      { k: "结果", v: "13 个功能页可用，选题到发布全链路在系统内闭环。" },
    ],
    cover: "assets/works/smo-cover-focus.png",
    coverAlt: "自媒体运营工作台「选题库」看板：24 条真实选题卡片实时读取自 Obsidian 知识库",
    screenshots: [
      { src: "assets/works/smo-workbench-today-v2.png", caption: "今日督促 · 今日方向配比 + 9 条真实选题 + 写作前自查框架" },
      { src: "assets/works/smo-workbench-topics-v2.png", caption: "选题库 · 看板视图，24 条选题实时读取自 Obsidian 知识库" },
      { src: "assets/works/smo-workbench-home-v2.png", caption: "仪表盘 · 选题总数 24、主题分布与未来 7 天待发布" },
      { src: "assets/works/smo-workbench-calendar-v2.png", caption: "内容日历 · 发布排期视图" },
      { src: "assets/works/smo-workbench-review-v2.png", caption: "数据复盘 · 藏赞比驱动下一篇选题方向" },
      { src: "assets/works/smo-workbench-accounts-v2.png", caption: "账号管理 · 4 个平台账号统一纳管" }
    ],
    source: "公开作品集 · 自媒体运营工作台",
    tags: ["Vibe Coding", "React", "TypeScript", "自用工具"],
  },
  {
    id: "spendlens",
    order: 3,
    title: "SpendLens",
    subtitle: "AI 驱动的个人消费知识库与支出优化助手",
    tag: "自有产品",
    tagType: "own",
    period: "2026",
    stage: "ClawHunt 72 小时黑客松 · 上海站 商业产品赛道 · 获参与奖",
    summary:
      "用户拍一张账单照片，多模态大模型自动识别消费明细并沉淀成个人消费数据库，再用自然语言查询支出、自动生成月度消费报告，定位涨价与高额订阅并推荐更便宜的替代方案。",
    highlights: [
      "账单多模态识别与结构化沉淀：拍一张照片，自动把消费明细转成可查询的消费记录",
      "自然语言查询与月度消费报告：用日常语言问自己的钱花在哪，输出月度消费报告",
      "订阅与替代品优化推荐：定位涨价项与高额订阅，给出更便宜的替代方案",
      "端到端链路 记录-理解-优化-反馈，把每一笔支出变成可追溯、可优化的数据",
    ],
    metrics: [
      { value: "2 人", label: "团队规模" },
      { value: "74 个", label: "同站参赛项目" },
    ],
    evidence: [
      { label: "官方项目页", note: "ClawHunt 72 小时黑客松 · 上海站，商业产品赛道，团队 2 人" },
    ],
    confidentiality: "自有项目，可完全公开",
    industries: ["finance", "other"],
    service: "define",
    anatomy: [
      { k: "背景", v: "个人支出记录散在各家 App 的账单截图里，看得见花的钱，看不见可省的钱。" },
      { k: "判断", v: "入口必须是「拍一张账单」而不是「手动记账」——手动录入的坚持成本高到无法持续。" },
      { k: "动作", v: "定义账单多模态识别→消费数据库→自然语言查询→月度报告→订阅优化推荐的完整链路。" },
      { k: "结果", v: "以参赛作品形态在黑客松上海站商业产品赛道完成公开呈现并获参与奖。" },
    ],
    cover: "assets/works/spendlens-cover.jpg",
    coverAlt: "SpendLens 项目页封面：个人消费知识库与支出优化助手的产品视觉",
    screenshots: [],
    source: "公开项目页 · clawhunt.store/hackathon/shanghai#project-25",
    tags: ["产品定义", "多模态", "黑客松", "个人消费"],
  },
  {
    id: "a1-education",
    order: 4,
    title: "钉钉 A1 教育版",
    subtitle: "面向中小学老师的 AI 助手 · 钉钉生态深度共创",
    tag: "前雇主 · 教育 ToB",
    tagType: "job",
    period: "2025.06 – 2026.06",
    stage: "0→1 落地并上架钉钉应用市场",
    summary:
      "两个方向：教学（课堂笔记 / 课后复盘 / 听评课）与沟通（家访 / 家长会 / 特殊学生心理）。教室装 A1 智能硬件采录音视频，后面是四段 Agent 编排。",
    highlights: [
      "四段 Agent 链路：采集 Agent 抓教室音视频 → 转写 Agent 结构化 → 报告生成 Agent 判别教学场景并调用对应工具 → 通知 Agent 按场景回推业务系统",
      "豆包 / DeepSeek / Kimi 多模型调度协同，按场景选模型，省 token 也提响应",
      "三大报告模块 0→1：课堂笔记、课后复盘报告（AI/真人双评分）、听评课报告（教研组评分维度）",
      "复用钉钉 IM / 工作台 / 审批 / 日历原生能力，完成企业自建应用上架，学校管理员一键安装",
    ],
    metrics: [
      { value: "7.0 → 9.0", label: "AI 评分提升" },
      { value: "5+ 所", label: "学校实际部署" },
      { value: "4 个", label: "串行 Agent" },
      { value: "3 大", label: "报告模块" },
    ],
    evidence: [
      { label: "听评课系统 PRD V2.0", note: "含活动数据单元、录音分段、实时反馈、报告生成全流程" },
      { label: "学校共创记录", note: "含沟通与优先级排布过程" },
    ],
    confidentiality: "客户校名已脱敏为「5+ 所中小学 / 高校」；模型规格与内部参数已去除",
    industries: ["edu"],
    service: "land",
    anatomy: [
      { k: "背景", v: "老师的评课、评作业、家访沟通分散在不同工具里，每一项都要手工做，负担重且留不下数据。" },
      { k: "判断", v: "先拆老师的一天，把「采集 → 结构化 → 判别 → 回推」四段链路定下来，再决定每个 Agent 用哪个模型。" },
      { k: "动作", v: "设计四段 Agent 链路与三套报告模块；用多模型调度做协同判别；复用钉钉原生能力完成上架。" },
      { k: "结果", v: "0→1 落地并在应用市场上架，学校管理员可一键安装；AI 评分从 7.0 提升到 9.0。" },
    ],
    source: "公开简历 v13 · 教育 ToB 成果段",
    tags: ["多 Agent 编排", "ToB SaaS", "钉钉生态", "教育"],
  },
  {
    id: "vmi-private",
    order: 5,
    title: "V蜜 私域 AI 助手",
    subtitle: "女性健康私域场景 · 5 个 Agent 协同",
    tag: "前雇主 · 健康 ToB",
    tagType: "job",
    period: "2025",
    stage: "深度共创客户，同时是付费用户",
    summary:
      "为公司最重要的付费客户搭了一套私域 AI 助手：企微回调进入口 Agent 判别意图，分流到报告解读或 RAG 检索问答，再回推用户。",
    highlights: [
      "五个 Agent 分工：AI 客服（24h 应答）、AI 医生（专业指导）、销售前导 Agent（聚合知识库供销售调用）、AI 营养师（饮食分析）、AI 情感助理（基于用户档案输出个性化内容）",
      "多模型协同：自研模型部分参与 + 阿里百炼 + 豆包",
      "用户分层运营：用 NLP 建个人档案（基础 / 健康 / 消费 / 情绪四维）支撑精准推送",
      "日常运营盘活：日均群推 200–300 条、好友推送 30–100 人、激活沉默群 370 个",
      "私域规模 300+ 群 / 1896 好友 / 500+ 年卡：公司最重要的付费客户，我自己也是付费用户",
    ],
    metrics: [
      { value: "3.59% → 8.62%", label: "群回复率" },
      { value: "15.3% → 51.4%", label: "好友召回率" },
      { value: "5 个", label: "协同 Agent" },
      { value: "370 个", label: "激活沉默群" },
    ],
    evidence: [{ label: "公开简历 v13", note: "含场景 / 任务 / 行动 / 成果四段式描述" }],
    confidentiality: "客户名保留为公开合作方；用户级数据仅呈现聚合指标",
    industries: ["health"],
    service: "land",
    anatomy: [
      { k: "背景", v: "私域社群规模上去后，人工应答跟不上，沉默群越来越多，用户的问题在各个群里重复问。" },
      { k: "判断", v: "入口做意图判别，中间用 RAG 检索给准确答案，末端回到人；不给泛泛的通用回答。" },
      { k: "动作", v: "设计五个 Agent 的分工与路由；用 NLP 建四维用户档案支撑分层推送；建立日常运营机制。" },
      { k: "结果", v: "群回复率 3.59%→8.62%，好友召回率 15.3%→51.4%，激活沉默群 370 个。" },
    ],
    source: "公开简历 v13 · 健康 ToB 成果段",
    tags: ["RAG", "私域运营", "用户分层", "ToB 共创"],
  },
  {
    id: "ai-class-advisor",
    order: 6,
    title: "AI 班主任 / 鑫学伴",
    subtitle: "K12 家校联动 · 老师 / 家长 / 学生三端",
    tag: "前雇主 · 教育 ToC",
    tagType: "job",
    period: "2025",
    stage: "0→1 落地三端 Agent 与端侧硬件",
    summary:
      "从一句真实诉求出发：「培养好习惯要家长和老师一起督促」。任务、日程、习惯、情绪四类内容串起来，学生端用 App + 智能硬件承接，反馈回流老师与家长。",
    highlights: [
      "三个 Agent：任务推送（老师+家长协同督促事项生成任务与日程）、学习习惯（按日/周/学期跟踪养成）、情绪反馈（日常与紧急心理沟通触发情绪档案与异常提醒）",
      "钉钉 × App × 硬件数据闭环：钉钉回传驱动学生端 Agent，学生端反馈回流老师与家长端",
      "复用公司自研教育领域模型，结合老师标注数据做场景微调",
      "沉淀三端联动 SOP，把老师反馈、硬件与 App 使用情况回流到家长和老师端",
    ],
    metrics: [
      { value: "60%+", label: "任务完成率" },
      { value: "3 端", label: "老师 / 家长 / 学生联动" },
      { value: "3 个", label: "协同 Agent" },
    ],
    evidence: [{ label: "公开简历 v13", note: "含端侧硬件多模态承接方式" }],
    confidentiality: "模型具体参数已去除，仅表述为「自研教育领域模型」",
    industries: ["edu"],
    service: "land",
    anatomy: [
      { k: "背景", v: "好习惯培养是学校和家庭两边的死结：老师催不到家长，家长看不见老师的努力。" },
      { k: "判断", v: "必须三端同一条数据链，否则任何一端的提醒都是噪音。学生端的硬件承接决定了这事能不能真的落地。" },
      { k: "动作", v: "定义三个 Agent 的职责与触发条件；打通钉钉、App、硬件三端数据闭环；沉淀三端联动 SOP。" },
      { k: "结果", v: "0→1 落地三端联动，任务完成率 60%+。" },
    ],
    source: "公开简历 v13 · 教育 ToC 成果段",
    tags: ["三端联动", "硬件", "习惯养成", "ToC"],
  },
  {
    id: "gasi",
    order: 7,
    title: "盖思 · 碳资产与清洁能源风控",
    subtitle: "AI 金融产品经理 · ToB + ToG",
    tag: "前雇主 · 金融科技",
    tagType: "job",
    period: "2023.11 – 2024.06",
    stage: "8 个月，签约 5 家企业",
    summary:
      "用历史数据建模碳期权与远期合约，叠加时序模型预测政策波动，把一个卖不动的碳资产交易业务做成了能签单的 B 端产品。",
    highlights: [
      "基于 JKM / CCH 历史数据搭 Python 建模框架，设计碳期权与远期合约定价方案",
      "用时序模型预测政策波动与市场风险，开发「七天锁价套餐」降低客户决策门槛",
      "服务某能源集团与区域化工企业（ToB + ToG 混合场景）",
    ],
    metrics: [
      { value: "5 家", label: "签约企业" },
      { value: "1600 万", label: "合同潜在收入" },
      { value: "+30%", label: "锁价套餐转化率" },
    ],
    evidence: [{ label: "公开简历 v13", note: "金额为合同潜在值，非已回款" }],
    confidentiality: "客户名已脱敏为「某能源集团 / 区域化工企业」",
    industries: ["finance", "industry"],
    service: "land",
    anatomy: [
      { k: "背景", v: "碳资产交易业务产品做出来了但卖不动，客户看不懂定价，也承担不起波动。" },
      { k: "判断", v: "这不是功能问题是定价问题。先用历史数据把价格算清楚，再用产品把决策门槛降下来。" },
      { k: "动作", v: "搭 Python 建模框架设计碳期权与远期合约定价；叠时序模型预测政策波动；开发七天锁价套餐。" },
      { k: "结果", v: "8 个月签约 5 家企业，合同潜在收入 1600 万，锁价套餐转化 +30%。" },
    ],
    source: "公开简历 v13 · 金融科技成果段",
    tags: ["Python", "时序建模", "ToG", "金融科技"],
  },
  {
    id: "qingtu",
    order: 8,
    title: "氢途 · T240 氢燃料电池",
    subtitle: "故障预测与 AI 型谱规划工具",
    tag: "前雇主 · 新能源",
    tagType: "job",
    period: "2023.02 – 2023.09",
    stage: "8 个月，推动机型迭代立项",
    summary:
      "100 台样机跑实验室温差测试，用时序模型做温度 / 电压 / 电流 / 气压四维故障预测，预测准确率 85%，直接推动 T240 迭代立项。",
    highlights: [
      "T240 型号氢气电磁时序故障预测：100 台样机实验室温差测试，四维参数同步建模",
      "推动 T240 迭代立项，并配套开发 AI 型谱规划工具，支持 10+ 车型匹配",
    ],
    metrics: [
      { value: "85%", label: "预测准确率" },
      { value: "100 台", label: "样机测试规模" },
      { value: "-30%", label: "T240 迭代周期" },
    ],
    evidence: [{ label: "公开简历 v13", note: "四维参数与准确率均有原始记录" }],
    confidentiality: "可公开（不含客户机密）",
    industries: ["industry"],
    service: "land",
    anatomy: [
      { k: "背景", v: "样机阶段的故障数据散在实验记录里，靠人读表找规律，迭代方向定不下来。" },
      { k: "判断", v: "四维参数要同步建模才有意义——单看温度看不出问题，得把温度、电压、电流、气压放一起。" },
      { k: "动作", v: "跑 100 台样机实验室温差测试，建四维时序模型做故障预测；配套做 AI 型谱规划工具。" },
      { k: "结果", v: "预测准确率 85%，推动 T240 迭代立项，迭代周期缩短 30%。" },
    ],
    source: "公开简历 v13 · 新能源成果段",
    tags: ["时序建模", "硬件预测", "新能源"],
  },
  {
    id: "wusheng",
    order: 9,
    title: "無聲MuSing",
    subtitle: "非遗饰品（汉服饰品）品牌 · AI 提效与私域转化",
    tag: "前雇主 · 文化消费",
    tagType: "job",
    period: "2024.03 – 2025.04",
    stage: "1 年 1 个月，社群 + 私域双线",
    summary:
      "线下高端定制 + 线上私域，客单价 300–2000 元。最有价值的一段不是增长本身，而是把工艺师从「画图」环节里解放出来的 AI 生成管线。",
    highlights: [
      "基于 Stable Diffusion + ComfyUI 搭非遗纹样 AI 生成管线，把工艺师从画图环节释放出来",
      "Prompt 工程优化推荐策略，社群互动数据驱动用户偏好模型",
      "300+ 精准用户私域运营，复购周期稳定在 3–4 个月",
    ],
    metrics: [
      { value: "+42%", label: "社群转化率" },
      { value: "+100%", label: "半年 GMV" },
      { value: "300+", label: "私域用户" },
    ],
    evidence: [{ label: "公开简历 v13", note: "含客单价与复购周期" }],
    confidentiality: "可公开（品牌历史合作关系不影响表述）",
    industries: ["culture", "content"],
    service: "system",
    anatomy: [
      { k: "背景", v: "非遗饰品的高客单价来自手工与稀缺，但产能被工艺师画图这一环卡死，社群转化也上不去。" },
      { k: "判断", v: "AI 要替代的不是工艺判断，是画图这件可被流程化的事——工艺师的时间应该留给审美决策。" },
      { k: "动作", v: "用 Stable Diffusion + ComfyUI 搭纹样生成管线；用 Prompt 工程 + 社群数据驱动偏好模型做精准推荐。" },
      { k: "结果", v: "社群转化 +42%，半年 GMV +100%，私域用户 300+，复购周期稳定在 3–4 个月。" },
    ],
    source: "公开简历 v13 · 文化消费成果段",
    tags: ["SD / ComfyUI", "私域", "AIGC 管线", "文化消费"],
  },
  {
    id: "xiaohongshu-ip",
    order: 10,
    title: "中医药小红书 IP",
    subtitle: "内容运营 · 一次没跑通的闭环，和它教我的事",
    tag: "前雇主 · 内容运营",
    tagType: "job",
    period: "2023.10 – 2024.03",
    stage: "6 个月，峰值 8000 粉",
    summary:
      "用 ChatGPT / Gemini 批量生成选题库，每周 3–4 篇，配醒图做视觉。数据上跑赢了，商业模式上没跑通——账号最终停了。",
    highlights: [
      "建立选题库 + 视觉素材的工业化产出流程，每周稳定 3–4 篇",
      "建立用户偏好模型指导选题",
      "复盘结论写得很直白：内容 → 商品 → 供应链的闭环没跑通，验证了「内容不等于生意」",
    ],
    metrics: [
      { value: "8000", label: "粉丝峰值" },
      { value: "700+", label: "累计引流" },
      { value: "+40%", label: "转化率" },
    ],
    evidence: [{ label: "公开简历 v13 · 反思段", note: "含停运原因的结构化复盘" }],
    confidentiality: "可公开",
    industries: ["content", "culture"],
    service: "system",
    anatomy: [
      { k: "背景", v: "中医药内容的流量窗口期很短，想快速起量就要绕开选题瓶颈。" },
      { k: "判断", v: "用大模型批量产选题 + 视觉，把产能问题先解决，再看能不能跑出闭环。" },
      { k: "动作", v: "建立工业化选题与素材产出流程，每周 3–4 篇；建用户偏好模型指导选题。" },
      { k: "结果", v: "峰值 8000 粉、累计引流 700+、转化 +40%；但内容 → 商品 → 供应链的闭环没跑通，账号停止运营。" },
    ],
    source: "公开简历 v13 · 内容运营成果段",
    tags: ["内容运营", "爆款选题", "复盘"],
  },
];

// ------------------------------------------------------------
// 方法论沉淀 —— 公开可查的学习与写作
// ------------------------------------------------------------
window.WRITING = [
  {
    title: "企业本体论：人人都是 FDE",
    kind: "课程学习",
    note: "Palantir FDE 模式拆解 + 自己的落地笔记",
  },
  {
    title: "Prompt 工程技巧库、GraphRAG 灵感库、AI 编程工具对比",
    kind: "方法论沉淀",
    note: "持续维护的工程方法论合集，非一次性文章",
  },
  {
    title: "10 篇 AI 工程论文笔记",
    kind: "论文",
    note: "Vibe Coding、Prompt Engineering、Agent 多模态综述、GraphRAG 等",
  },
  {
    title: "对标账号实测研究",
    kind: "自媒体方法论",
    note: "带真实数据的小红书对标研究，含藏赞比差异分析",
  },
];

// ------------------------------------------------------------
// 工作经历时间线 —— 首页「经历」区
// 数据源：简历 v13（assets/resume.html 与 cv.md 同源），数字均可回查。
// 与 WORKS 的关系：WORKS 讲「做成了什么」，EXPERIENCE 讲「在哪、什么身份、
// 什么时间」——两组不重叠，不互相覆盖。
// ------------------------------------------------------------
window.EXPERIENCE = [
  {
    org: "壹生健康",
    role: "AI 产品经理",
    when: "2025.06 – 2026.06 · 1 年",
    result:
      "3 条产品线 0→1：钉钉 A1 教育版、AI 班主任、V蜜私域助手。AI 评分 7.0 → 9.0，群回复率 3.59% → 8.62%。",
    metric: "3 条产品线 0→1",
  },
  {
    org: "無聲MuSing",
    role: "AI 产品经理",
    when: "2024.03 – 2025.04 · 1 年 1 个月",
    result:
      "用 Stable Diffusion + ComfyUI 搭非遗纹样 AI 生成管线，把工艺师从「画图」环节解放；社群转化率 +42%。",
    metric: "社群转化 +42%",
  },
  {
    org: "浙江盖思新能源",
    role: "AI 金融产品经理",
    when: "2023.11 – 2024.06 · 8 个月",
    result:
      "基于 JKM / CCH 历史数据建模，搭碳期权与远期合约定价方案，开发「七天锁价套餐」；签约 5 家企业。",
    metric: "签约 5 家企业",
  },
  {
    org: "浙江氢途科技",
    role: "AI 产品经理",
    when: "2023.02 – 2023.09 · 8 个月",
    result:
      "T240 氢燃料电池四维时序故障预测（温度 / 电压 / 电流 / 气压），预测准确率 85%，推动机型迭代立项。",
    metric: "预测准确率 85%",
  },
  {
    org: "中医药小红书 IP",
    role: "内容运营",
    when: "2023.10 – 2024.03 · 6 个月",
    result:
      "用 ChatGPT / Gemini 建选题库，每周 3–4 篇稳定产出，粉丝峰值 8000。账号因供应链未跟上停止——数据跑赢，闭环没跑通。",
    metric: "粉丝峰值 8000",
  },
  {
    org: "蚂蚁金服 · 浙大 PM 训练营",
    role: "实习 + 培训",
    when: "2022.12 – 2023.01 · 2 个月",
    result:
      "设计支付小程序智能推荐（用户行为预测）与 NLP 反馈优化；贡献的新手代码库文档被蚂蚁真实业务采纳。",
    metric: "留存率 +20%",
  },
];