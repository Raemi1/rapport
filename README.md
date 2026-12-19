# Rapport

**Rapport** ist eine App für Handwerker und Monteure, die Arbeitszeit, Fahrten, Material und offene Arbeiten pro Kunde festhält. Am Ende der Woche entsteht daraus der Kundenrapport als PDF, den der Kunde direkt auf dem Handy unterschreiben kann.

Die App läuft **ohne Internet** direkt auf dem Handy. Es gibt **keinen Server, kein Konto und keine Werbung**. Die Daten bleiben auf dem Handy der Person, die sie erfasst.

Sprache: Deutsch (Schweiz). Aktuelle Version: **v68** (Dezember 2026).

## Für wen?

Für kleine Betriebe, deren Mitarbeitende unterwegs bei Kunden arbeiten und am Ende der Woche einen Rapport pro Kunde brauchen. Die App ist so einfach wie möglich gehalten: wenige Knöpfe, kurze Texte, grosse Tasten für unterwegs.

## Was kann die App?

**Zeit erfassen («Jetzt»)**
- Tätigkeit mit einem Tipp starten: Arbeit, Fahrt, Zusatzarbeit oder Pause. Ein weiterer Tipp beendet sie.
- Fahrten mit Kilometern, auf Wunsch mit Anhänger. Rückfahrt in einem Schritt.
- Zeiten, die vergessen wurden, lassen sich nachtragen. Lücken im Tag zeigt die App an. Ein Tipp darauf führt direkt zum Nachtragen.
- Interne Arbeit (z. B. Lager) wird getrennt von Kundenarbeit geführt.

**Woche kontrollieren («Woche»)**
- Alle Tage der Woche mit Zeitleiste, Totalen und Farben pro Kunde.
- Die App warnt bei Überschneidungen und offenen Punkten.
- Fahrten eines Tages lassen sich gleichmässig auf die besuchten Kunden verteilen.
- Prüfliste «Tag abschliessen».

**Kunden und Rapporte («Kunden»)**
- Pro Kunde und Woche: ausgeführte Arbeiten, Material und Pendenzen als kurze Stichworte.
- Pendenzen bleiben auf dem Rapport, bis sie erledigt sind.
- Texte lassen sich über die Tastatur des Handys diktieren. Die App kürzt sie (z. B. «zwei Stück» wird «2 Stk.»).
- Weitere Arbeiter lassen sich beim Kunden eintragen, wenn man zu zweit unterwegs ist. Es gibt dann nur einen Rapport.
- Rapport pro Kunde als **PDF in Farbe** oder alle Kunden auf einmal. Dazu eine **Wochenübersicht** für den Arbeiter selbst.
- **Nachlieferung**: Rapport nur für einzelne gewählte Tage.
- **Rapport als Text** zum Kopieren und Weitergeben.

**Unterschrift**
- Der Kunde unterschreibt mit dem Finger, für einen Tag oder für die ganze Woche auf einmal.
- Danach ist der Rapport **fest**: Zeiten und Stichworte lassen sich nicht mehr ändern, ausser die Unterschrift wird aufgehoben.
- Der Arbeiter hinterlegt seine eigene Unterschrift einmal.

**Einstellungen und Sicherung («⚙»)**
- Eigener Name, Logo, Kundenliste, Archiv.
- **Sicherung** der Daten: teilen, als Datei oder als Text. Wiederherstellen ist jederzeit möglich.
- Anzeige des belegten Speichers. Die App erinnert, wenn länger nicht gesichert wurde.

**Weiteres**
- Zeiten werden auf Viertelstunden gerundet. Die Regeln stehen als Fussnote auf jedem Rapport.
- Kurze Hilfetexte («?») bei den wichtigsten Stellen und eine kurze Einführung beim ersten Start.
- Heller und dunkler Modus.
- Installierbar wie eine normale App, startet auch ohne Empfang.

## So wird sie benutzt

