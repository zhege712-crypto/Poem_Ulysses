---
name: Poem's Ulysses (诗歌漂流)
description: 多作者公共诗集 —— 纸舟夜航，金石为骨，纸帛为肤
colors:
  ivory-paper: "#F7F5F0"
  paper-dark: "#EDE9E2"
  ink: "#2C2A28"
  ink-light: "#5A554E"
  ink-faded: "#99948D"
  gold: "#D4B896"
  gold-light: "#E8E2D8"
  clay: "#B85C3A"
  clay-contrast: "#8F432C"
  dark-clay-contrast: "#F17B80"
  eye-clay-contrast: "#8F3E2E"
  white: "#FFFFFF"
  success-ink: "#2B6B3A"
  success-bg: "#E6F2E8"
  err-bg: "#F7E6E6"
  dark-paper: "#1E1E1C"
  dark-ink: "#ECECE5"
  dark-gold: "#D4A373"
  dark-clay: "#E55A5F"
  eye-paper: "#ECF3E5"
  eye-ink: "#3A4632"
  eye-gold: "#BDA26C"
  eye-clay: "#B2674F"
  holo-cyan-a: "rgba(140, 190, 230, 0.08)"
  holo-cyan-b: "rgba(140, 190, 230, 0.22)"
  globe-ocean: "#16212E"
  globe-land: "#EDE9E0"
  globe-coast: "#D4B896"
  partner-line: "#D6CCBD"
  partner-focus-gold: "#B79B76"
  partner-clay: "#9C4D32"
typography:
  display-font:
    fontFamily: "Oswald, Noto Sans SC, sans-serif"
    fontWeight: 400
    letterSpacing: "0.12em"
  scale:
    micro: "0.5rem"
    micro-mid: "0.52rem"
    tiny: "0.55rem"
    tiny-mid: "0.58rem"
    xsmall: "0.6rem"
    xs-mid: "0.65rem"
    small: "0.7rem"
    sm-mid: "0.75rem"
    base: "0.85rem"
    base-close: "0.8rem"
    base-mid: "0.88rem"
    base-md: "0.92rem"
    base-sm: "0.9rem"
    base-lg: "0.95rem"
    base-xl: "0.98rem"
    md: "1.02rem"
    md-close: "1.05rem"
    md-lg: "1.1rem"
    lg: "1.2rem"
    lg-close: "1.15rem"
    xl: "1.25rem"
    xl-mid: "1.3rem"
    num: "1.7rem"
    heading: "1.8rem"
    hero-md: "1.9rem"
    hero-close: "2.3rem"
    hero: "3rem"
  display:
    fontFamily: "Cormorant Garamond, Noto Serif SC, serif"
    fontSize: "clamp(2.4rem, 6vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Cormorant Garamond, Noto Serif SC, serif"
    fontSize: "clamp(1.6rem, 4vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.2
  poem-title:
    fontFamily: "Cormorant Garamond, Noto Serif SC, serif"
    fontSize: "clamp(1.8rem, 5vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Inter, Noto Sans SC, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 300
    lineHeight: 1.8
  poem:
    fontFamily: "Kaiti SC, STKaiti, KaiTi, Noto Serif SC, serif"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 2.15
    letterSpacing: "0.02em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.6rem"
    fontWeight: 300
    letterSpacing: "0.15em"
    textTransform: "uppercase"
  partner-heading:
    fontFamily: "Georgia, Noto Serif SC, serif"
    fontSize: "clamp(34px, 5vw, 50px)"
    fontWeight: 400
    lineHeight: 1.2
  partner-body:
    fontFamily: "system-ui, Noto Sans SC, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  partner-poem:
    fontFamily: "KaiTi, STKaiti, Georgia, Noto Serif SC, serif"
    fontSize: "19px"
    lineHeight: 1.95
rounded:
  hairline: "1px"
  input: "8px"
  stamp: "10px"
  md: "12px"
  stamp-lg: "16px"
  panel: "24px"
  pill: "999px"
