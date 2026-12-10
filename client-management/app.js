/* =========================================================
   app.js — Dashboard page logic ("command centre")
   Read-only: every number here is worked out from the data
   already loaded by db.js. Nothing is written or changed.
   ========================================================= */

let CM_MONTHS = 12;
let CM_ATT_TAB = "all";
const CM_CHARTS = {};
const CM_PAL = ["#0f7a6a", "#e08a1e", "#2f6fd8", "#d23b2f", "#7a4fd0", "#0f9fb0", "#b04a8f", "#7b8194", "#a37b1f", "#4c8f2b"];

document.addEventListener("DOMContentLoaded", function () {
  MPAuth.ready(function () {
    MPDB.init(function () {
      renderDashboard();
      window.addEventListener("mpdb:update", renderDashboard);
      window.addEventListener("mp:langchange", renderDashboard);
      document.getElementById("cmRange").addEventListener("click", e => {
        const b = e.target.closest("button[data-m]"); if (!b) return;
        CM_MONTHS = +b.dataset.m;
        document.querySelectorAll("#cmRange button").forEach(x => x.classList.toggle("on", x === b));
        renderRevenueChart();
      });
      document.getElementById("cmAttTabs").addEventListener("click", e => {
        const b = e.target.closest("button[data-k]"); if (!b) return;
        CM_ATT_TAB = b.dataset.k; renderAttention();
      });
    });
  });
});

/* Bangla when the language switch is on বাংলা, otherwise English */
const isBN = () => document.documentElement.lang === "bn";
const T = (en, bn) => (isBN() && bn) ? bn : en;

function renderDashboard() {
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  [renderGreeting, renderHero, renderStatCards, renderRevenueChart, renderAttention, renderServiceChart, renderTopClients,
    renderCurrencyBreakdown, renderCollection, renderMix, renderMethodChart, renderInsights, renderActivity,
    renderRecentPayments, renderRecentClients].forEach(safe);
}

/* ---------- helpers ---------- */
function pctChange(curr, prev) {
  if (!prev) return curr > 0 ? { pct: 100, dir: "up", none: true } : { pct: 0, dir: "flat", none: true };
  const pct = ((curr - prev) / prev) * 100;
  return { pct: Math.abs(pct).toFixed(0), dir: pct > 0.5 ? "up" : pct < -0.5 ? "down" : "flat" };
}
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const monthKeyOf = (y, m) => y + "-" + String(m + 1).padStart(2, "0");
function compactBDT(n) {
  n = Number(n) || 0;
  const a = Math.abs(n);
  if (a >= 1e7) return "৳" + (n / 1e7).toFixed(2).replace(/\.?0+$/, "") + (isBN() ? " কোটি" : " Cr");
  if (a >= 1e5) return "৳" + (n / 1e5).toFixed(2).replace(/\.?0+$/, "") + (isBN() ? " লাখ" : " Lakh");
  return MPDB.formatBDT(n);
}
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clientName = id => { const c = MPDB.getClient(id); return c ? c.businessName : id; };
function paidPays() { return MPDB.getPayments({ status: "Paid" }); }
function destroyChart(id) { if (CM_CHARTS[id]) { CM_CHARTS[id].destroy(); delete CM_CHARTS[id]; } }

