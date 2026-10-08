# 站内投稿服务

公开网页仍由 GitHub Pages 托管。两个 Cloudflare Workers 共用一座 D1 数据库：`public.mjs` 接收投稿和私密状态查询；`review.mjs` 提供审核页面并发布到 GitHub。两个 Worker 必须分开部署，只给审核 Worker 配置 GitHub 写入凭证。

Google／个人 Microsoft 合作登录与身份关联层的架构、注册步骤、迁移前检查、完整备份、保留验证、回退和恢复流程见 [身份服务说明](../docs/partner-identities.md)。现有正式库已部署 partners/security/writing 迁移，本轮只新增一次 `identity-schema.sql`；不得重复执行旧迁移。Microsoft 配置未完成时显示暂未开放，Google、既有会话和普通投稿继续使用。

## 网络受限时的备用投稿

### 可选写作信息

普通投稿、受保护编辑器与合作稿件均支持默认收起的起稿日期、完稿日期及写作地点；三项独立选填，日期保留年份／年月／完整日期的精度。默认不公开，完整信息及公开选择保存在 D1；只有明确公开并通过审核的非空项目进入公开诗集。标签页暂存、排版预览、邮件备用文案、审核及修订历史均保留这些字段。

启用前须**一次执行 `writing-schema.sql`，再按审核 Worker → 公开 Worker → 静态页面部署**。保留审核配置的 `keep_names = false`。详见 [存储、清理与迁移说明](../docs/writing-info.md)、[验证记录](../docs/writing-info-validation.md)及 [设计记录](../docs/design/writing-info-2026-10-08.md)。取消公开会移除当前展示；旧 Git 提交和缓存仍可能包含此前已公开的内容。普通私密查询链接不读取写作信息。

读者投稿页可选填作品日期、合集和子分类，信息会保存在待审稿件并带入审核表单；合集既可选择已有名称，也可自由填写。留空日期由维护者审核时填写（默认为北京时间的发表日期），分类由维护者确认。预览、会话草稿和备用邮件均保留这些字段，草稿仍不保存联系方式。

主页的“最近更新”和“最近的诗”按实际发表或修改时间排列。审核发表、`/admin` 新建及有效修改、`/poems` 有效修改会在诗歌 JSON 中记录 `publishedAt` / `updatedAt`；未修改内容的保存和排序不重置时间。历史作品缺少记录时使用数字编号中的收录时间，无法恢复过去未记录的修改时间。日期显示使用北京时间，作品本身的日期及目录排序保持原义。直接在 GitHub 修改作品时，应同时维护 `updatedAt`（ISO 时间字符串），否则无法自动识别该次修改。

Cloudflare 官方说明 Turnstile 在中国大陆不受支持，部分读者可能无法完成验证或连接公开 Worker。`submit.html` 在验证失败、超时或提交网络异常时给出明确提示，并始终提供“邮件投稿”备用入口。读者先复制诗题、笔名、正文和自愿填写的联系方式，再由自己的邮箱发至 `zhege712@gmail.com`。邮箱地址会暴露给邮件服务和维护者；**邮件稿不会自动进入 D1 审核箱，不提供站内私密状态链接**，须由维护者在邮箱中手工处理。若提交请求超时，读者应在邮件中说明可能已通过站内表单提交，以免重复收录。备用入口不绕过公开 Worker 的 Turnstile 验证。

参考：<https://developers.cloudflare.com/china-network/faq/#is-turnstile-available-in-mainland-china>

## 部署前准备

