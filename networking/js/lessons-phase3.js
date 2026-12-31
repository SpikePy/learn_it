/* ==========================================================================
   NetCraft Academy — PHASE 3: Transport & Protokolle (Module 9 bis 11 · ~8,5h)
   TCP/UDP & Ports, DHCP & DNS, HTTP/TLS/SSH/SMB/E-Mail
   ========================================================================== */

window.NETCRAFT_LESSONS = window.NETCRAFT_LESSONS || [];

window.NETCRAFT_LESSONS.push(
  /* ========================================================================
     MODUL 9: Transport Layer (L4) — Ports, Sockets, TCP & UDP in der Tiefe
     ======================================================================== */
  {
    id: 9,
    phase: "Phase 3: Transport & Protokolle",
    title: "Transport Layer (L4): Ports, Sockets, TCP & UDP in der Tiefe",
    shortTitle: "Ports, TCP & UDP im Detail",
    category: "Layer 4",
    durationMin: 180,
    bannerImage: "assets/images/transport-ports.jpg",
    summary: "Wie weiß dein Computer, ob ein ankommendes Paket für Chrome, Discord, Spotify oder deinen SSH-Server bestimmt ist? Lerne Ports & Sockets, alle TCP-Flags (SYN, ACK, FIN, RST), den 3-Way-Handshake, Flow Control und UDP.",
    goals: [
      "Ports (0–65535) und Sockets (IP:Port) anhand der Mehrfamilienhaus-Analogie sicher erklären",
      "Die wichtigsten Well-Known Ports aus dem Effeff beherrschen",
      "Den TCP 3-Way-Handshake, Sequenznummern, Retransmission, Flow Control und 4-Way-Teardown verstehen",
      "Fundiert entscheiden können, wann eine Anwendung TCP und wann UDP verwendet"
    ],
    sections: [
      {
        title: "9.1 Ports & Sockets — Die Mehrfamilienhaus-Analogie",
        html: `
          <div class="analogy-box">
            <strong>🏢 Die Mehrfamilienhaus-Analogie:</strong>
            Die <strong>IP-Adresse</strong> (Layer 3) ist die <em>Straßenadresse eines Hochhauses</em> (deines Servers). Aber in diesem Hochhaus wohnen dutzende verschiedene Programme gleichzeitig (Webserver, Datenbank, SSH-Dienst, Mailserver)!<br>
            Der <strong>Port</strong> (Layer 4, eine Zahl von <code>0</code> bis <code>65.535</code>) ist die <em>Wohnungsnummer</em>. Erst die Kombination aus IP + Port — genannt <strong>Socket</strong> (z. B. <code>192.168.10.50:443</code>) — adressiert das exakte Programm!
          </div>
          <h3>Die 3 offiziellen Port-Bereiche</h3>
          <ul>
            <li><strong>0 – 1.023 (Well-Known Ports):</strong> Fest reserviert für Standard-Systemdienste (HTTP 80, HTTPS 443, SSH 22, DNS 53). Unter Linux braucht man oft Root-Rechte, um auf Ports &lt; 1024 zu lauschen.</li>
            <li><strong>1.024 – 49.151 (Registered Ports):</strong> Beliebte Server-Applikationen &amp; Datenbanken (MySQL 3306, RDP 3389, PostgreSQL 5432, Minecraft 25565, Dev-Server 3000/8080).</li>
            <li><strong>49.152 – 65.535 (Ephemeral / Dynamische Ports):</strong> Wenn dein Browser eine Webseite aufruft, wählt dein Betriebssystem automatisch einen freien, zufälligen <em>Quell-Port</em> aus diesem Bereich (z. B. <code>54122</code>), damit es 20 offene Browser-Tabs sauber auseinanderhalten kann!</li>
          </ul>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Port</th><th>Transport</th><th>Protokoll</th><th>Wofür?</th></tr></thead>
              <tbody>
                <tr><td><code>22</code></td><td>TCP</td><td>SSH / SFTP</td><td>Verschlüsselte Fernwartung &amp; Dateiübertragung</td></tr>
                <tr><td><code>53</code></td><td>UDP / TCP</td><td>DNS</td><td>Namensauflösung (UDP für Abfragen, TCP für Zonentransfers)</td></tr>
                <tr><td><code>67 / 68</code></td><td>UDP</td><td>DHCP</td><td>Automatische IP-Konfiguration</td></tr>
                <tr><td><code>80 / 443</code></td><td>TCP (443 auch UDP)</td><td>HTTP / HTTPS</td><td>Webseiten &amp; REST-APIs (443 UDP = HTTP/3 QUIC)</td></tr>
                <tr><td><code>445</code></td><td>TCP</td><td>SMB</td><td>Windows-Dateifreigaben / Linux Samba</td></tr>
                <tr><td><code>3389</code></td><td>TCP / UDP</td><td>RDP</td><td>Windows Remote Desktop</td></tr>
                <tr><td><code>3306 / 5432</code></td><td>TCP</td><td>MySQL / PostgreSQL</td><td>Relationale Datenbanken</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "9.2 TCP (Transmission Control Protocol) — Der zuverlässige Kurier",
        html: `
          <p><strong>TCP</strong> ist <em>verbindungsorientiert</em>: Bevor das erste Byte Nutzdaten fließt, vereinbaren Client und Server per <strong>3-Way-Handshake</strong> eine Verbindung. Jedes Segment trägt wichtige <strong>TCP-Flags</strong>:</p>
          <ul>
            <li><code>SYN</code> (Synchronize): „Ich möchte eine neue Verbindung starten — hier ist meine Start-Sequenznummer!“</li>
            <li><code>ACK</code> (Acknowledge): „Ich bestätige, dass ich deine Bytes bis Nummer X fehlerfrei erhalten habe!“</li>
            <li><code>FIN</code> (Finish): „Ich bin fertig und möchte die Verbindung geordnet schließen.“ (4-Way-Teardown)</li>
            <li><code>RST</code> (Reset): „Sofortiger Abbruch!“ (z. B. wenn kein Dienst auf diesem Port lauscht → <em>Connection refused</em>!).</li>
          </ul>
          <h3>Wie garantiert TCP 100% Datenintegrität?</h3>
          <ol>
            <li><strong>Sequenznummern &amp; ACKs:</strong> Jedes gesendete Byte ist durchnummeriert. Kommen Pakete in falscher Reihenfolge an, sortiert TCP sie beim Empfänger wieder exakt richtig!</li>
            <li><strong>Retransmission:</strong> Bleibt das ACK für ein Segment aus (Paket unterwegs verloren), sendet TCP es automatisch noch einmal.</li>
            <li><strong>Flow Control (Sliding Window):</strong> Der Empfänger teilt im Header mit (<em>Window Size</em>), wie voll sein Arbeitsspeicher-Puffer ist, damit ein schneller Server einen langsamen Client nicht überfordert.</li>
            <li><strong>Congestion Control:</strong> Erkennt TCP Paketverluste durch überlastete Internet-Router, drosselt es automatisch seine Sendegeschwindigkeit (z. B. CUBIC oder Google BBR).</li>
          </ol>
        `
      },
      {
        title: "9.3 UDP (User Datagram Protocol) — Der Blitz-Kurier ohne Ballast",
        html: `
          <p><strong>UDP</strong> verzichtet bewusst auf Handshake, Bestätigungen, Reihenfolge-Sortierung und Neusendung. Sein Header ist winzige <strong>8 Bytes</strong> groß (TCP: mindestens 20 Bytes).</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Kriterium</th><th>TCP</th><th>UDP</th></tr></thead>
              <tbody>
                <tr><td>Verbindungsaufbau</td><td>Ja (3-Way-Handshake)</td><td>Nein (sofort loslegen!)</td></tr>
                <tr><td>Paketverlust</td><td>Automatische Neusendung</td><td>Paket ist weg (App entscheidet selbst)</td></tr>
                <tr><td>Reihenfolge</td><td>Garantiert korrekt</td><td>Nicht garantiert</td></tr>
                <tr><td>Latenz / Overhead</td><td>Etwas höher (20+ Byte Header)</td><td>Minimal (8 Byte Header)</td></tr>
                <tr><td>Typische Apps</td><td>HTTP/1.1 &amp; 2, SSH, E-Mail, Downloads, DBs</td><td>Online-Gaming, Discord/VoIP, DNS, DHCP, WireGuard, HTTP/3 (QUIC)</td></tr>
              </tbody>
            </table>
          </div>
          <details class="deep-dive">
            <summary>🔎 Tiefgang: Warum nutzt modernes HTTP/3 (QUIC) eigentlich UDP?</summary>
            <div class="deep-dive-body">
              Bei TCP + TLS braucht der Verbindungsaufbau mehrere Hin- und Rückreisen (Round-Trips) — und geht ein einzelnes TCP-Paket verloren, blockiert das <em>alle</em> parallelen Downloads auf derselben Verbindung (<strong>Head-of-Line-Blocking</strong>). <strong>QUIC</strong> baut Zuverlässigkeit &amp; TLS 1.3 clever direkt <em>auf UDP</em> auf: 1-RTT-Verbindungsaufbau, unabhängige Streams und nahtloser Wechsel von WLAN auf 5G-Mobilfunk ohne Verbindungsabbruch!
            </div>
          </details>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Aktive TCP/UDP-Sockets & Verbindungszustände beobachten",
      intro: "Sieh dir live an, welche Programme gerade im Zustand <code>LISTEN</code> warten und welche <code>ESTABLISHED</code>-Verbindungen dein Browser offen hält:",
      linux: {
        cmd: "ss -tulnp                    # Alle lauschenden Server-Ports (TCP & UDP)\nss -tn state established     # Alle aktuell offenen TCP-Verbindungen",
        desc: "Achte auf die Spalten <code>Local Address:Port</code> (dein Socket) und <code>Peer Address:Port</code> (Zielserver)."
      },
      windows: {
        cmd: "netstat -ano | findstr ESTABLISHED\n# Oder elegant in PowerShell:\nGet-NetTCPConnection -State Listen, Established | Format-Table LocalAddress, LocalPort, RemoteAddress, RemotePort, State",
        desc: "Mit <code>Get-Process -Id &lt;PID&gt;</code> findest du in PowerShell sofort heraus, welche App hinter einer Port-Verbindung steckt!"
      }
    },
    lab: {
      id: "tcp-udp",
      title: "Interaktiver TCP 3-Way-Handshake, Retransmission & UDP Simulator",
      subtitle: "Vergleiche im animierten Sequenzdiagramm: Regulärer TCP-Handshake, Paketverlust mit Retransmission und blitzschnelles UDP-Streaming!"
    },
    quiz: [
      {
        id: "m9q1",
        type: "mc",
        question: "Was genau bezeichnet man in der Netzwerktechnik als 'Socket'?",
        options: [
          "Den physischen RJ45-Stecker am Mainboard",
          "Die Kombination aus einer IP-Adresse und einer Portnummer (z. B. 192.168.1.10:443)",
          "Ein WLAN-Passwort",
          "Eine spezielle Glasfaserbuchse"
        ],
        correct: 1,
        explanation: "Ein Socket (IP:Port) identifiziert einen eindeutigen Kommunikationsendpunkt einer Applikation."
      },
      {
        id: "m9q2",
        type: "mc",
        question: "Welches TCP-Flag sendet ein Server typischerweise zurück, wenn du dich zu einem geschlossenen Port verbindest (Connection refused)?",
        options: ["SYN", "FIN", "RST (Reset)", "ACK"],
        correct: 2,
        explanation: "RST (Reset) bricht eine TCP-Verbindung sofort ab — z. B. wenn auf dem Zielport kein Dienst lauscht."
      },
      {
        id: "m9q3",
        type: "mc",
        question: "Welche Funktion übernimmt 'Flow Control' (Window Size) in TCP?",
        options: [
          "Es verschlüsselt die Daten",
          "Es verhindert, dass ein schneller Sender den Empfangspuffer eines langsameren Empfängers überflutet",
          "Es vergibt IP-Adressen",
          "Es löscht alte DNS-Einträge"
        ],
        correct: 1,
        explanation: "Über die Window Size meldet der Empfänger ständig, wie viele Bytes er noch aufnehmen kann."
      },
      {
        id: "m9q4",
        type: "input",
        question: "Auf welchem Standard-TCP-Port laufen Windows-Dateifreigaben (SMB / Samba)? (Nur die Zahl)",
        placeholder: "z. B. 80",
        accepted: ["445"],
        explanation: "SMB nutzt standardmäßig TCP-Port 445."
      },
      {
        id: "m9q5",
        type: "input",
        question: "Welcher Standard-Port gehört zu Windows Remote Desktop (RDP)? (Nur die Zahl)",
        placeholder: "z. B. 22",
        accepted: ["3389"],
        explanation: "RDP nutzt standardmäßig Port 3389 (TCP/UDP) — und sollte niemals ungeschützt ins Internet geöffnet werden!"
      },
      {
        id: "m9q6",
        type: "mc",
        question: "Wie viele mögliche Portnummern gibt es pro Transportprotokoll (16-Bit-Zahl)?",
        options: ["256 (0–255)", "1.024 (0–1.023)", "65.536 (0–65.535)", "4.294.967.296"],
        correct: 2,
        explanation: "Ports sind 16 Bit groß → 2^16 = 65.536 mögliche Ports (0 bis 65.535)."
      },
      {
        id: "m9q7",
        type: "match",
        question: "Ordne die wichtigsten Standard-Ports ihrem jeweiligen Dienst zu!",
        pairs: [
          { left: "TCP Port 22", right: "SSH (Sicherer Fernzugriff)" },
          { left: "UDP/TCP Port 53", right: "DNS (Namensauflösung)" },
          { left: "TCP/UDP Port 443", right: "HTTPS / HTTP/3 QUIC" },
          { left: "TCP Port 5432", right: "PostgreSQL Datenbank" }
        ],
        explanation: "22 = SSH, 53 = DNS, 443 = HTTPS, 5432 = PostgreSQL — absolute Pflicht-Ports für jeden Admin & Entwickler!"
      }
    ]
  },

  /* ========================================================================
     MODUL 10: DHCP & DNS — Automatik und Telefonbuch des Internets
     ======================================================================== */
  {
    id: 10,
    phase: "Phase 3: Transport & Protokolle",
    title: "DHCP & DNS — Automatische Konfiguration & Das Internet-Telefonbuch",
    shortTitle: "DHCP & DNS im Detail",
    category: "Infrastruktur",
    durationMin: 150,
    summary: "Zwei unsichtbare Helden, ohne die kein Gerät online käme: Verstehe den kompletten DHCP-Lebenszyklus (DORA, Lease-Renewal, Relay) und die weltweite DNS-Hierarchie inkl. aller wichtigen Record-Typen und DoH/DoT.",
    goals: [
      "DHCP DORA, Lease Time, T1/T2-Verlängerung und DHCP-Relay erklären",
      "Die hierarchische DNS-Auflösung (Cache → hosts → Resolver → Root → TLD → Authoritative) nachvollziehen",
      "Alle wichtigen DNS-Records (A, AAAA, CNAME, MX, TXT, NS, PTR, SRV) sicher anwenden",
      "DNS-Sicherheit (DoH, DoT, DNSSEC) und Cache-TTL verstehen"
    ],
    sections: [
      {
        title: "10.1 DHCP im Detail — Mehr als nur DORA",
        html: `
          <p>Wenn du dein Smartphone mit einem neuen WLAN verbindest, hat es noch keine IP-Adresse (<code>0.0.0.0</code>). In unter einer Sekunde konfiguriert <strong>DHCP (UDP 67/68)</strong> das Gerät vollautomatisch über 4 Nachrichten (<strong>DORA</strong>):</p>
          <ol>
            <li><strong>Discover (Broadcast):</strong> „Hallo alle, ich bin neu hier (MAC XX:XX)! Gibt es einen DHCP-Server?“</li>
            <li><strong>Offer:</strong> Der DHCP-Server (z. B. dein Router) antwortet mit einem freien Angebot: IP-Adresse, Subnetzmaske, Default Gateway, DNS-Server und <strong>Lease Time</strong> (z. B. 24 Stunden).</li>
            <li><strong>Request (Broadcast):</strong> Client bestätigt verbindlich, welches Angebot er annimmt (wichtig, falls es mehrere DHCP-Server gäbe!).</li>
            <li><strong>Acknowledge (ACK):</strong> Server trägt die IP fest in seine Lease-Tabelle ein — fertig!</li>
          </ol>
          <h3>Was passiert, bevor die Mietzeit (Lease) abläuft?</h3>
          <p>Der Client wartet nicht, bis die Zeit abgelaufen ist! Nach <strong>50% der Lease Time (T1)</strong> fragt er höflich per direktem Unicast beim DHCP-Server um Verlängerung an. Antwortet dieser nicht, versucht er es bei <strong>87,5% (T2)</strong> per Broadcast erneut.</p>
          <div class="callout warn">
            <strong>⚠ Gefahr im Firmennetz — Rogue DHCP:</strong>
            Steckt jemand versehentlich eine eigene kleine Fritz!Box ins Firmen-LAN, antwortet plötzlich ein fremder („Rogue“) DHCP-Server mit falschem Gateway &amp; DNS → das halbe Büro verliert das Internet! Profi-Switches blockieren das per <strong>DHCP Snooping</strong>.
          </div>
        `
      },
      {
        title: "10.2 Die DNS-Hierarchie — Wie die Welt Domainnamen findet",
        html: `
          <p>DNS ist eine weltweit verteilte, baumförmige Datenbank (von rechts nach links gelesen!): Bei <code>www.example.de.</code> ist der unsichtbare Punkt ganz rechts die <strong>Root-Zone (.)</strong>, dann kommt die <strong>Top-Level-Domain (.de)</strong>, dann die Domain (<code>example</code>) und links die Subdomain (<code>www</code>).</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 165" width="640" height="165">
              <!-- Edges -->
              <line x1="320" y1="34" x2="150" y2="74" stroke="#475569" stroke-width="2"/>
              <line x1="320" y1="34" x2="320" y2="74" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="320" y1="34" x2="490" y2="74" stroke="#475569" stroke-width="2"/>
              <line x1="320" y1="98" x2="230" y2="128" stroke="#38bdf8" stroke-width="2.5"/>
              <line x1="320" y1="98" x2="410" y2="128" stroke="#475569" stroke-width="2"/>
              <!-- Root -->
              <rect x="265" y="10" width="110" height="28" rx="6" fill="#0ea5e9"/>
              <text x="320" y="28" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">Root-Zone ( . )</text>
              <!-- TLDs -->
              <rect x="105" y="72" width="90" height="26" rx="6" fill="#1e293b" stroke="#64748b"/>
              <text x="150" y="89" text-anchor="middle" fill="#cbd5e1" font-size="11">.com</text>
              <rect x="275" y="72" width="90" height="26" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
              <text x="320" y="89" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">.de (TLD)</text>
              <rect x="445" y="72" width="90" height="26" rx="6" fill="#1e293b" stroke="#64748b"/>
              <text x="490" y="89" text-anchor="middle" fill="#cbd5e1" font-size="11">.org</text>
              <!-- Second level -->
              <rect x="165" y="126" width="130" height="28" rx="6" fill="#10b981"/>
              <text x="230" y="144" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">example.de (Zone)</text>
              <rect x="355" y="126" width="110" height="28" rx="6" fill="#1e293b" stroke="#64748b"/>
              <text x="410" y="144" text-anchor="middle" fill="#cbd5e1" font-size="11">google.de</text>
            </svg>
            <div class="diagram-caption">Der DNS-Baum: Jede Ebene delegiert die Zuständigkeit an die nächste Ebene weiter (Root → TLD → Authoritative Zone).</div>
          </div>
          <p>Wenn du <code>example.de</code> im Browser eintippst, prüft dein System streng der Reihe nach:</p>
          <ol>
            <li><strong>Browser- &amp; OS-DNS-Cache</strong> (warst du gerade erst auf der Seite?)</li>
            <li><strong>Lokale <code>hosts</code>-Datei</strong> (<code>/etc/hosts</code> unter Linux, <code>C:\Windows\System32\drivers\etc\hosts</code> unter Windows — perfekt für lokale Entwicklung oder Werbeblocker!)</li>
            <li><strong>Rekursiver DNS-Resolver</strong> (dein Router, ISP, oder schnelle öffentliche Resolver wie Cloudflare <code>1.1.1.1</code>, Google <code>8.8.8.8</code>, Quad9 <code>9.9.9.9</code>)</li>
            <li>Kennt der Resolver die IP noch nicht, fragt er <strong>iterativ</strong>: <strong>Root-Server (.)</strong> → <strong>TLD-Server (.de)</strong> → <strong>Authoritative Nameserver</strong> der Domain!</li>
          </ol>
        `
      },
      {
        title: "10.3 Alle wichtigen DNS-Record-Typen (Praxis-Referenz)",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Record</th><th>Zweck</th><th>Praxis-Beispiel</th></tr></thead>
              <tbody>
                <tr><td><code>A</code></td><td>Hostname → <strong>IPv4</strong></td><td><code>api.firma.de → 203.0.113.10</code></td></tr>
                <tr><td><code>AAAA</code></td><td>Hostname → <strong>IPv6</strong></td><td><code>api.firma.de → 2001:db8::10</code></td></tr>
                <tr><td><code>CNAME</code></td><td>Alias auf anderen Domainnamen</td><td><code>www.firma.de → firma.de</code></td></tr>
                <tr><td><code>MX</code></td><td>Zuständiger E-Mail-Server (+ Priorität)</td><td><code>10 mail1.firma.de</code> (niedrigere Zahl = höhere Priorität!)</td></tr>
                <tr><td><code>TXT</code></td><td>Text-Metadaten (SPF, DKIM, DMARC, Domain-Check)</td><td>Schützt E-Mails vor Spam/Spoofing!</td></tr>
                <tr><td><code>NS</code></td><td>Authoritative Nameserver der Zone</td><td><code>ns1.provider.de</code></td></tr>
                <tr><td><code>PTR</code></td><td>Reverse DNS (IP → Name)</td><td>Wichtig für Mailserver, damit Mails nicht im Spam landen</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Moderne DNS-Privatsphäre:</strong> Klassisches DNS über UDP/53 ist <em>unverschlüsselt</em> — dein ISP oder Hotel-WLAN sieht jede Domain, die du besuchst! Mit <strong>DoH (DNS over HTTPS, Port 443)</strong> oder <strong>DoT (DNS over TLS, Port 853)</strong> werden auch deine DNS-Abfragen komplett verschlüsselt.</p>
        `
      }
    ],
    osPractice: {
      title: "Praxis: DNS-Records professionell abfragen & Cache kontrollieren",
      intro: "Frage verschiedene DNS-Record-Typen (A, AAAA, MX, TXT) direkt im Terminal ab:",
      linux: {
        cmd: "dig example.de A +short\ndig google.de MX +short\ndig google.de TXT +short\n# Kompletten Weg ab Root-Server live verfolgen:\ndig +trace example.de",
        desc: "<code>dig +trace</code> zeigt dir echt und live jeden Schritt von den Root-Servern bis zum Authoritative Nameserver!"
      },
      windows: {
        cmd: "Resolve-DnsName example.de -Type A\nResolve-DnsName google.de -Type MX\nResolve-DnsName example.de -Server 1.1.1.1   # Explizit Cloudflare fragen!\nipconfig /flushdns",
        desc: "Mit <code>-Server 1.1.1.1</code> kannst du testen, ob nur dein lokaler DNS-Server spinnt oder die Domain weltweit offline ist."
      }
    },
    lab: {
      id: "dns-dhcp",
      title: "Interaktiver DNS-Auflösungs- & DHCP-DORA-Visualizer",
      subtitle: "Verfolge die gesamte DNS-Hierarchie (und beobachte den Cache-Hit beim 2. Klick!) oder simuliere einen kompletten DHCP-DORA-Ablauf!"
    },
    quiz: [
      {
        id: "m10q1",
        type: "mc",
        question: "Wann versucht ein DHCP-Client standardmäßig erstmals, seine IP-Lease beim DHCP-Server zu verlängern (T1)?",
        options: ["Erst nach 100% Ablauf", "Nach 50% der Lease Time", "Alle 5 Sekunden", "Nur nach einem Neustart"],
        correct: 1,
        explanation: "Bei 50% (T1) sendet der Client einen direkten Unicast-Request zur Verlängerung, bei 87,5% (T2) einen Broadcast."
      },
      {
        id: "m10q2",
        type: "mc",
        question: "Welcher DNS-Record wird genutzt, um SPF-/DKIM-Einträge gegen E-Mail-Fälschung oder Domain-Inhaberschaft zu hinterlegen?",
        options: ["A", "CNAME", "TXT", "PTR"],
        correct: 2,
        explanation: "TXT-Records speichern beliebige Textdaten — heute essenziell für E-Mail-Sicherheit (SPF, DKIM, DMARC) und Cloud-Verifizierungen."
      },
      {
        id: "m10q3",
        type: "mc",
        question: "Warum schützt DoH (DNS over HTTPS) deine Privatsphäre im öffentlichen WLAN?",
        options: [
          "Weil klassisches DNS (UDP 53) im Klartext läuft, während DoH DNS-Anfragen verschlüsselt über HTTPS (Port 443) sendet",
          "Weil DoH deine MAC-Adresse löscht",
          "Weil DoH kein Internet braucht",
          "Weil DoH IPv4 in IPv6 umwandelt"
        ],
        correct: 0,
        explanation: "Durch DoH/DoT können weder Hotel-WLAN noch Provider die angefragten Domainnamen im Klartext mitlesen oder manipulieren."
      },
      {
        id: "m10q4",
        type: "mc",
        question: "Eine Domain hat zwei MX-Records: '10 mail1.firma.de' und '20 mail2.firma.de'. Welcher Mailserver wird ZUERST kontaktiert?",
        options: ["mail2.firma.de (höhere Zahl)", "mail1.firma.de (niedrigere Zahl = höhere Priorität)", "Zufällig", "Keiner von beiden"],
        correct: 1,
        explanation: "Bei MX-Records gilt: Je kleiner die Prioritätszahl, desto höher die Priorität!"
      },
      {
        id: "m10q5",
        type: "mc",
        question: "Welcher DNS-Record macht einen 'Reverse DNS Lookup' (von einer IP-Adresse zurück zum Domainnamen)?",
        options: ["A", "AAAA", "PTR", "NS"],
        correct: 2,
        explanation: "PTR (Pointer Record) bildet IP-Adressen zurück auf Hostnamen ab."
      },
      {
        id: "m10q6",
        type: "input",
        question: "Auf welchem Standard-Port arbeitet klassisches DNS? (Nur die Zahl)",
        placeholder: "z. B. 80",
        accepted: ["53"],
        explanation: "DNS läuft standardmäßig auf Port 53 (meist UDP, bei großen Antworten auch TCP)."
      },
      {
        id: "m10q7",
        type: "match",
        question: "Ordne jeden DNS-Record-Typ seiner genauen Aufgabe zu!",
        pairs: [
          { left: "A-Record", right: "Domain → IPv4-Adresse" },
          { left: "AAAA-Record", right: "Domain → IPv6-Adresse" },
          { left: "CNAME-Record", right: "Alias auf einen anderen Domainnamen" },
          { left: "MX-Record", right: "Zuständiger E-Mail-Server (+ Priorität)" }
        ],
        explanation: "A = IPv4, AAAA = IPv6, CNAME = Alias, MX = Mail Exchange!"
      }
    ]
  },

  /* ========================================================================
     MODUL 11: Application Layer (L7) — HTTP, REST, WebSockets, TLS, SSH & Co.
     ======================================================================== */
  {
    id: 11,
    phase: "Phase 3: Transport & Protokolle",
    title: "Application Layer (L7): HTTP/1.1–3, REST, WebSockets, TLS & SSH",
    shortTitle: "HTTP, TLS, APIs & SSH",
    category: "Layer 7",
    durationMin: 180,
    summary: "Willkommen auf der obersten Schicht! Verstehe exakt, wie Browser, REST-APIs und Echtzeit-Apps kommunizieren, wie TLS 1.3 mit Zertifikaten schützt und wie SSH, SMB und E-Mail unter der Haube arbeiten.",
    goals: [
      "Die Anatomie einer URL, HTTP-Methoden und alle 5 Statuscode-Familien (1xx–5xx) beherrschen",
      "HTTP/1.1, HTTP/2, HTTP/3 (QUIC) und WebSockets klar abgrenzen",
      "TLS-Verschlüsselung (asymmetrischer Handshake + symmetrischer Sitzungsschlüssel + CA-Zertifikate) verstehen",
      "SSH (inkl. Public-Key-Auth), SMB/NFS und SMTP/IMAP in der Praxis einordnen"
    ],
    sections: [
      {
        title: "11.1 URL-Anatomie & HTTP Request / Response",
        html: `
          <p>Schauen wir uns eine typische Web-Adresse an — jedes Teil hat eine präzise Netzwerk-Bedeutung:</p>
          <pre><code>https://api.netcraft.de:443/v1/devices?status=online#top
└─┬─┘   └──────┬──────┘ └┬┘└────┬────┘ └─────┬─────┘ └┬┘
Protokoll   Hostname    Port   Pfad     Query-Params  Anker (nur lokal im Browser)</code></pre>
          <h3>HTTP-Methoden (Was will der Client tun?)</h3>
          <ul>
            <li><code>GET</code> — Daten abrufen (lesend, kein Body, z. B. Webseite oder Benutzerliste laden)</li>
            <li><code>POST</code> — Neue Daten senden / Ressource anlegen (z. B. Login, Formular, neuen Eintrag erstellen)</li>
            <li><code>PUT</code> / <code>PATCH</code> — Bestehende Ressource komplett (PUT) oder teilweise (PATCH) aktualisieren</li>
            <li><code>DELETE</code> — Ressource löschen</li>
          </ul>
          <h3>Die 5 HTTP-Statuscode-Familien (Für immer gemerkt!)</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bereich</th><th>Bedeutung</th><th>Wichtigste Vertreter</th></tr></thead>
              <tbody>
                <tr><td><code>1xx</code></td><td>Information</td><td><code>101 Switching Protocols</code> (Upgrade auf WebSocket!)</td></tr>
                <tr><td><code>2xx</code></td><td><strong>Erfolg</strong></td><td><code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code></td></tr>
                <tr><td><code>3xx</code></td><td><strong>Weiterleitung</strong></td><td><code>301 Moved Permanently</code>, <code>302 Found</code>, <code>304 Not Modified</code> (Cache)</td></tr>
                <tr><td><code>4xx</code></td><td><strong>Client-Fehler</strong></td><td><code>400 Bad Request</code>, <code>401 Unauthorized</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>, <code>429 Too Many Requests</code></td></tr>
                <tr><td><code>5xx</code></td><td><strong>Server-Fehler</strong></td><td><code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>, <code>504 Gateway Timeout</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "11.2 HTTPS, TLS 1.3 & Zertifikate — Vertrauen im unsicheren Internet",
        html: `
          <p>Woher weiß dein Browser, dass <code>https://meine-bank.de</code> wirklich deine Bank ist und kein Betrüger im Café-WLAN? Durch <strong>TLS (Transport Layer Security)</strong> und <strong>Digitale Zertifikate</strong>:</p>
          <ol>
            <li><strong>Zertifikatsprüfung (CA-Vertrauenskette):</strong> Dein Betriebssystem/Browser bringt eine Liste vertrauenswürdiger <strong>Certificate Authorities (CAs)</strong> mit (z. B. Let's Encrypt, DigiCert). Der Webserver zeigt sein von einer CA digital signiertes Zertifikat vor → passt die Domain und ist die Signatur gültig, erscheint das Schloss-Symbol!</li>
            <li><strong>Schlüsselaustausch (Asymmetrisch, z. B. ECDHE):</strong> Client und Server handeln über mathematische Einwegfunktionen (Public/Private Keys) ein gemeinsames Geheimnis aus — selbst wenn jemand jedes einzelne Bit mitschneidet, kann er den Schlüssel nicht berechnen!</li>
            <li><strong>Datenübertragung (Symmetrisch, z. B. AES-256-GCM):</strong> Alle eigentlichen HTTP-Daten werden nun blitzschnell mit diesem gemeinsamen Sitzungsschlüssel verschlüsselt.</li>
          </ol>
          <div class="diagram-box">
            <svg viewBox="0 0 640 115" width="640" height="115">
              <rect x="18" y="25" width="120" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="78" y="50" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">🌐 Browser</text>
              <text x="78" y="67" text-anchor="middle" fill="#94a3b8" font-size="9">Prüft CA-Zertifikat</text>

              <rect x="502" y="25" width="120" height="58" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="562" y="50" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">🔒 Webserver</text>
              <text x="562" y="67" text-anchor="middle" fill="#94a3b8" font-size="9">Zertifikat + Key</text>

              <line x1="142" y1="36" x2="496" y2="36" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="320" y="30" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="bold">1. TLS 1.3 Handshake (Asymmetrisch: Zertifikat + ECDHE Schlüsselaustausch)</text>

              <rect x="155" y="54" width="330" height="26" rx="13" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/>
              <text x="320" y="71" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">2. Verschlüsselter AES-256-GCM Tunnel (Symmetrisch &amp; blitzschnell ⚡)</text>
              <text x="320" y="102" text-anchor="middle" fill="#94a3b8" font-size="9">HTTPS schützt Vertraulichkeit, Integrität und Authentizität in unter 1 Round-Trip (TLS 1.3).</text>
            </svg>
          </div>
        `
      },
      {
        title: "11.3 WebSockets, SSH, SMB & E-Mail",
        html: `
          <ul>
            <li><strong>WebSockets (<code>wss://</code>):</strong> Normales HTTP ist „Client fragt → Server antwortet“. Bei einem Chat oder Börsenticker muss aber der <em>Server</em> sofort neue Nachrichten pushen können! Ein WebSocket startet als HTTP-Anfrage (<code>101 Switching Protocols</code>) und bleibt dann als offener, bidirektionaler Kanal bestehen.</li>
            <li><strong>SSH (Port 22):</strong> Das unverzichtbare Admin-Werkzeug für Linux-Server (und seit Windows 10 auch nativ in Windows!). Statt unsicherer Passwörter nutzt man <strong>SSH-Schlüsselpaare</strong> (<code>ssh-keygen -t ed25519</code>): Der öffentliche Schlüssel (<code>.pub</code>) liegt auf dem Server, der private bleibt geheim auf deinem PC.</li>
            <li><strong>SMB (Port 445) &amp; NFS (Port 2049):</strong> Netzwerk-Dateifreigaben (Netzlaufwerke im Büro oder NAS wie Synology/TrueNAS).</li>
            <li><strong>E-Mail-Trio:</strong> <strong>SMTP</strong> (Port 587/465) zum Versenden, <strong>IMAP</strong> (Port 993) zum Synchronisieren auf Handy &amp; PC (Mails bleiben auf dem Server), veraltetes <strong>POP3</strong> (lädt Mails meist herunter und löscht sie auf dem Server).</li>
          </ul>
          <div class="callout tip">
            <strong>🔬 Passender Deep-Dive im Themen-Hub:</strong>
            Willst du anhand echter Messdaten live sehen, wie ein Browser eine reale Webseite (<em>computerbase.de</em>) von DNS &amp; TLS bis zum fertigen Pixel lädt und rendert?
            <div style="margin-top:8px;"><a class="btn btn-primary btn-sm" href="../website-rendering-computerbase.html" target="_blank" rel="noopener">🌐 Browser-Rendering-Visualisierung öffnen ↗</a></div>
          </div>
        `
      }
    ],
    osPractice: {
      title: "Praxis: TLS-Zertifikat & HTTP-Header mit curl live inspizieren",
      intro: "Schau dir mit <code>curl -vI</code> an, wie ein echter TLS-1.3-Handshake, das Server-Zertifikat und die HTTP/2-Header aussehen:",
      linux: {
        cmd: "curl -vI https://example.de\n# Achte auf Zeilen wie:\n#  * SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384\n#  * subject: CN=*.example.com\n#  < HTTP/2 200",
        desc: "Du kannst auch im Browser jederzeit <code>F12</code> → Tab <strong>Netzwerk (Network)</strong> öffnen und jeden einzelnen Request deiner Webseiten live beobachten!"
      },
      windows: {
        cmd: "curl.exe -vI https://example.de\n# SSH-Key unter Windows & Linux identisch erstellen:\nssh-keygen -t ed25519",
        desc: "Der Befehl <code>ssh user@server-ip</code> funktioniert in Windows PowerShell inzwischen genauso wie unter Linux!"
      }
    },
    lab: {
      id: "http-tls",
      title: "Interaktiver HTTP- & TLS-Handshake-Inspektor",
      subtitle: "Sende eigene GET/POST/DELETE-Requests an verschiedene API-Pfade mit und ohne Auth-Token und studiere die Raw-HTTP-Antworten!"
    },
    quiz: [
      {
        id: "m11q1",
        type: "mc",
        question: "Was signalisiert ein HTTP-Statuscode der Familie 5xx (z. B. 500, 502, 503)?",
        options: [
          "Erfolgreiche Anfrage",
          "Weiterleitung auf eine neue URL",
          "Fehler auf Seiten des Clients (z. B. Tippfehler in URL)",
          "Fehler auf Seiten des Servers / Backends"
        ],
        correct: 3,
        explanation: "4xx = Client-Fehler, 5xx = Server-Fehler!"
      },
      {
        id: "m11q2",
        type: "mc",
        question: "Welchen Vorteil bieten WebSockets (wss://) gegenüber klassischem HTTP?",
        options: [
          "Sie brauchen keine IP-Adresse",
          "Sie halten eine dauerhafte bidirektionale Verbindung offen, über die auch der Server jederzeit Echtzeit-Daten pushen kann",
          "Sie umgehen Firewalls über Layer 1",
          "Sie ersetzen DNS"
        ],
        correct: 1,
        explanation: "WebSockets sind ideal für Chats, Live-Dashboards und kollaborative Apps."
      },
      {
        id: "m11q3",
        type: "mc",
        question: "Welchen Schlüssel eines SSH-Schlüsselpaars (ed25519) kopierst du auf den entfernten Server (in ~/.ssh/authorized_keys)?",
        options: [
          "Den privaten Schlüssel (id_ed25519)",
          "Den öffentlichen Schlüssel (id_ed25519.pub)",
          "Beide Schlüssel zusammen",
          "Keinen, SSH nutzt nur MAC-Adressen"
        ],
        correct: 1,
        explanation: "Der private Schlüssel verlässt NIEMALS deinen Rechner! Nur der öffentliche Schlüssel (.pub) wird auf dem Server hinterlegt."
      },
      {
        id: "m11q4",
        type: "mc",
        question: "Warum verwendet HTTPS eine hybride Verschlüsselung (erst asymmetrisch, dann symmetrisch)?",
        options: [
          "Asymmetrische Krypto löst den sicheren Schlüsselaustausch über unsichere Netze, symmetrische Krypto verschlüsselt danach riesige Datenmengen extrem schnell",
          "Symmetrische Verschlüsselung ist unsicher",
          "Browser unterstützen nur asymmetrische Datenübertragung",
          "Weil Port 443 das vorschreibt"
        ],
        correct: 0,
        explanation: "Die Kombination beider Verfahren vereint sichere Authentifizierung/Schlüsselaustausch mit maximaler Geschwindigkeit."
      },
      {
        id: "m11q5",
        type: "mc",
        question: "Welches Protokoll nutzt man heute standardmäßig, damit E-Mails zwischen Smartphone, Laptop und Webmail synchron bleiben?",
        options: ["SMTP", "IMAP", "FTP", "ARP"],
        correct: 1,
        explanation: "IMAP (Port 993 mit TLS) synchronisiert Ordner und Lesestatus direkt mit dem Mailserver."
      },
      {
        id: "m11q6",
        type: "input",
        question: "Welcher HTTP-Statuscode bedeutet 'Ressource nicht gefunden'? (3 Ziffern)",
        placeholder: "z. B. 200",
        accepted: ["404"],
        explanation: "404 Not Found ist der bekannteste Client-Fehlercode im Web."
      },
      {
        id: "m11q7",
        type: "match",
        question: "Ordne diese vier wichtigen HTTP-Statuscodes ihrer Bedeutung zu!",
        pairs: [
          { left: "201 Created", right: "Neue Ressource erfolgreich per POST angelegt" },
          { left: "301 Moved Permanently", right: "Dauerhafte Weiterleitung (z. B. HTTP → HTTPS)" },
          { left: "403 Forbidden", right: "Eingeloggt, aber keine Berechtigung" },
          { left: "502 Bad Gateway", right: "Reverse Proxy erreicht Backend-App nicht" }
        ],
        explanation: "2xx = Erfolg, 3xx = Weiterleitung, 4xx = Client-Fehler, 5xx = Server-Fehler!"
      }
    ]
  }
);
