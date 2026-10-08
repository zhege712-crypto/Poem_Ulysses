# 合作账号与 Microsoft 登录（2026-10-08）

本轮为本地实现，尚未迁移正式 D1、部署 Worker 或发布静态页面。基线 `b1f5c38f2ea3b934d8dba561ec86fd81ac34e702`；实现分支 `feature/microsoft-partner-identities`。邮箱验证码登录不在本轮范围。

## 账号与权限

`partners.id` 始终是内部账号主键。申请状态、固定 `author_id`、`partner_works`、历史版本、`partner_poems`、修订、会话和操作记录继续关联这个 ID。登录入口不会开通合作权限，维护者的 GitHub 身份与审批规则独立保留。

`partner_identities` 保存 `id / partner_id / provider / issuer / subject / email / created_at`，对 `(provider, issuer, subject)` 设唯一约束。身份键不使用邮箱、名称或笔名。Google 签发者统一为 `https://accounts.google.com`；兼容 Google 文档允许的不带协议的 issuer，但仅在验证后归一化。Microsoft 的键是 `microsoft` + 个人账号租户 issuer + 应用的 pairwise `sub`。更换 Microsoft Client ID 会改变 pairwise subject；应保留应用注册并轮换同一应用的 Secret，不要把更换应用当作普通配置更新。

旧 `google_sub` 放宽为可空且保留旧值，仅作为迁移／受限回退依据；运行时完全通过身份表查询。新 Google 和 Microsoft 账号都不填这个旧字段。解绑旧 Google 身份会清除对应旧值，不能靠旧列再次接管原账号。旧 Google 身份一对一回填，所有旧 `partners.id`、旧账号字段和会话凭证哈希保留。

Microsoft 初期**仅支持个人账号**，例如 Outlook、Hotmail、Live 账号。使用 `consumers` 授权端点，并限制 `tid` 和 issuer 为 `9188040d-6c67-4c5b-b112-36a304b66dad`。工作／学校账号、组织租户中的个人来宾账号尚未支持；不会因为账号也有 Outlook 邮箱就授予同一身份或权限。扩展组织账号需要额外设计 issuer、租户及来宾边界并验证，不能只改成 `common`。

Microsoft 邮箱可能缺失、不可靠或变更；只作私密显示提示，空值不会阻止申请。Google 保留已验证 UserInfo 邮箱要求，并核对其 subject 与签名 ID token 一致。合作邮箱只提供给本人和维护者，公开作者资料不包含账号邮箱。相同邮箱的 Microsoft 首次登录会得到单独的新账号；原 Google 用户应先用 Google 登录，再显式绑定 Microsoft。

## OAuth 与身份关联

两个合作登录使用服务端授权码流程，基础 scope 均为 `openid email`。不调用 Microsoft Graph，不申请邮件、联系人、云盘、`offline_access` 或 `User.Read`，不存储或返回访问令牌／身份令牌／刷新令牌。Google 仍使用经过授权的 UserInfo 核对邮箱。

- 32 字节随机 state 与 Secure、HttpOnly、SameSite=Lax 的 `__Host-` Cookie 双向核对；数据库保存 state 哈希，最多有效 10 分钟。回调用 `DELETE … RETURNING` 原子消费；错误／取消也消费挑战，过期与重复回调被拒绝。
- 每个流程独立 nonce 和 PKCE S256 verifier。授权码只在服务端以 Secret + verifier 交换，回调地址固定，第三方请求限制超时且拒绝 HTTP 重定向。
- ID token 限定 RS256，固定官方 JWKS 地址；不信任令牌中的 `jku`、`x5u` 或任意 issuer URL。核对签名、issuer、audience／azp、subject、nonce、exp、iat、nbf；Microsoft 另核对个人租户和 v2 版本。每次取当前签名密钥，支持官方换钥；失败只影响当前提供商。
- 账号安全页的绑定／解绑发起接口必须是同源 POST，带既有 `X-Requested-With` 标记和有效账号会话，沿用账号／IP 限流和写入前审计。GET 回调承接已创建且绑定会话的挑战，不能自行创建关联操作。
- 第一步重新授权并核对用户选择的**确切原身份**；第二步验证待绑定身份。两步都核对原合作会话、内部账号和原身份仍有效。Microsoft 敏感步骤使用 `prompt=login`；Google 使用官方支持的 `select_account`，重新进行带 nonce 的授权，不保证每次强制输入密码或二次验证码。网站不处理第三方密码。
- 新身份已属于其他内部账号时拒绝自动合并。最多 8 个身份；可绑定同一提供商的不同账号。重复绑定本人已有身份是幂等确认。
- 解绑在事务内再次检查另一个身份的提供商已配置，阻止并发操作移除最后一个可用方式。提供商配置可用不等于网络永不故障；选择保留身份前应确认自己确实能登录。
- 绑定／解绑和撤销该账号全部会话、未完成的关联挑战、成功审计记录在同一 D1 batch 内完成。任何一步失败则回滚。成功后回登录页重新登录；旧会话不再可用，诗稿与审批保持原状。

