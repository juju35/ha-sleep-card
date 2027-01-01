# ha-sleep-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-sleep-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-sleep-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-sleep-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-sleep-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-sleep-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-sleep-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-sleep-card)](https://github.com/juju35/ha-sleep-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-sleep-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/icon.svg" alt="Sleep Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-sleep-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/google_health/"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/google_health.png" alt="Google Health" height="48"></a>&nbsp;&nbsp;
  <a href="https://www.withings.com"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/withings.png" alt="Withings" height="48"></a>&nbsp;&nbsp;
  <a href="https://www.sleepnumber.com"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/sleepiq.png" alt="SleepIQ" height="48"></a>&nbsp;&nbsp;
  <a href="https://ouraring.com"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/oura.png" alt="Oura" height="48"></a>&nbsp;&nbsp;
  <a href="https://www.garmin.com"><img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/garmin.png" alt="Garmin" height="48"></a>
</p>

An illustrated Lovelace card for **everyone's sleep**: each person's last night against their own goal, their week from bedtime to wake-up, how regular it is and the trend over eight weeks, whatever the brand of the tracker.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sleep-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Sleep](#screenshots) | `custom:sleep-card` | Everyone's last night as a ring against their goal, their last seven nights and how regular their bedtimes are; a tap on a person opens their week from bedtime to wake-up, the sleep stages and the trend. With a single person, the card opens on them. |
| [Sleep mini](#sleep-mini) | `custom:sleep-mini-card` | The header and a figure per person (or one person's night, bedtime and week), with a zoom to the full card. |

| Everyone | One person |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-family.png" alt="Everyone" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-one.png" alt="One person" width="400"> |

## Features

- **How did we sleep?** A ring per person, the last night against **their own goal**, in amber when it falls short
- **The last seven nights** of each, side by side, and who has the most regular bedtime
- **A person's week**: a tap opens their nights as bars from bedtime to wake-up over their usual hours, with the average bedtime and wake-up, how much they vary and the shift at the weekend
- **Sleep stages** of the last night (deep, REM, light, awake) when the tracker gives them, and the **trend over eight weeks**, both folded
- **Mixed brands**: a watch, a ring and a mattress on the same card; only times and durations are compared, never the brands' scores
- **Status**: rested, short, irregular, asleep, not synced
- **Illustrated header**: a bedroom with the sun rising over the bed, unmade after a short night; by night the moon and someone asleep, with a **« z » rising**
- **No set-up**: a person per device that has a sleep duration; name them and set their goals in YAML
- **Mini card**: the header and the figures, its zoom button opens the full card in place
- Visual editor for both cards, light and dark themes, 22 languages, no external dependency

## Supported integrations

The card reads the sensors of any sleep tracker: a duration (h, min or s) is enough, the times and the stages add the rest. Among them:

| | Integration | What the cards show |
|:---:|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/google_health.png" alt="Google Health" width="16"> | [Google Health](https://www.home-assistant.io/integrations/google_health/) (built in) | Fitbit, Pixel Watch and others: duration, start, end and stages |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/withings.png" alt="Withings" width="16"> | [Withings](https://www.home-assistant.io/integrations/withings/) (built in) | Sleep Analyzer and watches: duration, stages, in bed |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/sleepiq.png" alt="SleepIQ" width="16"> | [SleepIQ](https://www.home-assistant.io/integrations/sleepiq/) (built in) | Sleep Number beds: duration, bedtime and wake-up |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/oura.png" alt="Oura" width="16"> | [Oura](https://github.com/louispires/Oura-Home-Assistant-Integration) (custom) | Oura rings: duration, bedtime, wake-up and stages |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/images/garmin.png" alt="Garmin" width="16"> | [Garmin Connect](https://github.com/cyberjunky/home-assistant-garmin_connect) (custom) | Garmin watches: duration of the last night |

## Prerequisites

- Home Assistant 2024.8 or later
- For each person, a sensor with the duration of the last night (`h`, `min` or `s`), kept by the recorder's long-term statistics (`state_class`) for the past nights

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-sleep-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-sleep-card` — Type: **Dashboard**
3. Open **Sleep Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you: `/local/community/ha-sleep-card/ha-sleep-card.js`.

### Manual

1. Download `ha-sleep-card.js` and the `ha-sleep-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-sleep-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/ha-sleep-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Every option not marked *YAML only* is in the visual editor. In YAML:

```yaml
# Everyone found by their tracker
type: custom:sleep-card

# Names and goals of your own
type: custom:sleep-card
people:
  - name: Alex
    duration: sensor.alex_time_asleep
    goal: "7:30"
    source: Watch
  - name: Sam
    duration: sensor.sam_total_sleep_duration
    bedtime: sensor.sam_bedtime_start
    wake: sensor.sam_bedtime_end
    goal: 8

# Everyone's night on a phone dashboard
type: custom:sleep-mini-card
```

| Option | Type | Default | Description |
|---|---|---|---|
| `people` | list | a person per tracker | Both, YAML only: each person's sensors and goal ([below](#people)); the sensors left out are looked for on the same device |
| `goal` | number or string | `8` | Both: the goal per night, in hours (`7.5`) or as `7:30` |
| `title` | string | `Sleep` | Card title |
| `show_title` | boolean | `true` | Both: show the title |
| `show_subtitle` | boolean | `true` | Both: the line under the title |
| `show_week` | boolean | `true` | Both: the last seven nights |
| `week_stages` | boolean | `false` | Both: the bars of the week split into their stages (deep, REM, light, awake); a tap on a night gives the time of each |
| `show_stages` | boolean | `true` | Both: the sleep stages |
| `stages_open` | boolean | `false` | Both: the *Sleep stages* section is open at first |
| `show_trend` | boolean | `true` | Both: the trend over eight weeks |
| `navigation_path` | string | | Both: a tap on the header opens this dashboard path |
| `illustration` | boolean | `true` | Both: the illustrated header (`false`: the classic header) |
| `illustration_theme` | string | `auto` | Both: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `animations` | boolean | `true` | Both: the « z » rising from the bed. `false` stops everything that moves in this card, its transitions too |
| `zoom` | boolean | `true` | Mini card: the zoom button |
| `language` | string | Home Assistant's | Advanced: one of the [languages](#translations) |

### People

| Option | Default | Description |
|---|---|---|
| `duration` | required | The time slept, in `h`, `min` or `s` |
| `name` | the device's name | The person's name |
| `goal` | the card's `goal` | Their goal per night: `7.5` or `"7:30"` |
| `source` |  | The tracker, shown under the name: *Watch* |
| `bedtime`, `wake` | same device | When they went to bed and woke up (sensors with `device_class: timestamp`): the week's bars, the regularity and the weekend shift |
| `deep`, `rem`, `light`, `awake` | same device | The duration of each stage: *Sleep stages* |
| `asleep` | same device | A binary sensor on while they sleep: the status *Asleep* |

### Status

| Status | When |
|---|---|
| Rested | Last night reached at least 90 % of the goal, for everyone who has data |
| Short | A last night is under 90 % of its goal |
| Irregular | With one person on the card: rested, but bedtimes vary by 30 minutes or more over the week |
| Asleep | Asleep now (with several people, when nobody else has a night to show) |
| No data | No tracker has synced a night |

## Screenshots

| Everyone | One person | Asleep |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-family.png" alt="Everyone" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-one.png" alt="One person" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-asleep.png" alt="Asleep" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-family-dark.png" alt="Everyone, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-one-dark.png" alt="One person, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-asleep-dark.png" alt="Asleep, dark" width="400"> |

| Bedtimes | Sleep stages and trend | Narrow |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-beds.png" alt="Bedtimes" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-stages.png" alt="Sleep stages and trend" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-narrow.png" alt="Narrow" width="300"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-beds-dark.png" alt="Bedtimes, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-stages-dark.png" alt="Sleep stages and trend, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-narrow-dark.png" alt="Narrow, dark" width="300"> |

| Stages in the week's bars, a night tapped | Stages in everyone's week |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-week-stages.png" alt="Stages in the week" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-family-stages.png" alt="Stages in everyone's week" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-week-stages-dark.png" alt="Stages in the week, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-family-stages-dark.png" alt="Stages in everyone's week, dark" width="400"> |

### Animations

**Asleep**: with a dark theme someone sleeps in the bed, and a « z » rises every second and a half (still with `animations: false`, or when the system asks for reduced motion). By day nothing moves.

| Night |
|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-zzz.gif" alt="Night" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-zzz-dark.gif" alt="Night, dark" width="400"> |

### Sleep mini

| Everyone | One person | Zoomed in |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-family.png" alt="Everyone" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-one.png" alt="One person" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-zoom.png" alt="Zoomed in" width="320"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-family-dark.png" alt="Everyone, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-one-dark.png" alt="One person, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-sleep-card/main/screenshots/sleep-mini-zoom-dark.png" alt="Zoomed in, dark" width="320"> |

## How it works

- **People**: `people` of the config, else a person per device with a sleep duration; the other sensors are recognised by their name (bedtime, wake-up, deep, REM, light, awake, in bed)
- **A night** belongs to the day it ends on. The last one is the sensor's value once it has changed today; before noon, a tracker that has not synced yet still shows the night before. A day that only repeats the value of the day before, without a bedtime, is not a night
- **Short**: under 90 % of the person's goal. **Irregular**: bedtimes that vary by 30 minutes or more (standard deviation over the week)
- **Past nights**: the hourly statistics of the duration over eight weeks (`recorder/statistics_during_period`) and nine days of history for the bedtimes and wake-ups (`history/history_during_period`), fetched at first and every 15 minutes
- **Stages of the week** (`week_stages`): eight days of the same hourly statistics for the stage sensors, which need long-term statistics (`state_class: measurement`); a night without them keeps its plain bar. A tracker gives how long each stage lasted, not when: they are drawn one after the other, deepest first. The time awake counts in the bar, not towards the goal
- **Weekend shift**: the average bedtime of Friday and Saturday evenings against the others, shown from 45 minutes on
- The card shows what the trackers record; it gives no medical advice

## Development

```bash
npm install
npm run build        # stamps the version of package.json into dist/ha-sleep-card.js
npm run check        # builds and checks the bundle (run in CI)
npm test             # unit tests
npm run screenshots  # renders the cards with a mock home into screenshots/ (and the GIFs, needs ffmpeg)
```

The source is split into ES modules under `src/shared/` (entry `src/shared/index.js`) and the card in `src/sleep-card.js`; `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs them from. The screenshots are rendered by the **Screenshots** workflow on each pull request and committed to its branch by the screenshots bot.

### Releasing

1. Bump `version` in `package.json` and run `npm install` so that `package-lock.json` follows
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-sleep-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `ha-sleep-card.js` and its translation files

## Translations

The card's texts follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-sleep-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
