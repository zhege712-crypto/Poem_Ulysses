import { MD3_WORKER_CSS } from './md3-styles.mjs';
import { WRITING_SCRIPT } from './writing-ui.mjs';
export const ADMIN_HTML = String.raw`﻿<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light dark">
<title>诗歌漂流 · 管理后台</title>
<meta name="robots" content="noindex, nofollow">
<style>
:root {
  --paper: #F7F5F0;
  --paper-dark: #EDE9E2;
  --ink: #2C2A28;
  --ink-light: #5A554E;
  --ink-faded: #99948D;
  --gold: #D4B896;
  --gold-light: #E8E2D8;
  --clay: #B85C3A;
  --font-serif: Georgia, 'Noto Serif SC', serif;
  --font-sans: 'Noto Sans SC', system-ui, sans-serif;
  --font-mono: ui-monospace, monospace;
}
* { box-sizing: border-box; }
::selection { background: var(--gold); color: #fff; }
body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  font-weight: 300;
  margin: 0;
  padding: 40px 20px 100px;
  transition: background 0.3s, color 0.3s;
}
.wrap { max-width: 760px; margin: 0 auto; }
h1 {
  font-family: var(--font-serif);
  font-weight: 300;
  font-size: 1.8rem;
  letter-spacing: 0.04em;
  margin-bottom: 4px;
}
.sub {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--ink-faded);
  margin-bottom: 24px;
}
.warn-box {
  background: rgba(184, 92, 58, 0.06);
  border-left: 2px solid var(--clay);
  padding: 14px 18px;
  font-size: 0.8rem;
  color: var(--ink-light);
  margin-bottom: 24px;
  line-height: 1.7;
}

/* ===== Tab 导航 ===== */
.tab-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 22px;
  border-bottom: 1px solid var(--gold-light);
  padding-bottom: 0;
  flex-wrap: wrap;
}
.tab-bar button {
  margin: 0;
  padding: 10px 22px;
  border: none;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--ink-faded);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: color 0.25s, border-color 0.25s;
}
.tab-bar button:hover { color: var(--ink); }
.tab-bar button.active {
  color: var(--ink);
  border-bottom-color: var(--gold);
}
.tab-bar button .tb-count {
  font-size: 0.5rem;
  color: var(--clay);
  margin-left: 4px;
}

/* ===== 视图切换 ===== */
.view { display: none; }
.view.active { display: block; }
.view-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.view-head h2 {
  font-family: var(--font-serif);
  font-weight: 300;
  font-size: 1.1rem;
  letter-spacing: 0.04em;
  margin: 0;
}
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  color: var(--ink);
  background: transparent;
  border: 1px solid var(--gold-light);
  border-radius: 999px;
  padding: 6px 14px;
  margin: 0;
  cursor: pointer;
  transition: background 0.25s, color 0.25s, border-color 0.25s;
}
.back-btn:hover { background: var(--gold-light); color: var(--ink); border-color: var(--gold); }
.back-btn svg { width: 13px; height: 13px; stroke: currentColor; fill: none; stroke-width: 1.4; }

.panel {
  background: var(--paper-dark);
  padding: 24px 28px;
  margin-bottom: 24px;
  border: 1px solid var(--gold-light);
}
label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.55rem;
  font-weight: 300;
  color: var(--ink-faded);
  margin: 14px 0 4px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
input[type=text], input[type=password], input[type=date], input[type=number], textarea, select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--gold-light);
  background: var(--paper);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--ink);
  border-radius: 8px;
  transition: border-color 0.3s;
}
input:focus, textarea:focus, select:focus { outline: none; border-color: var(--gold); }
textarea { min-height: 140px; resize: vertical; line-height: 1.7; }
input[type=file] { font-family: var(--font-mono); font-size: 0.7rem; }
input[type=checkbox] { width: auto; }
.row { display: flex; gap: 14px; flex-wrap: wrap; }
.row > div { flex: 1; min-width: 120px; }
.date-group { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.date-group input[type=text] { flex: 1; min-width: 120px; }
.btn-sm {
  padding: 4px 12px;
  font-size: 0.55rem;
  border: 1px solid var(--gold-light);
  background: transparent;
  cursor: pointer;
  font-family: var(--font-mono);
  color: var(--ink-faded);
  border-radius: 999px;
  transition: background 0.2s, border-color 0.2s;
}
.btn-sm:hover { background: var(--gold-light); border-color: var(--gold); }
button {
  margin-top: 18px;
  padding: 11px 24px;
  border: none;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 300;
  letter-spacing: 0.06em;
  background: var(--ink);
  color: var(--paper);
  border-radius: 8px;
  transition: background 0.25s;
}
button:hover { background: var(--clay); }
button:disabled { background: var(--ink-faded); cursor: not-allowed; }
button.ghost {
  background: transparent;
  color: var(--ink-light);
  border: 1px solid var(--gold-light);
  margin-left: 10px;
}
button.ghost:hover { background: var(--gold-light); color: var(--ink); }
button.danger {
  background: transparent;
  color: var(--clay);
  border: 1px solid var(--clay);
}
button.danger:hover { background: var(--clay); color: var(--paper); }
.btn-add {
  background: transparent;
  color: var(--ink-light);
  border: 1px dashed var(--gold);
  border-radius: 999px;
  width: 100%;
  padding: 9px;
  font-size: 0.62rem;
  letter-spacing: 0.08em;
}
.btn-add:hover { background: var(--gold-light); color: var(--ink); border-style: solid; }
.hint {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--ink-faded);
  margin-top: 6px;
  line-height: 1.6;
}
.status {
  margin-top: 14px;
  padding: 10px 14px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  display: none;
}
.status.show { display: block; }
.status.ok { background: #e6f2e8; color: #2b6b3a; }
.status.err { background: #f7e6e6; color: var(--clay); }
.status.loading { background: var(--gold-light); color: var(--ink-light); }

/* ===== 列表 ===== */
.group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 2px;
  border-bottom: 1px solid var(--gold-light);
  cursor: pointer;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1rem;
  color: var(--ink);
}
.group-head .tri { font-size: 0.55rem; color: var(--ink-faded); transition: transform 0.25s; font-family: var(--font-mono); }
.group-head.collapsed .tri { transform: rotate(-90deg); }
.group-head .g-count {
  font-family: var(--font-mono);
  font-size: 0.52rem;
  color: var(--ink-faded);
  border: 1px solid var(--gold-light);
  border-radius: 999px;
  padding: 1px 10px;
}
.group-body { padding-left: 2px; }
.manage-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--gold-light);
}
.manage-item .mi-info { font-size: 0.88rem; }
.manage-item .mi-date {
  font-family: var(--font-mono);
  font-size: 0.52rem;
  color: var(--ink-faded);
  display: block;
  margin-top: 2px;
}
.manage-item .mi-actions { display: flex; gap: 6px; flex-shrink: 0; }
.manage-item .mi-actions button {
  margin: 0;
  padding: 6px 14px;
  font-size: 0.58rem;
  background: transparent;
  border: 1px solid var(--gold-light);
  color: var(--ink-faded);
}
.manage-item .mi-actions button:hover { background: var(--gold-light); color: var(--ink); }
.manage-item .mi-actions button.danger { color: var(--clay); border-color: var(--clay); }
.manage-item .mi-actions button.danger:hover { background: var(--clay); color: var(--paper); }
.mi-coord {
  font-family: var(--font-mono);
  font-size: 0.5rem;
  color: var(--gold);
  margin-top: 2px;
}
.mi-tag {
  font-family: var(--font-mono);
  font-size: 0.5rem;
  color: var(--clay);
  border: 1px solid var(--gold-light);
  border-radius: 999px;
  padding: 0 8px;
  margin-left: 6px;
}
.acc-row { cursor: pointer; }
.acc-row .mi-toggle {
  margin: 0;
  padding: 0;
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--gold-light);
  background: transparent;
  color: var(--ink-light);
  border-radius: 50%;
  cursor: pointer;
  font-size: 0.7rem;
  transition: background 0.25s, color 0.25s, transform 0.25s;
  flex-shrink: 0;
}
.acc-row .mi-toggle:hover { background: var(--gold-light); color: var(--ink); }
.acc-row .mi-toggle.open { transform: rotate(90deg); }
.acc-panel {
  display: none;
  background: var(--paper);
  border: 1px solid var(--gold-light);
  border-radius: 8px;
  margin: 6px 0 12px;
  padding: 12px 14px;
}
.acc-panel.open { display: block; }
.acc-panel .ap-title {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  color: var(--ink-light);
  margin-bottom: 8px;
  text-transform: uppercase;
}
.acc-sub-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 8px 2px;
  border-bottom: 1px solid var(--gold-light);
  font-size: 0.82rem;
}
.acc-sub-item:last-child { border-bottom: none; }
.acc-sub-item .asi-title { color: var(--ink); }
.acc-sub-item .asi-meta {
  font-family: var(--font-mono);
  font-size: 0.5rem;
  color: var(--ink-faded);
  margin-top: 2px;
}
.acc-sub-item .asi-actions { display: flex; gap: 6px; }
.acc-sub-item .asi-actions button {
  margin: 0;
  padding: 3px 10px;
  font-size: 0.52rem;
  background: transparent;
  color: var(--ink-faded);
  border: 1px solid var(--gold-light);
  border-radius: 999px;
}
.acc-sub-item .asi-actions button:hover { background: var(--gold-light); color: var(--ink); }
.acc-empty { font-family: var(--font-mono); font-size: 0.6rem; color: var(--ink-faded); padding: 8px 0; }

/* ===== 编辑视图 ===== */
.edit-form .panel { padding: 20px 24px; }
.edit-form .form-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  margin-bottom: 4px;
}
.edit-form .form-sub {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  color: var(--ink-faded);
  margin-bottom: 6px;
}
.img-manage { display: flex; flex-direction: column; gap: 8px; }
.img-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px solid var(--gold-light);
}
.img-row img {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid var(--gold-light);
}
.img-row .img-name { flex: 1; font-family: var(--font-mono); font-size: 0.55rem; color: var(--ink-light); word-break: break-all; }
.img-row button { margin: 0; padding: 4px 12px; font-size: 0.55rem; }

/* ===== 主题栏 ===== */
.side-theme {
  position: fixed;
  right: 28px;
  bottom: 100px;
  z-index: 100000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: color-mix(in srgb, var(--paper) 74%, transparent);
  backdrop-filter: blur(18px) saturate(170%);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  padding: 10px 8px;
  border-radius: 24px;
  border: 1px solid var(--gold-light);
}
.side-theme .theme-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: background 0.25s, transform 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.side-theme .theme-btn svg { width: 18px; height: 18px; stroke: var(--ink-light); stroke-width: 1.2; fill: none; transition: stroke 0.25s; }
.side-theme .theme-btn:hover { background: var(--gold-light); transform: scale(1.05); }
.side-theme .theme-btn.active { background: var(--ink); box-shadow: 0 0 0 1.5px var(--gold); }
.side-theme .theme-btn.active svg { stroke: var(--paper); }
.side-theme .theme-btn:focus-visible { outline: 2px solid var(--clay); outline-offset: 3px; }
.side-theme .line { width: 1.5px; height: 10px; background: var(--gold-light); border-radius: 1px; }
@media (max-width: 820px) { .side-theme { right: 16px; bottom: 80px; } }

@media (max-width: 640px) {
  .tab-bar button { padding: 10px 14px; font-size: 0.6rem; }
  .view-head { flex-wrap: wrap; }
}

${MD3_WORKER_CSS}
</style>
</head>
<body>

<div class="content-wrapper">
  <div class="wrap">
    <h1>诗歌漂流 · 管理后台</h1>
    <div class="sub"><a href="/">投稿审核</a> · <a href="/poems">作品管理</a> · <a href="/collaborators">合作伙伴</a> · <a href="/revisions">作品修订</a> · <a href="/security">账号安全</a> · <a href="/auth/login?return=/security" target="_blank" rel="noopener">重新确认登录</a> · 仅维护者</div>
    <div class="warn-box">这里与投稿审核共用账号登录。保存会更新 GitHub 仓库；请核对内容后再操作。配图上传会立即写入公开仓库，移除配图或删除诗歌不会删除图片文件。</div>

    <div class="tab-bar" id="tab-bar">
      <button data-tab="poems" class="active">诗歌</button>
      <button data-tab="authors">作者</button>
      <button data-tab="logs">漂流日志</button>
    </div>

    <!-- ===== 诗歌 ===== -->
    <div class="view active" id="view-poems">
      <div class="view-head" id="poems-list-head">
        <h2>诗歌列表</h2>
      </div>
      <div id="poem-list"><div class="hint">加载中…</div></div>
      <button class="btn-add" id="poem-new-btn" type="button">+ 发布新诗</button>
      <div class="status" id="poem-status"></div>

      <div id="poem-edit" class="edit-form" style="display:none;">
        <div class="view-head">
          <button class="back-btn" id="poem-edit-back" type="button">
            <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg> 返回
          </button>
          <h2 id="poem-edit-title">编辑诗</h2>
        </div>
        <div class="panel">
          <div class="form-title" id="pe-title-display">—</div>
          <div class="form-sub" id="pe-id-display"></div>
          <input type="hidden" id="pe-id">
          <label>标题</label>
          <input type="text" id="pe-title">
          <div class="row">
            <div>
              <label>日期</label>
              <div class="date-group">
                <input type="text" id="pe-date">
                <button type="button" class="btn-sm" data-target="pe-date" data-precision="year">年</button>
                <button type="button" class="btn-sm" data-target="pe-date" data-precision="month">月</button>
                <button type="button" class="btn-sm" data-target="pe-date" data-precision="day">日</button>
              </div>
            </div>
            <div><label>作者</label><input type="text" id="pe-author" list="author-id-list"></div>
          </div>
          <label>序列</label>
          <input type="text" id="pe-series" placeholder="例如：天一篇" list="series-list">
          <datalist id="series-list"></datalist>
          <label>子分类</label>
          <input type="text" id="pe-subseries" placeholder="例如：现代诗" list="subseries-list">
          <datalist id="subseries-list"></datalist>
          <div id="writing-host"></div>
          <label>正文</label>
          <textarea id="pe-content"></textarea>
          <label>配图</label>
          <div class="img-manage" id="pe-images"></div>
          <input type="file" id="pe-image" accept="image/*" multiple>
          <div class="row">
            <button id="pe-save" type="button">保存诗</button>
            <button id="pe-cancel" class="ghost" type="button">取消</button>
          </div>
          <div class="status" id="pe-status"></div>
        </div>
      </div>
    </div>

    <!-- ===== 作者 ===== -->
    <div class="view" id="view-authors">
      <div class="view-head">
        <h2>作者（同志们）</h2>
      </div>
      <div id="author-list"><div class="hint">加载中…</div></div>
      <button class="btn-add" id="author-new-btn" type="button">+ 新建作者</button>
      <div class="status" id="author-status"></div>

      <div id="author-edit" class="edit-form" style="display:none;">
        <div class="view-head">
          <button class="back-btn" id="author-edit-back" type="button">
            <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg> 返回
          </button>
          <h2 id="author-edit-title">编辑作者</h2>
        </div>
        <div class="panel">
          <label>署名 ID</label>
          <input type="text" id="ae-id" placeholder="英文短横线，如 hanmei">
          <label>展示名</label>
          <input type="text" id="ae-name" placeholder="如：寒梅">
          <label>别名（多个用顿号/逗号分隔）</label>
          <input type="text" id="ae-aliases" placeholder="如：寒梅、hanmei">
          <label>简介</label>
          <textarea id="ae-bio" placeholder="这位作者的一句话题记"></textarea>
          <label>诗风标签（多个用顿号/逗号分隔）</label>
          <input type="text" id="ae-tags" placeholder="如：山水、咏怀">
          <label>主页链接</label>
          <input type="text" id="ae-link" placeholder="https://…（可选）">
          <div class="row">
            <button id="ae-save" type="button">保存作者</button>
            <button id="ae-cancel" class="ghost" type="button">取消</button>
          </div>
          <div class="status" id="ae-status"></div>
        </div>
      </div>
    </div>

    <!-- ===== 漂流日志 ===== -->
    <div class="view" id="view-logs">
      <div class="view-head">
        <h2>漂流日志</h2>
      </div>
      <div id="log-list"><div class="hint">加载中…</div></div>
      <button class="btn-add" id="log-new-btn" type="button">+ 新增漂流日志</button>
      <div class="status" id="log-status"></div>

      <div id="log-edit" class="edit-form" style="display:none;">
        <div class="view-head">
          <button class="back-btn" id="log-edit-back" type="button">
            <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg> 返回
          </button>
          <h2 id="log-edit-title">编辑漂流日志</h2>
        </div>
        <div class="panel">
          <label>地点名</label>
          <input type="text" id="le-place" placeholder="如：天一湖畔">          <div class="row">
            <div><label>纬度 lat</label><input type="text" id="le-lat"></div>
            <div><label>经度 lng</label><input type="text" id="le-lng"></div>
          </div>
          <label>到达日期</label>
          <div class="date-group">
            <input type="text" id="le-date">
            <button type="button" class="btn-sm" data-target="le-date" data-precision="year">年</button>
            <button type="button" class="btn-sm" data-target="le-date" data-precision="month">月</button>
            <button type="button" class="btn-sm" data-target="le-date" data-precision="day">日</button>
          </div>
          <label>日志文字（地图面板引用）</label>
          <textarea id="le-text" placeholder="一句话，如：纸舟从这一池秋水启程。"></textarea>
          <label style="display:flex; align-items:center; gap:8px; text-transform:none; font-size:0.75rem; color:var(--ink-light);">
            <input type="checkbox" id="le-link" style="width:auto;"> 连线到下一个地点（行迹）
          </label>
          <div class="hint">勾选后，此地点与下一个地点之间会在地图上绘制行迹线。</div>
          <label>关联诗（poemId，可从诗歌列表选）</label>
          <div class="row">
            <div><input type="text" id="le-poemid" list="poem-id-list" placeholder="点击右侧查找"><datalist id="poem-id-list"></datalist></div>
            <div style="flex:0 0 auto;"><button class="btn-sm" id="le-poem-pick" type="button" style="margin-top:6px;">选诗</button></div>
          </div>
          <div class="hint" id="le-poem-info"></div>
          <label>关联作者（authorId）</label>
          <input type="text" id="le-authorid" list="author-id-list">
          <div class="hint">地点坐标请填写上方的纬度和经度（WGS84）。</div>
          <div class="row">
            <button id="le-save" type="button">保存地点</button>
            <button id="le-cancel" class="ghost" type="button">取消</button>
          </div>
          <div class="status" id="le-status"></div>
        </div>
      </div>
    </div>

  </div>
</div>

<div class="side-theme" id="theme-side">
  <button class="theme-btn" data-theme="light" aria-label="日间模式"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg></button>
  <div class="line"></div>
  <button class="theme-btn" data-theme="dark" aria-label="夜间模式" type="button"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20z"/></svg></button>
  <div class="line"></div>
  <button class="theme-btn" data-theme="eye-care" aria-label="护眼模式" type="button"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
</div>

<script>
${WRITING_SCRIPT}
// ===== 通用 =====
function setStatus(el, text, type) {
  el.textContent = text;
  el.className = 'status show ' + (type || '');
}
function clearStatus(el) { el.className = 'status'; el.textContent = ''; }
function escapeHtml(s) { var d = document.createElement('div'); d.textContent = String(s == null ? '' : s); return d.innerHTML; }
// WGS84 ↔ GCJ02（高德火星坐标）
function wgs84ToGcj02(lng, lat) {
  var a = 6378245.0, ee = 0.00669342162296594323;
  function outOfChina(l, t) { return l < 72.004 || l > 137.8347 || t < 0.8293 || t > 55.8271; }
  function tlat(x, y) {
    var r = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
    return r;
  }
  function tlng(x, y) {
    var r = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
    return r;
  }
  if (outOfChina(lng, lat)) return [lng, lat];
  var dLat = tlat(lng - 105.0, lat - 35.0);
  var dLng = tlng(lng - 105.0, lat - 35.0);
  var radLat = lat / 180.0 * Math.PI;
  var magic = Math.sin(radLat);
  magic = 1 - ee * magic * magic;
  var sqrtMagic = Math.sqrt(magic);
  dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
  dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
  return [lng + dLng, lat + dLat];
}
function gcj02ToWgs84(lng, lat) {
  var a = 6378245.0, ee = 0.00669342162296594323;
  function outOfChina(l, t) { return l < 72.004 || l > 137.8347 || t < 0.8293 || t > 55.8271; }
  function tlat(x, y) {
    var r = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
    return r;
  }
  function tlng(x, y) {
    var r = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    r += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
    r += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
    r += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
    return r;
  }
  if (outOfChina(lng, lat)) return [lng, lat];
  var dLat = tlat(lng - 105.0, lat - 35.0);
  var dLng = tlng(lng - 105.0, lat - 35.0);
  var radLat = lat / 180.0 * Math.PI;
  var magic = Math.sin(radLat);
  magic = 1 - ee * magic * magic;
  var sqrtMagic = Math.sqrt(magic);
  dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
  dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
  var mgLat = lat + dLat, mgLng = lng + dLng;
  return [lng * 2 - mgLng, lat * 2 - mgLat];
}
function fileName(name) {
  var match = /^data\/(poems|authors|logs)\.json$/.exec(name);
  if (!match) throw new Error('文件名称无效');
  return match[1];
}
function haveCreds() { return true; }
async function workerFile(name, method, payload) {
  var options = { method: method || 'GET', credentials: 'same-origin', headers: {} };
  if (payload) { options.headers['Content-Type'] = 'application/json'; options.headers['X-Requested-With'] = 'poem-review'; options.body = JSON.stringify(payload); }
  var response = await fetch('/api/admin/files/' + fileName(name), options);
  var result = await response.json();
  if (!response.ok) throw new Error(result.error || '请求失败（HTTP ' + response.status + '）');
  return result;
}
async function readLocal(name) {
  return (await workerFile(name)).data;
}
async function readFromGitHub(name) {
  return workerFile(name);
}
async function writeToGitHub(name, data, sha, message) {
  return workerFile(name, 'PUT', { sha: sha, data: data, message: message });
}

// 日期填充
function fillDate(id, p) {
  var now = new Date();
  var y = now.getFullYear(), m = String(now.getMonth() + 1).padStart(2, '0'), d = String(now.getDate()).padStart(2, '0');
  document.getElementById(id).value = p === 'year' ? y : p === 'month' ? y + '-' + m : y + '-' + m + '-' + d;
}
document.querySelectorAll('.btn-sm').forEach(function(b) {
  b.addEventListener('click', function(e) {
    e.preventDefault();
    fillDate(this.dataset.target, this.dataset.precision);
  });
});

// ===== Tab 导航与返回链 =====
var navStack = [];          // 存储进入编辑视图前的来源 {tab, scrollId}
var currentTab = 'poems';
var publicSiteUrl = __PUBLIC_SITE_URL__;

function showTab(tab) {
  currentTab = tab;
  document.querySelectorAll('#tab-bar button').forEach(function(b) {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  document.querySelectorAll('.view').forEach(function(v) { v.classList.remove('active'); });
  document.getElementById('view-' + tab).classList.add('active');
  // 隐藏各编辑子视图，回到列表
  document.querySelectorAll('.edit-form').forEach(function(f) { f.style.display = 'none'; });
  document.querySelectorAll('.view .view-head').forEach(function(h) { h.style.display = 'flex'; });
  document.getElementById('poems-list-head').style.display = 'flex';
  if (tab === 'poems') loadPoemList().catch(function(e) { setPoemStatus(e.message, 'err'); });
  if (tab === 'authors') loadAuthorList().catch(function(e) { setAuthorStatus(e.message, 'err'); });
  if (tab === 'logs') loadLogList().catch(function(e) { setLogStatus(e.message, 'err'); });
}
document.getElementById('tab-bar').addEventListener('click', function(e) {
  var btn = e.target.closest('button');
  if (!btn) return;
  var tab = btn.dataset.tab;
  navStack = [];
  showTab(tab);
});

function pushNav(returnTab, scrollId) {
  navStack.push({ tab: returnTab, scrollId: scrollId || null });
}
function goBack(elm) {
  if (elm && elm.closest) {
    var ev = elm.closest('.view');
  }
  var from = navStack.pop();
  if (from) showTab(from.tab);
  else showTab(currentTab);
  if (from && from.scrollId) {
    setTimeout(function() {
      var node = document.getElementById(from.scrollId);
      if (node) node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }
}

// ===== 主题 =====
(function() {
  var btns = document.querySelectorAll('#theme-side .theme-btn');
  function isNight() { var h = new Date().getHours(); return h >= 19 || h < 6; }
  function applyTheme(theme) {
    if (theme === 'light') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    btns.forEach(function(b) { b.classList.toggle('active', b.dataset.theme === theme); });
  }
  var saved = localStorage.getItem('theme');
  var initial = (saved && ['light','dark','eye-care'].indexOf(saved) !== -1) ? saved : (isNight() ? 'dark' : 'light');
  applyTheme(initial);
  btns.forEach(function(b) { b.addEventListener('click', function() { applyTheme(this.dataset.theme); }); });
  var style = document.createElement('style');
  style.textContent =
    '[data-theme="dark"] { --paper: #1E1E1C; --paper-dark: #2A2A27; --ink: #ECECE5; --ink-light: #C4C4BE; --ink-faded: #8A8A85; --gold: #D4A373; --gold-light: #4A4A45; --clay: #E55A5F; } ' +
    '[data-theme="eye-care"] { --paper: #ECF3E5; --paper-dark: #DEE8D4; --ink: #3A4632; --ink-light: #5C6A4F; --ink-faded: #82906F; --gold: #BDA26C; --gold-light: #C6D3B4; --clay: #B2674F; } ' +
    '[data-theme="dark"] .side-theme, [data-theme="eye-care"] .side-theme { background: color-mix(in srgb, var(--paper) 74%, transparent); border-color: var(--gold-light); }';
  document.head.appendChild(style);
})();

// ===== 诗歌列表 =====
var poemsCache = [];
function setPoemStatus(text, type) { setStatus(document.getElementById('poem-status'), text, type); }
function setAuthorStatus(text, type) { setStatus(document.getElementById('author-status'), text, type); }
function setLogStatus(text, type) { setStatus(document.getElementById('log-status'), text, type); }

async function loadPoemList() {
  var listEl = document.getElementById('poem-list');
  var poems = await readLocal('data/poems.json');
  poemsCache = poems;
  if (!poems.length) { listEl.innerHTML = '<div class="hint">还没有诗，点下方「发布新诗」。</div>'; return; }
  // 目录顺序（系列首次出现顺序 → 系列内日期降序，与目录/阅读页一致）
  var seriesOrder = [], seen = {};
  poems.forEach(function(p) {
    var s = p.series || '未分类';
    if (!seen[s]) { seen[s] = 1; seriesOrder.push(s); }
  });
  function getDateWeight(d) {
    if (!d || d.trim() === '') return -1;
    var parts = d.trim().split('-');
    var w = 0;
    if (parts[0]) w += 10000;
    if (parts[1]) w += 100;
    if (parts[2]) w += 1;
    return w;
  }
  poems.sort(function(a, b) {
    var sa = a.series || '未分类', sb = b.series || '未分类';
    var ia = seriesOrder.indexOf(sa), ib = seriesOrder.indexOf(sb);
    if (ia !== ib) return ia - ib;
    var wa = getDateWeight(a.date), wb = getDateWeight(b.date);
    if (wa !== wb) return wb - wa;
    return (a.date || '').localeCompare(b.date || '');
  });
  var groups = Object.create(null), order = [];
  poems.forEach(function(p) {
    var s = p.series || '未分类';
    if (!groups[s]) { groups[s] = []; order.push(s); }
    groups[s].push(p);
  });
  var html = '';
  order.forEach(function(series) {
    var list = groups[series];
    html += '<div class="group-head" data-series="' + escapeHtml(series) + '"><span class="tri">▾</span>' + escapeHtml(series) + '<span class="g-count">' + list.length + '</span></div>';
    html += '<div class="group-body">';
    list.forEach(function(p) {
      html +=
        '<div class="manage-item" id="poem-' + p.id + '">' +
          '<div class="mi-info">' + escapeHtml(p.title) +
            '<span class="mi-date">' + escapeHtml(p.date) + (p.author ? ' · ' + escapeHtml(p.author) : '') + (p.subseries ? ' <span class="mi-tag">' + escapeHtml(p.subseries) + '</span>' : '') + '</span>' +
          '</div>' +
          '<div class="mi-actions">' +
            '<button class="mi-edit-poem" data-id="' + p.id + '">编辑</button>' +
            '<button class="mi-del-poem danger" data-id="' + p.id + '">删除</button>' +
          '</div>' +
        '</div>';
    });
    html += '</div>';
  });
  listEl.innerHTML = html;

  // 系列折叠
  listEl.querySelectorAll('.group-head').forEach(function(head) {
    head.addEventListener('click', function() {
      head.classList.toggle('collapsed');
      var body = head.nextElementSibling;
      body.style.display = body.style.display === 'none' ? 'block' : 'none';
    });
  });
  // 编辑 / 删除
  listEl.querySelectorAll('.mi-edit-poem').forEach(function(b) {
    b.addEventListener('click', function() {
      var p = poems.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      openPoemEdit(p, 'poems');
    });
  });
  listEl.querySelectorAll('.mi-del-poem').forEach(function(b) {
    b.addEventListener('click', function() {
      var p = poems.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      deletePoem(p);
    });
  });

  // datalist
  document.getElementById('series-list').innerHTML = order.map(function(s) { return '<option value="' + escapeHtml(s) + '">'; }).join('');
  var subSet = Array.from(new Set(poems.map(function(p) { return p.subseries || ''; }).filter(Boolean)));
  document.getElementById('subseries-list').innerHTML = subSet.map(function(s) { return '<option value="' + escapeHtml(s) + '">'; }).join('');
  document.getElementById('poem-id-list').innerHTML = poems.map(function(p) { return '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.title) + '</option>'; }).join('');
}

// 打开诗歌编辑视图（fromTab = 返回目的地）
function openPoemEdit(p, fromTab, scrollId) {
  var isNew = !p;
  pushNav(fromTab, isNew ? null : scrollId);
  showPoemEditView(isNew ? null : p);
}

function showPoemEditView(p) {
  editingPoemSnapshot = p ? JSON.stringify(p) : null;
  document.querySelectorAll('.edit-form').forEach(function(f) { f.style.display = 'none'; });
  document.querySelectorAll('.view .view-head').forEach(function(h) { h.style.display = 'none'; });
  var edit = document.getElementById('poem-edit');
  edit.style.display = 'block';
  document.getElementById('poem-edit-title').textContent = p ? '编辑诗' : '发布新诗';
  document.getElementById('pe-title-display').textContent = p ? p.title : '新诗';
  document.getElementById('pe-id-display').textContent = p ? ('ID ' + p.id) : '将生成新 ID';
  document.getElementById('pe-id').value = p ? p.id : '';
  document.getElementById('pe-title').value = p ? (p.title || '') : '';
  document.getElementById('pe-date').value = p ? (p.date || '') : '';
  document.getElementById('pe-author').value = p ? (p.author || '') : '';
  document.getElementById('pe-series').value = p ? (p.series || '') : '';
  writingForm.set(p && p.writing);
  document.getElementById('pe-subseries').value = p ? (p.subseries || '') : '';
  document.getElementById('pe-content').value = p ? (p.content || '') : '';
  // 图片管理
  var imgBox = document.getElementById('pe-images');
  imgBox.innerHTML = '';
  var imgs = (p && p.images) || [];
  if (imgs.length) {
    imgs.forEach(function(src) {
      var row = document.createElement('div');
      row.className = 'img-row';
      row.innerHTML = '<span class="img-name">' + escapeHtml(src) + '</span><button class="danger img-rm" type="button">移除</button>';
      var preview = document.createElement('img');
      preview.alt = '';
      preview.src = new URL(src, publicSiteUrl).href;
      row.prepend(preview);
      row.querySelector('.img-rm').addEventListener('click', function() { row.remove(); });
      imgBox.appendChild(row);
    });
  } else {
    imgBox.innerHTML = '<div class="hint">无配图。</div>';
  }
  document.getElementById('pe-image').value = '';
  clearStatus(document.getElementById('pe-status'));
}

document.getElementById('poem-edit-back').addEventListener('click', function() { goBack(); });
document.getElementById('pe-cancel').addEventListener('click', function() { goBack(); });
var editingPoemSnapshot=null;
var writingForm=PoemWritingForm(document.getElementById('writing-host'));document.getElementById('writing-host').append(writingForm.preview);
document.getElementById('poem-new-btn').addEventListener('click', function() { openPoemEdit(null, 'poems'); });

document.getElementById('pe-save').addEventListener('click', async function() {
  var st = document.getElementById('pe-status');
  if (!haveCreds()) { setStatus(st, '请先在「设置」填写仓库信息', 'err'); return; }
  var title = document.getElementById('pe-title').value.trim();
  var date = document.getElementById('pe-date').value.trim();
  var content = document.getElementById('pe-content').value.trim();
  if (!title || !content) { setStatus(st, '标题和正文不能为空', 'err'); return; }
  if (!date) { setStatus(st, '请填写日期', 'err'); return; }
  setStatus(st, '保存中…', 'loading');
  try {
    var id = document.getElementById('pe-id').value;
    var { sha, data } = await readFromGitHub('data/poems.json');
    data = data || [];
    var poem;
    if (id) {
      poem = data.find(function(x) { return x.id === id; });
      if (!poem) throw new Error('未找到原诗');
      if(JSON.stringify(poem)!==editingPoemSnapshot)throw new Error('这篇作品已有新版本，请保留当前输入，重新打开作品后核对。');
    } else {
      id = String(Date.now());
      poem = { id: id, images: [] };
      data.push(poem);
    }
    poem.writing = writingForm.read();
    poem.title = title;
    poem.date = date;
    poem.author = document.getElementById('pe-author').value.trim() || '匿名';
    poem.series = document.getElementById('pe-series').value.trim() || '未分类';
    var sub = document.getElementById('pe-subseries').value.trim();
    if (sub) poem.subseries = sub; else delete poem.subseries;
    poem.content = content;

    // 上传新增图片
    var files = Array.from(document.getElementById('pe-image').files || []);
    var uploaded = [];
    for (var i = 0; i < files.length; i++) {
      setStatus(st, '上传图片 ' + (i + 1) + '/' + files.length, 'loading');
      var r = await fetch('/api/images', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': files[i].type, 'X-Requested-With': 'poem-review' }, body: files[i] });
      var result = await r.json();
      if (!r.ok) throw new Error(result.error || '图片上传失败');
      uploaded.push(result.path);
    }
    // 保留面板中未移除的旧图
    var kept = Array.from(document.querySelectorAll('#pe-images .img-row .img-name')).map(function(n) { return n.textContent; });
    poem.images = kept.concat(uploaded);

    await writeToGitHub('data/poems.json', data, sha, (id ? '修改: ' : '发布: ') + title);
    setStatus(st, '✓ 已保存', 'ok');
    goBack();
  } catch(e) { setStatus(st, '✗ ' + e.message, 'err'); }
});

async function deletePoem(p) {
  if (!confirm('确定删除「' + p.title + '」吗？')) return;
  if (!haveCreds()) { setPoemStatus('请先在「设置」填写仓库信息', 'err'); return; }
  setPoemStatus('删除中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/poems.json');
    data = data.filter(function(x) { return x.id !== p.id; });
    await writeToGitHub('data/poems.json', data, sha, '删除: ' + p.title);
    setPoemStatus('✓ 已删除', 'ok');
    loadPoemList();
  } catch(e) { setPoemStatus('✗ ' + e.message, 'err'); }
}

// ===== 作者 =====
var authorsCache = [];
var poemToAuthorMap = Object.create(null);
function buildPoemAuthorMap(authors) {
  poemToAuthorMap = Object.create(null);
  authors.forEach(function(au) {
    (au.aliases || []).forEach(function(al) { poemToAuthorMap[al] = au.id; });
    if (au.name) poemToAuthorMap[au.name] = au.id;
  });
}

async function loadAuthorList() {
  var listEl = document.getElementById('author-list');
  var authors = await readLocal('data/authors.json');
  var poems = await readLocal('data/poems.json');
  authorsCache = authors;
  buildPoemAuthorMap(authors);
  if (!authors.length) { listEl.innerHTML = '<div class="hint">还没有作者，点下方「新建作者」。</div>'; return; }
  var aliasMap = poemToAuthorMap;
  var html = '';
  authors.forEach(function(au) {
    var works = poems.filter(function(p) { return aliasMap[p.author] === au.id; });
    html += '<div class="manage-item acc-row" id="author-' + au.id + '">' +
      '<button class="mi-toggle" type="button" title="展开/收起">▶</button>' +
      '<div class="mi-info">' + escapeHtml(au.name) +
        '<span class="mi-date">' + escapeHtml(au.id) + (au.aliases && au.aliases.length ? ' · ' + escapeHtml(au.aliases.join(' / ')) : '') + ' · 作品 ' + works.length + '</span>' +
      '</div>' +
      '<div class="mi-actions">' +
        '<button class="mi-edit-author" data-id="' + au.id + '">编辑</button>' +
        '<button class="mi-del-author danger" data-id="' + au.id + '">删除</button>' +
      '</div>' +
    '</div>';
    html += '<div class="acc-panel" id="ap-' + au.id + '">';
    if (works.length) {
      html += '<div class="ap-title">作品</div>';
      works.forEach(function(p) {
        html += '<div class="acc-sub-item">' +
          '<div><div class="asi-title">' + escapeHtml(p.title) + '</div>' +
          '<div class="asi-meta">' + escapeHtml(p.date || '') + (p.series ? ' · ' + escapeHtml(p.series) : '') + (p.subseries ? ' / ' + escapeHtml(p.subseries) : '') + '</div></div>' +
          '<div class="asi-actions">' +
            '<button class="asi-edit" data-id="' + p.id + '" data-author="' + au.id + '">编辑</button>' +
            '<button class="asi-del danger" data-id="' + p.id + '">删除</button>' +
          '</div></div>';
      });
    } else {
      html += '<div class="acc-empty">这位同志还没有作品。</div>';
    }
    html += '<button class="acc-add-btn" style="margin:10px 0 0;padding:7px 16px;font-size:0.6rem;background:transparent;color:var(--ink-light);border:1px dashed var(--gold);border-radius:999px;width:100%;cursor:pointer;" data-author="' + au.id + '">+ 为这位同志添加新诗</button>';
    html += '</div>';
  });
  listEl.innerHTML = html;

  listEl.querySelectorAll('.mi-toggle').forEach(function(t) {
    t.addEventListener('click', function(e) {
      e.stopPropagation();
      t.classList.toggle('open');
      var id = t.closest('.manage-item').id.replace('author-', '');
      document.getElementById('ap-' + id).classList.toggle('open');
    });
  });
  listEl.querySelectorAll('.acc-row').forEach(function(row) {
    row.addEventListener('click', function(e) {
      if (e.target.closest('button')) return;
      row.querySelector('.mi-toggle').click();
    });
  });
  listEl.querySelectorAll('.mi-edit-author').forEach(function(b) {
    b.addEventListener('click', function() {
      var au = authors.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      openAuthorEdit(au);
    });
  });
  listEl.querySelectorAll('.mi-del-author').forEach(function(b) {
    b.addEventListener('click', function() {
      var au = authors.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      deleteAuthor(au);
    });
  });
  listEl.querySelectorAll('.asi-edit').forEach(function(b) {
    b.addEventListener('click', function() {
      var p = poems.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      // 从作者视图跳诗歌编辑，返回链回作者视图
      var authorId = this.dataset.author;
      openPoemEdit(p, 'authors', 'author-' + authorId);
    });
  });
  listEl.querySelectorAll('.asi-del').forEach(function(b) {
    b.addEventListener('click', function() {
      var p = poems.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      deletePoem(p);
    });
  });
  listEl.querySelectorAll('.acc-add-btn').forEach(function(b) {
    b.addEventListener('click', function() {
      var au = authors.find(function(x) { return x.id === this.dataset.author; }.bind(this));
      openPoemEdit(null, 'authors');
      document.getElementById('pe-author').value = au.name;
      document.getElementById('pe-title-display').textContent = '新诗 · ' + au.name;
    });
  });
}

function openAuthorEdit(au) {
  var isNew = !au;
  pushNav('authors');
  document.querySelectorAll('.edit-form').forEach(function(f) { f.style.display = 'none'; });
  document.querySelectorAll('.view .view-head').forEach(function(h) { h.style.display = 'none'; });
  var edit = document.getElementById('author-edit');
  edit.style.display = 'block';
  document.getElementById('author-edit-title').textContent = au ? '编辑作者' : '新建作者';
  document.getElementById('ae-id').value = au ? (au.id || '') : '';
  document.getElementById('ae-name').value = au ? (au.name || '') : '';
  document.getElementById('ae-aliases').value = au ? ((au.aliases || []).join('、')) : '';
  document.getElementById('ae-bio').value = au ? (au.bio || '') : '';
  document.getElementById('ae-tags').value = au ? ((au.tags || []).join('、')) : '';
  document.getElementById('ae-link').value = au ? (au.link || '') : '';
  clearStatus(document.getElementById('ae-status'));
}
document.getElementById('author-edit-back').addEventListener('click', function() { goBack(); });
document.getElementById('ae-cancel').addEventListener('click', function() { goBack(); });
document.getElementById('author-new-btn').addEventListener('click', function() { openAuthorEdit(null); });

document.getElementById('ae-save').addEventListener('click', async function() {
  var st = document.getElementById('ae-status');
  if (!haveCreds()) { setStatus(st, '请先在「设置」填写仓库信息', 'err'); return; }
  var id = document.getElementById('ae-id').value.trim();
  var name = document.getElementById('ae-name').value.trim();
  if (!id || !name) { setStatus(st, '署名 ID 和展示名不能为空', 'err'); return; }
  setStatus(st, '保存中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/authors.json');
    data = data || [];
    var entry = {
      id: id,
      name: name,
      aliases: document.getElementById('ae-aliases').value.split(/[、，,]/).map(function(s) { return s.trim(); }).filter(Boolean),
      bio: document.getElementById('ae-bio').value.trim(),
      tags: document.getElementById('ae-tags').value.split(/[、，,]/).map(function(s) { return s.trim(); }).filter(Boolean),
      link: document.getElementById('ae-link').value.trim()
    };
    var existing = data.find(function(x) { return x.id === id; });
    if (existing) data[data.indexOf(existing)] = entry;
    else data.push(entry);
    await writeToGitHub('data/authors.json', data, sha, '保存作者: ' + name);
    setStatus(st, '✓ 已保存', 'ok');
    goBack();
  } catch(e) { setStatus(st, '✗ ' + e.message, 'err'); }
});

async function deleteAuthor(au) {
  if (!confirm('确定删除作者「' + au.name + '」吗？')) return;
  if (!haveCreds()) { setAuthorStatus('请先在「设置」填写仓库信息', 'err'); return; }
  setAuthorStatus('删除中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/authors.json');
    data = data.filter(function(x) { return x.id !== au.id; });
    await writeToGitHub('data/authors.json', data, sha, '删除作者: ' + au.name);
    setAuthorStatus('✓ 已删除', 'ok');
    loadAuthorList();
  } catch(e) { setAuthorStatus('✗ ' + e.message, 'err'); }
}

// ===== 漂流地点 =====
var logsCache = [];

async function loadLogList() {
  var listEl = document.getElementById('log-list');
  var logs = await readLocal('data/logs.json');
  logsCache = logs;
  if (!logs.length) { listEl.innerHTML = '<div class="hint">还没有漂流地点，点下方「新增漂流地点」。</div>'; return; }
  var poems = await readLocal('data/poems.json');
  var poemById = {};
  poems.forEach(function(p) { poemById[p.id] = p; });
  // 列表顺序 = 数组顺序（即行迹顺序），保留用户调整
  var html = '<div class="hint" style="margin-bottom:10px;">列表顺序即地图行迹顺序，可用 ↑ ↓ 调整。</div>';
  logs.forEach(function(lg, idx) {
    var p = lg.poemId ? poemById[lg.poemId] : null;
    html += '<div class="manage-item" id="log-' + lg.id + '" data-idx="' + idx + '">' +
      '<div class="mi-info">' + escapeHtml(lg.place) +
        '<span class="mi-date">' + escapeHtml(lg.date || '') + (p ? ' · 关联《' + escapeHtml(p.title) + '》' : ' · 未关联诗') +
        (lg.link === false ? ' · <span style="color:var(--clay);">断点</span>' : '') + '</span>' +
        (lg.lat ? '<div class="mi-coord">' + Number(lg.lat).toFixed(4) + ', ' + Number(lg.lng).toFixed(4) + '</div>' : '') +
      '</div>' +
      '<div class="mi-actions">' +
        '<button class="mi-up" data-id="' + lg.id + '" title="上移" ' + (idx === 0 ? 'disabled' : '') + '>↑</button>' +
        '<button class="mi-down" data-id="' + lg.id + '" title="下移" ' + (idx === logs.length - 1 ? 'disabled' : '') + '>↓</button>' +
        '<button class="mi-insert" data-id="' + lg.id + '" title="在此处后插入">+</button>' +
        '<button class="mi-toggle-link" data-id="' + lg.id + '" title="行迹连线开关">' + (lg.link === false ? '断点' : '连线') + '</button>' +
        '<button class="mi-edit-log" data-id="' + lg.id + '">编辑</button>' +
        '<button class="mi-del-log danger" data-id="' + lg.id + '">删除</button>' +
      '</div>' +
    '</div>';
  });
  listEl.innerHTML = html;
  listEl.querySelectorAll('.mi-edit-log').forEach(function(b) {
    b.addEventListener('click', function() {
      var lg = logs.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      openLogEdit(lg);
    });
  });
  listEl.querySelectorAll('.mi-del-log').forEach(function(b) {
    b.addEventListener('click', function() {
      var lg = logs.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      deleteLog(lg);
    });
  });
  listEl.querySelectorAll('.mi-up').forEach(function(b) {
    b.addEventListener('click', function() { moveLog(this.dataset.id, -1); });
  });
  listEl.querySelectorAll('.mi-down').forEach(function(b) {
    b.addEventListener('click', function() { moveLog(this.dataset.id, 1); });
  });
  listEl.querySelectorAll('.mi-toggle-link').forEach(function(b) {
    b.addEventListener('click', function() {
      var lg = logs.find(function(x) { return x.id === this.dataset.id; }.bind(this));
      if (lg) { lg.link = (lg.link === false) ? true : false; saveLogOrder('行迹连线调整'); }
    });
  });
  listEl.querySelectorAll('.mi-insert').forEach(function(b) {
    b.addEventListener('click', function() {
      // 在此日志之后插入一个新日志
      insertLogAfter(this.dataset.id);
    });
  });
}

// 在此日志之后插入新日志
async function insertLogAfter(id) {
  var idx = logsCache.findIndex(function(x) { return x.id === id; });
  if (idx < 0) return;
  if (!haveCreds()) { setLogStatus('请先在「设置」填写仓库信息', 'err'); return; }
  // 新建空日志，插入 logsCache
  var lg = { id: 'log-' + String(Date.now()), place: '新地点', link: true };
  logsCache.splice(idx + 1, 0, lg);
  await saveLogOrder('插入行迹点');
  // 编辑刚插入的
  openLogEdit(lg);
}

// 调整行迹顺序：上移/下移后保存 logs.json
async function moveLog(id, dir) {
  var idx = logsCache.findIndex(function(x) { return x.id === id; });
  var j = idx + dir;
  if (idx < 0 || j < 0 || j >= logsCache.length) return;
  var tmp = logsCache[idx];
  logsCache[idx] = logsCache[j];
  logsCache[j] = tmp;
  await saveLogOrder('调整行迹顺序');
}

async function saveLogOrder(message) {
  if (!haveCreds()) { setLogStatus('请先在「设置」填写仓库信息', 'err'); return; }
  setLogStatus('保存中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/logs.json');
    data = data || [];
    // 以当前 logsCache 顺序为准重排
    var byId = {};
    data.forEach(function(x) { byId[x.id] = x; });
    var reordered = logsCache.map(function(x) { return byId[x.id] || x; });
    // 写入 link 状态
    logsCache.forEach(function(x) { if (byId[x.id]) byId[x.id].link = x.link; });
    reordered.forEach(function(x) { x.link = (x.link !== false); });
    await writeToGitHub('data/logs.json', reordered, sha, message || '保存');
    setLogStatus('✓ 已保存', 'ok');
    loadLogList();
  } catch(e) { setLogStatus('✗ ' + e.message, 'err'); }
}

function openLogEdit(lg) {
  var isNew = !lg;
  currentEditingLogId = lg ? lg.id : null;
  pushNav('logs');
  document.querySelectorAll('.edit-form').forEach(function(f) { f.style.display = 'none'; });
  document.querySelectorAll('.view .view-head').forEach(function(h) { h.style.display = 'none'; });
  var edit = document.getElementById('log-edit');
  edit.style.display = 'block';
  document.getElementById('log-edit-title').textContent = lg ? '编辑漂流日志' : '新增漂流日志';
  document.getElementById('le-place').value = lg ? (lg.place || '') : '';
  document.getElementById('le-lat').value = lg && lg.lat != null ? lg.lat : '';
  document.getElementById('le-lng').value = lg && lg.lng != null ? lg.lng : '';
  document.getElementById('le-date').value = lg ? (lg.date || '') : '';
  document.getElementById('le-text').value = lg ? (lg.text || '') : '';
  document.getElementById('le-poemid').value = lg ? (lg.poemId || '') : '';
  document.getElementById('le-authorid').value = lg ? (lg.authorId || '') : '';
  document.getElementById('le-link').checked = lg ? (lg.link !== false) : true;
  document.getElementById('le-poem-info').textContent = '';
  clearStatus(document.getElementById('le-status'));
  edit.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.getElementById('log-edit-back').addEventListener('click', function() { goBack(); });
document.getElementById('le-cancel').addEventListener('click', function() { goBack(); });
document.getElementById('log-new-btn').addEventListener('click', function() { openLogEdit(null); });

// 「选诗」：跳到诗歌 tab 查找（返回链回漂流地点）
document.getElementById('le-poem-pick').addEventListener('click', function() {
  navStack.push({ tab: 'logs' });
  showTab('poems');
});

document.getElementById('le-save').addEventListener('click', async function() {
  var st = document.getElementById('le-status');
  if (!haveCreds()) { setStatus(st, '请先在「设置」填写仓库信息', 'err'); return; }
  var place = document.getElementById('le-place').value.trim();
  var lat = parseFloat(document.getElementById('le-lat').value);
  var lng = parseFloat(document.getElementById('le-lng').value);
  var date = document.getElementById('le-date').value.trim();
  if (!place) { setStatus(st, '地点名不能为空', 'err'); return; }
  if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) { setStatus(st, '请填写有效的纬度和经度', 'err'); return; }
  setStatus(st, '保存中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/logs.json');
    data = data || [];
    var entry;
    if (currentEditingLogId) {
      entry = data.find(function(x) { return x.id === currentEditingLogId; });
      if (!entry) throw new Error('未找到原地点');
    } else {
      entry = { id: 'log-' + String(Date.now()), };
      data.push(entry);
    }
    entry.place = place;
    entry.lat = lat;
    entry.lng = lng;
    entry.date = date || undefined;
    entry.text = document.getElementById('le-text').value.trim() || undefined;
    entry.poemId = document.getElementById('le-poemid').value.trim() || undefined;
    entry.authorId = document.getElementById('le-authorid').value.trim() || undefined;
    entry.link = document.getElementById('le-link').checked;
    // 清理空字段
    ['date','text','poemId','authorId'].forEach(function(k) { if (!entry[k]) delete entry[k]; });
    if (entry.link === true) delete entry.link;
    await writeToGitHub('data/logs.json', data, sha, '保存漂流地点: ' + place);
    setStatus(st, '✓ 已保存', 'ok');
    currentEditingLogId = null;
    goBack();
  } catch(e) { setStatus(st, '✗ ' + e.message, 'err'); }
});

async function deleteLog(lg) {
  if (!confirm('确定删除漂流日志「' + lg.place + '」吗？')) return;
  if (!haveCreds()) { setLogStatus('请先在「设置」填写仓库信息', 'err'); return; }
  setLogStatus('删除中…', 'loading');
  try {
    var { sha, data } = await readFromGitHub('data/logs.json');
    data = (data || []).filter(function(x) { return x.id !== lg.id; });
    await writeToGitHub('data/logs.json', data, sha, '删除漂流地点: ' + lg.place);
    setLogStatus('✓ 已删除', 'ok');
    loadLogList();
  } catch(e) { setLogStatus('✗ ' + e.message, 'err'); }
}

// ===== 初始化 =====
var currentEditingLogId = null;
function init() {
  localStorage.removeItem('gh_creds');
  sessionStorage.removeItem('admin_auth');
  var now = new Date();
  var y = now.getFullYear(), m = String(now.getMonth() + 1).padStart(2, '0'), d = String(now.getDate()).padStart(2, '0');
  document.getElementById('pe-date').value = y + '-' + m + '-' + d;
  showTab('poems');
}
init();
</script>
</body>
</html>`;
