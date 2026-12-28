import assert from "node:assert/strict";
import { test } from "node:test";
import { makeHass } from "./hass.mjs";
import { fakeNode, load } from "./load.mjs";

const json = (v) => JSON.parse(JSON.stringify(v));
const settle = async () => {
  for (let i = 0; i < 8; i++) await new Promise((r) => setTimeout(r, 0));
};

// A card in a scene of the mock home, once its data have come. Every selector of its shadow root is answered with a
// node that records its listeners.
const make = async (tag, scene, options) => {
  const { hass, config, now } = makeHass(scene, options);
  const env = load({ now });
  const card = new env.cards[tag]();
  card.attachShadow();
  const nodes = {};
  // No <ha-card> yet at each draw: the whole card is written, for the tests to read.
  card.shadowRoot.querySelector = (s) => (s === "ha-card" ? null : (nodes[s] ||= fakeNode()));
  card.setConfig({ type: `custom:${tag}`, ...config });
  card.hass = hass;
  await settle();
  return { env, card, hass, nodes, html: () => card.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, "") };
};

const sl = load();
const TZ = "Europe/Paris";
// 22 December 2026 at an hour of Paris; `d`: another day.
const at = (h, d = 22) => Date.UTC(2026, 11, d) + (h - 1) * 36e5;

test("both cards are registered, with their editors and a picker entry", () => {
  for (const tag of ["sleep-card", "sleep-mini-card"]) {
    assert.ok(sl.customElements.get(tag), tag);
    assert.ok(sl.customElements.get(`${tag}-editor`), `${tag}-editor`);
  }
  assert.deepEqual(json(sl.window.customCards.map((c) => c.type)), ["sleep-card", "sleep-mini-card"]);
});

test("durations in any unit, goals in hours, minutes or « 7:30 »", () => {
  const st = (state, unit_of_measurement) => ({ state: String(state), attributes: { unit_of_measurement } });
  assert.deepEqual([st(7.5, "h"), st(450, "min"), st(27000, "s"), st(3, "%"), st("unknown", "h")].map(sl.slMinutes), [450, 450, 450, null, null]);
  assert.deepEqual([sl.slGoal("7:30"), sl.slGoal(7.5), sl.slGoal(450), sl.slGoal(null, 9), sl.slGoal()], [450, 450, 450, 540, 480]);
  assert.equal(sl.slTime("2026-12-22T07:00:00+01:00"), at(7));
  assert.equal(sl.slTime("unknown"), null);
});

test("people: found by their tracker, its other sensors with them", () => {
  const e = (device_id, translation_key) => ({ device_id, translation_key });
  const s = (unit_of_measurement, device_class) => ({ state: "1", attributes: { unit_of_measurement, device_class } });
  const hass = {
    devices: { a: { name: "Watch", name_by_user: "Alex" }, b: { name: "Scale" } },
    entities: { "sensor.a_time_asleep": e("a", "sleep_asleep"), "sensor.a_sleep_start_time": e("a", "sleep_start_time"), "sensor.a_sleep_end_time": e("a", "sleep_end_time"), "sensor.a_deep_sleep": e("a", "sleep_deep"), "sensor.a_sleep_score": e("a", "sleep_score"), "sensor.b_weight": e("b", "weight") },
    states: { "sensor.a_time_asleep": s("min", "duration"), "sensor.a_sleep_start_time": s(undefined, "timestamp"), "sensor.a_sleep_end_time": s(undefined, "timestamp"), "sensor.a_deep_sleep": s("min", "duration"), "sensor.a_sleep_score": s("%"), "sensor.b_weight": s("kg") },
  };
  const found = { duration: "sensor.a_time_asleep", bedtime: "sensor.a_sleep_start_time", wake: "sensor.a_sleep_end_time", deep: "sensor.a_deep_sleep" };
  assert.deepEqual(json(sl.slPeople(hass, {})), [{ ...found, name: "Alex", source: "", goal: 480 }]);
  assert.deepEqual(json(sl.slPeople(hass, { goal: 7, people: [{ name: "Al", duration: found.duration, wake: "sensor.w", source: "Watch" }] })), [{ ...found, wake: "sensor.w", name: "Al", source: "Watch", goal: 420 }]);
});

test("a night belongs to the day it ends on", () => {
  const today = sl.rcDayStart(at(9), TZ);
  assert.equal(sl.slNightOf(at(23, 21), TZ), today);
  assert.equal(sl.slNightOf(at(1), TZ), today, "to bed after midnight");
  assert.equal(sl.slAfterNoon(at(23), TZ), 660);
  assert.equal(sl.slAfterNoon(at(1), TZ), 780);
});

test("a day that repeats the night before is not a night, unless its bedtime is known", () => {
  const day = (d) => sl.rcDayStart(at(9, d), TZ);
  const daily = sl.slDaily([{ start: at(9, 19), mean: 7 }, { start: at(23, 19), mean: 7 }, { start: at(9, 20), mean: 7 }, { start: at(9, 21), mean: 6 }, { start: at(9, 22), mean: 6 }], 60, TZ);
  assert.deepEqual(json([...daily.values()]), [420, 420, 360, 360]);
  const nights = sl.slNew(daily, new Set([day(22)]), TZ);
  assert.deepEqual(json([...nights.keys()]), [day(19), day(21), day(22)]);
});

