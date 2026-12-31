/* ==========================================================================
   NetCraft Academy — PHASE 1: Das Fundament (Module 1 bis 4 · ~9 Stunden)
   Für absolute Einsteiger bis zum fundierten Verständnis der unteren Schichten
   ========================================================================== */

window.NETCRAFT_LESSONS = window.NETCRAFT_LESSONS || [];

window.NETCRAFT_LESSONS.push(
  /* ========================================================================
     MODUL 1: Was ist ein Netzwerk? Bits, Bytes, Bandbreite, Latenz & Pakete
     ======================================================================== */
  {
    id: 1,
    phase: "Phase 1: Das Fundament",
    title: "Was ist ein Netzwerk? Bits, Bytes, Bandbreite, Latenz & Pakete",
    shortTitle: "Bits, Bandbreite & Pakete",
    category: "Fundament",
    durationMin: 120,
    bannerImage: "assets/images/hero-network.jpg",
    summary: "Wir fangen wirklich bei Null an: Wie werden Fotos, Videos und Nachrichten zu Einsen und Nullen? Was ist der Unterschied zwischen Mbit/s und MB/s, Bandbreite und Latenz — und warum zerlegt das Internet jede Datei in winzige Pakete?",
    goals: [
      "Den Unterschied zwischen Bit (b) und Byte (B) sowie Mbit/s und MB/s sicher umrechnen",
      "Bandbreite, Durchsatz, Latenz (Ping) und Jitter anhand echter Beispiele unterscheiden",
      "Simplex, Half-Duplex und Full-Duplex verstehen",
      "Netzwerkarten (PAN, LAN, MAN, WAN) und Topologien (Stern, Mesh, Bus) einordnen",
      "Erklären, warum Paketvermittlung das Internet extrem ausfallsicher macht"
    ],
    sections: [
      {
        title: "1.1 Alles beginnt mit 0 und 1: Bits, Bytes & Geschwindigkeiten",
        html: `
          <p>Stell dir vor, du möchtest deinem Freund am anderen Ende der Welt ein Urlaubsfoto schicken. Dein Computer kennt aber weder „Sonnenuntergang“ noch „Blau“ — er versteht auf der untersten Ebene ausschließlich zwei elektrische Zustände: <strong>Strom AUS (0)</strong> und <strong>Strom AN (1)</strong>. Eine einzelne 0 oder 1 nennt man ein <strong>Bit</strong> (Abkürzung: kleines <code>b</code>).</p>
          <p>Weil man mit einer einzelnen 0 oder 1 kaum etwas darstellen kann, fasst man <strong>8 Bits zu einem Byte</strong> (Abkürzung: großes <code>B</code>) zusammen. Mit 1 Byte lassen sich genau 2⁸ = <strong>256 verschiedene Werte</strong> (0 bis 255) darstellen — zum Beispiel ein einzelner Buchstabe wie <code>A</code> (ASCII-Wert 65 = <code>01000001</code>).</p>

          <div class="callout warn">
            <strong>⚠ Die häufigste Anfängerfalle: Mbit/s vs. MB/s!</strong>
            Internetanbieter (Telekom, Vodafone etc.) geben Tarife immer in <strong>Megabit pro Sekunde (Mbit/s oder Mbps)</strong> an — dein Browser oder Steam zeigt beim Download aber <strong>Megabyte pro Sekunde (MB/s)</strong> an!<br>
            Weil 1 Byte = 8 Bit ist, musst du deine Tarifgeschwindigkeit einfach <strong>durch 8 teilen</strong>:<br>
            • <strong>100 Mbit/s Leitung</strong> ÷ 8 = maximal <strong>12,5 MB/s</strong> Download!<br>
            • <strong>1.000 Mbit/s (1 Gbit/s)</strong> ÷ 8 = maximal <strong>125 MB/s</strong> Download!
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Einheit</th><th>Bedeutung</th><th>Praxis-Vergleich</th></tr></thead>
              <tbody>
                <tr><td><code>1 Bit (b)</code></td><td>Kleinste Informationseinheit (0 oder 1)</td><td>Ein einzelner Lichtschalter (an/aus)</td></tr>
                <tr><td><code>1 Byte (B)</code></td><td>8 Bits</td><td>1 einfacher Buchstabe (z. B. <code>A</code>)</td></tr>
                <tr><td><code>1 Kilobyte (KB)</code></td><td>~1.000 Bytes</td><td>Eine kurze Text-E-Mail</td></tr>
                <tr><td><code>1 Megabyte (MB)</code></td><td>~1.000.000 Bytes (8 Megabit)</td><td>Ein Handyfoto oder eine MP3-Minute</td></tr>
                <tr><td><code>1 Gigabyte (GB)</code></td><td>~1.000 MB</td><td>Ein HD-Film (~2–4 GB)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "1.2 Bandbreite, Latenz (Ping) & Jitter — Die Autobahn-Analogie",
        html: `
          <p>Viele Menschen glauben: „Wenn mein Spiel laggt, brauche ich mehr Mbit/s!“ — das stimmt oft gar nicht! In der Netzwerktechnik gibt es vier völlig verschiedene Messgrößen, die man sauber trennen muss:</p>

          <div class="analogy-box">
            <strong>🛣 Die Autobahn-Analogie (nie wieder verwechseln!):</strong>
            Stell dir eine Datenleitung wie eine Autobahn zwischen Hamburg und München vor:<br>
            • <strong>Bandbreite (Mbit/s)</strong> = Wie viele <em>Fahrspuren</em> hat die Autobahn? (10 Spuren = viel Verkehr gleichzeitig, gut für große Downloads &amp; 4K-Streams).<br>
            • <strong>Latenz / Ping (ms)</strong> = Wie lange braucht <em>ein einzelnes Auto</em> von Hamburg nach München und zurück (Round-Trip-Time, RTT)? (Entscheidend für Gaming, Videocalls und flüssiges Surfen!).<br>
            • <strong>Jitter (ms)</strong> = Wie stark <em>schwankt</em> die Latenz? (Mal 15 ms, dann plötzlich 120 ms → führt zu abgehacktem Ton in Discord/Zoom!).<br>
            • <strong>Paketverlust (Packet Loss, %)</strong> = Wie viele Autos verschwinden unterwegs im Stau und kommen nie an?
          </div>

          <p>Ein Satellitenanschluss weit im All kann z. B. eine hohe Bandbreite haben (viele Spuren), aber durch die enorme Entfernung eine Latenz von <strong>600 ms</strong> — für Downloads okay, für Online-Shooter unspielbar! Eine Glasfaserleitung hingegen schafft oft <strong>5–15 ms</strong> Ping.</p>
        `
      },
      {
        title: "1.3 Übertragungsrichtungen, Netzwerkarten & Topologien",
        html: `
          <h3>Wie sprechen zwei Geräte gleichzeitig? (Duplex)</h3>
          <ul>
            <li><strong>Simplex:</strong> Nur eine Richtung (wie Radio oder Fernsehen — du kannst nicht zurücksprechen).</li>
            <li><strong>Half-Duplex:</strong> Beide Richtungen, aber <em>abwechselnd</em> (wie ein Walkie-Talkie: „Over!“). Klassisches <strong>WLAN</strong> arbeitet im Kern Half-Duplex!</li>
            <li><strong>Full-Duplex:</strong> Beide Richtungen <em>gleichzeitig</em> (wie ein Telefonat). Modernes <strong>Ethernet-Kabel am Switch</strong> ist immer Full-Duplex!</li>
          </ul>

          <h3>Netzwerkarten nach Größe</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Abkürzung</th><th>Name</th><th>Reichweite</th><th>Alltagsbeispiel</th></tr></thead>
              <tbody>
                <tr><td><strong>PAN</strong></td><td>Personal Area Network</td><td>1–10 Meter</td><td>Bluetooth-Kopfhörer, Apple Watch, AirDrop</td></tr>
                <tr><td><strong>LAN</strong></td><td>Local Area Network</td><td>Wohnung / Gebäude</td><td>Dein Heimnetzwerk, Firmen-Büronetz</td></tr>
                <tr><td><strong>MAN</strong></td><td>Metropolitan Area Network</td><td>Stadt / Campus</td><td>Glasfaser-Verbund einer Universität oder Stadtwerke</td></tr>
                <tr><td><strong>WAN</strong></td><td>Wide Area Network</td><td>Weltweit</td><td>Das Internet oder globale Firmen-Standorte</td></tr>
              </tbody>
            </table>
          </div>

          <h3>Netzwerktopologien (Wie die Kabel physisch liegen)</h3>
          <div class="diagram-box">
            <svg viewBox="0 0 640 165" width="640" height="165">
              <!-- Stern -->
              <text x="105" y="20" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">Stern-Topologie (Standard LAN)</text>
              <line x1="105" y1="85" x2="45" y2="50" stroke="#475569" stroke-width="2"/>
              <line x1="105" y1="85" x2="165" y2="50" stroke="#475569" stroke-width="2"/>
              <line x1="105" y1="85" x2="45" y2="125" stroke="#475569" stroke-width="2"/>
              <line x1="105" y1="85" x2="165" y2="125" stroke="#475569" stroke-width="2"/>
              <rect x="82" y="70" width="46" height="30" rx="6" fill="#0ea5e9"/>
              <text x="105" y="89" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">Switch</text>
              <circle cx="45" cy="50" r="10" fill="#1e293b" stroke="#38bdf8"/><circle cx="165" cy="50" r="10" fill="#1e293b" stroke="#38bdf8"/>
              <circle cx="45" cy="125" r="10" fill="#1e293b" stroke="#38bdf8"/><circle cx="165" cy="125" r="10" fill="#1e293b" stroke="#38bdf8"/>
              <text x="105" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">1 Kabel kaputt = nur 1 PC betroffen</text>

              <!-- Mesh -->
              <text x="325" y="20" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Mesh / Vermascht (Internet)</text>
              <line x1="270" y1="55" x2="380" y2="55" stroke="#10b981" stroke-width="2"/>
              <line x1="270" y1="120" x2="380" y2="120" stroke="#10b981" stroke-width="2"/>
              <line x1="270" y1="55" x2="270" y2="120" stroke="#10b981" stroke-width="2"/>
              <line x1="380" y1="55" x2="380" y2="120" stroke="#10b981" stroke-width="2"/>
              <line x1="270" y1="55" x2="380" y2="120" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3"/>
              <line x1="380" y1="55" x2="270" y2="120" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3"/>
              <circle cx="270" cy="55" r="11" fill="#1e293b" stroke="#10b981"/><circle cx="380" cy="55" r="11" fill="#1e293b" stroke="#10b981"/>
              <circle cx="270" cy="120" r="11" fill="#1e293b" stroke="#10b981"/><circle cx="380" cy="120" r="11" fill="#1e293b" stroke="#10b981"/>
              <text x="325" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">Extrem ausfallsicher (viele Wege)</text>

              <!-- Bus -->
              <text x="535" y="20" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">Bus-Topologie (Historisch)</text>
              <line x1="455" y1="88" x2="615" y2="88" stroke="#f59e0b" stroke-width="3"/>
              <line x1="480" y1="88" x2="480" y2="55" stroke="#475569" stroke-width="2"/>
              <line x1="535" y1="88" x2="535" y2="120" stroke="#475569" stroke-width="2"/>
              <line x1="590" y1="88" x2="590" y2="55" stroke="#475569" stroke-width="2"/>
              <circle cx="480" cy="55" r="10" fill="#1e293b" stroke="#f59e0b"/><circle cx="535" cy="120" r="10" fill="#1e293b" stroke="#f59e0b"/><circle cx="590" cy="55" r="10" fill="#1e293b" stroke="#f59e0b"/>
              <text x="535" y="152" text-anchor="middle" fill="#94a3b8" font-size="10">Hauptkabel kaputt = ganzes Netz tot</text>
            </svg>
            <div class="diagram-caption">Heute nutzen fast alle LANs eine Stern-Topologie (Switch in der Mitte), während das Internet ein riesiges Mesh-Netz ist.</div>
          </div>
        `
      },
      {
        title: "1.4 Paketvermittlung — Warum das Internet nicht abstürzt",
        html: `
          <p>Frühe Telefonnetze arbeiteten mit <strong>Leitungsvermittlung (Circuit Switching)</strong>: Für dein Gespräch wurde eine durchgehende Leitung exklusiv reserviert — selbst wenn du geschwiegen hast, war die Leitung für andere blockiert. Riss ein Kabel, war das Gespräch sofort tot.</p>
          <p>Das Internet nutzt stattdessen <strong>Paketvermittlung (Packet Switching)</strong>: Ein 100-MB-Download wird in ca. 70.000 kleine <strong>Datenpakete</strong> (je ca. 1.500 Bytes) zerschnitten. Jedes Paket bekommt eine Absender- und Zieladresse sowie eine laufende Nummer:</p>
          <ul>
            <li>Viele Nutzer können sich <strong>dieselbe Glasfaserleitung</strong> teilen, weil Pakete blitzschnell verschachtelt gesendet werden.</li>
            <li>Fällt unterwegs ein Router oder ein Seekabel aus, leiten die Router die nächsten Pakete automatisch über eine <strong>Ausweichroute</strong> um.</li>
            <li>Beim Empfänger werden die Pakete anhand ihrer Nummern wieder fehlerfrei zusammengesetzt — selbst wenn Paket #4 vor Paket #3 eintrifft!</li>
          </ul>
          <details class="deep-dive">
            <summary>🔎 Tiefgang: Client-Server vs. Peer-to-Peer (P2P)</summary>
            <div class="deep-dive-body">
              Im Internet gibt es zwei Grundmodelle der Zusammenarbeit:<br>
              <strong>1. Client-Server:</strong> Ein starker zentraler Server wartet rund um die Uhr auf Anfragen (z. B. YouTube, Spotify, dein Firmen-Mailserver). Dein Laptop/Handy ist der Client, der Daten anfordert.<br>
              <strong>2. Peer-to-Peer (P2P):</strong> Alle Geräte sind gleichberechtigt — jeder ist gleichzeitig Client und Server (z. B. BitTorrent, manche Multiplayer-Spiele oder lokale Dateifreigaben).
            </div>
          </details>
        `
      }
    ],
    osPractice: {
      title: "Erste Praxis: Hostname, Schnittstellen & echte Latenz (Ping) messen",
      intro: "Öffne ein Terminal (Linux) oder PowerShell/CMD (Windows) und miss deine eigene Latenz zum Cloudflare-Server <code>1.1.1.1</code>:",
      linux: {
        cmd: "hostname\nping -c 5 1.1.1.1\n# Schau auf 'time=XX.X ms' (Latenz) und 'mdev' (Jitter) am Ende!",
        desc: "Unter Linux läuft <code>ping</code> endlos, wenn du nicht <code>-c 5</code> (5 Pakete) angibst. Mit <code>Strg+C</code> brichst du jederzeit ab."
      },
      windows: {
        cmd: "hostname\nping 1.1.1.1\n# Windows sendet automatisch 4 Pakete und zeigt Minimum, Maximum & Mittelwert in ms.",
        desc: "Je kleiner der Wert in Millisekunden (z. B. 10–25 ms), desto reaktionsschneller ist deine Verbindung!"
      }
    },
    lab: {
      id: "packet-basics",
      title: "Interaktiver Bandbreite-, Latenz- & Paketvermittlungs-Animator",
      subtitle: "Verstelle Bandbreite & Latenz, berechne den echten MB/s-Durchsatz und simuliere einen Leitungsausfall während der Paketübertragung!"
    },
    quiz: [
      {
        id: "m1q1",
        type: "input",
        question: "Du hast einen 200 Mbit/s Internetanschluss. Wie viele Megabyte pro Sekunde (MB/s) kannst du theoretisch maximal herunterladen? (Nur die Zahl)",
        placeholder: "z. B. 12.5",
        accepted: ["25", "25 mb/s"],
        explanation: "1 Byte = 8 Bit. Daher 200 Mbit/s ÷ 8 = 25 MB/s."
      },
      {
        id: "m1q2",
        type: "mc",
        question: "In einem Videocall ist dein Ton plötzlich abgehackt, weil deine Latenz wild zwischen 18 ms und 190 ms springt. Wie nennt man diese Schwankung?",
        options: ["Bandbreite", "Full-Duplex", "Jitter", "Topologie"],
        correct: 2,
        explanation: "Jitter bezeichnet die zeitliche Schwankung der Paketlaufzeit (Latenz) — Gift für VoIP und Videocalls."
      },
      {
        id: "m1q3",
        type: "mc",
        question: "Warum nutzt das moderne Internet Paketvermittlung statt Leitungsvermittlung?",
        options: [
          "Weil Leitungsvermittlung nur mit WLAN funktioniert",
          "Weil viele Nutzer sich Leitungen effizient teilen können und Pakete bei Ausfällen automatisch umgeleitet werden",
          "Weil Pakete keine Adressen benötigen",
          "Weil Paketvermittlung komplett ohne Kabel auskommt"
        ],
        correct: 1,
        explanation: "Paketvermittlung nutzt Leitungen optimal aus und bietet hohe Ausfallsicherheit durch dynamisches Umleiten."
      },
      {
        id: "m1q4",
        type: "mc",
        question: "Welcher Begriff beschreibt gleichzeitiges Senden UND Empfangen auf derselben Verbindung (z. B. Ethernet am Switch)?",
        options: ["Simplex", "Half-Duplex", "Full-Duplex", "Broadcast"],
        correct: 2,
        explanation: "Full-Duplex erlaubt paralleles Senden und Empfangen ohne Kollisionen."
      },
      {
        id: "m1q5",
        type: "mc",
        question: "Welche Netzwerktopologie wird heute in fast jedem Heim- und Büronetzwerk mit einem zentralen Switch eingesetzt?",
        options: ["Bus-Topologie", "Ring-Topologie", "Stern-Topologie", "Linien-Topologie"],
        correct: 2,
        explanation: "In der Stern-Topologie hängt jedes Endgerät mit eigenem Kabel am zentralen Switch — fällt ein Kabel aus, laufen alle anderen PCs weiter."
      },
      {
        id: "m1q6",
        type: "mc",
        question: "Wie viele verschiedene Werte (Zustände) lassen sich mit genau 1 Byte (8 Bits) darstellen?",
        options: ["8", "64", "128", "256"],
        correct: 3,
        explanation: "2^8 = 256 verschiedene Kombinationen (von 00000000 = 0 bis 11111111 = 255)."
      },
      {
        id: "m1q7",
        type: "match",
        question: "Ordne jede Netzwerk-Messgröße ihrer passenden Alltagserklärung (Autobahn-Analogie) zu!",
        pairs: [
          { left: "Bandbreite (Mbit/s)", right: "Anzahl der Fahrspuren (Datenmenge pro Sekunde)" },
          { left: "Latenz / Ping (ms)", right: "Reisezeit eines einzelnen Pakets hin & zurück" },
          { left: "Jitter (ms)", right: "Schwankung der Latenz zwischen einzelnen Paketen" },
          { left: "Packet Loss (%)", right: "Anteil der Pakete, die unterwegs verloren gehen" }
        ],
        explanation: "Bandbreite = Kapazität, Latenz = Reaktionszeit, Jitter = Schwankung, Packet Loss = Verlustrate."
      }
    ]
  },

  /* ========================================================================
     MODUL 2: Das OSI-Modell & TCP/IP-Modell im Detail
     ======================================================================== */
  {
    id: 2,
    phase: "Phase 1: Das Fundament",
    title: "Das OSI-Modell & TCP/IP-Modell — Der Bauplan jedes Netzwerks",
    shortTitle: "OSI- & TCP/IP-Modell",
    category: "Fundament",
    durationMin: 150,
    bannerImage: "assets/images/osi-layers.jpg",
    summary: "Das wichtigste Denkmodell der gesamten Netzwerktechnik! Verstehe jede einzelne der 7 OSI-Schichten anhand einer alltagsnahen Post-Analogie, lerne Header, Trailer, PDUs und den Zusammenhang mit dem TCP/IP-Modell.",
    goals: [
      "Verstehen, warum Netzwerkkommunikation in Schichten (Layer) aufgeteilt wird",
      "Aufgabe, Protokolle und Hardware aller 7 OSI-Schichten sicher benennen",
      "Den Unterschied zwischen OSI-Modell (7 Schichten) und TCP/IP-Modell (4 Schichten) kennen",
      "Kapselung (Encapsulation) und Entpackung (Decapsulation) inkl. PDUs exakt nachvollziehen"
    ],
    sections: [
      {
        title: "2.1 Warum überhaupt Schichten? — Die Paketpost-Analogie",
        html: `
          <p>Stell dir vor, du bist Software-Entwickler und möchtest eine Chat-App programmieren. Müsstest du dich gleichzeitig darum kümmern, wie elektrische Spannung auf einem Cat6-Kupferkabel moduliert wird, wie WLAN-Funkwellen durch Wände gehen und wie Router in Frankfurt Pakete weiterleiten? <strong>Unmöglich!</strong></p>
          <p>Deshalb teilt man Netzwerkkommunikation in unabhängige <strong>Schichten (Layer)</strong> auf. Jede Schicht löst genau <em>eine</em> Aufgabe und reicht das Ergebnis an die nächste Schicht weiter. Du kannst z. B. von WLAN auf Glasfaser wechseln (Layer 1/2), ohne dass dein Browser (Layer 7) davon irgendetwas merkt!</p>

          <div class="analogy-box">
            <strong>📦 Die Brief-Versand-Analogie durch alle 7 Schichten:</strong>
            Du (Firma in Berlin) schickst einen geheimen Vertrag an einen Partner in Tokio:<br>
            • <strong>L7 Application:</strong> Du schreibst den Inhalt des Vertrags.<br>
            • <strong>L6 Presentation:</strong> Ein Übersetzer übersetzt ihn ins Japanische und versiegelt ihn (Verschlüsselung/Kodierung).<br>
            • <strong>L5 Session:</strong> Das Sekretariat eröffnet eine Vorgangsnummer für diesen Geschäftsvorgang.<br>
            • <strong>L4 Transport:</strong> Die Poststelle teilt den dicken Vertrag auf 3 nummerierte Umschläge auf („1 von 3“, Einschreiben mit Rückschein = TCP!).<br>
            • <strong>L3 Network:</strong> Die globale Postanschrift (Land, Stadt, Straße = IP-Adresse) kommt auf die Umschläge.<br>
            • <strong>L2 Data Link:</strong> Für den nächsten Transportabschnitt (Haus → nächstes Postzentrum) kommt ein lokales Routing-Etikett (MAC-Adresse) drauf.<br>
            • <strong>L1 Physical:</strong> Der LKW bzw. das Flugzeug transportiert die physischen Pakete über Straße und Luft.
          </div>
        `
      },
      {
        title: "2.2 Alle 7 OSI-Schichten im Detail (Mit Eselsbrücke)",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Layer</th><th>Name</th><th>PDU (Einheit)</th><th>Zentrale Aufgabe</th><th>Typische Protokolle &amp; Geräte</th></tr></thead>
              <tbody>
                <tr><td><strong>L7</strong></td><td>Application</td><td>Daten</td><td>Schnittstelle für Apps &amp; Nutzer</td><td>HTTP/HTTPS, DNS, SSH, SMTP, SMB, Browser</td></tr>
                <tr><td><strong>L6</strong></td><td>Presentation</td><td>Daten</td><td>Datenformat, Kodierung, Kompression, Verschlüsselung</td><td>TLS/SSL, UTF-8, JSON, JPEG, Gzip</td></tr>
                <tr><td><strong>L5</strong></td><td>Session</td><td>Daten</td><td>Aufbau, Steuerung &amp; Abbau von Sitzungen</td><td>NetBIOS, RPC, Sitzungs-Tokens</td></tr>
                <tr><td><strong>L4</strong></td><td>Transport</td><td>Segment (TCP) / Datagram (UDP)</td><td>Ende-zu-Ende-Transport, Ports, Zuverlässigkeit</td><td><strong>TCP</strong>, <strong>UDP</strong>, Ports (22, 80, 443)</td></tr>
                <tr><td><strong>L3</strong></td><td>Network</td><td>Paket (Packet)</td><td>Logische Adressierung &amp; Routing über Netzgrenzen</td><td><strong>IPv4</strong>, <strong>IPv6</strong>, ICMP, <strong>Router</strong></td></tr>
                <tr><td><strong>L2</strong></td><td>Data Link</td><td>Frame</td><td>Übertragung im lokalen LAN, Hardware-Adressen, Fehlerprüfung</td><td>Ethernet, WLAN, <strong>MAC-Adresse</strong>, <strong>Switch</strong>, ARP</td></tr>
                <tr><td><strong>L1</strong></td><td>Physical</td><td>Bits</td><td>Physische Übertragung (Strom, Licht, Funk)</td><td>Cat6-Kabel, Glasfaser, WLAN-Antenne, Hub</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>🧠 Zwei Eselsbrücken, die dich dein ganzes IT-Leben begleiten:</strong>
            • Von unten nach oben (L1 → L7): <em>„<strong>P</strong>lease <strong>D</strong>o <strong>N</strong>ot <strong>T</strong>hrow <strong>S</strong>ausage <strong>P</strong>izza <strong>A</strong>way“</em><br>
            • Von oben nach unten (L7 → L1): <em>„<strong>A</strong>lle <strong>P</strong>riester <strong>S</strong>aufen <strong>T</strong>equila <strong>N</strong>ach <strong>D</strong>er <strong>P</strong>redigt“</em>
          </div>
        `
      },
      {
        title: "2.3 OSI-Modell (Theorie) vs. TCP/IP-Modell (Praxis)",
        html: `
          <p>Das OSI-Modell wurde in den 1980ern als ideales Referenzmodell entwickelt. Das echte Internet wuchs aber rund um das etwas einfachere <strong>TCP/IP-Modell</strong>, das nur <strong>4 Schichten</strong> kennt:</p>
          <ul>
            <li><strong>Application Layer (TCP/IP)</strong> fasst OSI Layer 5, 6 und 7 zusammen (weil moderne Protokolle wie HTTPS Anwendung, Sitzung und Verschlüsselung direkt kombinieren).</li>
            <li><strong>Transport Layer (TCP/IP)</strong> entspricht exakt OSI Layer 4 (TCP &amp; UDP).</li>
            <li><strong>Internet Layer (TCP/IP)</strong> entspricht exakt OSI Layer 3 (IPv4, IPv6, ICMP).</li>
            <li><strong>Network Access / Link Layer (TCP/IP)</strong> fasst OSI Layer 1 und 2 zusammen (Ethernet, WLAN, Kabel).</li>
          </ul>
          <p><strong>Wichtig für die Praxis:</strong> Im Alltag mischen IT-Profis beides — sie nutzen das TCP/IP-Protokollpaket, benennen Fehler aber fast immer nach OSI-Nummern („Das ist ein Layer-2-Switch“, „Layer-3-Routing fehlt“, „Layer-7-Firewall“).</p>
        `
      },
      {
        title: "2.4 Kapselung (Encapsulation) & Header-Aufbau",
        html: `
          <p>Wenn eine App Daten sendet, wandern diese von <strong>Layer 7 → Layer 1</strong>. Jede Schicht klebt ihren eigenen <strong>Header</strong> davor (und Layer 2 zusätzlich hinten einen <strong>FCS-Trailer</strong> als Prüfsumme gegen Übertragungsfehler). Diesen Vorgang nennt man <strong>Kapselung (Encapsulation)</strong>:</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 120" width="640" height="120">
              <rect x="15" y="34" width="110" height="46" rx="6" fill="#0f766e"/>
              <text x="70" y="55" text-anchor="middle" fill="#ccfbf1" font-size="11" font-weight="bold">ETH Header</text>
              <text x="70" y="70" text-anchor="middle" fill="#99f6e4" font-size="9">L2: MACs</text>

              <rect x="130" y="34" width="110" height="46" rx="6" fill="#1d4ed8"/>
              <text x="185" y="55" text-anchor="middle" fill="#dbeafe" font-size="11" font-weight="bold">IP Header</text>
              <text x="185" y="70" text-anchor="middle" fill="#bfdbfe" font-size="9">L3: IPs + TTL</text>

              <rect x="245" y="34" width="110" height="46" rx="6" fill="#7c3aed"/>
              <text x="300" y="55" text-anchor="middle" fill="#ede9fe" font-size="11" font-weight="bold">TCP Header</text>
              <text x="300" y="70" text-anchor="middle" fill="#ddd6fe" font-size="9">L4: Ports + Seq</text>

              <rect x="360" y="34" width="180" height="46" rx="6" fill="#b45309"/>
              <text x="450" y="55" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="bold">Payload (Nutzdaten)</text>
              <text x="450" y="70" text-anchor="middle" fill="#fde68a" font-size="9">L7: z. B. HTTP / HTTPS</text>

              <rect x="545" y="34" width="80" height="46" rx="6" fill="#334155"/>
              <text x="585" y="55" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="bold">FCS</text>
              <text x="585" y="70" text-anchor="middle" fill="#94a3b8" font-size="9">Prüfsumme</text>

              <text x="320" y="106" text-anchor="middle" fill="#38bdf8" font-size="11">← Kompletter Ethernet-Frame auf Layer 2 (bereit für die Übertragung als Bits auf Layer 1) →</text>
            </svg>
          </div>
          <p>Beim Empfänger passiert exakt das Umgekehrte (<strong>Decapsulation</strong>): Layer 2 prüft MAC &amp; FCS und entfernt den Ethernet-Umschlag, Layer 3 prüft die IP, Layer 4 liefert anhand des Ports an die richtige App — und die App liest die reinen Nutzdaten!</p>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Layer 1, 2 und 3 auf deinem eigenen Rechner entdecken",
      intro: "Schau dir an, wie dein Betriebssystem die Informationen der unteren Schichten (Link = L1/L2, inet = L3) übersichtlich anzeigt:",
      linux: {
        cmd: "ip addr show\n# Achte auf:\n#  'state UP'          -> Layer 1 (Kabel/WLAN aktiv)\n#  'link/ether xx:xx'  -> Layer 2 (MAC-Adresse)\n#  'inet 192.168.x.x'  -> Layer 3 (IPv4-Adresse)",
        desc: "In einer einzigen Ausgabe von <code>ip addr</code> siehst du Layer 1, Layer 2 und Layer 3 direkt untereinander!"
      },
      windows: {
        cmd: "ipconfig /all\n# Achte auf:\n#  'Medienstatus'       -> Layer 1\n#  'Physische Adresse'  -> Layer 2 (MAC)\n#  'IPv4-Adresse'       -> Layer 3 (IP)",
        desc: "<code>ipconfig /all</code> zeigt alle Details inklusive MAC-Adresse, DHCP-Server und DNS-Server."
      }
    },
    lab: {
      id: "osi-encap",
      title: "Live-Animation: OSI-Kapselung & Entpackung Schritt für Schritt",
      subtitle: "Verfolge, wie eine HTTP-Anfrage von Layer 7 bis Layer 1 verpackt, über das Medium übertragen und beim Empfänger wieder entpackt wird!"
    },
    quiz: [
      {
        id: "m2q1",
        type: "mc",
        question: "Welche OSI-Schicht ist für das Routing von Paketen anhand von IP-Adressen über verschiedene Netzwerke hinweg zuständig?",
        options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)"],
        correct: 2,
        explanation: "Layer 3 (Network Layer) arbeitet mit logischen IP-Adressen und leitet Pakete über Router in fremde Netzwerke."
      },
      {
        id: "m2q2",
        type: "mc",
        question: "Wie lautet die korrekte Reihenfolge der PDUs von Layer 4 nach Layer 1?",
        options: [
          "Bits → Frame → Paket → Segment",
          "Segment → Paket → Frame → Bits",
          "Paket → Segment → Frame → Bits",
          "Daten → Frame → Segment → Paket"
        ],
        correct: 1,
        explanation: "L4 = Segment (TCP) / Datagram (UDP), L3 = Paket, L2 = Frame, L1 = Bits."
      },
      {
        id: "m2q3",
        type: "mc",
        question: "Welche drei OSI-Schichten werden im praktischen TCP/IP-Modell zu einer einzigen 'Application Layer' zusammengefasst?",
        options: ["Layer 1, 2 und 3", "Layer 3, 4 und 5", "Layer 5, 6 und 7", "Layer 2, 3 und 4"],
        correct: 2,
        explanation: "Session (L5), Presentation (L6) und Application (L7) bilden im TCP/IP-Modell zusammen die Anwendungsschicht."
      },
      {
        id: "m2q4",
        type: "mc",
        question: "Wozu hängt Layer 2 am ENDE eines Ethernet-Frames einen FCS-Trailer (Frame Check Sequence) an?",
        options: [
          "Um das Passwort des Nutzers zu speichern",
          "Um Übertragungsfehler (gekippte Bits) beim Empfänger erkennen zu können",
          "Um die Internetgeschwindigkeit zu verdoppeln",
          "Um die IP-Adresse zu ersetzen"
        ],
        correct: 1,
        explanation: "FCS ist eine CRC-Prüfsumme: Stimmt sie beim Empfänger nicht, wurde das Frame unterwegs beschädigt und wird verworfen."
      },
      {
        id: "m2q5",
        type: "mc",
        question: "Ein Kollege sagt: 'Wir haben hier ein Layer-1-Problem.' Woran solltest du als Erstes denken?",
        options: [
          "Falscher DNS-Eintrag",
          "Firewall blockiert Port 443",
          "Stecker rausgezogen, Kabelbruch oder ausgeschaltetes WLAN",
          "Falscher HTTP-Statuscode 404"
        ],
        correct: 2,
        explanation: "Layer 1 ist die physische Ebene: Kabel, Stecker, Stromversorgung, Glasfaser oder Funksignal."
      },
      {
        id: "m2q6",
        type: "input",
        question: "Wie viele Schichten hat das praktische TCP/IP-Modell? (Nur die Zahl)",
        placeholder: "z. B. 7",
        accepted: ["4", "vier"],
        explanation: "Das OSI-Modell hat 7 Schichten, das TCP/IP-Modell hat 4 Schichten."
      },
      {
        id: "m2q7",
        type: "match",
        question: "Ordne jede OSI-Schicht der zugehörigen Dateneinheit (PDU) & Technik zu!",
        pairs: [
          { left: "Layer 1 (Physical)", right: "Bits — Kabel, Glasfaser, Funkwellen" },
          { left: "Layer 2 (Data Link)", right: "Frame — Ethernet, MAC-Adresse, Switch" },
          { left: "Layer 3 (Network)", right: "Paket — IPv4, IPv6, Router" },
          { left: "Layer 4 (Transport)", right: "Segment / Datagram — TCP, UDP, Ports" }
        ],
        explanation: "L1 = Bits, L2 = Frame, L3 = Paket, L4 = Segment/Datagram — das Fundament für jede Fehlersuche!"
      }
    ]
  },

  /* ========================================================================
     MODUL 3: Physical Layer (L1) — Kabel, Glasfaser, WLAN & Funktechnik
     ======================================================================== */
  {
    id: 3,
    phase: "Phase 1: Das Fundament",
    title: "Physical Layer (L1): Kupferkabel, Glasfaser & WLAN im Detail",
    shortTitle: "Kabel, Glasfaser & WLAN",
    category: "Layer 1",
    durationMin: 120,
    summary: "Was passiert physisch im Kabel und in der Luft? Verstehe Cat5e bis Cat8, warum Adern verdrillt sind, PoE, Singlemode- vs. Multimode-Glasfaser sowie WLAN-Frequenzen (2,4 / 5 / 6 GHz), Kanäle und CSMA/CA.",
    goals: [
      "Aufbau von Twisted-Pair-Kupferkabeln (Cat5e/6a/7, RJ45, PoE, 100m-Limit) verstehen",
      "Den Unterschied zwischen Singlemode- und Multimode-Glasfaser kennen",
      "WLAN-Frequenzen (2,4 GHz vs. 5 GHz vs. 6 GHz) und Kanalüberlappungen erklären",
      "Verstehen, wie WLAN per CSMA/CA Kollisionen in der Luft vermeidet"
    ],
    sections: [
      {
        title: "3.1 Twisted-Pair Kupferkabel — Warum sind die Drähte verdreht?",
        html: `
          <p>Ein klassisches Netzwerkkabel (RJ45-Stecker) enthält <strong>8 dünne Kupferdrähte</strong>, die paarweise zu <strong>4 verdrillten Adernpaaren (Twisted Pair)</strong> gedreht sind. Warum verdrillt man sie?</p>
          <p>Wenn Strom durch ein Kabel fließt, entsteht ein Magnetfeld — und fremde Stromkabel (z. B. 230V-Steckdosen) strahlen Störungen (<strong>EMI</strong>) ein. Durch das Verdrillen heben sich diese Störungen physikalisch gegenseitig auf! Zusätzlich gibt es Kabel mit Aluminiumfolie oder Drahtgeflecht als Schirmung (<code>UTP</code> = ungeschirmt, <code>S/FTP</code> = doppelt geschirmt).</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Kategorie</th><th>Max. Speed (bei 100 m)</th><th>Frequenz</th><th>Praxis-Empfehlung</th></tr></thead>
              <tbody>
                <tr><td><strong>Cat5e</strong></td><td>1 Gbit/s</td><td>100 MHz</td><td>Älterer Standard, für normales Gigabit noch ausreichend</td></tr>
                <tr><td><strong>Cat6</strong></td><td>1 Gbit/s (10 Gbit/s bis 55 m)</td><td>250 MHz</td><td>Gut für kurze Patchkabel</td></tr>
                <tr><td><strong>Cat6a</strong></td><td><strong>10 Gbit/s bis 100 m</strong></td><td>500 MHz</td><td><strong>Heutiger Goldstandard</strong> für Neubauten &amp; Büros!</td></tr>
                <tr><td><strong>Cat7 / Cat8</strong></td><td>10–40 Gbit/s (Cat8 max. 30 m)</td><td>600–2000 MHz</td><td>Cat7 sehr verbreitet in DE-Hausverkabelung; Cat8 nur im Rechenzentrum</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>⚡ Power over Ethernet (PoE):</strong>
            Über ein normales Cat6a-Netzwerkkabel kann ein PoE-Switch gleichzeitig <strong>Daten UND Strom</strong> (bis zu 30–90 Watt) liefern! So hängen WLAN-Access-Points an der Decke oder Überwachungskameras außen mit nur <em>einem einzigen Kabel</em> — ganz ohne Steckdose daneben.
          </div>
        `
      },
      {
        title: "3.2 Glasfaser (Fiber Optics) — Daten mit Lichtgeschwindigkeit",
        html: `
          <p>Bei mehr als 100 Metern Länge oder extrem hohen Geschwindigkeiten (10–400 Gbit/s) stößt Kupfer an physikalische Grenzen. <strong>Glasfaserkabel</strong> übertragen Daten als winzige <strong>Lichtblitze</strong> durch einen haarfeinen Glaskern (Totalreflexion). Vorteile: immun gegen Blitze/Magnetfelder, abhörsicherer, winzige Dämpfung.</p>
          <ul>
            <li><strong>Multimode-Faser (OM3/OM4, meist türkis/violett):</strong> Dickerer Kern (50 µm), günstige LED/VCSEL-Lichtquelle. Ideal innerhalb eines Gebäudes oder Rechenzentrums (bis ~300–550 m).</li>
            <li><strong>Singlemode-Faser (OS2, meist gelb):</strong> Ultradünner Kern (9 µm), präziser Laser. Licht reflektiert fast gar nicht → schafft <strong>10 bis 100+ Kilometer</strong> ohne Verstärker! Wird für Internet-Backbones, Stadtnetze und FTTH (Glasfaser bis ins Haus) genutzt.</li>
          </ul>
          <p>Am Switch oder Router steckt man Glasfaserkabel nicht direkt ein, sondern in austauschbare Mini-Module namens <strong>SFP / SFP+ / QSFP Transceiver</strong>.</p>
        `
      },
      {
        title: "3.3 WLAN (Wi-Fi / IEEE 802.11) — Funktechnik verstehen",
        html: `
          <p>WLAN ist für uns selbstverständlich, aber physikalisch eine echte Herausforderung: Alle Geräte im Raum teilen sich <strong>dieselbe Luft als Medium</strong>! Würden zwei Handys exakt gleichzeitig senden, überlagern sich die Funkwellen und zerstören sich gegenseitig (Kollision).</p>
          <p>Deshalb nutzt WLAN das Verfahren <strong>CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)</strong>: Bevor ein Gerät funkt, horcht es kurz in die Luft („Ist der Kanal frei?“). Ist er belegt, wartet es eine zufällige kurze Zeit und versucht es erneut — wie höfliche Menschen in einer Gesprächsrunde.</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Frequenzband</th><th>Reichweite durch Wände</th><th>Geschwindigkeit</th><th>Besonderheiten</th></tr></thead>
              <tbody>
                <tr><td><strong>2,4 GHz</strong></td><td>Sehr gut (groß)</td><td>Niedrig (ca. 50–150 Mbit/s)</td><td>Nur <strong>3 überlappungsfreie Kanäle (1, 6, 11)</strong>; oft überfüllt durch Nachbarn, Bluetooth, Mikrowellen</td></tr>
                <tr><td><strong>5 GHz</strong></td><td>Mittel</td><td>Hoch (500–1.500+ Mbit/s)</td><td>Viele freie Kanäle, optimal für Laptops, Streaming, Gaming im Nahbereich</td></tr>
                <tr><td><strong>6 GHz (Wi-Fi 6E/7)</strong></td><td>Kurz (schwach durch Beton)</td><td>Extrem hoch (2.000+ Mbit/s)</td><td>Brandneues, leeres Spektrum — perfekt im selben Raum</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Sicherheit im WLAN:</strong> Nutze heute ausschließlich <strong>WPA2-AES</strong> oder noch besser <strong>WPA3</strong>. Das uralte WEP ist in unter 60 Sekunden knackbar!</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 130" width="640" height="130">
              <text x="320" y="18" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">2,4 GHz WLAN — Nur Kanäle 1, 6 und 11 überlappen sich NICHT!</text>
              <line x1="35" y1="98" x2="605" y2="98" stroke="#475569" stroke-width="2"/>
              <path d="M 55 98 Q 130 28 205 98" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
              <text x="130" y="54" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">Kanal 1</text>
              <path d="M 245 98 Q 320 28 395 98" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.5"/>
              <text x="320" y="54" text-anchor="middle" fill="#10b981" font-size="12" font-weight="bold">Kanal 6</text>
              <path d="M 435 98 Q 510 28 585 98" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" stroke-width="2.5"/>
              <text x="510" y="54" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="bold">Kanal 11</text>
              <path d="M 145 98 Q 220 42 295 98" fill="none" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="4 3"/>
              <text x="220" y="88" text-anchor="middle" fill="#f43f5e" font-size="9">Kanal 3 stört 1 &amp; 6!</text>
              <text x="320" y="118" text-anchor="middle" fill="#94a3b8" font-size="10">Jeder 2,4-GHz-Kanal ist 22 MHz breit → bei Kanal 3 oder 8 entstehen massive Nachbar-Interferenzen.</text>
            </svg>
          </div>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Link-Speed & WLAN-Signalstärke prüfen",
      intro: "Sieh nach, mit welcher physischen Geschwindigkeit (z. B. 1000 Mbit/s oder 866 Mbit/s WLAN) deine Netzwerkkarte aktuell verbunden ist:",
      linux: {
        cmd: "nmcli dev wifi list          # Zeigt WLANs, Frequenz (2.4/5 GHz), Kanal & Signalstärke\nethtool eth0 2>/dev/null | grep Speed  # Zeigt Kabel-Link-Speed (z. B. 1000Mb/s)",
        desc: "Mit <code>nmcli</code> siehst du sofort, ob dein WLAN im vollen 2,4-GHz-Band oder im schnellen 5-GHz-Band funkt."
      },
      windows: {
        cmd: "netsh wlan show interfaces\n# Oder für alle Adapter in PowerShell:\nGet-NetAdapter | Format-Table Name, Status, LinkSpeed",
        desc: "<code>netsh wlan show interfaces</code> zeigt dir unter Windows exakt Funktyp (Wi-Fi 6), Kanal, Empfangs-/Senderate und Signalqualität in Prozent!"
      }
    },
    lab: {
      id: "media-signal",
      title: "Interaktiver Kabel-, Glasfaser- & WLAN-Signal-Simulator",
      subtitle: "Teste Cat5e, Cat6a, Glasfaser und alle drei WLAN-Bänder bei unterschiedlichen Entfernungen und Betonwänden!"
    },
    quiz: [
      {
        id: "m3q1",
        type: "mc",
        question: "Warum sind die Kupferadern in einem Ethernet-Kabel paarweise verdrillt (Twisted Pair)?",
        options: [
          "Damit das Kabel flexibler beim Verlegen ist",
          "Um elektromagnetische Störungen (EMI) und Übersprechen physikalisch zu minimieren",
          "Damit mehr Strom durchfließen kann",
          "Nur aus optischen Gründen"
        ],
        correct: 1,
        explanation: "Durch das Verdrillen wirken äußere Störfelder auf beide Adern gleich stark und heben sich bei der Differenzmessung gegenseitig auf."
      },
      {
        id: "m3q2",
        type: "mc",
        question: "Du musst zwei Firmengebäude verbinden, die 400 Meter voneinander entfernt stehen. Welches Medium ist die richtige Wahl?",
        options: ["Cat5e Kupferkabel", "Cat6a Kupferkabel", "Glasfaser (z. B. Singlemode OS2)", "Bluetooth PAN"],
        correct: 2,
        explanation: "Kupfer-Ethernet endet bei 100 Metern. Für 400 Meter zwischen Gebäuden ist Glasfaser (zudem blitzschutzsicher/potentialfrei!) die einzig saubere Lösung."
      },
      {
        id: "m3q3",
        type: "mc",
        question: "Welche drei Kanäle im 2,4-GHz-WLAN überlappen sich NICHT gegenseitig?",
        options: ["1, 2 und 3", "1, 6 und 11", "2, 4 und 8", "5, 10 und 15"],
        correct: 1,
        explanation: "Im engen 2,4-GHz-Band sind nur die Kanäle 1, 6 und 11 komplett überlappungsfrei."
      },
      {
        id: "m3q4",
        type: "mc",
        question: "Was ermöglicht 'Power over Ethernet (PoE)'?",
        options: [
          "Höhere WLAN-Reichweite ohne Antenne",
          "Gleichzeitige Übertragung von Daten und elektrischer Stromversorgung über ein einziges Netzwerkkabel",
          "Automatische IP-Vergabe",
          "Verschlüsselung auf Layer 1"
        ],
        correct: 1,
        explanation: "PoE versorgt Access Points, IP-Telefone und Kameras direkt über das Netzwerkkabel mit Strom."
      },
      {
        id: "m3q5",
        type: "mc",
        question: "Wie unterscheidet sich 5 GHz WLAN physikalisch von 2,4 GHz WLAN?",
        options: [
          "5 GHz hat höhere Geschwindigkeit & mehr freie Kanäle, wird aber von Wänden stärker gedämpft",
          "5 GHz geht viel besser durch dicke Betonwände als 2,4 GHz",
          "2,4 GHz ist immer schneller als 5 GHz",
          "Es gibt keinen technischen Unterschied"
        ],
        correct: 0,
        explanation: "Höhere Frequenzen (5 GHz, 6 GHz) tragen mehr Daten, werden aber durch Hindernisse/Wände stärker abgeschwächt."
      },
      {
        id: "m3q6",
        type: "input",
        question: "Wie lautet die maximale spezifizierte Kabellänge (in Metern) für ein Standard-Ethernet-Kupferkabel (z. B. Cat6a)? (Nur die Zahl)",
        placeholder: "z. B. 50",
        accepted: ["100", "100m", "100 m"],
        explanation: "100 Meter ist das feste physikalische Limit für Twisted-Pair-Kupfer-Ethernet."
      }
    ]
  },

  /* ========================================================================
     MODUL 4: Data Link Layer (L2) — Ethernet-Frames, MAC, Switches & ARP
     ======================================================================== */
  {
    id: 4,
    phase: "Phase 1: Das Fundament",
    title: "Data Link Layer (L2): Ethernet-Frames, MAC-Adressen, Switches & ARP",
    shortTitle: "Ethernet, MAC, Switch & ARP",
    category: "Layer 2",
    durationMin: 150,
    summary: "Tauche tief ins lokale Netzwerk ein: Wie ist ein Ethernet-Frame Byte für Byte aufgebaut? Wie lernt ein Switch seine MAC-Tabelle? Was ist eine Broadcast-Domäne — und wie verbindet ARP IP-Adressen mit MAC-Adressen?",
    goals: [
      "Den Aufbau eines Ethernet-II-Frames (Ziel-MAC, Quell-MAC, EtherType, Payload, FCS) verstehen",
      "MAC-Adressen (48 Bit, OUI, Unicast/Broadcast) sicher lesen",
      "Hub vs. Switch sowie Learning, Forwarding, Flooding und Aging einer MAC-Tabelle erklären",
      "ARP Request, ARP Reply, ARP-Cache und das Risiko von ARP-Spoofing nachvollziehen"
    ],
    sections: [
      {
        title: "4.1 Die MAC-Adresse — Der Fingerabdruck jeder Netzwerkkarte",
        html: `
          <p>Jede Netzwerkkarte (LAN-Chip auf dem Mainboard, WLAN-Modul im Laptop, Handy-Chip) bekommt schon in der Fabrik eine weltweit eindeutige Seriennummer eingebrannt: die <strong>MAC-Adresse</strong> (Media Access Control). Sie besteht aus <strong>48 Bit (6 Bytes)</strong>, geschrieben als 6 Paare von Hexadezimalzahlen (Ziffern <code>0–9</code> und Buchstaben <code>A–F</code>):</p>
          <p style="font-family:var(--font-mono);font-size:1.05rem;text-align:center;padding:10px;background:var(--bg-surface);border-radius:8px;">
            <span style="color:#38bdf8;">D8:3A:DD</span> : <span style="color:#f59e0b;">4F:19:0B</span>
          </p>
          <ul>
            <li>Die ersten 3 Bytes (<span style="color:#38bdf8;"><code>D8:3A:DD</code></span>) sind die <strong>OUI (Organizationally Unique Identifier)</strong> — sie verraten den Hersteller (hier z. B. Raspberry Pi!).</li>
            <li>Die letzten 3 Bytes (<span style="color:#f59e0b;"><code>4F:19:0B</code></span>) sind die individuelle Gerätenummer.</li>
            <li><strong>Broadcast-MAC:</strong> <code>FF:FF:FF:FF:FF:FF</code> bedeutet „An ALLE Geräte im selben lokalen Netzwerk!“.</li>
          </ul>
          <p><strong>Wichtig:</strong> Eine MAC-Adresse gilt immer nur <em>innerhalb deines lokalen Netzwerks</em> (bis zum nächsten Router). Im globalen Internet wird nicht nach MAC-Adressen geroutet, sondern nach IP-Adressen!</p>
        `
      },
      {
        title: "4.2 Aufbau eines echten Ethernet-II-Frames",
        html: `
          <p>Auf Layer 2 werden Daten in sogenannte <strong>Ethernet-Frames</strong> verpackt. Jedes einzelne Frame hat eine feste Struktur:</p>
          <div class="diagram-box">
            <svg viewBox="0 0 650 95" width="650" height="95">
              <rect x="10" y="20" width="75" height="45" rx="5" fill="#334155"/><text x="47" y="40" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="bold">Präambel</text><text x="47" y="55" text-anchor="middle" fill="#94a3b8" font-size="9">8 Bytes</text>
              <rect x="90" y="20" width="105" height="45" rx="5" fill="#0f766e"/><text x="142" y="40" text-anchor="middle" fill="#ccfbf1" font-size="10" font-weight="bold">Ziel-MAC</text><text x="142" y="55" text-anchor="middle" fill="#99f6e4" font-size="9">6 Bytes</text>
              <rect x="200" y="20" width="105" height="45" rx="5" fill="#0e7490"/><text x="252" y="40" text-anchor="middle" fill="#cffafe" font-size="10" font-weight="bold">Quell-MAC</text><text x="252" y="55" text-anchor="middle" fill="#a5f3fc" font-size="9">6 Bytes</text>
              <rect x="310" y="20" width="80" height="45" rx="5" fill="#6d28d9"/><text x="350" y="40" text-anchor="middle" fill="#ede9fe" font-size="10" font-weight="bold">EtherType</text><text x="350" y="55" text-anchor="middle" fill="#ddd6fe" font-size="9">2 Bytes</text>
              <rect x="395" y="20" width="170" height="45" rx="5" fill="#b45309"/><text x="480" y="40" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="bold">Nutzdaten (IP-Paket)</text><text x="480" y="55" text-anchor="middle" fill="#fde68a" font-size="9">46 – 1500 Bytes (MTU)</text>
              <rect x="570" y="20" width="70" height="45" rx="5" fill="#475569"/><text x="605" y="40" text-anchor="middle" fill="#f1f5f9" font-size="10" font-weight="bold">FCS</text><text x="605" y="55" text-anchor="middle" fill="#cbd5e1" font-size="9">4 Bytes</text>
            </svg>
            <div class="diagram-caption">Der EtherType (z. B. 0x0800 = IPv4, 0x86DD = IPv6, 0x0806 = ARP) verrät dem Empfänger, welches Layer-3-Protokoll im Inneren steckt!</div>
          </div>
          <p>Die maximale Nutzdatengröße eines Standard-Ethernet-Frames beträgt <strong>1.500 Bytes</strong> — diesen berühmten Wert nennt man <strong>MTU (Maximum Transmission Unit)</strong>.</p>
        `
      },
      {
        title: "4.3 Wie ein Switch lernt (und warum Hubs ausgestorben sind)",
        html: `
          <p>Ein alter <strong>Hub</strong> (Layer 1) war eine dumme Mehrfachsteckdose: Alles, was an einem Port ankam, schickte er elektrisch an alle anderen Ports weiter. Ergebnis: ständige Datenkollisionen und jeder PC konnte den Datenverkehr aller anderen mitlesen.</p>
          <p>Ein moderner <strong>Switch</strong> (Layer 2) hingegen ist ein intelligenter Postsortierer mit einer eigenen <strong>MAC-Address-Table (CAM-Table)</strong>:</p>
          <ol>
            <li><strong>Learning:</strong> Wenn PC-A an Port 1 ein Frame sendet, schaut der Switch auf die <em>Quell-MAC</em> und notiert sofort: <code>MAC(PC-A) = Port 1</code>.</li>
            <li><strong>Forwarding:</strong> Schaut der Switch auf die <em>Ziel-MAC</em> und steht sie schon in seiner Tabelle (z. B. Port 2), leitet er das Frame <strong>nur noch gezielt an Port 2</strong> weiter! Port 3 und 4 merken davon nichts.</li>
            <li><strong>Flooding:</strong> Kennt der Switch die Ziel-MAC noch nicht (oder es ist ein Broadcast <code>FF:FF:FF:FF:FF:FF</code>), flutet er das Frame an alle anderen Ports.</li>
            <li><strong>Aging:</strong> Bleibt ein Gerät längere Zeit still (meist 5 Minuten), löscht der Switch den Eintrag wieder, damit die Tabelle aktuell bleibt, falls du Kabel umsteckst.</li>
          </ol>
          <p><strong>Merke:</strong> Jeder Switch-Port bildet eine eigene <em>Kollisionsdomäne</em> (keine Kollisionen mehr!), aber alle Ports eines Standard-Switches zusammen bilden noch <strong>eine gemeinsame Broadcast-Domäne</strong> (erst ein Router oder VLAN trennt Broadcasts!).</p>
        `
      },
      {
        title: "4.4 ARP (Address Resolution Protocol) — „Wer hat diese IP?“",
        html: `
          <p>Stell dir vor, du bist neu in einem großen Raum voller Menschen (dein LAN). Du weißt, dass du eine Nachricht an „Lisa“ (IP <code>192.168.1.20</code>) abgeben musst — aber du weißt nicht, wie Lisa aussieht (ihre MAC-Adresse). Was tust du?</p>
          <ol>
            <li><strong>ARP Request (Broadcast an FF:FF:FF:FF:FF:FF):</strong> Du rufst laut in den Raum: <em>„Hallo alle! Wer hat die IP 192.168.1.20? Bitte gib mir deine MAC-Adresse!“</em></li>
            <li><strong>ARP Reply (Unicast):</strong> Alle ignorieren den Ruf — nur Lisa antwortet dir direkt: <em>„Ich bin 192.168.1.20, meine MAC ist BB:11:22:33:44:02!“</em></li>
            <li><strong>ARP-Cache:</strong> Du schreibst dir das auf einen Zettel (deinen lokalen ARP-Cache), damit du beim nächsten Paket nicht wieder rufen musst!</li>
          </ol>
          <div class="callout danger">
            <strong>🛡 Sicherheits-Risiko ARP-Spoofing:</strong>
            Weil ARP komplett auf Vertrauen basiert, kann ein Angreifer im selben WLAN ungefragt lügen: „Ich bin der Router 192.168.1.1, schickt alles an meine MAC!“ So leitet er deinen gesamten Datenverkehr über seinen Laptop um (Man-in-the-Middle).
          </div>
        `
      }
    ],
    osPractice: {
      title: "Praxis: MAC-Adressen & echte ARP-Tabelle deines LANs ansehen",
      intro: "Pinge zuerst deinen Router an und schau danach in deine ARP-Tabelle — du siehst live, wie dein OS die Router-MAC gespeichert hat:",
      linux: {
        cmd: "ip link show\nip neigh show\n# Ausgabe z. B.: 192.168.1.1 dev eth0 lladdr aa:bb:cc:dd:ee:01 REACHABLE",
        desc: "<code>lladdr</code> steht für Link-Layer Address — also die gelernte MAC-Adresse des Nachbarn."
      },
      windows: {
        cmd: "getmac /v\narp -a\n# Zeigt für jedes Interface alle gelernten IP-zu-MAC-Zuordnungen (dynamisch & statisch).",
        desc: "Einträge wie <code>ff-ff-ff-ff-ff-ff</code> sind die statischen Broadcast-Einträge."
      }
    },
    lab: {
      id: "switch-arp",
      title: "Interaktiver Ethernet-Switch & ARP-Simulator",
      subtitle: "Sende Frames zwischen PC-A, B, C und D — beobachte live, wie der Switch seine MAC-Tabelle aufbaut, flutet und gezielt weiterleitet!"
    },
    quiz: [
      {
        id: "m4q1",
        type: "mc",
        question: "Wofür stehen die ersten 3 Bytes (24 Bit) einer MAC-Adresse (OUI)?",
        options: [
          "Für das Land des Benutzers",
          "Für die Herstellerkennung (z. B. Intel, Apple, Raspberry Pi)",
          "Für die IP-Adresse des Routers",
          "Für die maximale Geschwindigkeit"
        ],
        correct: 1,
        explanation: "OUI (Organizationally Unique Identifier) wird zentral von der IEEE an Hardware-Hersteller vergeben."
      },
      {
        id: "m4q2",
        type: "mc",
        question: "Welcher Wert ist die Standard-MTU (maximale Nutzdatengröße) eines normalen Ethernet-Frames?",
        options: ["512 Bytes", "1.024 Bytes", "1.500 Bytes", "65.535 Bytes"],
        correct: 2,
        explanation: "Die Standard-Ethernet-MTU beträgt exakt 1.500 Bytes."
      },
      {
        id: "m4q3",
        type: "mc",
        question: "Anhand welcher Adresse im ankommenden Frame LERNT ein Switch neue Einträge für seine MAC-Tabelle?",
        options: ["Anhand der Ziel-MAC", "Anhand der Quell-MAC", "Anhand der Ziel-IP", "Anhand des TCP-Ports"],
        correct: 1,
        explanation: "Ein Switch merkt sich immer: 'Die Quell-MAC dieses Frames kam gerade über Port X herein — also hängt dieses Gerät an Port X!'"
      },
      {
        id: "m4q4",
        type: "mc",
        question: "Was ist der Unterschied zwischen einem ARP Request und einem ARP Reply?",
        options: [
          "ARP Request ist ein Broadcast an alle, ARP Reply ist ein gezielter Unicast zurück an den Fragesteller",
          "Beide sind immer Broadcasts",
          "ARP Request nutzt IPv6, ARP Reply nutzt IPv4",
          "ARP Reply wird vom DNS-Server geschickt"
        ],
        correct: 0,
        explanation: "Da man die Ziel-MAC noch nicht kennt, muss der Request an alle (Broadcast) gehen; die Antwort geht direkt (Unicast) an den Absender."
      },
      {
        id: "m4q5",
        type: "mc",
        question: "Welches Gerät trennt eine Broadcast-Domäne?",
        options: ["Ein Hub", "Ein einfacher unkonfigurierter Switch", "Ein Router (Layer 3)", "Ein Cat6a-Kabel"],
        correct: 2,
        explanation: "Router leiten Layer-2-Broadcasts (FF:FF:FF:FF:FF:FF) grundsätzlich nicht in andere Netze weiter — sie begrenzen Broadcast-Domänen."
      },
      {
        id: "m4q6",
        type: "input",
        question: "Wie viele Bytes lang ist eine MAC-Adresse? (Nur die Zahl)",
        placeholder: "z. B. 4",
        accepted: ["6", "sechs"],
        explanation: "48 Bit ÷ 8 = 6 Bytes (dargestellt als 6 Hex-Paare)."
      },
      {
        id: "m4q7",
        type: "mc",
        question: "Welches Feld im Ethernet-II-Header verrät dem Betriebssystem, ob im Frame ein IPv4-Paket (0x0800), ein IPv6-Paket (0x86DD) oder eine ARP-Nachricht (0x0806) steckt?",
        options: ["Präambel", "Quell-MAC", "EtherType", "FCS-Trailer"],
        correct: 2,
        explanation: "Das 2-Byte-Feld 'EtherType' kennzeichnet das gekapselte Layer-3-Protokoll im Inneren des Frames."
      }
    ]
  }
);
