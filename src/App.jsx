import { useState } from "react";

// ── STYLES ────────────────────────────────────────────────────────────────────
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0b0f1a;
  --bg2: #111827;
  --bg3: #1a2236;
  --border: rgba(255,255,255,0.08);
  --accent: #22d3a5;
  --accent2: #6366f1;
  --red: #ef4444;
  --yellow: #f59e0b;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --card: rgba(255,255,255,0.04);
}

body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; min-height: 100vh; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--bg3); border-radius: 3px; }

.app { min-height: 100vh; display: flex; flex-direction: column; }
.page { flex: 1; }

/* NAV */
.nav {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 32px; border-bottom: 1px solid var(--border);
  background: rgba(11,15,26,0.9); backdrop-filter: blur(12px);
  position: sticky; top: 0; z-index: 100;
}
.nav-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; display: flex; align-items: center; gap: 10px; cursor: pointer; }
.nav-logo span { color: var(--accent); }
.logo-dot { width: 10px; height: 10px; background: var(--accent); border-radius: 50%; display: inline-block; }
.nav-links { display: flex; gap: 8px; align-items: center; }
.nav-btn { padding: 8px 18px; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; transition: all .2s; border: none; }
.nav-btn.ghost { background: transparent; color: var(--muted); border: 1px solid var(--border); }
.nav-btn.ghost:hover { border-color: var(--accent); color: var(--accent); }
.nav-btn.solid { background: var(--accent); color: #0b0f1a; }
.nav-btn.solid:hover { background: #1db890; }
.nav-badge { font-size: 11px; background: var(--accent2); color: #fff; padding: 2px 8px; border-radius: 20px; margin-left: 6px; }

/* HERO */
.hero {
  padding: 80px 32px 60px;
  background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(34,211,165,0.12), transparent),
              radial-gradient(ellipse 60% 50% at 80% 50%, rgba(99,102,241,0.08), transparent);
  text-align: center; max-width: 860px; margin: 0 auto;
}
.hero-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(34,211,165,0.12); border: 1px solid rgba(34,211,165,0.3); padding: 6px 14px; border-radius: 20px; font-size: 13px; color: var(--accent); margin-bottom: 28px; }
.hero h1 { font-family: 'Syne', sans-serif; font-size: clamp(36px,6vw,68px); font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
.hero h1 em { font-style: normal; color: var(--accent); }
.hero p { font-size: 18px; color: var(--muted); max-width: 560px; margin: 0 auto 36px; line-height: 1.65; }
.hero-cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.cta-btn { padding: 14px 28px; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all .2s; font-family: 'DM Sans', sans-serif; border: none; }
.cta-btn.primary { background: var(--accent); color: #0b0f1a; }
.cta-btn.primary:hover { background: #1db890; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(34,211,165,0.3); }
.cta-btn.secondary { background: transparent; color: var(--text); border: 1px solid var(--border); }
.cta-btn.secondary:hover { border-color: var(--accent2); color: var(--accent2); }

/* STATS BAR */
.stats-bar { display: flex; justify-content: center; border: 1px solid var(--border); border-radius: 16px; margin: 40px auto; max-width: 700px; overflow: hidden; }
.stat-item { flex: 1; min-width: 140px; padding: 24px 20px; text-align: center; border-right: 1px solid var(--border); background: var(--card); }
.stat-item:last-child { border-right: none; }
.stat-num { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--accent); }
.stat-label { font-size: 13px; color: var(--muted); margin-top: 4px; }

/* PILLARS */
.pillars { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; max-width: 960px; margin: 0 auto 60px; padding: 0 32px; }
.pillar-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 28px 24px; text-align: center; transition: border-color .2s, transform .2s; }
.pillar-card:hover { border-color: var(--accent); transform: translateY(-4px); }
.pillar-icon { font-size: 36px; margin-bottom: 14px; }
.pillar-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 8px; }
.pillar-desc { font-size: 14px; color: var(--muted); line-height: 1.6; }

/* SECTION */
.section { padding: 60px 32px; max-width: 1100px; margin: 0 auto; }
.section-head { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; margin-bottom: 8px; }
.section-sub { color: var(--muted); font-size: 15px; margin-bottom: 32px; }

/* CAMPAIGN GRID */
.campaign-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px,1fr)); gap: 20px; }
.camp-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; cursor: pointer; transition: border-color .2s, transform .2s; }
.camp-card:hover { border-color: var(--accent); transform: translateY(-4px); }
.camp-img { height: 160px; background: var(--bg3); display: flex; align-items: center; justify-content: center; font-size: 48px; position: relative; }
.camp-score-badge { position: absolute; top: 12px; right: 12px; background: rgba(34,211,165,0.15); border: 1px solid rgba(34,211,165,0.4); color: var(--accent); font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 20px; }
.camp-body { padding: 18px; }
.camp-category { font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--accent2); font-weight: 600; margin-bottom: 8px; }
.camp-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; margin-bottom: 8px; line-height: 1.4; }
.camp-desc { font-size: 13px; color: var(--muted); line-height: 1.55; margin-bottom: 14px; }
.progress-wrap { margin-bottom: 14px; }
.progress-bar { height: 6px; background: var(--bg3); border-radius: 3px; overflow: hidden; }
.progress-fill { height: 100%; background: var(--accent); border-radius: 3px; }
.progress-labels { display: flex; justify-content: space-between; font-size: 12px; margin-top: 6px; color: var(--muted); }
.camp-footer { display: flex; justify-content: space-between; align-items: center; }
.donate-btn { background: var(--accent); color: #0b0f1a; border: none; border-radius: 8px; padding: 8px 18px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; }
.donate-btn:hover { background: #1db890; }
.camp-raised { font-size: 13px; color: var(--muted); }
.camp-raised strong { color: var(--text); font-weight: 600; }

/* FILTER ROW */
.filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px; }
.filter-btn { padding: 7px 16px; border-radius: 20px; font-size: 13px; cursor: pointer; border: 1px solid var(--border); background: transparent; color: var(--muted); transition: all .2s; font-family: 'DM Sans', sans-serif; }
.filter-btn.active { background: var(--accent); color: #0b0f1a; border-color: var(--accent); font-weight: 600; }
.filter-btn:hover:not(.active) { border-color: var(--accent); color: var(--accent); }

/* AUTH */
.auth-wrap { min-height: calc(100vh - 70px); display: flex; align-items: center; justify-content: center; padding: 40px 16px; background: radial-gradient(ellipse 60% 50% at 30% 50%, rgba(99,102,241,0.08), transparent), radial-gradient(ellipse 60% 50% at 70% 50%, rgba(34,211,165,0.06), transparent); }
.auth-card { width: 100%; max-width: 460px; background: var(--bg2); border: 1px solid var(--border); border-radius: 20px; padding: 40px; position: relative; overflow: hidden; }
.auth-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--accent), var(--accent2)); }
.auth-title { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 6px; }
.auth-sub { color: var(--muted); font-size: 14px; margin-bottom: 28px; }
.form-group { margin-bottom: 18px; }
.form-label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 7px; color: var(--muted); }
.form-input { width: 100%; padding: 12px 14px; background: var(--bg3); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color .2s; }
.form-input:focus { border-color: var(--accent); }
.form-input::placeholder { color: var(--muted); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.form-select { width: 100%; padding: 12px 14px; background: var(--bg3); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color .2s; appearance: none; }
.form-select:focus { border-color: var(--accent); }
.submit-btn { width: 100%; padding: 14px; background: var(--accent); color: #0b0f1a; border: none; border-radius: 10px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; margin-top: 8px; }
.submit-btn:hover { background: #1db890; transform: translateY(-1px); }
.submit-btn:disabled { opacity: .6; cursor: not-allowed; transform: none; }
.auth-switch { text-align: center; margin-top: 20px; font-size: 14px; color: var(--muted); }
.auth-switch a { color: var(--accent); cursor: pointer; font-weight: 500; }
.role-tabs { display: flex; gap: 8px; margin-bottom: 24px; }
.role-tab { flex: 1; padding: 10px; border: 1px solid var(--border); border-radius: 10px; background: transparent; color: var(--muted); cursor: pointer; text-align: center; font-size: 13px; font-family: 'DM Sans', sans-serif; transition: all .2s; }
.role-tab.active { background: rgba(34,211,165,0.12); border-color: var(--accent); color: var(--accent); font-weight: 600; }

/* ALERT */
.alert { padding: 12px 14px; border-radius: 10px; font-size: 13px; margin-bottom: 16px; display: flex; align-items: flex-start; gap: 8px; }
.alert.error { background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; }
.alert.success { background: rgba(34,211,165,0.12); border: 1px solid rgba(34,211,165,0.3); color: var(--accent); }
.alert.info { background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.3); color: #a5b4fc; }
.alert.warning { background: rgba(245,158,11,0.12); border: 1px solid rgba(245,158,11,0.3); color: var(--yellow); }

/* DASHBOARD */
.dash-layout { display: grid; grid-template-columns: 240px 1fr; min-height: calc(100vh - 70px); }
.sidebar { background: var(--bg2); border-right: 1px solid var(--border); padding: 24px 0; }
.sidebar-section { padding: 0 16px; margin-bottom: 24px; }
.sidebar-label { font-size: 11px; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); padding: 0 8px; margin-bottom: 8px; }
.sidebar-link { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; cursor: pointer; font-size: 14px; color: var(--muted); transition: all .2s; margin-bottom: 2px; }
.sidebar-link:hover, .sidebar-link.active { background: rgba(34,211,165,0.08); color: var(--text); }
.sidebar-link.active { border: 1px solid rgba(34,211,165,0.2); color: var(--accent); }
.sidebar-icon { font-size: 18px; }
.dash-content { padding: 32px; overflow-y: auto; }
.dash-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
.dash-title { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; }
.dash-sub { color: var(--muted); font-size: 14px; margin-top: 4px; }
.dash-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap: 16px; margin-bottom: 32px; }
.dash-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
.dash-card-label { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
.dash-card-value { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; }
.dash-card-value.green { color: var(--accent); }
.dash-card-value.purple { color: var(--accent2); }
.dash-card-value.yellow { color: var(--yellow); }

/* SCORE RING */
.score-ring-wrap { display: flex; align-items: center; gap: 24px; background: var(--bg2); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 16px; }
.score-ring { position: relative; width: 80px; height: 80px; flex-shrink: 0; }
.score-ring svg { transform: rotate(-90deg); }
.score-ring-text { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.score-ring-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; }
.score-checks { flex: 1; }
.score-check-item { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-bottom: 6px; color: var(--muted); }

/* MODAL */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
.modal { background: var(--bg2); border: 1px solid var(--border); border-radius: 20px; max-width: 600px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 32px; position: relative; }
.modal-close { position: absolute; top: 16px; right: 16px; background: var(--bg3); border: 1px solid var(--border); border-radius: 8px; padding: 6px 10px; cursor: pointer; color: var(--muted); font-size: 16px; }
.modal-close:hover { color: var(--text); }

/* SUBMIT */
.submit-wrap { max-width: 680px; margin: 0 auto; padding: 40px 32px; }
.form-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 16px; padding: 28px; margin-bottom: 20px; }
.form-card-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; margin-bottom: 18px; display: flex; align-items: center; gap: 8px; }
.form-textarea { width: 100%; padding: 12px 14px; background: var(--bg3); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color .2s; resize: vertical; min-height: 100px; }
.form-textarea:focus { border-color: var(--accent); }
.upload-zone { border: 2px dashed var(--border); border-radius: 12px; padding: 28px; text-align: center; cursor: pointer; transition: border-color .2s; background: var(--bg3); }
.upload-zone:hover { border-color: var(--accent); }
.upload-icon { font-size: 36px; margin-bottom: 8px; }
.upload-text { font-size: 14px; color: var(--muted); }