function metrics() {
  const clients = MPDB.getClients(), services = MPDB.getServices(), pays = MPDB.getPayments(), paid = paidPays();
  const now = new Date(), thisKey = monthKeyOf(now.getFullYear(), now.getMonth());
  const lm = new Date(now.getFullYear(), now.getMonth() - 1, 1), lastKey = monthKeyOf(lm.getFullYear(), lm.getMonth());
  const total = MPDB.totalRevenueBDT(), outstanding = MPDB.totalOutstandingBDT();
  const series12 = MPDB.monthlyRevenueSeries(12);
  const byClient = MPDB.revenueByClient();
  const newThis = clients.filter(c => (c.startDate || "").slice(0, 7) === thisKey).length;
  const newLast = clients.filter(c => (c.startDate || "").slice(0, 7) === lastKey).length;
  const best = series12.reduce((b, s) => s.total > b.total ? s : b, { total: 0, label: "—" });
  return {
    clients, services, pays, paid, total, outstanding, series12, byClient, newThis, newLast, best,
    active: clients.filter(c => c.status === "Active").length,
    leads: clients.filter(c => c.status === "Lead").length,
    activeSvc: services.filter(s => s.status === "Active").length,
    thisMonth: MPDB.thisMonthRevenue(), lastMonth: MPDB.lastMonthRevenue(),
    thisYear: MPDB.thisYearRevenue(), prevYear: MPDB.prevYearRevenue(),
    open: MPDB.pendingPayments().length,
    avgMonth: series12.reduce((s, x) => s + x.total, 0) / 12,
    perClient: byClient.length ? total / byClient.length : 0,
    collection: (total + outstanding) > 0 ? total / (total + outstanding) * 100 : 100,
    avgDeal: paid.length ? total / paid.length : 0
  };
}

/* ---------- greeting ---------- */
function renderGreeting() {
  const h = new Date().getHours(), st = MPDB.getSettings() || {};
  const first = String(st.ownerName || (st.admin && st.admin.name) || "").replace(/^(md\.?|mohammad|muhammad)\s+/i, "").split(" ")[0];
  const greet = h < 12 ? T("Good morning", "শুভ সকাল") : h < 17 ? T("Good afternoon", "শুভ দুপুর") : T("Good evening", "শুভ সন্ধ্যা");
  document.getElementById("cmGreeting").textContent = greet + (first ? ", " + first : "") + " 👋";
  const d = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.getElementById("cmToday").textContent = d + " · " + T("Clients, projects and money in one view.", "ক্লায়েন্ট, প্রজেক্ট আর টাকার সব হিসাব এক জায়গায়।");
}

/* ---------- hero ---------- */
function deltaHtml(c, vsLabel) {
  if (c.none) return `<span class="d" style="opacity:.75">${T("No data last period", "আগের সময়ে ডেটা নেই")}</span>`;
  const ic = c.dir === "up" ? "bi-arrow-up-right" : c.dir === "down" ? "bi-arrow-down-right" : "bi-dash";
  return `<span class="d ${c.dir}"><i class="bi ${ic}"></i> ${c.pct}% ${vsLabel}</span>`;
}
function renderHero() {
  const m = metrics();
  document.getElementById("cmHero").innerHTML = `
    <div class="lbl"><i class="bi bi-wallet2"></i>${T("Total revenue received (all-time)", "মোট আয় (শুরু থেকে)")}</div>
    <div class="big">${MPDB.formatBDT(m.total)}</div>
    <div class="small" style="opacity:.85">${T(`${m.paid.length} paid payments from ${m.byClient.length} clients`, `${m.byClient.length} জন ক্লায়েন্টের ${m.paid.length}টি পেমেন্ট`)}</div>
    <div class="row-mini">
      <div class="mini"><div class="k">${T("This month", "এই মাস")}</div><div class="v">${compactBDT(m.thisMonth)}</div>${deltaHtml(pctChange(m.thisMonth, m.lastMonth), T("vs last", "গত মাসের তুলনায়"))}</div>
      <div class="mini"><div class="k">${T("This year", "এই বছর")}</div><div class="v">${compactBDT(m.thisYear)}</div>${deltaHtml(pctChange(m.thisYear, m.prevYear), T("vs last", "গত বছরের তুলনায়"))}</div>
      <div class="mini"><div class="k">${T("Still owed", "বকেয়া")}</div><div class="v">${compactBDT(m.outstanding)}</div><span class="d" style="opacity:.85">${T(`${m.open} open records`, `${m.open}টি খোলা রেকর্ড`)}</span></div>
    </div>
    <div class="cm-actions">
      <a href="payments.html?new=1"><i class="bi bi-cash-coin"></i>${T("Payment", "পেমেন্ট")}</a>
      <a href="clients.html?new=1"><i class="bi bi-person-plus"></i>${T("Client", "ক্লায়েন্ট")}</a>
      <a href="services.html?new=1"><i class="bi bi-kanban"></i>${T("Project", "প্রজেক্ট")}</a>
      <a href="reports.html"><i class="bi bi-file-earmark-bar-graph"></i>${T("Reports", "রিপোর্ট")}</a>
    </div>`;
}

