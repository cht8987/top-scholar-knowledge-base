export interface DocCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface DocumentItem {
  id: string;
  categoryId: string;
  title: string;
  filename: string;
  date: string;
  author: string;
  status: string;
  summary: string;
  tags: string[];
  content: string;
}

export const CATEGORIES: DocCategory[] = [
  {
    id: 'current',
    name: '00-现状 (AS-IS Audit)',
    iconName: 'Building',
    description: '公司背景、组织文化、6大价值观、产品线与定价、7大交付SOP、现有技术栈盘点与LMS Recon。'
  },
  {
    id: 'strategy',
    name: '10-策略 (Strategy)',
    iconName: 'Compass',
    description: 'TS-AI-OS 总策略 — 把已有 SOP 编译成企业系统，LMS 重构与 Zoom/MarTech 结合战略。'
  },
  {
    id: 'plan',
    name: '20-规划 (Plans & Specs)',
    iconName: 'FileText',
    description: 'Master Proposal、P1-P6 系统规划、n8n Workflow Blueprints、LMS 4方案对比、数据模型与 PDPA 合规。'
  },
  {
    id: 'forecast',
    name: '30-预测 (Forecasts)',
    iconName: 'TrendingUp',
    description: 'ROI 模型与基线表、3年商业展望与情景分析、个人贡献与成长规划。'
  },
  {
    id: 'source',
    name: '90-原始资料 (Research)',
    iconName: 'Database',
    description: 'FB/IG/小红书/YouTube 官方注册与竞品调研、SOP 原始提炼。'
  }
];

