/**
 * sleep-card / sleep-mini-card: how everyone slept, illustrated. Each person's last night against their own goal,
 * the week from bedtime to wake-up, how regular it is and the trend, whatever the brand of the tracker.
 * https://github.com/juju35/ha-sleep-card
 */

// The statistics and the bedtimes are fetched again every 15 minutes.
const SL_REFRESH = 15 * 60 * 1000;
// One loop of the « z » rising from the bed (s).
const SL_LOOP = 3;
// Under this share of the goal a night is short.
const SL_ENOUGH = 0.9;
// Bedtimes spread by this much (min, standard deviation) are irregular.
const SL_IRREGULAR = 30;

// The stages, deepest first, with their colours; the time awake is the last one.
const SL_STAGES = [["deep", "violet"], ["rem", "cyan"], ["light", "blue"], ["awake", "amber"]];
const SL_AWAKE = 3;

// ── Header ───────────────────────────────────────────────────────────────────
// A bedroom: by day the sun rises in the window over a made bed (unmade after a short night); by night the moon, and
// someone asleep.
const slScene = (state, night, uid, animate) => {
  const short = state === "short";
  const sky = night ? ["#1a2140", "#262c52"] : short ? ["#e9e2ee", "#f6ece2"] : ["#dfe6fb", "#f4effc"];
  const frame = night ? "#4a5280" : "#fff";
  const curtain = night ? "#5a4f8f" : "#b8a6e6";
  const wood = night ? "#6e4a34" : "#b0784c";
  const view = night
    ? '<path d="M259 20A7.500 7.500 0 1 0 266 31A6.500 6.500 0 0 1 259 20Z" fill="#f6ecc4"/><g fill="#fff"><circle cx="234" cy="22" r="1"/><circle cx="240" cy="36" r=".8"/><circle cx="266" cy="42" r=".9"/><circle cx="231" cy="44" r=".7"/></g><path d="M225 52Q240 44 252 50T273 47V57H225Z" fill="#101738"/>'
    : `<circle cx="250" cy="46" r="22" fill="url(#${uid}s)"/><circle cx="250" cy="46" r="7" fill="#ffc64d"/><path d="M225 50Q240 43 252 49T273 45V57H225Z" fill="#7fb87a"/>`;
  const z = (x, y, s, i) => {
    const move = animate
      ? `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.25;.7;1" dur="${SL_LOOP}s" begin="${-i * (SL_LOOP / 2)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 5;0 -4" dur="${SL_LOOP}s" begin="${-i * (SL_LOOP / 2)}s" repeatCount="indefinite"/>`
      : "";
    return `<path d="M${x} ${y}h${s}l${-s} ${s * 1.1}h${s}">${move}</path>`;
  };
  const bed = night
    ? `<circle cx="353" cy="52" r="6" fill="#e9b894"/><path d="M347.500 50Q349 44 355 45.500Q361 47 359.500 54Q357 49 347.500 50Z" fill="#4b2e20"/><path d="M349 53Q350.300 54.200 351.600 53" stroke="#7c4a33" stroke-width=".8" fill="none"/><path d="M289 74V62Q300 50 316 54Q332 46 347 57Q350 60 349 74Z" fill="#6d5cc0"/><path d="M289 66Q312 58 349 66" stroke="#8b7be0" stroke-width="2" fill="none"/><g class="zz" fill="none" stroke="#c9cdf5" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round">${z(337, 37, 5, 0)}${z(326, 25, 7, 1)}</g>`
    : `<path d="M289 74V63Q290 59 296 59H346Q349 59 349 63V74Z" fill="#8f7bd8"/><path d="M289 65H349" stroke="#b3a4ec" stroke-width="3"/><path d="M341 59V74" stroke="#e8e2fb" stroke-width="5"/>${short ? '<path d="M296 59Q308 49 322 57Q332 50 340 59V70H296Z" fill="#7d68cb"/><path d="M302 60Q310 55 318 62" stroke="#b3a4ec" stroke-width="1.500" fill="none"/>' : ""}`;
  const svg = `<defs><linearGradient id="${uid}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? "#0c1230" : "#8fcdf2"}"/><stop offset="1" stop-color="${night ? "#2b3568" : "#ffe3b0"}"/></linearGradient><radialGradient id="${uid}s"><stop offset="0" stop-color="#ffb94d" stop-opacity=".7"/><stop offset="1" stop-color="#ffb94d" stop-opacity="0"/></radialGradient><clipPath id="${uid}c"><rect x="225" y="13" width="48" height="44"/></clipPath></defs>
    <rect x="222" y="10" width="54" height="50" rx="2" fill="${frame}"/><rect x="225" y="13" width="48" height="44" fill="url(#${uid}w)"/><g clip-path="url(#${uid}c)">${view}</g><path d="M249 13V57M225 34H273" stroke="${frame}" stroke-width="2"/>
    <path d="M219 8Q230 30 220 64H214V8ZM279 8Q268 30 278 64H284V8Z" fill="${curtain}"/><rect x="211" y="6" width="76" height="2.500" rx="1" fill="${night ? "#8a7fbf" : "#8d79c4"}"/>
    <circle cx="303" cy="30" r="8.500" fill="${night ? "#39406d" : "#fff"}" stroke="${night ? "#7b84bd" : "#8d79c4"}" stroke-width="1.800"/><path d="M303 30L${night ? "299 26M303 30L304 24" : "306 25M303 30L298 32"}" stroke="${night ? "#d8dcf7" : "#4b3d82"}" stroke-width="1.400" stroke-linecap="round"/>
    <rect x="371" y="44" width="5" height="40" rx="2" fill="${wood}"/><rect x="288" y="60" width="4" height="24" rx="1.500" fill="${wood}"/><rect x="289" y="70" width="84" height="8" fill="${wood}"/><rect x="291" y="62" width="81" height="10" rx="3" fill="${night ? "#c5cbe8" : "#fff"}"/><rect x="349" y="54" width="22" height="10" rx="5" fill="${night ? "#e3e7fa" : "#f3f0ff"}" stroke="${night ? "#9aa3cf" : "#d6cdf0"}" stroke-width=".7"/>${bed}`;
  return { svg, sky, ground: night ? ["#4a3528", "#38281e"] : ["#c39a6b", "#a87f52"] };
};