/* ADMIN TABLE */
.admin-table { width: 100%; border-collapse: collapse; }
.admin-table th { text-align: left; padding: 12px 16px; font-size: 12px; text-transform: uppercase; letter-spacing: .07em; color: var(--muted); border-bottom: 1px solid var(--border); }
.admin-table td { padding: 14px 16px; font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.04); vertical-align: middle; }
.admin-table tr:hover td { background: rgba(255,255,255,0.02); }
.status-badge { padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; display: inline-block; }
.status-badge.pending { background: rgba(245,158,11,0.15); color: var(--yellow); }
.status-badge.approved { background: rgba(34,211,165,0.15); color: var(--accent); }
.status-badge.rejected { background: rgba(239,68,68,0.15); color: var(--red); }
.status-badge.review { background: rgba(99,102,241,0.15); color: #a5b4fc; }
.action-btn { padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif; transition: all .2s; margin-right: 6px; }
.action-btn.approve { background: rgba(34,211,165,0.15); color: var(--accent); }
.action-btn.approve:hover { background: rgba(34,211,165,0.3); }
.action-btn.reject { background: rgba(239,68,68,0.1); color: var(--red); }
.action-btn.reject:hover { background: rgba(239,68,68,0.25); }

/* PAYMENT PAGE */
.payment-wrap { min-height: calc(100vh - 70px); display: flex; align-items: center; justify-content: center; padding: 40px 16px; background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(34,211,165,0.08), transparent); }
.payment-card { width: 100%; max-width: 520px; background: var(--bg2); border: 1px solid var(--border); border-radius: 24px; overflow: hidden; }
.payment-header { padding: 28px 32px; border-bottom: 1px solid var(--border); background: linear-gradient(135deg, rgba(34,211,165,0.06), rgba(99,102,241,0.06)); }
.payment-brand { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.payment-brand-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; }
.payment-brand-logo span { color: var(--accent); }
.payment-brand-tag { font-size: 11px; background: rgba(245,158,11,0.15); color: var(--yellow); border: 1px solid rgba(245,158,11,0.3); padding: 2px 8px; border-radius: 6px; font-weight: 600; }
.payment-campaign-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; margin-bottom: 6px; }
.payment-amount-display { font-family: 'Syne', sans-serif; font-size: 36px; font-weight: 800; color: var(--accent); }
.payment-amount-sub { font-size: 13px; color: var(--muted); margin-top: 2px; }
.payment-body { padding: 28px 32px; }
.payment-methods { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
.payment-method { flex: 1; min-width: 90px; padding: 12px 8px; border: 1px solid var(--border); border-radius: 12px; background: transparent; cursor: pointer; text-align: center; transition: all .2s; }
.payment-method.active { border-color: var(--accent); background: rgba(34,211,165,0.08); }
.payment-method:hover:not(.active) { border-color: var(--muted); }
.payment-method-icon { font-size: 22px; margin-bottom: 4px; }
.payment-method-label { font-size: 11px; color: var(--muted); font-weight: 600; }
.payment-method.active .payment-method-label { color: var(--accent); }
.upi-input-wrap { display: flex; gap: 10px; margin-bottom: 20px; }
.upi-input-wrap .form-input { flex: 1; }
.upi-verify-btn { padding: 12px 16px; background: var(--bg3); border: 1px solid var(--border); border-radius: 10px; color: var(--muted); font-size: 13px; cursor: pointer; white-space: nowrap; transition: all .2s; font-family: 'DM Sans', sans-serif; }
.upi-verify-btn:hover { border-color: var(--accent); color: var(--accent); }
.card-grid { display: grid; gap: 14px; }
.card-number-wrap { position: relative; }
.card-brand-preview { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); font-size: 20px; }
.netbanking-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
.bank-option { padding: 12px; border: 1px solid var(--border); border-radius: 10px; background: transparent; cursor: pointer; display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--muted); transition: all .2s; }
.bank-option.active { border-color: var(--accent); background: rgba(34,211,165,0.08); color: var(--text); }
.bank-option:hover:not(.active) { border-color: var(--muted); }
.bank-icon { font-size: 20px; }
.pay-now-btn { width: 100%; padding: 16px; background: linear-gradient(135deg, var(--accent), #1bb98e); color: #0b0f1a; border: none; border-radius: 12px; font-size: 16px; font-weight: 800; cursor: pointer; font-family: 'Syne', sans-serif; transition: all .2s; position: relative; overflow: hidden; }
.pay-now-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(34,211,165,0.35); }
.pay-now-btn:disabled { opacity: .7; cursor: not-allowed; transform: none; box-shadow: none; }
.pay-now-btn .btn-shimmer { position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); transform: translateX(-100%); animation: shimmer 1.5s infinite; }
@keyframes shimmer { to { transform: translateX(100%); } }
.payment-secure-note { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 12px; color: var(--muted); margin-top: 14px; }
.payment-summary-row { display: flex; justify-content: space-between; font-size: 13px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.04); }
.payment-summary-row.total { font-weight: 700; font-size: 15px; color: var(--text); border-bottom: none; margin-top: 4px; }
.payment-summary-row span:last-child { color: var(--muted); }
.payment-summary-row.total span:last-child { color: var(--accent); font-family: 'Syne', sans-serif; }