1. 确认正式网站地址。两个示例配置中的 `PUBLIC_SITE_URL` 必须是以 `/` 结尾的网站目录，`ALLOWED_ORIGIN` 是其域名的 origin，`PUBLIC_HOSTNAME` 是该域名的 hostname。若正式网站使用自定义域名，三个值要一起改。
2. 在 Cloudflare 创建 D1 数据库 `poem-submissions`，用 `schema.sql` 初始化。两个 Wrangler 配置填写同一个数据库 ID。
3. 在 Cloudflare Turnstile 创建用于正式网站 hostname 的 widget。将 **site key** 填入网站的 `submission-config.js`；将 **secret key** 只设为公开 Worker 的 `TURNSTILE_SECRET` Secret。
4. 为公开 Worker 增加随机的 `RATE_SECRET` Secret，用于对访问来源计算不可逆的限流标识。不要把 Secret 写进配置文件或网页。
5. 创建只允许指定仓库、具有 Contents 写入权限的 GitHub fine-grained token，把它设为审核 Worker 的 `GITHUB_TOKEN` Secret。当前令牌预计在 2027-03-27 到期；到期前在 GitHub 更新令牌，并替换审核 Worker 中的 Secret，否则审核页面仍可登录，但发表操作会失败。`REVIEWER_EMAILS` 填维护者邮箱，多个邮箱用逗号隔开。
6. 免绑卡审核登录：在 GitHub 的 Developer settings → OAuth Apps 创建应用。主页填正式网站地址；回调地址精确填写 `https://poem-submissions-review.zhege712-872.workers.dev/auth/callback`；不要启用通配符回调或 Device Flow。将公开的 Client ID 填入审核 Worker 配置的 `GITHUB_OAUTH_CLIENT_ID`，把 Client Secret 设为审核 Worker 的 `GITHUB_OAUTH_SECRET` Secret，并生成随机 32 字节以上的 `SESSION_SECRET` Secret。`REVIEW_AUTH = "github"` 时，Worker 仅接受 GitHub 返回的已验证邮箱与 `REVIEWER_EMAILS` 精确匹配的账号。OAuth 令牌只用于当次核对邮箱，不写入数据库或浏览器；审核登录 Cookie 有效 8 小时。配置不完整时审核 Worker 拒绝访问。
   日后若改用 Cloudflare Access，可将 `REVIEW_AUTH` 改为 `access`，为**整个审核 Worker 的正式和预览地址**启用 Access，并只允许审核邮箱。数据库和投稿入口无需迁移。公开 Worker 不要启用 Access。
7. 两个 Worker 部署后，将公开 Worker 的 HTTPS 地址填入 `submission-config.js` 的 `apiBase`，然后再发布网站页面。该文件只包含公开 URL 和 site key，不得包含任何 Secret。

可以使用 Wrangler CLI 和示例配置部署，无需向本网站添加 `package.json`：

```text
wrangler d1 create poem-submissions
wrangler d1 execute poem-submissions --remote --file schema.sql
wrangler secret put TURNSTILE_SECRET --config wrangler.public.toml
wrangler secret put RATE_SECRET --config wrangler.public.toml
wrangler secret put GITHUB_TOKEN --config wrangler.review.toml
wrangler secret put GITHUB_OAUTH_SECRET --config wrangler.review.toml
wrangler secret put SESSION_SECRET --config wrangler.review.toml
wrangler deploy --config wrangler.public.toml
wrangler deploy --config wrangler.review.toml
```

本项目已为 `zhege712-crypto.github.io/Poem_Ulysses/` 准备好两个 `.toml` 配置，并填入实际 D1 数据库 ID 与审核邮箱；`.example` 文件保留为新环境模板。不要将密钥写入配置文件或提交到仓库。审核入口为审核 Worker 的根路径 `/`。

若在 Cloudflare 控制台通过“Add variable and deploy”保存 Secret，随后要从本目录再次执行对应的 `wrangler deploy --config ...`。控制台发布的新版本可能使用旧代码或遗漏 Wrangler 文件中的公开变量；重新部署后用 `wrangler secret list --config ...` 只读核对 Secret 名称。

当前云端已创建 `poem-submissions` D1 数据库并执行 `schema.sql`，Turnstile widget 已限制为 `zhege712-crypto.github.io`。两个 Worker 均已部署；审核 Worker 已切换到免绑卡登录代码，Client ID 已配置，`SESSION_SECRET`、`GITHUB_OAUTH_SECRET`、`GITHUB_TOKEN` 均已设置，GitHub 登录已由维护者验证。公开 Worker 已设置随机 `RATE_SECRET` 和 `TURNSTILE_SECRET`，公开服务地址与 site key 已写入 `submission-config.js`。仍需发布网页改动，并完成正式环境验收。

## 安全与数据规则