1. Beim ersten Start den eigenen Namen und den ersten Kunden eintragen.
2. Bei der Arbeit: Kunde wählen, Tätigkeit starten, am Ende stoppen.
3. Unterwegs oder am Abend: Stichworte zu Arbeiten, Material und Pendenzen erfassen (Tab «Kunden»).
4. Am Ende der Woche: Tab «Woche» kontrollieren, Rapport erstellen, vom Kunden unterschreiben lassen.
5. Regelmässig unter ⚙ eine **Sicherung** machen.

## Installieren

Die Adresse der App erhalten Mitarbeitende vom Betrieb. Die App wird im Browser geöffnet und lässt sich danach auf dem Startbildschirm ablegen:

- **Android (Chrome):** Menü ⋮ → «App installieren» oder «Zum Startbildschirm hinzufügen».
- **iPhone (Safari):** Teilen-Symbol → «Zum Home-Bildschirm».

Voraussetzung ist ein aktueller Browser (Chrome auf Android, Safari auf dem iPhone). Neue Versionen meldet die App selbst («Neue Version verfügbar»). Die Daten bleiben beim Aktualisieren erhalten.

## Datenschutz und Sicherheit

- **Alle Daten liegen nur auf dem eigenen Handy**, im Speicher des Browsers. Es gibt keinen Server, auf dem etwas gespeichert wird.
- **Keine Konten, keine Cookies, keine Statistik, keine Werbung.** Die App sendet keine Daten ins Internet.
- Der Browser holt nur die App selbst und neue Versionen von der Adresse, unter der sie bereitgestellt wird (GitHub Pages). Dabei sieht der Anbieter wie bei jeder Webseite die Anfrage, zum Beispiel die IP-Adresse. Daten aus der App sind nicht Teil davon.
- Daten verlassen das Handy nur, wenn die Person sie **selbst** teilt, speichert oder druckt (PDF, Sicherung, Text).
- Jedes Handy hat seine **eigenen** Daten. Mehrere Personen oder Geräte werden nicht automatisch abgeglichen.
- Die **Sicherung** enthält alle Daten, auch die Unterschriften der Kunden. Sie gehört an einen privaten Ort und nicht in öffentliche Ordner oder Chats.
- Wer das Handy entsperren kann, kann die App öffnen. Darum gehört das Handy unter eine Bildschirmsperre.
- Löscht man die Browser-Daten oder die App, sind die Daten weg. Ohne Sicherung gibt es keine Wiederherstellung.
- In diesem Repository liegen **keine Kundendaten, keine Namen, keine Adressen und keine Sicherungen**, nur die fertige App.

## Hinweise zur Nutzung

- Die Unterschrift auf dem Handy ist eine **einfache** elektronische Unterschrift (Zeichnung mit Zeitpunkt). Sie ist keine qualifizierte elektronische Signatur im Sinn des Gesetzes.
- Zeiten und Kilometer sollten vor der Rechnungsstellung geprüft werden. Die App rundet auf Viertelstunden und weist dies auf dem Rapport aus.
- Die App ist für den Einsatz im eigenen Betrieb gedacht.

## Aus diesen Dateien besteht die App

Die fertige App besteht aus sieben Dateien:

| Datei | Wofür |
| --- | --- |
| `index.html` | Die App selbst |
| `sw.js` | Sorgt dafür, dass die App ohne Internet startet und neue Versionen erkannt werden |
| `manifest.webmanifest` | Angaben für die Installation (Name, Farben, Symbole) |
| `icon-192.png`, `icon-512.png` | Symbol der App (Android, Installation) |
| `icon-maskable-512.png` | Symbol für runde und abgerundete Ausschnitte (Android) |
| `apple-touch-icon.png` | Symbol für den Home-Bildschirm des iPhones |

## Rechte

Alle Rechte liegen beim Autor. Es wird keine Lizenz zur Weitergabe oder Veränderung erteilt. Die App wird ohne Gewähr zur Verfügung gestellt.
