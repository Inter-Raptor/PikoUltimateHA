# Puiko Ultimat for Home Assistant

[Français](docs/v09/FR.md) · [Español](docs/v09/ES.md) · [Deutsch](docs/v09/DE.md) · [YAML guide in French](docs/v08/README.md)

A dinosaur, kitten or capybara lives on your Home Assistant dashboard. Let your coffee machine trigger a coffee break, put your pet to sleep while your phone charges, or display a message from Node-RED. All sensors are optional.

**[Download 0.9.9 beta for Home Assistant](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/downloads/Puiko-Ultimat-0.9.9-test.zip)**

**0.9.9 · Cover cycle.** A single button can open, stop, close and stop a group of shutters. The new example also starts cleaning or sends the vacuum back to its dock. Existing configurations stay unchanged until you edit or import your buttons. The screenshot below shows the previous layout.

**0.9.8 display fix.** The sidebar view now uses the viewport height when the surrounding panel has no explicit height. This fixes a blank game view while keeping existing controls.

## Five controls and full screen

Click **⛶** in Puiko Ultimat to expand the game. In **My card**, select five slots on the right. Pick a round button, name, icon and colors for each state. Assign separate tap, hold and double-tap actions with optional confirmation. Combine AND and OR conditions to choose between two actions. Existing layouts are preserved until you replace them.

[Button guide in French](docs/v09/BUTTONS.md) · [Five-button YAML example](docs/v09/buttons.yaml)

<img src="docs/v09/round.png" width="500" alt="Five round buttons alongside Puiko">

<img src="docs/v09/puiko.png" width="370" alt="Puiko wearing the starter cap and sailor outfit on the Home Assistant card">

**Manual installation · Test build** · [Previous 0.9.8 ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.8/downloads/Puiko-Ultimat-0.9.8-test.zip) · [Checksums](https://github.com/Inter-Raptor/PikoUltimateHA/blob/test-0.9.9/SHA256SUMS)

## Start here

1. **Back up Home Assistant.** This build replaces an existing Puiko Ultimat integration. PikoLife Classic remains separate. Keep your existing integration entry when updating.
2. **Extract the release ZIP above.** Copy the included `custom_components/pikoultimateha` folder into your Home Assistant configuration directory. Check for `/config/custom_components/pikoultimateha/manifest.json`. Replace old component files when upgrading.
3. **Restart Home Assistant.** For a new installation, open Settings → Devices & services → Add integration. Search for **Puiko Ultimat**.
4. **Open Puiko Ultimat** in the sidebar. Use **Puiko · Réglages → Animal → Langue** as an administrator to choose English, then select **Enregistrer**. All screens share the same pet. Start without sensors and open your first gift.

**Updating from 0.9.8?** Keep the integration. For an existing dashboard card, change `?v=098` to `?v=099` on its JavaScript resource and hard-refresh after restarting. The sidebar needs no extra resource.

Each shop tile has a short name. Tap it for the full name and preview. Edit your pet’s name and language at the top of **Game life** and save. Use the links below settings to [suggest an idea](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new?title=%5BIdea%5D%20) or [report a bug](https://github.com/Inter-Raptor/PikoUltimateHA/issues/new?title=%5BBug%5D%20). GitHub issues are public.

<img src="docs/v09/names.png" width="320" alt="Short names under outfit thumbnails">

**Advanced rules** · Open Advanced options in a reaction or alert. Detect state transitions, appliance cycles and group changes. Mix food and drinks with individual rewards, vary the messages, schedule quiet hours and acknowledge alerts. All options run locally. [French guide and YAML examples](docs/v09/RULES.md)

<img src="docs/v09/shopping.png" width="320" alt="Puiko pushing a shopping cart">

**Try before you equip.** Open a parcel or select a wardrobe item to see it on your pet. Close to cancel. Store keeps a gift without wearing it. Under **Game life**, check age, stage, XP and opened gifts. Show or hide the shop and log separately. The log starts hidden. **Unlock everything** uses a separate outfit. Disable scheduled gifts to pause delivery and keep pending parcels for later.

<img src="docs/v09/try-on.png" width="310" alt="Sailor outfit preview"> <img src="docs/v09/life.png" width="310" alt="Game life settings in French">

Upgrading from 0.8.0? Go directly to 0.9.9. Your existing rules, meters and tiles carry over. Age and gifts start at the upgrade. Change the card resource from `?v=080` to `?v=099`.

## Optional dashboard card

In dashboard resources, add the JavaScript module below once. Update the existing URL if you already have the card. Refresh the browser.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=099
```

Add a manual card using **My card**. If your entity has the default name, this works directly.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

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

* Tap ☰ beside the log to change headwear, glasses, backpacks, neckwear, companions, outfits, plants, places and toys. Only unlocked items appear. Select the first tile to remove an item.
* Open the gift icon and wear or store each delivery. Six starter items and 308 gifts include 20 outfits. The sailor outfit arrives immediately.
* On first launch, go to **Puiko · Réglages → Animal → Langue**, choose a language and click **Enregistrer**. English, French, Spanish and German are available. The pet settings, wardrobe and gift controls support these languages. The rule, alert, tile and YAML editors are localized too. Some technical errors and earlier saved messages may still appear in French. Your own messages stay as written.
* The 53 stages follow the selected pace. Switching speeds affects future progress only. Your pet stays with you indefinitely.
* Choose **Pause at current stage** or **Set a fixed age** in Game life. Enabling growth resumes the saved stage. Gifts keep arriving during a pause.
* Level and XP live in settings. Each of the first two different needs cared for per UTC day earns 5 XP. Every 10 XP adds a level.

## Troubleshooting and removal

* If the sidebar works but your card is missing, check the module URL, reload without cache and copy the actual entity ID from **My card**.
* Before removing the integration, take a full backup. A YAML export includes configuration only. Removing the integration deletes the shared progress and settings history. Remove dashboard cards and their module, remove the integration, then remove only its component directory and restart. Restore a full backup to roll back.
* The 0.9.9 beta adds advanced rules and an animated shopping cart. Tests cover local logic and a simulated Home Assistant frontend. Validation on a live installation is still pending. Some technical messages remain in French.

[Code](custom_components/pikoultimateha/) · [Three.js license](THREE-LICENSE.txt)
