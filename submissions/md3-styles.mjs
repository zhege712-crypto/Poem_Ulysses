// Shared Material Design 3 (Warm Paper Poetry) base styles for Cloudflare Worker UIs.
// Pure inline CSS string to preserve strict Worker CSP without third-party font/CDN requests.
export const MD3_WORKER_CSS = String.raw`
html:root {
  color-scheme: light;
  --md-sys-color-primary: #8F4A32;
  --md-sys-color-on-primary: #FFFFFF;
  --md-sys-color-primary-container: #FFDCC9;
  --md-sys-color-on-primary-container: #361004;
  --md-sys-color-secondary: #765848;
  --md-sys-color-on-secondary: #FFFFFF;
  --md-sys-color-secondary-container: #F2E1D5;
  --md-sys-color-on-secondary-container: #2C160B;
  --md-sys-color-tertiary: #6B5E31;
  --md-sys-color-tertiary-container: #F4E2A9;
  --md-sys-color-on-tertiary-container: #231B00;
  --md-sys-color-error: #BA1A1A;
  --md-sys-color-error-container: #FFDAD6;
  --md-sys-color-on-error-container: #410002;
  --md-sys-color-surface: #FBF8F3;
  --md-sys-color-surface-container-lowest: #FFFFFF;
  --md-sys-color-surface-container-low: #F5F0E8;
  --md-sys-color-surface-container: #EFE9DF;
  --md-sys-color-surface-container-high: #E9E2D7;
  --md-sys-color-on-surface: #201B17;
  --md-sys-color-on-surface-variant: #53443C;
  --md-sys-color-outline: #85736A;
  --md-sys-color-outline-variant: #D7C3B8;
  --md-sys-elevation-1: 0 1px 2px rgba(32,27,23,.14), 0 1px 3px 1px rgba(32,27,23,.08);
  --md-sys-elevation-2: 0 1px 2px rgba(32,27,23,.16), 0 2px 6px 2px rgba(32,27,23,.10);
  --md-sys-shape-sm: 8px;
  --md-sys-shape-md: 12px;
  --md-sys-shape-lg: 16px;
  --md-sys-shape-full: 9999px;
  --md-sys-motion: cubic-bezier(.2,0,0,1);
  --md-sys-font-display: Georgia, "Noto Serif SC", serif;
  --md-sys-font-sans: system-ui, -apple-system, "Noto Sans SC", sans-serif;
  --md-sys-font-poem: "KaiTi", "STKaiti", Georgia, "Noto Serif SC", serif;

  /* Bridge legacy Worker variables */
  --paper: var(--md-sys-color-surface);
  --paper-dark: var(--md-sys-color-surface-container);
  --sheet: var(--md-sys-color-surface-container-low);
  --ink: var(--md-sys-color-on-surface);
  --ink-light: var(--md-sys-color-on-surface-variant);
  --muted: var(--md-sys-color-on-surface-variant);
  --gold: var(--md-sys-color-tertiary);
  --gold-light: var(--md-sys-color-outline-variant);
  --line: var(--md-sys-color-outline-variant);
  --clay: var(--md-sys-color-primary);
  --serif: var(--md-sys-font-display);
  --sans: var(--md-sys-font-sans);
  accent-color: var(--md-sys-color-primary);
}
html[data-theme="dark"] {
  color-scheme: dark;
  --md-sys-color-primary: #FFB596;
  --md-sys-color-on-primary: #561F0A;
  --md-sys-color-primary-container: #72351E;
  --md-sys-color-on-primary-container: #FFDCC9;
  --md-sys-color-secondary: #E6BEAA;
  --md-sys-color-secondary-container: #5C4032;
  --md-sys-color-on-secondary-container: #FFDBC8;
  --md-sys-color-tertiary: #D7C68D;
  --md-sys-color-tertiary-container: #52461C;
  --md-sys-color-on-tertiary-container: #F4E2A9;
  --md-sys-color-error: #FFB4AB;
  --md-sys-color-error-container: #93000A;
  --md-sys-color-on-error-container: #FFDAD6;
  --md-sys-color-surface: #181310;
  --md-sys-color-surface-container-lowest: #120E0B;
  --md-sys-color-surface-container-low: #201B17;
  --md-sys-color-surface-container: #251F1B;
  --md-sys-color-surface-container-high: #2F2925;
  --md-sys-color-on-surface: #EDE0D8;
  --md-sys-color-on-surface-variant: #D7C3B8;
  --md-sys-color-outline: #A08D83;
  --md-sys-color-outline-variant: #53443C;
  --md-sys-elevation-1: 0 1px 3px rgba(0,0,0,.42), 0 1px 2px rgba(0,0,0,.28);
  --md-sys-elevation-2: 0 2px 6px 2px rgba(0,0,0,.45), 0 1px 2px rgba(0,0,0,.30);
}
html[data-theme="eye-care"], html[data-theme="eye"] {
  color-scheme: light;
  --md-sys-color-primary: #4A653A;
  --md-sys-color-on-primary: #FFFFFF;
  --md-sys-color-primary-container: #CBEBB5;
  --md-sys-color-on-primary-container: #0A2102;
  --md-sys-color-secondary: #56624B;
  --md-sys-color-secondary-container: #D9E7CA;
  --md-sys-color-on-secondary-container: #141E0C;
  --md-sys-color-tertiary: #7A5938;
  --md-sys-color-tertiary-container: #F9DEC2;
  --md-sys-color-on-tertiary-container: #2C1601;
  --md-sys-color-error: #A62B2B;
  --md-sys-color-error-container: #FCDAD7;
  --md-sys-color-on-error-container: #410002;
  --md-sys-color-surface: #EEF4E7;
  --md-sys-color-surface-container-lowest: #F8FCF3;
  --md-sys-color-surface-container-low: #E7EFE0;
  --md-sys-color-surface-container: #E0E9D8;
  --md-sys-color-surface-container-high: #D8E3CE;
  --md-sys-color-on-surface: #1D2418;
  --md-sys-color-on-surface-variant: #46513E;
  --md-sys-color-outline: #75806B;
  --md-sys-color-outline-variant: #C3CEB7;
}
body {
  background: var(--md-sys-color-surface) !important;
  color: var(--md-sys-color-on-surface) !important;
  font-family: var(--md-sys-font-sans) !important;
  -webkit-font-smoothing: antialiased;
}
header {
  background: var(--md-sys-color-surface-container-low) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-bottom: 1px solid var(--md-sys-color-outline-variant) !important;
}
header nav a {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: var(--md-sys-shape-full);
  color: var(--md-sys-color-on-surface-variant);
  font-weight: 500;
  text-decoration: none;
  transition: background-color 180ms var(--md-sys-motion), color 180ms var(--md-sys-motion);
}
header nav a:hover {
  background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent);
  color: var(--md-sys-color-on-surface);
}
header nav a[aria-current="page"],
header nav a.active {
  background: var(--md-sys-color-secondary-container);
  color: var(--md-sys-color-on-secondary-container);
}
header nav button {
  border-radius: var(--md-sys-shape-full) !important;
  border: 1px solid var(--md-sys-color-outline) !important;
  background: transparent !important;
  color: var(--md-sys-color-primary) !important;
  padding: 6px 14px !important;
  font-weight: 500;
}
header nav button:hover {
  background: color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent) !important;
}
.filters button,
.tabs button,
.tab-btn {
  border-radius: var(--md-sys-shape-sm) !important;
  border: 1px solid var(--md-sys-color-outline-variant) !important;
  background: transparent !important;
  color: var(--md-sys-color-on-surface-variant) !important;
  font-weight: 500;
  transition: background-color 180ms var(--md-sys-motion), color 180ms var(--md-sys-motion);
}
.filters button:hover,
.tabs button:hover,
.tab-btn:hover {
  background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent) !important;
}
.filters button.active,
.filters button[aria-pressed="true"],
.tabs button.active,
.tab-btn.active {
  background: var(--md-sys-color-secondary-container) !important;
  color: var(--md-sys-color-on-secondary-container) !important;
  border-color: transparent !important;
}
.queue,
.list,
.library,
.editor,
.detail,
.panel,
.card,
.section,
.preview {
  background: var(--md-sys-color-surface-container-low) !important;
  border: 1px solid var(--md-sys-color-outline-variant) !important;
  border-radius: var(--md-sys-shape-lg) !important;
}
.preview {
  background: var(--md-sys-color-surface-container) !important;
}
.queue button:hover,
.queue button.active,
.queue .row:hover,
.queue .row.selected,
.poem-list button:hover,
.poem-list button.active,
.list button:hover,
.list button.active {
  background: var(--md-sys-color-secondary-container) !important;
  color: var(--md-sys-color-on-secondary-container) !important;
}
.tag {
  background: var(--md-sys-color-secondary-container) !important;
  color: var(--md-sys-color-on-secondary-container) !important;
  border-color: transparent !important;
  border-radius: var(--md-sys-shape-sm) !important;
}
.login-choice {
  border-radius: var(--md-sys-shape-full) !important;
  border: 1px solid var(--md-sys-color-outline) !important;
  background: var(--md-sys-color-surface-container-lowest) !important;
  color: var(--md-sys-color-primary) !important;
  font-weight: 500;
}
.login-choice:hover:not([aria-disabled="true"]) {
  background: var(--md-sys-color-secondary-container) !important;
  color: var(--md-sys-color-on-secondary-container) !important;
  border-color: transparent !important;
}
input,
textarea,
select {
  background: var(--md-sys-color-surface-container-lowest) !important;
  color: var(--md-sys-color-on-surface) !important;
  border: 1px solid var(--md-sys-color-outline) !important;
  border-radius: var(--md-sys-shape-md) !important;
}
input:focus,
textarea:focus,
select:focus {
  border-color: var(--md-sys-color-primary) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--md-sys-color-primary) 24%, transparent) !important;
  outline: none !important;
}
.actions button,
.btn,
.refresh {
  border-radius: var(--md-sys-shape-full) !important;
  border: 1px solid var(--md-sys-color-outline) !important;
  background: transparent !important;
  color: var(--md-sys-color-primary) !important;
  font-weight: 500;
  min-height: 40px;
  transition: background-color 180ms var(--md-sys-motion), box-shadow 180ms var(--md-sys-motion);
}
.actions button:hover:not(:disabled),
.btn:hover:not(:disabled),
.refresh:hover:not(:disabled) {
  background: color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent) !important;
}
.actions .primary,
button.primary,
.btn.primary {
  background: var(--md-sys-color-primary) !important;
  color: var(--md-sys-color-on-primary) !important;
  border-color: transparent !important;
}
.actions .primary:hover:not(:disabled),
button.primary:hover:not(:disabled),
.btn.primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--md-sys-color-primary) 90%, var(--md-sys-color-on-primary)) !important;
  box-shadow: var(--md-sys-elevation-1) !important;
}
.actions .danger,
button.danger,
.btn.danger {
  color: var(--md-sys-color-error) !important;
  border-color: var(--md-sys-color-error) !important;
}
.actions .danger:hover:not(:disabled),
button.danger:hover:not(:disabled),
.btn.danger:hover:not(:disabled) {
  background: var(--md-sys-color-error-container) !important;
  color: var(--md-sys-color-on-error-container) !important;
}
:focus-visible {
  outline: 3px solid var(--md-sys-color-primary) !important;
  outline-offset: 2px !important;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
`;