- 公开投稿接口只有新增投稿、查询状态和撤稿能力；没有 GitHub 凭证或发布接口。私密查询令牌是 32 字节随机值，数据库只保存其 SHA-256 摘要，查询令牌放在状态页 URL 的 fragment 中。
- 服务端验证 Turnstile 结果和预期 hostname，并按来源每天、每小时限流。`Origin` 检查只用于降低跨站滥用，不能代替 Turnstile 或认证。
- 审核 Worker 使用 GitHub OAuth 验证已确认的维护者邮箱，登录 Cookie 设置 `HttpOnly`、`Secure`、`SameSite=Lax` 并由数据库中的哈希及到期时间验证。OAuth 回调核对随机 `state`、浏览器 Cookie 和数据库内一次性状态。审核页面不加载第三方脚本；发布凭证仅存在 Worker Secret 中。
- 所有待审数据只存 D1。拒绝或撤回 30 天后删除；超过 180 天仍未处理的稿件删除；发表后 30 天清空待审库中的正文副本、内部备注和联系方式。撤回时立即清空正文和联系方式。Cloudflare 的数据库恢复历史可能在删除后继续保留一段时间。
- 发表操作记录来源投稿 ID，重试时检测已发表作品，避免重复发表。诗歌和新作者写入两个 GitHub 文件，遇到中间失败时保留稿件以便重试。
- 公开的 `admin.html` 只负责跳转到审核 Worker 的 `/admin`。受保护后台与审核页面共用账号登录，可维护诗歌、作者资料和漂流日志；所有 GitHub 写入都由审核 Worker 的 Secret 完成。漂流地点坐标填写 WGS84 经纬度。

## 已发表诗歌的修改

审核 Worker 的 `/poems` 是已发表诗歌管理页，沿用审核页的登录验证。可以从审核页的“管理已发表诗歌”进入，搜索作品并修改标题、发表笔名、日期、系列、子系列、正文和配图；作者的姓名、别名、简介、标签与 HTTPS 链接在同页单独保存。新作者可在此建立资料。修改直接写回 GitHub 的 `data/poems.json` 与 `data/authors.json`，以文件 SHA 检查并发修改；页面不接收或保存 GitHub Token。配图上传会立即写入公开仓库，随后还需点击“保存诗歌”才能让作品引用它；“移除”仅去掉引用，不删除仓库中的图片。

旧 `admin.html` 若提示 `HTTP 401: Bad credentials`，是它当前输入的浏览器 GitHub Token 无效。新版本会直接跳转到受保护的 `/admin`，不再向浏览器索要 Token。`/poems` 适合修改单篇已发表诗歌，`/admin` 还支持新建与删除诗歌、作者，以及管理漂流日志。正式使用前需部署新的审核 Worker 并发布网页中的跳转页；本地修改本身不会改变线上页面。

## 稳定合作伙伴

普通匿名投稿继续使用现有流程。`partners.html` 跳转到审核 Worker 的 `/partners`：Google 或个人 Microsoft 登录后申请，由维护者在 `/collaborators` 核实身份、绑定固定作者 ID，并逐篇选择可管理的历史作品。相同邮箱、显示名或笔名不会自动合并账号或取得权限。一个作者资料只绑定一个内部账号；暂停权限会撤销其所有合作登录会话，所有登录方式遵循同一审批状态。

合作伙伴可建立/删除未送审草稿，修改自己的待审稿件、查看最近 10 个保存版本、撤回待审投稿，维护自己的作者简介、标签和 HTTPS 链接。笔名、别名与归属仍由维护者确认；配图由维护者在作品管理后台处理。内部账号保持 `partners.id`；登录身份使用 provider + issuer + subject，邮箱不作为归属依据。一个账号最多显式绑定 8 个身份；账号安全页提供两步验证的绑定及防止失去最后一个可用登录方式的解绑，成功后撤销全部旧会话。

已发表作品只允许保存修订草稿或提交修订请求。维护者在 `/revisions` 对照申请时的公开版本和提议版本，批准后才更新原诗歌 ID。版本号、投稿时间戳、逐诗内容哈希及 GitHub 文件 SHA 一起阻止覆盖并发修改；公开作品发生变动时，作者须明确更新对照并重送修订。修订重试使用操作标记避免重复写入。作品作者归属改变后原账号编辑被阻止，需维护者核实。合作会话不赋予维护者 GitHub 审核权限。

