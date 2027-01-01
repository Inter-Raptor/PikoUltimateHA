# Puiko Ultimat 1.0.3 · 1 January 2027

- Preserve the existing 60/40 panoramic design, weather header and `--puiko-wide-height` customization.
- On landscape cards, the wardrobe replaces the right-side care controls with nine large selectable items per page; the companion remains visible and the card does not resize.
- Includes the first-load recovery and two-minute inactivity timeout from 1.0.2. Update the existing card resource to `/puiko-ultimat-assets/pikoultimateha.js?v=103`.

# Puiko Ultimat 1.0.2 · 1 January 2027

- The 3D stage waits for valid dimensions, reports the first rendered frame and recovers after a WebGL context loss. If a visible card remains unready for 15 seconds, it retries only the stage once.
- Landscape cards (`layout: landscape`, optionally `height: 360px`) show Piko on the left and care meters on the right. The wardrobe and gifts replace those meters without resizing the card. Return manually or after two minutes without interaction.
- Existing square cards and saved pet progress remain compatible. Update the dashboard resource to `/puiko-ultimat-assets/pikoultimateha.js?v=102`.

# Puiko Ultimat 1.0.1 · 22 December 2026

Touch and pen actions now run on release. The following browser click is ignored to prevent duplicate commands. Dragging away still cancels the gesture. Mouse clicks, keyboard activation, double taps and long presses remain available.

Keep the existing Home Assistant integration and your YAML. Install the updated files, restart Home Assistant and edit the existing dashboard resource to `/puiko-ultimat-assets/pikoultimateha.js?v=101`. Reload each display. [Mise à jour en français](docs/guides/mise-a-jour.md)

# Puiko Ultimat 1.0.0 · 20 December 2026

First stable distribution of the Home Assistant integration. The main branch now includes the integration, dashboard card, settings panel, examples and installation package together.

## Upgrading from 0.9.x

Keep your integration entry. The current settings, including a fixed age or a confirmation on a button, stay in place. Update any separately installed dashboard resource to `/puiko-ultimat-assets/pikoultimateha.js?v=100`. The YAML schema stays at version 1. [Instructions in French](docs/v09/FR.md)

* **From 0.9.9** · In the five-button example, a stop request can interrupt a pending cover command. Stationary shutters reporting at least 95% count as open. Device and network latency still apply.
* **From 0.9.10** · The rain overlay is about 80% lighter. The 52 drops, splash effects and forecast triggers remain.
* **From 0.9.11** · The game keeps the same behavior. The distribution includes a versioned installer, archive verification and updated documentation.

## Coming from older versions

The integration includes optional dashboard controls, conditional actions, YAML import and export, reaction priorities, alerts, messages, the wardrobe and adjustable growth. Review the [configuration guide](docs/v08/README.md) before importing a full configuration. Old controls are not replaced with the example automatically.

[Previous 0.9.9 build](https://github.com/Inter-Raptor/PikoUltimateHA/tree/test-0.9.9) · [Legacy 0.6.0 archive](downloads/Puiko-Ultimat-0.6.0.zip)
