# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- A block or a turnout whose state is not understood is shown as unknown, no longer as clear or closed
- The sensors of JMRI are read: `ACTIVE` is occupied, `INACTIVE` is clear. Upper and lower case are the same

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: the train of the header runs, stops at the station and leaves again while a block is occupied.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Model Railway card (`custom:model-railway-card`)** with three layouts: track plan (`plan`), blocks (`blocks`), turnouts (`turnouts`).
- **Model Railway Mini card (`custom:model-railway-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Turnouts through JMRI over MQTT**, or through the switches of Home Assistant.
- **The order is shown at once**, then the state of the sensor: after 5 s without an answer, the card shows the real state again.
- The illustrated header shows the train while a block is occupied, and a lever for each of the first three turnouts.
- **Visual editor** for both cards, light and dark themes, 22 languages.