spacing:
  section: "80px"
  inset: "28px"
  row-gap: "16px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory-paper}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-primary-hover:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ivory-paper}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory-paper}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-gold:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-gold-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ivory-paper}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  nav-link:
    textColor: "{colors.ink-light}"
    rounded: "{rounded.pill}"
  search-input:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "11px 16px"
  input:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "10px 12px"
---

# Design System: Poem's Ulysses (诗歌漂流)

## Overview

**Creative North Star: "纸舟夜航 (Paper Vessel, Night Sailing)"**

一座以纸为舟、在夜色与波光中航行的诗集。系统建立在「金石为骨，纸帛为肤」的双重质感上：纸帛——象牙纸底、细腻的纸色分层与温润的衬线字体，构成整个界面的皮肤；金石——鎏金点缀、墨色实心按钮与希腊回纹，构成庄重的骨架。整体气质克制、温润而沉静，像一本摊开在灯下的手抄诗卷，让诗歌本身安静地被阅读。

密度轻盈、留白充裕，正文以衬线与楷体承载中文诗行。深度几乎不靠投影表达——默认平底，层级由玻璃拟态（backdrop-blur）、1px 鎏金/浅金描边与纸色深浅交替共同完成，仅交互激活态用金色焦点环呼应。三套主题（日间 / 夜间 / 护眼）通过 `<html>` 的 `data-theme` 属性切换同一组语义变量，保证多作者诗集跨页一致。

**Key Characteristics:**
- 纸舟夜航：纸帛皮肤 + 夜色航行意象，金石为骨、纸帛为肤
- 玻璃拟态：header、胶囊、统计条、主题栏与投稿预览以 backdrop-blur + 半透明纸色悬浮
- 鎏金细线：1px 金色描边、希腊回纹、金色下划线 hover，是唯一的重音
- 克制温润：pill 胶囊按钮、衬线标题 + 楷体诗行 + 等宽标签的字体三重奏
- 三主题一套语义：日间 / 夜间 / 护眼共享变量名，仅换色值

## Colors

整体是一套暖调纸墨系：象牙纸底承载墨色文字，鎏金与陶土点缀，低饱和、高温暖。所有颜色以 CSS 自定义属性定义于 `:root`（及 `[data-theme]`），组件一律通过 `var(--*)` 引用，禁用硬编码色值。

