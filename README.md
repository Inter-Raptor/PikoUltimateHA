# Puiko Ultimat for Home Assistant

[Français](docs/v09/FR.md) · [Español](docs/v09/ES.md) · [Deutsch](docs/v09/DE.md) · [Stable branch](https://github.com/Inter-Raptor/PikoUltimateHA/tree/main)

A dinosaur, kitten or capybara lives on your Home Assistant dashboard. Let your coffee machine trigger a coffee break, put your pet to sleep while your phone charges, or display a message from Node-RED. All sensors are optional.

**[Download 0.9.0 beta for Home Assistant](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.0/downloads/Puiko-Ultimat-0.9.0-test.zip)**

<img src="docs/v09/puiko.png" width="370" alt="Puiko wearing the starter cap and sailor outfit on the Home Assistant card">

## What changes in 0.9

* Tap ☰ beside the log to change headwear, glasses, backpacks, neckwear, companions and outfits. Only unlocked items appear. Select the first tile to remove an item.
* Open the gift icon and wear or store each delivery. Three starter items and 105 gifts include eight outfits. The sailor outfit arrives immediately.
* Under **Animal → Language**, choose English, French, Spanish or German. The pet settings, wardrobe and gift controls support these languages. Some older administration screens and event text remain in French. Your own messages stay as written.
* Growth starts when the new version first initializes. Each of 53 stages starts 70 days after the previous one. Age stops at 3,650 days. Your pet stays with you indefinitely.
* Disable growth and set −1 to pause, or choose a display age in days. Enabling growth resumes the saved age. Gifts follow a separate clock. Classic timing is the default. Choose ten years to make ten gift days take 100 real days. Changing speed affects future time only.
* Level and XP live in settings. Each of the first two different needs cared for per UTC day earns 5 XP. Every 10 XP adds a level.

## Install or update

1. Back up Home Assistant. This beta replaces any existing Puiko Ultimat installation and leaves PikoLife separate.
2. Extract the ZIP. Copy the included pikoultimateha folder into /config/custom_components, replacing the previous component files. Keep the existing integration entry.
3. Restart Home Assistant. On first install only, add Puiko Ultimat under Settings → Devices & services. Open the sidebar settings and select your language.
4. For a personal dashboard, add or update the JavaScript module below once. Hard-refresh and copy the card YAML from My card.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=090
```

[French setup and YAML guide](docs/v09/FR.md) · [Existing rule and dashboard reference (0.8)](docs/v08/README.md) · [Checksums](SHA256SUMS)

Tested with standalone Python tests and simulated Home Assistant data in Chromium. A live installation still needs validation. Keep a backup for rollback.
