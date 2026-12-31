/* ==========================================================================
   NetCraft Academy — 20-Fragen-Abschlussprüfung & Windows/Linux-Spickzettel
   ========================================================================== */

window.NETCRAFT_EXAM = [
  { id: "e1", topic: "OSI-Modell", q: "Welche PDU (Dateneinheit) gehört zur Schicht 3 (Network Layer)?", opts: ["Frame", "Paket", "Segment", "Bits"], c: 1 },
  { id: "e2", topic: "OSI-Modell", q: "Auf welcher OSI-Schicht arbeiten klassische Ethernet-Switches?", opts: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], c: 1 },
  { id: "e3", topic: "Layer 1-2", q: "Wie viele Bits umfasst eine Ethernet-MAC-Adresse?", opts: ["32 Bit", "48 Bit", "64 Bit", "128 Bit"], c: 1 },
  { id: "e4", topic: "Layer 1-2", q: "Welches Protokoll löst im lokalen LAN eine IPv4-Adresse in die zugehörige MAC-Adresse auf?", opts: ["DNS", "DHCP", "ARP", "ICMP"], c: 2 },
  { id: "e5", topic: "Subnetting", q: "Wie viele nutzbare Host-Adressen bietet ein /25-IPv4-Subnetz?", opts: ["128", "126", "62", "254"], c: 1 },
  { id: "e6", topic: "Subnetting", q: "Welche Adresse gehört NICHT zu den privaten RFC-1918-Bereichen?", opts: ["10.1.2.3", "172.16.0.1", "172.32.0.1", "192.168.0.1"], c: 2 },
  { id: "e7", topic: "Subnetting", q: "Welche Subnetzmaske entspricht der CIDR-Notation /26?", opts: ["255.255.255.128", "255.255.255.192", "255.255.255.224", "255.255.255.240"], c: 1 },
  { id: "e8", topic: "Routing & NAT", q: "Wohin sendet ein PC ein Paket, dessen Ziel-IP außerhalb seines eigenen Subnetzes liegt?", opts: ["An den DNS-Server", "An 255.255.255.255", "An sein Default Gateway (Router)", "An 127.0.0.1"], c: 2 },
  { id: "e9", topic: "Routing & NAT", q: "Welche Technik ermöglicht es einem Heimrouter, 20 interne Geräte über eine einzige öffentliche IPv4-Adresse ins Internet zu lassen?", opts: ["ARP", "PAT / NAT (Masquerading)", "VLAN Tagging", "BGP"], c: 1 },
  { id: "e10", topic: "IPv6", q: "Welche IPv6-Adresse entspricht dem IPv4-Loopback 127.0.0.1?", opts: ["fe80::1", "::1", "2001::1", "ff02::1"], c: 1 },
  { id: "e11", topic: "Transport (L4)", q: "Wie lautet die korrekte Abfolge des TCP 3-Way-Handshakes?", opts: ["SYN → SYN-ACK → ACK", "ACK → SYN → FIN", "SYN → ACK → SYN-ACK", "HELLO → SYN → ACK"], c: 0 },
  { id: "e12", topic: "Transport (L4)", q: "Welcher Standard-Port gehört zu HTTPS?", opts: ["22", "53", "80", "443"], c: 3 },
  { id: "e13", topic: "Transport (L4)", q: "Welches Transportprotokoll eignet sich am besten für Online-Gaming und Echtzeit-VoIP?", opts: ["TCP", "UDP", "SMTP", "ARP"], c: 1 },
  { id: "e14", topic: "DNS & DHCP", q: "In welcher Reihenfolge läuft der DHCP-Prozess (DORA) ab?", opts: ["Discover → Offer → Request → Acknowledge", "Direct → Open → Route → Accept", "Discover → Request → Offer → Acknowledge", "Data → Offer → Reply → Ack"], c: 0 },
  { id: "e15", topic: "DNS & DHCP", q: "Welcher DNS-Record-Typ verknüpft eine Domain mit einer IPv6-Adresse?", opts: ["A", "AAAA", "CNAME", "MX"], c: 1 },
  { id: "e16", topic: "HTTP & TLS", q: "Welcher HTTP-Statuscode bedeutet 'Authentifizierung erforderlich / nicht eingeloggt'?", opts: ["200", "301", "401", "502"], c: 2 },
  { id: "e17", topic: "Sicherheit", q: "Was bedeutet das Sicherheitsprinzip 'Default Deny' bei Firewalls?", opts: [
    "Alles ist erlaubt, außer einzelne blockierte Ports",
    "Eingehend ist standardmäßig alles blockiert; nur explizit benötigte Ports werden freigegeben",
    "Alle ausgehenden DNS-Anfragen werden geblockt",
    "Passwörter werden nach 3 Versuchen gelöscht"
  ], c: 1 },
  { id: "e18", topic: "Sicherheit", q: "Wofür nutzt man VLANs (IEEE 802.1Q) auf einem Switch?", opts: [
    "Um Netzwerke (z. B. Gäste, IoT, Büro) logisch auf derselben Hardware zu trennen",
    "Um WLAN-Reichweite zu verdoppeln",
    "Um IPv4 in IPv6 umzuwandeln",
    "Um HTTP-Header zu komprimieren"
  ], c: 0 },
  { id: "e19", topic: "Windows & Linux", q: "Mit welchem Befehl zeigt Linux alle lauschenden TCP/UDP-Ports inkl. Prozessnamen an?", opts: ["ip route", "ss -tulnp", "dig -p", "ufw list"], c: 1 },
  { id: "e20", topic: "Troubleshooting", q: "Ping auf 8.8.8.8 funktioniert einwandfrei, aber keine Webseite lässt sich per Domain öffnen. Was ist die wahrscheinlichste Ursache?", opts: [
    "Defektes Ethernet-Kabel",
    "Fehlendes Default Gateway",
    "DNS-Problem (falscher oder nicht erreichbarer DNS-Server)",
    "APIPA-Adresse 169.254.x.x"
  ], c: 2 },
  { id: "e21", topic: "Grundlagen", q: "Wie viel MB/s kannst du mit einem 400 Mbit/s Anschluss theoretisch maximal herunterladen?", opts: ["400 MB/s", "50 MB/s", "100 MB/s", "25 MB/s"], c: 1 },
  { id: "e22", topic: "Layer 1", q: "Welche drei Kanäle im 2,4-GHz-WLAN überlappen sich NICHT gegenseitig?", opts: ["1, 2 und 3", "1, 6 und 11", "3, 6 und 9", "2, 5 und 8"], c: 1 },
  { id: "e23", topic: "Binärsystem", q: "Welcher Dezimalzahl entspricht die 8-Bit-Binärzahl 10101000?", opts: ["128", "168", "192", "240"], c: 1 },
  { id: "e24", topic: "Routing", q: "Welches globale Routing-Protokoll verbindet die großen Internetanbieter (Autonome Systeme) weltweit?", opts: ["OSPF", "BGP", "ARP", "NDP"], c: 1 },
  { id: "e25", topic: "IPv6", q: "Welches Protokoll ersetzt bei IPv6 das klassische IPv4-ARP?", opts: ["DHCPv4", "NDP (Neighbor Discovery Protocol)", "SMTP", "SMB"], c: 1 },
  { id: "e26", topic: "DNS", q: "Wofür wird ein DNS-TXT-Record in der Praxis häufig eingesetzt?", opts: ["IPv4-Auflösung", "SPF/DKIM/DMARC E-Mail-Schutz & Domain-Verifizierung", "MAC-Auflösung", "Port-Forwarding"], c: 1 },
  { id: "e27", topic: "HTTP & Apps", q: "Auf welchem Transportprotokoll basiert modernes HTTP/3 (QUIC)?", opts: ["TCP", "UDP", "ICMP", "ARP"], c: 1 },
  { id: "e28", topic: "Docker & Cloud", q: "Auf welche Adresse muss eine App im Docker-Container binden, damit Port-Mapping (-p 8080:3000) von außen funktioniert?", opts: ["127.0.0.1:3000", "0.0.0.0:3000", "169.254.0.1:3000", "255.255.255.255:3000"], c: 1 },
  { id: "e29", topic: "Windows & Linux", q: "Welcher PowerShell-Befehl prüft unter Windows direkt die Erreichbarkeit eines bestimmten TCP-Ports?", opts: ["ipconfig /port", "Test-NetConnection -Port ...", "arp -p", "tracert /port"], c: 1 },
  { id: "e30", topic: "Wireshark", q: "Welcher Wireshark-Filter zeigt Paketverluste und Neusendungen in TCP-Verbindungen an?", opts: ["tcp.analysis.retransmission", "dns.timeout", "ip.ttl == 0", "arp.flood"], c: 0 }
];

