# Changelog

## 1.1.1 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.0 - 2026-12-28

### Features
- **Stages in the week's bars** (`week_stages`): each night split into deep, REM, light and awake; tap a night for the time of each (#10).
- **Sleep stages open** (`stages_open`): the section is open at first (#10).

## 1.0.3 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- On the mini card, the status pill is placed with the zoom button counted in: it no longer changes place after a drawing.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.0.2 - 2026-12-27

### Performance
- The card is no longer written again when an update changes nothing it shows, such as a sensor's last decimals.

## 1.0.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.0.0 - 2026-12-22

### Features
- **Sleep Card** (`custom:sleep-card`): how everyone slept, illustrated. Each person's last night against **their own goal**, their last seven nights and how regular their bedtimes are.
- **A person's week**, opened with a tap: the nights from bedtime to wake-up over the usual hours, the averages, the weekend shift, the **sleep stages** and the **trend over eight weeks**.
- **Mixed brands** on one card: any sensor with a sleep duration; the bedtimes and stages of the same device are found by themselves.
- **Illustrated header**: a bedroom, the sun over the bed by day, someone asleep under the moon by night.
- **Sleep Mini Card** (`custom:sleep-mini-card`): the header and a figure per person, with a zoom to the full card.
- Visual editor for both cards, light and dark themes, 22 languages.
