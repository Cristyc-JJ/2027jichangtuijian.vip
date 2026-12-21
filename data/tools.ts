export interface ClientTool {
  id: string
  name: string
  logo?: string
  logoStatus: '已核验' | '官方文字标识（图标待核验）'
  category: string
  platforms: string[]
  core: string
  officialUrl: string
  downloadUrl: string
  summary: string
  bestFor: string
  tutorialHref: string
}

export interface AITool {
  id: string
  name: string
  logo: string
  vendor: string
  category: string
  platforms: string[]
  officialUrl: string
  summary: string
  networkNote: string
  guideHref: string
}

export const CLIENTS: ClientTool[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    logo: '/logos/clients/clash-verge-rev.png',
    logoStatus: '已核验',
    category: '桌面端主力',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash Meta)',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    summary: '目前桌面端维护最活跃的 Clash 系列图形客户端之一，内置 Mihomo 内核，支持规则分流、订阅更新、TUN 虚拟网卡与系统代理切换。',
    bestFor: 'Windows 与 macOS 桌面新手及主力用户',
    tutorialHref: '/tutorials/clash-verge-rev-guide'
  },
  {
    id: 'clash-meta',
    name: 'Clash Meta',
    logo: '/logos/clients/clash-meta.png',
    logoStatus: '已核验',
    category: '内核生态',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    core: 'MetaCubeX',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    downloadUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    summary: '原 Clash Meta 内核演进生态，支持较新的代理协议与分流规则格式，通常搭配图形前端客户端（如 Clash Verge Rev、FlClash）使用。',
    bestFor: '关注协议兼容性与自定义规则的用户',
    tutorialHref: '/clients/mihomo'
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    logo: '/logos/clients/clash-meta.png',
    logoStatus: '已核验',
    category: '开源核心',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'OpenWrt'],
    core: 'Mihomo',
    officialUrl: 'https://wiki.metacubex.one/',
    downloadUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    summary: 'MetaCubeX 团队维护的开源代理内核，广泛服务于桌面客户端、移动端前端与软路由插件，提供清晰的 YAML 配置与分流能力。',
    bestFor: '进阶配置、软路由及多客户端统一规则用户',
    tutorialHref: '/clients/mihomo'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    logo: '/logos/clients/shadowrocket.jpg',
    logoStatus: '已核验',
    category: 'iOS 经典',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: 'Shadowrocket',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    summary: '常被称为“小火箭”，是 iOS 生态普及率极高的付费客户端，需通过非国区 App Store 正版购买下载，支持订阅链接一键导入与分流规则。',
    bestFor: 'iPhone 与 iPad 日常移动用户',
    tutorialHref: '/clients/shadowrocket'
  },
  {
    id: 'stash',
    name: 'Stash',
    logoStatus: '官方文字标识（图标待核验）',
    category: 'iOS/macOS 进阶',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    core: 'Rule-based Proxy',
    officialUrl: 'https://stash.wiki/',
    downloadUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    summary: '适配苹果全生态的规则型代理工具，兼容 Clash YAML 配置逻辑，适合希望在 iPhone 与 Mac 上复用相近分流规则的用户。',
    bestFor: '苹果生态多设备同步与规则复用用户',
    tutorialHref: '/clients/stash'
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    logo: '/logos/clients/v2rayn.png',
    logoStatus: '已核验',
    category: 'Windows 经典',
    platforms: ['Windows', 'Linux', 'macOS'],
    core: 'Xray / sing-box',
    officialUrl: 'https://github.com/2dust/v2rayN',
    downloadUrl: 'https://github.com/2dust/v2rayN/releases',
    summary: '2dust 维护的经典开源客户端，支持 Xray、sing-box 等多种核心，适合偏好轻量界面、节点列表直观与多内核切换的用户。',
    bestFor: 'Windows 轻量用户与节点排查需求',
    tutorialHref: '/clients/v2rayn'
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    logo: '/logos/clients/v2rayng.png',
    logoStatus: '已核验',
    category: 'Android 经典',
    platforms: ['Android'],
    core: 'Xray / v2fly',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    downloadUrl: 'https://github.com/2dust/v2rayNG/releases',
    summary: 'Android 平台装机量很高的开源客户端，操作逻辑简洁，支持订阅分组管理与自定义路由规则。',
    bestFor: 'Android 手机基础订阅导入与日常使用',
    tutorialHref: '/clients/v2rayng'
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    logo: '/logos/clients/sing-box.png',
    logoStatus: '已核验',
    category: '通用核心',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'tvOS'],
    core: 'sing-box',
    officialUrl: 'https://sing-box.sagernet.org/',
    downloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    summary: '跨平台通用代理平台，性能开销控制良好，官方在 Apple/Android 应用商店及 GitHub 均提供发布版本。',
    bestFor: '追求跨平台统一内核与低资源占用的进阶用户',
    tutorialHref: '/clients/sing-box'
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    logo: '/logos/clients/hiddify.jpg',
    logoStatus: '已核验',
    category: '跨平台易用',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    core: 'sing-box',
    officialUrl: 'https://hiddify.com/',
    downloadUrl: 'https://github.com/hiddify/hiddify-app/releases',
    summary: '基于 sing-box 的开源跨平台客户端，界面现代化、多语言友好，适合不想折腾复杂配置的跨设备用户。',
    bestFor: '多系统统一操作体验的新手用户',
    tutorialHref: '/clients/hiddify'
  },
  {
    id: 'karing',
    name: 'Karing',
    logo: '/logos/clients/karing.jpg',
    logoStatus: '已核验',
    category: '跨平台整合',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    core: 'sing-box',
    officialUrl: 'https://karing.app/',
    downloadUrl: 'https://github.com/KaringX/karing/releases',
    summary: '兼容 Clash、sing-box 与多种常见订阅格式的新锐跨平台工具，提供直观的分流开关与多设备适配。',
    bestFor: '同时使用多种订阅格式与设备的用户',
    tutorialHref: '/clients/karing'
  }
]