const SL_TONE = { rested: "green", short: "amber", irregular: "amber", asleep: "violet", none: "grey" };

// ── Card ─────────────────────────────────────────────────────────────────────
class SleepCard extends ScCard {
  static tag = "sleep-card";
  static icon = "mdi:sleep";
  static i18n = SL_I18N;
  static tones = SL_TONE;
  static refresh = SL_REFRESH;
  static defaults = { illustration: true, illustration_theme: "auto", show_subtitle: true, show_week: true, week_stages: false, show_stages: true, stages_open: false, show_trend: true, animations: true };

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 6;
  }

  _unfolded() {
    return this._who != null || this._night7 != null || super._unfolded();
  }

  _foldAll() {
    this._who = null;
    this._night7 = null;
    super._foldAll();
  }

  _openAtFirst(key) {
    return key === "stages" && this._config.stages_open === true;
  }

  // Eight weeks of hourly averages for the nights' lengths, and nine days of history for the bedtimes and wake-ups
  // (timestamps have no statistics).
  async _fetch(people, key) {
    const h = this._hass;
    this._busy = true;
    this._stale = false;
    const now = Date.now();
    const tz = rcZone(h);
    const ask = (msg) => Promise.resolve(h.callWS(msg)).catch(() => null);
    const from = (days) => new Date(rcDayStart(now, tz, -days)).toISOString();
    const times = people.flatMap((p) => [p.bedtime, p.wake]).filter(Boolean);
    const parts = this._config.week_stages ? people.flatMap((p) => SL_STAGES.map(([k]) => p[k])).filter(Boolean) : [];
    try {
      const [stats, history, stages] = await Promise.all([
        ask({ type: "recorder/statistics_during_period", start_time: from(SL_WEEKS * 7), statistic_ids: people.map((p) => p.duration), period: "hour", types: ["mean"] }),
        times.length ? ask({ type: "history/history_during_period", start_time: from(9), entity_ids: times, minimal_response: true, no_attributes: true, significant_changes_only: false }) : null,
        parts.length ? ask({ type: "recorder/statistics_during_period", start_time: from(8), statistic_ids: parts, period: "hour", types: ["mean"] }) : null,
      ]);
      const old = this._data?.key === key ? this._data : {};
      this._data = { key, stats: stats ?? old.stats ?? {}, history: history ?? old.history ?? {}, stages: stages ?? old.stages ?? {} };
    } finally {
      this._busy = false;
    }
    this._redraw();
  }

  // One person: the last night, the last seven, the averages and the trend.
  _person(p, now, tz) {
    const h = this._hass;
    const st = h.states[p.duration];
    const today = rcDayStart(now, tz);
    const live = slMinutes(st);
    const changed = Date.parse(st?.last_changed) || 0;
    const past = rcMemo((this._memo ||= {}), `p-${p.duration}`, [this._config, this._data, today, st, h.states[p.bedtime], h.states[p.wake], ...(this._config.week_stages ? SL_STAGES.map(([k]) => h.states[p[k]]) : [])], () => {
      const one = (id, wake) => {
        const map = slTimes(this._data?.history?.[id], tz, wake);
        const t = slTime(h.states[id]?.state);
        if (t != null) map.set(wake ? rcDayStart(t, tz) : slNightOf(t, tz), t);
        return map;
      };
      const beds = one(p.bedtime, false);
      const wakes = one(p.wake, true);
      const daily = slNew(slDaily(this._data?.stats?.[p.duration], slFactor(st) ?? 60, tz), new Set([...beds.keys(), ...wakes.keys()]), tz);
      // Tonight's value: the sensor's, once it has changed today (or its bedtime is last night's).
      const fresh = live != null && live > 0 && (changed >= today || beds.has(today));
      if (fresh) daily.set(today, live);
      else daily.delete(today);
      const split = this._config.week_stages ? SL_STAGES.map(([k]) => [h.states[p[k]], slDaily(this._data?.stages?.[p[k]], slFactor(h.states[p[k]]) ?? NaN, tz)]) : [];
      const nights = Array.from({ length: 7 }, (_, i) => {
        const t = rcDayStart(now, tz, i - 6);
        const v = daily.get(t) || null;
        const parts = split.map(([s, days]) => Math.max(0, (i === 6 ? slMinutes(s) : days.get(t)) || 0));
        return { t, v, parts: v && parts.slice(0, SL_AWAKE).some((x) => x > 0) ? parts : null, bed: beds.get(t) ?? null, wake: wakes.get(t) ?? null };
      });
      return { nights, trend: slTrend(daily, now, tz), spread: slSpread(nights.filter((n) => n.bed != null).map((n) => slAfterNoon(n.bed, tz))), weekend: slWeekend(nights, tz) };
    });
    // Before noon, a tracker that has not synced yet still shows the night before.
    const last = past.nights[6].v != null ? past.nights[6] : rcParts(now, tz).h < 12 && past.nights[5].v != null ? past.nights[5] : null;
    const known = past.nights.filter((n) => n.v != null).map((n) => n.v);
    const asleep = h.states[p.asleep]?.state === "on" ? Date.parse(h.states[p.asleep].last_changed) || now : null;
    const state = asleep ? "asleep" : !last ? "none" : last.v < p.goal * SL_ENOUGH ? "short" : "rested";
    const stage = (id) => (last === past.nights[6] ? slMinutes(h.states[id]) : null);
    return { ...past, name: p.name, source: p.source, goal: p.goal, id: p.duration, last, state, asleep, avg: known.length ? known.reduce((a, b) => a + b, 0) / known.length : null, stages: { deep: stage(p.deep), rem: stage(p.rem), light: stage(p.light), awake: stage(p.awake) } };
  }

  _collect() {
    const h = this._hass;
    // The states' number, not the states: the people are looked for again when an entity comes or goes.
    const list = rcMemo((this._memo ||= {}), "people", [this._config, h.entities, h.devices, Object.keys(h.states).length], () => slPeople(h, this._config));
    if (!list.length) return { state: "none", hint: this._t("none") };
    const key = JSON.stringify(list.map((p) => [p.duration, p.bedtime, p.wake, ...(this._config.week_stages ? SL_STAGES.map(([k]) => p[k]) : [])]));
    if (h.callWS && !this._busy && (this._stale || this._data?.key !== key)) this._fetch(list, key);
    const now = Date.now();
    const people = list.map((p) => this._person(p, now, rcZone(h)));
    const one = people.length === 1 ? people[0] : (people[this._who] ?? null);
    const base = { people, who: people.length === 1 ? null : (this._who ?? null), one };
    if (one) {
      const irregular = one.state === "rested" && one.spread?.sd >= SL_IRREGULAR;
      return { ...base, name: one.name, state: irregular ? "irregular" : one.state, pill: this._t(irregular ? "st_irregular" : `st_${one.state}`), sub: this._subOne(one) };
    }
    const n = (s) => people.filter((p) => p.state === s).length;
    const state = n("short") ? "short" : n("rested") ? "rested" : n("asleep") ? "asleep" : "none";
    const pill = n("short") ? this._t("n_short", { n: this._fmt(n("short")) }) : this._t(`st_${state}`);
    return { ...base, state, pill, sub: this._tn("people", people.length, { n: this._fmt(people.length) }) };
  }

  _subOne(p) {
    if (p.asleep) return this._t("since", { h: this._clock(p.asleep) });
    if (!p.last) return this._t("not_synced");
    if (p.last.v < p.goal * SL_ENOUGH) return this._t("under_goal", { v: this._dur(p.goal - p.last.v) });
    return p.last.wake ? this._t("up_at", { h: this._clock(p.last.wake) }) : this._t("of_goal", { v: this._dur(p.last.v), g: this._dur(p.goal) });
  }

  // « 7 h 24 ».
  _dur(min) {
    const m = Math.max(0, Math.round(min));
    return `${this._fmt(Math.floor(m / 60))} h ${String(m % 60).padStart(2, "0")}`;
  }

  // A clock time out of minutes after noon.
  _after(min) {
    return this._clock(Date.UTC(2026, 0, 1, 12) + Math.round(min) * SL_MIN, "UTC");
  }

  _animate() {
    if (this._config.animations === false) return false;
    try {
      return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return true;
    }
  }

  _scene(m, night, uid) {
    return slScene(m.state, night, uid, this._animate());
  }

  _weekday(t) {
    return this._intl(Intl.DateTimeFormat, { weekday: "short", timeZone: rcZone(this._hass) }, "", new Date(t));
  }

  _ring(f, text) {
    const L = 2 * Math.PI * 25;
    return `<svg class="rg" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><circle class="trk" cx="30" cy="30" r="25"/>${f > 0 ? `<circle class="arc" cx="30" cy="30" r="25" stroke-dasharray="${(L * Math.min(1, f)).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 30 30)"/>` : ""}<text x="30" y="34" text-anchor="middle">${rcEsc(text)}</text></svg>`;
  }

  // Everyone's last night, each against their own goal; a tap opens the person's week.
  _family(m) {
    const cards = m.people.map((p, i) => {
      const f = p.last ? p.last.v / p.goal : 0;
      const times = p.last?.bed && p.last?.wake ? `${this._clock(p.last.bed)} – ${this._clock(p.last.wake)}` : "";
      const line = p.asleep ? this._t("since", { h: this._clock(p.asleep) }) : p.last ? this._t("of_goal", { v: this._dur(p.last.v), g: this._dur(p.goal) }) : this._t("not_synced");
      return `<button class="ct t-${SL_TONE[p.state]}" data-who="${i}" data-k="who-${i}">${this._ring(f, p.last ? `${this._fmt(f * 100)} %` : "–")}<span class="cx"><span class="cn">${rcEsc(p.name)}</span><span class="cs">${rcEsc(line)}</span><span class="mut">${rcEsc([times, p.source].filter(Boolean).join(" · "))}</span></span><span class="bg">${rcEsc(this._t(`st_${p.state}`))}</span><ha-icon class="go" icon="mdi:chevron-right"></ha-icon></button>`;
    });
    return `${this._sec(this._t("last_night"))}<div class="list">${cards.join("")}</div>${this._weeks(m)}${this._bedtimes(m)}`;
  }

  // The last seven nights of each, bars against their goal.
  _weeks(m) {
    if (this._config.show_week === false || !m.people.some((p) => p.avg != null)) return "";
    const rows = m.people.map((p) => {
      const top = Math.max(p.goal, ...p.nights.map((n) => n.v ?? 0));
      const bars = p.nights.map((n, i) => this._nightBar(n, top, i === 6)).join("");
      return `<span class="cn">${rcEsc(p.name)}</span><span class="bars t-${SL_TONE[p.avg != null && p.avg < p.goal * SL_ENOUGH ? "short" : "rested"]}">${bars}</span><span class="mut">${p.avg == null ? "–" : rcEsc(this._dur(p.avg))}</span>`;
    });
    return `${this._sec(this._t("nights7"), this._t("average"))}<div class="wks">${rows.join("")}</div>`;
  }

  _bedtimes(m) {
    const list = m.people.filter((p) => p.spread);
    if (!list.length) return "";
    const best = list.reduce((a, b) => (b.spread.sd < a.spread.sd ? b : a));
    return this._fold("beds", this._t("bedtimes"), list.length > 1 ? this._t("most_regular", { p: best.name }) : "", () => {
      const rows = list.map((p) => this._tile("mdi:bed-clock", p.name, this._t("bed_spread", { h: this._after(p.spread.avg), v: this._fmt(p.spread.sd) }), p.spread.sd >= SL_IRREGULAR ? "amber" : "green"));
      return `<div class="list">${rows.join("")}</div>`;
    });
  }

  // One person: the last night, the week from bedtime to wake-up, the stages and the trend.
  _single(m) {
    const p = m.one;
    const back = m.who == null ? "" : `<div class="acts top"><button class="btn" data-back="1" data-k="back"><ha-icon icon="mdi:chevron-left"></ha-icon><span>${rcEsc(this._t("everyone"))}</span></button></div>`;
    const night = p.last
      ? `<div class="big"><div><span class="bl">${rcEsc(this._t("last_night"))}</span><div class="bv">${rcEsc(this._dur(p.last.v))}</div></div><div class="br"><b>${rcEsc(this._dur(p.goal))}</b><span class="mut">${rcEsc(this._t("goal"))}</span></div></div><div class="bar t-${p.last.v < p.goal * SL_ENOUGH ? "amber" : "violet"}"><span style="width:${Math.min(100, (p.last.v / p.goal) * 100).toFixed(0)}%"></span></div>`
      : `<div class="hint">${rcEsc(this._t("not_synced"))}</div>`;
    return back + night + this._weekChart(p) + this._figures(p) + this._stages(p) + this._trend(p);
  }

  // Each night as a bar from bedtime to wake-up, the usual hours behind; without the times, as long as the night.
  _weekChart(p) {
    if (this._config.show_week === false || p.avg == null) return "";
    const tz = rcZone(this._hass);
    const timed = p.nights.filter((n) => n.bed != null && n.wake != null && n.wake > n.bed);
    const W = 268;
    const X0 = 40;
    const label = (n) => rcEsc(this._weekday(n.t - 12 * SL_HOUR));
    let inner = "";
    let draw;
    if (timed.length >= 2) {
      const a = (n) => slAfterNoon(n.bed, tz);
      const z = (n) => a(n) + (n.wake - n.bed) / SL_MIN;
      const lo = Math.floor(Math.min(...timed.map(a)) / 60) * 60;
      const hi = Math.max(lo + 60, Math.ceil(Math.max(...timed.map(z)) / 60) * 60);
      const X = (v) => X0 + ((v - lo) / (hi - lo)) * W;
      const avg = (f) => timed.reduce((s, n) => s + f(n), 0) / timed.length;
      const step = hi - lo > 720 ? 180 : 120;
      for (let v = Math.ceil(lo / step) * step; v <= hi - 30; v += step) inner += `<path class="gd" d="M${X(v).toFixed(1)} 16V212"/><text x="${X(v).toFixed(1)}" y="10" text-anchor="middle">${rcEsc(this._after(v))}</text>`;
      inner += `<rect class="ub" x="${(X(avg(a)) - 9).toFixed(1)}" y="16" width="18" height="196" rx="5"/><rect class="uw" x="${(X(avg(z)) - 9).toFixed(1)}" y="16" width="18" height="196" rx="5"/>`;
      draw = (n, y) => (n.bed != null && n.wake > n.bed ? this._bar(n, X(a(n)), y, X(z(n)) - X(a(n))) : "");
    } else {
      const top = Math.max(p.goal, ...p.nights.map((n) => (n.v ?? 0) + (n.parts?.[SL_AWAKE] ?? 0)));
      inner = `<path class="gd" d="M${(X0 + (p.goal / top) * W).toFixed(1)} 16V212"/><text x="${(X0 + (p.goal / top) * W).toFixed(1)}" y="10" text-anchor="end">${rcEsc(this._t("goal"))}</text>`;
      draw = (n, y) => (n.v ? this._bar(n, X0, y, ((n.v + (n.parts?.[SL_AWAKE] ?? 0)) / top) * W) : "");
    }
    const rows = p.nights
      .map((n, i) => {
        const y = 20 + i * 28;
        const tap = n.parts ? ` data-night="${n.t}" data-k="n-${n.t}" role="button" tabindex="0" aria-expanded="${this._night7 === n.t}" aria-label="${label(n)} ${rcEsc(this._dur(n.v))}"` : "";
        return `<g class="${n.v != null && n.v < p.goal * SL_ENOUGH ? "sh1" : ""}"${tap}>${tap ? `<rect class="hit" x="0" y="${y - 5}" width="356" height="28" rx="6"/>` : ""}<text class="dy" x="0" y="${y + 13}">${label(n)}</text>${draw(n, y)}<text class="dy" x="356" y="${y + 13}" text-anchor="end">${n.v == null ? "–" : rcEsc(this._dur(n.v))}</text></g>`;
      })
      .join("");
    return `${this._sec(this._t(timed.length >= 2 ? "bed_to_wake" : "nights7"), this._t("time_asleep"))}<svg class="nc" viewBox="0 0 356 214" role="${p.nights.some((n) => n.parts) ? "group" : "img"}" aria-label="${rcEsc(this._t("nights7"))}">${inner}${rows}</svg>${this._legend(p)}`;
  }

  // The stages of the bars that have them, and those of the night tapped.
  _legend(p) {
    const known = SL_STAGES.map(([k, tone], i) => [k, tone, i]).filter(([, , i]) => p.nights.some((n) => n.parts?.[i] > 0));
    if (!known.length) return "";
    const n = p.nights.find((x) => x.parts && x.t === this._night7);
    const picked = n ? `<div class="pk"><b>${rcEsc(this._weekday(n.t - 12 * SL_HOUR))}</b>${known.map(([k, tone, i]) => `<span class="t-${tone}"><i></i>${rcEsc(this._t(k))} ${rcEsc(this._dur(n.parts[i]))}</span>`).join("")}</div>` : "";
    return picked || `<div class="lg">${known.map(([k, tone]) => `<span class="t-${tone}"><i></i>${rcEsc(this._t(k))}</span>`).join("")}</div>`;
  }

  // A night of the week chart: one bar, or one split into its stages. Only how long each lasted is known, not when:
  // they follow one another, deepest first.
  _bar(n, x, y, w) {
    if (!n.parts) return `<rect class="nb" x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="18" rx="9"/>`;
    const sum = n.parts.reduce((a, b) => a + b, 0);
    let from = x;
    const parts = n.parts.map((v, i) => {
      const wide = (v / sum) * w;
      const out = v > 0 ? `<rect class="t-${SL_STAGES[i][1]}" x="${from.toFixed(1)}" y="${y}" width="${Math.max(0.5, wide - 1).toFixed(1)}" height="18"/>` : "";
      from += wide;
      return out;
    });
    return `<clipPath id="n${n.t}"><rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="18" rx="6"/></clipPath><g class="sg" clip-path="url(#n${n.t})">${parts.join("")}</g>`;
  }

  // A night of everyone's week: a small bar, its stages from the deepest at the bottom (awake left out: it is not sleep).
  _nightBar(n, top, last) {
    const height = n.v ? Math.max(6, (n.v / top) * 100).toFixed(0) : 0;
    if (!n.parts) return `<i${last ? ' class="on"' : ""} style="height:${height}%"></i>`;
    const parts = n.parts.slice(0, SL_AWAKE).map((v, i) => `<u class="t-${SL_STAGES[i][1]}" style="flex:${v.toFixed(1)}"></u>`);
    return `<i class="sp" style="height:${height}%">${parts.reverse().join("")}</i>`;
  }

  _figures(p) {
    const wakes = p.nights.filter((n) => n.wake != null).map((n) => slAfterNoon(n.wake, rcZone(this._hass)));
    const wake = slSpread(wakes);
    const tiles = [p.spread && this._stat(this._t("bedtime"), this._after(p.spread.avg), "", "violet"), wake && this._stat(this._t("wake_up"), this._after(wake.avg), "", "amber"), p.spread && this._stat(this._t("varies"), this._fmt(p.spread.sd), "min"), !p.spread && p.avg != null && this._stat(this._t("average"), this._dur(p.avg))].filter(Boolean);
    const late = p.weekend >= 45 ? `<div class="list">${this._tile("mdi:calendar-weekend", this._t("weekend"), this._t("weekend_later", { v: this._dur(Math.round(p.weekend / 5) * 5) }), "amber")}</div>` : "";
    return (tiles.length ? `<div class="g3">${tiles.join("")}</div>` : "") + late;
  }

  // The stages of the last night, when the tracker gives them.
  _stages(p) {
    const list = SL_STAGES.filter(([k]) => p.stages[k] != null);
    if (this._config.show_stages === false || !list.some(([k]) => k !== "awake")) return "";
    const right = p.stages.awake == null ? "" : this._t("awake_for", { v: this._dur(p.stages.awake) });
    return this._fold("stages", this._t("stages"), right, () => {
      const bar = list.map(([k, tone]) => `<span class="t-${tone}" style="flex:${Math.max(0.01, p.stages[k]).toFixed(2)}"></span>`).join("");
      return `<div class="stg">${bar}</div><div class="g2">${list.map(([k, tone]) => this._stat(this._t(k), this._dur(p.stages[k]), "", tone)).join("")}</div>`;
    });
  }

  _trend(p) {
    const known = p.trend.map((v, i) => [i, v]).filter(([, v]) => v != null);
    if (this._config.show_trend === false || known.length < 2) return "";
    const diff = known.at(-1)[1] - known[0][1];
    return this._fold("trend", this._tn("weeks", SL_WEEKS, { n: this._fmt(SL_WEEKS) }), `${diff < 0 ? "−" : "+"}${this._fmt(Math.abs(diff))} min`, () => {
      const lo = Math.min(...known.map(([, v]) => v)) - 15;
      const hi = Math.max(...known.map(([, v]) => v)) + 15;
      const at = ([i, v]) => [(8 + (i / (SL_WEEKS - 1)) * 340).toFixed(1), (62 - ((v - lo) / (hi - lo)) * 54).toFixed(1)];
      const pts = known.map(at);
      const dots = pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === pts.length - 1 ? 4 : 2.6}"/>`).join("");
      return `<svg class="tr" viewBox="0 0 356 80" aria-hidden="true"><polyline points="${pts.map((q) => q.join(",")).join(" ")}"/>${dots}<text x="0" y="78">${rcEsc(this._dur(known[0][1]))}</text><text x="356" y="78" text-anchor="end">${rcEsc(this._t("this_week"))} · ${rcEsc(this._dur(known.at(-1)[1]))}</text></svg>`;
    });
  }

  _body(m) {
    return m.one ? this._single(m) : this._family(m);
  }

  _bindAfter(root) {
    for (const b of root.querySelectorAll("[data-who]") || [])
      rcOn(b, "click", () => {
        this._who = Number(b.dataset.who);
        this._night7 = null;
        this._open.clear();
        this._redraw();
      });
    for (const g of root.querySelectorAll("[data-night]") || []) {
      const t = Number(g.dataset.night);
      const pick = () => {
        this._night7 = this._night7 === t ? null : t;
        this._redraw();
      };
      rcOn(g, "click", pick);
      rcOn(g, "keydown", (ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        if (!ev.repeat) pick();
      });
    }
    rcOn(root.querySelector("[data-back]"), "click", () => this._foldAll());
  }

  _miniBody(m) {
    const p = m.one;
    const night = (x) => (x.last ? this._dur(x.last.v) : "–");
    const tiles = p
      ? [this._stat(this._t(p.asleep ? "last_night" : "asleep"), night(p), "", p.last ? SL_TONE[p.last.v < p.goal * SL_ENOUGH ? "short" : "rested"] : ""), p.last?.bed && this._stat(this._t("bedtime"), this._clock(p.last.bed)), p.avg != null && this._stat(this._t("week"), this._dur(p.avg))]
      : m.people.map((x) => this._stat(x.name, night(x), "", SL_TONE[x.state]));
    return `<div class="mbody"><div class="g3">${tiles.filter(Boolean).join("")}</div></div>`;
  }

  static styles = `${ScCard.styles}
    .ct[data-who] { cursor: pointer; width: 100%; }
    .rg { flex: none; }
    .rg circle { fill: none; stroke-width: 6; }
    .trk { stroke: color-mix(in srgb, var(--primary-text-color) 12%, transparent); }
    .arc { stroke: var(--t); stroke-linecap: round; }
    .rg text { font-size: 13px; font-weight: 700; fill: var(--primary-text-color); }
    .bg { flex: none; align-self: flex-start; padding: 2px 8px; border: 1px solid; border-radius: 999px; font-size: 11px; font-weight: 600; color: color-mix(in srgb, var(--t) 70%, var(--primary-text-color)); }
    .go { flex: none; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
    /* The week of each: a bar a night. */
    .wks { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr) auto; gap: 8px 10px; align-items: end; margin: 0 2px; }
    .bars { display: flex; align-items: flex-end; gap: 4px; height: 32px; border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent); }
    .bars i { flex: 1; border-radius: 3px 3px 0 0; background: var(--t); opacity: .45; }
    .bars i.on { opacity: 1; }
    .bar { height: 8px; margin: 10px 2px 0; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--primary-text-color) 12%, transparent); }
    .bar span { display: block; height: 100%; border-radius: 4px; background: var(--t); }
    /* The nights, from bedtime to wake-up. */
    .nc, .tr { display: block; width: 100%; height: auto; }
    .nc text, .tr text { font-size: 11px; fill: var(--secondary-text-color); }
    .nc .dy { font-size: 12px; font-weight: 600; fill: var(--primary-text-color); }
    .gd { stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent); stroke-dasharray: 2 3; }
    .nb { fill: #7452c8; } .sh1 .nb { fill: #d9730d; }
    .ub { fill: #7452c8; opacity: .16; } .uw { fill: #d9730d; opacity: .16; }
    .stg { display: flex; gap: 2px; height: 14px; margin-top: 8px; border-radius: 5px; overflow: hidden; }
    .stg span { background: var(--t); }
    /* The week's bars split into their stages, their legend and the night tapped. */
    .sh1 .sg ~ .dy { fill: #d9730d; }
    .hit { fill: transparent; }
    [data-night] { cursor: pointer; outline: none; }
    [data-night][aria-expanded="true"] .hit { fill: color-mix(in srgb, var(--primary-text-color) 7%, transparent); }
    [data-night]:focus-visible .hit { stroke: var(--primary-color); stroke-width: 1.5; }
    .sg rect, .lg i, .pk i, .bars u { fill: var(--t); background: var(--t); }
    .lg, .pk { display: flex; flex-wrap: wrap; gap: 4px 12px; margin: 6px 2px 0; font-size: 12px; color: var(--secondary-text-color); }
    .lg i, .pk i { display: inline-block; width: 8px; height: 8px; margin-right: 5px; border-radius: 3px; }
    .pk { padding: 8px 10px; border-radius: 10px; color: var(--primary-text-color); background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
    .bars i.sp { display: flex; flex-direction: column; gap: 1px; background: none; opacity: 1; overflow: hidden; }
    .bars u { display: block; }
    .tr polyline { fill: none; stroke: #7452c8; stroke-width: 2.2; stroke-linejoin: round; }
    .tr circle { fill: #7452c8; }
  `;
}