### Primary
- **鎏金 (Gold)** (#D4B896): 唯一的金色重音。用于关键装饰——希腊回纹、logo 点缀、下划线 hover、激活态底色、金色描边按钮、诗篇起始符 ‖。有浅色变体 **浅鎏金 (Gold Light)** (#E8E2D8) 作描边、分隔线与玻璃栏边框。
- **陶土 (Clay)** (#B85C3A): 陶土红棕，悬停与强调的次重音。按钮 hover、目录系列名、诗题 hover、警示与删除态。投稿和查询页的小字警示使用同色系深浅变体，以保持三主题下的对比度。

### Neutral
- **象牙纸 (Ivory Paper)** (#F7F5F0): 主背景，纸帛皮肤。**浅纸 (Paper Dark)** (#EDE9E2) 作次级区块背景、hover 底色、注释卡片。
- **宿墨 (Ink)** (#2C2A28): 主文字与主按钮实心底，暖黑而非纯黑。**淡墨 (Ink Light)** (#5A554E) 作次级文字、元信息。**残墨 (Ink Faded)** (#99948D) 作辅助文字、nav 默认色、占位。
- **选中色**：`::selection` 为鎏金底 + 白字。

### Named Rules
**The 鎏金稀用 Rule.** 鎏金只在需要强调的地方出现（一条线、一个徽章、一个 hover）。它的稀有正是它身为重音的力量，绝不铺满。

**The 一纸一墨 Rule.** 文字只用宿墨系（ink / ink-light / ink-faded），背景只用象牙纸系（paper / paper-dark）与玻璃纸。任何新色都须能归入「纸、墨、金、陶」四类之一，否则不加入系统。

## Typography

**Display Font:** Cormorant Garamond（衬线，回退 Noto Serif SC / serif）
**Body Font:** Inter（无衬线，回退 Noto Sans SC / sans-serif）
**Label/Mono Font:** JetBrains Mono（等宽）
**Poem Font:** Kaiti SC（楷体，回退 STKaiti / KaiTi / Noto Serif SC）

**Character:** 衬线大标题的典雅、楷体诗行的书卷气、等宽小标签的克制，三者并置构成「金石衬骨、纸帛承墨」的字体三重奏。衬线与楷体承载中文的韵律，等宽体只服务元信息与导航。

### Hierarchy
- **Display** (400, clamp(2.4rem, 6vw, 4.4rem), 1.15): 首页主标题。可加 `em` 斜体并以鎏金着色点缀单字。
- **Headline** (400, clamp(1.6rem, 4vw, 2.4rem), 1.2): 页面主标题（目录、阅读页诗题）。
- **Title** (300, ~1.05–1.2rem, 1.2): 区块标题、系列名、诗题行。系列名用陶土色。
- **Body** (300, 1.02rem, 1.8): 正文、描述。正文最大行宽约 420–640px，`text-wrap: pretty`。
- **Poem** (400, 1.06rem, 2.15): 楷体诗行，`white-space: pre-line` 保留换行，`letter-spacing 0.02em`。诗行前的 ‖ 鎏金起始符沿用。
- **Label** (300, 0.55–0.7rem, 字距 0.08–0.25em): 等宽大写标签。导航、元信息、按钮、页码。字距越大事越「仪式化」：hero-eyebrow 用 0.25em，普通标签 0.08–0.15em。

### Named Rules
**The 等宽眉题 Rule.** 所有等宽元素（导航、标签、元信息、按钮）保持字距 ≥0.08em 且默认大写，区分于正文的中文书卷感；它是界面的「机器语言」，只谈事实不谈情绪。

## Layout

容器 `.wrap` 由 `--maxw` 控制（首页 820px，阅读页 720px，导航 960px），水平内边距 28px。内容宽度优先给阅读：阅读页收窄至 720px 以保证诗行舒适。栅格以 flex 为主，偶用 grid（如目录行 `80px 1fr auto` 的日期/标题/箭头三栏）。

垂直节奏：区块内边距常用 40–130px（hero 顶部 130px 居中），区块间隔 60–80px，列表行间隔 12–16px。元素间距以 8 的倍数为主（8 / 10 / 14 / 16 / 20 / 26 / 30 / 36）。

响应式：使用 `clamp()` 弹性字号与宽度；断点 640px（导航换行收拢）、820px（侧边主题栏右移收窄）。`prefers-reduced-motion: reduce` 下禁用入场动画。

## Elevation & Depth

系统**默认平底**——不用投射阴影表达高度。深度由三层语言共同完成：

1. **玻璃拟态（Glassmorphism）**：导航使用约 24px 模糊，主题栏与投稿预览使用约 18–20px 模糊；底色用当前主题的 `--paper` / `--paper-dark` 与透明色混合。用于导航、统计条、视图切换、侧边主题栏、投稿预览与状态面板。它是「层」的主要载体，正文阅读区保留清晰纸面。
2. **1px 鎏金描边**：`border: 1px solid var(--gold-light)` 界定卡片、胶囊、输入框、header 底边的边界。
3. **纸色深浅分层**：`paper` 与 `paper-dark` 交替作为区块与 hover 底色，构成无投影的层次。

唯一的「阴影」是**金色焦点环**（focus ring），用于交互反馈而非高度：激活主题钮 `0 0 0 1.5px`、搜索框 focus `0 0 0 3px` 金色半透明环。

### Named Rules
**The 平底默认 Rule.** 表面在静止时保持平坦，无投影。深度只由玻璃模糊、鎏金描边与纸色分层表达；阴影只以金色焦点环的形式出现在交互反馈上。

## Shapes

形态语言以**全圆角的胶囊（pill）与温和圆角**为主：胶囊（999px）用于按钮、导航项、主题钮、徽章、视图切换；中圆角（12px）用于列表行、卡片、搜索框；输入框用 8px。角越圆，交互感越亲和；装饰性希腊回纹则以直线几何提供金石骨架的对比。

**希腊回纹（Meander）**是签名几何：以 SVG pattern（`M0 10 V0 H10 V10 H20`）渲染成细金线带，用作首页开幕框与章节分隔符。分隔线常见两种：短金横线（60–104px）与完整的希腊回纹带（104px）。

## Components

组件全部为玻璃 / 鎏金描边 / 胶囊的家族。导航与主题栏在阅读、投稿、查询和管理页面使用同一视觉结构与配色。

### Buttons
- **Shape:** 全圆角胶囊（pill，999px），等宽大写标签，字距 0.08em，内边距 12px 26px。
- **Primary:** 宿墨实心底 + 象牙纸字（`button-primary`）；hover 变陶土底。
- **Outline:** 透明底 + 鎏金浅描边 + 宿墨字；hover 反转为宿墨底白字。
- **Gold:** 透明底 + 鎏金描边；hover 填鎏金底白字。
- **Disabled:** 淡墨底、not-allowed。
- **Focus:** 金色焦点环 `0 0 0 3px` 金色半透明。

### Inputs / Fields（admin、directory 搜索）
- **Style:** 1px 鎏金浅描边 + 象牙纸底 + 8px 圆角，正文 300 字重。
- **Focus:** 无 outline，描边变鎏金 + 金色焦点环。
- **Search box:** 左侧内嵌放大镜图标，左侧内边距 38px；focus 同焦点环。

### Cards / Containers
- **Corner Style:** 中圆角（12px）或胶囊（徽章、统计条）。
- **Background:** 象牙纸 / 浅纸 / 玻璃纸（blur 半透明）。
- **Shadow Strategy:** 平底默认，无投影（见 Elevation）。
- **Border:** 1px 鎏金浅描边。
- **Internal Padding:** 12–30px 视内容密度。

### Navigation
- 顶部 header，玻璃拟态 + 浅鎏金底边。logo 用衬线 + 鎏金点缀「漂」，nav 用等宽小字。
- 默认 nav 为淡墨色，字号至少 0.85rem、点击区高度至少 44px；hover / active 变宿墨 + 底部鎏金线从 0 展开至 100%（`width 0 → 100%`）。
- 侧边主题栏：竖直胶囊组，三个图标主题钮（日/夜/护眼）间以 1.5px 鎏金竖线分隔；激活钮填宿墨底、以纸色图标和鎏金细环标示。

### List / Catalog Row
- 目录行三栏 grid（`80px 1fr auto`：日期 / 标题+作者 / 箭头），底部分鎏金浅描边。
- hover：底色变浅纸、行左移 padding、诗题变陶土、底部鎏金线展开。
- 系列名以陶土衬线呈现；子系列以等宽胶囊徽章 + 金色圆点开头。

### Status（admin）
- 成功（浅绿底 `#E6F2E8` / 深绿字 `#2B6B3A`）、错误（浅粉底 `#F7E6E6` / 陶土字）、加载（浅鎏金底 / 淡墨字）。错误可加陶土左边框警示。这些反馈色仅用于后台操作结果提示。

### Protected Collaborator Extension（合作工作台与审核，`submissions/partner-ui.mjs`）

此扩展沿用既有受保护编辑器的列表—详情结构与暖纸、宿墨、陶土、玻璃导航。它服务写作者管理诗稿与维护者核实归属、审核修订；本节的字体、760px 断点和局部状态规则限定于 `/partners`、`/collaborators`、`/revisions`，公共阅读、作者页和地图页继续遵循各自既有设计。

**颜色与主题：** 日间纸底 `#F7F5F0`、次层纸 `#EDE9E2`、宿墨 `#2C2A28`、次文字 `#5A554E`；本节 frontmatter 的 `partner-line` 用于 1px 边界，`partner-clay` 为保证小字对比的深陶土，`partner-focus-gold` 用于焦点。夜间使用纸底 `#1E1E1C`、次层 `#292925`、文字 `#ECECE5` / `#BFBEB3`、边界 `#58574D`、金 `#D4A373`、陶 `#EE9481`；护眼使用纸底 `#ECF3E5`、次层 `#E0E8D9`、文字 `#3A4632` / `#505D46`、边界 `#B6C2A9`、金 `#977D47`、陶 `#925336`。样式通过同一组 `--paper` / `--sheet` / `--ink` / `--muted` / `--line` / `--gold` / `--clay` 变量随 `data-theme` 切换，选择沿用 `poem-theme` 存储键。

**字体：** 标题用 Georgia / 本机 Noto Serif SC / serif；操作文字用 system-ui / 本机 Noto Sans SC / sans-serif。编辑正文与阅读预览用 KaiTi / STKaiti / 衬线回退，19px，编辑行高 1.9、预览行高 1.95，保留换行并允许长文本换行。工作台不加载第三方字体；这些本机回退是受保护操作面的已实现范围，不替换公共页的字体系统。

**布局与深度：** 首屏为页面标题和状态筛选，下方左侧作品或申请列表、右侧带标签的编辑器。主容器最大宽 1200px，桌面内边距 44px 24px 80px；两栏为 `minmax(230px,310px) minmax(0,1fr)`，栏距 30px。列表最多高 700px，可滚动；详情有 12px 圆角、1px 边界、28px 内边距。顶部 sticky 导航使用 18px blur 与半透明主题纸底（日间 `.88`，夜间/护眼 `.9`），保持平底与细线层次。在宽度 ≤760px 时列表与详情、双栏字段、修订对照均堆叠，列表最多高 270px、详情内边距 20px，导航换行，操作按钮可伸展。

**操作与状态：** 按钮为 pill（9px 17px），主操作宿墨底与纸色字；表单为纸底、8px 圆角、10px 12px 内边距。所有可聚焦交互都有 3px 金色 `:focus-visible` outline、3px 外偏移。列表选择以次层纸底标示；状态筛选按钮以 `aria-pressed` 和宿墨实心标示。全部 / 草稿 / 送审中 / 已发表与作者资料入口在切换资料面板时保留，允许返回作品列表。

保存、冲突和错误提示放在当前编辑器或资料表单附近的 `role="status"` / `aria-live="polite"` 区域。请求期间禁用主内容操作，结束后恢复原状态；失败保留输入。作品与资料输入具有未保存标记，切换作品、筛选、刷新、退出和关闭页面前提示。最近 10 个保存版本由用户明确载入编辑器，载入后须核对并手动保存；公开版本变化时提示备份、明确更新修订对照并重新送审。维护者修订页并列展示申请时公开版本与请求版本，变动字段同时以文字和陶土标记，移动端按顺序堆叠。

**入口与验证边界：** `submit.html` 增加合作申请及隐私说明链接；`partners.html` 是暖纸与 Georgia 标题的跳转页，`privacy.html` 是同系字体、深陶土链接与金色焦点的窄列说明页。两者为静态入口/说明，不具备工作台完整三主题结构。工作台本轮完成本地测试与 finish 评审，审核 Worker 已部署；Google 登录与申请提交已在正式环境确认，账号绑定及真实稿件修订仍待人工验收。

### Security Extension（账号安全，`submissions/security-ui.mjs`）

`/security` 与 `/partner-security` 是受保护工作台的窄列设置扩展：先辨认当前及其他登录会话，在对应行退出，再执行集中退出操作；维护者随后查看新投稿接收设置与最近操作。沿用暖纸、宿墨、深陶土、Georgia 衬线标题、system-ui 正文、胶囊按钮与玻璃导航，以及合作扩展已有的日间 / 夜间 / 护眼配色；主题选择使用本页既有 `theme` 存储键。危险操作与错误用陶土，当前会话用细边胶囊文字标记，层级由纸底与细分隔线表达。

**布局与交互：** 主列最大宽（1000px），桌面内边距（44px 24px 80px）；会话信息与退出按钮横向相邻，操作摘要按时间与操作者 / 对象 / 结果三栏排列，以（1px）边界分行分节。在宽度 ≤640px 时导航、标题工具区、会话行和操作摘要堆叠，主列内边距改为（30px 20px 60px），集中退出按钮可伸展，长账号及对象标识允许换行。按钮最小高度（44px），所有可聚焦交互使用（3px）金色焦点轮廓与（3px）外偏移。

**状态与恢复：** 加载区域使用 `aria-busy`；会话、接收设置与操作记录各有紧邻内容的 `role="status"` / `aria-live="polite"` 反馈和具名重试按钮。读取失败明确显示未知状态，未加载会话或设置时禁用对应操作；其他已成功读取的区域继续可用。操作成功后即使后续刷新失败，反馈仍保留“已退出”或“已更新”的成功事实，并指向对应重试入口。摘要以“已完成 / 未执行 / 失败 / 结果未确认”等中文结果文字表达，不依赖颜色或 API 路径供用户判断。

**范围与角色：** 合作账号仅见本人的登录会话；新投稿接收和最近操作仅出现在维护者页面。账号安全与稿件编辑分开，页尾提醒先保存草稿；需要重新确认登录时，入口在新标签页打开。此处的窄列、640px 堆叠及局部恢复规则限定于安全页，继续使用现有工作台视觉身份。

## Animus Extension（漂流地图页专属，`voyage.html`）

**命名：** 全息重建（Holographic Reconstruction）——以「科技读取历史记忆」为意象，服务全球诗歌航迹地图。仅在 `voyage.html` 使用，不推广到其余页面。

**双级视觉（随缩放切换）：**
- **A 模式 · 全息球体（默认全球视图）**：d3-geo 正交投影真实球体地球。深蓝海洋（`--globe-ocean`）、米色陆地（`--globe-land`）、金色大陆线（`--globe-coast`）、金色经纬网格（`--globe-grid`）。叠加青色扫描网格（`rgba(140,190,230,0.08)` + 56px 平铺 + 纵向滚动）、青色下扫光带（`rgba(140,190,230,0.22)`）、暗角、四角金色框。这是「Animus 读取世界」的观感，**无粉色**。
- **C 模式 · 鎏金终端（放大 zoom≥6）**：展平为 Leaflet 平面地图，`filter: sepia(0.25) saturate(1.05) brightness(1.03)`，只留金色下扫光带。放大即「进入记忆片段」，回到鎏金暖调。

**无极缩放：** 球体支持滚轮连续缩放（`globeLevel` 1..10 线性驱动 orthographic scale），放大到极限自动切入平面地图；平面地图缩出最小级别回到球体。缩放控件（右下 +/−）与滚轮行为一致。

**行迹（Trail）：** 由后台 `logs.json` 数组顺序决定，`link:false` 为断点。球体上用金色大圆弧（d3 geoInterpolate），平面地图上用金色虚线 polyline。后台可 ↑↓ 调整顺序、+ 插入新点、切换连线/断点。

**漂点（`.voyage-pin`）：** 16px 金色 radial 圆点 + 2px 纸色描边 + `rgba(212,184,150,0.7)` 金色辉光（全页唯一允许的彩色辉光，仅用于地图数据节点）。选中态 `.active-pin` 换陶土色。

**漂流日志（`.log-drawer` + `.poem-panel`）：** 日志是**用户自补的内容**，不是诗歌——抽屉按后台顺序列示（日期/地点/文字/关联诗名），点击跳转到对应漂点并旋转球体；面板主体显示日志文字（`.pp-log-main`），**关联诗歌为可选区块**（`.pp-related-title`「关联诗歌」+ 楷体诗行 + 配图灯箱），无关联则不显示、隐藏「去阅读」按钮。

**启动动画（`voyage-stage.boot`）：** 进入页面播放一次——球体放大旋转入场（scale 0.6→1 + 18°→0°）、行迹描线动画（stroke-dashoffset 400→0）、漂点按行迹顺序逐个弹入（0.3s 起每 0.12s 一个）、徽章/图例/按钮依次淡入上移。`sessionStorage('voyage_boot_played')` 每会话只播一次，`prefers-reduced-motion` 跳过。

**侧边主题栏（`.side-theme`）：** 与其余五页一致的竖直三钮（日/夜/护眼），位于右缘固定；切换时 CSS 变量即换（含 `--globe-*`），并调用 `redrawForTheme()` 重绘球体。

**构成主义（Constructivism）元素：**
- **Oswald 字体**（`--font-display`，仅本页）用于徽章 `VOYAGE`、面板标题带、日志标题——粗衬线 + 宽字距的纪念碑式排印，与苏维埃页共用该字体。
- 斜纹装饰：统计徽章 `::before` 斜纹色块、底部 `.diag-band` 斜纹金带（构成主义的几何动势）。
- 玻璃拟态：所有悬浮面板（徽章/面板/抽屉/缩放控件/主题栏）均为 `backdrop-blur` + 半透明纸底 + 1px 浅金描边，构成「玻璃 + 几何排印」的融合。

**规则：** 青色全息层只覆盖地图本体；导航、徽章、面板、抽屉仍走纸墨鎏金系统。`prefers-reduced-motion` 下关闭扫描光带与动画。

## Do's and Don'ts

### Public Account Entry（首页与投稿页）

首页主要操作保持浏览目录、普通投稿和随机阅读；其下以带 18px 线性图标的次级链接提供「我的诗稿 / 申请合作」和「账号安全」。投稿页使用上下细线分隔的合作入口带，先说明 Google 登录与人工确认，再展示诗稿和安全按钮；普通投稿表单保持独立、无需登录。合作账号安全进入 `/partner-security`，维护者账号安全进入 `/security`，维护者入口与隐私说明置于页脚。

公共按钮沿用纸墨胶囊，字号至少 14px、主要点击区域至少 48px；合作入口用浅纸与金色细边，安全入口使用次级描边，悬停以纸色和边界变化回应。主题按钮点击区域为 44px；640px 以下主题栏改为底部横排，页脚预留底部空间。投稿页桌面最大宽 1080px，编辑与预览双栏间距 48px；780px 以下按文档顺序堆叠。首页移动端日期保持一行，控制字号与统计栏内边距以适配窄屏。以上为两页局部调整，不替换其他阅读面的规则。

### Do:
- **Do** 所有颜色通过 `var(--*)` 语义变量引用，从不硬编码色值；新增样式时先确认归入「纸 / 墨 / 金 / 陶」四类。
- **Do** 用 `clamp()` 弹性字号，锚定 640px / 820px 两个断点做响应式。
- **Do** 保持跨页一致：导航、主题栏、按钮家族、footer 在五页结构相同。
- **Do** 用 1px 鎏金描边 + 玻璃模糊 + 纸色分层表达层级，保持平底默认。
- **Do** 交互反馈用金色焦点环与鎏金下划线，禁用突兀的位移/缩放动画。
- **Do** 尊重 `prefers-reduced-motion`，关闭入场与位移动画。

### Don't:
- **Don't** 引入新字体——只用衬线（Cormorant Garamond）、无衬线（Inter）、等宽（JetBrains Mono）、楷体（Kaiti SC）四套。
- **Don't** 用硬投影或浮起阴影表达高度；深度只来自玻璃、描边与纸色分层。
- **Don't** 把鎏金大面积铺满或用于正文文字；它是稀用的重音。
- **Don't** 用纯黑（#000）或纯白（#FFF）——文字用宿墨系、背景用象牙纸系。
- **Don't** 拆分视觉系统到多个文件——CSS/JS 全部内联在各 `.html`，保持一致来源。
- **Don't** 忽视 `data-theme` 三主题——新样式必须同时定义日间 / 夜间 / 护眼下的表现。

2026-10-08 合作身份扩展沿用受保护工作台的纸色、墨色、陶色、胶囊按钮与三主题；Google／Microsoft 登录入口和已绑定身份设置的行为及验收见 `docs/design/partner-identities-2026-10-08.md`。公共隐私页面本轮仅更新正文，现有页面样式保持一致。
