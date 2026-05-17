export interface Project {
  id: string;
  title: string;
  subtitle: string;
  company: string;
  companyColor: 'purple' | 'magenta' | 'blue' | 'cyan' | 'gray';
  period: string;
  status: 'live' | 'wip' | 'research';
  tier: 'core' | 'secondary' | 'light' | 'lab';
  tags: string[];
  description: string;
  metrics?: string[];
  hasDemo?: boolean;
  coverGradient: string;
  slug?: string;
}

export const projects: Project[] = [
  // ─── CORE ──────────────────────────────────────────────────────
  {
    id: 'paid-ads',
    title: 'Paid Ads AI 智能下钻分析工具',
    subtitle: '从手动周报到自动化洞察',
    company: '字节跳动 · TikTok Design Platform',
    companyColor: 'blue',
    period: '2026.01 — 至今',
    status: 'wip',
    tier: 'core',
    tags: ['AI产品设计', 'B端', '0-1', 'Vibe Coding'],
    description:
      '作为项目 Owner 从 0-1 主导设计 TikTok Paid Ads 智能分析 Copilot。创新采用「结构化表单 + 自然语言」混合输入模式解决复杂查询确定性难题，通过四级透明归因架构和可视化瀑布图实现 AI 可解释性设计。',
    metrics: ['周报制作时间 6人天/月 → 分钟级', '问题定位效率 ↑300%', '内测满意度 4.8/5.0', '设计模式被2个业务线复用'],
    hasDemo: true,
    coverGradient: 'linear-gradient(135deg, #1B2A6B 0%, #0D1B45 50%, #1a0533 100%)',
    slug: 'paid-ads',
  },
  {
    id: 'didi-driver',
    title: '司机端 8.0 营销全链路体验设计',
    subtitle: '聚合、场景化、简化——重塑激励体系',
    company: '滴滴出行 · 代驾事业部',
    companyColor: 'magenta',
    period: '2025.07 — 2026.01',
    status: 'live',
    tier: 'core',
    tags: ['全链路体验', 'C端', '营销设计', 'AIGC'],
    description:
      '面对司机端营销信息分散、参与路径复杂导致的认知负荷问题，主导全链路体验重构。构建「激励总控台」整合全域权益，在首页与地图页等关键场景植入动态化任务提示，推行「一步直达」交互范式。',
    metrics: ['独立承接80余项需求', '30余个项目成功上线', '显著驱动核心业务指标提升'],
    hasDemo: false,
    coverGradient: 'linear-gradient(135deg, #2D0F2A 0%, #4A1040 50%, #1A0818 100%)',
    slug: 'didi-driver',
  },
  {
    id: 'hongene',
    title: '洪恩全科学练机产品体验设计',
    subtitle: '基于游戏化体验的儿童教育硬件',
    company: '完美世界 · 产品研发部',
    companyColor: 'cyan',
    period: '2025.01 — 2025.07',
    status: 'live',
    tier: 'core',
    tags: ['0-1', '人机交互', 'UI系统', 'AIGC'],
    description:
      '作为团队唯一体验设计实习生，从 0-1 主导 3-8 岁儿童教育硬件产品全链路设计落地。通过用户访谈与竞品分析明确需求，制定交互设计规范，完成高保真原型及可用性测试。',
    metrics: ['学习参与度 ↑30%', '开发周期 ↓10%', '全网销售突破 3.6 万台', '销售总额超 1400 万'],
    hasDemo: false,
    coverGradient: 'linear-gradient(135deg, #0A2A2A 0%, #083535 50%, #0A1A2A 100%)',
    slug: 'hongene',
  },

  // ─── SECONDARY ─────────────────────────────────────────────────
  {
    id: 'bytehi',
    title: 'ByteHi AI 智能客服平台体验优化',
    subtitle: 'AI 化全链路重构与组件库搭建',
    company: '字节跳动 · TikTok Design Platform',
    companyColor: 'blue',
    period: '2026.01 — 至今',
    status: 'wip',
    tier: 'secondary',
    tags: ['AI设计', 'B端平台', '组件库', '风控交互'],
    description:
      '主导 ByteHi 平台 AI 化全链路重构，联动字节内部 LLM、ATO 风控、RAG 等多类自研大模型完成定制化接入设计。针对权限申请等敏感操作场景，设计基于风控风险分层的动态核验交互链路。',
    metrics: ['协助搭建平台级AI原生组件库', '统一AI交互范式', '支撑后续业务快速接入新模型'],
    coverGradient: 'linear-gradient(135deg, #0A1A3A 0%, #0D2050 50%, #070F25 100%)',
    slug: 'bytehi',
  },
  {
    id: 'didi-member',
    title: '代驾会员中心详情页视觉升级',
    subtitle: 'AIGC 赋能 · 情感化传达与品牌升级',
    company: '滴滴出行 · 代驾事业部',
    companyColor: 'magenta',
    period: '2025.07 — 2026.01',
    status: 'live',
    tier: 'secondary',
    tags: ['视觉系统', 'AIGC', '会员体验', '情感化设计'],
    description:
      '针对旧版会员页面视觉混乱、权益感知薄弱的问题，以「情感化传达与品牌升级」为核心，推动会员体系的全面视觉重塑。系统构建模块化布局体系与图形语义转译规则，引入 AI 工具进行多风格方案探索。',
    metrics: ['改版后用户满意度 ↑至 83%'],
    hasDemo: true,
    coverGradient: 'linear-gradient(135deg, #2A0F20 0%, #400D30 50%, #1A0818 100%)',
    slug: 'didi-member',
  },

  // ─── LAB ────────────────────────────────────────────────────────
  {
    id: 'giga',
    title: 'GIGA 平台设计系统 0-1 搭建',
    subtitle: 'TikTok AI 创意素材生成平台设计基建',
    company: '字节跳动 · TikTok Design Platform',
    companyColor: 'purple',
    period: '2026 进行中',
    status: 'wip',
    tier: 'lab',
    tags: ['设计系统', 'Vibe Coding', 'AI平台', '设计工程化'],
    description:
      '为 TikTok AI 创意素材生成平台 GIGA 从零搭建设计系统。随着平台需求扩大，通过 Vibe Coding 方法论建立从设计到可用页面的直出链路，未来接入新需求可直接搭建页面后合码，再由后端同学接入数据即可上线。',
    coverGradient: 'linear-gradient(135deg, #1A0A4A 0%, #250D5A 50%, #120830 100%)',
    slug: 'giga',
  },
  {
    id: 'voc',
    title: 'VoC 客户之声平台 AI 工作流探索',
    subtitle: '从被动救火到主动洞察的体验决策中台',
    company: '字节跳动 · TikTok Design Platform',
    companyColor: 'purple',
    period: '2025.11 — 2026 Q1',
    status: 'wip',
    tier: 'lab',
    tags: ['AI工作流', 'B端产品设计', '用户研究', '服务设计'],
    description:
      '整合多元内外部信源，打造统一体验数据底座。设计吐槽群 AI 自动处理流程、Leader 驾驶舱与 XFN 自助分析工具，构建从反馈采集到洞察闭环的完整 AI 工作流。',
    coverGradient: 'linear-gradient(135deg, #1A0A4A 0%, #2A1060 50%, #0A0820 100%)',
    slug: 'voc',
  },

  // ─── LIGHT ──────────────────────────────────────────────────────
  {
    id: 'gac',
    title: '广汽研究院立体交通体验与服务设计',
    subtitle: '校企合作 · 交互设计 · 视觉设计',
    company: '湖南大学 × 广汽研究院',
    companyColor: 'gray',
    period: '2024.09 — 2024.12',
    status: 'research',
    tier: 'light',
    tags: ['服务设计', '交互设计', '出行体验'],
    description: '聚焦立体交通场景下的出行体验与服务触点设计，从系统视角构建全链路服务蓝图。',
    coverGradient: 'linear-gradient(135deg, #141420 0%, #1A1A2A 100%)',
  },
  {
    id: 'knowledge-map',
    title: '工业设计知识地图平台 UX 评估与优化',
    subtitle: '用户测试 · 视觉设计 · 高校教学场景',
    company: '湖南大学 × 图钉墙',
    companyColor: 'gray',
    period: '2024.09 — 2025.01',
    status: 'research',
    tier: 'light',
    tags: ['UX评估', '用户测试', '视觉设计'],
    description: '针对高校教学场景的工业设计知识地图平台进行系统性用户体验评估与优化迭代。',
    coverGradient: 'linear-gradient(135deg, #141420 0%, #1A1A2A 100%)',
  },
];

export const coreProjects = projects.filter(p => p.tier === 'core');
export const secondaryProjects = projects.filter(p => p.tier === 'secondary');
export const labProjects = projects.filter(p => p.tier === 'lab');
export const lightProjects = projects.filter(p => p.tier === 'light');