/* PAYMENT SUCCESS PAGE */
.success-wrap { min-height: calc(100vh - 70px); display: flex; align-items: center; justify-content: center; padding: 40px 16px; }
.success-card { width: 100%; max-width: 480px; background: var(--bg2); border: 1px solid rgba(34,211,165,0.3); border-radius: 24px; padding: 48px 40px; text-align: center; position: relative; overflow: hidden; }
.success-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, var(--accent), var(--accent2), var(--accent)); }
.success-glow { position: absolute; top: -60px; left: 50%; transform: translateX(-50%); width: 200px; height: 200px; background: radial-gradient(circle, rgba(34,211,165,0.15), transparent 70%); pointer-events: none; }
.success-icon-ring { width: 96px; height: 96px; border-radius: 50%; background: rgba(34,211,165,0.1); border: 2px solid rgba(34,211,165,0.4); display: flex; align-items: center; justify-content: center; font-size: 44px; margin: 0 auto 24px; position: relative; }
.success-icon-ring::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; border: 1px solid rgba(34,211,165,0.2); }
.success-title { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; margin-bottom: 10px; }
.success-subtitle { color: var(--muted); font-size: 15px; line-height: 1.6; margin-bottom: 32px; }
.success-amount { font-family: 'Syne', sans-serif; font-size: 48px; font-weight: 800; color: var(--accent); margin-bottom: 6px; }
.success-amount-label { font-size: 13px; color: var(--muted); margin-bottom: 28px; }
.txn-box { background: var(--bg3); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 28px; text-align: left; }
.txn-row { display: flex; justify-content: space-between; font-size: 13px; padding: 6px 0; }
.txn-row span:first-child { color: var(--muted); }
.txn-row span:last-child { font-weight: 600; }
.txn-id { color: var(--accent2) !important; font-family: monospace; font-size: 12px !important; }
.confetti-strip { display: flex; justify-content: center; gap: 8px; font-size: 22px; margin-bottom: 24px; }
.success-actions { display: flex; flex-direction: column; gap: 10px; }
.success-btn-primary { padding: 14px; background: var(--accent); color: #0b0f1a; border: none; border-radius: 10px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; }
.success-btn-primary:hover { background: #1db890; }
.success-btn-ghost { padding: 14px; background: transparent; color: var(--muted); border: 1px solid var(--border); border-radius: 10px; font-size: 14px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; }
.success-btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

/* TOAST */
.toast-container { position: fixed; bottom: 24px; right: 24px; z-index: 999; display: flex; flex-direction: column; gap: 8px; }
.toast { background: var(--bg2); border: 1px solid var(--border); border-radius: 12px; padding: 14px 18px; font-size: 14px; min-width: 260px; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 32px rgba(0,0,0,0.4); animation: fadeIn .3s ease; }
.toast.success { border-color: rgba(34,211,165,0.3); }
.toast.error { border-color: rgba(239,68,68,0.3); }

/* AVATAR / USER MENU */
.avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 14px; color: #0b0f1a; cursor: pointer; }
.user-menu { position: relative; }
.user-menu-dropdown { position: absolute; top: calc(100% + 8px); right: 0; background: var(--bg2); border: 1px solid var(--border); border-radius: 12px; padding: 8px; min-width: 180px; z-index: 200; }
.user-menu-item { padding: 9px 12px; border-radius: 8px; cursor: pointer; font-size: 13px; color: var(--muted); display: flex; align-items: center; gap: 8px; transition: all .2s; }
.user-menu-item:hover { background: var(--bg3); color: var(--text); }
.user-menu-item.danger:hover { color: var(--red); }

/* HOW IT WORKS */
.steps-row { display: flex; align-items: flex-start; max-width: 900px; margin: 0 auto; }
.step { flex: 1; text-align: center; padding: 0 16px; position: relative; }
.step:not(:last-child)::after { content: '→'; position: absolute; right: -4px; top: 18px; font-size: 20px; color: var(--muted); }
.step-num { width: 40px; height: 40px; border-radius: 50%; background: rgba(34,211,165,0.12); border: 1px solid rgba(34,211,165,0.3); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 800; color: var(--accent); margin: 0 auto 12px; }
.step-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 14px; margin-bottom: 6px; }
.step-desc { font-size: 12px; color: var(--muted); line-height: 1.5; }

/* FUND STAGES */
.fund-stages { display: flex; gap: 12px; margin-top: 12px; }
.fund-stage { flex: 1; background: var(--bg3); border: 1px solid var(--border); border-radius: 10px; padding: 12px; text-align: center; }
.fund-stage-pct { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; color: var(--accent); }
.fund-stage-label { font-size: 11px; color: var(--muted); margin-top: 4px; }

/* STAGED INFO */
.staged-info { background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.2); border-radius: 10px; padding: 14px; margin-bottom: 20px; }
.staged-info-title { font-size: 13px; font-weight: 600; color: #a5b4fc; margin-bottom: 10px; }
.staged-step { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 8px; }
.staged-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent2); margin-top: 5px; flex-shrink: 0; }
.staged-text { font-size: 12px; color: var(--muted); line-height: 1.5; }

