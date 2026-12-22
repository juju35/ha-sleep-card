// ── Sleep ────────────────────────────────────────────────────────────────────
// Each person's nights out of the sensors of any brand: how long, from when to when, how regular. Only durations and
// times are compared: a sleep score is the brand's own. Shared by the full and the mini card, and read by the tests.
export const SL_MIN = 6e4;
export const SL_HOUR = 36e5;
// The nights behind the trend, in weeks.
export const SL_WEEKS = 8;

const SL_UNITS = { h: 60, hr: 60, hrs: 60, min: 1, mins: 1, m: 1, s: 1 / 60, sec: 1 / 60, ms: 1 / 6e4 };

// How many minutes one unit of a sensor is; null when it is not a duration.
export const slFactor = (st) => SL_UNITS[String(st?.attributes?.unit_of_measurement ?? "").trim()] ?? null;

export const slMinutes = (st) => {
  const v = scNum(st);
  const f = slFactor(st);
  return v == null || f == null ? null : v * f;
};

// The time a timestamp sensor holds (ms); null for none.
export const slTime = (v) => {
  const s = String(v ?? "");
  const t = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(s) ? Date.parse(s.replace(" ", "T")) : NaN;
  return Number.isFinite(t) ? t : null;
};

// A goal: « 7:30 », 7.5 (hours) or 450 (minutes, from 24 on); 8 h by default.
export const slGoal = (...list) => {
  for (const v of list) {
    if (v == null || v === "") continue;
    const m = /^(\d{1,2}):(\d{2})/.exec(String(v));
    if (m) return Number(m[1]) * 60 + Number(m[2]);
    const n = Number(v);
    if (n > 0) return n < 24 ? n * 60 : n;
  }
  return 480;
};

// What a sensor of a sleep tracker holds, from its translation key and id.
const slRole = (id, st, reg) => {
  const s = `${reg?.translation_key ?? ""} ${id.split(".")[1]}`.toLowerCase();
  if (id.startsWith("binary_sensor.")) return /asleep|in_bed|sleeping/.test(s) ? "asleep" : null;
  if (/score|goal|target|need|debt|average|nap/.test(s)) return null;
  if (st.attributes?.device_class === "timestamp") {
    if (/bedtime_end|sleep_end|wake_?(up|time)|woke/.test(s)) return "wake";
    return /bedtime|sleep_start|fell_asleep/.test(s) ? "bedtime" : null;
  }
  if (slFactor(st) == null) return null;
  if (/deep/.test(s)) return "deep";
  if (/(^|[_ ])rem([_ ]|$)/.test(s)) return "rem";
  if (/light/.test(s) && /sleep/.test(s)) return "light";
  if (/awake|wake_?up_duration|wake_after/.test(s)) return "awake";
  return /total_sleep|sleep_duration|time_asleep|sleep_asleep|asleep_time|sleep_time|minutes_asleep/.test(s) ? "duration" : null;
};

const SL_ROLES = ["duration", "bedtime", "wake", "deep", "rem", "light", "awake", "asleep"];

// The people followed: `people` of the config (each with its sensors), else one per device that has a sleep duration.
// A person of the config with only a `duration` gets the other sensors of its device.
export const slPeople = (hass, config) => {
  const devices = new Map();
  const byDevice = (id) => {
    if (!devices.has(id)) {
      const found = {};
      for (const e of Object.keys(hass.entities || {})) {
        const reg = hass.entities[e];
        if (reg.device_id !== id || reg.hidden || !hass.states[e] || !/^(binary_)?sensor\./.test(e)) continue;
        const role = slRole(e, hass.states[e], reg);
        if (role) found[role] ??= e;
      }
      devices.set(id, found);
    }
    return devices.get(id);
  };
  const deviceOf = (e) => hass.entities?.[e]?.device_id;
  const label = (id) => hass.devices?.[id]?.name_by_user || hass.devices?.[id]?.name || "";
  if (Array.isArray(config.people) && config.people.length)
    return config.people
      .map((p) => (typeof p === "string" ? { duration: p } : p))
      .filter((p) => p?.duration)
      .map((p) => {
        const dev = deviceOf(p.duration);
        const own = Object.fromEntries(SL_ROLES.filter((r) => p[r]).map((r) => [r, p[r]]));
        return { ...(dev ? byDevice(dev) : {}), ...own, name: p.name || label(dev) || hass.states[p.duration]?.attributes?.friendly_name || p.duration, source: p.source || "", goal: slGoal(p.goal, config.goal) };
      });
  const out = [];
  for (const id of new Set(Object.values(hass.entities || {}).map((e) => e.device_id).filter(Boolean))) {
    const found = byDevice(id);
    if (found.duration) out.push({ ...found, name: label(id) || found.duration, source: "", goal: slGoal(config.goal) });
  }
  return out;
};