Google 原回调 `/partner-auth/callback` 保持兼容。Microsoft 使用 `/partner-auth/microsoft/callback`。合作 API 不依赖任一提供商的 Client Secret，因此单一服务未配置或故障不会阻止另一入口和已有会话。匿名投稿 Worker 与合作 OAuth 独立。

## 由账号持有人完成 Microsoft 注册

在已有且允许注册应用的 Microsoft Entra 目录操作。Microsoft 当前注册指南列出目录／Application Developer 权限和 Azure 账号前提；如果你的账号不能进入注册页，或要求购买服务、绑卡开通套餐、扩大组织权限，请停在这里说明看到的限制。本项目不需要购买服务、增加域名或扩大 GitHub／Cloudflare 权限，不能保证每个个人 Microsoft 账号都能自行注册应用。

1. 进入 [Microsoft Entra 管理中心](https://entra.microsoft.com/) → Entra ID → App registrations → New registration。名称可填「Poem Ulysses」。Supported account types 选 **Personal accounts only（仅个人 Microsoft 账号）**；应用清单相应值为 `PersonalMicrosoftAccount`。
2. Authentication → Add a platform → **Web**，精确填写回调：

   `https://poem-submissions-review.zhege712-872.workers.dev/partner-auth/microsoft/callback`

   不选择 SPA；不使用 GitHub Pages 地址、通配符或其他回调。关闭 Implicit grant 的 Access tokens／ID tokens，关闭 Allow public client flows；本实现使用授权码在服务器取 ID token。
3. API permissions 若默认带 Microsoft Graph `User.Read`，删除该条；仅配置 OIDC `openid`、`email` 基础登录权限。不要添加 Mail、Contacts、Files、`offline_access`，也不要为本功能执行组织级管理员同意。
4. Overview 的 **Application (client) ID** 是公开配置，设置审核 Worker 的普通变量 `MICROSOFT_CLIENT_ID`，并同步 `submissions/wrangler.review.toml` 以便后续部署保留。不要使用 Object ID 或 Directory ID 代替。生产文件本轮未填占位值；示例文件提供注释项。
5. Certificates & secrets → New client secret。选择到期时间并自己记录续期提醒。**Value 是秘密，Secret ID 不能代替 Value**。只把 Value 输入 Cloudflare 对应审核 Worker → Settings → Variables and Secrets → Add → Secret，变量名 `MICROSOFT_CLIENT_SECRET`。也可使用本机交互命令：

   ```powershell
   npx wrangler@4.141.0 secret put MICROSOFT_CLIENT_SECRET --config submissions/wrangler.review.toml
   ```

   不把秘密放进聊天、截图、命令参数、仓库、网页或普通变量。保留现有 `SESSION_SECRET`、Google 与 GitHub 配置；不需要更换它们。新 Secret 生效前，Microsoft 入口保持暂未开放。
6. 应用主页填写 `https://zhege712-crypto.github.io/Poem_Ulysses/`，隐私说明填写本站 `privacy.html`。注册完整后由持有人用个人账号验证同意页面与回调；真实往返需要应用凭证及浏览器登录，目前尚未验证。

## 正式迁移：先冻结、完整导出、离线检查

本轮只增加 `identity-schema.sql`。**不要重新执行 `partners-schema.sql`、`security-schema.sql` 或 `writing-schema.sql`**。先在隔离副本演练；正式操作须配置完整且按项目发布流程安排。

离线工具要求 Node 24（使用内置 SQLite），只在内存读取导出的 SQL，输出通过状态、表数量与账号数量，不输出行内容、邮箱、subject 或摘要。备份含私稿及身份资料，必须保存于公开仓库外的受限目录，不能提交、上传为工件或发进聊天。

1. 记录当前两个 Worker 的版本及 D1 Time Travel 恢复书签、配置。安排短维护窗口，先冻结**两个 Worker 的数据库请求和每日清理**，等正在进行的写入完成；单独设置“暂停新投稿”不能冻结草稿、撤回、登录、审核和定时任务。`identity-maintenance.mjs` 是可选的无数据库维护入口，响应 503／Retry-After，scheduled 不执行；在已批准窗口内用现有配置部署到两个 Worker 即可冻结。GitHub Pages 阅读仍可用。

   ```powershell
   npx wrangler@4.141.0 deploy submissions/identity-maintenance.mjs --config submissions/wrangler.review.toml
   npx wrangler@4.141.0 deploy submissions/identity-maintenance.mjs --config submissions/wrangler.public.toml
   ```

2. 导出完整、带 schema 的正式数据库；下面路径是**仓库外**示例，先创建目录并限制访问：

   ```powershell
   npx wrangler@4.141.0 d1 export poem-submissions --remote --config submissions/wrangler.review.toml --output D:/poem_ulysses_web/private-backups/identities-before.sql
   node submissions/identity-migrate.mjs check D:/poem_ulysses_web/private-backups/identities-before.sql
   ```

   preflight 检查基础表、旧 Google NOT NULL 结构、迁移未执行、完整性、外键、Google 标识非空及未知 partners 索引／触发器／可能级联改写的外键。工具在事务内实际执行迁移，比较**每个旧业务表全部原列的逐行摘要及行数**，包含正文、历史、私密写作快照和安全记录；另核对身份回填、旧会话关联和外键。仅保留检查通过才继续，不能只看账号数量。
3. 用固定文件一次执行；文件包含迁移标记与断言，重复或不兼容执行会失败。通过 D1 的 SQL 文件导入事务执行，不能逐条手工粘贴或拆成多次请求；先延迟外键，复制原账号、重建同名父表，再回填身份和会话。不会重命名旧父表而改变孩子表的引用。

   ```powershell
   npx wrangler@4.141.0 d1 execute poem-submissions --remote --config submissions/wrangler.review.toml --file submissions/identity-schema.sql
   npx wrangler@4.141.0 d1 export poem-submissions --remote --config submissions/wrangler.review.toml --output D:/poem_ulysses_web/private-backups/identities-after.sql
   node submissions/identity-migrate.mjs verify D:/poem_ulysses_web/private-backups/identities-before.sql D:/poem_ulysses_web/private-backups/identities-after.sql
   ```

4. 保持冻结直到保留验证通过。然后部署审核 Worker，恢复公开 Worker，最后按既有 GitHub Pages 流程发布隐私说明等静态页。恢复两个 Worker 的正常入口也恢复既有定时任务。核对 Google、GitHub、Microsoft 入口配置；使用授权的测试账号做登录／关联验收，不读私稿、不发表或删除真实诗作。

   ```powershell
   npx wrangler@4.141.0 deploy --config submissions/wrangler.review.toml
   npx wrangler@4.141.0 deploy --config submissions/wrangler.public.toml
   ```

5. `partner_identity_legacy_backup` 是私密旧账号快照，仅用于冻结窗口的保留／回退检查。验证、验收和备份恢复准备完成后，由维护者记录确认并删除这张临时快照；保留 `partner_identity_migrations` 防重标记。备份按既有私密备份规则保留，不无限增加副本。

## 回退与身份恢复

迁移请求失败时先保持冻结、检查原结构及迁移标记，不要重复运行旧初始化文件。断言失败的 SQL 文件事务应回滚；若远端状态不明确，重新导出并核对，不能猜测已经成功。

`identity-rollback.sql` 仅供**冻结窗口内、尚未使用新身份功能**的紧急回退：强制要求全部旧账号与迁移快照逐字段一致、只有完整的旧 Google 回填身份、没有未完成的新挑战且外键通过。回退恢复 Google NOT NULL 表和旧会话列，保留其他表。先在迁移后的离线副本验证，再由运维一次执行该文件并部署记录的旧 Worker 版本。任何断言失败都禁止强行修改脚本绕过。

开放 Microsoft 或发生绑定、解绑、新账号、账号字段修改后，**不能直接回滚到旧 Worker**：旧代码不能处理多身份和 Microsoft 账号，会重新依赖旧 Google 列。优先前向修复；必要时关闭 Microsoft 新登录入口，保留当前身份结构及其他入口。若必须整体恢复，先冻结、另存最新完整备份，再由维护者明确接受恢复书签之后所有服务写入的丢失，按 D1 Time Travel 流程恢复到准确书签；恢复可能也撤销这段时间的投稿／撤回，不能作为随手回退。

账号恢复顺序：仍有可用绑定身份时，以该身份登录后走正常双验证绑定；提供商配置故障先修复原注册或轮换同一应用的 Secret。所有身份都丢失时，由维护者根据原审批、固定作者和历史合作证据独立核实本人，邮箱、笔名或公开作品知识单独不足。无自动恢复／自动合并 API。经明确批准的运维恢复应保留原 `partners.id` 和全部归属，在冻结写入及备份后验证新身份的控制权，再以受约束事务调整身份关联、撤销受影响双方会话／挑战并记录审计。新身份已关联有稿件／审批的其他账号时停止并人工处理，不复制权限或迁移私稿。不得索取密码、Secret 或私密查询链接。

## 本地验证与界面

```powershell
node --test submissions/*.test.mjs
npx wrangler@4.141.0 deploy --dry-run --config submissions/wrangler.review.toml --outdir ../.wrangler/identity-bundle
node submissions/identity-preview.mjs 8777 .wrangler/identity-bundle/review.js
# 在另一个终端，用已安装的 Playwright 模块运行：
node submissions/identity-browser-check.mjs <Playwright模块绝对路径> http://127.0.0.1:8777
```

本地服务只监听 127.0.0.1、只用内存合成账号；测试／维护入口不由正常 Worker 导入。测试覆盖旧数据、Google 继续登录、Microsoft 无邮箱新建、同账号双验证绑定、跨账号冲突、同邮箱不合并、state／nonce／签名／issuer／audience／期限／个人租户、取消／过期／重放、Origin、撤销会话、并发最后身份保护、暂停与故障隔离、审计及事务回滚。原有匿名投稿、审批、写作信息及 GitHub 维护权限测试同时运行。

登录页提供两个明确入口，未配置入口不可点击并说明普通投稿仍可用。账号安全页扩展已有页面，使用既有纸色／墨色／陶色、三主题和键盘焦点，包含身份列表、原身份选择、绑定／解绑、局部加载错误和重试；身份读取失败不会禁用独立的会话功能。界面验收见 [设计记录](design/partner-identities-2026-10-08.md)。本地签名和隔离测试不代替真实提供商端到端登录；配置后的真实 Google／Microsoft 登录与原身份重新授权仍需持有人完成。

## 官方资料（2026-10-08 核对）

- [Microsoft 应用注册与支持账号类型](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app)
- [Microsoft 授权码、PKCE 和 Web 回调](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow)
- [Microsoft ID token 声明、邮箱限制和 pairwise subject](https://learn.microsoft.com/en-us/entra/identity-platform/id-token-claims-reference)
- [个人 Microsoft OIDC discovery](https://login.microsoftonline.com/consumers/v2.0/.well-known/openid-configuration)
- [Google OIDC](https://developers.google.com/identity/openid-connect/openid-connect)
- [D1 外键与延迟检查](https://developers.cloudflare.com/d1/sql-api/sql-statements/)
- [D1 数据导出／SQL 导入](https://developers.cloudflare.com/d1/best-practices/import-export-data/)
