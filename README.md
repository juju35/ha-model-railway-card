# ha-model-railway-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-model-railway-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-model-railway-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-model-railway-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-model-railway-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-model-railway-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-model-railway-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-model-railway-card)](https://github.com/juju35/ha-model-railway-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-model-railway-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/images/icon.svg" alt="Model Railway Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-model-railway-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Show occupied sections on a track plan and control points and signals through JMRI over MQTT.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-model-railway-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Model Railway | `custom:model-railway-card` | The illustrated header, then one of three layouts: `plan`, `blocks`, `turnouts` |
| Model Railway Mini | `custom:model-railway-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Turnouts through JMRI over MQTT**, or through the switches of Home Assistant
- **The order is shown at once**, then the state of the sensor: after 5 s without an answer, the card shows the real state again
- The illustrated header shows the train while a block is occupied, and a lever for each of the first three turnouts
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- No external dependency: the scenes and the icons are drawn in SVG

### Model Railway

- **Track plan (`plan`)**: The blocks on the line, and the turnouts to throw.
- **Blocks (`blocks`)**: Free or occupied, with the train.
- **Turnouts (`turnouts`)**: Closed or thrown, one tap to change.

### Model Railway Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| [MQTT](https://www.home-assistant.io/integrations/mqtt/) with [JMRI](https://www.jmri.org/) | Orders of the turnouts, `THROWN` or `CLOSED`, and the blocks and turnouts you declare as entities |
| Any `switch` or `input_boolean` | A turnout: `on` is thrown |
| Any `binary_sensor` or `sensor` | A block: `on`, `occupied` or `ACTIVE` (the sensors of JMRI) when a train is there, `off`, `clear`, `free` or `INACTIVE` when it is free, with the train in a `train` attribute |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- For JMRI, the [MQTT](https://www.home-assistant.io/integrations/mqtt/) integration on the same broker. By default, Home Assistant lets only administrators publish on MQTT from a dashboard: the other users see the plan but cannot throw a turnout that goes through MQTT.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-model-railway-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Go to **Settings → Marketplace → Add from link**
2. Paste `https://github.com/juju35/ha-model-railway-card`
3. Select **Dashboard** and click **Add**
4. Click **Install** (resource URL: `/local/community/ha-model-railway-card/model-railway-card.js`)

### Manual

1. Download `model-railway-card.js` and the `model-railway-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-model-railway-card/releases/latest)
2. Copy them all to `/config/www/`
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add `/local/model-railway-card.js` as **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:model-railway-card
```

### Full example

```yaml
type: custom:model-railway-card
layout: plan
blocks:
  - entity_id: binary_sensor.viaduct
    name: Viaduct
    train: TGV 44
  - entity_id: binary_sensor.yard
    name: Yard
turnouts:
  - id: LT3
    name: East Junction
    entity_id: sensor.turnout_lt3
  - id: LT4
    name: Depot Spur
    entity_id: switch.depot_spur
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Model Railway` | Title of the card |
| `layout` | both | `plan` | `plan`, `blocks` or `turnouts` |
| `mqtt_prefix` | both | `/trains/track/turnout` | Topic of the turnouts, without the last `/`; the id of the turnout is added to it |
| `blocks` | both | — | **YAML only.** The blocks (see below) |
| `turnouts` | both | — | **YAML only.** The turnouts (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The train of the header runs, stops at the station and leaves again while a block is occupied. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a block (`blocks`)

| Key | Default | Description |
|---|---|---|
| `entity_id` | — | The sensor of the block |
| `name` | that of the entity | Name |
| `train` | — | Train on it, when the sensor does not say |
| `occupied` | `false` | State written by hand, without an entity |

### Keys of a turnout (`turnouts`)

| Key | Default | Description |
|---|---|---|
| `id` | the entity | System name in JMRI, such as `LT3`; the end of the topic |
| `entity_id` | — | Its state. A `switch` or an `input_boolean` is also thrown by Home Assistant, unless there is a `topic` or an `mqtt_prefix` |
| `name` | that of the entity | Name |
| `topic` | `mqtt_prefix`/`id` | Its own topic |
| `state` | `CLOSED` | State written by hand, without an entity |

## Screenshots

### Animations

While a block is occupied, the train runs and stops at the station:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/train.gif" alt="while a block is occupied, the train runs and stops at the station, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/train-dark.gif" alt="while a block is occupied, the train runs and stops at the station, dark" width="380"> |

### Model Railway

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/plan.png" alt="Model Railway, track plan, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/plan-dark.png" alt="Model Railway, track plan, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/blocks.png" alt="Model Railway, blocks, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/blocks-dark.png" alt="Model Railway, blocks, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/turnouts.png" alt="Model Railway, turnouts, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/turnouts-dark.png" alt="Model Railway, turnouts, dark" width="380"> |

### Model Railway Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/mini.png" alt="Model Railway Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/mini-dark.png" alt="Model Railway Mini, dark" width="380"> |

## How it works

Throwing a turnout publishes `THROWN` or `CLOSED` on its topic, or turns its switch on or off. An entity that does not answer is shown as such, never as clear or closed. Without an entity, the card can only show the last order sent from this screen.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-model-railway-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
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

[MIT](https://github.com/juju35/ha-model-railway-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