### 首次启用

1. Google Auth Platform 创建 Web OAuth 客户端，回调 URI 精确为 `https://poem-submissions-review.zhege712-872.workers.dev/partner-auth/callback`；JavaScript 来源可以留空。仅请求 `openid email`。应用首页为本站、隐私说明为本站 `privacy.html`。
2. 设置 `GOOGLE_CLIENT_ID` 普通变量、`GOOGLE_CLIENT_SECRET` Secret、`PARTNER_BASE_URL` 固定 HTTPS 根地址。不要提交客户端密钥或 Google 下载的凭证 JSON。既有 `SESSION_SECRET` 继续使用，合作会话以独立随机凭证及数据库哈希保存，不和维护者 Cookie 混用。
3. **当前迁移与部署参照 [身份服务说明](../docs/partner-identities.md)**。正式库的 partners/security/writing 已完成，仅执行新增身份迁移一次。全新隔离数据库才按 schema → partners → security → writing → identity 顺序各初始化一次；测试夹具会自动初始化。运行 `node --test submissions/*.test.mjs` 验证当前代码。

身份迁移保留旧账号主键、投稿和归属，但需要重建旧 Google 约束，必须完整备份、离线演练、冻结及迁移后保留验证，禁止重复执行。使用新身份后不能直接回退到旧 Google-only Worker；受限回退说明及断言脚本见身份服务文档。合作工作台不含第三方脚本，登录短暂使用的 Google／Microsoft 令牌不入库。登录状态值单次使用；会话最长 7 天，最多 20 个同时存在的账号会话。每日任务清理过期会话、验证状态、访问计数，以及结束 30 天后的修订正文和历史副本；原投稿被清理后也清理合作账号中的投稿副本。未送审草稿保留到本人删除或联系维护者删除，账号删除也由维护者核实后处理。

