Jellyfin+ (Weboberfläche)
=========================

Fork von https://github.com/jellyfin/jellyfin-web, Basis 12.4
Branch: jellyfin-plus (master bleibt eine Kopie des Originals)
Gehört zum Server dkreye/jellyfin. Mit einem normalen Jellyfin-Server
bleiben die neuen Filter und Menüpunkte ohne Wirkung.


INSTALLATION
------------

Eine eigene Installation ist nicht nötig: Die Oberfläche steckt im Image
des Servers.

  ghcr.io/dkreye/jellyfin:12.4-plus

Einrichtung und Konfiguration: README-DIETMAR.txt in dkreye/jellyfin.
Eigene Konfigurationswerte hat die Oberfläche nicht.

Änderungen übernehmen:
1. Auf den Branch jellyfin-plus pushen.
2. In dkreye/jellyfin den Workflow "Jellyfin+" auf dem Branch
   jellyfin-plus starten. Er baut Oberfläche und Image.
3. docker compose pull && docker compose up -d

Lokal prüfen:

  npm ci
  npm run build:check
  npm test


ANPASSUNGEN IM FORK
-------------------

Filter in Film- und Serienbibliotheken
- Zugeordnet / Nicht zugeordnet
- Duplikate: Titel mit mehreren Versionen
- Auflösung: 480, 576, 720, 1080, 2160 statt SD, HD und 4K
- Dynamikumfang: SDR, HDR10, HDR10+, HLG, Dolby Vision
- Edition: mit, ohne, Freitext
- Studios: mit, ohne, Freitext statt Werteliste
- Markierungen: Freitext statt Werteliste
- Beschreibung: Freitext
- Auflösung, Dynamikumfang, Edition und Beschreibung sind eigene
  Abschnitte. In der Musik bleiben bei Interpreten die alten Listen.

Mehrteilige Videos
- Fortsetzen startet in dem Teil, in dem die Wiedergabe endete. Der
  Server rechnet mit der Laufzeit aller Teile.

Zuordnung (Fix)
- "Zuordnung aufheben" neben "Identifizieren", auch für mehrere
  ausgewählte Einträge.
- Lehnt der Server Identifizieren, Aufheben oder Bearbeiten ab, steht der
  Grund in einer Meldung. Der Dialog bleibt offen.
- Der Dialog "Identifizieren" ist mit Name und Jahr aus dem Dateinamen
  vorbelegt, bei Serien aus dem Ordner.

Bibliotheks-Einstellungen
- Neues Feld "Sammlungen erst ab dieser Anzahl von Titeln anlegen".

Kleinigkeiten
- <plot> heißt beim Bearbeiten "Beschreibung", wie der Filter.
- Beim Löschen von Sammlungen steht kein Hinweis auf Dateien mehr.
- Eine leere Antwort des Servers zu den Plugins wird nicht mehr
  gespeichert. Sie ließ das Dashboard abstürzen.
