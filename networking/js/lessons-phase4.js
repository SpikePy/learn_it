/* ==========================================================================
   NetCraft Academy — PHASE 4: Sicherheit & moderne Architekturen (Module 12-14 · ~7h)
   VLANs & Segmentierung, Firewalls & VPNs, Reverse Proxy / Load Balancer / Docker
   ========================================================================== */

window.NETCRAFT_LESSONS = window.NETCRAFT_LESSONS || [];

window.NETCRAFT_LESSONS.push(
  /* ========================================================================
     MODUL 12: VLANs, Segmentierung & Heim-/Firmennetz-Design
     ======================================================================== */
  {
    id: 12,
    phase: "Phase 4: Sicherheit & Architektur",
    title: "VLANs (802.1Q), Segmentierung & Professionelles Netzwerk-Design",
    shortTitle: "VLANs & Netz-Design",
    category: "Architektur",
    durationMin: 150,
    summary: "Warum hängen Smart-Home-Steckdosen, Gäste-Handys und Firmen-Server niemals im selben flachen Netz? Lerne VLANs, Access- vs. Trunk-Ports, 802.1Q-Tagging und Inter-VLAN-Routing!",
    goals: [
      "Verstehen, wie VLANs einen physischen Switch in getrennte virtuelle Netze aufteilen",
      "Access-Ports (Untagged) von Trunk-Ports (Tagged / IEEE 802.1Q) sicher unterscheiden",
      "Inter-VLAN-Routing (Router-on-a-Stick vs. Layer-3-Switch) erklären",
      "Ein sicheres Segmentierungs-Konzept für ein modernes Heim- oder Firmennetz entwerfen"
    ],
    sections: [
      {
        title: "12.1 Das Problem des „flachen Netzwerks“ — und die Lösung VLAN",
        html: `
          <p>In einem einfachen Heimnetzwerk stecken dein Arbeits-Laptop, dein NAS mit Steuerdokumenten, das Gäste-Handy deines Besuchs und eine billige chinesische WLAN-Glühbirne alle im selben Netz (<code>192.168.1.0/24</code>). Wird die Glühbirne gehackt, kann der Angreifer direkt dein NAS und deinen Laptop angreifen!</p>
          <p>Die Lösung heißt <strong>VLAN (Virtual Local Area Network)</strong> auf Layer 2: Statt drei getrennte physische Switches zu kaufen, konfigurierst du auf einem <strong>Managed Switch</strong> einfach logisch getrennte Netze:</p>
          <ul>
            <li><strong>VLAN 10 (Büro / Privat):</strong> <code>192.168.10.0/24</code> — Laptops, PCs, NAS</li>
            <li><strong>VLAN 20 (Gäste):</strong> <code>192.168.20.0/24</code> — nur Internet, kein Zugriff auf Büro/NAS!</li>
            <li><strong>VLAN 30 (IoT / Smart-Home):</strong> <code>192.168.30.0/24</code> — Smart-TV, Drucker, Glühbirnen, komplett isoliert!</li>
          </ul>
          <p>Jedes VLAN bildet eine <strong>eigene Broadcast-Domäne</strong>. Geräte in VLAN 10 und VLAN 30 können auf Layer 2 absolut nicht miteinander sprechen — als wären sie an zwei komplett getrennten Switches angeschlossen!</p>
        `
      },
      {
        title: "12.2 Access-Ports vs. Trunk-Ports & IEEE 802.1Q Tagging",
        html: `
          <p>Ein normaler PC oder Drucker weiß überhaupt nichts von VLANs. Wie funktioniert das also?</p>
          <ul>
            <li><strong>Access-Port (Untagged):</strong> Daran hängen normale Endgeräte (PC, Drucker). Der Switch weiß: „Alles, was an Port 4 ankommt, gehört zu VLAN 10!“ — der PC bekommt normale, unmarkierte Ethernet-Frames.</li>
            <li><strong>Trunk-Port (Tagged, IEEE 802.1Q):</strong> Verbindet zwei Switches miteinander (oder einen Switch mit einem Router / WLAN-Access-Point mit mehreren SSIDs). Hier fließen Frames aus <em>allen</em> VLANs gleichzeitig über ein einziges Kabel! Damit der nächste Switch weiß, zu welchem VLAN jedes Frame gehört, fügt <strong>802.1Q</strong> ein <strong>4-Byte-VLAN-Tag</strong> (inkl. 12-Bit VLAN-ID, Werte 1–4094) in den Ethernet-Header ein!</li>
          </ul>
          <h3>Inter-VLAN-Routing — Kontrollierte Brücken bauen</h3>
          <div class="diagram-box">
            <svg viewBox="0 0 640 130" width="640" height="130">
              <rect x="20" y="18" width="115" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
              <text x="77" y="40" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">PC (VLAN 10)</text>
              <rect x="20" y="74" width="115" height="36" rx="6" fill="#0f172a" stroke="#a78bfa" stroke-width="2"/>
              <text x="77" y="96" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="bold">IoT (VLAN 30)</text>
              <line x1="135" y1="36" x2="215" y2="55" stroke="#38bdf8" stroke-width="2"/>
              <line x1="135" y1="92" x2="215" y2="75" stroke="#a78bfa" stroke-width="2"/>
              <text x="172" y="28" text-anchor="middle" fill="#94a3b8" font-size="9">Access</text>
              <rect x="215" y="40" width="90" height="50" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
              <text x="260" y="69" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">Switch 1</text>

              <!-- 802.1Q Trunk -->
              <line x1="305" y1="65" x2="460" y2="65" stroke="#f59e0b" stroke-width="5"/>
              <rect x="330" y="46" width="104" height="20" rx="4" fill="#f59e0b"/>
              <text x="382" y="60" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="bold">802.1Q TRUNK</text>
              <text x="382" y="84" text-anchor="middle" fill="#fbbf24" font-size="9">Tagged: VLAN 10 + 20 + 30</text>

              <rect x="460" y="40" width="155" height="50" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
              <text x="537" y="62" text-anchor="middle" fill="#10b981" font-size="11" font-weight="bold">Router / Firewall</text>
              <text x="537" y="78" text-anchor="middle" fill="#94a3b8" font-size="9">Inter-VLAN-Routing (L3)</text>
            </svg>
          </div>
          <p>Soll dein Büro-Laptop (VLAN 10) trotzdem auf den Netzwerkdrucker in VLAN 30 drucken dürfen (aber der Drucker niemals auf deinen Laptop)? Dann leitet ein <strong>Router / Firewall</strong> (per <em>Router-on-a-Stick</em> über einen Trunk-Port) oder ein <strong>Layer-3-Switch</strong> den Verkehr zwischen den VLANs — streng kontrolliert durch Firewall-Regeln!</p>
        `
      }
    ],
    osPractice: {
      title: "Praxis: VLAN-Interfaces unter Linux & Windows konfigurieren",
      intro: "Auch Server (z. B. Linux mit Docker/Proxmox) können direkt an einem Trunk-Port hängen und mehrere VLANs gleichzeitig nutzen:",
      linux: {
        cmd: "# Beispiel: VLAN-Subinterface 'eth0.10' für VLAN 10 anlegen:\nsudo ip link add link eth0 name eth0.10 type vlan id 10\nsudo ip addr add 192.168.10.50/24 dev eth0.10\nsudo ip link set up dev eth0.10",
        desc: "Unter Linux erkennt man getaggte VLAN-Schnittstellen meist direkt am Punkt + VLAN-ID (z. B. <code>eth0.10</code>, <code>eth0.30</code>)."
      },
      windows: {
        cmd: "# Unter Windows Server / Hyper-V setzt man VLAN-IDs per PowerShell:\nGet-NetAdapterAdvancedProperty -DisplayName '*VLAN*'",
        desc: "Im Alltag hängen normale Windows-Clients an einem Access-Port des Switches und müssen das VLAN-Tagging selbst gar nicht kennen."
      }
    },
    lab: {
      id: "vlan-sim",
      title: "Interaktiver VLAN-Switch- & Segmentierungs-Simulator",
      subtitle: "Ordne Geräte verschiedenen VLANs (10 Büro, 20 Gäste, 30 IoT) zu und teste, wie Layer-2-Isolation und Inter-VLAN-Routing funktionieren!"
    },
    quiz: [
      {
        id: "m12q1",
        type: "mc",
        question: "Welcher IEEE-Standard definiert das VLAN-Tagging auf Trunk-Leitungen zwischen Switches?",
        options: ["IEEE 802.11", "IEEE 802.1Q", "IEEE 802.3af", "RFC 1918"],
        correct: 1,
        explanation: "IEEE 802.1Q fügt ein 4-Byte-Tag mit der VLAN-ID in den Ethernet-Header ein."
      },
      {
        id: "m12q2",
        type: "mc",
        question: "Was ist der Unterschied zwischen einem Access-Port und einem Trunk-Port?",
        options: [
          "Access-Ports führen genau ein (untagged) VLAN für Endgeräte; Trunk-Ports transportieren mehrere (tagged) VLANs gleichzeitig zwischen Switches/Routern",
          "Access-Ports sind immer Glasfaser, Trunk-Ports immer Kupfer",
          "Trunk-Ports funktionieren nur mit WLAN",
          "Es gibt keinen Unterschied"
        ],
        correct: 0,
        explanation: "Endgeräte hängen an Access-Ports; Verbindungen zwischen Switches, Routern oder Multi-SSID-Access-Points sind Trunk-Ports."
      },
      {
        id: "m12q3",
        type: "mc",
        question: "Welches Gerät wird benötigt, damit ein PC in VLAN 10 mit einem Server in VLAN 30 kommunizieren kann?",
        options: ["Ein Hub", "Ein einfacher Layer-2-Switch ohne Routing", "Ein Router / Firewall oder Layer-3-Switch (Inter-VLAN-Routing)", "Ein Cat7-Kabel"],
        correct: 2,
        explanation: "Da VLANs getrennte Layer-2-Netze (und eigene IP-Subnetze) sind, ist für den Übergang zwingend Layer-3-Routing nötig."
      },
      {
        id: "m12q4",
        type: "mc",
        question: "Warum packt man Smart-Home-/IoT-Geräte (Glühbirnen, Kameras, Smart-TVs) am besten in ein eigenes VLAN?",
        options: [
          "Weil IoT-Geräte kein IPv4 können",
          "Weil sie oft selten Sicherheitsupdates erhalten — im eigenen VLAN können sie bei einer Kompromittierung nicht auf PCs oder NAS zugreifen",
          "Weil sie sonst kein WLAN finden",
          "Um Strom zu sparen"
        ],
        correct: 1,
        explanation: "Netzwerksegmentierung begrenzt den Schaden (Blast Radius), falls ein unsicheres IoT-Gerät gehackt wird."
      },
      {
        id: "m12q5",
        type: "mc",
        question: "Was bewirkt jedes neue VLAN in Bezug auf Broadcasts (wie ARP)?",
        options: [
          "Es erstellt eine eigene, abgetrennte Broadcast-Domäne",
          "Es verstärkt Broadcasts auf alle anderen VLANs",
          "Es schaltet ARP komplett ab",
          "Es verwandelt Broadcasts in TCP"
        ],
        correct: 0,
        explanation: "Broadcasts bleiben strikt innerhalb ihres jeweiligen VLANs gefangen — das entlastet das Netzwerk und erhöht die Sicherheit."
      },
      {
        id: "m12q6",
        type: "mc",
        question: "Welche maximale Anzahl an VLAN-IDs erlaubt das 12-Bit-VLAN-Feld im IEEE 802.1Q-Standard (abzüglich reservierter IDs 0 und 4095)?",
        options: ["16 VLANs", "256 VLANs", "4.094 nutzbare VLANs (1–4094)", "65.535 VLANs"],
        correct: 2,
        explanation: "2^12 = 4.096 Möglichkeiten; 0 und 4095 sind reserviert → 1 bis 4094 sind frei nutzbar."
      }
    ]
  },

  /* ========================================================================
     MODUL 13: Firewalls, VPNs & Netzwerksicherheit
     ======================================================================== */
  {
    id: 13,
    phase: "Phase 4: Sicherheit & Architektur",
    title: "Firewalls, VPNs, DMZ & Schutz vor echten Netzwerkangriffen",
    shortTitle: "Firewalls, VPNs & Security",
    category: "Sicherheit",
    durationMin: 150,
    bannerImage: "assets/images/security-firewall.jpg",
    summary: "Wie schützt man Server und Heimnetze gegen automatisierte Bots und Angreifer? Lerne Stateful Firewalls, Default Deny, DMZ, moderne VPNs (WireGuard vs. OpenVPN) und wie MITM, Port-Scans & DDoS funktionieren.",
    goals: [
      "Paketfilter, Stateful Firewalls und Next-Gen Firewalls (DPI/WAF) unterscheiden",
      "Das Prinzip 'Default Deny' und die Rolle einer DMZ sicher anwenden",
      "WireGuard, OpenVPN und IPsec sowie Split-Tunnel vs. Full-Tunnel vergleichen",
      "Typische Angriffe (Port-Scan, MITM, ARP-Spoofing, SYN-Flood/DDoS) erkennen und abwehren"
    ],
    sections: [
      {
        title: "13.1 Wie eine Stateful Firewall wirklich arbeitet",
        html: `
          <p>Eine <strong>Firewall</strong> ist der Türsteher deines Netzwerks oder Servers. Sie prüft jedes Paket anhand einer Regel-Liste (Quell-IP, Ziel-IP, Protokoll, Port, Richtung). Moderne Firewalls sind <strong>Stateful (zustandsbehaftet)</strong>:</p>
          <ul>
            <li>Öffnest du vom PC aus eine Webseite (ausgehend auf Port 443), trägt die Firewall diese Verbindung in ihre <strong>State Table</strong> ein und lässt die Antwortpakete des Webservers automatisch wieder herein.</li>
            <li>Versucht aber ein fremder Rechner aus dem Internet unaufgefordert, auf deinen PC zuzugreifen (eingehend), gibt es keinen Eintrag → <strong>DROP (verworfen)!</strong></li>
          </ul>
          <div class="callout danger">
            <strong>🛡 Goldene Regel: Default Deny (Whitelist-Prinzip)</strong>
            Blockiere eingehend standardmäßig <strong>alles</strong> und öffne ausschließlich die Ports, die ein Server wirklich öffentlich anbieten muss (z. B. 443 für HTTPS). Niemals Datenbanken (5432, 3306, 6379) oder Windows RDP (3389) offen ins Internet stellen — Bots finden solche Ports innerhalb von Minuten!
          </div>
          <p><strong>Next-Gen Firewalls (NGFW) &amp; WAF:</strong> Schauen sogar bis in Layer 7 hinein (Deep Packet Inspection), um SQL-Injection, Malware oder bösartige HTTP-Muster zu stoppen.</p>
          <div class="diagram-box">
            <svg viewBox="0 0 640 115" width="640" height="115">
              <rect x="15" y="30" width="95" height="50" rx="8" fill="#1e293b" stroke="#f43f5e" stroke-width="1.8"/>
              <text x="62" y="59" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="bold">🌍 Internet</text>

              <line x1="110" y1="55" x2="152" y2="55" stroke="#94a3b8" stroke-width="2"/>
              <rect x="152" y="22" width="56" height="66" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
              <text x="180" y="52" text-anchor="middle" fill="#38bdf8" font-size="14">🛡</text>
              <text x="180" y="72" text-anchor="middle" fill="#38bdf8" font-size="8" font-weight="bold">FW Außen</text>

              <line x1="208" y1="55" x2="245" y2="55" stroke="#10b981" stroke-width="2"/>
              <rect x="245" y="18" width="145" height="74" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="317" y="42" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">DMZ (Pufferzone)</text>
              <text x="317" y="60" text-anchor="middle" fill="#e2e8f0" font-size="9">Webserver (:443)</text>
              <text x="317" y="75" text-anchor="middle" fill="#94a3b8" font-size="8">Mail-Gateway</text>

              <line x1="390" y1="55" x2="430" y2="55" stroke="#94a3b8" stroke-width="2"/>
              <rect x="430" y="22" width="56" height="66" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
              <text x="458" y="52" text-anchor="middle" fill="#38bdf8" font-size="14">🛡</text>
              <text x="458" y="72" text-anchor="middle" fill="#38bdf8" font-size="8" font-weight="bold">FW Innen</text>

              <line x1="486" y1="55" x2="520" y2="55" stroke="#10b981" stroke-width="2"/>
              <rect x="520" y="22" width="105" height="66" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
              <text x="572" y="48" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">🏢 Internes LAN</text>
              <text x="572" y="67" text-anchor="middle" fill="#cbd5e1" font-size="9">DB, AD, Büro-PCs</text>
            </svg>
            <div class="diagram-caption">Zonen-Architektur mit DMZ: Selbst wenn ein öffentlicher Webserver gehackt wird, blockiert die innere Firewall den Zugriff aufs Firmen-LAN!</div>
          </div>
        `
      },
      {
        title: "13.2 VPNs (Virtual Private Networks) — Sicherer Tunnel durch feindliche Netze",
        html: `
          <p>Ein <strong>VPN</strong> baut über das öffentliche Internet eine kryptografisch verschlüsselte Punkt-zu-Punkt-Verbindung (Tunnel) auf. Dein Original-IP-Paket wird verschlüsselt und in ein neues äußeres Paket verpackt:</p>
          <ul>
            <li><strong>WireGuard:</strong> Moderner Favorit! Nur ~4.000 Zeilen Code, direkt im Linux-Kernel, extrem schnell &amp; akkuschonend, nutzt UDP (z. B. Port 51820) und moderne Kryptografie (Curve25519, ChaCha20).</li>
            <li><strong>OpenVPN:</strong> Sehr flexibel (läuft über UDP oder TCP 443 — kommt dadurch fast durch jede strenge Hotel-Firewall!), aber langsamer als WireGuard.</li>
            <li><strong>IPsec:</strong> Klassischer Industriestandard für Site-to-Site-Tunnel zwischen zwei Firmen-Routern.</li>
          </ul>
          <p><strong>Split-Tunnel vs. Full-Tunnel:</strong> Beim <em>Full-Tunnel</em> geht dein <strong>gesamter</strong> Internetverkehr durch das VPN (ideal im unsicheren Café-WLAN). Beim <em>Split-Tunnel</em> geht nur Firmen-/Heimnetz-Verkehr durch den Tunnel, normales YouTube-Streaming bleibt direkt (schneller!).</p>
          <div class="callout tip">
            <strong>🔬 Passender Deep-Dive im Themen-Hub:</strong>
            Erlebe VPN-Tunneling, Verschlüsselung und Praxis-Szenarien in unserer eigenen interaktiven Vollbild-Visualisierung:
            <div style="margin-top:8px;"><a class="btn btn-primary btn-sm" href="../vpn-visualisierung.html" target="_blank" rel="noopener">🛡 VPN-Visualisierung öffnen ↗</a></div>
          </div>
        `
      },
      {
        title: "13.3 Typische Netzwerkangriffe & Gegenmaßnahmen",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Angriff</th><th>Wie er funktioniert</th><th>Effektiver Schutz</th></tr></thead>
              <tbody>
                <tr><td><strong>Port-Scanning (nmap)</strong></td><td>Angreifer prüft tausende Ports auf offene Dienste &amp; alte Versionen</td><td>Default-Deny-Firewall, ungenutzte Dienste abschalten, Updates</td></tr>
                <tr><td><strong>Man-in-the-Middle (MITM)</strong></td><td>Angreifer hängt sich per ARP-Spoofing oder Fake-WLAN dazwischen</td><td>HTTPS/TLS (HSTS), VPN, SSH Host-Key prüfen</td></tr>
                <tr><td><strong>DDoS / SYN-Flood</strong></td><td>Botnetz flutet Server mit Millionen halboffener TCP-SYN-Anfragen</td><td>SYN-Cookies, Rate-Limiting, Anycast/CDN-Schutz (z. B. Cloudflare)</td></tr>
                <tr><td><strong>Brute-Force auf SSH/RDP</strong></td><td>Bots probieren tausende Passwörter pro Minute durch</td><td>SSH nur mit Key-Auth (Passwort aus!), Fail2Ban, RDP nur per VPN</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Zero Trust:</strong> Das moderne Sicherheitsmodell lautet <em>„Never trust, always verify“</em> — selbst innerhalb des Firmen-LANs wird jede Verbindung authentifiziert und verschlüsselt, statt blindem Vertrauen ins „innere Netz“.</p>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Firewall-Regeln auf Linux (ufw) & Windows (PowerShell)",
      intro: "So prüfst und härtest du die eingebaute Firewall auf beiden Betriebssystemen:",
      linux: {
        cmd: "sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow 22/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable && sudo ufw status verbose",
        desc: "Achtung auf Remote-Servern: Immer zuerst <code>ufw allow 22/tcp</code> setzen, BEVOR du <code>ufw enable</code> ausführst — sonst sperrst du dich selbst aus!"
      },
      windows: {
        cmd: "Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction\n# Beispiel: Eingehenden Port 8080 nur im privaten Netz erlauben:\n# New-NetFirewallRule -DisplayName 'DevApp' -Direction Inbound -Protocol TCP -LocalPort 8080 -Profile Private -Action Allow",
        desc: "Achte unter Windows darauf, dass öffentliche WLANs immer als Profil <strong>Öffentlich</strong> eingestuft sind (strengste Blockierregeln!)."
      }
    },
    lab: {
      id: "firewall-sim",
      title: "Interaktive Firewall-Regel-Engine (Server-Härtungs-Mission)",
      subtitle: "Härte einen öffentlichen Linux-Webserver nach dem Default-Deny-Prinzip und feuere Test-Pakete gegen deine Regeln!"
    },
    quiz: [
      {
        id: "m13q1",
        type: "mc",
        question: "Warum lässt eine Stateful Firewall die Antwortpakete eines Webservers durch, obwohl eingehend 'Default Deny' aktiv ist?",
        options: [
          "Weil Port 443 immer offen ist",
          "Weil sie die ausgehende Anfrage in ihrer Verbindungstabelle (State Table) gespeichert hat und die zugehörige Antwort erkennt",
          "Weil sie Antworten gar nicht prüft",
          "Weil TCP keine Firewall durchläuft"
        ],
        correct: 1,
        explanation: "Connection Tracking (Stateful Inspection) merkt sich aktive Verbindungen und erlaubt zugehörige Rückpakete automatisch."
      },
      {
        id: "m13q2",
        type: "mc",
        question: "Was ist der Unterschied zwischen Split-Tunnel und Full-Tunnel bei einem VPN?",
        options: [
          "Full-Tunnel leitet den gesamten Internetverkehr durch das VPN; Split-Tunnel nur den Verkehr für bestimmte Zielnetze (z. B. Firmennetz)",
          "Split-Tunnel ist immer unverschlüsselt",
          "Full-Tunnel funktioniert nur über Ethernet-Kabel",
          "Split-Tunnel verdoppelt die MTU"
        ],
        correct: 0,
        explanation: "Full-Tunnel maximiert Schutz im fremden WLAN; Split-Tunnel schont die Bandbreite des VPN-Servers im Homeoffice."
      },
      {
        id: "m13q3",
        type: "mc",
        question: "Was sollte man auf einem Linux-Remote-Server UNBEDINGT tun, bevor man 'sudo ufw enable' mit 'default deny incoming' aktiviert?",
        options: [
          "Alle Netzwerkkarten abschalten",
          "Zuerst den SSH-Port (22/tcp) erlauben, damit man sich nicht selbst aussperrt!",
          "DNS löschen",
          "IPv6 deaktivieren"
        ],
        correct: 1,
        explanation: "Ein klassischer Admin-Fehler! Ohne 'ufw allow 22/tcp' blockiert die Firewall sofort deine eigene SSH-Verbindung."
      },
      {
        id: "m13q4",
        type: "mc",
        question: "Welcher VPN-Standard punktet durch extrem kompakten Code, höchste Geschwindigkeit und native Linux-Kernel-Integration über UDP?",
        options: ["PPTP", "WireGuard", "Telnet", "SNMP"],
        correct: 1,
        explanation: "WireGuard ist der moderne Goldstandard für schnelle, schlanke und hochsichere VPNs."
      },
      {
        id: "m13q5",
        type: "mc",
        question: "Was beschreibt das Sicherheitskonzept 'Zero Trust'?",
        options: [
          "Man schaltet das Internet komplett ab",
          "Keiner Verbindung wird nur wegen ihrer Netzwerkposition ('internes LAN') vertraut — jeder Zugriff wird authentifiziert und verschlüsselt",
          "Alle Passwörter werden abgeschafft",
          "Nur Windows-Geräte dürfen ins Netz"
        ],
        correct: 1,
        explanation: "Zero Trust geht davon aus, dass Angreifer bereits im internen Netz sein könnten, und prüft jeden Zugriff strikt."
      },
      {
        id: "m13q6",
        type: "input",
        question: "Wie nennt man die isolierte Netzwerkzone für öffentlich erreichbare Server (Webserver, Mail-Gateway) zwischen Internet und internem Firmennetz? (3 Buchstaben)",
        placeholder: "z. B. VPN",
        accepted: ["dmz"],
        explanation: "DMZ = Demilitarized Zone."
      }
    ]
  },

  /* ========================================================================
     MODUL 14: Wie Applikationen vernetzt sind — Reverse Proxy, Load Balancer & Docker
     ======================================================================== */
  {
    id: 14,
    phase: "Phase 4: Sicherheit & Architektur",
    title: "Moderne App-Netzwerke: Sockets, Reverse Proxy, Load Balancer & Docker",
    shortTitle: "Reverse Proxy, Docker & Cloud",
    category: "Applikationen",
    durationMin: 120,
    bannerImage: "assets/images/cloud-apps.jpg",
    summary: "Verbinde dein Netzwerkwissen mit echter Software-Entwicklung & Hosting! Verstehe 127.0.0.1 vs. 0.0.0.0, warum Nginx/Caddy vor jeder App steht, wie Load Balancer Ausfälle abfangen und wie Docker-Netzwerke funktionieren.",
    goals: [
      "Den Unterschied beim Server-Binding zwischen 127.0.0.1, 0.0.0.0 und einer spezifischen LAN-IP beherrschen",
      "Aufgaben eines Reverse Proxy (TLS-Terminierung, Domain-Routing, Caching) erklären",
      "Load Balancing, Health Checks und CDNs verstehen",
      "Docker-Netzwerkmodi (Bridge, Host, Port-Mapping -p, internes Container-DNS) sicher anwenden"
    ],
    sections: [
      {
        title: "14.1 Bind-Adresse einer Applikation: 127.0.0.1 vs. 0.0.0.0",
        html: `
          <p>Einer der häufigsten Stolpersteine, wenn du deine erste eigene Web-App (Node.js, Python, Java, Go) oder Datenbank startest, ist die Frage: <em>„Auf welcher IP lauscht mein Programm?“</em></p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bind-Adresse</th><th>Wer kann die App erreichen?</th><th>Typischer Einsatz</th></tr></thead>
              <tbody>
                <tr><td><code>127.0.0.1:3000</code></td><td><strong>Nur Programme auf demselben Rechner!</strong></td><td>Lokale Entwicklung, Datenbanken &amp; Apps hinter einem Reverse Proxy</td></tr>
                <tr><td><code>0.0.0.0:3000</code></td><td><strong>Alle Netzwerkkarten</strong> (Loopback, LAN, WLAN, ggf. Internet)</td><td>Öffentliche Server, Docker-Container (sonst klappt Port-Mapping nicht!)</td></tr>
                <tr><td><code>192.168.10.50:3000</code></td><td>Nur über diese eine spezifische LAN-Schnittstelle</td><td>Interne Dienste auf Servern mit mehreren Netzwerkkarten</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>💡 Profi-Merksatz für Docker &amp; Cloud:</strong>
            Läuft deine App in einem Docker-Container und bindet versehentlich nur an <code>127.0.0.1</code>, kannst du sie selbst mit <code>-p 8080:3000</code> von außen NICHT erreichen — im Container muss sie an <code>0.0.0.0</code> binden!
          </div>
        `
      },
      {
        title: "14.2 Reverse Proxy, Load Balancer & CDN",
        html: `
          <p>In professionellen Umgebungen redet der Browser fast nie direkt mit deiner Python- oder Node-App. Stattdessen durchläuft ein Request eine clevere Kette:</p>
          <ol>
            <li><strong>CDN (Content Delivery Network, z. B. Cloudflare/Fastly):</strong> Speichert Bilder, CSS und Videos auf Servern direkt in deiner Nähe (z. B. Frankfurt statt USA) und filtert DDoS-Angriffe heraus.</li>
            <li><strong>Reverse Proxy (Nginx, Caddy, Traefik):</strong> Lauscht zentral auf Port 80/443, kümmert sich automatisch um HTTPS/TLS-Zertifikate (Let's Encrypt) und verteilt Anfragen anhand des <code>Host</code>-Headers weiter: <code>shop.firma.de → 127.0.0.1:3000</code>, <code>blog.firma.de → 127.0.0.1:4000</code>!</li>
            <li><strong>Load Balancer:</strong> Wenn 10.000 Nutzer gleichzeitig kommen, verteilt er die Last gleichmäßig (z. B. <em>Round Robin</em>) auf mehrere identische App-Instanzen. Führt regelmäßige <strong>Health Checks</strong> durch — stürzt App #1 ab, leitet er innerhalb von Sekunden 100% auf App #2 um!</li>
          </ol>
        `
      },
      {
        title: "14.3 Docker-Netzwerke einfach verstanden",
        html: `
          <p>Docker erzeugt auf deinem Linux-Host (oder in Windows WSL2) virtuelle Netzwerkkarten und virtuelle Switches:</p>
          <ul>
            <li><strong>Bridge-Netzwerk (Standard):</strong> Jeder Container bekommt eine eigene private IP (z. B. <code>172.18.0.2</code>). In benutzerdefinierten Docker-Netzen (<code>docker network create mynet</code>) gibt es ein <strong>eingebautes DNS</strong>: Dein Web-Container erreicht deine Datenbank einfach unter dem Container-Namen <code>postgres:5432</code> statt einer IP!</li>
            <li><strong>Port-Mapping (<code>-p 8080:80</code>):</strong> Verbindet Host-Port <code>8080</code> per NAT/DNAT mit Container-Port <code>80</code>.</li>
            <li><strong>Host-Netzwerk (<code>--network host</code>):</strong> Der Container teilt sich direkt den Netzwerk-Stack des Linux-Hosts (kein NAT, maximale Performance, aber keine Port-Isolation).</li>
          </ul>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Lokalen Webserver starten & Binding testen",
      intro: "Teste selbst in 10 Sekunden den Unterschied zwischen <code>127.0.0.1</code> und <code>0.0.0.0</code> mit Python:",
      linux: {
        cmd: "# Nur lokal erreichbar:\npython3 -m http.server 8000 --bind 127.0.0.1\n# Im zweiten Terminal prüfen:\nss -tulnp | grep 8000",
        desc: "Startest du ihn stattdessen mit <code>--bind 0.0.0.0</code>, kannst du die Seite sogar vom Smartphone im selben WLAN über deine PC-IP aufrufen!"
      },
      windows: {
        cmd: "python -m http.server 8000 --bind 127.0.0.1\n# Im zweiten PowerShell-Fenster prüfen:\nGet-NetTCPConnection -LocalPort 8000",
        desc: "Beim Binden an <code>0.0.0.0</code> fragt dich die Windows Defender Firewall beim ersten Mal automatisch, ob du den Zugriff im privaten Netz erlauben willst!"
      }
    },
    lab: {
      id: "app-arch",
      title: "Interaktiver Cloud- & App-Architektur-Simulator",
      subtitle: "Verfolge HTTPS-Requests durch Reverse Proxy, Load Balancer, Docker-Container und Datenbank — und teste den Live-Ausfall eines Containers!"
    },
    quiz: [
      {
        id: "m14q1",
        type: "mc",
        question: "Warum kann man mehrere Webseiten (app1.de, app2.de, api.de) auf EINEM einzigen Server über Port 443 hosten?",
        options: [
          "Weil ein Reverse Proxy (z. B. Nginx/Caddy) den HTTP-Host-Header / SNI liest und an unterschiedliche interne App-Ports weiterleitet",
          "Weil jede Webseite einen anderen Router kauft",
          "Weil TCP Port 443 mehrfach gleichzeitig von verschiedenen Apps belegt werden kann",
          "Das ist technisch unmöglich"
        ],
        correct: 0,
        explanation: "Der Reverse Proxy besitzt Port 443 exklusiv und routet Anfragen anhand des Domainnamens an interne Ports (z. B. 3000, 4000, 5000)."
      },
      {
        id: "m14q2",
        type: "mc",
        question: "Deine Web-App läuft in einem Docker-Container mit '-p 8080:3000', aber von außen kommt nur 'Connection reset'. Im Container lauscht die App auf '127.0.0.1:3000'. Was ist die Lösung?",
        options: [
          "Die App im Container muss auf '0.0.0.0:3000' binden statt auf '127.0.0.1:3000'",
          "Man muss Port 8080 in 8081 ändern",
          "Man muss DNS neu starten",
          "Docker unterstützt keinen Port 3000"
        ],
        correct: 0,
        explanation: "127.0.0.1 im Container ist nur der Container selbst — für Docker-Port-Mapping muss die App auf 0.0.0.0 lauschen!"
      },
      {
        id: "m14q3",
        type: "mc",
        question: "Wie merkt ein Load Balancer, dass einer von zwei Backend-Servern abgestürzt ist?",
        options: [
          "Durch regelmäßige automatische Health Checks (z. B. HTTP GET /health)",
          "Erst wenn ein Admin eine E-Mail schreibt",
          "Durch ARP-Broadcasts",
          "Gar nicht, er sendet weiter an den toten Server"
        ],
        correct: 0,
        explanation: "Health Checks testen alle paar Sekunden die Gesundheit der Backends und nehmen ausgefallene Instanzen automatisch aus der Rotation."
      },
      {
        id: "m14q4",
        type: "mc",
        question: "Wie erreichen sich zwei Container (z. B. 'web' und 'db') am elegantesten in einem benutzerdefinierten Docker-Bridge-Netzwerk?",
        options: [
          "Über ihre öffentliche IPv4-Adresse",
          "Über den Container-Namen (z. B. 'db:5432') dank Dockers eingebautem internen DNS",
          "Über Bluetooth",
          "Nur über /etc/hosts auf dem Router"
        ],
        correct: 1,
        explanation: "In user-defined Bridge-Netzen löst Docker Container-Namen automatisch in deren interne Container-IPs auf!"
      },
      {
        id: "m14q5",
        type: "mc",
        question: "Welchen Hauptvorteil bietet ein CDN (Content Delivery Network) für globale Webseiten?",
        options: [
          "Statische Inhalte werden weltweit nah am Nutzer zwischengespeichert (geringere Latenz) und DDoS-Spitzen abgefedert",
          "Es ersetzt die Datenbank komplett",
          "Es vergibt private IP-Adressen im Heimnetz",
          "Es macht HTTPS überflüssig"
        ],
        correct: 0,
        explanation: "CDNs bringen Daten geografisch nah an die Endnutzer und entlasten den Ursprungsserver enorm."
      },
      {
        id: "m14q6",
        type: "match",
        question: "Ordne jede moderne Web-Architektur-Komponente ihrer Hauptaufgabe zu!",
        pairs: [
          { left: "Reverse Proxy (Nginx/Caddy)", right: "Terminiert HTTPS/TLS und routet Domains an interne Ports" },
          { left: "Load Balancer", right: "Verteilt Last auf mehrere Server + Health Checks" },
          { left: "Docker Port-Mapping (-p 8080:80)", right: "Verbindet Host-Port 8080 mit Container-Port 80" },
          { left: "Bind 127.0.0.1", right: "Erlaubt ausschließlich lokale Verbindungen vom selben Host" }
        ],
        explanation: "Diese vier Bausteine bilden das Rückgrat fast jeder modernen Web- und Cloud-Anwendung!"
      }
    ]
  }
);