/* ---------- KPI tiles ---------- */
function renderStatCards() {
  const m = metrics();
  const nc = pctChange(m.newThis, m.newLast);
  const cards = [
    { icon: "bi-people-fill", bg: "bg-blue", label: T("Total Clients", "মোট ক্লায়েন্ট"), value: m.clients.length, sub: T(`${m.active} active · ${m.leads} leads`, `${m.active} সক্রিয় · ${m.leads} লিড`), cls: "flat", href: "clients.html" },
    { icon: "bi-kanban-fill", bg: "bg-violet", label: T("Active Projects", "চলমান প্রজেক্ট"), value: m.activeSvc, sub: T(`of ${m.services.length} total`, `মোট ${m.services.length}টির মধ্যে`), cls: "flat", href: "services.html" },
    { icon: "bi-person-plus-fill", bg: "bg-sky", label: T("New Clients (month)", "নতুন ক্লায়েন্ট (মাস)"), value: m.newThis, sub: nc.none ? T(`${m.newLast} last month`, `গত মাসে ${m.newLast}`) : `${nc.pct}% ${T("vs last month", "গত মাসের তুলনায়")}`, cls: nc.none ? "flat" : nc.dir, href: "clients.html" },
    { icon: "bi-hourglass-split", bg: "bg-red", label: T("Outstanding", "বকেয়া"), value: compactBDT(m.outstanding), sub: T(`${m.open} unpaid / partial`, `${m.open}টি অপরিশোধিত / আংশিক`), cls: m.outstanding > 0 ? "down" : "flat", href: "payments.html" },
    { icon: "bi-graph-up-arrow", bg: "bg-green", label: T("Avg / Month (12M)", "মাসিক গড় (১২ মাস)"), value: compactBDT(m.avgMonth), sub: T(`Best: ${m.best.label}`, `সেরা: ${m.best.label}`), cls: "flat", href: "revenue.html" },
    { icon: "bi-trophy-fill", bg: "bg-gold", label: T("Best Month (12M)", "সেরা মাস (১২ মাস)"), value: compactBDT(m.best.total), sub: m.best.label, cls: "flat", href: "revenue.html" },
    { icon: "bi-person-badge-fill", bg: "bg-navy", label: T("Revenue / Client", "ক্লায়েন্ট প্রতি আয়"), value: compactBDT(m.perClient), sub: T(`Avg payment ${compactBDT(m.avgDeal)}`, `গড় পেমেন্ট ${compactBDT(m.avgDeal)}`), cls: "flat", href: "revenue.html" },
    { icon: "bi-shield-check", bg: "bg-green", label: T("Collection Rate", "আদায়ের হার"), value: m.collection.toFixed(0) + "%", sub: T("Received ÷ (received + owed)", "আদায় ÷ (আদায় + বকেয়া)"), cls: m.collection >= 85 ? "up" : "down", href: "payments.html" }
  ];
  const arrow = { up: "bi-arrow-up-short", down: "bi-arrow-down-short", flat: "bi-dot" };
  document.getElementById("statCards").innerHTML = cards.map(c => `
    <a class="mp-stat-card" href="${c.href}" style="color:inherit">
      <div class="mp-stat-icon ${c.bg}"><i class="bi ${c.icon}"></i></div>
      <div class="mp-stat-value" title="${esc(c.value)}">${c.value}</div>
      <div class="mp-stat-label">${c.label}</div>
      <div class="mp-stat-sub ${c.cls}"><i class="bi ${arrow[c.cls] || "bi-dot"}"></i>${esc(c.sub)}</div>
    </a>`).join("");
}

