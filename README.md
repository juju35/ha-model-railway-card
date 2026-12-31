# Model Railway Card (`ha-model-railway-card`)

Show occupied sections on a track plan and control points and signals through JMRI over MQTT.

## Features

- **Three layouts**: `plan` (default), `blocks`, and `turnouts`.
- **Mini card**: `custom:model-railway-mini-card` with expandable `.zoom` toggle.
- **Visual editor**: configure title, layout, JMRI MQTT topic prefix, and illustration theme.
- **22 languages**: built with English inline and 21 split lazy-loaded language bundles.

## Screenshots

| Track Plan | Blocks | Turnouts | Mini |
| --- | --- | --- | --- |
| ![Plan](screenshots/plan.png) | ![Blocks](screenshots/blocks.png) | ![Turnouts](screenshots/turnouts.png) | ![Mini](screenshots/mini.png) |
| ![Plan dark](screenshots/plan-dark.png) | ![Blocks dark](screenshots/blocks-dark.png) | ![Turnouts dark](screenshots/turnouts-dark.png) | ![Mini dark](screenshots/mini-dark.png) |

## Installation (HACS)

1. Add `https://github.com/juju35/ha-model-railway-card` as a custom Lovelace repository in HACS.
2. Install **Model Railway Card**.
3. Add `custom:model-railway-card` or `custom:model-railway-mini-card` to your dashboard.