/* AMOUNT PRESETS */
.amount-presets { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
.amount-preset { padding: 6px 14px; border: 1px solid var(--border); border-radius: 8px; font-size: 13px; cursor: pointer; background: transparent; color: var(--muted); transition: all .2s; }
.amount-preset:hover, .amount-preset.active { border-color: var(--accent); color: var(--accent); background: rgba(34,211,165,0.08); }

@keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
.fade-in { animation: fadeIn .4s ease forwards; }

@media (max-width: 768px) {
  .pillars { grid-template-columns: 1fr; }
  .dash-layout { grid-template-columns: 1fr; }
  .sidebar { display: none; }
  .form-row { grid-template-columns: 1fr; }
  .nav { padding: 14px 16px; }
  .hero { padding: 48px 16px 36px; }
  .section { padding: 40px 16px; }
  .steps-row { flex-direction: column; gap: 20px; }
  .step:not(:last-child)::after { display: none; }
  .payment-methods { gap: 6px; }
  .payment-body { padding: 20px; }
  .payment-header { padding: 20px; }
}
`;

// ── DATA ──────────────────────────────────────────────────────────────────────
const CAMPAIGNS = [
  { id: 1, emoji: "🏥", category: "Medical", title: "Heart Surgery for Ravi Kumar, 8", story: "Ravi was diagnosed with a congenital heart defect at birth. His family, daily-wage workers from Patna, cannot afford the life-saving surgery at AIIMS Delhi. Every rupee counts for this little fighter's future.", target: 450000, raised: 312000, score: 91, creator: "Sunita Kumar", donors: 284, days: 12 },
  { id: 2, emoji: "🎓", category: "Education", title: "College Fees for 5 Girls, Vidarbha", story: "Five girls from drought-affected Vidarbha secured seats at Nagpur University but face fee defaulting. First in their families to reach college — help them complete what they started.", target: 250000, raised: 187000, score: 88, creator: "NGO ShikshaDaan", donors: 156, days: 24 },
  { id: 3, emoji: "🌊", category: "Disaster", title: "Flood Relief — Assam 2025", story: "Over 2,000 families in Majuli island are displaced after severe floods. Relief kits, tarpaulins, and clean water are urgently needed before the next wave hits.", target: 800000, raised: 520000, score: 95, creator: "Assam Relief Cell", donors: 612, days: 6 },
  { id: 4, emoji: "👶", category: "Medical", title: "NICU Care for Premature Twins", story: "Twin girls born at 28 weeks in Kolkata are fighting for their lives in the NICU. The parents are daily-wage labourers; the ICU bill is growing every day.", target: 320000, raised: 89000, score: 78, creator: "Priya Banerjee", donors: 94, days: 18 },
  { id: 5, emoji: "🌱", category: "Community", title: "Solar Pumps for 3 Villages, Rajasthan", story: "Farmers in remote Barmer are walking 6 km daily for irrigation water. Three solar pumps would transform 200 families' lives and crop yields.", target: 600000, raised: 415000, score: 82, creator: "GreenRoots Foundation", donors: 331, days: 30 },
  { id: 6, emoji: "♿", category: "Disability", title: "Prosthetic Leg for Ramesh (Accident Survivor)", story: "Ramesh, a 34-year-old electrician from Pune, lost his leg in a work accident. With a prosthetic, he can return to supporting his wife and two children.", target: 180000, raised: 143000, score: 86, creator: "Prashant Desai", donors: 178, days: 9 },
];

const CATEGORIES = ["All", "Medical", "Education", "Disaster", "Community", "Disability"];
const fmt = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;
const genTxnId = () => "TXN" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();

// ── TOAST ─────────────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };
  return { toasts, add };
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [donateTarget, setDonateTarget] = useState(null); // { camp, amount }
  const [paymentResult, setPaymentResult] = useState(null);
  const [userMenu, setUserMenu] = useState(false);
  const { toasts, add: toast } = useToast();

  const go = (p) => { setPage(p); setUserMenu(false); window.scrollTo(0, 0); };

  const openDonate = (camp) => setDonateTarget({ camp, amount: "" });

  const proceedToPayment = (camp, amount) => {
    setDonateTarget(null);
    setPaymentResult(null);
    setPage("payment");
    // store for payment page
    window.__paymentData = { camp, amount };
  };

  const onPaymentSuccess = (result) => {
    setPaymentResult(result);
    go("payment-success");
  };

  const handleLogin = (u) => { setUser(u); toast(`Welcome back, ${u.name.split(" ")[0]}! 👋`); go(u.role === "admin" ? "admin" : "dashboard"); };
  const handleLogout = () => { setUser(null); toast("Logged out successfully"); go("home"); };

  return (
    <div className="app">
      <style>{STYLE}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => go("home")}>
          <span className="logo-dot" />
          Crowd<span>Aid</span>
        </div>
        <div className="nav-links">
          {!user && <>
            <button className="nav-btn ghost" onClick={() => go("browse")}>Browse Campaigns</button>
            <button className="nav-btn ghost" onClick={() => go("login")}>Login</button>
            <button className="nav-btn solid" onClick={() => go("register")}>Join Free</button>
          </>}
          {user && <>
            <button className="nav-btn ghost" onClick={() => go("browse")}>Browse</button>
            {user.role === "creator" && <button className="nav-btn solid" onClick={() => go("submit")}>+ Campaign</button>}
            <div className="user-menu">
              <div className="avatar" onClick={() => setUserMenu(v => !v)}>{user.name[0]}</div>
              {userMenu && (
                <div className="user-menu-dropdown">
                  <div className="user-menu-item">👤 {user.name}</div>
                  <div className="user-menu-item" style={{ fontSize: 11, color: "var(--muted)", paddingTop: 2, paddingBottom: 2 }}>{user.role.toUpperCase()}</div>
                  <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "6px 0" }} />
                  <div className="user-menu-item" onClick={() => go("dashboard")}>📊 Dashboard</div>
                  {user.role === "creator" && <div className="user-menu-item" onClick={() => go("submit")}>🚀 New Campaign</div>}
                  <div className="user-menu-item danger" onClick={handleLogout}>🚪 Logout</div>
                </div>
              )}
            </div>
          </>}
        </div>
      </nav>

      {/* PAGE ROUTER */}
      <div className="page">
        {page === "home" && <HomePage go={go} openDonate={openDonate} user={user} />}
        {page === "browse" && <BrowsePage go={go} openDonate={openDonate} user={user} />}
        {page === "login" && <LoginPage go={go} onLogin={handleLogin} />}
        {page === "register" && <RegisterPage go={go} onLogin={handleLogin} />}
        {page === "dashboard" && user && <DashboardPage user={user} go={go} toast={toast} openDonate={openDonate} />}
        {page === "admin" && user?.role === "admin" && <AdminPage user={user} go={go} toast={toast} />}
        {page === "submit" && user && <SubmitCampaignPage go={go} toast={toast} />}
        {page === "payment" && <PaymentPage go={go} toast={toast} user={user} onSuccess={onPaymentSuccess} />}
        {page === "payment-success" && <PaymentSuccessPage go={go} result={paymentResult} />}
      </div>

      {/* DONATE MODAL */}
      {donateTarget && (
        <DonateModal
          camp={donateTarget.camp}
          onClose={() => setDonateTarget(null)}
          toast={toast}
          user={user}
          go={go}
          onProceed={proceedToPayment}
        />
      )}

      {/* TOASTS */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.type === "success" ? "✅" : "❌"} {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────────────────────────────────
function HomePage({ go, openDonate, user }) {
  return (
    <div className="fade-in">
      <div className="hero">
        <div className="hero-badge">🛡️ AI-Verified Campaigns Only</div>
        <h1>Fundraising Built on <em>Trust</em> & Accountability</h1>
        <p>Every campaign verified by AI before you donate. Every rupee tracked through staged release. India's most accountable crowdfunding platform.</p>
        <div className="hero-cta">
          <button className="cta-btn primary" onClick={() => go("browse")}>Browse Campaigns</button>
          <button className="cta-btn secondary" onClick={() => go(user ? "submit" : "register")}>Start Fundraising</button>
        </div>
        <div className="stats-bar">
          <div className="stat-item"><div className="stat-num">₹1.2Cr+</div><div className="stat-label">Funds Raised</div></div>
          <div className="stat-item"><div className="stat-num">500+</div><div className="stat-label">Campaigns Verified</div></div>
          <div className="stat-item"><div className="stat-num">95%</div><div className="stat-label">Fraud Detected</div></div>
          <div className="stat-item"><div className="stat-num">10K+</div><div className="stat-label">Donors</div></div>
        </div>
      </div>

      <div className="pillars">
        {[
          { icon: "🤖", title: "AI Verification", desc: "6-layer fraud detection: NLP, document ELA, doctor NMC check, cost validation before any campaign goes live." },
          { icon: "📡", title: "Auto Spreading", desc: "Every verified campaign auto-broadcasts to thousands of category-matched donors via email, Telegram & push." },
          { icon: "🔒", title: "Staged Release", desc: "Funds released in 3 stages tied to treatment proof. No proof in 30 days? Donors get auto-refunded." },
        ].map(p => (
          <div key={p.title} className="pillar-card">
            <div className="pillar-icon">{p.icon}</div>
            <div className="pillar-title">{p.title}</div>
            <div className="pillar-desc">{p.desc}</div>
          </div>
        ))}
      </div>

      <div className="section" style={{ textAlign: "center" }}>
        <div className="section-head">How CrowdAid Works</div>
        <div className="section-sub">From submission to funds — fully verified, fully accountable</div>
        <div className="steps-row">
          {[
            { n: 1, t: "Submit", d: "Creator fills campaign details and uploads medical/legal documents." },
            { n: 2, t: "AI Verify", d: "Our 6-check engine scores the campaign for authenticity." },
            { n: 3, t: "Go Live", d: "Score ≥ 70% auto-approves; lower scores go to admin review." },
            { n: 4, t: "Auto Spread", d: "Broadcasts to thousands of matching donors instantly." },
            { n: 5, t: "Staged Funds", d: "30% → 40% → 30% released as proofs are uploaded." },
          ].map(s => (
            <div key={s.n} className="step">
              <div className="step-num">{s.n}</div>
              <div className="step-title">{s.t}</div>
              <div className="step-desc">{s.d}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="dash-header">
          <div>
            <div className="section-head">Featured Campaigns</div>
            <div className="section-sub">All verified by our AI engine</div>
          </div>
          <button className="nav-btn ghost" onClick={() => go("browse")}>View All →</button>
        </div>
        <div className="campaign-grid">
          {CAMPAIGNS.slice(0, 3).map(c => <CampCard key={c.id} c={c} onDonate={() => openDonate(c)} />)}
        </div>
      </div>
    </div>
  );
}

// ── BROWSE ────────────────────────────────────────────────────────────────────
function BrowsePage({ go, openDonate }) {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = CAMPAIGNS.filter(c =>
    (cat === "All" || c.category === cat) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="section fade-in">
      <div className="section-head">Browse Campaigns</div>
      <div className="section-sub">{CAMPAIGNS.length} verified campaigns live right now</div>
      <input className="form-input" placeholder="🔍  Search campaigns..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 16, maxWidth: 400 }} />
      <div className="filter-row">
        {CATEGORIES.map(c => <button key={c} className={`filter-btn ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {filtered.length === 0
        ? <div style={{ color: "var(--muted)", padding: "40px 0", textAlign: "center" }}>No campaigns found for "{search}"</div>
        : <div className="campaign-grid">{filtered.map(c => <CampCard key={c.id} c={c} onDonate={() => openDonate(c)} />)}</div>
      }
    </div>
  );
}

// ── CAMP CARD ─────────────────────────────────────────────────────────────────
function CampCard({ c, onDonate }) {
  const pct = Math.round((c.raised / c.target) * 100);
  return (
    <div className="camp-card">
      <div className="camp-img">
        {c.emoji}
        <span className="camp-score-badge">⚡ {c.score}% verified</span>
      </div>
      <div className="camp-body">
        <div className="camp-category">{c.category}</div>
        <div className="camp-title">{c.title}</div>
        <div className="camp-desc">{c.story.slice(0, 90)}...</div>
        <div className="progress-wrap">
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
          <div className="progress-labels"><span>{pct}% funded</span><span>{c.days}d left</span></div>
        </div>
        <div className="camp-footer">
          <div className="camp-raised">Raised <strong>{fmt(c.raised)}</strong> of {fmt(c.target)}</div>
          <button className="donate-btn" onClick={onDonate}>Donate</button>
        </div>
      </div>
    </div>
  );
}

// ── LOGIN ─────────────────────────────────────────────────────────────────────
function LoginPage({ go, onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const DEMO = [
    { email: "donor@demo.com", password: "demo123", name: "Arjun Sharma", role: "donor" },
    { email: "creator@demo.com", password: "demo123", name: "Priya Singh", role: "creator" },
    { email: "admin@demo.com", password: "admin123", name: "Admin User", role: "admin" },
  ];

  const handleSubmit = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      const u = DEMO.find(d => d.email === email && d.password === pass);
      if (u) onLogin(u);
      else { setErr("Invalid credentials. Use the demo accounts below."); setLoading(false); }
    }, 900);
  };

  return (
    <div className="auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-title">Welcome back 👋</div>
        <div className="auth-sub">Login to your CrowdAid account</div>
        <div className="alert info">
          <span>ℹ️</span>
          <div><strong>Demo accounts:</strong><br />donor@demo.com / demo123 &nbsp;•&nbsp; creator@demo.com / demo123<br />admin@demo.com / admin123</div>
        </div>
        {err && <div className="alert error">⚠️ {err}</div>}
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input className="form-input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>
        <button className="submit-btn" onClick={handleSubmit} disabled={loading || !email || !pass}>
          {loading ? "Logging in..." : "Login to CrowdAid"}
        </button>
        <div className="auth-switch">Don't have an account? <a onClick={() => go("register")}>Create one free</a></div>
      </div>
    </div>
  );
}

