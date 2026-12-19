# Puiko Ultimat for Home Assistant

[Guide français](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/FR.md) · [English guide](https://github.com/Inter-Raptor/PikoUltimateHA/tree/test-0.9.9#start-here) · [Español](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/ES.md) · [Deutsch](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/DE.md)

Give your Home Assistant dashboard a dinosaur, kitten or capybara. Puiko can sip coffee when the coffee maker starts, sleep while your phone charges and show you a message when the laundry is done. Start with no sensors and add the connections you want.

**[Download Puiko Ultimat 0.9.9 beta for Home Assistant](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/downloads/Puiko-Ultimat-0.9.9-test.zip)** · [Installation et mise à jour en français](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/FR.md) · [Checksums](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/SHA256SUMS)

**0.9.9 · Cover cycle.** A single button can open, stop, close and stop a group of shutters. The new example also starts cleaning or sends the vacuum back to its dock. Existing configurations stay unchanged until you edit or import your buttons. The screenshot below shows the previous layout.

**0.9.8 display fix.** The sidebar view now uses the viewport height when the surrounding panel has no explicit height. This fixes a blank game view while keeping existing controls.

## Five controls and full screen

Click **⛶** in Puiko Ultimat to expand the game. In **My card**, select five slots on the right. Pick a round button, name, icon and colors for each state. Assign separate tap, hold and double-tap actions with optional confirmation. Combine AND and OR conditions to choose between two actions. Existing layouts are preserved until you replace them.

[Button guide in French](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/BUTTONS.md) · [Five-button YAML example](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/buttons.yaml)

<img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/round.png" width="500" alt="Five round buttons alongside Puiko">

<img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/outfit.png" width="325" alt="Puiko playing on a Home Assistant card"> <img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/wardrobe.png" width="325" alt="Nine categories of items in the wardrobe">

Each shop tile has a short name. Tap it for the full name and preview. Edit your pet’s name and language at the top of **Game life** and save. Use the links below settings to [suggest an idea](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new?title=%5BIdea%5D%20) or [report a bug](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new?title=%5BBug%5D%20). GitHub issues are public.

<img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/names.png" width="320" alt="Short names under outfit thumbnails">

**Advanced rules** · Open Advanced options in a reaction or alert. Detect state transitions, appliance cycles and group changes. Mix food and drinks with individual rewards, vary the messages, schedule quiet hours and acknowledge alerts. All options run locally. [French guide and YAML examples](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v09/RULES.md)

<img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/shopping.png" width="320" alt="Puiko pushing a shopping cart">

**Try outfits on your pet before you equip them.** Open a parcel or tap a wardrobe item. In **Game life**, see age and XP, pause growth, set a specific age, change the pace, unlock all items or pause new gifts. The shop is visible by default and the log starts hidden.

<img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/try-on.png" width="300" alt="Sailor outfit before equipping"> <img src="https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/docs/v09/life.png" width="300" alt="Game life controls in French">

## Install in four steps

1. Back up Home Assistant. Use the **0.9.9 ZIP linked above**. GitHub’s green Code button on this page downloads the older 0.6.0 source.
2. Extract the ZIP and copy the included `pikoultimateha` directory into `/config/custom_components/`. Check that `/config/custom_components/pikoultimateha/manifest.json` exists. When upgrading, replace the files and keep your integration entry.
3. Restart Home Assistant. On first install, go to **Settings → Devices & services → Add integration** and search for **Puiko Ultimat**.
4. Open **Puiko Ultimat** in the sidebar. To change the language, open **Puiko · Réglages → Animal → Langue** as an administrator and select **Enregistrer**.

**Upgrading from 0.8.0 or 0.9.8?** You can upgrade directly. If you have a separate dashboard card, change the existing JavaScript resource to `/puiko-ultimat-assets/pikoultimateha.js?v=099` and refresh the browser. The sidebar works without this extra step.

## What can I do?

| I want to… | Where to start |
|---|---|
| Dress my pet or open a gift | Tap ☰ or the gift icon on the card. Choose from 314 items, including color variants. |
| Pick a pace | In Game life, choose 1, 5 or 10 years, or unlock everything. New pets start at 5 years. |
| Connect an appliance | Open Reactions, pick an animation, choose a sensor and set a condition. [Browse 61 animations](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v08/galerie.md) |
| Show a warning or a reading | Use Alerts for a threshold, a message and a repeat interval. Alerts can appear during a reaction. |
| Send a message | Use the action `pikoultimateha.message` or [import the Node-RED flow](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/Puiko-Node-RED.json). |
| Put Puiko beside my other cards | Copy the card YAML from My card. Optional tiles can show values or control devices. [Dashboard instructions](https://github.com/Inter-Raptor/PikoUltimateHA/tree/test-0.9.9#optional-dashboard-card) |
| Edit or share my setup | [YAML guide](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v08/README.md) · [Example](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v08/maison.yaml) · [AI editing instructions](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/docs/v08/AI-GUIDE.md) |

One pet is shared across the home. A YAML export holds settings only. **Removing the integration deletes the shared progress.** Keep a full Home Assistant backup for recovery. Review imported device actions before saving. Puiko’s notifications are supplementary.

## Versions

The latest test build is [0.9.9](https://github.com/Inter-Raptor/PikoUltimateHA/tree/test-0.9.9). It adds advanced rules and a shopping cart animation. Tests use simulated Home Assistant data. Live validation of this build is pending.

[Previous 0.9.8 build](https://github.com/Inter-Raptor/PikoUltimateHA/tree/test-0.9.8) · [Older 0.6.0 guide and downloads](GUIDE-0.6.0-FR.md) · [PikoLife Classic, a separate game](https://github.com/Inter-Raptor/PikoLife) · [Three.js license](THREE-LICENSE.txt)
