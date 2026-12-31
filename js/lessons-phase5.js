/* ==========================================================================
   NetCraft Academy — PHASE 5: OS-Praxis & Troubleshooting (Module 15-16 · ~6h)
   Windows vs. Linux Netzwerk-Stack, Dual-OS Terminal, Wireshark & Detektiv-Lab
   ========================================================================== */

window.NETCRAFT_LESSONS = window.NETCRAFT_LESSONS || [];

window.NETCRAFT_LESSONS.push(
  /* ========================================================================
     MODUL 15: Netzwerk-Praxis auf Windows & Linux im Detail
     ======================================================================== */
  {
    id: 15,
    phase: "Phase 5: OS-Praxis & Meisterschaft",
    title: "Netzwerk-Praxis auf Windows & Linux — Werkzeuge & OS-Stack",
    shortTitle: "Windows & Linux Praxis",
    category: "Betriebssysteme",
    durationMin: 180,
    summary: "Werde auf beiden Welten zuhause! Verstehe, wie der Windows- und Linux-Kernel Netzwerke verwalten, meistere alle wichtigen CLI-Tools Seite an Seite und schließe die Praxis-Missionen im Dual-OS-Terminal ab.",
    goals: [
      "Den Weg eines Pakets durch den OS-Netzwerkstack (NIC → Treiber → Kernel → Socket → App) verstehen",
      "Alle wichtigen Netzwerk-Werkzeuge unter Linux (ip, ss, dig, nmcli, nc, ufw) und Windows (ipconfig, netstat, PowerShell, tnc) sicher anwenden",
      "Konfigurationsorte unter Linux (Netplan, NetworkManager, /etc/hosts) und Windows (Adapter, Firewall-Profile) kennen",
      "Alle Missionen im interaktiven Dual-OS-Terminal selbstständig absolvieren"
    ],
    sections: [
      {
        title: "15.1 Wie das Betriebssystem Netzwerke unter der Haube verwaltet",
        html: `
          <p>Wenn ein Ethernet-Frame an deiner Netzwerkkarte ankommt, passiert in Millisekunden eine präzise Zusammenarbeit zwischen Hardware und Betriebssystem-Kernel:</p>
          <ol>
            <li><strong>NIC (Netzwerkkarte) &amp; Treiber:</strong> Empfängt elektrische Signale, prüft Ziel-MAC &amp; FCS-Prüfsumme und meldet per Interrupt dem Kernel: „Neues Paket da!“</li>
            <li><strong>Kernel TCP/IP-Stack:</strong> Prüft IP-Header, Firewall-Regeln (<code>nftables</code> unter Linux, <em>Windows Filtering Platform</em> unter Windows) und TCP/UDP-Port.</li>
            <li><strong>Socket-Puffer → Applikation:</strong> Der Kernel legt die entpackten Nutzdaten in den Socket-Puffer genau des Programms (z. B. Chrome oder Nginx), das auf diesem Port lauscht!</li>
          </ol>
          <div class="diagram-box">
            <svg viewBox="0 0 640 95" width="640" height="95">
              <rect x="12" y="24" width="108" height="46" rx="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/>
              <text x="66" y="45" text-anchor="middle" fill="#f1f5f9" font-size="10" font-weight="bold">🔌 NIC + Treiber</text>
              <text x="66" y="60" text-anchor="middle" fill="#94a3b8" font-size="8">L1/L2 Frame &amp; FCS</text>
              <text x="132" y="51" text-anchor="middle" fill="#38bdf8" font-size="14">→</text>

              <rect x="145" y="24" width="135" height="46" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="212" y="45" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">⚙ Kernel TCP/IP</text>
              <text x="212" y="60" text-anchor="middle" fill="#94a3b8" font-size="8">Routing &amp; Firewall</text>
              <text x="292" y="51" text-anchor="middle" fill="#38bdf8" font-size="14">→</text>

              <rect x="305" y="24" width="135" height="46" rx="7" fill="#1e293b" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="372" y="45" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="bold">📬 Socket (IP:Port)</text>
              <text x="372" y="60" text-anchor="middle" fill="#94a3b8" font-size="8">z. B. 0.0.0.0:443</text>
              <text x="452" y="51" text-anchor="middle" fill="#10b981" font-size="14">→</text>

              <rect x="465" y="24" width="160" height="46" rx="7" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>
              <text x="545" y="45" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">🚀 Applikation (PID)</text>
              <text x="545" y="60" text-anchor="middle" fill="#cbd5e1" font-size="8">Browser, Nginx, Postgres</text>
            </svg>
          </div>
        `
      },
      {
        title: "15.2 Linux vs. Windows — Der komplette Werkzeugkasten",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Aufgabe</th><th>🐧 Linux (Modern)</th><th>🪟 Windows (CMD &amp; PowerShell)</th></tr></thead>
              <tbody>
                <tr><td>IP &amp; Schnittstellen</td><td><code>ip a</code> / <code>nmcli dev status</code></td><td><code>ipconfig /all</code> / <code>Get-NetIPAddress</code></td></tr>
                <tr><td>Routing-Tabelle</td><td><code>ip route</code></td><td><code>route print</code> / <code>Get-NetRoute</code></td></tr>
                <tr><td>Offene Ports &amp; PIDs</td><td><code>sudo ss -tulnp</code> / <code>lsof -i</code></td><td><code>netstat -ano</code> / <code>Get-NetTCPConnection</code></td></tr>
                <tr><td>TCP-Port testen</td><td><code>nc -zv host 443</code></td><td><code>Test-NetConnection host -Port 443</code></td></tr>
                <tr><td>DNS abfragen</td><td><code>dig example.de</code></td><td><code>nslookup</code> / <code>Resolve-DnsName</code></td></tr>
                <tr><td>DNS-Cache leeren</td><td><code>sudo resolvectl flush-caches</code></td><td><code>ipconfig /flushdns</code></td></tr>
                <tr><td>ARP / Nachbarn</td><td><code>ip neigh</code> / <code>arp -a</code></td><td><code>arp -a</code> / <code>Get-NetNeighbor</code></td></tr>
                <tr><td>Firewall</td><td><code>ufw</code> / <code>nftables</code> / <code>firewalld</code></td><td>Windows Defender Firewall (<code>Get-NetFirewallRule</code>)</td></tr>
                <tr><td>Lokale Hosts-Datei</td><td><code>/etc/hosts</code></td><td><code>C:\Windows\System32\drivers\etc\hosts</code></td></tr>
              </tbody>
            </table>
          </div>
          <h3>Typische Konfigurationssysteme unter Linux</h3>
          <ul>
            <li><strong>Desktop (Ubuntu, Fedora, Mint):</strong> Meist verwaltet <strong>NetworkManager</strong> (GUI + <code>nmcli</code>) WLAN, Ethernet und VPNs.</li>
            <li><strong>Server (Ubuntu Server):</strong> Nutzt oft <strong>Netplan</strong> (saubere YAML-Dateien unter <code>/etc/netplan/*.yaml</code>, anwenden mit <code>sudo netplan apply</code>).</li>
            <li><strong>DNS unter Linux:</strong> Moderne Distros nutzen <code>systemd-resolved</code> (lauscht lokal auf <code>127.0.0.53:53</code>).</li>
          </ul>
          <h3>Besonderheiten unter Windows</h3>
          <ul>
            <li><strong>Netzwerkprofile:</strong> Windows unterscheidet strikt zwischen <em>Öffentlich</em> (z. B. Café — Netzwerkkennung &amp; Dateifreigaben blockiert) und <em>Privat</em> (Heimnetz — SMB &amp; lokale Dienste erlaubt). Ein Klassiker: Wenn Ping oder Dateifreigabe im Heimnetz nicht geht, steht das WLAN oft versehentlich auf „Öffentlich“!</li>
            <li><strong>WSL2 (Windows Subsystem for Linux):</strong> Führt einen echten Linux-Kernel in einer leichtgewichtigen VM mit eigenem virtuellen Switch aus — super, um Linux-Netzwerktools direkt unter Windows zu üben!</li>
          </ul>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Datei zwischen Windows und Linux sicher übertragen (SCP)",
      intro: "Dank eingebautem OpenSSH auf beiden Systemen brauchst du keinen USB-Stick mehr — kopiere Dateien direkt übers Netzwerk:",
      linux: {
        cmd: "# Datei von deinem PC auf einen Linux-Server kopieren:\nscp bericht.pdf user@192.168.10.50:/home/user/\n# Oder komplette Ordner synchronisieren:\nrsync -avz ./projekt/ user@192.168.10.50:/var/www/projekt/",
        desc: "<code>scp</code> und <code>rsync</code> laufen komplett verschlüsselt über SSH (Port 22)."
      },
      windows: {
        cmd: "# Funktioniert in Windows PowerShell exakt genauso!\nscp C:\\Users\\Admin\\bericht.pdf user@192.168.10.50:/home/user/",
        desc: "Für grafische Drag-&-Drop-Übertragung sind zudem <strong>WinSCP</strong> oder <strong>FileZilla (SFTP)</strong> extrem beliebt."
      }
    },
    lab: {
      id: "dual-terminal",
      title: "Interaktives Dual-OS Netzwerk-Terminal (Linux bash & Windows PowerShell)",
      subtitle: "Wechsle zwischen Linux und Windows, probiere echte Befehle aus und löse alle 5 Diagnose-Missionen!"
    },
    quiz: [
      {
        id: "m15q1",
        type: "mc",
        question: "Du kannst deinen Windows-PC im Heimnetz plötzlich nicht mehr anpingen und keine Dateifreigaben erreichen. Was ist eine sehr häufige Windows-Ursache?",
        options: [
          "Das Netzwerkprofil steht versehentlich auf 'Öffentlich' statt 'Privat' (strengere Windows-Firewall)",
          "Windows unterstützt kein ICMP",
          "Die Festplatte ist zu schnell",
          "Der Monitor hat falsche Auflösung"
        ],
        correct: 0,
        explanation: "Im Profil 'Öffentlich' blockiert die Windows Defender Firewall eingehende Pings (ICMP) und SMB-Dateifreigaben zum Schutz in fremden WLANs."
      },
      {
        id: "m15q2",
        type: "mc",
        question: "Welcher Befehl ersetzt unter modernem Linux das veraltete 'ifconfig' und 'route'?",
        options: ["netsh", "ip (aus iproute2: ip a, ip route, ip neigh)", "ipconfig", "ping"],
        correct: 1,
        explanation: "Das Paket iproute2 mit dem zentralen Befehl 'ip' ist seit Jahren der moderne Linux-Standard."
      },
      {
        id: "m15q3",
        type: "mc",
        question: "Welcher Befehl testet in Windows PowerShell am schnellsten, ob Port 5432 auf einem Server offen ist?",
        options: ["ipconfig /port 5432", "Test-NetConnection server -Port 5432", "arp -a 5432", "tracert 5432"],
        correct: 1,
        explanation: "Test-NetConnection (Kurzform: tnc) führt einen echten TCP-Handshake-Test auf den gewünschten Port durch."
      },
      {
        id: "m15q4",
        type: "mc",
        question: "Wo liegt die lokale hosts-Datei unter Windows?",
        options: [
          "C:\\hosts.txt",
          "C:\\Windows\\System32\\drivers\\etc\\hosts",
          "C:\\Users\\hosts",
          "/etc/hosts"
        ],
        correct: 1,
        explanation: "Unter Windows liegt sie tief versteckt in C:\\Windows\\System32\\drivers\\etc\\hosts (zum Bearbeiten Administratorrechte nötig!)."
      },
      {
        id: "m15q5",
        type: "input",
        question: "Mit welchem Befehl (2 Buchstaben) testest du unter Linux blitzschnell offene Ports (z. B. '... -zv host 443')?",
        placeholder: "z. B. ip",
        accepted: ["nc", "netcat"],
        explanation: "nc (Netcat) ist das universelle Linux-Tool für TCP/UDP-Verbindungstests."
      },
      {
        id: "m15q6",
        type: "match",
        question: "Ordne jeden Linux-Befehl seinem direkten Windows-Gegenstück zu!",
        pairs: [
          { left: "Linux: ip a", right: "Windows: ipconfig /all" },
          { left: "Linux: ip route", right: "Windows: route print" },
          { left: "Linux: ss -tulnp", right: "Windows: netstat -ano" },
          { left: "Linux: dig example.de", right: "Windows: nslookup / Resolve-DnsName" }
        ],
        explanation: "Mit dieser Gegenüberstellung bist du sofort in beiden Betriebssystem-Welten sicher unterwegs!"
      }
    ]
  },

  /* ========================================================================
     MODUL 16: Systematisches Troubleshooting, Wireshark & Fallstudien
     ======================================================================== */
  {
    id: 16,
    phase: "Phase 5: OS-Praxis & Meisterschaft",
    title: "Systematisches Troubleshooting, Wireshark & Echte Störungsfälle",
    shortTitle: "Troubleshooting & Wireshark",
    category: "Meisterschaft",
    durationMin: 180,
    bannerImage: "assets/images/packet-inspect.jpg",
    summary: "Das große Finale vor der Abschlussprüfung! Lerne professionelle Fehlerdiagnose nach OSI, meistere Wireshark-Filter & tcpdump und löse realistische Admin-Störungsfälle im Detektiv-Lab.",
    goals: [
      "Bottom-Up, Top-Down und Divide-and-Conquer als strukturierte Diagnosemethoden einsetzen",
      "Die 7-Schritte-Checkliste bei 'Kein Internet!' fehlerfrei abarbeiten",
      "Wireshark-Display-Filter und tcpdump-Kommandos zur Paketanalyse anwenden",
      "Alle Störungsfälle im Detektiv-Lab lösen und sicher in die 30-Fragen-Abschlussprüfung starten"
    ],
    sections: [
      {
        title: "16.1 Drei bewährte Troubleshooting-Strategien",
        html: `
          <ul>
            <li><strong>Bottom-Up (Layer 1 → 7):</strong> Ideal für Einsteiger und bei Totalausfall — erst Kabel/Link prüfen, dann IP, dann Gateway, dann Internet, dann DNS, dann App!</li>
            <li><strong>Top-Down (Layer 7 → 1):</strong> Sinnvoll, wenn nur <em>eine</em> einzelne App spinnt (z. B. Webseiten gehen, nur Outlook nicht → direkt auf Layer 7 / Mail-Port starten!).</li>
            <li><strong>Divide-and-Conquer (Mitte = Layer 3):</strong> Profis starten oft sofort mit <code>ping 8.8.8.8</code>! Klappt der Ping, sind Layer 1, 2 und 3 sofort bewiesen → Fehler liegt garantiert weiter oben (Layer 4–7: DNS, Firewall, App)! Klappt er nicht, sucht man darunter (Layer 1–3)!</li>
          </ul>
          <div class="diagram-box">
            <svg viewBox="0 0 640 140" width="640" height="140">
              <rect x="210" y="10" width="220" height="34" rx="8" fill="#0ea5e9"/>
              <text x="320" y="31" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">⚡ Start: ping 8.8.8.8</text>
              <line x1="265" y1="44" x2="155" y2="78" stroke="#10b981" stroke-width="2.5"/>
              <line x1="375" y1="44" x2="485" y2="78" stroke="#f43f5e" stroke-width="2.5"/>
              <text x="190" y="64" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">KLAPPT ✓</text>
              <text x="450" y="64" text-anchor="middle" fill="#f43f5e" font-size="10" font-weight="bold">FEHLER ✕</text>

              <rect x="20" y="78" width="275" height="52" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.8"/>
              <text x="157" y="98" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">Layer 1–3 sind OK! Suche OBEN (L4–L7):</text>
              <text x="157" y="116" text-anchor="middle" fill="#e2e8f0" font-size="9">DNS (dig/nslookup) → Port (nc/tnc) → Firewall → App</text>

              <rect x="345" y="78" width="275" height="52" rx="8" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="1.8"/>
              <text x="482" y="98" text-anchor="middle" fill="#f43f5e" font-size="10" font-weight="bold">Suche UNTEN (Layer 1–3):</text>
              <text x="482" y="116" text-anchor="middle" fill="#e2e8f0" font-size="9">Kabel/WLAN → IP (169.254?) → ping Gateway → Route</text>
            </svg>
            <div class="diagram-caption">Divide-and-Conquer in 2 Sekunden: Ein einziger Ping auf 8.8.8.8 halbiert sofort die Fehlersuche!</div>
          </div>
          <h3>Die ultimative 7-Schritte-Notfallcheckliste</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Schritt</th><th>Test</th><th>Wenn es FEHLSCHLÄGT → Ursache</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Link (L1)</strong></td><td>Kabel / LED / WLAN-Symbol</td><td>Kabel defekt, Port tot, WLAN aus</td></tr>
                <tr><td><strong>2. IP (L2/3)</strong></td><td><code>ip a</code> / <code>ipconfig</code></td><td><code>169.254.x.x</code> → DHCP-Server nicht erreichbar!</td></tr>
                <tr><td><strong>3. Loopback</strong></td><td><code>ping 127.0.0.1</code></td><td>Lokaler TCP/IP-Stack oder Treiber defekt</td></tr>
                <tr><td><strong>4. Gateway</strong></td><td><code>ping 192.168.1.1</code></td><td>Falsches Subnetz, VLAN-Fehler, Switch/Router down</td></tr>
                <tr><td><strong>5. Internet IP</strong></td><td><code>ping 8.8.8.8</code></td><td>Router offline, ISP-Störung, falsche Default-Route oder NAT defekt</td></tr>
                <tr><td><strong>6. DNS (L7)</strong></td><td><code>dig google.de</code> / <code>nslookup</code></td><td>DNS-Server falsch oder ausgefallen (häufigster Fehler überhaupt!)</td></tr>
                <tr><td><strong>7. Port &amp; App</strong></td><td><code>nc -zv</code> / <code>tnc</code> / <code>ss -tulnp</code></td><td>App abgestürzt, bindet nur an <code>127.0.0.1</code> oder Firewall blockt Port</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        title: "16.2 Paketanalyse mit Wireshark & tcpdump",
        html: `
          <p><strong>Wireshark</strong> ist das Röntgengerät für Netzwerke: Es schneidet jedes einzelne Frame auf deiner Netzwerkkarte mit und dekodiert alle Header von Layer 2 bis Layer 7. Da in einer Sekunde tausende Pakete fließen, sind <strong>Display-Filter</strong> dein wichtigstes Werkzeug:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Wireshark Display-Filter</th><th>Was du damit sofort findest</th></tr></thead>
              <tbody>
                <tr><td><code>ip.addr == 192.168.1.42</code></td><td>Nur Verkehr von oder zu diesem Host</td></tr>
                <tr><td><code>tcp.port == 443 || tcp.port == 80</code></td><td>Gesamter Web-Verkehr</td></tr>
                <tr><td><code>dns</code></td><td>Alle DNS-Anfragen und Antworten (sofort erkennbar: NXDOMAIN / Timeouts)</td></tr>
                <tr><td><code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code></td><td>Alle neuen TCP-Verbindungsaufbauten (super zum Erkennen von Port-Scans!)</td></tr>
                <tr><td><code>tcp.analysis.retransmission</code></td><td>Verlorene Pakete &amp; Neusendungen (Beweis für schlechtes WLAN oder Kabel!)</td></tr>
                <tr><td><code>tcp.flags.reset == 1</code></td><td>Abgelehnte/abgebrochene Verbindungen (Firewall-Reject oder geschlossener Port)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <strong>🎓 Du hast alle 16 Module durchgearbeitet!</strong>
            Löse jetzt die Detektiv-Fälle und das Abschlussquiz unten — und stell dich danach links im Menü der großen <strong>30-Fragen-Abschlussprüfung</strong> für dein NetCraft-Zertifikat!
          </div>
        `
      }
    ],
    osPractice: {
      title: "Praxis: Pakete auf einem Server mitschneiden & in Wireshark öffnen",
      intro: "Linux-Server haben keine grafische Oberfläche — deshalb schneidet man dort mit <code>tcpdump</code> mit und analysiert die <code>.pcap</code>-Datei bequem lokal in Wireshark:",
      linux: {
        cmd: "# Live-DNS-Pakete im Terminal anzeigen:\nsudo tcpdump -i any port 53 -n\n# 200 Pakete für Wireshark in Datei speichern:\nsudo tcpdump -i any -c 200 -w fehler.pcap",
        desc: "Das Flag <code>-n</code> verhindert DNS-Rückwärtsabfragen von tcpdump selbst — dadurch ist die Ausgabe sauber und sofort lesbar."
      },
      windows: {
        cmd: "# Wireshark installieren (inkl. Npcap) und gewünschtes Interface (WLAN/Ethernet) anklicken!\n# Oben in der Filterzeile z. B. 'dns || tcp.analysis.retransmission' eintippen.",
        desc: "Mit Rechtsklick auf ein TCP-Paket → <strong>Follow → TCP Stream</strong> siehst du den gesamten Dialog einer Verbindung am Stück!"
      }
    },
    lab: {
      id: "troubleshoot-lab",
      title: "Netzwerk-Detektiv: Echte Störungsfälle analysieren & lösen",
      subtitle: "Nutze die Diagnose-Buttons wie ein echter Netzwerk-Ingenieur, lies die Ausgaben und finde die exakte Ursache!"
    },
    quiz: [
      {
        id: "m16q1",
        type: "mc",
        question: "Warum ist die 'Divide-and-Conquer'-Methode (Start mit 'ping 8.8.8.8') bei Profis so beliebt?",
        options: [
          "Weil ein erfolgreicher Ping sofort beweist, dass Layer 1 bis 3 funktionieren — und man die Hälfte des OSI-Modells ausschließen kann",
          "Weil ping automatisch DNS-Server repariert",
          "Weil ping nur auf Layer 7 läuft",
          "Weil man danach kein Wireshark mehr braucht"
        ],
        correct: 0,
        explanation: "Mit einem einzigen 2-Sekunden-Befehl halbierst du den Suchraum entlang des OSI-Modells!"
      },
      {
        id: "m16q2",
        type: "mc",
        question: "In Wireshark leuchten massenhaft schwarze/rote Zeilen beim Filter 'tcp.analysis.retransmission' auf. Worauf deutet das hin?",
        options: [
          "Auf perfekte Leitungsqualität",
          "Auf Paketverluste (z. B. schlechtes WLAN, defektes Kabel oder überlastete Leitung), weshalb TCP Segmente ständig neu senden muss",
          "Auf eine erfolgreiche DNS-Auflösung",
          "Auf einen aktiven VPN-Tunnel"
        ],
        correct: 1,
        explanation: "Viele TCP-Retransmissions sind das eindeutigste Symptom für physische Störungen oder überlastete Links."
      },
      {
        id: "m16q3",
        type: "mc",
        question: "Du siehst in Wireshark hunderte Pakete mit 'tcp.flags.syn == 1 && tcp.flags.ack == 0' von einer fremden IP an Ports 21, 22, 23, 80, 443, 3389, 5432. Was passiert da gerade?",
        options: [
          "Ein normaler Windows-Update-Download",
          "Ein TCP-SYN-Port-Scan (jemand tastet deinen Server nach offenen Ports ab)",
          "Eine DHCP-Verlängerung",
          "Ein ARP-Cache-Refresh"
        ],
        correct: 1,
        explanation: "Systematische SYN-Pakete an viele verschiedene Zielports von derselben Quell-IP sind das klassische Muster eines Port-Scans (z. B. nmap)."
      },
      {
        id: "m16q4",
        type: "mc",
        question: "Ping auf das eigene Gateway (192.168.1.1) funktioniert, aber 'ping 8.8.8.8' meldet Timeout. Wo liegt das Problem?",
        options: [
          "Defektes Netzwerkkabel zwischen PC und Switch",
          "Zwischen Router und Internet (z. B. ISP-Störung, fehlende Default-Route auf dem Router oder NAT-Problem)",
          "Defekter Arbeitsspeicher im PC",
          "Falsche Browser-Erweiterung"
        ],
        correct: 1,
        explanation: "Da das lokale Gateway antwortet, ist dein LAN in Ordnung — der Fehler liegt ab dem Router Richtung WAN/ISP."
      },
      {
        id: "m16q5",
        type: "input",
        question: "Mit welchem Linux-Kommandozeilen-Tool zeichnest du Live-Netzwerkpakete in eine .pcap-Datei auf? (1 Wort)",
        placeholder: "z. B. ping",
        accepted: ["tcpdump"],
        explanation: "tcpdump ist das Standard-CLI-Paketmitschnitt-Tool unter Linux (z. B. sudo tcpdump -i any -w capture.pcap)."
      },
      {
        id: "m16q6",
        type: "match",
        question: "Ordne jedes typische Fehlerbild der wahrscheinlichsten Ursache zu!",
        pairs: [
          { left: "IP 169.254.x.x (APIPA)", right: "Kein DHCP-Server erreichbar" },
          { left: "ping 8.8.8.8 OK, Browser tot", right: "DNS-Server falsch oder offline" },
          { left: "curl localhost OK, LAN Connection refused", right: "App bindet nur an 127.0.0.1 statt 0.0.0.0" },
          { left: "Verbindung hängt 30s bis Timeout", right: "Firewall verwirft Pakete still (DROP)" }
        ],
        explanation: "Wer diese vier Muster erkennt, löst 80 % aller echten Netzwerkstörungen in wenigen Minuten!"
      }
    ]
  }
);