// ── REGISTER ──────────────────────────────────────────────────────────────────
function RegisterPage({ go, onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", role: "donor" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    setErr("");
    if (!form.name || !form.email || !form.password) return setErr("Please fill all required fields.");
    if (form.password !== form.confirm) return setErr("Passwords do not match.");
    if (form.password.length < 6) return setErr("Password must be at least 6 characters.");
    setLoading(true);
    setTimeout(() => onLogin({ name: form.name, email: form.email, role: form.role }), 1000);
  };

  return (
    <div className="auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-title">Join CrowdAid 🌟</div>
        <div className="auth-sub">Create your free account</div>
        <div className="role-tabs">
          <button className={`role-tab ${form.role === "donor" ? "active" : ""}`} onClick={() => setForm(f => ({ ...f, role: "donor" }))}>💝 I want to Donate</button>
          <button className={`role-tab ${form.role === "creator" ? "active" : ""}`} onClick={() => setForm(f => ({ ...f, role: "creator" }))}>🚀 I need Funds</button>
        </div>
        {err && <div className="alert error">⚠️ {err}</div>}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input className="form-input" placeholder="Rahul Sharma" value={form.name} onChange={set("name")} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" placeholder="9876543210" value={form.phone} onChange={set("phone")} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input className="form-input" type="password" placeholder="Min. 6 chars" value={form.password} onChange={set("password")} />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm *</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.confirm} onChange={set("confirm")} />
          </div>
        </div>
        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating account..." : `Create ${form.role === "donor" ? "Donor" : "Creator"} Account`}
        </button>
        <div className="auth-switch">Already have an account? <a onClick={() => go("login")}>Login</a></div>
      </div>
    </div>
  );
}

// ── DONATE MODAL (amount selection only) ─────────────────────────────────────
function DonateModal({ camp, onClose, toast, user, go, onProceed }) {
  const [amount, setAmount] = useState("");
  const [preset, setPreset] = useState(null);
  const presets = [500, 1000, 2000, 5000];
  const pct = Math.round((camp.raised / camp.target) * 100);

  const handleProceed = () => {
    if (!user) { toast("Please login to donate", "error"); go("login"); onClose(); return; }
    if (!amount || isNaN(amount) || Number(amount) < 1) { toast("Enter a valid amount", "error"); return; }
    onProceed(camp, Number(amount));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal fade-in" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{camp.emoji}</div>
        <div style={{ fontSize: 11, color: "var(--accent2)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 6 }}>{camp.category}</div>
        <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 8, lineHeight: 1.3 }}>{camp.title}</div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
          <span style={{ background: "rgba(34,211,165,0.12)", border: "1px solid rgba(34,211,165,0.3)", color: "var(--accent)", fontSize: 12, padding: "3px 10px", borderRadius: 20 }}>⚡ {camp.score}% AI Verified</span>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>by {camp.creator}</span>
        </div>
        <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, marginBottom: 16 }}>{camp.story}</div>
        <div className="progress-wrap">
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
          <div className="progress-labels"><span><strong style={{ color: "var(--text)" }}>{fmt(camp.raised)}</strong> raised ({pct}%)</span><span>Goal: {fmt(camp.target)}</span></div>
        </div>
        <div className="staged-info">
          <div className="staged-info-title">🔒 Your money is fully protected</div>
          <div className="staged-step"><div className="staged-dot" /><div className="staged-text"><strong>30%</strong> released when campaign is verified and live</div></div>
          <div className="staged-step"><div className="staged-dot" /><div className="staged-text"><strong>40%</strong> released when hospital admission proof is uploaded</div></div>
          <div className="staged-step"><div className="staged-dot" /><div className="staged-text"><strong>30%</strong> on discharge summary. No proof in 30 days = auto-refunded.</div></div>
        </div>
        <div className="amount-presets">
          {presets.map(p => <button key={p} className={`amount-preset ${preset === p ? "active" : ""}`} onClick={() => { setPreset(p); setAmount(String(p)); }}>₹{p.toLocaleString()}</button>)}
        </div>
        <input
          className="form-input" type="number" placeholder="Or enter custom amount (₹)"
          value={amount} onChange={e => { setAmount(e.target.value); setPreset(null); }}
          style={{ marginBottom: 14 }}
        />
        <button className="submit-btn" onClick={handleProceed} disabled={!amount}>
          Proceed to Payment →
        </button>
        <div style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 10 }}>🔐 Secured · UPI / Card / NetBanking</div>
      </div>
    </div>
  );
}

