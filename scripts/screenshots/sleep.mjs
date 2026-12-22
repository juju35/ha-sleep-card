// Renders the sleep cards with a mock home and saves the README screenshots.
// Usage: npm install && npm run build && node scripts/screenshots/sleep.mjs
// Renders sleep-family, sleep-one, sleep-asleep, sleep-beds, sleep-stages, sleep-narrow, sleep-mini-family,
// sleep-mini-one and sleep-mini-zoom, each with its -dark twin.
import { pair, shoot } from "./harness.mjs";
import { pageScript, setup } from "./mock.mjs";

// Stills: animations: false stills the « z », so a capture only changes when the card does (the GIFs: animations.mjs).
const still = (file, s) => pair(file, { ...s, config: { animations: false, ...s.config } });
await shoot({
  prefix: "sleep",
  tag: "sleep-card",
  shots: [
    ...["family", "one", "asleep"].flatMap((scene) => still(scene, { scene })),
    ...still("beds", { scene: "family", open: "[data-fold=beds]" }),
    ...still("stages", { scene: "one", open: "[data-fold=stages]" }),
    ...still("narrow", { scene: "family", width: 300 }),
  ],
  setup,
  ws: pageScript(),
});
await shoot({
  prefix: "sleep-mini",
  tag: "sleep-mini-card",
  shots: [...still("family", { scene: "family" }), ...still("one", { scene: "one" }), ...still("zoom", { scene: "family", open: ".zoom" })],
  setup,
  ws: pageScript(),
});