Google 外部应用只请求基本身份权限时适用 Testing 限制的例外；本工作台仅请求 `openid email`，不依赖把每位合作伙伴加入 Google 测试名单，也不请求离线刷新令牌。参见 [Google 官方目标对象说明](https://support.google.com/cloud/answer/15549945?hl=en)。如果以后增加其他权限，要重新核对测试名单、发布和验证要求。基本登录权限不读取邮件/云盘；Google Workspace 账号仍可能受所属组织策略限制。Google 登录依赖读者可访问 Google；无法访问时保留普通/邮件投稿。

### 合作账号验收

- 未登录只能看到登录/申请说明；Google 登录后仍须申请并获批才能新建稿件。
- 维护者选择固定作者且只关联勾选的作品；可以之后补选历史作品。
- 检查两个合作账号不能互相读取草稿、改作者资料或编辑别人的作品。
- 作者送审后修改，待审内容更新；维护者停留在旧页面的保存、发表、未采用操作都应拒绝。
- 修订批准前公开内容保持原样；批准后保留作者、配图、原 ID 和额外字段，并更新时间。
- 暂停账号后其已有会话失效；发生开通中断时等待五分钟，可在合作伙伴页恢复申请后重试。
- `partners-fixture.mjs` 和 `partners.test.mjs` 是本地合成测试，不从 Worker 入口导入；部署包不包含 Node SQLite 或测试授权。

## 原有投稿验收

1. 未配置的网站表单必须显示“投稿服务准备中”，不能假装投稿成功。
2. 用手机和电脑各提交一篇测试稿；确认未审核时它不在诗歌目录里。
3. 保存状态链接，在另一浏览器中检查状态；确认链接不展示联系方式或正文。
4. 用非维护者邮箱访问审核 Worker，确认无法打开待审列表；检查预览地址也受保护。
5. 在审核页修改并发布测试稿；确认目录、阅读页和作者页能找到作品，重复点击不会产生第二首。
6. 提交后撤回另一篇测试稿；确认无法再发布；验证防刷失败、限流和网络错误提示。
7. 确认公开 `admin.html` 只跳转到受保护后台，未登录或非维护者无法操作 `/admin` 与其 API；浏览器页面及本地存储均无 GitHub Token。


## 账号安全加固（2026-10-03）

### 历史部署顺序（正式库已完成）

以下记录 2026-10-03 的已完成部署，**当前正式库不要重跑 security-schema.sql**。当时先执行安全增量迁移，然后部署审核 Worker 和公开 Worker；只新增表，不更改投稿、作者绑定或诗歌数据。两个配置新增 `BURST_LIMITER`，需要 Wrangler 4.36.0 或更高版本；账号计划保持 Free，不需要增加 Secret。当前身份迁移改用本文顶部链接的检查与发布步骤。

维护者旧版签名 Cookie 在部署后失效，需要重新通过 GitHub 登录。合作伙伴的已有随机会话继续有效。维护者 Cookie 8 小时、合作伙伴 Cookie 7 天；数据库只存凭证哈希，两类权限独立。`/security` 为维护者账号安全页，`/partner-security` 为合作账号安全页，两者能退出当前、其他或全部自己的会话。浏览器标签只存粗略类别，不能证明真实设备身份。

### 重要操作与限额

- 维护者发表、批准修订、作者绑定、恢复权限、批量数据保存及修改投稿接收设置，要求网站登录时间在最近 30 分钟内。编辑页提供在新标签页重新确认登录的入口，返回原页即可重试。该步骤重新验证 OAuth 登录，不保证 GitHub 每次要求输入密码或两步验证码。Cloudflare Access 模式的近期认证由其网关策略负责；当前正式站使用 GitHub 模式。
- 快速限额为每个 IP、每个 Worker 每分钟约 120 次，先于数据库和 GitHub 请求执行。平台计数按 Cloudflare 地点生效、最终一致；它减少数据库负载，不是全球精确配额，也不能保证阻止分布式攻击耗尽 Workers 请求额度。配置缺少绑定时使用 D1 计数作为后备。
- 已登录账号读取每小时 1200 次、写入每小时 120 次，账号限额独立于 IP；相同 IP 的已登录读取每小时 3600 次、写入每小时 300 次。普通投稿仍需 Turnstile 且保留每 IP 每小时 5 次、每天 15 次的投稿限制；查询另设每小时 1200 次，普通投稿/撤回接口尝试各每小时 120 次。
- `/security` 的“暂停接收新投稿”作用于匿名投稿和合作伙伴首次送审。已有稿件查询/撤回、草稿保存、已发表修订和维护者审核不受此开关影响。开关不删除任何稿件。

### 操作记录与维护

`security_audit` 统一记录登录、会话撤销、草稿修改、送审、作品/作者/漂流数据维护、发表和合作账号操作的账号标识、方法、对象路径标识、时间和 HTTP 结果；不复制正文、联系方式、请求参数、Cookie、IP 或密钥。批量保存的对象为对应数据文件，并不为每篇作品生成独立明细。记录保留 90 天，由审核 Worker 每日任务清理。历史 `partner_audit` 也按 90 天清理，新账号安全页展示部署后产生的统一记录。

写入前必须先保存尝试记录；无法记录时拒绝执行。若远程写入已成功而结果记录失败，保留“结果未确认”，不把已完成的发表谎报为失败。操作记录用于追查，不代替私密 D1 数据备份。

代码测试：`node --test submissions/security-ui.test.mjs submissions/security.test.mjs submissions/partners.test.mjs submissions/workers.test.mjs submissions/review-published.test.mjs`。本轮 54 项合成测试覆盖会话撤销、跨账号隔离、CSRF、近期登录、双入口暂停/恢复、跨 IP 账号限流、预数据库拦截、私密信息排除、审计故障与保留期，以及原有投稿/发表/修改流程。测试不等同于第三方渗透测试。

人工检查：分别进入安全页面查看当前会话；新增一次登录后退出其他会话，确认旧页无法继续访问；维护者可查看登录记录。正式环境不要为了测试随意发表、删除真实作品或暂停读者投稿。Google、GitHub、Cloudflare 的通行密钥/两步验证和恢复码，需要账号持有人自行设置。