// A night is named by the day it ends on (its midnight): a bedtime belongs to the day twelve hours later.
export const slNightOf = (bedtime, tz) => rcDayStart(bedtime + 12 * SL_HOUR, tz);

// The last value of each day in the hourly averages: a tracker's sensor keeps a night until the next one.
export const slDaily = (rows, factor, tz) => {
  const out = new Map();
  for (const r of rows || []) {
    const v = r.mean == null ? NaN : Number(r.mean);
    const t = typeof r.start === "number" ? r.start : new Date(r.start).getTime();
    if (Number.isFinite(v)) out.set(rcDayStart(t, tz), v * factor);
  }
  return out;
};

// The days that only repeat the night before (the tracker not worn: its sensor kept its value), unless a bedtime or a
// wake-up of that night is known (`known`, a map or a set by night), are not nights.
export const slNew = (daily, known, tz) => {
  const out = new Map();
  for (const [t, v] of daily) if (known.has(t) || daily.get(rcDayStart(t, tz, -1)) !== v) out.set(t, v);
  return out;
};

// The times a timestamp sensor went through, by night (the last one of each night).
export const slTimes = (states, tz, wake) => {
  const out = new Map();
  for (const s of states || []) {
    const t = slTime(s.s ?? s.state);
    if (t != null) out.set(wake ? rcDayStart(t, tz) : slNightOf(t, tz), t);
  }
  return out;
};

// Minutes after noon of a clock time: 23:00 is 660, 1:00 is 780, so that evenings and small hours can be averaged.
export const slAfterNoon = (t, tz) => {
  const { h, mi } = rcParts(t, tz);
  return ((h + 12) % 24) * 60 + mi;
};

// The average and the standard deviation of a list; null under three values.
export const slSpread = (list) => {
  if (list.length < 3) return null;
  const avg = list.reduce((a, b) => a + b, 0) / list.length;
  return { avg, sd: Math.sqrt(list.reduce((a, b) => a + (b - avg) ** 2, 0) / list.length) };
};

// How much later the bedtimes of Friday and Saturday evenings are than the others' (min); null when not known.
export const slWeekend = (nights, tz) => {
  const we = [];
  const wd = [];
  for (const n of nights) {
    if (n.bed == null) continue;
    const { y, mo, d } = rcParts(n.t, tz);
    // The night ending on a Saturday or a Sunday.
    (new Date(Date.UTC(y, mo, d)).getUTCDay() % 6 === 0 ? we : wd).push(slAfterNoon(n.bed, tz));
  }
  const avg = (l) => l.reduce((a, b) => a + b, 0) / l.length;
  return we.length && wd.length >= 2 ? avg(we) - avg(wd) : null;
};

// The weekly averages of the time asleep, the oldest first; weeks without a night are null.
export const slTrend = (daily, now, tz) =>
  Array.from({ length: SL_WEEKS }, (_, w) => {
    const list = Array.from({ length: 7 }, (_x, d) => daily.get(rcDayStart(now, tz, -(SL_WEEKS - 1 - w) * 7 - d))).filter((v) => v != null && v > 0);
    return list.length ? list.reduce((a, b) => a + b, 0) / list.length : null;
  });