/* ---------- revenue trend ---------- */
function renderRevenueChart() {
  const series = MPDB.monthlyRevenueSeries(CM_MONTHS);
  const vals = series.map(s => Math.round(s.total));
  const avg = vals.map((v, i) => { const w = vals.slice(Math.max(0, i - 2), i + 1); return Math.round(w.reduce((a, b) => a + b, 0) / w.length); });
  const sum = vals.reduce((a, b) => a + b, 0);
  document.getElementById("cmTrendSub").textContent = T(`Last ${CM_MONTHS} months: ${MPDB.formatBDT(sum)} received`, `গত ${CM_MONTHS} মাসে আয়: ${MPDB.formatBDT(sum)}`);
  destroyChart("rev");
  const ctx = document.getElementById("revenueChart");
  const g = ctx.getContext("2d").createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, "rgba(19,129,112,.95)"); g.addColorStop(1, "rgba(19,129,112,.35)");
  CM_CHARTS.rev = new Chart(ctx, {
    data: {
      labels: series.map(s => s.label),
      datasets: [
        { type: "bar", label: T("Revenue", "আয়"), data: vals, backgroundColor: g, borderRadius: 8, maxBarThickness: 30, order: 2 },
        { type: "line", label: T("3-month average", "৩ মাসের গড়"), data: avg, borderColor: "#f2b01e", backgroundColor: "#f2b01e", tension: .35, pointRadius: 0, borderWidth: 2.5, order: 1 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
      plugins: { legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } }, tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${MPDB.formatBDT(c.parsed.y)}` } } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => "৳" + (v >= 1000 ? (v / 1000) + "k" : v) } }, x: { grid: { display: false } } }
    }
  });
}

/* ---------- needs attention ---------- */
function renderAttention() {
  const items = MPUI.attentionItems ? MPUI.attentionItems() : [];
  const cnt = k => items.filter(i => k === "all" || i.kind === k).length;
  const tabs = [["all", T("All", "সব")], ["due", T("Owed", "বকেয়া")], ["end", T("Ending", "শেষ হচ্ছে")], ["quiet", T("Quiet", "নিষ্ক্রিয়")]];
  document.getElementById("cmAttTabs").innerHTML = tabs.map(([k, l]) => `<button type="button" data-k="${k}" class="${CM_ATT_TAB === k ? "on" : ""}">${l} ${cnt(k)}</button>`).join("");
  const badge = document.getElementById("cmAttCount");
  badge.textContent = items.length; badge.classList.toggle("ok", !items.length);
  const list = items.filter(i => CM_ATT_TAB === "all" || i.kind === CM_ATT_TAB).slice(0, 7);
  document.getElementById("cmAttention").innerHTML = list.length ? list.map(i => `
    <a class="cm-list-row" href="${i.href}" style="color:inherit">
      <span class="cm-ico ${i.tone}"><i class="bi ${i.icon}"></i></span>
      <div class="grow"><div class="t">${esc(i.title)}</div><div class="s">${esc(i.sub)}</div></div>
      <i class="bi bi-chevron-right text-muted-mp"></i>
    </a>`).join("") : MPUI.emptyState("bi-check2-circle", T("All clear. Nothing needs attention.", "সব ঠিক আছে। কিছুই বাকি নেই।"));
}

/* ---------- revenue by service ---------- */
function renderServiceChart() {
  const rows = MPDB.revenueByService();
  destroyChart("svc");
  const box = document.getElementById("serviceChart").parentElement;
  if (!rows.length) { box.innerHTML = MPUI.emptyState("bi-pie-chart", T("No revenue recorded yet.", "এখনো কোনো আয় নেই।")) + '<canvas id="serviceChart" hidden></canvas>'; return; }
  if (!box.querySelector("canvas:not([hidden])")) box.innerHTML = '<canvas id="serviceChart"></canvas>';
  const total = rows.reduce((s, r) => s + r.bdt, 0);
  CM_CHARTS.svc = new Chart(document.getElementById("serviceChart"), {
    type: "doughnut",
    data: { labels: rows.map(r => `${r.type} (${(r.bdt / total * 100).toFixed(0)}%)`), datasets: [{ data: rows.map(r => Math.round(r.bdt)), backgroundColor: CM_PAL, borderColor: "#fff", borderWidth: 3, hoverOffset: 6 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: "64%", plugins: { legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 } } }, tooltip: { callbacks: { label: c => " " + MPDB.formatBDT(c.parsed) } } } }
  });
}

/* ---------- top clients ---------- */
function renderTopClients() {
  const rows = MPDB.revenueByClient().slice(0, 6), total = MPDB.totalRevenueBDT();
  const el = document.getElementById("cmTopClients");
  if (!rows.length) { el.innerHTML = MPUI.emptyState("bi-people", T("No paid clients yet.", "এখনো কোনো পেমেন্ট নেই।")); return; }
  const max = rows[0].bdt || 1;
  el.innerHTML = rows.map((r, i) => `
    <a class="cm-list-row" href="client-details.html?id=${encodeURIComponent(r.clientId)}" style="color:inherit">
      <div class="mp-avatar-sm" style="${i === 0 ? "background:var(--mp-teal-grad);color:#fff" : ""}">${MPUI.initials(r.client ? r.client.businessName : r.clientId)}</div>
      <div class="grow">
        <div class="d-flex justify-content-between gap-2"><span class="t">${esc(r.client ? r.client.businessName : r.clientId)}</span><span class="amt">${compactBDT(r.bdt)}</span></div>
        <div class="cm-bar"><span style="width:${(r.bdt / max * 100).toFixed(1)}%"></span></div>
        <div class="s mt-1">${total ? (r.bdt / total * 100).toFixed(1) : 0}% ${T("of all revenue", "মোট আয়ের")}</div>
      </div>
    </a>`).join("");
}

/* ---------- currency breakdown ---------- */
function renderCurrencyBreakdown() {
  const rows = MPDB.revenueByCurrency();
  const el = document.getElementById("currencyBreakdown");
  if (!rows.length) { el.innerHTML = MPUI.emptyState("bi-cash-coin", T("No revenue recorded yet.", "এখনো কোনো আয় নেই।")); return; }
  el.innerHTML = rows.map((r, i) => `
    <div class="cm-list-row">
      <span class="mp-currency-pill">${r.code}</span>
      <div class="grow">
        <div class="d-flex justify-content-between small"><span class="fw-semibold">${MPDB.formatCurrency(r.original, r.code)}</span><span class="text-muted-mp">${r.pct.toFixed(1)}%</span></div>
        <div class="cm-bar"><span style="width:${r.pct}%;background:${CM_PAL[i % CM_PAL.length]}"></span></div>
        <div class="s mt-1">≈ ${MPDB.formatBDT(r.bdt)}</div>
      </div>
    </div>`).join("");
}

/* ---------- collection health ---------- */
function renderCollection() {
  const m = metrics();
  const by = st => m.pays.filter(p => p.status === st);
  const partial = by("Partial"), pending = by("Pending"), unpaid = by("Unpaid");
  const p = Math.max(0, Math.min(100, m.collection));
  document.getElementById("cmCollection").innerHTML = `
    <div class="d-flex align-items-center gap-3 mb-3">
      <div class="cm-ring" style="--p:${p.toFixed(1)}"><div><b>${p.toFixed(0)}%</b><span>${T("collected", "আদায়")}</span></div></div>
      <div class="small text-muted-mp">${T("Share of all billed money that has actually arrived. Higher is better.", "যত টাকা বিল হয়েছে তার কত অংশ হাতে এসেছে। যত বেশি তত ভালো।")}</div>
    </div>
    <div class="cm-list-row"><span class="cm-ico green"><i class="bi bi-check2-circle"></i></span><div class="grow"><div class="t">${T("Received", "আদায় হয়েছে")}</div><div class="s">${m.paid.length} ${T("paid", "পরিশোধিত")}</div></div><div class="amt">${compactBDT(m.total)}</div></div>
    <div class="cm-list-row"><span class="cm-ico red"><i class="bi bi-hourglass-split"></i></span><div class="grow"><div class="t">${T("Still owed", "বকেয়া")}</div><div class="s">${partial.length} ${T("partial", "আংশিক")} · ${pending.length} ${T("pending", "অপেক্ষমাণ")} · ${unpaid.length} ${T("unpaid", "অপরিশোধিত")}</div></div><div class="amt">${compactBDT(m.outstanding)}</div></div>`;
}

/* ---------- client mix ---------- */
function renderMix() {
  const clients = MPDB.getClients(), el = document.getElementById("cmMix");
  if (!clients.length) { el.innerHTML = MPUI.emptyState("bi-people", T("No clients yet.", "এখনো কোনো ক্লায়েন্ট নেই।")); return; }
  const count = key => { const o = {}; clients.forEach(c => { const k = c[key] || T("Not set", "দেওয়া নেই"); o[k] = (o[k] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
  const status = count("status"), types = count("businessType").slice(0, 5), countries = count("country").slice(0, 6);
  const max = types.length ? types[0][1] : 1;
  el.innerHTML = `
    <div class="small fw-bold text-muted-mp mb-2">${T("By status", "অবস্থা অনুযায়ী")}</div>
    <div class="cm-chips mb-3">${status.map(([k, v]) => `<span class="cm-chip">${MPUI.badgeHtml(k)} <b>${v}</b></span>`).join("")}</div>
    <div class="small fw-bold text-muted-mp mb-1">${T("By business type", "ব্যবসার ধরন অনুযায়ী")}</div>
    ${types.map(([k, v]) => `<div class="mb-2"><div class="d-flex justify-content-between small"><span class="fw-semibold">${esc(k)}</span><span class="text-muted-mp">${v}</span></div><div class="cm-bar"><span style="width:${v / max * 100}%"></span></div></div>`).join("")}
    <div class="small fw-bold text-muted-mp mt-3 mb-2">${T("By country", "দেশ অনুযায়ী")}</div>
    <div class="cm-chips">${countries.map(([k, v]) => `<span class="cm-chip"><i class="bi bi-geo-alt" style="color:var(--mp-blue)"></i>${esc(k)} <b>${v}</b></span>`).join("")}</div>`;
}

/* ---------- payment methods ---------- */
function renderMethodChart() {
  const o = {};
  paidPays().forEach(p => { const k = p.method || "Other"; o[k] = (o[k] || 0) + (p.bdtValue || 0); });
  const rows = Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8);
  destroyChart("mth");
  const box = document.getElementById("methodChart").parentElement;
  if (!rows.length) { box.innerHTML = MPUI.emptyState("bi-credit-card", T("No payments yet.", "এখনো কোনো পেমেন্ট নেই।")) + '<canvas id="methodChart" hidden></canvas>'; return; }
  if (!box.querySelector("canvas:not([hidden])")) box.innerHTML = '<canvas id="methodChart"></canvas>';
  CM_CHARTS.mth = new Chart(document.getElementById("methodChart"), {
    type: "bar",
    data: { labels: rows.map(r => r[0]), datasets: [{ label: T("Received", "আদায়"), data: rows.map(r => Math.round(r[1])), backgroundColor: CM_PAL, borderRadius: 8, maxBarThickness: 22 }] },
    options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => " " + MPDB.formatBDT(c.parsed.x) } } }, scales: { x: { ticks: { callback: v => "৳" + (v >= 1000 ? (v / 1000) + "k" : v) } }, y: { grid: { display: false } } } }
  });
}

/* ---------- insights ---------- */
function renderInsights() {
  const m = metrics(), out = [];
  const push = (icon, tone, text) => out.push({ icon, tone, text });
  const mc = pctChange(m.thisMonth, m.lastMonth);
  if (!mc.none && mc.dir !== "flat") push(mc.dir === "up" ? "bi-graph-up-arrow" : "bi-graph-down-arrow", mc.dir === "up" ? "green" : "red",
    T(`Revenue this month is ${mc.pct}% ${mc.dir === "up" ? "higher" : "lower"} than last month so far (${MPDB.formatBDT(m.thisMonth)} vs ${MPDB.formatBDT(m.lastMonth)}).`,
      `এই মাসের আয় এখন পর্যন্ত গত মাসের চেয়ে ${mc.pct}% ${mc.dir === "up" ? "বেশি" : "কম"} (${MPDB.formatBDT(m.thisMonth)} বনাম ${MPDB.formatBDT(m.lastMonth)})।`));
  const yc = pctChange(m.thisYear, m.prevYear);
  if (!yc.none && yc.dir !== "flat") push("bi-calendar-check", yc.dir === "up" ? "green" : "gold",
    T(`This year you have received ${MPDB.formatBDT(m.thisYear)}, ${yc.pct}% ${yc.dir === "up" ? "more" : "less"} than all of last year.`,
      `এই বছর আয় ${MPDB.formatBDT(m.thisYear)}, যা গত পুরো বছরের চেয়ে ${yc.pct}% ${yc.dir === "up" ? "বেশি" : "কম"}।`));
  if (m.byClient.length) {
    const top = m.byClient[0], share = m.total ? top.bdt / m.total * 100 : 0, nm = top.client ? top.client.businessName : top.clientId;
    push("bi-trophy", share > 40 ? "gold" : "teal", share > 40
      ? T(`${nm} brings ${share.toFixed(0)}% of all revenue. Relying this much on one client is risky; consider growing others.`, `${nm} থেকে মোট আয়ের ${share.toFixed(0)}% আসে। একজন ক্লায়েন্টের ওপর এত নির্ভরতা ঝুঁকিপূর্ণ; অন্যদের বাড়ানোর কথা ভাবুন।`)
      : T(`${nm} is your biggest client with ${MPDB.formatBDT(top.bdt)} (${share.toFixed(0)}% of revenue).`, `${nm} আপনার সবচেয়ে বড় ক্লায়েন্ট, ${MPDB.formatBDT(top.bdt)} (আয়ের ${share.toFixed(0)}%)।`));
  }
  const svc = MPDB.revenueByService();
  if (svc.length) push("bi-kanban", "violet", T(`${svc[0].type} is your best-earning service: ${MPDB.formatBDT(svc[0].bdt)}.`, `সবচেয়ে বেশি আয়ের সার্ভিস ${svc[0].type}: ${MPDB.formatBDT(svc[0].bdt)}।`));
  if (m.outstanding > 0) push("bi-exclamation-triangle", "red", T(`${MPDB.formatBDT(m.outstanding)} is still owed across ${m.open} open payment records. Follow up to raise your ${m.collection.toFixed(0)}% collection rate.`, `${m.open}টি খোলা পেমেন্টে ${MPDB.formatBDT(m.outstanding)} বকেয়া। আদায়ের হার (${m.collection.toFixed(0)}%) বাড়াতে ফলো-আপ করুন।`));
  if (m.best.total > 0) push("bi-stars", "sky", T(`Best month in the last year: ${m.best.label} with ${MPDB.formatBDT(m.best.total)}. Average month: ${MPDB.formatBDT(m.avgMonth)}.`, `গত এক বছরের সেরা মাস ${m.best.label}: ${MPDB.formatBDT(m.best.total)}। মাসিক গড় ${MPDB.formatBDT(m.avgMonth)}।`));
  if (m.newThis) push("bi-person-plus", "teal", T(`${m.newThis} new client${m.newThis > 1 ? "s" : ""} started this month.`, `এই মাসে ${m.newThis} জন নতুন ক্লায়েন্ট শুরু করেছেন।`));
  document.getElementById("cmInsights").innerHTML = out.length ? out.map(i => `<div class="cm-insight"><span class="cm-ico ${i.tone}"><i class="bi ${i.icon}"></i></span><div>${esc(i.text)}</div></div>`).join("")
    : MPUI.emptyState("bi-stars", T("Insights appear once you record payments.", "পেমেন্ট যোগ করলে ইনসাইট দেখাবে।"));
}

/* ---------- activity feed ---------- */
function renderActivity() {
  const rows = MPDB.getActivities().slice(0, 8), el = document.getElementById("cmActivity");
  const ic = { payment: ["bi-cash-coin", "green"], service: ["bi-kanban", "violet"], client: ["bi-person", "teal"] };
  el.innerHTML = rows.length ? rows.map(a => { const [i, t] = ic[a.type] || ["bi-clock-history", "sky"]; return `
    <div class="cm-list-row"><span class="cm-ico ${t}"><i class="bi ${i}"></i></span>
      <div class="grow"><div class="t" style="font-weight:600">${esc(a.text)}</div><div class="s">${esc(clientName(a.clientId) || "")}${a.clientId ? " · " : ""}${MPDB.timeAgo(a.date)}</div></div></div>`; }).join("")
    : MPUI.emptyState("bi-clock-history", T("No activity yet.", "এখনো কোনো কার্যক্রম নেই।"));
}

/* ---------- recent tables ---------- */
function renderRecentPayments() {
  const rows = MPDB.getPayments().slice(0, 7);
  const body = document.getElementById("recentPaymentsBody");
  if (!rows.length) { body.innerHTML = `<tr><td colspan="7">${MPUI.emptyState("bi-receipt", T("No payments yet.", "এখনো কোনো পেমেন্ট নেই।"))}</td></tr>`; return; }
  body.innerHTML = rows.map(p => `<tr>
      <td class="fw-semibold">${p.paymentId}</td>
      <td>${esc(clientName(p.clientId))}</td>
      <td>${MPDB.formatDate(p.paymentDate)}</td>
      <td>${MPDB.formatCurrency(p.originalAmount, p.currency)}</td>
      <td class="fw-semibold">${MPDB.formatBDT(p.bdtValue)}</td>
      <td>${MPUI.badgeHtml(p.status)}</td>
      <td class="text-muted-mp">${esc(p.method || "—")}</td>
    </tr>`).join("");
}
function renderRecentClients() {
  const rows = MPDB.getClients().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
  const body = document.getElementById("recentClientsBody");
  if (!rows.length) { body.innerHTML = `<tr><td colspan="4">${MPUI.emptyState("bi-person-plus", T("No clients yet.", "এখনো কোনো ক্লায়েন্ট নেই।"))}</td></tr>`; return; }
  body.innerHTML = rows.map(c => {
    const svcs = MPDB.getServices(c.clientId);
    return `<tr>
      <td><a class="d-flex align-items-center gap-2" href="client-details.html?id=${encodeURIComponent(c.clientId)}" style="color:inherit">
          <div class="mp-avatar-sm">${MPUI.initials(c.businessName)}</div>
          <div><div class="fw-semibold">${esc(c.businessName)}</div><div class="text-muted-mp" style="font-size:11.5px;">${c.clientId}</div></div>
      </a></td>
      <td class="text-muted-mp">${svcs[0] ? esc(svcs[0].type) : "—"}</td>
      <td>${MPUI.badgeHtml(c.status)}</td>
      <td>${MPDB.formatDate(c.startDate)}</td>
    </tr>`;
  }).join("");
}