window.NETCRAFT_CHEATSHEET = [
  { cat: "IP & Interfaces", task: "IP-Adressen & Adapter anzeigen", linux: "ip a  (oder ip -brief addr)", windows: "ipconfig /all  |  Get-NetIPAddress" },
  { cat: "IP & Interfaces", task: "MAC-Adressen anzeigen", linux: "ip link show", windows: "getmac /v" },
  { cat: "Layer 2 (ARP)", task: "ARP-Tabelle / Nachbarn prüfen", linux: "ip neigh  (oder arp -a)", windows: "arp -a" },
  { cat: "Routing", task: "Routing-Tabelle & Gateway", linux: "ip route show", windows: "route print  |  Get-NetRoute" },
  { cat: "Erreichbarkeit", task: "ICMP Ping senden", linux: "ping -c 4 8.8.8.8", windows: "ping 8.8.8.8" },
  { cat: "Erreichbarkeit", task: "Route / Hops verfolgen", linux: "traceroute 8.8.8.8  |  mtr 8.8.8.8", windows: "tracert 8.8.8.8" },
  { cat: "Ports & Apps", task: "Offene Ports & Prozesse", linux: "sudo ss -tulnp", windows: "netstat -ano  |  Get-NetTCPConnection" },
  { cat: "Ports & Apps", task: "TCP-Port auf Zielserver testen", linux: "nc -zv example.de 443", windows: "Test-NetConnection example.de -Port 443" },
  { cat: "DNS", task: "DNS-Records abfragen", linux: "dig example.de A / MX", windows: "nslookup example.de  |  Resolve-DnsName" },
  { cat: "DNS", task: "Lokalen DNS-Cache leeren", linux: "sudo resolvectl flush-caches", windows: "ipconfig /flushdns" },
  { cat: "DNS", task: "Lokale hosts-Datei", linux: "/etc/hosts", windows: "C:\\Windows\\System32\\drivers\\etc\\hosts" },
  { cat: "HTTP & APIs", task: "HTTP-Header & TLS prüfen", linux: "curl -vI https://example.de", windows: "curl.exe -vI https://example.de" },
  { cat: "Sicherheit", task: "Firewall-Status prüfen", linux: "sudo ufw status verbose", windows: "Get-NetFirewallProfile" },
  { cat: "Analyse", task: "Live-Pakete mitschneiden", linux: "sudo tcpdump -i any port 53 -n", windows: "Wireshark (GUI)" }
];
