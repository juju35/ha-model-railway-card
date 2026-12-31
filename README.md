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
| Model Railway | `custom:model-railway-card` | Full card with three layouts: `plan`, `blocks`, `turnouts` |
| Model Railway Mini | `custom:model-railway-mini-card` | Compact 90 px illustrated header with expandable zoom button |

## Features

- **Three layouts**: `plan`, `blocks`, `turnouts`
- **Mini card** (`custom:model-railway-mini-card`) with expandable `.zoom` toggle
- **Visual editor** for title, layout, illustration theme, and mini card behavior
- **90 px illustrated day/night SVG header** with light/dark theme support
- **22 languages** with English inline and 21 lazy-loaded translation bundles

## Prerequisites

- Home Assistant 2024.1.0 or newer and an MQTT broker connected to JMRI (optional for previewing).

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

```yaml
type: custom:model-railway-card
layout: plan # plan | blocks | turnouts
illustration: true
illustration_theme: auto # auto | day | night
```

## Screenshots

| Plan | Blocks | Turnouts | Mini |
| --- | --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/plan-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/plan.png" alt="Model Railway plan" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/blocks-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/blocks.png" alt="Model Railway blocks" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/turnouts-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/turnouts.png" alt="Model Railway turnouts" width="200"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/mini-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-model-railway-card/main/screenshots/mini.png" alt="Model Railway mini" width="200"></picture> |

## How it works

Block occupancy and turnout states are resolved from configured entities or YAML values. Clicking a turnout button publishes `CLOSED`/`THROWN` to your JMRI MQTT topic prefix. Only configured entities trigger redraws.

## Development

```bash
npm ci
npm run check
npm test
```

Screenshots are generated automatically by the **Screenshots** workflow via `npm run screenshots`.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`)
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