export const AI_TOOLS: AITool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: '/logos/ai/chatgpt.svg',
    vendor: 'OpenAI',
    category: '综合对话与推理',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    officialUrl: 'https://chatgpt.com/',
    summary: 'OpenAI 推出的通用 AI 助手，覆盖文本写作、代码辅助、多模态理解与深度研究等场景。',
    networkNote: '访问与登录对节点出口地区、IP 纯净度及风控策略较为敏感，遇到异常验证时可切换稳定地区节点并避免频繁跳区。',
    guideHref: '/ai/chatgpt'
  },
  {
    id: 'claude',
    name: 'Claude',
    logo: '/logos/ai/claude.svg',
    vendor: 'Anthropic',
    category: '长文本与代码',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    officialUrl: 'https://claude.ai/',
    summary: 'Anthropic 推出的 AI 助手，在长文档阅读、结构化分析、逻辑写作与代码重构中表现突出。',
    networkNote: '官方对支持地区与账号环境审核较严，请固定使用合规支持地区节点，避免高频切换不同国家 IP。',
    guideHref: '/ai/claude'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    logo: '/logos/ai/gemini.svg',
    vendor: 'Google',
    category: '多模态与生态协同',
    platforms: ['Web', 'iOS', 'Android'],
    officialUrl: 'https://gemini.google.com/',
    summary: 'Google 推出的多模态 AI 助手，与 Google Workspace、检索和移动生态结合紧密。',
    networkNote: '需使用 Google 支持服务的地区节点，注意与 Google 账号常用地区设置保持一致。',
    guideHref: '/ai/gemini'
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    logo: '/logos/ai/deepseek.svg',
    vendor: 'DeepSeek',
    category: '开源与推理模型',
    platforms: ['Web', 'iOS', 'Android', 'API'],
    officialUrl: 'https://www.deepseek.com/',
    summary: '以中文理解、逻辑推理与高性价比模型能力著称的 AI 平台，适合作为日常中文问答与辅助工具。',
    networkNote: '常规网络通常可直接访问，若在代理分流规则中建议将国内官方域名设为直连（DIRECT）以降低延迟与流量消耗。',
    guideHref: '/ai/deepseek'
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    logo: '/logos/ai/perplexity.svg',
    vendor: 'Perplexity AI',
    category: 'AI 搜索引擎',
    platforms: ['Web', 'iOS', 'Android', 'macOS'],
    officialUrl: 'https://www.perplexity.ai/',
    summary: '聚焦带来源引用的实时 AI 问答搜索引擎，适合快速收集资料与交叉核验公开网页。',
    networkNote: '若遇人机校验频发，可切换负载较低的节点并减少无痕频繁重登。',
    guideHref: '/ai/perplexity'
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    logo: '/logos/ai/github-copilot.svg',
    vendor: 'GitHub / Microsoft',
    category: 'AI 编程补全',
    platforms: ['VS Code', 'JetBrains', 'Visual Studio', 'Neovim', 'Web'],
    officialUrl: 'https://github.com/features/copilot',
    summary: '深度集成主流 IDE 的 AI 编程助手，提供行内代码补全、对话调试与 PR 辅助能力。',
    networkNote: '在编辑器内需注意系统代理或编辑器代理变量配置一致，避免网页能开但 IDE 插件报超时。',
    guideHref: '/ai/github-copilot'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    logo: '/logos/ai/cursor.svg',
    vendor: 'Anysphere',
    category: 'AI 原生 IDE',
    platforms: ['macOS', 'Windows', 'Linux'],
    officialUrl: 'https://www.cursor.com/',
    summary: '基于 VS Code 生态打造的 AI 原生代码编辑器，支持跨文件理解、重构建议与代理式任务执行。',
    networkNote: '桌面客户端有时需要开启 TUN 模式或单独设置 HTTP 代理，才能保证模型对话与扩展市场同时畅通。',
    guideHref: '/ai/cursor'
  },
  {
    id: 'openai-codex',
    name: 'OpenAI Codex / 开发工具',
    logo: '/logos/ai/openai-codex.svg',
    vendor: 'OpenAI',
    category: '开发代理与 API',
    platforms: ['CLI', 'Web', 'API'],
    officialUrl: 'https://openai.com/api/',
    summary: '面向开发者的 OpenAI 编程代理与 API 工具生态，支持命令行协作与自动化任务集成。',
    networkNote: '终端 CLI 调用需正确配置 HTTP_PROXY / HTTPS_PROXY 环境变量或启用客户端 TUN 模式。',
    guideHref: '/ai/openai-tools'
  }
]
