/* ==========================================================================
   NetCraft Academy — PHASE 2: Adressierung & Routing (Module 5 bis 8 · ~10,5h)
   Binärsystem von Null, IPv4, Subnetting/CIDR, Routing/NAT & IPv6
   ========================================================================== */

window.NETCRAFT_LESSONS = window.NETCRAFT_LESSONS || [];

window.NETCRAFT_LESSONS.push(
  /* ========================================================================
     MODUL 5: Binärsystem, Hexadezimal & IPv4-Grundlagen (Von Null erklärt!)
     ======================================================================== */
  {
    id: 5,
    phase: "Phase 2: Adressierung & Routing",
    title: "Binärsystem, Hexadezimal & IPv4-Grundlagen (Von Null erklärt)",
    shortTitle: "Binärsystem & IPv4-Basis",
    category: "Adressierung",
    durationMin: 150,
    bannerImage: "assets/images/binary-subnet.jpg",
    summary: "Keine Angst vor Binärzahlen! Hier lernst du in 15 Minuten das 8-Bit-System so einfach, dass du jede IPv4-Adresse im Kopf lesen kannst — plus Private IPs, Loopback und APIPA.",
    goals: [
      "Beliebige Zahlen von 0 bis 255 sicher zwischen Dezimal und Binär umrechnen",
      "Hexadezimalzahlen (0–9, A–F) für MAC- und IPv6-Adressen verstehen",
      "Den 32-Bit-Aufbau einer IPv4-Adresse (4 Oktette) sowie Netz- und Hostanteil erklären",
      "Alle privaten RFC-1918-Bereiche, Loopback (127.0.0.1) und APIPA (169.254.x.x) sicher erkennen"
    ],
    sections: [
      {
        title: "5.1 Das Binärsystem — Der genial einfache 8-Schalter-Trick",
        html: `
          <p>Im Alltag rechnen wir im <strong>Dezimalsystem</strong> (Basis 10: Einer, Zehner, Hunderter). Computer kennen aber nur <strong>0 (AUS)</strong> und <strong>1 (AN)</strong> — das <strong>Binärsystem</strong> (Basis 2). Jede Stelle von rechts nach links verdoppelt sich einfach!</p>
          <p>Für IPv4 brauchst du immer nur genau <strong>8 Stellen (1 Byte / 1 Oktett)</strong>. Schreib dir diese 8 magischen Zahlen auf — sie sind dein Schlüssel für das gesamte Subnetting:</p>
          <div class="table-wrap">
            <table class="data-table" style="text-align:center;font-family:var(--font-mono);">
              <thead><tr><th>2⁷</th><th>2⁶</th><th>2⁵</th><th>2⁴</th><th>2³</th><th>2²</th><th>2¹</th><th>2⁰</th></tr></thead>
              <tbody>
                <tr style="font-weight:800;color:var(--accent-cyan);font-size:1.05rem;"><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr>
                <tr><td><strong>1</strong></td><td><strong>1</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Beispiel 1 (Binär → Dezimal):</strong> Bei <code>11000000</code> sind nur die ersten beiden Schalter AN → <code>128 + 64 = <strong>192</strong></code>!</p>
          <p><strong>Beispiel 2 (Dezimal → Binär):</strong> Wie schreibt man <code>168</code> binär? Gehe einfach von links nach rechts und ziehe ab, was hineinpasst:</p>
          <ul>
            <li>Passt <strong>128</strong> in 168? <strong>Ja (1)</strong>! Rest: 168 − 128 = 40.</li>
            <li>Passt <strong>64</strong> in 40? Nein (0).</li>
            <li>Passt <strong>32</strong> in 40? <strong>Ja (1)</strong>! Rest: 40 − 32 = 8.</li>
            <li>Passt <strong>16</strong> in 8? Nein (0).</li>
            <li>Passt <strong>8</strong> in 8? <strong>Ja (1)</strong>! Rest: 0 → alle übrigen Bits sind 0.</li>
            <li>Ergebnis: <code>10101000</code> (= 128 + 32 + 8 = 168)! 🎉</li>
          </ul>
          <details class="deep-dive">
            <summary>🔎 Bonus: Kurz-Crashkurs Hexadezimal (für MAC &amp; IPv6)</summary>
            <div class="deep-dive-body">
              Weil lange Binärketten unübersichtlich sind, fasst man im <strong>Hexadezimalsystem (Basis 16)</strong> immer <strong>4 Bits zu einer Ziffer</strong> zusammen: <code>0–9</code> für 0 bis 9, und danach <code>A=10, B=11, C=12, D=13, E=14, F=15</code>.<br>
              Deshalb ist <code>1111 1111</code> (255) hexadezimal einfach <code>FF</code> — genau daher kommt die Broadcast-MAC <code>FF:FF:FF:FF:FF:FF</code>!
            </div>
          </details>
        `
      },
      {
        title: "5.2 Aufbau einer IPv4-Adresse (32 Bit = 4 Oktette)",
        html: `
          <p>Eine IPv4-Adresse ist für den Computer eigentlich eine einzige 32-stellige Binärzahl. Für uns Menschen teilt man sie in <strong>4 Oktette à 8 Bit</strong> (jeweils 0 bis 255), getrennt durch Punkte:</p>
          <pre><code>Dezimal:   192      .   168      .    1       .   42
Binär:   11000000   . 10101000   . 00000001   . 00101010</code></pre>
          <p>Jede IP-Adresse besteht aus zwei Teilen:</p>
          <ul>
            <li><strong>Netzanteil (wie die Postleitzahl &amp; Straße):</strong> Identifiziert, in welchem Netzwerk sich der Computer befindet.</li>
            <li><strong>Hostanteil (wie die Hausnummer):</strong> Identifiziert den konkreten Computer innerhalb dieses Netzwerks.</li>
          </ul>
          <p>Zwei Computer können nur dann <em>direkt über den Switch</em> miteinander sprechen, wenn ihr <strong>Netzanteil identisch</strong> ist! Ist der Netzanteil verschieden, muss zwingend ein Router vermitteln.</p>
        `
      },
      {
        title: "5.3 Öffentliche vs. Private IPv4-Adressen (RFC 1918) & Spezialbereiche",
        html: `
          <p>Mit 32 Bit gibt es genau 2³² = <strong>4.294.967.296</strong> (ca. 4,3 Milliarden) mögliche IPv4-Adressen. Bei über 8 Milliarden Menschen und dutzenden Geräten pro Haushalt reicht das längst nicht mehr!</p>
          <p>Die Rettung waren <strong>private IPv4-Bereiche (RFC 1918)</strong>: Diese dürfen in Millionen von Heim- und Firmennetzen weltweit <em>gleichzeitig immer wieder neu verwendet</em> werden, sind aber im öffentlichen Internet nicht direkt erreichbar:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bereich (CIDR)</th><th>Von – Bis</th><th>Typische Nutzung</th></tr></thead>
              <tbody>
                <tr><td><code>10.0.0.0/8</code></td><td>10.0.0.0 – 10.255.255.255</td><td>Große Unternehmen, Cloud-Netze (AWS/Azure/GCP), VPNs</td></tr>
                <tr><td><code>172.16.0.0/12</code></td><td>172.16.0.0 – 172.31.255.255</td><td>Mittlere Netze &amp; Standard bei <strong>Docker-Containern</strong></td></tr>
                <tr><td><code>192.168.0.0/16</code></td><td>192.168.0.0 – 192.168.255.255</td><td>Heimrouter (Fritz!Box <code>192.168.178.x</code>, Telekom <code>192.168.2.x</code>)</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Weitere lebenswichtige Spezial-Adressen:</h3>
          <ul>
            <li><code>127.0.0.1</code> (<code>127.0.0.0/8</code>): <strong>Loopback / localhost</strong> — dein PC spricht mit sich selbst (Netzwerkkarte wird gar nicht verlassen!).</li>
            <li><code>169.254.0.0/16</code>: <strong>APIPA (Link-Local)</strong> — automatische Notfall-IP, wenn kein DHCP-Server antwortet!</li>
            <li><code>224.0.0.0/4</code>: <strong>Multicast</strong> — ein Paket an eine bestimmte Gruppe von Empfängern (z. B. IPTV, mDNS).</li>
            <li><code>255.255.255.255</code>: <strong>Limited Broadcast</strong> — an alle Hosts im eigenen Subnetz.</li>
          </ul>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Deine private LAN-IP vs. deine öffentliche Internet-IP",
      intro: "Vergleiche deine private Adresse auf dem PC mit der öffentlichen IP, unter der dich das Internet sieht:",
      linux: {
        cmd: "ip -4 -brief addr                 # Zeigt deine private LAN-IP (z. B. 192.168.x.x)\ncurl -s https://api.ipify.org     # Zeigt deine öffentliche IPv4-Adresse im Internet",
        desc: "Du wirst sehen: Dein PC hat eine private RFC-1918-IP, aber nach außen tritt dein Router mit einer komplett anderen öffentlichen IP auf!"
      },
      windows: {
        cmd: "ipconfig | findstr IPv4\n(Invoke-RestMethod https://api.ipify.org)   # Deine öffentliche IP in PowerShell",
        desc: "Zwischen beiden Adressen übersetzt dein Router per NAT (mehr dazu in Modul 7!)."
      }
    },
    lab: {
      id: "binary-trainer",
      title: "Interaktiver 8-Bit Binär-Schalter & Umrechnungs-Trainer",
      subtitle: "Klicke die 8 Bits (128 bis 1) an und aus, sieh sofort Dezimal- & Hex-Wert — und löse mindestens 2 Zufallszahlen!"
    },
    quiz: [
      {
        id: "m5q1",
        type: "input",
        question: "Welche Dezimalzahl entspricht der 8-Bit-Binärzahl 11000000?",
        placeholder: "Zahl von 0 bis 255",
        accepted: ["192"],
        explanation: "128 + 64 = 192."
      },
      {
        id: "m5q2",
        type: "input",
        question: "Welche Dezimalzahl entspricht der 8-Bit-Binärzahl 00001010?",
        placeholder: "Zahl von 0 bis 255",
        accepted: ["10"],
        explanation: "Die Bits für 8 und 2 sind gesetzt: 8 + 2 = 10."
      },
      {
        id: "m5q3",
        type: "mc",
        question: "Welche der folgenden IPv4-Adressen ist eine ÖFFENTLICHE (nicht private) Adresse?",
        options: ["10.200.5.1", "172.31.255.10", "172.32.0.1", "192.168.0.55"],
        correct: 2,
        explanation: "Der private 172er-Bereich endet bei 172.31.255.255! 172.32.0.1 ist bereits öffentlich."
      },
      {
        id: "m5q4",
        type: "mc",
        question: "Was bedeutet die IP-Adresse 127.0.0.1?",
        options: [
          "Standard-Router-Adresse",
          "Loopback-Adresse (localhost) — zeigt immer auf den eigenen Rechner",
          "Google DNS-Server",
          "APIPA-Fehleradresse"
        ],
        correct: 1,
        explanation: "127.0.0.1 ist die universelle Loopback-Adresse jedes TCP/IP-Hosts."
      },
      {
        id: "m5q5",
        type: "mc",
        question: "Welchen Dezimalwert hat die Hexadezimalzahl 'FF' (binär 11111111)?",
        options: ["128", "254", "255", "256"],
        correct: 2,
        explanation: "128+64+32+16+8+4+2+1 = 255 (hexadezimal 15×16 + 15 = 255)."
      },
      {
        id: "m5q6",
        type: "mc",
        question: "Warum darf man eine Adresse wie 192.168.1.300 NICHT vergeben?",
        options: [
          "Weil 300 größer ist als der Maximalwert eines 8-Bit-Oktetts (255)",
          "Weil nur gerade Zahlen erlaubt sind",
          "Weil 192.168 für IPv6 reserviert ist",
          "Weil das dritte Oktett immer 0 sein muss"
        ],
        correct: 0,
        explanation: "Jedes Oktett hat exakt 8 Bit → minimaler Wert 0, maximaler Wert 255."
      },
      {
        id: "m5q7",
        type: "match",
        question: "Ordne jeden besonderen IPv4-Adressbereich seiner genauen Bedeutung zu!",
        pairs: [
          { left: "10.0.0.0/8 & 192.168.0.0/16", right: "Private RFC-1918-Netze (LAN / Firma / Cloud)" },
          { left: "127.0.0.1", right: "Loopback / localhost (eigener Rechner)" },
          { left: "169.254.0.0/16", right: "APIPA (Notfall-IP wenn DHCP fehlt)" },
          { left: "255.255.255.255", right: "Limited Broadcast an alle Hosts im Subnetz" }
        ],
        explanation: "Diese vier Adresskategorien begegnen dir im Netzwerk-Alltag ständig!"
      }
    ]
  },

  /* ========================================================================
     MODUL 6: Subnetting & CIDR meistern — Schritt für Schritt
     ======================================================================== */
  {
    id: 6,
    phase: "Phase 2: Adressierung & Routing",
    title: "Subnetting & CIDR meistern — Schritt für Schritt ohne Kopfzerbrechen",
    shortTitle: "Subnetting & CIDR",
    category: "Adressierung",
    durationMin: 180,
    summary: "Das Thema, vor dem viele zurückschrecken — hier wird es glasklar! Lerne die Subnetzmaske, bitweises UND, den genialen Blockgrößen-Trick und wie du ein Firmennetz sauber per VLSM aufteilst.",
    goals: [
      "Subnetzmasken und CIDR-Notation (/8 bis /30) ineinander umrechnen",
      "Mit dem Blockgrößen-Trick in 15 Sekunden Netzadresse, Broadcast & Host-Bereich berechnen",
      "Erklären, warum man Netzwerke überhaupt in kleinere Subnetze unterteilt",
      "VLSM (Variable Length Subnet Masking) an einem realistischen Firmenbeispiel anwenden"
    ],
    sections: [
      {
        title: "6.1 Warum überhaupt Subnetting?",
        html: `
          <p>Stell dir eine Firma mit 500 Mitarbeitern, 50 Servern, 100 Gästen und 80 Smart-Sensoren vor. Würdest du alle in <strong>ein einziges riesiges Netz</strong> stecken, gäbe es drei massive Probleme:</p>
          <ol>
            <li><strong>Broadcast-Sturm:</strong> Jede ARP- oder DHCP-Anfrage erreicht alle 730 Geräte gleichzeitig und bremst das Netz aus.</li>
            <li><strong>Null Sicherheit:</strong> Ein Gast im Wartezimmer könnte direkt auf den Buchhaltungs-Server zugreifen!</li>
            <li><strong>Adressverschwendung:</strong> Für eine simple Verbindung zwischen zwei Routern brauchst du nur 2 IPs — kein ganzes /24-Netz mit 254 Adressen!</li>
          </ol>
          <p><strong>Subnetting</strong> schneidet einen großen IP-Block sauber in maßgeschneiderte Teilnetze (Subnetze).</p>
        `
      },
      {
        title: "6.2 Die Subnetzmaske & CIDR — Wo endet die Straße, wo beginnt das Haus?",
        html: `
          <p>Eine <strong>Subnetzmaske</strong> besteht aus einer ununterbrochenen Folge von Einsen (<code>1</code> = Netzanteil), gefolgt von Nullen (<code>0</code> = Hostanteil). Die <strong>CIDR-Notation</strong> zählt einfach diese Einsen:</p>
          <pre><code>/24  =  11111111.11111111.11111111.00000000  =  255.255.255.0   (8 Host-Bits → 2⁸-2 = 254 Hosts)
/25  =  11111111.11111111.11111111.10000000  =  255.255.255.128 (7 Host-Bits → 2⁷-2 = 126 Hosts)
/26  =  11111111.11111111.11111111.11000000  =  255.255.255.192 (6 Host-Bits → 2⁶-2 =  62 Hosts)
/27  =  11111111.11111111.11111111.11100000  =  255.255.255.224 (5 Host-Bits → 2⁵-2 =  30 Hosts)
/28  =  11111111.11111111.11111111.11110000  =  255.255.255.240 (4 Host-Bits → 2⁴-2 =  14 Hosts)
/30  =  11111111.11111111.11111111.11111100  =  255.255.255.252 (2 Host-Bits → 2²-2 =   2 Hosts)</code></pre>
          <div class="callout tip">
            <strong>💡 Merksatz: Immer − 2!</strong>
            In jedem Subnetz sind zwei Adressen tabu für normale Computer:<br>
            1. Die <strong>allererste Adresse</strong> = <strong>Netzadresse</strong> (Name des Subnetzes, alle Host-Bits = 0).<br>
            2. Die <strong>allerletzte Adresse</strong> = <strong>Broadcast-Adresse</strong> (an alle im Subnetz, alle Host-Bits = 1).
          </div>
        `
      },
      {
        title: "6.3 Der Blockgrößen-Trick — Subnetting in 15 Sekunden im Kopf!",
        html: `
          <p>Du musst im Alltag keine 32 Bits von Hand mit UND verknüpfen. Nutze den Profi-Trick mit der <strong>Blockgröße</strong> (funktioniert für jedes Subnetz von <code>/24</code> bis <code>/30</code>):</p>
          <p><strong>Aufgabe:</strong> Gegeben ist <code>192.168.50.140 /26</code>. Finde Netzadresse, Ersten Host, Letzten Host und Broadcast!</p>
          <ol>
            <li><strong>Host-Bits zählen:</strong> <code>32 − 26 = 6</code> Host-Bits.</li>
            <li><strong>Blockgröße berechnen:</strong> <code>2⁶ = <strong>64</strong></code> (oder <code>256 − 192 = 64</code>). Das heißt, die Subnetze springen immer in 64er-Schritten: <code>.0</code>, <code>.64</code>, <code>.128</code>, <code>.192</code>!</li>
            <li><strong>Passenden Block für .140 finden:</strong> 140 liegt zwischen <code>128</code> und <code>191</code>!</li>
            <li><strong>Ergebnis ablesen:</strong>
              <ul>
                <li><strong>Netzadresse:</strong> <code>192.168.50.128</code></li>
                <li><strong>Erster nutzbarer Host:</strong> <code>192.168.50.129</code></li>
                <li><strong>Letzter nutzbarer Host:</strong> <code>192.168.50.190</code></li>
                <li><strong>Broadcast-Adresse:</strong> <code>192.168.50.191</code> (eins vor dem nächsten Block .192!)</li>
                <li><strong>Nutzbare Hosts:</strong> <code>64 − 2 = 62</code></li>
              </ul>
            </li>
          </ol>
        `
      },
      {
        title: "6.4 Praxis-Beispiel: VLSM (Ein ganzes Büro planen)",
        html: `
          <p>Angenommen, dir gehört der Block <code>192.168.10.0/24</code> (256 IPs). Du brauchst drei getrennte Netze: <strong>Büro (100 PCs)</strong>, <strong>Gäste (50 Handys)</strong> und <strong>Server (20 Server)</strong>. Regel bei <strong>VLSM</strong>: Immer mit dem <strong>größten Bedarf anfangen</strong>!</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Abteilung</th><th>Bedarf</th><th>Gewähltes CIDR</th><th>Netzadresse</th><th>Nutzbarer Bereich</th><th>Broadcast</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Büro</strong></td><td>100 Hosts</td><td><code>/25</code> (126 Hosts)</td><td><code>192.168.10.0/25</code></td><td>.1 – .126</td><td>.127</td></tr>
                <tr><td><strong>2. Gäste</strong></td><td>50 Hosts</td><td><code>/26</code> (62 Hosts)</td><td><code>192.168.10.128/26</code></td><td>.129 – .190</td><td>.191</td></tr>
                <tr><td><strong>3. Server</strong></td><td>20 Hosts</td><td><code>/27</code> (30 Hosts)</td><td><code>192.168.10.192/27</code></td><td>.193 – .222</td><td>.223</td></tr>
                <tr><td><em>Reserve</em></td><td>—</td><td><code>/27</code> frei</td><td><code>192.168.10.224/27</code></td><td colspan="2">Noch 32 IPs frei für zukünftiges Wachstum!</td></tr>
              </tbody>
            </table>
          </div>
          <p>Genial, oder? Kein einziges Subnetz überlappt sich, und du hast sogar noch Platz in Reserve!</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 96" width="640" height="96">
              <text x="320" y="18" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">Visuelle VLSM-Aufteilung von 192.168.10.0/24 (256 Adressen gesamt)</text>
              <rect x="20" y="30" width="300" height="42" rx="5" fill="#0ea5e9"/>
              <text x="170" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Büro: /25 (.0 – .127)</text>
              <text x="170" y="64" text-anchor="middle" fill="#e0f2fe" font-size="9">128 IPs (126 Hosts)</text>

              <rect x="324" y="30" width="150" height="42" rx="5" fill="#8b5cf6"/>
              <text x="399" y="49" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Gäste: /26</text>
              <text x="399" y="64" text-anchor="middle" fill="#ede9fe" font-size="9">.128 – .191 (62)</text>

              <rect x="478" y="30" width="70" height="42" rx="5" fill="#10b981"/>
              <text x="513" y="49" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">Srv /27</text>
              <text x="513" y="64" text-anchor="middle" fill="#d1fae5" font-size="8">.192-.223</text>

              <rect x="552" y="30" width="68" height="42" rx="5" fill="#334155" stroke="#64748b" stroke-dasharray="4 3"/>
              <text x="586" y="49" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="bold">Frei /27</text>
              <text x="586" y="64" text-anchor="middle" fill="#94a3b8" font-size="8">.224-.255</text>
            </svg>
          </div>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Subnetz-Zugehörigkeit unter Linux & Windows prüfen",
      intro: "Schau dir auf deinem eigenen Rechner an, welches Subnetz gerade aktiv ist und welche Broadcast-Adresse dazugehört:",
      linux: {
        cmd: "ip -4 addr show\n# Beispiel: inet 192.168.178.42/24 brd 192.168.178.255\n# Netzadresse: 192.168.178.0 | Broadcast: 192.168.178.255 | Nutzbar: .1 bis .254",
        desc: "Wenn du auch <code>ipcalc</code> installierst (<code>ipcalc 192.168.50.140/26</code>), rechnet Linux jedes Subnetz direkt im Terminal vor."
      },
      windows: {
        cmd: "Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength",
        desc: "Achte auf <code>PrefixLength</code> — das ist direkt deine CIDR-Zahl (z. B. 24)."
      }
    },
    lab: {
      id: "subnet-calc",
      title: "Interaktiver IPv4-Subnetting-Visualizer & Profi-Rechentrainer",
      subtitle: "Schiebe den CIDR-Slider, beobachte Netz- und Host-Bits live und teste dich mit dem „Zufalls-Übung“-Trainer!"
    },
    quiz: [
      {
        id: "m6q1",
        type: "mc",
        question: "Wie viele nutzbare Host-Adressen bietet ein /27-Subnetz?",
        options: ["32", "30", "14", "62"],
        correct: 1,
        explanation: "32 - 27 = 5 Host-Bits. 2^5 - 2 = 32 - 2 = 30 nutzbare Hosts."
      },
      {
        id: "m6q2",
        type: "input",
        question: "Berechne die Netzadresse für die IP 192.168.20.75/26!",
        placeholder: "192.168.20.?",
        accepted: ["192.168.20.64"],
        explanation: "Blockgröße bei /26 ist 64 (Blöcke: 0, 64, 128, 192). 75 liegt im Block 64–127 → Netzadresse 192.168.20.64."
      },
      {
        id: "m6q3",
        type: "input",
        question: "Wie lautet die Broadcast-Adresse für dasselbe Subnetz 192.168.20.64/26?",
        placeholder: "192.168.20.?",
        accepted: ["192.168.20.127"],
        explanation: "Der nächste 64er-Block startet bei .128 → Broadcast ist eins davor: 192.168.20.127."
      },
      {
        id: "m6q4",
        type: "mc",
        question: "Welche Subnetzmaske gehört zu /28?",
        options: ["255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.252"],
        correct: 2,
        explanation: "Im 4. Oktett sind 4 Netz-Bits gesetzt: 128 + 64 + 32 + 16 = 240 → 255.255.255.240."
      },
      {
        id: "m6q5",
        type: "mc",
        question: "Liegen 10.0.1.50/25 und 10.0.1.140/25 im SELBEN Subnetz?",
        options: [
          "Ja, beide starten mit 10.0.1",
          "Nein! .50 liegt im ersten /25-Netz (.0–.127) und .140 im zweiten /25-Netz (.128–.255)",
          "Nur unter Linux",
          "Nur wenn DHCP aktiv ist"
        ],
        correct: 1,
        explanation: "Bei /25 ist die Grenze genau bei 128! Die beiden PCs brauchen also einen Router, um miteinander zu sprechen."
      },
      {
        id: "m6q6",
        type: "mc",
        question: "Welche goldene Regel gilt beim Planen von Subnetzen mit VLSM?",
        options: [
          "Immer mit dem kleinsten Subnetz beginnen",
          "Immer mit dem größten Host-Bedarf zuerst beginnen",
          "Nur /24-Netze verwenden",
          "Alle Broadcast-Adressen weglassen"
        ],
        correct: 1,
        explanation: "Beginnt man mit dem größten Subnetz, bleiben die folgenden Blockgrenzen sauber ausgerichtet und es entstehen keine Überlappungen."
      },
      {
        id: "m6q7",
        type: "input",
        question: "Wie viele nutzbare Hosts hat ein /30-Punkt-zu-Punkt-Subnetz zwischen zwei Routern? (Nur die Zahl)",
        placeholder: "z. B. 4",
        accepted: ["2", "zwei"],
        explanation: "Bei /30 bleiben 2 Host-Bits → 2^2 - 2 = 2 nutzbare Host-Adressen."
      }
    ]
  },

  /* ========================================================================
     MODUL 7: Routing, Gateways, ICMP & NAT/PAT
     ======================================================================== */
  {
    id: 7,
    phase: "Phase 2: Adressierung & Routing",
    title: "Routing, Default Gateway, ICMP & NAT/PAT",
    shortTitle: "Routing, ICMP & NAT",
    category: "Layer 3",
    durationMin: 150,
    bannerImage: "assets/images/routing-globe.jpg",
    summary: "Wie findet ein Paket aus deinem Wohnzimmer den Weg zu einem Server in Kalifornien? Lerne Routing-Tabellen, Longest Prefix Match, OSPF/BGP, TTL/ICMP sowie das Geheimnis hinter NAT, PAT und Port-Forwarding.",
    goals: [
      "Die Routing-Entscheidung eines Hosts (lokal vs. Default Gateway) exakt erklären",
      "Routing-Tabellen lesen und Longest Prefix Match anwenden",
      "Statisches vs. Dynamisches Routing (OSPF, BGP) unterscheiden",
      "ICMP, TTL, MTU-Fragmentierung sowie NAT/PAT, DNAT (Port-Forwarding) & CG-NAT verstehen"
    ],
    sections: [
      {
        title: "7.1 Lokal oder Gateway? — Die wichtigste Entscheidung auf Layer 3",
        html: `
          <p>Jedes Mal, wenn dein PC ein IP-Paket senden möchte, führt er blitzschnell eine Prüfung anhand seiner eigenen IP und Subnetzmaske durch:</p>
          <ul>
            <li><strong>Fall A (Ziel im eigenen Subnetz):</strong> z. B. dein PC ist <code>192.168.1.42/24</code> und Ziel ist <code>192.168.1.50</code> → Beide gehören zu <code>192.168.1.0/24</code>! Der PC fragt per ARP die MAC von <code>.50</code> ab und sendet das Frame <strong>direkt über den Switch</strong>.</li>
            <li><strong>Fall B (Ziel in fremdem Subnetz):</strong> Ziel ist <code>8.8.8.8</code> → völlig anderes Netz! Dein PC schickt das Paket an sein <strong>Default Gateway</strong> (deinen Router, z. B. <code>192.168.1.1</code>).<br>
            <strong>Achtung — häufiges Missverständnis:</strong> Im IP-Header steht weiterhin Ziel-IP <code>8.8.8.8</code>, aber im Ethernet-Header steht die <strong>MAC-Adresse des Routers</strong>!</li>
          </ul>
          <p>An jedem weiteren Router unterwegs bleiben (ohne NAT) die <strong>IP-Adressen unverändert</strong> (Ende-zu-Ende), während der Router den Ethernet-Header abzieht und mit den <strong>neuen MAC-Adressen für den nächsten Hop</strong> neu verpackt!</p>
        `
      },
      {
        title: "7.2 Routing-Tabellen, Longest Prefix Match, OSPF & BGP",
        html: `
          <p>Ein Router besitzt eine <strong>Routing-Tabelle</strong> wie ein Wegweiser-Schild an einer Kreuzung. Passen mehrere Einträge auf eine Ziel-IP, gewinnt immer die Regel <strong>Longest Prefix Match</strong> (die spezifischste Route mit der größten CIDR-Zahl!):</p>
          <pre><code>Zielnetz         CIDR   Nächster Hop (Gateway)   Spezifität
10.20.30.0       /24    via 192.168.1.254        ← GEWINNT für 10.20.30.5! (24 Bits passen)
10.20.0.0        /16    via 192.168.1.253        (nur 16 Bits passen)
0.0.0.0          /0     via 84.12.99.1           (Default Route = "alles andere ins Internet")</code></pre>
          <h3>Wie kommen die Einträge in einen Router?</h3>
          <ul>
            <li><strong>Statisches Routing:</strong> Ein Admin trägt feste Routen manuell ein (einfach, gut für kleine Netze).</li>
            <li><strong>Dynamisches Routing (Intern — OSPF):</strong> Router in einer großen Firma tauschen automatisch ihre Netzwerkkarte aus und berechnen mit dem Dijkstra-Algorithmus den kürzesten Pfad.</li>
            <li><strong>Dynamisches Routing (Global — BGP):</strong> Das <strong>Border Gateway Protocol</strong> ist der „Klebstoff des Internets“! Damit tauschen Telekom, Cloudflare, Google und tausende ISPs (sogenannte <em>Autonome Systeme</em>) weltweite Routen aus.</li>
          </ul>
        `
      },
      {
        title: "7.3 ICMP, TTL & wie Traceroute wirklich funktioniert",
        html: `
          <p><strong>ICMP (Internet Control Message Protocol)</strong> transportiert keine Nutzerdaten, sondern Diagnose- und Fehlermeldungen auf Layer 3 (z. B. <code>Echo Request / Echo Reply</code> bei <code>ping</code>, oder <code>Destination Unreachable</code>).</p>
          <p>Jedes IP-Paket trägt eine <strong>TTL (Time to Live)</strong> (z. B. 64 bei Linux, 128 bei Windows). Jeder Router zieht 1 ab. Erreicht TTL = 0, wirft der Router das Paket weg und sendet <code>ICMP Time Exceeded</code> zurück.</p>
          <div class="callout tip">
            <strong>🪄 Der geniale Trick von <code>traceroute</code> / <code>tracert</code>:</strong>
            Traceroute sendet zuerst ein Paket mit <strong>TTL = 1</strong> → der 1. Router (dein Heimrouter) lässt es ablaufen und meldet sich zurück! Dann sendet es <strong>TTL = 2</strong> → der 2. Router (ISP) meldet sich! Dann TTL = 3, 4, 5 ... bis das Ziel erreicht ist. So wird jeder einzelne Router auf der Welt sichtbar!
          </div>
        `
      },
      {
        title: "7.4 NAT, PAT (Masquerading), Port-Forwarding & CG-NAT",
        html: `
          <p>Weil private IPs (<code>192.168.1.42</code>) im Internet nicht geroutet werden dürfen, übersetzt dein Heimrouter beim Rausgehen deine private IP in seine <strong>eine öffentliche IPv4-Adresse</strong> (z. B. <code>84.12.99.5</code>) — das nennt man <strong>SNAT / PAT (Port Address Translation / Masquerading)</strong>.</p>
          <p>Damit der Router Antworten aus dem Internet wieder dem richtigen Gerät (Laptop vs. Smartphone) zuordnen kann, führt er eine <strong>NAT-Tabelle</strong> mit Quell-Ports:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Internes Gerät (Privat)</th><th>Öffentliche Adresse (Router WAN)</th><th>Ziel im Internet</th></tr></thead>
              <tbody>
                <tr><td><code>192.168.1.42 : 51000</code></td><td><code>84.12.99.5 : 40122</code></td><td><code>8.8.8.8 : 443</code></td></tr>
                <tr><td><code>192.168.1.88 : 51000</code></td><td><code>84.12.99.5 : 40123</code></td><td><code>8.8.8.8 : 443</code></td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Port-Forwarding (DNAT):</strong> Feste Regel für <em>eingehende</em> Verbindungen von außen (z. B. eigener Web- oder Gameserver im Heimnetz).</li>
            <li><strong>CG-NAT (Carrier-Grade NAT / DS-Lite):</strong> Viele Kabel-/Mobilfunk-Anbieter teilen sich heute sogar 1 öffentliche IPv4 unter hunderten Kunden! Folge: Klassisches IPv4-Port-Forwarding von außen funktioniert dann nicht mehr — hier helfen <strong>IPv6</strong> oder VPN-Tunnel (z. B. Tailscale/WireGuard)!</li>
          </ul>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Routing-Tabelle & Hops ins Internet live verfolgen",
      intro: "Sieh dir deine Default-Route an und verfolge live die Router-Hops bis zu <code>1.1.1.1</code>:",
      linux: {
        cmd: "ip route show\ntraceroute -n 1.1.1.1\n# Tipp: '-n' verzichtet auf langsame DNS-Rückwärtsabfragen und ist blitzschnell!",
        desc: "Jede Zeile bei <code>traceroute</code> ist ein Router-Hop; Sternchen <code>* * *</code> bedeuten nur, dass dieser Router ICMP-Antworten blockt."
      },
      windows: {
        cmd: "route print -4\ntracert -d 1.1.1.1\n# '-d' schaltet DNS-Auflösung der Hops ab → deutlich schneller!",
        desc: "In <code>route print</code> siehst du auch die Spalte <strong>Metrik</strong>: Niedrigere Metrik = bevorzugter Pfad (z. B. LAN-Kabel gewinnt vor WLAN!)."
      }
    },
    lab: {
      id: "routing-nat",
      title: "Animierte Paket-Reise: Routing, TTL, MAC-Wechsel & NAT-Tabelle",
      subtitle: "Beobachte an jedem Hop, was konstant bleibt (Ziel-IP) und was sich dynamisch ändert (MAC-Adressen, TTL und NAT-Quell-IP)!"
    },
    quiz: [
      {
        id: "m7q1",
        type: "mc",
        question: "Eine Routing-Tabelle enthält 10.0.0.0/8, 10.5.0.0/16 und 10.5.2.0/24. Welche Route gewinnt für das Ziel 10.5.2.99?",
        options: ["10.0.0.0/8", "10.5.0.0/16", "10.5.2.0/24 (Longest Prefix Match)", "Alle drei gleichzeitig"],
        correct: 2,
        explanation: "Beim Longest Prefix Match gewinnt immer der Eintrag mit den meisten übereinstimmenden Präfix-Bits (/24 > /16 > /8)."
      },
      {
        id: "m7q2",
        type: "mc",
        question: "Welches Routing-Protokoll verbindet die großen Internetanbieter (Autonome Systeme) weltweit miteinander?",
        options: ["ARP", "BGP (Border Gateway Protocol)", "DHCP", "SMB"],
        correct: 1,
        explanation: "BGP ist das globale Exterior Gateway Protocol des Internets."
      },
      {
        id: "m7q3",
        type: "mc",
        question: "Wie findet 'traceroute' heraus, welche Router auf dem Weg zu einem Ziel liegen?",
        options: [
          "Es fragt Google Maps ab",
          "Es sendet Pakete mit schrittweise steigender TTL (1, 2, 3...) und sammelt die ICMP-Time-Exceeded-Antworten ein",
          "Es liest die MAC-Tabelle aller Internet-Switches",
          "Es nutzt DHCP-Broadcasts"
        ],
        correct: 1,
        explanation: "Jeder Router, bei dem TTL auf 0 fällt, meldet seine IP per ICMP Time Exceeded zurück."
      },
      {
        id: "m7q4",
        type: "mc",
        question: "Warum funktioniert klassisches IPv4-Port-Forwarding zu einem Heimserver oft nicht, wenn dein ISP 'CG-NAT / DS-Lite' einsetzt?",
        options: [
          "Weil du dir die öffentliche IPv4-Adresse mit anderen Kunden beim Provider teilst und keine eigene öffentliche IPv4 besitzt",
          "Weil Port-Forwarding nur mit WLAN geht",
          "Weil CG-NAT Port 80 verbietet",
          "Weil Linux kein NAT unterstützt"
        ],
        correct: 0,
        explanation: "Bei CG-NAT liegt eine zusätzliche NAT-Stufe beim Provider — eingehende IPv4-Verbindungen erreichen deinen Heimrouter gar nicht."
      },
      {
        id: "m7q5",
        type: "mc",
        question: "Was ändert sich an jedem Router-Hop (ohne NAT) auf dem Weg durch das Internet?",
        options: [
          "Quell- und Ziel-IP-Adresse",
          "Quell- und Ziel-MAC-Adresse sowie die TTL (sinkt um 1)",
          "Die TCP-Portnummern",
          "Gar nichts"
        ],
        correct: 1,
        explanation: "Layer-2-MACs gelten immer nur für den aktuellen Hop; die TTL wird von jedem Router um 1 dekrementiert."
      },
      {
        id: "m7q6",
        type: "input",
        question: "Wie lautet die CIDR-Schreibweise der IPv4-Default-Route ('alles andere')?",
        placeholder: "0.0.0.0/...",
        accepted: ["0.0.0.0/0"],
        explanation: "0.0.0.0/0 passt auf jede beliebige IPv4-Adresse, wenn keine spezifischere Route greift."
      }
    ]
  },

  /* ========================================================================
     MODUL 8: IPv6 — Die moderne Internet-Adressierung
     ======================================================================== */
  {
    id: 8,
    phase: "Phase 2: Adressierung & Routing",
    title: "IPv6 — 128 Bit, Kürzungsregeln, SLAAC & NDP verstehen",
    shortTitle: "IPv6 komplett verstanden",
    category: "Layer 3",
    durationMin: 150,
    summary: "IPv6 sieht auf den ersten Blick einschüchternd aus — ist aber eigentlich eleganter und sauberer als IPv4! Lerne die 2 Kürzungsregeln, alle Adresstypen (fe80::, ::1, Global Unicast), SLAAC ohne DHCP und NDP statt ARP.",
    goals: [
      "Die 128-Bit-Struktur von IPv6 (8 Hex-Blöcke à 16 Bit) sicher lesen",
      "Jede IPv6-Adresse nach den 2 offiziellen Regeln korrekt kürzen und wieder ausschreiben",
      "Global Unicast (2000::/3), Link-Local (fe80::/10), ULA (fc00::/7) und Loopback (::1) unterscheiden",
      "SLAAC (Autokonfiguration), NDP (statt ARP) und Dual-Stack verstehen"
    ],
    sections: [
      {
        title: "8.1 Warum IPv6? — 340 Sextillionen Adressen",
        html: `
          <p>IPv4 hat ~4,3 Milliarden Adressen — IPv6 verdoppelt nicht einfach die Länge, sondern vervierfacht sie auf <strong>128 Bit</strong>! Das ergibt <code>340.282.366.920.938.463.463.374.607.431.768.211.456</code> Adressen.</p>
          <p>Ein normales Heimnetz bekommt heute vom Provider typischerweise ein ganzes <code>/56</code>- oder <code>/64</code>-Netz — schon ein einziges <code>/64</code>-Subnetz enthält <strong>18 Trillionen (2⁶⁴)</strong> Adressen! Jedes Gerät bekommt eine eigene global erreichbare IPv6-Adresse, <strong>NAT wird überflüssig</strong>, und eine Firewall im Router schützt trotzdem vor ungewollten eingehenden Zugriffen.</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 90" width="640" height="90">
              <text x="320" y="16" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">Aufbau einer Global Unicast IPv6-Adresse (128 Bit gesamt)</text>
              <rect x="20" y="28" width="215" height="44" rx="6" fill="#1d4ed8"/>
              <text x="127" y="48" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Global Routing Prefix (48 Bit)</text>
              <text x="127" y="63" text-anchor="middle" fill="#bfdbfe" font-size="9">Vom ISP zugewiesen (z. B. 2001:0db8:abcd)</text>

              <rect x="240" y="28" width="110" height="44" rx="6" fill="#7c3aed"/>
              <text x="295" y="48" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Subnetz (16 Bit)</text>
              <text x="295" y="63" text-anchor="middle" fill="#ddd6fe" font-size="9">65.536 Subnetze!</text>

              <rect x="355" y="28" width="265" height="44" rx="6" fill="#0f766e"/>
              <text x="487" y="48" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Interface ID / Hostanteil (64 Bit)</text>
              <text x="487" y="63" text-anchor="middle" fill="#ccfbf1" font-size="9">Per SLAAC / Privacy Extensions erzeugt (2⁶⁴ Hosts)</text>
            </svg>
          </div>
        `
      },
      {
        title: "8.2 Aufbau & die 2 goldenen Kürzungsregeln",
        html: `
          <p>Eine vollständige IPv6-Adresse besteht aus <strong>8 Gruppen à 4 Hexadezimalziffern</strong> (je 16 Bit), getrennt durch Doppelpunkte:</p>
          <pre><code>Vollständig:  2001:0db8:0000:0000:0000:0000:00a0:0001</code></pre>
          <p>Das tippt natürlich niemand gerne ab! Deshalb gelten zwei einfache Regeln:</p>
          <ol>
            <li><strong>Regel 1 (Führende Nullen streichen):</strong> In jedem 4er-Block darfst du Nullen <em>links</em> weglassen (aber nie rechts! Aus <code>00a0</code> wird <code>a0</code>, nicht <code>a</code>!). Ein reiner <code>0000</code>-Block wird zu <code>0</code>.<br>
            → <code>2001:db8:0:0:0:0:a0:1</code></li>
            <li><strong>Regel 2 (Null-Blöcke mit <code>::</code> abkürzen):</strong> Eine zusammenhängende Kette von <code>0</code>-Blöcken darf <strong>genau EINMAL pro Adresse</strong> durch <code>::</code> ersetzt werden.<br>
            → <code><strong>2001:db8::a0:1</strong></code></li>
          </ol>
          <div class="callout warn">
            <strong>⚠ Warum darf <code>::</code> nur EINMAL vorkommen?</strong>
            Hättest du <code>2001::a0::1</code>, wüsste kein Router, wie viele der fehlenden Blöcke in die erste und wie viele in die zweite Lücke gehören!
          </div>
        `
      },
      {
        title: "8.3 Die wichtigsten IPv6-Adresstypen auf einen Blick",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Präfix / Adresse</th><th>Typ</th><th>Entsprechung in IPv4</th><th>Bedeutung</th></tr></thead>
              <tbody>
                <tr><td><code>::1</code></td><td>Loopback</td><td><code>127.0.0.1</code></td><td>Eigener Rechner (localhost)</td></tr>
                <tr><td><code>fe80::/10</code></td><td><strong>Link-Local</strong></td><td>APIPA (aber gewollt!)</td><td>Hat JEDES IPv6-Interface automatisch! Nur im lokalen LAN gültig (für Routing &amp; NDP)</td></tr>
                <tr><td><code>fc00::/7</code> (meist <code>fd..</code>)</td><td><strong>ULA</strong> (Unique Local)</td><td>Private IPs (RFC 1918)</td><td>Für interne Firmen-/Heimnetze ohne Internet-Routing</td></tr>
                <tr><td><code>2000::/3</code> (z. B. <code>2001:</code>, <code>2a02:</code>)</td><td><strong>Global Unicast</strong></td><td>Öffentliche IPv4</td><td>Weltweit eindeutige, im Internet geroutete Adresse</td></tr>
                <tr><td><code>ff00::/8</code></td><td>Multicast</td><td><code>224.0.0.0/4</code></td><td>IPv6 hat <strong>keinen Broadcast</strong> mehr — alles läuft effizienter über Multicast!</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "8.4 SLAAC, NDP & Dual-Stack — Magie ohne DHCP?",
        html: `
          <p>Bei IPv6 gibt es zwei geniale Verbesserungen gegenüber IPv4:</p>
          <ul>
            <li><strong>NDP (Neighbor Discovery Protocol) ersetzt ARP:</strong> Statt lauter Broadcasts an alle nutzt IPv6 gezieltes Multicast über ICMPv6, um MAC-Adressen und Router zu entdecken.</li>
            <li><strong>SLAAC (Stateless Address Autoconfiguration):</strong> Ein neuer PC fragt per Router Solicitation: <em>„Hallo Router, welches /64-Präfix gilt hier?“</em> Der Router antwortet (Router Advertisement) — und der PC baut sich sofort <strong>selbstständig</strong> eine eigene, globale IPv6-Adresse, ganz ohne DHCP-Server! Aus Datenschutzgründen wechselt dein OS den hinteren Teil regelmäßig (<strong>Privacy Extensions</strong>).</li>
            <li><strong>Dual-Stack:</strong> Weil das Internet noch lange IPv4 UND IPv6 parallel spricht, fahren heute fast alle Windows-, Linux- und Heimrouter-Systeme <strong>Dual-Stack</strong> (beide Protokolle gleichzeitig).</li>
          </ul>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Deine eigenen IPv6-Adressen & Link-Local inspizieren",
      intro: "Schau nach, ob dein Rechner bereits per Dual-Stack eine globale IPv6-Adresse (<code>2...</code>) und eine Link-Local-Adresse (<code>fe80::</code>) besitzt:",
      linux: {
        cmd: "ip -6 addr show\nping -6 -c 3 google.de   # Pingt explizit über IPv6!",
        desc: "Jedes aktive Interface hat mindestens eine <code>fe80::...</code> Adresse (<code>scope link</code>)."
      },
      windows: {
        cmd: "Get-NetIPAddress -AddressFamily IPv6 | Format-Table InterfaceAlias, IPAddress, PrefixLength\nping -6 google.de",
        desc: "Im Browser setzt man IPv6-Adressen mit Port übrigens in eckige Klammern: <code>http://[::1]:8080</code>!"
      }
    },
    lab: {
      id: "ipv6-lab",
      title: "Interaktiver IPv6-Kürzungs- & Adresstyp-Validator",
      subtitle: "Teste beliebige IPv6-Adressen: Der Validator prüft die Syntax, expandiert alle 128 Bit, kürzt optimal nach RFC 5952 und erkennt den Adresstyp!"
    },
    quiz: [
      {
        id: "m8q1",
        type: "input",
        question: "Kürze die IPv6-Adresse 2001:0db8:0000:0000:0000:0000:0000:0001 maximal!",
        placeholder: "2001:...",
        accepted: ["2001:db8::1"],
        explanation: "Führende Nullen entfallen (0db8→db8, 0001→1) und die fünf Null-Blöcke werden zu '::' → 2001:db8::1."
      },
      {
        id: "m8q2",
        type: "mc",
        question: "Wofür steht eine IPv6-Adresse, die mit 'fe80::' beginnt?",
        options: [
          "Öffentliche Google-Adresse",
          "Link-Local-Adresse (nur im lokalen LAN gültig, wird automatisch vergeben)",
          "IPv6-Loopback",
          "Fehlerhafte DHCP-Adresse"
        ],
        correct: 1,
        explanation: "fe80::/10 ist der Link-Local-Bereich, den jedes IPv6-Interface für die lokale Kommunikation automatisch anlegt."
      },
      {
        id: "m8q3",
        type: "mc",
        question: "Welche der folgenden IPv6-Adressen ist UNGÜLTIG?",
        options: ["2001:db8::1", "fe80::1:2:3", "2001::db8::1", "::1"],
        correct: 2,
        explanation: "In '2001::db8::1' kommt '::' zweimal vor — das ist verboten, weil die Anzahl der ausgelassenen Blöcke nicht mehr eindeutig wäre."
      },
      {
        id: "m8q4",
        type: "mc",
        question: "Welches Protokoll ersetzt bei IPv6 das klassische IPv4-ARP?",
        options: ["BGP", "NDP (Neighbor Discovery Protocol via ICMPv6)", "SMTP", "FTP"],
        correct: 1,
        explanation: "IPv6 kennt kein ARP und keinen Broadcast mehr — stattdessen übernimmt NDP über ICMPv6-Multicast die Nachbarerkennung."
      },
      {
        id: "m8q5",
        type: "mc",
        question: "Was ermöglicht SLAAC bei IPv6?",
        options: [
          "Automatische Selbstkonfiguration einer IPv6-Adresse anhand des Router-Präfixes, ganz ohne DHCP-Server",
          "Verschlüsselung von WLAN-Passwörtern",
          "Kompression von Videos",
          "Umwandlung von TCP in UDP"
        ],
        correct: 0,
        explanation: "SLAAC (Stateless Address Autoconfiguration) erlaubt es Clients, aus dem vom Router angekündigten /64-Präfix eigenständig eine IPv6-Adresse zu bilden."
      },
      {
        id: "m8q6",
        type: "input",
        question: "Wie viele Bits lang ist eine IPv6-Adresse? (Nur die Zahl)",
        placeholder: "z. B. 32",
        accepted: ["128"],
        explanation: "IPv6 nutzt 128 Bit (4× so viele Bits wie IPv4 mit 32 Bit)."
      }
    ]
  }
);
