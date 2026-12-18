# Puiko Ultimat for Home Assistant

[Français](docs/v09/FR.md) · [Español](docs/v09/ES.md) · [Deutsch](docs/v09/DE.md) · [Stable branch](https://github.com/Inter-Raptor/PikoUltimateHA/tree/main)

A dinosaur, kitten or capybara lives on your Home Assistant dashboard. Let your coffee machine trigger a coffee break, put your pet to sleep while your phone charges, or display a message from Node-RED. All sensors are optional.

**[Download 0.9.2 beta for Home Assistant](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.2/downloads/Puiko-Ultimat-0.9.2-test.zip)**

<img src="docs/v09/puiko.png" width="370" alt="Puiko wearing the starter cap and sailor outfit on the Home Assistant card">

## Choose how to play

Open **Pet → Progression pace** and save. New installations start at ×5. Upgrades keep your previous selection. Each multiplier stretches the same calendar. A gift on day 10 arrives after 50 days at ×5.

| Mode | First growth change | Last delivery |
|---|---:|---:|
| ×1 Fast | 7 days | 365 days |
| ×5 Normal | 35 days | 1,825 days |
| ×10 Slow | 70 days | 3,650 days |
| Free | Previous pace | All 314 items available now |

The collection includes 6 starter items and **308 gifts** across 284 delivery dates. The 154 additions include 10 new 3D hats, 12 outfits, 12 landscape palettes, 20 animated toy icons and 100 color variants of accessories and friends. The original delivery dates are unchanged. Earlier gifts you missed are queued automatically. Free mode keeps a separate outfit and leaves the underlying clock running.

<img src="docs/v09/wardrobe.png" width="300" alt="Nine categories in the English wardrobe"> <img src="docs/v09/outfit.png" width="300" alt="Dinosaur with an octopus hat, glasses and a magic wand">

The selected plant grows for up to 30 active days. Places change the landscape colors. Toys appear during the Play reaction as animated icons. Standalone PikoLife mini-games are not included.

## What changes in 0.9

* Tap ☰ beside the log to change headwear, glasses, backpacks, neckwear, companions, outfits, plants, places and toys. Only unlocked items appear. Select the first tile to remove an item.
* Open the gift icon and wear or store each delivery. Six starter items and 308 gifts include 20 outfits. The sailor outfit arrives immediately.
* Under **Animal → Language**, choose English, French, Spanish or German. The pet settings, wardrobe and gift controls support these languages. The rule, alert, tile and YAML editors are localized too. Some technical errors and earlier saved messages may still appear in French. Your own messages stay as written.
* The 53 stages follow the selected pace. Switching speeds affects future progress only. Your pet stays with you indefinitely.
* Disable growth and set −1 to pause, or choose a display age in days. Enabling growth resumes the saved stage. Gifts keep arriving during a pause.
* Level and XP live in settings. Each of the first two different needs cared for per UTC day earns 5 XP. Every 10 XP adds a level.

## Install or update

1. Back up Home Assistant. This beta replaces any existing Puiko Ultimat installation and leaves PikoLife separate.
2. Extract the ZIP. Copy the included pikoultimateha folder into /config/custom_components, replacing the previous component files. Keep the existing integration entry.
3. Restart Home Assistant. On first install only, add Puiko Ultimat under Settings → Devices & services. Open the sidebar settings and select your language.
4. For a personal dashboard, add or update the JavaScript module below once. Hard-refresh and copy the card YAML from My card.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=092
```

[French setup and YAML guide](docs/v09/FR.md) · [Existing rule and dashboard reference (0.8)](docs/v08/README.md) · [Checksums](SHA256SUMS)

Tested with standalone Python tests and simulated Home Assistant data in Chromium. A live installation still needs validation. Keep a backup for rollback.
