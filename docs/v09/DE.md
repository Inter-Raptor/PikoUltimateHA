# Puiko Ultimat 0.9.7 · Testversion

[Fünf Tasten, Aktionen und Vollbild (Französisch)](BUTTONS.md)

[ZIP herunterladen](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.7/downloads/Puiko-Ultimat-0.9.7-test.zip)

Erstelle eine Sicherung von Home Assistant. Entpacke die ZIP-Datei und ersetze den Ordner pikoultimateha in /config/custom_components. Behalte den Integrationseintrag und starte Home Assistant neu. Bei der Erstinstallation füge Puiko Ultimat unter Einstellungen → Geräte und Dienste hinzu. Aktualisiere das JavaScript-Modul für eigene Karten auf `/puiko-ultimat-assets/pikoultimateha.js?v=097` und lade die Seite neu.

Wähle unter Animal → Langue Deutsch und speichere mit Enregistrer. Teile der Verwaltung bleiben auf Französisch. Öffne das Geschenk und ziehe das Kostüm an oder lege es ab. Über ☰ kannst du Kleidung wechseln. Das erste Feld entfernt den jeweiligen Gegenstand.

Unter **Spielverlauf** wählst du ×5 (fünf Jahre), ×1 (ein Jahr) oder ×10 (zehn Jahre). Du kannst das Wachstum anhalten oder ein Alter festlegen. **Alles freischalten** gibt dir alle 314 Objekte mit einem separaten Outfit. Pausiere die Geschenke, um den Zeitplan anzuhalten. Vorhandene Pakete bleiben erhalten. Shop und Protokoll lassen sich getrennt einblenden. Das Protokoll ist standardmäßig ausgeblendet. Speichere deine Änderungen.

Öffne ein Geschenk oder tippe im Shop auf ein Kleidungsstück, um es vor dem Anlegen an Puiko zu sehen. [Vorschau](try-on.png)

Beim Update von 0.8.0 behalte den Integrationseintrag und ändere die Moduladresse von ?v=080 auf ?v=097. Die Sammlung beginnt beim Update. Du kannst die Karte einzeln entfernen. Beim Löschen der Integration geht der Fortschritt verloren. Erstelle vorher eine vollständige Sicherung.

Unter **Spielverlauf** kannst du Namen und Sprache ändern und speichern. Jedes Objekt trägt einen Kurznamen. Unten in den Einstellungen kannst du öffentlich auf GitHub eine Idee vorschlagen oder einen Fehler melden.

Öffne **Erweiterte Optionen** in einer Regel für Zustandswechsel, Gerätezyklen, Nachrichten und Zeitpläne. [YAML-Beispiele und französische Anleitung](RULES.md)
