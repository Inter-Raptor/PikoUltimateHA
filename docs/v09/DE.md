# Puiko Ultimat 0.9.3 · Testversion

[ZIP herunterladen](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.3/downloads/Puiko-Ultimat-0.9.3-test.zip)

Erstelle eine Sicherung von Home Assistant. Entpacke die ZIP-Datei und ersetze den Ordner pikoultimateha in /config/custom_components. Behalte den Integrationseintrag und starte Home Assistant neu. Bei der Erstinstallation füge Puiko Ultimat unter Einstellungen → Geräte und Dienste hinzu. Aktualisiere das JavaScript-Modul für eigene Karten auf `/puiko-ultimat-assets/pikoultimateha.js?v=093` und lade die Seite neu.

Wähle unter Animal → Langue Deutsch und speichere mit Enregistrer. Teile der Verwaltung bleiben auf Französisch. Öffne das Geschenk und ziehe das Kostüm an oder lege es ab. Über ☰ kannst du Kleidung wechseln. Das erste Feld entfernt den jeweiligen Gegenstand.

Unter **Tier → Fortschritt** wählst du ×5 (normal, fünf Jahre), ×1 (ein Jahr), ×10 (zehn Jahre) oder Frei. Speichere die Einstellung. Die 53 Phasen wechseln alle 35, 7 oder 70 Tage. Zu den sechs Startobjekten kommen 308 Geschenke, darunter 100 neue Farbvarianten. Im freien Modus stehen alle 314 Objekte zur Verfügung. Dein Outfit wird separat gespeichert und die Zeit läuft weiter. Im YAML unter puiko → animal gelten `gift_speed: 5` und `unlock_all: false`. Zum Pausieren schalte das Wachstum aus und wähle −1. Updates behalten das bisherige Tempo bei.

Beim Update von 0.8.0 behalte den Integrationseintrag und ändere die Moduladresse von ?v=080 auf ?v=093. Die Sammlung beginnt beim Update. Du kannst die Karte einzeln entfernen. Beim Löschen der Integration geht der Fortschritt verloren. Erstelle vorher eine vollständige Sicherung.