// ── PAYMENT PAGE ──────────────────────────────────────────────────────────────
function PaymentPage({ go, toast, user, onSuccess }) {
  const data = window.__paymentData || { camp: CAMPAIGNS[0], amount: 500 };
  const { camp, amount } = data;

  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [upiVerified, setUpiVerified] = useState(false);
  const [verifyingUpi, setVerifyingUpi] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  const platformFee = Math.round(amount * 0.005);
  const total = amount + platformFee;

  const formatCard = (val) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExp = (val) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 4);
    return cleaned.length >= 3 ? cleaned.slice(0, 2) + "/" + cleaned.slice(2) : cleaned;
  };

  const verifyUpi = () => {
    if (!upiId.includes("@")) { toast("Enter a valid UPI ID (e.g. name@upi)", "error"); return; }
    setVerifyingUpi(true);
    setTimeout(() => { setVerifyingUpi(false); setUpiVerified(true); toast("UPI ID verified ✅"); }, 1200);
  };

  const canPay = () => {
    if (method === "upi") return upiVerified;
    if (method === "card") return cardNum.replace(/\s/g, "").length === 16 && cardName && cardExp.includes("/") && cardCvv.length === 3;
    if (method === "netbanking") return !!selectedBank;
    if (method === "wallet") return true;
    return false;
  };

  const PROCESSING_STEPS = [
    "Connecting to payment gateway...",
    "Authenticating transaction...",
    "Verifying with bank...",
    "Securing funds in escrow...",
    "Payment confirmed!",
  ];

  const handlePay = () => {
    setProcessing(true);
    setProcessingStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProcessingStep(step);
      if (step >= PROCESSING_STEPS.length - 1) {
        clearInterval(interval);
        setTimeout(() => {
          onSuccess({
            camp,
            amount,
            total,
            platformFee,
            method,
            txnId: genTxnId(),
            upiId: method === "upi" ? upiId : null,
            bank: method === "netbanking" ? selectedBank : null,
            time: new Date().toLocaleString("en-IN"),
            donor: user?.name || "Anonymous Donor",
          });
        }, 600);
      }
    }, 700);
  };

  const BANKS = [
    { name: "SBI", icon: "🏦" },
    { name: "HDFC", icon: "🏛️" },
    { name: "ICICI", icon: "🏢" },
    { name: "Axis", icon: "💼" },
    { name: "Kotak", icon: "🏩" },
    { name: "PNB", icon: "🏪" },
  ];

  return (
    <div className="payment-wrap fade-in">
      <div className="payment-card">
        {/* HEADER */}
        <div className="payment-header">
          <div className="payment-brand">
            <div className="payment-brand-logo">Crowd<span>Aid</span> Pay</div>
            <span className="payment-brand-tag">DEMO MODE</span>
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>Donating to</div>
          <div className="payment-campaign-title">{camp.emoji} {camp.title}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 14 }}>
            <div className="payment-amount-display">₹{amount.toLocaleString()}</div>
          </div>
          <div className="payment-amount-sub">+ ₹{platformFee} platform fee = <strong>₹{total.toLocaleString()}</strong> total</div>
        </div>

        {/* BODY */}
        <div className="payment-body">
          {processing ? (
            <ProcessingScreen step={processingStep} steps={PROCESSING_STEPS} />
          ) : (
            <>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14, fontWeight: 600 }}>SELECT PAYMENT METHOD</div>
              <div className="payment-methods">
                {[
                  { id: "upi", icon: "📱", label: "UPI" },
                  { id: "card", icon: "💳", label: "Card" },
                  { id: "netbanking", icon: "🏦", label: "Net Banking" },
                  { id: "wallet", icon: "👛", label: "Wallet" },
                ].map(m => (
                  <div key={m.id} className={`payment-method ${method === m.id ? "active" : ""}`} onClick={() => setMethod(m.id)}>
                    <div className="payment-method-icon">{m.icon}</div>
                    <div className="payment-method-label">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* UPI */}
              {method === "upi" && (
                <div>
                  <div className="alert warning" style={{ marginBottom: 16 }}>
                    🧪 <strong>Demo Mode:</strong> Enter any UPI ID (must contain @) and click Verify. No real payment will be made.
                  </div>
                  <div className="form-group">
                    <label className="form-label">UPI ID</label>
                    <div className="upi-input-wrap">
                      <input className="form-input" placeholder="yourname@upi" value={upiId}
                        onChange={e => { setUpiId(e.target.value); setUpiVerified(false); }}
                        style={{ borderColor: upiVerified ? "var(--accent)" : "" }}
                      />
                      <button className="upi-verify-btn" onClick={verifyUpi} disabled={verifyingUpi || !upiId}>
                        {verifyingUpi ? "Verifying..." : upiVerified ? "✅ Verified" : "Verify"}
                      </button>
                    </div>
                    {upiVerified && <div style={{ fontSize: 12, color: "var(--accent)", marginTop: 4 }}>✅ UPI ID verified — ready to pay</div>}
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
                    {["user@okaxis", "name@ybl", "phone@paytm", "user@icici"].map(id => (
                      <button key={id} className="amount-preset" onClick={() => { setUpiId(id); setUpiVerified(false); }} style={{ fontSize: 12 }}>{id}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* CARD */}
              {method === "card" && (
                <div>
                  <div className="alert warning" style={{ marginBottom: 16 }}>
                    🧪 <strong>Demo Mode:</strong> Enter any 16-digit card number. No real payment will be made.
                  </div>
                  <div className="card-grid">
                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <div className="card-number-wrap">
                        <input className="form-input" placeholder="1234 5678 9012 3456" value={cardNum}
                          onChange={e => setCardNum(formatCard(e.target.value))} maxLength={19} />
                        <div className="card-brand-preview">
                          {cardNum.startsWith("4") ? "💙" : cardNum.startsWith("5") ? "🟠" : cardNum.startsWith("6") ? "🔴" : "💳"}
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Cardholder Name</label>
                      <input className="form-input" placeholder="RAHUL SHARMA" value={cardName}
                        onChange={e => setCardName(e.target.value.toUpperCase())} />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Expiry (MM/YY)</label>
                        <input className="form-input" placeholder="12/27" value={cardExp}
                          onChange={e => setCardExp(formatExp(e.target.value))} maxLength={5} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV</label>
                        <input className="form-input" placeholder="•••" type="password" value={cardCvv}
                          onChange={e => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} maxLength={3} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* NET BANKING */}
              {method === "netbanking" && (
                <div>
                  <div className="alert warning" style={{ marginBottom: 16 }}>
                    🧪 <strong>Demo Mode:</strong> Select any bank and click Pay. No real payment will be made.
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Your Bank</label>
                    <div className="netbanking-grid">
                      {BANKS.map(b => (
                        <div key={b.name} className={`bank-option ${selectedBank === b.name ? "active" : ""}`}
                          onClick={() => setSelectedBank(b.name)}>
                          <span className="bank-icon">{b.icon}</span>{b.name} Bank
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Or select other bank</label>
                    <select className="form-select" value={selectedBank || ""} onChange={e => setSelectedBank(e.target.value)}>
                      <option value="">-- Select bank --</option>
                      <option>Bank of Baroda</option>
                      <option>Canara Bank</option>
                      <option>Union Bank</option>
                      <option>Yes Bank</option>
                      <option>IndusInd Bank</option>
                      <option>Federal Bank</option>
                    </select>
                  </div>
                </div>
              )}

              {/* WALLET */}
              {method === "wallet" && (
                <div>
                  <div className="alert warning" style={{ marginBottom: 16 }}>
                    🧪 <strong>Demo Mode:</strong> Select any wallet and click Pay. No real payment will be made.
                  </div>
                  <div className="netbanking-grid" style={{ marginBottom: 20 }}>
                    {[
                      { name: "Paytm", icon: "💙" },
                      { name: "PhonePe", icon: "💜" },
                      { name: "Amazon Pay", icon: "🟠" },
                      { name: "MobiKwik", icon: "🔵" },
                    ].map(w => (
                      <div key={w.name} className={`bank-option ${selectedBank === w.name ? "active" : ""}`}
                        onClick={() => setSelectedBank(w.name)}>
                        <span className="bank-icon">{w.icon}</span>{w.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ORDER SUMMARY */}
              <div className="form-card" style={{ padding: "16px 20px", marginBottom: 20 }}>
                <div className="payment-summary-row"><span>Donation Amount</span><span>₹{amount.toLocaleString()}</span></div>
                <div className="payment-summary-row"><span>Platform Fee (0.5%)</span><span>₹{platformFee}</span></div>
                <div className="payment-summary-row total"><span>Total Payable</span><span>₹{total.toLocaleString()}</span></div>
              </div>

              <button className="pay-now-btn" onClick={handlePay} disabled={!canPay()}>
                {processing ? <span className="btn-shimmer" /> : null}
                🔒 Pay ₹{total.toLocaleString()} — {method === "upi" ? "via UPI" : method === "card" ? "via Card" : method === "netbanking" ? "via NetBanking" : "via Wallet"}
              </button>

              <div className="payment-secure-note">
                🔐 256-bit SSL Secured &nbsp;•&nbsp; Demo mode — no real payment &nbsp;•&nbsp; PCI DSS Compliant
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── PROCESSING SCREEN ─────────────────────────────────────────────────────────
function ProcessingScreen({ step, steps }) {
  return (
    <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
      <div style={{ fontSize: 56, marginBottom: 20 }}>
        {step < steps.length - 1 ? "⏳" : "✅"}
      </div>
      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 24 }}>
        Processing Payment...
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, textAlign: "left", marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "10px 14px", borderRadius: 10,
            background: i < step ? "rgba(34,211,165,0.08)" : i === step ? "rgba(99,102,241,0.08)" : "var(--bg3)",
            border: `1px solid ${i < step ? "rgba(34,211,165,0.3)" : i === step ? "rgba(99,102,241,0.3)" : "var(--border)"}`,
            transition: "all .3s",
          }}>
            <span style={{ fontSize: 18 }}>
              {i < step ? "✅" : i === step ? "⏳" : "⭕"}
            </span>
            <span style={{ fontSize: 13, color: i < step ? "var(--accent)" : i === step ? "#a5b4fc" : "var(--muted)" }}>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>Please do not close this window</div>
    </div>
  );
}

// ── PAYMENT SUCCESS PAGE ──────────────────────────────────────────────────────
function PaymentSuccessPage({ go, result }) {
  if (!result) { go("home"); return null; }
  const { camp, amount, total, platformFee, method, txnId, upiId, bank, time, donor } = result;

  const methodLabel = method === "upi" ? `UPI (${upiId})` : method === "card" ? "Debit/Credit Card" : method === "netbanking" ? `Net Banking (${bank})` : `Wallet`;

  return (
    <div className="success-wrap fade-in">
      <div className="success-card">
        <div className="success-glow" />
        <div className="confetti-strip">🎉 💝 🌟 💚 🎊</div>
        <div className="success-icon-ring">✅</div>
        <div className="success-title">Payment Successful!</div>
        <div className="success-subtitle">
          Your donation has been received and is now protected in escrow. You'll receive an email confirmation shortly.
        </div>
        <div className="success-amount">₹{amount.toLocaleString()}</div>
        <div className="success-amount-label">donated to <strong>{camp.emoji} {camp.title}</strong></div>

        <div className="txn-box">
          <div className="txn-row"><span>Transaction ID</span><span className="txn-id">{txnId}</span></div>
          <div className="txn-row"><span>Payment Method</span><span>{methodLabel}</span></div>
          <div className="txn-row"><span>Donation Amount</span><span>₹{amount.toLocaleString()}</span></div>
          <div className="txn-row"><span>Platform Fee</span><span>₹{platformFee}</span></div>
          <div className="txn-row"><span>Total Charged</span><span style={{ color: "var(--accent)", fontWeight: 700 }}>₹{total.toLocaleString()}</span></div>
          <div className="txn-row"><span>Donor</span><span>{donor}</span></div>
          <div className="txn-row"><span>Date & Time</span><span>{time}</span></div>
          <div className="txn-row"><span>Status</span><span style={{ color: "var(--accent)" }}>✅ Confirmed</span></div>
        </div>

        <div className="alert info" style={{ textAlign: "left", marginBottom: 24 }}>
          <span>🔒</span>
          <div style={{ fontSize: 12 }}>
            <strong>Fund Release Schedule:</strong><br />
            30% → Campaign Verified (Done) &nbsp;•&nbsp; 40% → Admission Proof &nbsp;•&nbsp; 30% → Discharge Summary.<br />
            If proof isn't uploaded within 30 days, your ₹{amount.toLocaleString()} will be auto-refunded.
          </div>
        </div>

        <div className="success-actions">
          <button className="success-btn-primary" onClick={() => go("browse")}>🔍 Donate to Another Campaign</button>
          <button className="success-btn-ghost" onClick={() => go("dashboard")}>📊 View My Dashboard</button>
          <button className="success-btn-ghost" onClick={() => go("home")}>🏠 Back to Home</button>
        </div>

        <div style={{ marginTop: 20, fontSize: 12, color: "var(--muted)", textAlign: "center" }}>
          🧪 This was a demo payment. No real money was charged.
        </div>
      </div>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
function DashboardPage({ user, go, toast, openDonate }) {
  const [tab, setTab] = useState("overview");
  const isDonor = user.role === "donor";

  const links = isDonor
    ? [["overview", "📊", "Overview"], ["donations", "💝", "My Donations"], ["discover", "🔍", "Discover"], ["alerts", "🔔", "Alerts"]]
    : [["overview", "📊", "Overview"], ["campaigns", "🚀", "My Campaigns"], ["funds", "💰", "Funds"], ["proofs", "📋", "Upload Proofs"]];

  return (
    <div className="dash-layout fade-in">
      <div className="sidebar">
        <div className="sidebar-section">
          <div style={{ padding: "8px 8px 16px", borderBottom: "1px solid var(--border)", marginBottom: 16 }}>
            <div className="avatar" style={{ width: 44, height: 44, fontSize: 18, marginBottom: 10 }}>{user.name[0]}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{user.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, textTransform: "capitalize" }}>{user.role} Account</div>
          </div>
          <div className="sidebar-label">Navigation</div>
          {links.map(([id, icon, label]) => (
            <div key={id} className={`sidebar-link ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>
              <span className="sidebar-icon">{icon}</span>{label}
            </div>
          ))}
          <div className="sidebar-link" onClick={() => go("browse")}><span className="sidebar-icon">🌍</span>Browse All</div>
          {!isDonor && <div className="sidebar-link" onClick={() => go("submit")}><span className="sidebar-icon">➕</span>New Campaign</div>}
        </div>
      </div>

      <div className="dash-content">
        {tab === "overview" && (
          <div>
            <div className="dash-header">
              <div>
                <div className="dash-title">Hello, {user.name.split(" ")[0]} 👋</div>
                <div className="dash-sub">{new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
              </div>
            </div>
            <div className="dash-cards">
              {isDonor ? <>
                <div className="dash-card"><div className="dash-card-label">Total Donated</div><div className="dash-card-value green">₹8,400</div></div>
                <div className="dash-card"><div className="dash-card-label">Campaigns Supported</div><div className="dash-card-value purple">7</div></div>
                <div className="dash-card"><div className="dash-card-label">Lives Impacted</div><div className="dash-card-value yellow">23</div></div>
                <div className="dash-card"><div className="dash-card-label">Pending Proofs</div><div className="dash-card-value">2</div></div>
              </> : <>
                <div className="dash-card"><div className="dash-card-label">Total Raised</div><div className="dash-card-value green">₹3.1L</div></div>
                <div className="dash-card"><div className="dash-card-label">Active Campaigns</div><div className="dash-card-value purple">2</div></div>
                <div className="dash-card"><div className="dash-card-label">Total Donors</div><div className="dash-card-value yellow">284</div></div>
                <div className="dash-card"><div className="dash-card-label">Funds Released</div><div className="dash-card-value green">₹1.2L</div></div>
              </>}
            </div>
            <div style={{ fontFamily: "Syne,sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Active Campaigns</div>
            <div className="campaign-grid">
              {CAMPAIGNS.slice(0, 3).map(c => <CampCard key={c.id} c={c} onDonate={() => openDonate(c)} />)}
            </div>
          </div>
        )}

        {tab === "donations" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>My Donations</div>
            <div className="form-card">
              <table className="admin-table">
                <thead><tr><th>Campaign</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { camp: "Heart Surgery for Ravi Kumar", amount: 2000, date: "8 Mar 2025", status: "approved" },
                    { camp: "Flood Relief — Assam 2025", amount: 1500, date: "2 Mar 2025", status: "pending" },
                    { camp: "College Fees for 5 Girls", amount: 3000, date: "18 Feb 2025", status: "approved" },
                    { camp: "Solar Pumps — Rajasthan", amount: 900, date: "10 Feb 2025", status: "pending" },
                    { camp: "NICU Care for Premature Twins", amount: 1000, date: "3 Feb 2025", status: "review" },
                  ].map((it, i) => (
                    <tr key={i}>
                      <td>{it.camp}</td>
                      <td style={{ color: "var(--accent)", fontWeight: 600 }}>₹{it.amount.toLocaleString()}</td>
                      <td style={{ color: "var(--muted)" }}>{it.date}</td>
                      <td><span className={`status-badge ${it.status}`}>{it.status === "approved" ? "Proof Uploaded" : it.status === "pending" ? "Active" : "Proof Pending"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "discover" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>Discover Campaigns</div>
            <div className="campaign-grid">{CAMPAIGNS.map(c => <CampCard key={c.id} c={c} onDonate={() => openDonate(c)} />)}</div>
          </div>
        )}

        {tab === "alerts" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 8 }}>Alert Preferences</div>
            <div className="section-sub" style={{ marginBottom: 24 }}>Get notified when new verified campaigns match your interests</div>
            {["Medical", "Education", "Disaster", "Community", "Disability"].map((cat, i) => (
              <div key={cat} className="form-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", marginBottom: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 3 }}>{cat}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Email + push alerts for {cat.toLowerCase()} campaigns</div>
                </div>
                <div style={{ width: 44, height: 24, background: i !== 4 ? "var(--accent)" : "var(--bg3)", borderRadius: 12, position: "relative", cursor: "pointer", border: "1px solid var(--border)" }}>
                  <div style={{ position: "absolute", top: 2, left: i !== 4 ? 20 : 2, width: 18, height: 18, borderRadius: "50%", background: i !== 4 ? "#0b0f1a" : "var(--muted)", transition: "left .2s" }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "campaigns" && (
          <div>
            <div className="dash-header">
              <div className="dash-title">My Campaigns</div>
              <button className="nav-btn solid" onClick={() => go("submit")}>+ New</button>
            </div>
            {CAMPAIGNS.slice(0, 2).map(c => {
              const pct = Math.round((c.raised / c.target) * 100);
              return (
                <div key={c.id} className="form-card" style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{c.emoji} {c.title}</div>
                      <span className="status-badge approved">✓ Live</span>
                    </div>
                    <div style={{ fontSize: 22, fontFamily: "Syne,sans-serif", fontWeight: 800, color: "var(--accent)" }}>{fmt(c.raised)}</div>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 8 }}><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--muted)" }}>
                    <span>{pct}% of {fmt(c.target)} goal</span>
                    <span>{c.donors} donors • {c.days}d left</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "funds" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>Fund Release Tracker</div>
            <div className="form-card">
              <div className="form-card-title">🔒 Heart Surgery for Ravi Kumar — Staged Release</div>
              <div className="fund-stages">
                <div className="fund-stage" style={{ border: "1px solid rgba(34,211,165,0.4)" }}>
                  <div className="fund-stage-pct">30%</div>
                  <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, marginTop: 2 }}>✅ Released</div>
                  <div className="fund-stage-label">Campaign verified</div>
                </div>
                <div className="fund-stage" style={{ border: "1px solid rgba(34,211,165,0.4)" }}>
                  <div className="fund-stage-pct">40%</div>
                  <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, marginTop: 2 }}>✅ Released</div>
                  <div className="fund-stage-label">Admission bill uploaded</div>
                </div>
                <div className="fund-stage">
                  <div className="fund-stage-pct" style={{ color: "var(--muted)" }}>30%</div>
                  <div style={{ fontSize: 12, color: "var(--yellow)", fontWeight: 600, marginTop: 2 }}>⏳ Pending</div>
                  <div className="fund-stage-label">Discharge summary needed</div>
                </div>
              </div>
              <div className="alert info" style={{ marginTop: 16 }}>⏰ Upload discharge summary within 14 days or ₹93,600 will be auto-refunded to donors.</div>
            </div>
          </div>
        )}

        {tab === "proofs" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 8 }}>Upload Proofs</div>
            <div className="section-sub" style={{ marginBottom: 24 }}>Upload treatment proof to unlock the next fund tranche</div>
            <div className="form-card">
              <div className="form-card-title">📋 Heart Surgery for Ravi Kumar — Stage 3</div>
              <div className="alert info">Upload discharge summary to release final 30% (₹93,600)</div>
              <div className="form-group">
                <label className="form-label">Document Type</label>
                <select className="form-select"><option>Discharge Summary</option><option>Final Medical Bill</option><option>Treatment Certificate</option></select>
              </div>
              <div className="upload-zone" onClick={() => toast("File upload ready — connect to backend!")}>
                <div className="upload-icon">📎</div>
                <div className="upload-text">Click to upload PDF or JPG (max 5MB)</div>
              </div>
              <button className="submit-btn" style={{ marginTop: 16 }} onClick={() => toast("Proof submitted for review!")}>Submit Proof</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── SUBMIT CAMPAIGN ───────────────────────────────────────────────────────────
function SubmitCampaignPage({ go, toast }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title: "", category: "", target: "", story: "", beneficiary: "", hospital: "", doctor: "" });
  const [scoring, setScoring] = useState(false);
  const [score, setScore] = useState(null);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const runVerification = () => {
    setScoring(true);
    setTimeout(() => { setScore(Math.floor(Math.random() * 25) + 68); setScoring(false); setStep(3); }, 2500);
  };

  return (
    <div className="submit-wrap fade-in">
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "Syne,sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Start a Campaign 🚀</div>
        <div style={{ color: "var(--muted)", fontSize: 15 }}>AI verifies your campaign to maximise donor trust.</div>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", marginBottom: 32 }}>
        {["Campaign Details", "Documents", "AI Result"].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center", background: step > i + 1 ? "var(--accent)" : step === i + 1 ? "rgba(34,211,165,0.2)" : "var(--bg3)", border: `1px solid ${step >= i + 1 ? "var(--accent)" : "var(--border)"}`, color: step > i + 1 ? "#0b0f1a" : "var(--text)", fontWeight: 700, fontSize: 13 }}>{step > i + 1 ? "✓" : i + 1}</div>
            <div style={{ fontSize: 12, color: step === i + 1 ? "var(--text)" : "var(--muted)" }}>{s}</div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          <div className="form-card">
            <div className="form-card-title">📝 Campaign Information</div>
            <div className="form-group">
              <label className="form-label">Campaign Title *</label>
              <input className="form-input" placeholder="e.g. Heart surgery for my 6-year-old daughter" value={form.title} onChange={set("title")} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select className="form-select" value={form.category} onChange={set("category")}>
                  <option value="">Select category</option>
                  {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Target Amount (₹) *</label>
                <input className="form-input" type="number" placeholder="e.g. 350000" value={form.target} onChange={set("target")} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Your Story *</label>
              <textarea className="form-textarea" placeholder="Explain the situation in detail..." value={form.story} onChange={set("story")} />
            </div>
          </div>
          <div className="form-card">
            <div className="form-card-title">🏥 Medical Details (for AI verification)</div>
            <div className="form-group">
              <label className="form-label">Beneficiary Full Name</label>
              <input className="form-input" placeholder="Patient name" value={form.beneficiary} onChange={set("beneficiary")} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Hospital & City</label>
                <input className="form-input" placeholder="e.g. AIIMS, New Delhi" value={form.hospital} onChange={set("hospital")} />
              </div>
              <div className="form-group">
                <label className="form-label">Doctor NMC Reg. No.</label>
                <input className="form-input" placeholder="e.g. MH-12345" value={form.doctor} onChange={set("doctor")} />
              </div>
            </div>
          </div>
          <button className="submit-btn" onClick={() => setStep(2)} disabled={!form.title || !form.category || !form.target || !form.story}>
            Continue to Documents →
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="form-card">
            <div className="form-card-title">📄 Upload Supporting Documents</div>
            <div className="alert info">AI will analyze documents using ELA, metadata inspection, and OCR checks.</div>
            {["Medical/Hospital Documents", "Doctor Prescription or Referral", "ID Proof of Beneficiary"].map((doc, i) => (
              <div key={i} className="form-group">
                <label className="form-label">{doc}</label>
                <div className="upload-zone"><div className="upload-icon">{i === 0 ? "🏥" : i === 1 ? "👨‍⚕️" : "🪪"}</div><div className="upload-text">Upload PDF or image (max 5MB)</div></div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="submit-btn" style={{ background: "var(--bg3)", color: "var(--text)" }} onClick={() => setStep(1)}>← Back</button>
            <button className="submit-btn" onClick={runVerification} disabled={scoring}>
              {scoring ? "⚡ AI Verifying..." : "Run AI Verification →"}
            </button>
          </div>
          {scoring && <div className="alert info" style={{ marginTop: 16 }}>🤖 Running 6-layer check: NLP → Document ELA → Reverse Image Search → Doctor NMC → Cost Validation → Hospital Geo-Check...</div>}
        </div>
      )}

      {step === 3 && score !== null && (
        <div>
          <div className="form-card">
            <div className="form-card-title">🤖 AI Verification Result</div>
            <div className="score-ring-wrap">
              <div className="score-ring">
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="var(--bg3)" strokeWidth="8" />
                  <circle cx="40" cy="40" r="32" fill="none"
                    stroke={score >= 70 ? "var(--accent)" : score >= 50 ? "var(--yellow)" : "var(--red)"}
                    strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${(score / 100) * 201} 201`}
                  />
                </svg>
                <div className="score-ring-text"><div className="score-ring-num" style={{ color: score >= 70 ? "var(--accent)" : score >= 50 ? "var(--yellow)" : "var(--red)" }}>{score}%</div></div>
              </div>
              <div className="score-checks">
                {[["Text Credibility (NLP)", true], ["Document ELA Analysis", true], ["Image Originality Check", true], ["Doctor NMC Verification", score > 72], ["Treatment Cost Validation", score > 68], ["Hospital Geo-Check", true]]
                  .map(([label, pass], i) => (
                    <div key={i} className="score-check-item"><span>{pass ? "✅" : "⚠️"}</span>{label}</div>
                  ))}
              </div>
            </div>
            {score >= 70 && <div className="alert success">✅ Campaign qualifies for auto-approval! It'll go live once you submit.</div>}
            {score >= 50 && score < 70 && <div className="alert warning">⚠️ Sent for manual admin review (typically within 24 hours).</div>}
            {score < 50 && <div className="alert error">❌ Score too low. Ensure documents are genuine and retry.</div>}
          </div>
          {score >= 50 && <button className="submit-btn" onClick={() => { toast("🎉 Campaign submitted! Going live shortly."); go("dashboard"); }}>Submit Campaign & Go Live 🚀</button>}
          {score < 50 && <button className="submit-btn" style={{ background: "var(--bg3)", color: "var(--text)" }} onClick={() => setStep(2)}>← Revise & Resubmit</button>}
        </div>
      )}
    </div>
  );
}

// ── ADMIN ─────────────────────────────────────────────────────────────────────
function AdminPage({ user, go, toast }) {
  const [tab, setTab] = useState("pending");

  return (
    <div className="dash-layout fade-in">
      <div className="sidebar">
        <div className="sidebar-section">
          <div style={{ padding: "8px 8px 16px", borderBottom: "1px solid var(--border)", marginBottom: 16 }}>
            <div className="avatar" style={{ width: 44, height: 44, fontSize: 18, background: "linear-gradient(135deg,var(--accent2),var(--accent))", marginBottom: 10 }}>{user.name[0]}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{user.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>ADMIN</div>
          </div>
          <div className="sidebar-label">Admin Panel</div>
          {[["pending", "⏳", "Pending Review", "3"], ["live", "✅", "Live Campaigns", null], ["users", "👥", "Users", null], ["stats", "📊", "Platform Stats", null]].map(([id, icon, label, badge]) => (
            <div key={id} className={`sidebar-link ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>
              <span className="sidebar-icon">{icon}</span>{label}
              {badge && <span className="nav-badge">{badge}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="dash-content">
        {tab === "pending" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 8 }}>Pending Review</div>
            <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>Campaigns requiring manual verification</div>
            {CAMPAIGNS.slice(0, 3).map(c => (
              <div key={c.id} className="form-card" style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{c.emoji} {c.title}</div>
                    <span className="status-badge review">Manual Review</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 14, color: "var(--accent)", fontWeight: 700 }}>AI Score: {c.score}%</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>Goal: {fmt(c.target)}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14, lineHeight: 1.6 }}>{c.story.slice(0, 120)}...</div>
                <div>
                  <button className="action-btn approve" onClick={() => toast(`✅ "${c.title.slice(0, 28)}..." approved!`)}>✓ Approve</button>
                  <button className="action-btn reject" onClick={() => toast("Campaign rejected.", "error")}>✕ Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "live" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>Live Campaigns</div>
            <table className="admin-table">
              <thead><tr><th>Campaign</th><th>Category</th><th>AI Score</th><th>Progress</th><th>Status</th></tr></thead>
              <tbody>
                {CAMPAIGNS.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.emoji} {c.title.slice(0, 35)}...</td>
                    <td><span className="status-badge review">{c.category}</span></td>
                    <td style={{ color: "var(--accent)", fontWeight: 700 }}>{c.score}%</td>
                    <td>{Math.round((c.raised / c.target) * 100)}%</td>
                    <td><span className="status-badge approved">Live</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {tab === "stats" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>Platform Stats</div>
            <div className="dash-cards">
              <div className="dash-card"><div className="dash-card-label">Total Raised</div><div className="dash-card-value green">₹16.7L</div></div>
              <div className="dash-card"><div className="dash-card-label">Live Campaigns</div><div className="dash-card-value purple">6</div></div>
              <div className="dash-card"><div className="dash-card-label">Fraud Blocked</div><div className="dash-card-value yellow">23</div></div>
              <div className="dash-card"><div className="dash-card-label">Registered Users</div><div className="dash-card-value">1,842</div></div>
            </div>
            <div className="form-card">
              <div className="form-card-title">🛡️ Recent Fraud Detections</div>
              {["Fake doctor NMC number detected — Campaign auto-rejected", "Photoshopped medical bill (ELA mismatch) — Flagged", "Same doctor signing 7 campaigns — Pattern flagged", "Hospital address not found on Google Maps — Rejected"].map((msg, i) => (
                <div key={i} className="alert error" style={{ marginBottom: 8 }}>🚫 {msg}</div>
              ))}
            </div>
          </div>
        )}
        {tab === "users" && (
          <div>
            <div className="dash-title" style={{ marginBottom: 24 }}>User Management</div>
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Role</th><th>Joined</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {[
                  { name: "Arjun Sharma", role: "Donor", joined: "Jan 2025", status: "active" },
                  { name: "Priya Singh", role: "Creator", joined: "Feb 2025", status: "active" },
                  { name: "Rahul Desai", role: "Creator", joined: "Mar 2025", status: "suspended" },
                  { name: "Neha Gupta", role: "Donor", joined: "Mar 2025", status: "active" },
                ].map((u, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>👤 {u.name}</td>
                    <td><span className="status-badge review">{u.role}</span></td>
                    <td style={{ color: "var(--muted)" }}>{u.joined}</td>
                    <td><span className={`status-badge ${u.status === "active" ? "approved" : "rejected"}`}>{u.status}</span></td>
                    <td><button className="action-btn reject" onClick={() => toast("User action taken", "error")}>Suspend</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
