# Puiko Ultimat · Home Assistant

[Français](docs/v09/FR.md) · [English](#install-or-update) · [Español](docs/v09/ES.md) · [Deutsch](docs/v09/DE.md)

**[Download Puiko Ultimat 1.0.2](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.2.zip)** · [Release notes](CHANGELOG.md) · [SHA-256](SHA256SUMS) · [Report a bug](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new)

**1.0.2 improves first-load rendering and adds an in-card landscape wardrobe.** After updating, change the existing dashboard resource to `/puiko-ultimat-assets/pikoultimateha.js?v=102` and reload the kiosk.

A dinosaur, kitten or capybara shares your dashboard. When the coffee machine starts, your companion takes a coffee break. When the vacuum starts cleaning, Puiko shows you what’s happening. You choose which devices to connect. You can also start without any sensors.

<p align="center">
  <img src="docs/v09/rain.png" width="31%" alt="Puiko in light rain with a cheerful forecast panel">
  <img src="docs/v09/shopping.png" width="31%" alt="A shopping trip triggered by a zone change">
  <img src="docs/v09/outfit.png" width="31%" alt="Custom outfit and companion">
</p>

| What you want to do | Where to start |
|---|---|
| See a sensor reading or get an alert | [Thresholds, timing and messages](docs/v09/RULES.md) |
| Animate your pet | [61 animation previews](docs/v08/galerie.md) · [Seven examples](exemples/README.md) |
| Add controls beside the pet | [Buttons and full screen](docs/v09/BUTTONS.md) · [Five example buttons](docs/v09/buttons.yaml) |
| Import or share a configuration | [YAML reference](docs/v08/README.md) · [Complete example](docs/v08/maison.yaml) · [AI editing instructions](docs/v08/AI-GUIDE.md) |
| Send a message from an automation | [Message action](docs/guides/messages.md) · [Node-RED example](Puiko-Node-RED.json) |

## A complete household setup

[Explore the example](exemples/maison.md) · [Download the YAML](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/exemples/maison.yaml)

One fridge contact can trigger a random snack or drink when opened and a separate alert after 60 seconds. This anonymized configuration includes **26 reactions, 16 alerts and 5 dashboard buttons**. Start with one rule or adapt the entire file. Export your settings before a full import.

## Install or update

Back up Home Assistant first. Keep the existing Puiko Ultimat integration when upgrading. A YAML export saves settings only. Your full Home Assistant backup also protects your pet’s progress. PikoLife Classic is a separate project.

**Home Assistant OS with Terminal & SSH** · [Review the installer](install-1.0.2.sh), then run the following command from the Home Assistant terminal.

```bash
curl -fsSL https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/install-1.0.2.sh -o /tmp/puiko-102.sh && sh /tmp/puiko-102.sh
```

The installer verifies the archive, preserves the existing component directory and checks your configuration. If the final check fails, it restores the previous files. It does not restart Home Assistant. After a successful check, run `ha core restart` when a short interruption is convenient.

**Manual installation** · Extract the [1.0.2 ZIP](downloads/Puiko-Ultimat-1.0.2.zip). Copy `custom_components/pikoultimateha` into your configuration folder, replacing the component files. Check that `/config/custom_components/pikoultimateha/manifest.json` exists. Validate your configuration and restart Home Assistant.

**After restarting**

1. On a new installation, open **Settings → Devices & services → Add integration** and search for **Puiko Ultimat**. Skip this step when updating.
2. Refresh the browser. Open **Puiko · Réglages → Vie du jeu** as an administrator. Choose your pet’s name and language, then click **Enregistrer**. All dashboards share the same pet. Some advanced settings are in French.
3. Open **Puiko Ultimat** to play. In Developer Tools → States, check the Puiko sensor’s `puiko_version` attribute for `1.0.2`.
4. If you have a separate dashboard card, edit the existing resource as shown below. The built-in sidebar needs no extra resource.

## Optional dashboard card

In dashboard resources, add the JavaScript module below once. Update the existing URL if you already have the card. Refresh the browser.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=102
```

Add a manual card using **My card**. If your entity has the default name, this works directly.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

For a wide touchscreen card, add `layout: landscape` and optionally `height: 360px`. The wardrobe and gifts temporarily replace the care meters; the companion stays visible. Return with the back button or after two minutes without interaction.

## Five buttons, one companion

<img src="docs/v09/round.png" width="380" alt="Example layout with a separate Stop button">

Choose a side and 4, 5, 8 or 10 slots in **My card**. Pick a name, icon, colors, feedback entity and independent tap, hold and double-tap actions. Use **⛶** in the sidebar for full screen. A single-card panel view also supports `fit_screen: true`.

The screenshot shows a separate Stop button. The [current example](docs/v09/buttons.yaml) combines open, stop and close on one button and uses the fifth slot for the vacuum. Replace the sample entities before importing. Dashboard controls in the settings preview are disabled. The live dashboard sends real commands with the current user’s permissions.

## Let your home tell a story

Choose **Reactions → Add reaction → Water → Coffee**. Select your coffee machine’s power sensor. Pick a threshold above standby, test the animation, then save. **Alerts** show information alongside the current animation. The first matching display rule in each list wins. Optional tile actions can operate real devices. Review their targets before importing anyone else’s settings.

[61 animation previews](docs/v08/galerie.md) · [YAML examples](docs/v08/README.md) · [Complete settings example](docs/v08/maison.yaml) · [Node-RED flow](Puiko-Node-RED.json) · [AI editing instructions](docs/v08/AI-GUIDE.md)

## Choose how to play

Open **Game life → Progression pace** and save. New installations start at ×5. Upgrades keep your previous selection. Each multiplier stretches the same calendar. A gift on day 10 arrives after 50 days at ×5.

| Mode | First growth change | Last delivery |
|---|---:|---:|
| ×1 Fast | 7 days | 365 days |
| ×5 Normal | 35 days | 1,825 days |
| ×10 Slow | 70 days | 3,650 days |


The collection includes 6 starter items and **308 gifts** across 284 delivery dates. The 154 additions include 10 new 3D hats, 12 outfits, 12 landscape palettes, 20 animated toy icons and 100 color variants of accessories and friends. The original delivery dates are unchanged. Earlier gifts you missed are queued automatically. Free mode keeps a separate outfit and leaves the underlying clock running.

<img src="docs/v09/wardrobe.png" width="300" alt="Nine categories in the English wardrobe"> <img src="docs/v09/outfit.png" width="300" alt="Dinosaur with an octopus hat, glasses and a magic wand">

The selected plant grows for up to 30 active days. Places change the landscape colors. Toys appear during the Play reaction as animated icons. Standalone PikoLife mini-games are not included.

## Daily life

* Tap ☰ in the corner to change headwear, glasses, backpacks, neckwear, companions, outfits, plants, places and toys. Only unlocked items appear. Select the first tile to remove an item.
* Open the gift icon and wear or store each delivery. Six starter items and 308 gifts include 20 outfits. The sailor outfit arrives immediately.
* On first launch, go to **Puiko · Réglages → Vie du jeu → Langue**, choose a language and click **Enregistrer**. English, French, Spanish and German are available. The pet settings, wardrobe and gift controls support these languages. The rule, alert, tile and YAML editors are localized too. Some technical errors and earlier saved messages may still appear in French. Your own messages stay as written.
* The 53 stages follow the selected pace. Switching speeds affects future progress only. Your pet stays with you indefinitely.
* Choose **Pause at current stage** or **Set a fixed age** in Game life. Enabling growth resumes the saved stage. Gifts keep arriving during a pause.
* Level and XP live in settings. Each of the first two different needs cared for per UTC day earns 5 XP. Every 10 XP adds a level.

## Troubleshooting and removal

* If the sidebar works but your card is missing, check the module URL, reload without cache and copy the actual entity ID from **My card**.
* Before removing the integration, take a full backup. A YAML export includes configuration only. Removing the integration deletes the shared progress and settings history. Remove dashboard cards and their module, remove the integration, then remove only its component directory and restart. Restore a full backup to roll back.
* [Test coverage and limitations](docs/projet/README.md) · [Installation et dépannage en français](docs/v09/FR.md) · [Source code](custom_components/pikoultimateha/) · [Three.js license](THREE-LICENSE.txt)

Please remove private device IDs, addresses and personal details before posting a [bug report or feature request](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new).