export const DOCUMENTS: DocumentItem[] = [
  {
    id: 'org-culture',
    categoryId: 'current',
    title: 'Top Scholar — 组织、人与文化（现状）',
    filename: '2026-0812_ORG-CULTURE-AND-VALUES.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '梳理创办人 Teacher Alex (CEO) 与 Teacher Aaron (CFO/COO) 背景、7 个交付团队组织架构、6 大价值观行为准则及公司历年荣耀（吉尼斯世界纪录、TOYM 杰青、SOBA 金牛奖）。',
    tags: ['组织架构', '创办人', '价值观', '6大准则', '荣耀资产'],
    content: `
# Top Scholar — 组织、人与文化（现状）

> 本文档整理自公司官方培训文件《优秀教育价值观 行为准则.pdf》、《Digital-Marketing-Team (Ying Lin).pdf》与《Customer Success.pdf》。

---

## 1. 公司概况与品牌定位

| 项目 | 内容 |
|---|---|
| **法人主体** | TOP SCHOLAR EDUCATION GROUP SDN BHD |
| **对外品牌** | Alex & Aaron 老师（teacheralexaaron.com）／Top Scholar Education |
| **品牌定位** | 马来西亚华文源流 **国语（BM）+ 英语（BI）线上补习**，向全科延伸 |
| **教学理念** | **S.E.E.** — Simple（把复杂变简单）｜Effective（有效）｜Engaging（让学习更有趣） |
| **创办人阵容** | **Teacher Alex (CEO)** — 英文 (BI)，CELTA 认证，2023 马来西亚十大杰出青年 (TOYM)<br>**Teacher Aaron (CFO/COO)** — 马来文 (BM)，SEGi College 会计背景，运营与财务主责 |

---

## 2. 7 个交付团队 (Service Segment)

根据公司顾客流程 Flowchart，7 个交付团队各自承担标准化 SOP：
1. **负责老师 (Owner Teacher)** — 学生与家长的第一主责人。
2. **客服团队 (Customer Service)** — 售前答疑、报名承接、7 日 Follow-up。
3. **小精灵团队** — 课堂/社群协助、课堂秩序与氛围激发。
4. **助教团队 (Coach)** — 课中观察、课后关怀、答疑与红黄绿灯管理。
5. **批改团队 (Grading Team)** — 作业与考卷批改、评价与反馈。
6. **IT 团队** — 系统、线上学校 LMS、Zoom 上课链接、账号管理。
7. **教材团队** — Workbook、范文书、实体周边教材制作与寄送。

---

## 3. 文化：6 大价值观行为准则

公司层定义 6 大行为准则，每项均包含正向行为与绝对禁区红线：
- **责任感 (Commitment)**：结果导向，忠于使命。禁：推卸责任、言行不一。
- **团队精神 (Teamwork)**：做好分内事，共享经验。禁：散播负能量、互相指责。
- **学习进步 (Continuous Improvement)**：每天进步 1%，复盘成功经验。禁：重复犯错、归因外部。
- **挑战 (Challenge)**：精益求精，先尝试再寻求指导。禁：待在舒适圈、敷衍应付。
- **客户体验 (Customer Experience)**：及时解决问题，使用科技 automation。禁：忽视用户、服务粗糙。
- **成为顶尖 (Be the Top)**：持续创新，做行业标杆。禁：守旧落后、夸大宣传。
`
  },
  {
    id: 'product-catalog',
    categoryId: 'current',
    title: 'Top Scholar — 产品线、课表与价格（现状）',
    filename: '2026-0812_PRODUCT-CATALOG-AND-PRICING.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '6 大核心产品阶梯、学段划分、期数定义（1年10期）、8大特点销售核心及价格表全盘点。',
    tags: ['产品矩阵', '国英特训', '挑战课', '状元班', '价格表', '8大特点'],
    content: `
# Top Scholar — 产品线、课表与价格（现状）

> 这是做任何系统与 CRM 数据建模前必须先确立的业务对象。

---

## 1. 产品线阶梯全景

| # | 产品 | 定位 | 目标对象 | 价格 / 费用 |
|---|---|---|---|---|
| 1 | **国英挑战课「Preview」** | 免费引流体验课 (每月 2 场) | 小学 2 年级以上 | **免费** |
| 2 | **国英特训** | 主力常规大班（现金牛） | Primary Y2–Y6, Secondary F1–F5 | RM 250–400/月 (RM1,800–2,980/年) |
| 3 | **国英小组特训【PREMIUM】** | 高价小班 | Y4–Y6, F1–F3 | RM 5,995/年 |
| 4 | **状元班** | 旗舰全人培养班 | Y4 以上至 F5 | RM 25,000/年 |
| 5 | **A LEADER 假期营** | 线下领袖营 | 全体学员 | RM 1,995 |
| 6 | **实体书籍/周边** | 实体教材范文书 | 全体学员 | RM 60–108 |

---

## 2. 主力产品「国英特训」8 大特点（销售话术核心）

1. **1 对 1 考卷反馈** — 老师一对一给孩子考卷 feedback。
2. **1 对 1 功课批改** — 个人化批改每星期功课，提供进步反馈。
3. **1 对 1 问答** — 学生随时随地 WhatsApp 提问。
4. **AA 老师的 AI 助理** (24 小时在线辅助)。
5. **课堂助教** — 菁英班助教课上回答疑问、协助专心。
6. **完整重播 + Bonuses** — 课后重播、300+ 教学影片、100+ 笔记。
7. **每月学习报告** — 家长专属报告，一眼看懂百分比分数与进步。
8. **小组功课班** — 一步步带领完成功课。
`
  },
  {
    id: 'operating-model',
    categoryId: 'current',
    title: 'Top Scholar — 运营模型与 SOP 全盘点',
    filename: '2026-0812_OPERATING-MODEL-AND-SOP.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '顾客流程 Flowchart 3 大段落（Awareness, Conversion, Loyalty）、7日 Follow-up 追单序列、红黄绿灯关怀 SOP 与 6 类异议处理提炼。',
    tags: ['SOP', 'Flowchart', '7日追单', '红黄绿灯', '异议处理'],
    content: `
# Top Scholar — 运营模型与 SOP 全盘点

---

## 1. 顾客流程 Flowchart 三大段落

1. **Awareness（感知段）**：Meta Ads ➔ 落地页留资 ➔ GHL / WATI 养鱼池 ➔ 报名免费挑战课。
2. **Conversion（转化段）**：Zoom 直播挑战课 ➔ 7 日 Follow-up 追单序列 ➔ Booking Call 电话交谈 ➔ 成交付费。
3. **Loyalty（留存与转介绍段）**：LMS 开号 ➔ 上课/交作业 ➔ 红黄绿灯关怀 ➔ 家长月报 ➔ 续费升阶至 Premium/状元班。

---

## 2. 7 日 Follow-up 追单序列 SOP

- **Day 1**：发送免费试听课通知 + 家长问候语。
- **Day 2**：发送学员好评案例与语法/写作秘诀小短片。
- **Day 3**：三选一简答题互动，触发家长回复。
- **Day 4**：突出「8 大特点」与 Exclusive 限量优惠。
- **Day 5**：解答常见异议（价格、孩子配合度、学业成效）。
- **Day 6**：倒计时提醒 + 预约 Alex / Aaron 老师 Team Booking Call。
- **Day 7**：终极关怀，未成交归入长期养鱼池定期推送干货。
`
  },
  {
    id: 'tech-stack',
    categoryId: 'current',
    title: 'Top Scholar — 现有技术栈与系统盘点 (AS-IS Tech Stack)',
    filename: '2026-0812_TECH-STACK-ASIS.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '盘点 GHL、WATI、Moodle、Zoom、WordPress、Stripe 及 3 张 Google Sheet 的集成现状与断层瓶颈。',
    tags: ['技术栈', 'GHL', 'WATI', 'Moodle', 'Zoom', '数据孤岛'],
    content: `
# Top Scholar — 现有技术栈与系统盘点 (AS-IS Tech Stack)

| 系统/工具 | 用途 | 现存痛点/断层 |
|---|---|---|
| **GoHighLevel (GHL)** | 获客落地页、Form 留资、Email/SMS 触达 | 与 WATI 对话记录断层，无法自动感知 Zoom 研讨会实际出席 |
| **WATI** | WhatsApp 团队收件箱、广播、客服对话 | 人工复制粘贴 7 日追单，缺乏针对 SOP 话术的智能 Copilot |
| **Moodle LMS** | 8,231 名学员、550+ 课程、6.3 万作业提交 | 界面老旧难用，开号依靠人工操作 3 张 Google Sheet |
| **Zoom Webinar** | 450+ 同时在线直播课交付 | 无自动化 API 考勤对接，考勤靠 WA 群发投票，样本偏差 >80% |
| **Stripe / FPX** | 学费支付网关 | 付款后触发人工开号，平均延迟 2-24 小时 |
`
  },
  {
    id: 'master-proposal',
    categoryId: 'plan',
    title: 'TS-AI-OS 核心战略主提案 (Master Proposal)',
    filename: '2026-0812_MASTER-PROPOSAL.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '提案核心思想：不发明新流程，把公司已写好的 SOP 编译成系统自动运行。提出 P1-P6 六大子系统建设方案。',
    tags: ['主提案', 'P1-P6', 'SOP编译', '架构方案', 'ROI'],
    content: `
# TS-AI-OS 核心战略主提案 (Master Proposal)

> **核心判断**：Top Scholar 是一台已跑通、且跑得极好的人力驱动增长机器。SOP 质量达到「工业级」，但 SOP 执行方式停留在「手工业」。
> **战略主张**：不发明新流程。把公司已经写好的 SOP，编译成机器可以自动执行的底层系统。

---

## 6 大系统项目概览

1. **P1 Enterprise Brain (企业大脑)**：存有全量 SOP 与话术的 100% 结构化全知知识库。
2. **P2 Smart School System (智慧学校系统)**：取代旧 Moodle 的一站式极速 LMS 与家长看板。
3. **P3 Zoom Bridge (考勤桥)**：Zoom API Webhook 自动抓取秒级出席，发缺席关怀。
4. **P4 Marketing Engine (营销引擎)**：SOP AI 广告文案助手 + 闭环广告 Batch ROI 看板。
5. **P5 CRM Followup Automation (智能追单)**：GHL ↔ WATI ➔ 7 日 Follow-up 全流向自动跑完。
6. **P6 Automation Backbone (n8n 神经骨干)**：私有部署 n8n 自动化管道，打通全网软件。
`
  },
  {
    id: 'lms-4-options',
    categoryId: 'plan',
    title: 'LMS 4 种重构方案深度对比与选型指南',
    filename: '2026-0812_LMS-4-OPTIONS-DEEP-COMPARISON.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '对比 Moodle 原生升级、Rocket LMS 复制、Custom React/Next.js 自研及 SaaS 方案的研发成本、维护成本与数据主权。',
    tags: ['LMS选型', 'Moodle', 'RocketLMS', '自研架构', '选型对比'],
    content: `
# LMS 4 种重构方案深度对比与选型指南

| 维度 | Option 1: Moodle 升级 | Option 2: Rocket LMS 复制 | Option 3: Custom Next.js 自研 | Option 4: SaaS (Teachable/Thinkific) |
|---|---|---|---|---|
| **上线速度** | 快 (2 周) | 中 (4 周) | 慢 (12 周) | 极快 (3 天) |
| **开发成本** | 低 | 中等 (一次性) | 高 | 月费高昂按人头计 |
| **数据主权** | 100% 私有 | 100% 私有 | 100% 私有 | 无，锁定在 SaaS 厂商 |
| **手机端体验** | 一般 (需装 App) | 极佳 (原生响应式) | 顶级 (PWA/定制) | 一般 |
| **二次开发灵活度** | 高 | 极高 (Laravel 源码) | 无限制 | 极低 |
| **推荐结论** | 备选 | ⭐ **首选方案 (P0)** | 远期方案 | 排除 |
`
  },
  {
    id: 'roi-model',
    categoryId: 'forecast',
    title: 'TS-AI-OS 真实基线表与 3 年 ROI 预测模型',
    filename: '2026-0812_ROI-MODEL-AND-BASELINE.md',
    date: '2026-08-12',
    author: 'Elson',
    status: 'v1.0',
    summary: '建立基于 2,000+ 学员规模的基线工时统计、成本释放模型与 3 年 Scalability 增长推演。',
    tags: ['ROI', '基线数据', '工时释放', '财务预测', '3年展望'],
    content: `
# TS-AI-OS 真实基线表与 3 年 ROI 预测模型

---

## 1. 工时释放逻辑

- **手动学生考勤与作业判定**：按 2,000 学员计算，每周需 66.7 小时人工查表判定 ➔ 折合 **1.7 个全职人力 (FTE)**。系统上线后降为 **0 秒后台自动统计**。
- **客服 7 日追单复制粘贴**：5 名客服每周释放 50 小时机械发信时间，转为 **100% 聚焦电话 Booking Call 成交**。
- **营销周报制作**：每周释放 15 小时截图搬数据时间，广告 Batch ROI 准确率达 100%。

---

## 2. 三年 Scale 展望

| 年份 | 预期学员规模 | 系统支持策略 | 人力增加需求 |
|---|---|---|---|
| **Year 1** | 2,500 人 | 编译 SOP 完成 P1–P6 部署 | 零新增后台行政人员 |
| **Year 2** | 5,000 人 | 智慧学校 + AI 24h 答疑 | 增加 1 名高级技术维护 |
| **Year 3** | 10,000 人 | 全科裂变与智能教研 | 同样后台支撑 3 倍增长 |
`
  }
];