// ── Editor ───────────────────────────────────────────────────────────────────
const slSchema = (booleans) => (lang) => [
  { name: "goal", selector: { number: { min: 4, max: 14, step: 0.25, mode: "box", unit_of_measurement: "h" } } },
  { name: "title", selector: { text: {} } },
  { name: "navigation_path", selector: { navigation: {} } },
  ...rcBooleans("show_title", "show_subtitle", "illustration", "show_week", "week_stages", "show_stages", "stages_open", "show_trend", "animations", ...booleans),
  {
    name: "illustration_theme",
    selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((value) => ({ value, label: rcT(SL_I18N, lang, `ed_theme_${value}`) })) } },
  },
  ...rcAdvanced(SL_I18N, lang, "language"),
];

const SL_HELPERS = ["goal", "week_stages", "zoom", "language"];

rcRegister(SleepCard, rcEditor({ card: SleepCard, helpers: SL_HELPERS, schema: slSchema([]) }), "Sleep Card", "How everyone slept: the last night against each one's goal, the week from bedtime to wake-up, how regular it is and the trend");

// ── Mini card ────────────────────────────────────────────────────────────────
// The header and a figure per person (or one person's night); the zoom button opens the full card in place.
class SleepMiniCard extends rcMini(SleepCard, "sleep-mini-card", "") {
  getCardSize() {
    return this._zoomed ? super.getCardSize() : 3;
  }
}

rcRegister(SleepMiniCard, rcEditor({ card: SleepMiniCard, helpers: SL_HELPERS, schema: slSchema(["zoom"]) }), "Sleep Mini Card", "Everyone's last night at a glance, with a zoom to the full card");
