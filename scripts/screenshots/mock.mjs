// The mock family of the screenshots and animations: three people, each with another kind of tracker (a watch, a ring
// and a sleep mat), the recorder's hours for the nights' lengths and the history of the bedtimes and wake-ups. The
// clock is fixed, so that a capture only changes when the card does.
export const SCENE_NAMES = ["family", "one", "asleep"];

const NOW = new Date(2026, 11, 22, 8, 30).getTime();
const at = (d, h) => new Date(2026, 11, d, Math.floor(h), Math.round((h % 1) * 60)).getTime();

// Bedtime and wake-up of the nights ending on 16 to 22 December (hours; a bedtime over 24 is after midnight), the
// minutes awake in them.
const PEOPLE = {
  alex: { name: "Alex", goal: 480, awake: 22, nights: [[23, 7], [23.3, 6.85], [22.9, 6.7], [24.6, 8.4], [24.2, 8.7], [22.95, 6.9], [23.2, 6.97]], stages: [88, 102, 254] },
  sam: { name: "Sam", goal: 450, awake: 22, nights: [[23.6, 6.7], [23.9, 6.8], [23.4, 6.7], [24.5, 7.2], [25.1, 9.2], [23.7, 7.6], [24.8, 6.85]], stages: null },
  charlie: { name: "Charlie", goal: 600, awake: 14, nights: [[20.6, 6.7], [20.7, 6.6], [20.6, 6.5], [20.9, 6.9], [20.8, 6.5], [20.5, 6.6], [20.67, 6.53]], stages: null },
};
const asleep = (p, [a, b]) => (24 + b - a) * 60 - p.awake;

export const pageScript = () => `(() => {
  const R = Date;
  const clock = { now: ${NOW} };
  window.__clock = clock;
  window.Date = class extends R {
    constructor(...a) { super(...(a.length ? a : [clock.now])); }
    static now() { return clock.now; }
  };
  window.__ws = async function (msg) {
    const d = this.__ws;
    if (msg.type === "recorder/statistics_during_period") return Object.fromEntries(msg.statistic_ids.map((id) => [id, d.stats[id] || []]));
    if (msg.type === "history/history_during_period") return Object.fromEntries(msg.entity_ids.map((id) => [id, d.history[id] || []]));
    return null;
  };
})();`;

export const setup = (s) => {
  const states = {};
  const stats = {};
  const history = {};
  const put = (id, state, attributes, changed) => {
    states[id] = { entity_id: id, state: String(state), attributes, last_changed: new Date(changed).toISOString(), last_updated: new Date(changed).toISOString() };
  };
  const wanted = s.scene === "family" ? ["alex", "sam", "charlie"] : ["alex"];
  const people = wanted.map((key) => {
    const p = PEOPLE[key];
    const id = (r) => `sensor.${key}_${r}`;
    const wake = at(22, p.nights[6][1]);
    put(id("time_asleep"), (asleep(p, p.nights[6]) / 60).toFixed(3), { unit_of_measurement: "h", device_class: "duration", state_class: "measurement" }, wake);
    stats[id("time_asleep")] = Array.from({ length: 55 }, (_, i) => {
      const night = i >= 48 ? asleep(p, p.nights[i - 48]) : p.goal * (0.86 + 0.0011 * i) + 14 * Math.sin(i * 2.3);
      return { start: new Date(2026, 11, 16 - 48 + i, 23).getTime(), mean: night / 60 };
    });
    for (const [r, k] of [["bedtime", 0], ["wake_up", 1]]) {
      history[id(r)] = p.nights.map((n, i) => ({ s: new Date(at(15 + i + k, n[k])).toISOString(), lu: at(16 + i, n[1]) / 1000 }));
      put(id(r), history[id(r)][6].s, { device_class: "timestamp" }, wake);
    }
    const out = { name: p.name, goal: p.goal / 60, duration: id("time_asleep"), bedtime: id("bedtime"), wake: id("wake_up"), source: { alex: "Watch", sam: "Ring", charlie: "Sleep mat" }[key] };
    if (p.stages)
      for (const [i, r] of ["deep", "rem", "light"].entries()) {
        put(id(`${r}_sleep`), p.stages[i], { unit_of_measurement: "min", device_class: "duration" }, wake);
        // Its nights: a share of the sleep, a little more or less each time.
        stats[id(`${r}_sleep`)] = p.nights.map((n, d) => ({ start: at(16 + d, 23), mean: Math.round(asleep(p, n) * (p.stages[i] / 444) * (1 + 0.12 * Math.sin(d * 2 + i * 3))) }));
        out[r] = id(`${r}_sleep`);
      }
    if (p.stages) {
      put(id("awake"), p.awake, { unit_of_measurement: "min", device_class: "duration" }, wake);
      stats[id("awake")] = p.nights.map((_, d) => ({ start: at(16 + d, 23), mean: p.awake + Math.round(9 * Math.sin(d * 3)) }));
      out.awake = id("awake");
    }
    if (s.scene === "asleep") {
      put("binary_sensor.alex_in_bed", "on", {}, at(22, 23.2));
      out.asleep = "binary_sensor.alex_in_bed";
    }
    return out;
  });
  return {
    hass: { language: "en", locale: { language: "en", time_format: "24" }, config: {}, entities: {}, states, __ws: { stats, history, now: s.scene === "asleep" ? at(23, 1.9) : NOW } },
    config: { people, ...s.config },
    open: s.open,
  };
};