test("the spread, the weekend shift and the weekly trend", () => {
  assert.equal(sl.slSpread([1, 2]), null);
  assert.equal(sl.slSpread([600, 660, 720]).avg, 660);
  assert.equal(Math.round(sl.slSpread([600, 660, 720]).sd), 49);
  // The nights ending on Thursday 17, Friday 18, Saturday 19 and Sunday 20 December.
  const night = (d, h) => ({ t: sl.rcDayStart(at(9, d), TZ), bed: at(h, d - 1) });
  assert.equal(sl.slWeekend([night(17, 22), night(18, 22), night(19, 23.5), night(20, 23.5)], TZ), 90);
  assert.equal(sl.slWeekend([night(19, 23)], TZ), null);
  const trend = sl.slTrend(new Map([[sl.rcDayStart(at(9), TZ), 400], [sl.rcDayStart(at(9, 20), TZ), 500]]), at(9), TZ);
  assert.equal(trend.length, 8);
  assert.deepEqual([trend[7], trend[0]], [450, null]);
});

test("everyone: a ring each, the short night first in the status, the week", async () => {
  const { html, hass } = await make("sleep-card", "family");
  const h = html();
  assert.match(h, /tone t-amber"/);
  assert.match(h, /1 short/);
  assert.equal((h.match(/data-who=/g) || []).length, 3);
  assert.equal((h.match(/class="bars/g) || []).length, 3);
  assert.match(h, /most regular/);
  assert.equal(hass.ws.length, 2, "the statistics and the history, once");
});

test("a tap opens one person's week, a click elsewhere closes it", async () => {
  const { card, html } = await make("sleep-card", "family");
  card._who = 0;
  card._redraw();
  assert.match(html(), /Bedtime to wake-up/);
  assert.equal((html().match(/class="nb"/g) || []).length, 7);
  assert.match(html(), /Sleep stages/);
  card._foldAll();
  assert.match(html(), /data-who="0"/);
});

test("one person: the card opens on them; asleep, the header says since when", async () => {
  assert.match((await make("sleep-card", "one")).html(), /Bedtime to wake-up/);
  const { html } = await make("sleep-card", "asleep");
  assert.match(html(), /tone t-violet"/);
  assert.match(html(), /Since 23:/);
});

test("no tracker, a night not synced, no history", async () => {
  assert.match((await make("sleep-card", "one", { config: { people: undefined }, states: {} })).html(), /No sleep sensor found/);
  const { hass } = makeHass("one");
  const states = Object.fromEntries(Object.entries(hass.states).map(([id, s]) => [id, { ...s, state: "unavailable" }]));
  assert.match((await make("sleep-card", "one", { states, callWS: async () => null })).html(), /not synced/);
  assert.match((await make("sleep-card", "one", { callWS: async () => null })).html(), /class="bv">\d h \d\d</);
});

test("mini card: a figure per person; names escaped", async () => {
  const { html } = await make("sleep-mini-card", "family");
  assert.match(html(), /Alex/);
  assert.doesNotMatch(html(), /class="nc"/);
  const { config } = makeHass("family");
  const evil = await make("sleep-card", "family", { config: { people: config.people.map((p) => ({ ...p, name: "<i>x</i>", source: "<u>y</u>" })) } });
  assert.doesNotMatch(evil.html(), /<i>x|<u>y/);
});

test("week_stages: the bars split into their stages, a tap gives the times of a night", async () => {
  const off = await make("sleep-card", "one");
  assert.doesNotMatch(off.html(), /data-night|class="sg"/);
  const { card, html, hass } = await make("sleep-card", "one", { config: { week_stages: true } });
  assert.equal(hass.ws.length, 3, "eight days of the stages, asked apart");
  assert.equal(hass.ws[2].statistic_ids.length, 4);
  assert.equal((html().match(/class="sg"/g) || []).length, 7);
  assert.doesNotMatch(html(), /class="nb"/);
  // The last night is the sensors' own: 88, 102, 254 and 22 min.
  const last = card._items.one.nights[6];
  assert.deepEqual(json(last.parts), [88, 102, 254, 22]);
  assert.doesNotMatch(html(), /class="pk"/);
  card._night7 = last.t;
  card._redraw();
  assert.match(html(), /class="pk"[\s\S]*Deep 1 h 28[\s\S]*REM 1 h 42[\s\S]*Light 4 h 14[\s\S]*Awake 0 h 22/);
  card._foldAll();
  assert.doesNotMatch(html(), /class="pk"/);
});

test("week_stages: a night, or a person, without stages keeps its plain bar", async () => {
  const { html } = await make("sleep-card", "family", { config: { week_stages: true } });
  assert.equal((html().match(/class="sp"/g) || []).length, 7, "Alex alone has stages");
  const none = await make("sleep-card", "one", { config: { week_stages: true }, callWS: async () => null });
  assert.equal((none.html().match(/class="sg"/g) || []).length, 1, "no statistics: last night alone");
  const { hass } = makeHass("one");
  const states = Object.fromEntries(Object.entries(hass.states).map(([id, s]) => [id, /_sleep$/.test(id) ? { ...s, state: "unknown" } : s]));
  const { card } = await make("sleep-card", "one", { config: { week_stages: true }, states });
  assert.equal(card._items.one.nights[6].parts, null);
});

test("stages_open: open at first, folded by a tap, open again after", async () => {
  const { card, html } = await make("sleep-card", "one", { config: { stages_open: true } });
  assert.match(html(), /class="stg"/);
  card._open.add("stages");
  card._redraw();
  assert.doesNotMatch(html(), /class="stg"/);
  card._foldAll();
  assert.match(html(), /class="stg"/);
});
