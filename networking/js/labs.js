/* ==========================================================================
   NetCraft Academy — 10 Interactive Animations, Visualizers & Hands-On Labs
   ========================================================================== */

window.NetCraftLabs = (function () {
  function markDone(labId, details) {
    if (window.NetCraftState) {
      window.NetCraftState.setLabProgress(labId, true, details || { completed: true });
    }
    const badge = document.querySelector(`[data-lab-status="${labId}"]`);
    if (badge) {
      badge.textContent = "✓ Lab absolviert";
      badge.style.background = "var(--accent-emerald-soft)";
      badge.style.color = "var(--accent-emerald)";
    }
  }

  function renderLab(container, labId) {
    if (!container) return;
    const renderers = {
      "packet-basics": renderPacketBasics,
      "osi-encap": renderOsiEncap,
      "media-signal": renderMediaSignal,
      "switch-arp": renderSwitchArp,
      "binary-trainer": renderBinaryTrainer,
      "subnet-calc": renderSubnetCalc,
      "routing-nat": renderRoutingNat,
      "ipv6-lab": renderIpv6Lab,
      "tcp-udp": renderTcpUdp,
      "dns-dhcp": renderDnsDhcp,
      "http-tls": renderHttpTls,
      "vlan-sim": renderVlanSim,
      "firewall-sim": renderFirewallSim,
      "app-arch": renderAppArch,
      "dual-terminal": renderDualTerminal,
      "troubleshoot-lab": renderTroubleshootLab
    };
    const fn = renderers[labId];
    if (fn) fn(container, labId);
  }

  /* ------------------------------------------------------------------------
     LAB NEW 1: Bandbreite, Latenz & Paketvermittlungs-Animator (Modul 1)
     ------------------------------------------------------------------------ */
  function renderPacketBasics(el, labId) {
    el.innerHTML = `
      <div class="lab-controls">
        <label style="font-size:0.82rem;">Bandbreite: <strong id="pb-bw-lbl" style="color:var(--accent-cyan);">100 Mbit/s</strong></label>
        <input id="pb-bw" type="range" min="10" max="1000" step="10" value="100" style="width:120px;accent-color:#38bdf8;" />
        <label style="font-size:0.82rem;">Latenz: <strong id="pb-lat-lbl" style="color:var(--accent-amber);">20 ms</strong></label>
        <input id="pb-lat" type="range" min="5" max="250" step="5" value="20" style="width:110px;accent-color:#f59e0b;" />
        <label style="display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;cursor:pointer;">
          <input type="checkbox" id="pb-cut" /> Leitung A ausfallen lassen!
        </label>
        <button class="btn btn-primary btn-sm" id="pb-send">📦 50 MB Datei als Pakete senden</button>
      </div>
      <div class="lab-stage">
        <svg viewBox="0 0 600 180" style="width:100%;height:auto;background:#070c18;border-radius:10px;">
          <!-- Route A (Top) -->
          <path id="pb-route-a" d="M 85 90 Q 300 15 515 90" fill="none" stroke="#38bdf8" stroke-width="3" />
          <!-- Route B (Bottom) -->
          <path id="pb-route-b" d="M 85 90 Q 300 165 515 90" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" />
          <text x="300" y="34" text-anchor="middle" id="pb-lbl-a" fill="#38bdf8" font-size="11" font-weight="bold">Route A (Direkt · schnell)</text>
          <text x="300" y="158" text-anchor="middle" fill="#10b981" font-size="11" font-weight="bold">Route B (Ausweich-Route · +15ms)</text>
          <!-- Nodes -->
          <rect x="20" y="65" width="90" height="50" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="65" y="94" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">💻 Sender</text>
          <rect x="490" y="65" width="90" height="50" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="535" y="94" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">🖥 Ziel</text>
          <g id="pb-dots"></g>
        </svg>
        <div id="pb-calc" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px;"></div>
      </div>
      <div class="lab-log" id="pb-log">Verändere Bandbreite (Spurenanzahl der Autobahn) und Latenz (Reisezeit) — und teste, was bei einem Leitungsausfall passiert!</div>
    `;

    function updateMetrics() {
      const bw = Number(el.querySelector("#pb-bw").value);
      const lat = Number(el.querySelector("#pb-lat").value);
      const cut = el.querySelector("#pb-cut").checked;
      el.querySelector("#pb-bw-lbl").textContent = `${bw} Mbit/s`;
      el.querySelector("#pb-lat-lbl").textContent = `${lat} ms`;

      const routeA = el.querySelector("#pb-route-a");
      const lblA = el.querySelector("#pb-lbl-a");
      if (cut) {
        routeA.setAttribute("stroke", "#f43f5e");
        routeA.setAttribute("stroke-dasharray", "4 6");
        lblA.textContent = "Route A ✕ UNTERBROCHEN!";
        lblA.setAttribute("fill", "#f43f5e");
      } else {
        routeA.setAttribute("stroke", "#38bdf8");
        routeA.removeAttribute("stroke-dasharray");
        lblA.textContent = "Route A (Direkt · aktiv)";
        lblA.setAttribute("fill", "#38bdf8");
      }

      const mbPerSec = (bw / 8).toFixed(1);
      const dlSec = ((50 * 8) / bw).toFixed(2);
      const effLat = cut ? lat + 15 : lat;
      el.querySelector("#pb-calc").innerHTML = `
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Echter Durchsatz (÷ 8)</div><strong style="color:#38bdf8;font-family:var(--font-mono);">${mbPerSec} MB/s</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Download-Dauer (50 MB)</div><strong style="color:#10b981;font-family:var(--font-mono);">~${dlSec} Sek.</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Ping / Latenz</div><strong style="color:#f59e0b;font-family:var(--font-mono);">${effLat} ms ${effLat > 100 ? "(spürbar träge!)" : "(flüssig)"}</strong></div>
      `;
    }

    el.querySelector("#pb-bw").oninput = updateMetrics;
    el.querySelector("#pb-lat").oninput = updateMetrics;
    el.querySelector("#pb-cut").onchange = updateMetrics;

    el.querySelector("#pb-send").onclick = () => {
      const cut = el.querySelector("#pb-cut").checked;
      const dots = el.querySelector("#pb-dots");
      dots.innerHTML = "";
      const log = el.querySelector("#pb-log");
      log.innerHTML = `<span class="log-hl">[Zerlegung]</span> 50-MB-Datei wird in kleine Pakete (#1, #2, #3, #4) zerlegt...`;

      [1, 2, 3, 4].forEach((n, i) => {
        setTimeout(() => {
          const useB = cut || n % 2 === 0;
          const cy = useB ? 132 : 48;
          const color = useB ? "#10b981" : "#38bdf8";
          const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          c.setAttribute("cx", "115"); c.setAttribute("cy", "90"); c.setAttribute("r", "8");
          c.setAttribute("fill", color);
          c.style.transition = "all 0.8s ease";
          dots.appendChild(c);
          setTimeout(() => { c.setAttribute("cx", "300"); c.setAttribute("cy", String(cy)); }, 40);
          setTimeout(() => { c.setAttribute("cx", "485"); c.setAttribute("cy", "90"); }, 460);
          log.innerHTML += `<div><span style="color:${color};">[Paket #${n}]</span> fließt über ${useB ? "Ausweich-Route B" : "Direkt-Route A"} zum Ziel ✓</div>`;
          if (i === 3) {
            setTimeout(() => {
              log.innerHTML += `<div><span class="log-ok">[Empfänger]</span> Alle Pakete wieder korrekt zusammengesetzt! ${cut ? "Trotz Leitungsausfall auf Route A kam alles an!" : ""}</div>`;
              markDone(labId);
            }, 600);
          }
        }, i * 320);
      });
    };

    updateMetrics();
  }

  /* ------------------------------------------------------------------------
     LAB NEW 2: Kabel-, Glasfaser- & WLAN-Signal-Simulator (Modul 3)
     ------------------------------------------------------------------------ */
  function renderMediaSignal(el, labId) {
    const media = {
      cat5e: { name: "Kupfer Cat5e (RJ45)", maxDist: 100, baseMbps: 1000, lat: 0.4, wallPenalty: 0, note: "Ideal für 1 Gbit/s bis 100 m. Ab >100 m bricht das Signal ab!" },
      cat6a: { name: "Kupfer Cat6a (S/FTP)", maxDist: 100, baseMbps: 10000, lat: 0.3, wallPenalty: 0, note: "Standard für 10 Gbit/s im Büro & Heimnetz (inkl. PoE), max. 100 m." },
      fiber: { name: "Glasfaser Singlemode (OS2)", maxDist: 10000, baseMbps: 100000, lat: 0.2, wallPenalty: 0, note: "Lichtimpulse per Laser — kilometerweite Strecken ohne Störungen!" },
      wifi24: { name: "WLAN 2,4 GHz", maxDist: 70, baseMbps: 150, lat: 4, wallPenalty: 18, note: "Durchdringt Wände gut, aber geringe Bandbreite und viele Störungen (Mikrowellen/Nachbarn)." },
      wifi5: { name: "WLAN 5 GHz (Wi-Fi 6)", maxDist: 40, baseMbps: 1200, lat: 2, wallPenalty: 35, note: "Sehr schnell im selben Raum, aber Betonwände dämpfen 5 GHz deutlich stärker!" },
      wifi6: { name: "WLAN 6 GHz (Wi-Fi 6E/7)", maxDist: 22, baseMbps: 2400, lat: 1.5, wallPenalty: 55, note: "Ultrahohe Geschwindigkeit & kaum Störungen, aber sehr kurze Reichweite durch Wände." }
    };

    el.innerHTML = `
      <div class="lab-controls">
        <select id="ms-type" class="text-input" style="max-width:240px;flex:0;">
          ${Object.entries(media).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}
        </select>
        <label style="font-size:0.82rem;">Distanz: <strong id="ms-d-lbl" style="color:var(--accent-cyan);">25 m</strong></label>
        <input id="ms-dist" type="range" min="1" max="300" value="25" style="width:130px;accent-color:#38bdf8;" />
        <label style="font-size:0.82rem;">Betonwände (nur WLAN): <strong id="ms-w-lbl" style="color:var(--accent-amber);">1</strong></label>
        <input id="ms-walls" type="range" min="0" max="4" value="1" style="width:90px;accent-color:#f59e0b;" />
      </div>
      <div class="lab-stage" id="ms-out"></div>
      <div class="lab-log" id="ms-log">Vergleiche Kupfer, Glasfaser und die drei WLAN-Frequenzen bei verschiedenen Distanzen und Wänden!</div>
    `;

    function calc() {
      const k = el.querySelector("#ms-type").value;
      const dist = Number(el.querySelector("#ms-dist").value);
      const walls = Number(el.querySelector("#ms-walls").value);
      el.querySelector("#ms-d-lbl").textContent = `${dist} m`;
      el.querySelector("#ms-w-lbl").textContent = String(walls);

      const m = media[k];
      let quality = 100;
      if (k.startsWith("wifi")) {
        quality = Math.max(0, Math.round(100 - (dist / m.maxDist) * 70 - walls * m.wallPenalty));
      } else {
        quality = dist <= m.maxDist ? 100 : 0;
      }
      const speed = Math.round((m.baseMbps * quality) / 100);
      const color = quality >= 70 ? "#10b981" : quality >= 30 ? "#f59e0b" : "#f43f5e";

      el.querySelector("#ms-out").innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Signalqualität</div><strong style="font-size:1.25rem;color:${color};">${quality}%</strong></div>
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Erwarteter Speed</div><strong style="font-size:1.25rem;color:#38bdf8;">${speed >= 1000 ? (speed / 1000).toFixed(1) + " Gbit/s" : speed + " Mbit/s"}</strong></div>
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Status</div><strong style="color:${color};">${quality > 0 ? "Verbindung stabil ✓" : "Kein Link / Abriss ✕"}</strong></div>
        </div>
        <div style="margin-top:12px;height:10px;background:#1e293b;border-radius:99px;overflow:hidden;">
          <div style="width:${quality}%;height:100%;background:${color};transition:width 0.25s;"></div>
        </div>
      `;
      el.querySelector("#ms-log").innerHTML = `<span class="log-hl">[${m.name}]</span> ${m.note}${!k.startsWith("wifi") && dist > m.maxDist ? ` <span class="log-err">Achtung: Maximale Spezifikation (${m.maxDist} m) überschritten → nutze Glasfaser oder einen Switch dazwischen!</span>` : ""}`;
    }

    ["ms-type", "ms-dist", "ms-walls"].forEach((id) => {
      el.querySelector("#" + id).addEventListener("input", () => { calc(); markDone(labId); });
    });
    calc();
  }

  /* ------------------------------------------------------------------------
     LAB NEW 3: Interaktiver 8-Bit Binär-Schalter & Umrechnungs-Trainer (Modul 5)
     ------------------------------------------------------------------------ */
  function renderBinaryTrainer(el, labId) {
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bits = [1, 1, 0, 0, 0, 0, 0, 0]; // 192
    let targetNum = null;

    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="bin-challenge">🎯 Zufallszahl stellen</button>
        <button class="btn btn-outline btn-sm" id="bin-zero">Alle auf 0</button>
        <button class="btn btn-outline btn-sm" id="bin-all1">Alle auf 1 (255)</button>
        <span id="bin-target-msg" style="font-size:0.86rem;font-weight:700;color:var(--accent-amber);"></span>
      </div>
      <div class="lab-stage">
        <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:6px;">Klicke auf die einzelnen Bits, um sie zwischen 0 (AUS) und 1 (AN) umzuschalten:</div>
        <div class="bit-switch-grid" id="bin-grid"></div>
        <div id="bin-summary" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px;"></div>
      </div>
      <div class="lab-log" id="bin-log">Beispiel: 128 + 64 = 192 (das erste Oktett von 192.168.1.1!). Klicke „Zufallszahl stellen“, um dich selbst zu testen.</div>
    `;

    function render() {
      const dec = bits.reduce((acc, b, i) => acc + b * weights[i], 0);
      const binStr = bits.join("");
      const hexStr = "0x" + dec.toString(16).toUpperCase().padStart(2, "0");
      const activeTerms = weights.filter((_, i) => bits[i] === 1);

      el.querySelector("#bin-grid").innerHTML = weights.map((w, i) => `
        <button class="bit-switch-btn ${bits[i] ? "on" : ""}" data-bidx="${i}">
          <span class="b-weight">${w}</span>
          <span class="b-val">${bits[i]}</span>
          <span style="font-size:0.65rem;color:#64748b;">2^${7 - i}</span>
        </button>
      `).join("");

      el.querySelectorAll("[data-bidx]").forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.bidx);
          bits[i] = bits[i] ? 0 : 1;
          render();
          markDone(labId);
        };
      });

      el.querySelector("#bin-summary").innerHTML = `
        <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Dezimal (Oktett)</div><strong style="font-size:1.4rem;color:#38bdf8;font-family:var(--font-mono);">${dec}</strong></div>
        <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Binär (8 Bit)</div><strong style="font-size:1.1rem;color:#10b981;font-family:var(--font-mono);">${binStr}</strong></div>
        <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Hexadezimal</div><strong style="font-size:1.25rem;color:#a78bfa;font-family:var(--font-mono);">${hexStr}</strong></div>
      `;

      const formula = activeTerms.length ? activeTerms.join(" + ") + " = " + dec : "0";
      const log = el.querySelector("#bin-log");
      if (targetNum !== null && dec === targetNum) {
        log.innerHTML = `<span class="log-ok">🎉 PERFEKT! Du hast ${targetNum} korrekt binär eingestellt (${binStr})!</span>`;
        el.querySelector("#bin-target-msg").textContent = `✓ ${targetNum} gelöst!`;
        targetNum = null;
        markDone(labId, { solvedChallenge: true });
      } else {
        log.innerHTML = `<span class="log-hl">[Rechnung]</span> ${formula}`;
      }
    }

    el.querySelector("#bin-zero").onclick = () => { bits.fill(0); render(); };
    el.querySelector("#bin-all1").onclick = () => { bits.fill(1); render(); };
    el.querySelector("#bin-challenge").onclick = () => {
      const pool = [10, 42, 64, 127, 128, 168, 172, 192, 224, 240, 254];
      targetNum = pool[Math.floor(Math.random() * pool.length)];
      bits.fill(0);
      el.querySelector("#bin-target-msg").textContent = `🎯 Aufgabe: Stelle die Dezimalzahl ${targetNum} binär ein!`;
      render();
    };

    render();
  }

  /* ------------------------------------------------------------------------
     LAB NEW 4: IPv6-Kürzungs- & Adresstyp-Validator (Modul 8)
     ------------------------------------------------------------------------ */
  function renderIpv6Lab(el, labId) {
    el.innerHTML = `
      <div class="lab-controls">
        <input id="v6-in" class="text-input" value="2001:0db8:0000:0000:0000:0000:0000:0042" style="min-width:290px;" />
        <button class="btn btn-primary btn-sm" id="v6-check">🔍 Analysieren &amp; Kürzen</button>
        <button class="btn btn-outline btn-sm" id="v6-ex1">Beispiel: Link-Local</button>
        <button class="btn btn-outline btn-sm" id="v6-ex2">Beispiel: Loopback</button>
      </div>
      <div class="lab-stage" id="v6-out"></div>
      <div class="lab-log" id="v6-log">Gib eine beliebige IPv6-Adresse ein — der Validator prüft, expandiert und kürzt sie nach RFC 5952!</div>
    `;

    function expandIpv6(addr) {
      let s = addr.trim().toLowerCase();
      if (s.split("::").length > 2) return null;
      let groups = [];
      if (s.includes("::")) {
        const [left, right] = s.split("::");
        const lParts = left ? left.split(":") : [];
        const rParts = right ? right.split(":") : [];
        const missing = 8 - (lParts.length + rParts.length);
        if (missing < 1) return null;
        groups = [...lParts, ...Array(missing).fill("0000"), ...rParts];
      } else {
        groups = s.split(":");
      }
      if (groups.length !== 8) return null;
      if (groups.some((g) => !/^[0-9a-f]{1,4}$/.test(g))) return null;
      return groups.map((g) => g.padStart(4, "0"));
    }

    function compressIpv6(groups) {
      const stripped = groups.map((g) => g.replace(/^0+/, "") || "0");
      let bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
      stripped.forEach((g, i) => {
        if (g === "0") {
          if (curStart === -1) curStart = i;
          curLen++;
          if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
        } else { curStart = -1; curLen = 0; }
      });
      if (bestLen >= 2) {
        const left = stripped.slice(0, bestStart).join(":");
        const right = stripped.slice(bestStart + bestLen).join(":");
        return `${left}::${right}`;
      }
      return stripped.join(":");
    }

    function analyze() {
      const raw = el.querySelector("#v6-in").value;
      const exp = expandIpv6(raw);
      const out = el.querySelector("#v6-out");
      if (!exp) {
        out.innerHTML = `<span style="color:#f43f5e;font-weight:700;">✕ Ungültige IPv6-Adresse! Prüfe Doppelpunkte (max. einmal '::') und Hex-Zeichen (0-9, a-f).</span>`;
        return;
      }
      const comp = compressIpv6(exp);
      let type = "Global Unicast (öffentlich routbar)";
      if (comp === "::1") type = "Loopback (entspricht IPv4 127.0.0.1)";
      else if (comp === "::") type = "Unspecified (entspricht 0.0.0.0)";
      else if (exp[0].startsWith("fe8") || exp[0].startsWith("fe9") || exp[0].startsWith("fea") || exp[0].startsWith("feb")) type = "Link-Local (fe80::/10 — nur im lokalen LAN gültig!)";
      else if (exp[0].startsWith("fc") || exp[0].startsWith("fd")) type = "ULA — Unique Local Address (privates IPv6, wie RFC 1918)";
      else if (exp[0].startsWith("ff")) type = "Multicast (ff00::/8)";

      out.innerHTML = `
        <div style="display:grid;gap:8px;font-family:var(--font-mono);">
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Vollständig (128 Bit / 8 Blöcke)</div><strong style="color:#e2e8f0;">${exp.join(":")}</strong></div>
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Maximal gekürzt (RFC 5952)</div><strong style="font-size:1.15rem;color:#38bdf8;">${comp}</strong></div>
          <div style="background:#0f172a;padding:10px;border-radius:8px;"><div style="font-size:0.72rem;color:#94a3b8;">Erkannter Adresstyp</div><strong style="color:#10b981;">${type}</strong></div>
        </div>
      `;
      el.querySelector("#v6-log").innerHTML = `<span class="log-ok">[Gültig ✓]</span> 128 Bit = 8 × 16 Bit Hexadezimalblöcke. Präfix (erste 64 Bit): <code>${exp.slice(0, 4).join(":")}::/64</code>`;
      markDone(labId);
    }

    el.querySelector("#v6-check").onclick = analyze;
    el.querySelector("#v6-ex1").onclick = () => { el.querySelector("#v6-in").value = "fe80:0000:0000:0000:5054:00ff:fe12:3456"; analyze(); };
    el.querySelector("#v6-ex2").onclick = () => { el.querySelector("#v6-in").value = "0000:0000:0000:0000:0000:0000:0000:0001"; analyze(); };
    analyze();
  }

  /* ------------------------------------------------------------------------
     LAB NEW 5: Interaktiver VLAN-Switch- & Segmentierungs-Simulator (Modul 12)
     ------------------------------------------------------------------------ */
  function renderVlanSim(el, labId) {
    const devs = [
      { id: "d1", name: "Büro-Laptop", vlan: 10 },
      { id: "d2", name: "Buchhaltungs-PC", vlan: 10 },
      { id: "d3", name: "Smart-TV (IoT)", vlan: 30 },
      { id: "d4", name: "Gäste-Handy", vlan: 20 }
    ];
    let interVlan = false;

    el.innerHTML = `
      <div class="lab-controls">
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
          <input type="checkbox" id="vl-route" /> Inter-VLAN-Routing (Layer-3 Router) aktivieren
        </label>
        <button class="btn btn-primary btn-sm" id="vl-test">📡 Verbindung testen (Büro-Laptop → alle anderen)</button>
      </div>
      <div class="lab-stage" id="vl-grid"></div>
      <div class="lab-log" id="vl-log">Ändere die VLAN-Zuordnung der Geräte und teste, wer mit wem kommunizieren darf!</div>
    `;

    function draw() {
      const colors = { 10: "#38bdf8", 20: "#f59e0b", 30: "#a78bfa" };
      const names = { 10: "VLAN 10 (Büro)", 20: "VLAN 20 (Gäste)", 30: "VLAN 30 (IoT)" };
      el.querySelector("#vl-grid").innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
        ${devs.map((d, i) => `
          <div style="background:#0f172a;padding:12px;border-radius:10px;border:2px solid ${colors[d.vlan]};">
            <div style="font-weight:700;margin-bottom:6px;">${d.name}</div>
            <select data-vidx="${i}" class="text-input" style="width:100%;min-width:0;padding:6px;">
              ${[10, 20, 30].map((v) => `<option value="${v}" ${d.vlan === v ? "selected" : ""}>${names[v]}</option>`).join("")}
            </select>
          </div>
        `).join("")}
      </div>`;

      el.querySelectorAll("[data-vidx]").forEach((sel) => {
        sel.onchange = () => {
          devs[Number(sel.dataset.vidx)].vlan = Number(sel.value);
          draw();
        };
      });
    }

    el.querySelector("#vl-route").onchange = (e) => { interVlan = e.target.checked; };
    el.querySelector("#vl-test").onclick = () => {
      const src = devs[0];
      const log = el.querySelector("#vl-log");
      log.innerHTML = devs.slice(1).map((t) => {
        if (src.vlan === t.vlan) {
          return `<div><span class="log-ok">[L2 DIREKT ✓]</span> ${src.name} (VLAN ${src.vlan}) → ${t.name} (VLAN ${t.vlan}): Gleiches VLAN, Switch leitet direkt weiter!</div>`;
        } else if (interVlan) {
          return `<div><span class="log-warn">[L3 ROUTED ⇄]</span> ${src.name} (VLAN ${src.vlan}) → ${t.name} (VLAN ${t.vlan}): Getrennte VLANs, aber Router erlaubt Inter-VLAN-Routing.</div>`;
        } else {
          return `<div><span class="log-err">[ISOLIERT ✕]</span> ${src.name} (VLAN ${src.vlan}) ✕ ${t.name} (VLAN ${t.vlan}): Verschiedene VLANs → auf Layer 2 komplett voneinander abgeschottet!</div>`;
        }
      }).join("");
      markDone(labId);
    };

    draw();
  }

  /* ------------------------------------------------------------------------
     LAB NEW 6: Cloud- & App-Architektur-Simulator (Modul 14)
     ------------------------------------------------------------------------ */
  function renderAppArch(el, labId) {
    let app1Down = false;
    let rr = 0;

    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="aa-send">🌐 HTTPS-Request senden</button>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
          <input type="checkbox" id="aa-kill" /> App-Container #1 abstürzen lassen!
        </label>
      </div>
      <div class="lab-stage" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;text-align:center;">
        <div class="osi-layer-pill" id="aa-n0" style="flex-direction:column;"><strong>🌐 Browser</strong><span style="font-size:0.7rem;color:#94a3b8;">HTTPS :443</span></div>
        <div class="osi-layer-pill" id="aa-n1" style="flex-direction:column;"><strong>🛡 Reverse Proxy</strong><span style="font-size:0.7rem;color:#94a3b8;">Nginx (TLS)</span></div>
        <div class="osi-layer-pill" id="aa-n2" style="flex-direction:column;"><strong>⚖ Load Balancer</strong><span style="font-size:0.7rem;color:#94a3b8;">Round Robin</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <div class="osi-layer-pill" id="aa-c1" style="flex-direction:column;padding:5px;"><strong>🐳 App #1</strong><span style="font-size:0.68rem;color:#10b981;" id="aa-c1-st">Healthy :3000</span></div>
          <div class="osi-layer-pill" id="aa-c2" style="flex-direction:column;padding:5px;"><strong>🐳 App #2</strong><span style="font-size:0.68rem;color:#10b981;">Healthy :3000</span></div>
        </div>
        <div class="osi-layer-pill" id="aa-n4" style="flex-direction:column;"><strong>🗄 PostgreSQL</strong><span style="font-size:0.7rem;color:#94a3b8;">Intern :5432</span></div>
      </div>
      <div class="lab-log" id="aa-log">Sende mehrere Requests und schalte danach App-Container #1 ab, um Load-Balancing & Ausfallsicherheit live zu erleben!</div>
    `;

    el.querySelector("#aa-kill").onchange = (e) => {
      app1Down = e.target.checked;
      const st = el.querySelector("#aa-c1-st");
      st.textContent = app1Down ? "CRASHED ✕" : "Healthy :3000";
      st.style.color = app1Down ? "#f43f5e" : "#10b981";
    };

    el.querySelector("#aa-send").onclick = () => {
      rr++;
      const targetContainer = app1Down ? "c2" : (rr % 2 === 1 ? "c1" : "c2");
      const targetName = targetContainer === "c1" ? "Docker App #1" : "Docker App #2";
      const ids = ["aa-n0", "aa-n1", "aa-n2", `aa-${targetContainer}`, "aa-n4"];
      const log = el.querySelector("#aa-log");
      log.innerHTML = "";

      const msgs = [
        "Browser sendet verschlüsselte HTTPS-Anfrage an Port 443.",
        "Nginx Reverse Proxy terminiert TLS 1.3 und prüft Host-Header.",
        `Load Balancer prüft Health-Checks${app1Down ? " (App #1 ausgefallen → Failover auf App #2!)" : " (beide gesund → Round Robin)"}.`,
        `${targetName} verarbeitet API-Logik über internes Docker-Bridge-Netzwerk (172.18.0.x).`,
        "PostgreSQL (nur intern auf Port 5432 erreichbar!) liefert Daten → 200 OK zurück an Browser! 🎉"
      ];

      ids.forEach((id, i) => {
        setTimeout(() => {
          el.querySelectorAll(".osi-layer-pill").forEach((p) => p.classList.remove("active"));
          el.querySelector("#" + id).classList.add("active");
          log.innerHTML += `<div><span class="log-hl">[${i + 1}]</span> ${msgs[i]}</div>`;
          if (i === ids.length - 1) markDone(labId);
        }, i * 500);
      });
    };
  }

  /* ------------------------------------------------------------------------
     LAB 1: OSI 7-Layer Encapsulation & Decapsulation Animator
     ------------------------------------------------------------------------ */
  function renderOsiEncap(el, labId) {
    const layers = [
      { n: 7, name: "Application", proto: "HTTP GET /index.html", pdu: "Daten" },
      { n: 6, name: "Presentation", proto: "TLS / UTF-8 Kodierung", pdu: "Daten" },
      { n: 5, name: "Session", proto: "Sitzungssteuerung", pdu: "Daten" },
      { n: 4, name: "Transport", proto: "TCP Header (Src:51422 → Dst:443)", pdu: "Segment" },
      { n: 3, name: "Network", proto: "IP Header (192.168.1.10 → 93.184.216.34)", pdu: "Paket" },
      { n: 2, name: "Data Link", proto: "Ethernet Header (MAC) + FCS Trailer", pdu: "Frame" },
      { n: 1, name: "Physical", proto: "Elektrische Signale / Licht / Funk (010110...)", pdu: "Bits" }
    ];

    const steps = [
      { side: "sender", layer: 7, chunks: ["data"], text: "Sender L7 (Application): Browser erzeugt HTTP-Anfrage 'GET /index.html'." },
      { side: "sender", layer: 6, chunks: ["data"], text: "Sender L6 (Presentation): Daten werden UTF-8-kodiert und per TLS verschlüsselt." },
      { side: "sender", layer: 5, chunks: ["data"], text: "Sender L5 (Session): Sitzungskontext für die Verbindung wird verwaltet." },
      { side: "sender", layer: 4, chunks: ["tcp", "data"], text: "Sender L4 (Transport): TCP-Header mit Quell-Port 51422 und Ziel-Port 443 wird vorangestellt → Segment." },
      { side: "sender", layer: 3, chunks: ["ip", "tcp", "data"], text: "Sender L3 (Network): IP-Header mit Quell-IP und Ziel-IP wird hinzugefügt → Paket." },
      { side: "sender", layer: 2, chunks: ["eth", "ip", "tcp", "data", "fcs"], text: "Sender L2 (Data Link): Ethernet-Header (MAC-Adressen) & Prüfsumme (FCS) umschließen das Paket → Frame." },
      { side: "wire", layer: 1, chunks: ["bits"], text: "Übertragung L1 (Physical): Der Frame wird als Bitstrom (01010110...) über Kabel/WLAN gesendet!" },
      { side: "receiver", layer: 2, chunks: ["eth", "ip", "tcp", "data", "fcs"], text: "Empfänger L2 (Data Link): Netzwerkkarte prüft Ziel-MAC & FCS-Prüfsumme, entfernt Ethernet-Header." },
      { side: "receiver", layer: 3, chunks: ["ip", "tcp", "data"], text: "Empfänger L3 (Network): Betriebssystem prüft Ziel-IP, entfernt IP-Header." },
      { side: "receiver", layer: 4, chunks: ["tcp", "data"], text: "Empfänger L4 (Transport): TCP ordnet Segmente, prüft Ziel-Port 443 und entfernt TCP-Header." },
      { side: "receiver", layer: 7, chunks: ["data"], text: "Empfänger L7 (Application): Webserver (Nginx/Apache) erhält entschlüsselte HTTP-Anfrage und liefert die Webseite aus! 🎉" }
    ];

    let idx = 0;
    let timer = null;

    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="osi-play">▶ Auto-Animation</button>
        <button class="btn btn-outline btn-sm" id="osi-prev">← Zurück</button>
        <button class="btn btn-outline btn-sm" id="osi-next">Weiter →</button>
        <button class="btn btn-ghost btn-sm" id="osi-reset">↺ Reset</button>
        <span style="margin-left:auto;font-size:0.8rem;color:var(--text-muted);" id="osi-step-label">Schritt 1 / ${steps.length}</span>
      </div>
      <div class="lab-stage">
        <div class="osi-stack-grid">
          <div class="osi-col" id="osi-sender">
            <div style="font-size:0.76rem;color:#38bdf8;font-weight:700;margin-bottom:4px;">💻 SENDER (Kapselung ↓)</div>
            ${layers.map((l) => `<div class="osi-layer-pill" data-side="sender" data-layer="${l.n}"><span><strong>L${l.n}</strong> ${l.name}</span><span style="color:#94a3b8;font-size:0.72rem;">${l.pdu}</span></div>`).join("")}
          </div>
          <div style="text-align:center;">
            <div id="osi-wire-box" style="padding:12px 8px;border-radius:10px;border:1px dashed rgba(56,189,248,0.35);font-family:var(--font-mono);font-size:0.75rem;color:#94a3b8;transition:all 0.25s;">
              ⚡ Medium<br><span id="osi-bits-anim">---</span>
            </div>
          </div>
          <div class="osi-col" id="osi-receiver">
            <div style="font-size:0.76rem;color:#10b981;font-weight:700;margin-bottom:4px;">🖥 EMPFÄNGER (Entpackung ↑)</div>
            ${layers.map((l) => `<div class="osi-layer-pill" data-side="receiver" data-layer="${l.n}"><span><strong>L${l.n}</strong> ${l.name}</span><span style="color:#94a3b8;font-size:0.72rem;">${l.pdu}</span></div>`).join("")}
          </div>
        </div>
        <div class="packet-visual" id="osi-pkt-view"></div>
      </div>
      <div class="lab-log" id="osi-log"></div>
    `;

    const chunkHtml = {
      eth: `<span class="pkt-chunk pkt-eth">ETH Header (MAC)</span>`,
      ip: `<span class="pkt-chunk pkt-ip">IP Header (IPv4)</span>`,
      tcp: `<span class="pkt-chunk pkt-tcp">TCP Header (Port)</span>`,
      data: `<span class="pkt-chunk pkt-data">HTTP Payload (Daten)</span>`,
      fcs: `<span class="pkt-chunk pkt-fcs">FCS Trailer</span>`,
      bits: `<span class="pkt-chunk pkt-eth" style="letter-spacing:2px;">01001000 01010100 01010100 01010000 ... (Bitstrom auf Leitung)</span>`
    };

    function renderStep() {
      const s = steps[idx];
      el.querySelectorAll(".osi-layer-pill").forEach((p) => {
        const match = p.dataset.side === s.side && Number(p.dataset.layer) === s.layer;
        p.classList.toggle("active", match);
      });
      const wire = el.querySelector("#osi-wire-box");
      const bitsAnim = el.querySelector("#osi-bits-anim");
      if (s.side === "wire") {
        wire.style.background = "rgba(56,189,248,0.22)";
        wire.style.borderColor = "#38bdf8";
        wire.style.color = "#38bdf8";
        bitsAnim.textContent = "01011010 →";
      } else {
        wire.style.background = "transparent";
        wire.style.borderColor = "rgba(148,163,184,0.25)";
        wire.style.color = "#94a3b8";
        bitsAnim.textContent = "Bereit";
      }
      el.querySelector("#osi-pkt-view").innerHTML = s.chunks.map((c) => chunkHtml[c]).join("");
      el.querySelector("#osi-step-label").textContent = `Schritt ${idx + 1} / ${steps.length}`;
      el.querySelector("#osi-log").innerHTML = `<span class="log-hl">[Schritt ${idx + 1}]</span> ${s.text}`;
      if (idx === steps.length - 1) markDone(labId);
    }

    el.querySelector("#osi-next").onclick = () => {
      if (idx < steps.length - 1) { idx++; renderStep(); }
    };
    el.querySelector("#osi-prev").onclick = () => {
      if (idx > 0) { idx--; renderStep(); }
    };
    el.querySelector("#osi-reset").onclick = () => {
      clearInterval(timer); timer = null;
      el.querySelector("#osi-play").textContent = "▶ Auto-Animation";
      idx = 0; renderStep();
    };
    el.querySelector("#osi-play").onclick = () => {
      if (timer) {
        clearInterval(timer); timer = null;
        el.querySelector("#osi-play").textContent = "▶ Auto-Animation";
        return;
      }
      if (idx === steps.length - 1) idx = 0;
      renderStep();
      el.querySelector("#osi-play").textContent = "⏸ Pause";
      timer = setInterval(() => {
        if (idx < steps.length - 1) {
          idx++; renderStep();
        } else {
          clearInterval(timer); timer = null;
          el.querySelector("#osi-play").textContent = "▶ Auto-Animation";
        }
      }, 1150);
    };

    renderStep();
  }

  /* ------------------------------------------------------------------------
     LAB 2: Interactive Ethernet Switch & ARP Simulator
     ------------------------------------------------------------------------ */
  function renderSwitchArp(el, labId) {
    const hosts = {
      A: { name: "PC-A", ip: "192.168.1.10", mac: "AA:11:22:33:44:01", port: 1, x: 90, y: 55 },
      B: { name: "PC-B", ip: "192.168.1.20", mac: "BB:11:22:33:44:02", port: 2, x: 510, y: 55 },
      C: { name: "PC-C", ip: "192.168.1.30", mac: "CC:11:22:33:44:03", port: 3, x: 90, y: 215 },
      D: { name: "PC-D", ip: "192.168.1.40", mac: "DD:11:22:33:44:04", port: 4, x: 510, y: 215 }
    };
    let macTable = {};
    let sentCount = 0;

    el.innerHTML = `
      <div class="lab-controls">
        <label style="font-size:0.82rem;color:var(--text-secondary);">Von:</label>
        <select id="sw-src" class="text-input" style="min-width:110px;flex:0;">
          <option value="A">PC-A (.10)</option>
          <option value="B">PC-B (.20)</option>
          <option value="C">PC-C (.30)</option>
          <option value="D">PC-D (.40)</option>
        </select>
        <label style="font-size:0.82rem;color:var(--text-secondary);">An:</label>
        <select id="sw-dst" class="text-input" style="min-width:130px;flex:0;">
          <option value="B">PC-B (.20)</option>
          <option value="C">PC-C (.30)</option>
          <option value="D">PC-D (.40)</option>
          <option value="A">PC-A (.10)</option>
          <option value="BROADCAST">ARP Broadcast (FF:FF...)</option>
        </select>
        <button class="btn btn-primary btn-sm" id="sw-send">📡 Frame senden</button>
        <button class="btn btn-ghost btn-sm" id="sw-clear">🗑 MAC-Tabelle leeren</button>
      </div>
      <div class="lab-stage" style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:14px;align-items:center;">
        <svg id="sw-svg" viewBox="0 0 600 270" style="width:100%;height:auto;background:#070c18;border-radius:10px;">
          <!-- Links -->
          <line id="link-A" x1="130" y1="70" x2="265" y2="125" stroke="#334155" stroke-width="3" />
          <line id="link-B" x1="470" y1="70" x2="335" y2="125" stroke="#334155" stroke-width="3" />
          <line id="link-C" x1="130" y1="205" x2="265" y2="150" stroke="#334155" stroke-width="3" />
          <line id="link-D" x1="470" y1="205" x2="335" y2="150" stroke="#334155" stroke-width="3" />
          <!-- Switch Center -->
          <rect x="245" y="108" width="110" height="58" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
          <text x="300" y="133" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">SWITCH L2</text>
          <text x="300" y="150" text-anchor="middle" fill="#94a3b8" font-size="10">Ports 1-4</text>
          <!-- Hosts -->
          ${Object.entries(hosts).map(([k, h]) => `
            <g>
              <rect x="${h.x - 65}" y="${h.y - 25}" width="130" height="54" rx="8" fill="#131c31" stroke="#475569" stroke-width="1.5"/>
              <text x="${h.x}" y="${h.y - 6}" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">${h.name} (Port ${h.port})</text>
              <text x="${h.x}" y="${h.y + 10}" text-anchor="middle" fill="#38bdf8" font-size="10">${h.ip}</text>
              <text x="${h.x}" y="${h.y + 22}" text-anchor="middle" fill="#94a3b8" font-size="9">${h.mac}</text>
            </g>
          `).join("")}
          <g id="sw-packets"></g>
        </svg>
        <div>
          <div style="font-size:0.78rem;font-weight:700;color:#38bdf8;margin-bottom:6px;">📋 Switch MAC-Tabelle</div>
          <div id="sw-mac-table" style="font-family:var(--font-mono);font-size:0.76rem;background:#070c18;padding:10px;border-radius:8px;min-height:130px;border:1px solid rgba(148,163,184,0.18);">
            <span style="color:#64748b;">(Noch leer — sende ein Frame!)</span>
          </div>
        </div>
      </div>
      <div class="lab-log" id="sw-log">Wähle Sender & Empfänger und klicke auf „Frame senden“. Beobachte Flooding vs. gezieltes Forwarding!</div>
    `;

    function updateTable() {
      const box = el.querySelector("#sw-mac-table");
      const entries = Object.entries(macTable);
      if (!entries.length) {
        box.innerHTML = `<span style="color:#64748b;">(Leer — Switch kennt noch keine MACs)</span>`;
        return;
      }
      box.innerHTML = entries.map(([mac, port]) => `<div>Port <strong style="color:#10b981;">${port}</strong> → <span style="color:#e2e8f0;">${mac}</span></div>`).join("");
    }

    function animateFrames(srcKey, targetKeys, color) {
      const pktLayer = el.querySelector("#sw-packets");
      if (!pktLayer) return;
      pktLayer.innerHTML = "";
      const s = hosts[srcKey];
      // Step 1: Packet from source host to center switch
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", String(s.x));
      dot.setAttribute("cy", String(s.y));
      dot.setAttribute("r", "7");
      dot.setAttribute("fill", color);
      dot.setAttribute("stroke", "#fff");
      dot.setAttribute("stroke-width", "1.5");
      dot.style.transition = "all 0.45s ease-in-out";
      pktLayer.appendChild(dot);
      requestAnimationFrame(() => {
        dot.setAttribute("cx", "300");
        dot.setAttribute("cy", "137");
      });
      // Step 2: Spawn outbound packets from switch to each target
      setTimeout(() => {
        pktLayer.innerHTML = "";
        targetKeys.forEach((tk) => {
          const t = hosts[tk];
          const outDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          outDot.setAttribute("cx", "300");
          outDot.setAttribute("cy", "137");
          outDot.setAttribute("r", "7");
          outDot.setAttribute("fill", color);
          outDot.setAttribute("stroke", "#fff");
          outDot.setAttribute("stroke-width", "1.5");
          outDot.style.transition = "all 0.5s ease-out";
          pktLayer.appendChild(outDot);
          requestAnimationFrame(() => {
            outDot.setAttribute("cx", String(t.x));
            outDot.setAttribute("cy", String(t.y));
          });
        });
        setTimeout(() => { pktLayer.innerHTML = ""; }, 650);
      }, 480);
    }

    function flashLinks(keys, color) {
      ["A", "B", "C", "D"].forEach((k) => {
        const l = el.querySelector(`#link-${k}`);
        if (l) { l.setAttribute("stroke", "#334155"); l.setAttribute("stroke-width", "3"); }
      });
      keys.forEach((k) => {
        const l = el.querySelector(`#link-${k}`);
        if (l) { l.setAttribute("stroke", color); l.setAttribute("stroke-width", "5"); }
      });
      setTimeout(() => {
        keys.forEach((k) => {
          const l = el.querySelector(`#link-${k}`);
          if (l) { l.setAttribute("stroke", "#334155"); l.setAttribute("stroke-width", "3"); }
        });
      }, 1150);
    }

    function appendLog(html) {
      const log = el.querySelector("#sw-log");
      log.innerHTML = html + "<br>" + log.innerHTML;
    }

    el.querySelector("#sw-send").onclick = () => {
      const srcKey = el.querySelector("#sw-src").value;
      const dstKey = el.querySelector("#sw-dst").value;
      if (srcKey === dstKey) {
        appendLog(`<span class="log-warn">⚠ Sender und Empfänger sind identisch.</span>`);
        return;
      }
      const src = hosts[srcKey];
      const learnedNew = !macTable[src.mac];
      macTable[src.mac] = src.port;
      updateTable();

      if (dstKey === "BROADCAST") {
        const others = ["A", "B", "C", "D"].filter((k) => k !== srcKey);
        flashLinks([srcKey, ...others], "#f59e0b");
        animateFrames(srcKey, others, "#f59e0b");
        appendLog(`<span class="log-warn">[ARP BROADCAST]</span> ${src.name} fragt: „Wer hat Ziel-IP?“ → Switch flutet an ALLE anderen Ports (${others.join(", ")}).${learnedNew ? ` (Gelernt: ${src.mac} @ Port ${src.port})` : ""}`);
      } else {
        const dst = hosts[dstKey];
        const knownPort = macTable[dst.mac];
        if (knownPort) {
          flashLinks([srcKey, dstKey], "#10b981");
          animateFrames(srcKey, [dstKey], "#10b981");
          appendLog(`<span class="log-ok">[FORWARDING ✓]</span> Switch kennt ${dst.name} (${dst.mac}) an Port ${knownPort} → gezielte Weiterleitung nur an Port ${knownPort}!`);
        } else {
          const others = ["A", "B", "C", "D"].filter((k) => k !== srcKey);
          flashLinks([srcKey, ...others], "#38bdf8");
          animateFrames(srcKey, others, "#38bdf8");
          appendLog(`<span class="log-hl">[FLOODING]</span> Ziel-MAC ${dst.mac} noch unbekannt → Switch flutet an alle Ports außer Port ${src.port}. Sende gleich eine Antwort von ${dst.name} zurück, damit der Switch ${dst.name} lernt!`);
        }
      }
      sentCount++;
      if (sentCount >= 2) markDone(labId);
    };

    el.querySelector("#sw-clear").onclick = () => {
      macTable = {};
      updateTable();
      appendLog(`<span class="log-warn">MAC-Tabelle wurde geleert.</span>`);
    };
  }

  /* ------------------------------------------------------------------------
     LAB 3: Interactive IPv4 Subnetting & Binary Visualizer + Trainer
     ------------------------------------------------------------------------ */
  function ipToInt(ip) {
    const parts = ip.trim().split(".").map(Number);
    if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) return null;
    return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
  }

  function intToIp(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
  }

  function renderSubnetCalc(el, labId) {
    el.innerHTML = `
      <div class="lab-controls">
        <label style="font-size:0.82rem;">IPv4:</label>
        <input id="sub-ip" class="text-input" style="max-width:170px;" value="192.168.10.42" />
        <label style="font-size:0.82rem;">CIDR: <strong id="sub-cidr-lbl" style="color:var(--accent-cyan);">/24</strong></label>
        <input id="sub-cidr" type="range" min="8" max="30" value="24" style="width:160px;accent-color:#38bdf8;" />
        <button class="btn btn-outline btn-sm" id="sub-challenge-btn">🎯 Zufalls-Übung</button>
      </div>
      <div class="lab-stage">
        <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:6px;">
          32-Bit Binärdarstellung: <span style="color:#38bdf8;">■ Netzanteil</span> &nbsp; <span style="color:#fbbf24;">■ Hostanteil</span>
        </div>
        <div id="sub-bits" class="bit-row"></div>
        <div id="sub-results" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:14px;"></div>
      </div>
      <div id="sub-trainer" style="display:none;margin-top:12px;padding:14px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-strong);"></div>
    `;

    function update() {
      const ipStr = el.querySelector("#sub-ip").value;
      const cidr = Number(el.querySelector("#sub-cidr").value);
      el.querySelector("#sub-cidr-lbl").textContent = "/" + cidr;

      const ipInt = ipToInt(ipStr);
      if (ipInt === null) {
        el.querySelector("#sub-results").innerHTML = `<div style="color:#f43f5e;">Bitte gültige IPv4-Adresse eingeben (z. B. 192.168.10.42)</div>`;
        return;
      }

      const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
      const net = (ipInt & mask) >>> 0;
      const bcast = (net | (~mask >>> 0)) >>> 0;
      const first = (net + 1) >>> 0;
      const last = (bcast - 1) >>> 0;
      const usable = Math.max(0, Math.pow(2, 32 - cidr) - 2);

      const binStr = ipInt.toString(2).padStart(32, "0");
      let bitHtml = "";
      for (let oct = 0; oct < 4; oct++) {
        bitHtml += `<div class="octet-group">`;
        for (let b = 0; b < 8; b++) {
          const pos = oct * 8 + b;
          const cls = pos < cidr ? "bit-net" : "bit-host";
          bitHtml += `<span class="bit-cell ${cls}">${binStr[pos]}</span>`;
        }
        bitHtml += `</div>`;
      }
      el.querySelector("#sub-bits").innerHTML = bitHtml;

      const items = [
        ["Subnetzmaske", intToIp(mask)],
        ["Netzadresse", intToIp(net)],
        ["Broadcast-Adresse", intToIp(bcast)],
        ["Erster Host", intToIp(first)],
        ["Letzter Host", intToIp(last)],
        ["Nutzbare Hosts", usable.toLocaleString("de-DE")]
      ];
      el.querySelector("#sub-results").innerHTML = items.map(([k, v]) => `
        <div style="background:#0f172a;padding:10px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.16);">
          <div style="font-size:0.72rem;color:#94a3b8;">${k}</div>
          <div style="font-family:var(--font-mono);font-size:0.9rem;font-weight:700;color:#38bdf8;">${v}</div>
        </div>
      `).join("");
    }

    el.querySelector("#sub-ip").addEventListener("input", () => { update(); markDone(labId); });
    el.querySelector("#sub-cidr").addEventListener("input", () => { update(); markDone(labId); });

    el.querySelector("#sub-challenge-btn").onclick = () => {
      const presets = [
        { ip: "192.168.50.70", cidr: 26, net: "192.168.50.64", hosts: 62 },
        { ip: "10.0.12.130", cidr: 25, net: "10.0.12.128", hosts: 126 },
        { ip: "172.16.4.19", cidr: 28, net: "172.16.4.16", hosts: 14 },
        { ip: "192.168.1.200", cidr: 27, net: "192.168.1.192", hosts: 30 }
      ];
      const q = presets[Math.floor(Math.random() * presets.length)];
      const tr = el.querySelector("#sub-trainer");
      tr.style.display = "block";
      tr.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px;">🎯 Subnetting-Trainer: Berechne für <code>${q.ip}/${q.cidr}</code></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input id="tr-net" class="text-input" placeholder="Netzadresse (z. B. 192.168.x.x)" style="max-width:210px;" />
          <input id="tr-hosts" class="text-input" placeholder="Nutzbare Hosts (Zahl)" style="max-width:170px;" />
          <button class="btn btn-emerald btn-sm" id="tr-check">Prüfen</button>
        </div>
        <div id="tr-fb" style="margin-top:8px;font-size:0.85rem;"></div>
      `;
      tr.querySelector("#tr-check").onclick = () => {
        const uNet = tr.querySelector("#tr-net").value.trim();
        const uHosts = Number(tr.querySelector("#tr-hosts").value.trim());
        const fb = tr.querySelector("#tr-fb");
        if (uNet === q.net && uHosts === q.hosts) {
          fb.innerHTML = `<span style="color:#10b981;font-weight:700;">✓ Perfekt gerechnet! Netzadresse ${q.net} und ${q.hosts} nutzbare Hosts stimmen exakt.</span>`;
          markDone(labId, { challengeSolved: true });
        } else {
          fb.innerHTML = `<span style="color:#f43f5e;">Noch nicht ganz — Tipp: Bei /${q.cidr} bleiben ${32 - q.cidr} Host-Bits (2^${32 - q.cidr} - 2 = ${q.hosts} Hosts, Blockgröße ${Math.pow(2, 32 - q.cidr)}). Probiere es auch oben im Visualizer aus!</span>`;
        }
      };
    };

    update();
  }

  /* ------------------------------------------------------------------------
     LAB 4: Animated Routing & NAT Packet Journey
     ------------------------------------------------------------------------ */
  function renderRoutingNat(el, labId) {
    const hops = [
      { x: 65, label: "Dein PC", ttl: 64, srcIp: "192.168.1.42", dstIp: "8.8.8.8", srcMac: "AA:01", dstMac: "R1:LAN", nat: "Noch kein NAT-Eintrag", note: "PC prüft Subnetz: 8.8.8.8 ist NICHT lokal → Paket geht an Default Gateway (Heimrouter)." },
      { x: 220, label: "Heimrouter (NAT)", ttl: 63, srcIp: "84.12.99.5", dstIp: "8.8.8.8", srcMac: "R1:WAN", dstMac: "ISP:01", nat: "192.168.1.42:51000 ↔ 84.12.99.5:40122", note: "NAT/PAT übersetzt private Quell-IP in öffentliche IP 84.12.99.5! TTL sinkt auf 63, MAC-Adressen werden neu geschrieben." },
      { x: 380, label: "ISP Router", ttl: 62, srcIp: "84.12.99.5", dstIp: "8.8.8.8", srcMac: "ISP:02", dstMac: "GGL:01", nat: "192.168.1.42:51000 ↔ 84.12.99.5:40122", note: "ISP schlägt 8.8.8.8 in der BGP-Routingtabelle nach (Longest Prefix Match) und leitet weiter. TTL = 62." },
      { x: 535, label: "Google DNS 8.8.8.8", ttl: 61, srcIp: "84.12.99.5", dstIp: "8.8.8.8", srcMac: "ISP:02", dstMac: "GGL:01", nat: "192.168.1.42:51000 ↔ 84.12.99.5:40122", note: "Ziel erreicht! Antwort-Paket geht an 84.12.99.5:40122 → Heimrouter übersetzt per NAT-Tabelle zurück an 192.168.1.42! 🎉" }
    ];
    let hopIdx = 0;
    let anim = null;

    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="rt-play">🚀 Paket auf Reise schicken</button>
        <button class="btn btn-outline btn-sm" id="rt-step">Nächster Hop →</button>
        <button class="btn btn-ghost btn-sm" id="rt-reset">↺ Reset</button>
      </div>
      <div class="lab-stage">
        <svg viewBox="0 0 600 130" style="width:100%;height:auto;background:#070c18;border-radius:10px;">
          <line x1="65" y1="62" x2="535" y2="62" stroke="#334155" stroke-width="4" stroke-dasharray="6 4"/>
          ${hops.map((h, i) => `
            <g>
              <rect x="${h.x - 52}" y="35" width="104" height="54" rx="10" fill="#131c31" stroke="${i === 1 ? "#f59e0b" : "#38bdf8"}" stroke-width="1.8"/>
              <text x="${h.x}" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">${h.label}</text>
              <text x="${h.x}" y="75" text-anchor="middle" fill="#94a3b8" font-size="9">Hop ${i}</text>
            </g>
          `).join("")}
          <circle id="rt-dot" cx="65" cy="20" r="9" fill="#10b981" style="transition:all 0.55s cubic-bezier(0.22,1,0.36,1);" />
        </svg>
        <div id="rt-inspect" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-top:12px;"></div>
      </div>
      <div class="lab-log" id="rt-log"></div>
    `;

    function renderHop() {
      const h = hops[hopIdx];
      el.querySelector("#rt-dot").setAttribute("cx", h.x);
      el.querySelector("#rt-inspect").innerHTML = `
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.7rem;color:#94a3b8;">Quell-IP (Layer 3)</div><strong style="font-family:var(--font-mono);color:${hopIdx >= 1 ? "#f59e0b" : "#38bdf8"};">${h.srcIp}</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.7rem;color:#94a3b8;">Ziel-IP (Layer 3)</div><strong style="font-family:var(--font-mono);color:#38bdf8;">${h.dstIp}</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.7rem;color:#94a3b8;">MAC (Layer 2 Hop)</div><strong style="font-family:var(--font-mono);color:#a78bfa;">${h.srcMac} → ${h.dstMac}</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;"><div style="font-size:0.7rem;color:#94a3b8;">TTL</div><strong style="font-family:var(--font-mono);color:#10b981;">${h.ttl}</strong></div>
        <div style="background:#0f172a;padding:9px;border-radius:8px;grid-column:1/-1;"><div style="font-size:0.7rem;color:#94a3b8;">NAT-Tabelle am Heimrouter</div><strong style="font-family:var(--font-mono);color:#f59e0b;">${h.nat}</strong></div>
      `;
      el.querySelector("#rt-log").innerHTML = `<span class="log-hl">[Hop ${hopIdx}: ${h.label}]</span> ${h.note}`;
      if (hopIdx === hops.length - 1) markDone(labId);
    }

    el.querySelector("#rt-step").onclick = () => {
      if (hopIdx < hops.length - 1) { hopIdx++; renderHop(); }
    };
    el.querySelector("#rt-reset").onclick = () => {
      clearInterval(anim); hopIdx = 0; renderHop();
    };
    el.querySelector("#rt-play").onclick = () => {
      clearInterval(anim);
      hopIdx = 0; renderHop();
      anim = setInterval(() => {
        if (hopIdx < hops.length - 1) { hopIdx++; renderHop(); }
        else clearInterval(anim);
      }, 1250);
    };

    renderHop();
  }

  /* ------------------------------------------------------------------------
     LAB 5: TCP 3-Way Handshake, Retransmission & UDP Comparison (Animated!)
     ------------------------------------------------------------------------ */
  function renderTcpUdp(el, labId) {
    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="tcp-ok">🤝 TCP Handshake + Daten</button>
        <button class="btn btn-outline btn-sm" id="tcp-loss">⚠ TCP mit Paketverlust</button>
        <button class="btn btn-emerald btn-sm" id="udp-go">⚡ UDP Streaming</button>
        <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.78rem;color:#38bdf8;">Status: <strong id="tcp-state-badge">CLOSED</strong></span>
      </div>
      <div class="lab-stage">
        <svg id="tcp-svg" viewBox="0 0 600 265" style="width:100%;height:auto;background:#070c18;border-radius:10px;">
          <rect x="35" y="14" width="130" height="36" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="100" y="36" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">Client (:52010)</text>
          <rect x="435" y="14" width="130" height="36" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.8"/>
          <text x="500" y="36" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="bold">Server (:443)</text>
          <line x1="100" y1="50" x2="100" y2="252" stroke="#334155" stroke-width="2" stroke-dasharray="4 4"/>
          <line x1="500" y1="50" x2="500" y2="252" stroke="#334155" stroke-width="2" stroke-dasharray="4 4"/>
          <g id="tcp-arrows"></g>
          <circle id="tcp-pulse" cx="-20" cy="-20" r="6" fill="#fff" style="transition:all 0.5s ease-out;" />
        </svg>
      </div>
      <div class="lab-log" id="tcp-log">Wähle oben ein Szenario aus, um TCP (mit Handshake &amp; Retransmission) und UDP live zu vergleichen.</div>
    `;

    let runTimers = [];
    function clearTimers() { runTimers.forEach(clearTimeout); runTimers = []; }

    function runSequence(seq) {
      clearTimers();
      const g = el.querySelector("#tcp-arrows");
      const log = el.querySelector("#tcp-log");
      const badge = el.querySelector("#tcp-state-badge");
      const pulse = el.querySelector("#tcp-pulse");
      g.innerHTML = "";
      log.innerHTML = "";
      badge.textContent = "STARTING...";

      seq.forEach((step, i) => {
        const t = setTimeout(() => {
          const y = 78 + i * 35;
          const x1 = step.dir === "r" ? 105 : 495;
          const x2 = step.lost ? 300 : (step.dir === "r" ? 495 : 105);
          const color = step.color || "#38bdf8";

          // Animate moving packet dot along the line
          pulse.style.transition = "none";
          pulse.setAttribute("cx", String(x1));
          pulse.setAttribute("cy", String(y));
          pulse.setAttribute("fill", color);
          requestAnimationFrame(() => {
            pulse.style.transition = "all 0.48s ease-out";
            pulse.setAttribute("cx", String(x2));
            pulse.setAttribute("cy", String(y + 10));
          });

          const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          line.setAttribute("x1", x1); line.setAttribute("y1", y);
          line.setAttribute("x2", x2); line.setAttribute("y2", y + 10);
          line.setAttribute("stroke", color); line.setAttribute("stroke-width", "3");
          if (step.lost) line.setAttribute("stroke-dasharray", "5 4");
          g.appendChild(line);

          // Arrowhead or X mark
          const tip = document.createElementNS("http://www.w3.org/2000/svg", "text");
          tip.setAttribute("x", step.lost ? x2 + 8 : (step.dir === "r" ? x2 - 8 : x2 + 4));
          tip.setAttribute("y", y + 14);
          tip.setAttribute("fill", color);
          tip.setAttribute("font-size", "12");
          tip.setAttribute("font-weight", "bold");
          tip.textContent = step.lost ? "✕" : (step.dir === "r" ? "▶" : "◀");
          g.appendChild(tip);

          const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
          txt.setAttribute("x", 300); txt.setAttribute("y", y - 3);
          txt.setAttribute("text-anchor", "middle"); txt.setAttribute("fill", color);
          txt.setAttribute("font-size", "11"); txt.setAttribute("font-weight", "bold");
          txt.textContent = step.label + (step.lost ? " ✕ VERLOREN" : "");
          g.appendChild(txt);

          if (step.state) badge.textContent = step.state;
          log.innerHTML += `<div><span style="color:${color};">[${i + 1}]</span> ${step.desc}</div>`;
          if (i === seq.length - 1) markDone(labId);
        }, i * 720);
        runTimers.push(t);
      });
    }

    el.querySelector("#tcp-ok").onclick = () => runSequence([
      { dir: "r", label: "1. SYN (Seq=100)", color: "#38bdf8", state: "SYN_SENT", desc: "Client initiiert Verbindung mit SYN." },
      { dir: "l", label: "2. SYN-ACK (Seq=300, Ack=101)", color: "#a78bfa", state: "SYN_RECEIVED", desc: "Server bestätigt und sendet eigene Sequenznummer." },
      { dir: "r", label: "3. ACK (Ack=301)", color: "#10b981", state: "ESTABLISHED ✓", desc: "3-Way-Handshake abgeschlossen! Verbindung steht." },
      { dir: "r", label: "DATA: GET /dashboard (1400 B)", color: "#f59e0b", state: "DATA TRANSFER", desc: "Nutzdaten werden zuverlässig übertragen." },
      { dir: "l", label: "ACK + FIN (4-Way-Teardown)", color: "#10b981", state: "CLOSED ✓", desc: "Server bestätigt Empfang und baut Verbindung geordnet ab." }
    ]);

    el.querySelector("#tcp-loss").onclick = () => runSequence([
      { dir: "r", label: "SYN → SYN-ACK → ACK", color: "#10b981", state: "ESTABLISHED", desc: "Verbindung steht bereits." },
      { dir: "r", label: "DATA Seq=101 (Paket #1)", color: "#38bdf8", state: "DATA TRANSFER", desc: "Paket #1 kommt an." },
      { dir: "r", label: "DATA Seq=201 (Paket #2)", color: "#f43f5e", lost: true, state: "PACKET LOST!", desc: "Paket #2 geht im Netz verloren! Kein ACK vom Server." },
      { dir: "r", label: "⏱ Timeout → RETRANSMISSION Seq=201", color: "#f59e0b", state: "RETRANSMITTING", desc: "TCP erkennt fehlendes ACK und sendet Paket #2 erneut!" },
      { dir: "l", label: "ACK 301 ✓ (Alles vollständig)", color: "#10b981", state: "ESTABLISHED ✓", desc: "Server bestätigt — kein Datenverlust trotz gestörter Leitung!" }
    ]);

    el.querySelector("#udp-go").onclick = () => runSequence([
      { dir: "r", label: "UDP Datagram #1 (Video-Frame 1)", color: "#10b981", state: "STATELESS (UDP)", desc: "Kein Handshake! Sofortiges Senden mit minimaler Latenz." },
      { dir: "r", label: "UDP Datagram #2 (Video-Frame 2)", color: "#f43f5e", lost: true, state: "STATELESS (UDP)", desc: "Frame #2 geht verloren — UDP wartet NICHT und sendet nicht neu." },
      { dir: "r", label: "UDP Datagram #3 (Video-Frame 3)", color: "#10b981", state: "STREAMING ⚡", desc: "Stream läuft flüssig weiter — ideal für Gaming, VoIP & Live-Video!" }
    ]);
  }

  /* ------------------------------------------------------------------------
     LAB 6: Interactive DNS Resolution & DHCP DORA Visualizer
     ------------------------------------------------------------------------ */
  function renderDnsDhcp(el, labId) {
    const cache = {};
    const dnsDb = {
      "example.de": "93.184.216.34",
      "github.com": "140.82.121.4",
      "netcraft.local": "192.168.10.50"
    };

    el.innerHTML = `
      <div class="lab-controls">
        <select id="dns-domain" class="text-input" style="max-width:190px;flex:0;">
          <option value="example.de">example.de</option>
          <option value="github.com">github.com</option>
          <option value="netcraft.local">netcraft.local</option>
        </select>
        <button class="btn btn-primary btn-sm" id="dns-run">🔍 DNS auflösen</button>
        <button class="btn btn-ghost btn-sm" id="dns-flush">🧹 DNS-Cache leeren</button>
        <button class="btn btn-emerald btn-sm" id="dhcp-run">📡 DHCP DORA simulieren</button>
      </div>
      <div class="lab-stage">
        <svg viewBox="0 0 600 46" style="width:100%;height:auto;background:#070c18;border-radius:8px;margin-bottom:10px;">
          <line x1="60" y1="23" x2="540" y2="23" stroke="#1e293b" stroke-width="4" stroke-dasharray="6 4"/>
          <circle cx="60" cy="23" r="5" fill="#475569"/><circle cx="180" cy="23" r="5" fill="#475569"/>
          <circle cx="300" cy="23" r="5" fill="#475569"/><circle cx="420" cy="23" r="5" fill="#475569"/>
          <circle cx="540" cy="23" r="5" fill="#475569"/>
          <circle id="dns-dot" cx="60" cy="23" r="9" fill="#38bdf8" stroke="#fff" stroke-width="1.5" style="transition:all 0.45s cubic-bezier(0.22,1,0.36,1);"/>
        </svg>
        <div id="dns-stage" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;text-align:center;">
          <div class="osi-layer-pill" id="dn-0" style="flex-direction:column;gap:4px;"><strong>💻 Client</strong><span style="font-size:0.7rem;color:#94a3b8;">Browser/OS</span></div>
          <div class="osi-layer-pill" id="dn-1" style="flex-direction:column;gap:4px;"><strong>🔄 Resolver</strong><span style="font-size:0.7rem;color:#94a3b8;">z.B. 1.1.1.1</span></div>
          <div class="osi-layer-pill" id="dn-2" style="flex-direction:column;gap:4px;"><strong>🌍 Root (.)</strong><span style="font-size:0.7rem;color:#94a3b8;">13 Root-Cluster</span></div>
          <div class="osi-layer-pill" id="dn-3" style="flex-direction:column;gap:4px;"><strong>🏷 TLD</strong><span style="font-size:0.7rem;color:#94a3b8;">.de / .com</span></div>
          <div class="osi-layer-pill" id="dn-4" style="flex-direction:column;gap:4px;"><strong>🏛 Authoritative</strong><span style="font-size:0.7rem;color:#94a3b8;">Zonen-Server</span></div>
        </div>
      </div>
      <div class="lab-log" id="dns-log">Starte eine DNS-Abfrage! Tipp: Frag dieselbe Domain ein 2. Mal ab, um den DNS-Cache-Hit zu sehen.</div>
    `;

    const nodeX = [60, 180, 300, 420, 540];
    function highlight(idx, color) {
      for (let i = 0; i < 5; i++) {
        el.querySelector(`#dn-${i}`).classList.toggle("active", i === idx);
      }
      const dot = el.querySelector("#dns-dot");
      if (dot && idx >= 0 && idx < 5) {
        dot.setAttribute("cx", String(nodeX[idx]));
        dot.setAttribute("fill", color || "#38bdf8");
      }
    }

    el.querySelector("#dns-run").onclick = () => {
      const domain = el.querySelector("#dns-domain").value;
      const ip = dnsDb[domain];
      const log = el.querySelector("#dns-log");
      log.innerHTML = "";

      if (cache[domain]) {
        highlight(1);
        log.innerHTML = `<span class="log-ok">[CACHE HIT ⚡ 1ms]</span> Resolver kennt <strong>${domain}</strong> bereits aus dem Cache → Antwort: <strong>${ip}</strong> (kein Root/TLD nötig!).`;
        markDone(labId);
        return;
      }

      const steps = [
        [0, `Client fragt rekursiven Resolver: „Welche IP hat ${domain}?“`],
        [1, `Resolver prüft Cache: nicht vorhanden. Startet iterative Suche...`],
        [2, `Root-Server (.) antwortet: „Ich kenne die IP nicht, frag den TLD-Server für .${domain.split(".").pop()}!“`],
        [3, `TLD-Server antwortet: „Zuständig ist der Authoritative Nameserver für ${domain}.“`],
        [4, `Authoritative Server liefert A-Record: <strong>${domain} → ${ip}</strong> (TTL: 300s).`],
        [0, `Resolver speichert Eintrag im Cache und liefert <strong>${ip}</strong> an den Client! 🎉`]
      ];
      steps.forEach(([node, msg], i) => {
        setTimeout(() => {
          highlight(node);
          log.innerHTML += `<div><span class="log-hl">[Schritt ${i + 1}]</span> ${msg}</div>`;
          if (i === steps.length - 1) { cache[domain] = ip; markDone(labId); }
        }, i * 620);
      });
    };

    el.querySelector("#dns-flush").onclick = () => {
      Object.keys(cache).forEach((k) => delete cache[k]);
      highlight(-1);
      el.querySelector("#dns-log").innerHTML = `<span class="log-warn">DNS-Cache geleert! Die nächste Abfrage durchläuft wieder die volle Hierarchie.</span>`;
    };

    el.querySelector("#dhcp-run").onclick = () => {
      const log = el.querySelector("#dns-log");
      log.innerHTML = "";
      const dora = [
        [0, `<span class="log-warn">[D - DISCOVER]</span> Neuer Client (0.0.0.0) sendet Broadcast an 255.255.255.255: „Gibt es hier einen DHCP-Server?“`],
        [1, `<span class="log-hl">[O - OFFER]</span> DHCP-Server bietet freie IP <strong>192.168.1.105/24</strong>, Gateway 192.168.1.1 & DNS 1.1.1.1 an.`],
        [0, `<span class="log-hl">[R - REQUEST]</span> Client antwortet: „Super, ich möchte bitte 192.168.1.105 verbindlich reservieren!“`],
        [1, `<span class="log-ok">[A - ACKNOWLEDGE]</span> DHCP-Server bestätigt Lease (24h). Client ist jetzt online! 🎉`]
      ];
      dora.forEach(([node, msg], i) => {
        setTimeout(() => {
          highlight(node);
          log.innerHTML += `<div>${msg}</div>`;
          if (i === dora.length - 1) markDone(labId);
        }, i * 700);
      });
    };
  }

  /* ------------------------------------------------------------------------
     LAB 7: Interactive HTTP Request/Response & TLS Inspector
     ------------------------------------------------------------------------ */
  function renderHttpTls(el, labId) {
    el.innerHTML = `
      <div class="lab-controls">
        <select id="http-method" class="text-input" style="max-width:110px;flex:0;">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="DELETE">DELETE</option>
        </select>
        <select id="http-path" class="text-input" style="max-width:200px;flex:0;">
          <option value="/api/devices">/api/devices</option>
          <option value="/api/admin">/api/admin (geschützt)</option>
          <option value="/api/does-not-exist">/api/does-not-exist</option>
        </select>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
          <input type="checkbox" id="http-auth" /> Auth-Token mitsenden
        </label>
        <button class="btn btn-primary btn-sm" id="http-send">🚀 HTTPS Request senden</button>
      </div>
      <div class="lab-stage" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div>
          <div style="font-size:0.76rem;color:#38bdf8;font-weight:700;margin-bottom:4px;">📤 RAW HTTP REQUEST</div>
          <pre id="http-req-out" style="margin:0;min-height:150px;font-size:0.78rem;"></pre>
        </div>
        <div>
          <div style="font-size:0.76rem;color:#10b981;font-weight:700;margin-bottom:4px;">📥 RAW HTTP RESPONSE</div>
          <pre id="http-res-out" style="margin:0;min-height:150px;font-size:0.78rem;"></pre>
        </div>
      </div>
      <div class="lab-log" id="http-log">Probiere verschiedene Kombinationen aus Methode, Pfad und Auth-Token!</div>
    `;

    function send() {
      const m = el.querySelector("#http-method").value;
      const p = el.querySelector("#http-path").value;
      const auth = el.querySelector("#http-auth").checked;

      const reqLines = [
        `${m} ${p} HTTP/2`,
        `Host: api.netcraft.academy`,
        `User-Agent: NetCraft-Browser/1.0`,
        `Accept: application/json`,
        auth ? `Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.demo` : null,
        m === "POST" ? `Content-Type: application/json\n\n{"hostname": "linux-srv-02", "ip": "10.0.0.15"}` : ""
      ].filter(Boolean).join("\n");

      let status = "200 OK";
      let body = `{"devices": ["router-01", "switch-core", "win-pc", "linux-srv"]}`;
      let note = "Erfolg (2xx): Der Server hat die Anfrage korrekt verarbeitet.";

      if (p === "/api/does-not-exist") {
        status = "404 Not Found";
        body = `{"error": "Ressource nicht gefunden"}`;
        note = "Client-Fehler 404: Der angefragte Pfad existiert auf dem Server nicht.";
      } else if (p === "/api/admin" && !auth) {
        status = "401 Unauthorized";
        body = `{"error": "Fehlendes Bearer-Token im Authorization-Header"}`;
        note = "401 Unauthorized: Authentifizierung fehlt! Aktiviere 'Auth-Token mitsenden' und probiere es erneut.";
      } else if (p === "/api/admin" && auth && m === "DELETE") {
        status = "403 Forbidden";
        body = `{"error": "Eingeloggt, aber keine Admin-Löschrechte"}`;
        note = "403 Forbidden: Du bist authentifiziert (anders als 401), hast aber keine Berechtigung für DELETE.";
      } else if (m === "POST") {
        status = "201 Created";
        body = `{"created": true, "id": 42, "hostname": "linux-srv-02"}`;
        note = "201 Created: Neue Ressource wurde per POST erfolgreich angelegt.";
      }

      const resLines = [
        `HTTP/2 ${status}`,
        `Content-Type: application/json; charset=utf-8`,
        `Strict-Transport-Security: max-age=31536000`,
        `X-TLS-Cipher: TLS_AES_256_GCM_SHA384 (TLS 1.3)`,
        ``,
        body
      ].join("\n");

      el.querySelector("#http-req-out").textContent = reqLines;
      el.querySelector("#http-res-out").textContent = resLines;
      el.querySelector("#http-log").innerHTML = `<span class="log-ok">[TLS 1.3 Handshake ✓]</span> Zertifikat geprüft → symmetrischer Sitzungsschlüssel aktiv. <br><span class="log-hl">[HTTP ${status}]</span> ${note}`;
      markDone(labId);
    }

    el.querySelector("#http-send").onclick = send;
    send();
  }

  /* ------------------------------------------------------------------------
     LAB 8: Interactive Stateful Firewall Rule Engine + Animated Shield SVG
     ------------------------------------------------------------------------ */
  function renderFirewallSim(el, labId) {
    const rules = [
      { id: "r1", name: "HTTPS Webserver", proto: "TCP", port: 443, action: "ALLOW" },
      { id: "r2", name: "HTTP (unverschlüsselt)", proto: "TCP", port: 80, action: "DENY" },
      { id: "r3", name: "SSH Admin-Zugang", proto: "TCP", port: 22, action: "ALLOW" },
      { id: "r4", name: "Windows RDP", proto: "TCP", port: 3389, action: "ALLOW" },
      { id: "r5", name: "PostgreSQL Datenbank", proto: "TCP", port: 5432, action: "ALLOW" }
    ];

    el.innerHTML = `
      <div class="callout warn" style="margin-top:0;">
        <strong>🎯 Sicherheits-Mission:</strong> Konfiguriere die Firewall für einen öffentlichen Linux-Webserver!
        Erlaube <strong>HTTPS (443)</strong> und <strong>SSH (22)</strong>, aber <strong>BLOCKIERE (DENY)</strong> unverschlüsseltes HTTP (80), RDP (3389) und die interne Datenbank PostgreSQL (5432) aus dem Internet!
      </div>
      <div class="lab-stage">
        <svg viewBox="0 0 600 135" style="width:100%;height:auto;background:#070c18;border-radius:10px;margin-bottom:12px;">
          <rect x="20" y="38" width="110" height="60" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="75" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">🌍 Internet</text>
          <text x="75" y="82" text-anchor="middle" fill="#94a3b8" font-size="9">203.0.113.7</text>

          <!-- Firewall Shield -->
          <rect x="275" y="14" width="50" height="108" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="300" y="64" text-anchor="middle" fill="#38bdf8" font-size="16">🛡</text>
          <text x="300" y="86" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="bold">FIREWALL</text>

          <rect x="468" y="38" width="112" height="60" rx="10" fill="#1e293b" stroke="#10b981" stroke-width="1.8"/>
          <text x="524" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="bold">🖥 Linux-Server</text>
          <text x="524" y="82" text-anchor="middle" fill="#10b981" font-size="9">10.0.1.50</text>
          <g id="fw-anim-pkts"></g>
        </svg>
        <div id="fw-rules"></div>
        <div style="margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="fw-test">🛡 Test-Pakete gegen Firewall feuern</button>
          <span id="fw-mission-status" style="font-size:0.84rem;font-weight:700;"></span>
        </div>
      </div>
      <div class="lab-log" id="fw-log">Klicke auf die Buttons ALLOW/DENY um Regeln umzuschalten, dann starte den Live-Paket-Test!</div>
    `;

    function drawRules() {
      el.querySelector("#fw-rules").innerHTML = rules.map((r, i) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;margin-bottom:6px;background:#0f172a;border-radius:8px;border:1px solid rgba(148,163,184,0.18);">
          <div>
            <strong style="color:#f1f5f9;">${r.name}</strong>
            <span style="margin-left:8px;font-family:var(--font-mono);font-size:0.78rem;color:#38bdf8;">${r.proto}/${r.port}</span>
          </div>
          <button class="btn btn-sm ${r.action === "ALLOW" ? "btn-emerald" : "btn-danger"}" data-fw-idx="${i}">
            ${r.action === "ALLOW" ? "✓ ALLOW" : "✕ DENY"}
          </button>
        </div>
      `).join("");

      el.querySelectorAll("[data-fw-idx]").forEach((btn) => {
        btn.onclick = () => {
          const r = rules[Number(btn.dataset.fwIdx)];
          r.action = r.action === "ALLOW" ? "DENY" : "ALLOW";
          drawRules();
        };
      });
    }

    el.querySelector("#fw-test").onclick = () => {
      const log = el.querySelector("#fw-log");
      const animLayer = el.querySelector("#fw-anim-pkts");
      animLayer.innerHTML = "";
      log.innerHTML = "";

      rules.forEach((r, idx) => {
        const y = 26 + idx * 21;
        const allow = r.action === "ALLOW";
        const color = allow ? "#10b981" : "#f43f5e";
        setTimeout(() => {
          const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
          g.style.transition = "transform 0.65s ease-in-out";
          g.setAttribute("transform", `translate(135, ${y})`);
          g.innerHTML = `<rect x="0" y="-8" width="44" height="16" rx="4" fill="${color}"/><text x="22" y="3" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">:${r.port}</text>`;
          animLayer.appendChild(g);

          requestAnimationFrame(() => {
            g.setAttribute("transform", allow ? `translate(418, ${y})` : `translate(226, ${y})`);
          });
          if (!allow) {
            setTimeout(() => {
              g.setAttribute("transform", `translate(185, ${y + 10})`);
              g.style.opacity = "0.45";
            }, 680);
          }

          const cls = allow ? "log-ok" : "log-err";
          log.innerHTML += `<div><span class="${cls}">[${allow ? "PASS ✓" : "DROP ✕"}]</span> Paket 203.0.113.7 → Server:${r.port} (${r.name})</div>`;
        }, idx * 260);
      });

      const ok = rules[0].action === "ALLOW" && rules[1].action === "DENY" && rules[2].action === "ALLOW" && rules[3].action === "DENY" && rules[4].action === "DENY";
      const st = el.querySelector("#fw-mission-status");
      setTimeout(() => {
        if (ok) {
          st.innerHTML = `<span style="color:#10b981;">🎉 Mission erfüllt! Server ist sicher gehärtet.</span>`;
          markDone(labId, { missionComplete: true });
        } else {
          st.innerHTML = `<span style="color:#f59e0b;">⚠ Noch nicht optimal: Prüfe, ob nur 443 & 22 auf ALLOW und 80, 3389, 5432 auf DENY stehen!</span>`;
        }
      }, 1300);
    };

    drawRules();
  }

  /* ------------------------------------------------------------------------
     LAB 9: Interactive Dual-OS Linux & Windows Network Terminal (7 Missions!)
     ------------------------------------------------------------------------ */
  function renderDualTerminal(el, labId) {
    let osMode = "linux";
    const missions = {
      ip: { label: "IP-Adresse (ip a / ipconfig)", done: false },
      ping: { label: "Ping (ping 8.8.8.8)", done: false },
      trace: { label: "Route verfolgen (traceroute / tracert)", done: false },
      ports: { label: "Offene Ports (ss -tulnp / netstat -ano)", done: false },
      porttest: { label: "TCP-Port testen (nc -zv / tnc)", done: false },
      dns: { label: "DNS abfragen (dig / nslookup)", done: false },
      route: { label: "Routing-Tabelle (ip route / route print)", done: false }
    };

    el.innerHTML = `
      <div class="lab-controls">
        <button class="btn btn-primary btn-sm" id="term-os-linux">🐧 Linux (bash)</button>
        <button class="btn btn-outline btn-sm" id="term-os-win">🪟 Windows (PowerShell)</button>
        <span style="font-size:0.8rem;color:var(--text-muted);margin-left:auto;">Tipp: Tippe <code>help</code> für alle Befehle</span>
      </div>
      <div id="term-missions" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;"></div>
      <div class="terminal-window">
        <div class="terminal-bar">
          <div class="term-dots"><span style="background:#ef4444;"></span><span style="background:#f59e0b;"></span><span style="background:#10b981;"></span></div>
          <span id="term-title">rho@netcraft-linux: ~ (bash)</span>
          <button class="btn btn-ghost btn-sm" id="term-clear" style="padding:2px 8px;font-size:0.72rem;">Clear</button>
        </div>
        <div class="terminal-output" id="term-out">Willkommen im NetCraft Dual-OS Netzwerk-Terminal!
Tippe 'help' ein oder klicke einen Schnellbefehl, um alle 7 Praxis-Missionen abzuschließen.
</div>
        <div class="terminal-input-line">
          <span class="terminal-prompt" id="term-prompt">rho@netcraft:~$</span>
          <input id="term-in" class="terminal-input" placeholder="Befehl eingeben (z. B. ip a, traceroute 1.1.1.1, nc -zv github.com 443)..." autocomplete="off" />
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;" id="term-quick"></div>
    `;

    function renderMissions() {
      el.querySelector("#term-missions").innerHTML = Object.values(missions).map((m) => `
        <span class="tag ${m.done ? "tag-emerald" : ""}">${m.done ? "✓" : "○"} ${m.label}</span>
      `).join("");
      const allDone = Object.values(missions).every((m) => m.done);
      if (allDone) markDone(labId, { allMissions: true });
    }

    function renderQuick() {
      const cmds = osMode === "linux"
        ? ["ip a", "ping 8.8.8.8", "traceroute 1.1.1.1", "ss -tulnp", "nc -zv github.com 443", "dig example.de", "ip route", "arp -a", "ufw status", "cat /etc/hosts"]
        : ["ipconfig /all", "ping 8.8.8.8", "tracert 1.1.1.1", "netstat -ano", "tnc github.com -Port 443", "nslookup example.de", "route print", "arp -a"];
      el.querySelector("#term-quick").innerHTML = cmds.map((c) => `<button class="btn btn-ghost btn-sm" data-qcmd="${c}">${c}</button>`).join("");
      el.querySelectorAll("[data-qcmd]").forEach((b) => {
        b.onclick = () => runCmd(b.dataset.qcmd);
      });
    }

    function switchOs(mode) {
      osMode = mode;
      el.querySelector("#term-os-linux").className = `btn btn-sm ${mode === "linux" ? "btn-primary" : "btn-outline"}`;
      el.querySelector("#term-os-win").className = `btn btn-sm ${mode === "windows" ? "btn-primary" : "btn-outline"}`;
      el.querySelector("#term-title").textContent = mode === "linux" ? "rho@netcraft-linux: ~ (bash)" : "PS C:\\Users\\Admin> (Windows PowerShell)";
      el.querySelector("#term-prompt").textContent = mode === "linux" ? "rho@netcraft:~$" : "PS C:\\Users\\Admin>";
      el.querySelector("#term-prompt").style.color = mode === "linux" ? "#10b981" : "#38bdf8";
      renderQuick();
    }

    function runCmd(raw) {
      const cmd = raw.trim();
      if (!cmd) return;
      const out = el.querySelector("#term-out");
      const prompt = el.querySelector("#term-prompt").textContent;
      let resp = "";
      const low = cmd.toLowerCase();

      if (low === "clear" || low === "cls") {
        out.textContent = "";
        return;
      } else if (low === "help") {
        resp = `Verfügbare Befehle:
  Linux:   ip a | ip route | ip neigh | ping 8.8.8.8 | traceroute 1.1.1.1 | ss -tulnp | nc -zv github.com 443 | dig example.de | arp -a | ufw status | cat /etc/hosts | curl -I https://example.de
  Windows: ipconfig /all | route print | ping 8.8.8.8 | tracert 1.1.1.1 | netstat -ano | tnc github.com -Port 443 | nslookup example.de | arp -a | clear`;
      } else if (low.startsWith("ip a") || low.startsWith("ifconfig")) {
        missions.ip.done = true;
        resp = `2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
    link/ether 52:54:00:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.42/24 brd 192.168.10.255 scope global dynamic eth0
    inet6 fe80::5054:ff:fe12:3456/64 scope link`;
      } else if (low.startsWith("ipconfig")) {
        missions.ip.done = true;
        resp = `Ethernet-Adapter Ethernet0:
   Beschreibung . . . . . . . . : Intel(R) Gigabit Network Connection
   Physische Adresse . . . . .  : 52-54-00-12-34-56
   DHCP aktiviert . . . . . . . : Ja
   IPv4-Adresse . . . . . . . . : 192.168.10.42 (Bevorzugt)
   Subnetzmaske . . . . . . . . : 255.255.255.0
   Standardgateway . . . . . .  : 192.168.10.1
   DNS-Server . . . . . . . . . : 1.1.1.1`;
      } else if (low.startsWith("ping")) {
        missions.ping.done = true;
        const target = cmd.split(" ")[1] || "8.8.8.8";
        resp = `PING ${target}: 56(84) Bytes Daten.
64 Bytes von ${target}: icmp_seq=1 ttl=118 Zeit=11.4 ms
64 Bytes von ${target}: icmp_seq=2 ttl=118 Zeit=10.9 ms
64 Bytes von ${target}: icmp_seq=3 ttl=118 Zeit=11.2 ms
--- ${target} Statistik: 3 gesendet, 3 empfangen, 0% Verlust ---`;
      } else if (low.startsWith("traceroute") || low.startsWith("tracert")) {
        missions.trace.done = true;
        resp = `Routenverfolgung zu 1.1.1.1 (über max. 30 Hops):
  1    1 ms    1 ms    1 ms  192.168.10.1      (Heimrouter / Gateway)
  2    8 ms    7 ms    8 ms  62.155.242.1      (ISP Einwahlknoten)
  3   11 ms   11 ms   12 ms  80.81.194.180     (DE-CIX Frankfurt)
  4   12 ms   11 ms   12 ms  1.1.1.1           (Cloudflare Ziel erreicht ✓)`;
      } else if (low.startsWith("ss")) {
        missions.ports.done = true;
        resp = `Netid  State   Local Address:Port   Process
tcp    LISTEN  0.0.0.0:22           users:(("sshd",pid=812))
tcp    LISTEN  0.0.0.0:443          users:(("nginx",pid=1024))
tcp    LISTEN  127.0.0.1:5432       users:(("postgres",pid=1180))
udp    UNCONN  127.0.0.53:53        users:(("systemd-resolve",pid=410))`;
      } else if (low.startsWith("netstat")) {
        missions.ports.done = true;
        resp = `Aktive Verbindungen
  Proto  Lokale Adresse         Remoteadresse          Status           PID
  TCP    0.0.0.0:443            0.0.0.0:0              ABHÖREN          1024
  TCP    127.0.0.1:5432         0.0.0.0:0              ABHÖREN          1180
  TCP    192.168.10.42:52144    140.82.121.4:443       HERGESTELLT      4812`;
      } else if (low.startsWith("nc ") || low.startsWith("tnc") || low.startsWith("test-netconnection")) {
        missions.porttest.done = true;
        resp = osMode === "linux"
          ? `Connection to github.com (140.82.121.4) 443 port [tcp/https] succeeded! ✓`
          : `ComputerName     : github.com
RemoteAddress    : 140.82.121.4
RemotePort       : 443
TcpTestSucceeded : True ✓`;
      } else if (low.startsWith("dig") || low.startsWith("nslookup")) {
        missions.dns.done = true;
        resp = `Server:  one.one.one.one (1.1.1.1)
;; ANSWER SECTION:
example.de.      300   IN   A      93.184.216.34
example.de.      300   IN   AAAA   2606:2800:220:1:248:1893:25c8:1946
;; Query time: 12 msec`;
      } else if (low.startsWith("ip route") || low.startsWith("route print")) {
        missions.route.done = true;
        resp = `default via 192.168.10.1 dev eth0 proto dhcp metric 100
192.168.10.0/24 dev eth0 proto kernel scope link src 192.168.10.42`;
      } else if (low.startsWith("arp") || low.startsWith("ip neigh")) {
        resp = `Adresse         HW-Typ  HW-Adresse         Interface
192.168.10.1    ether   aa:bb:cc:dd:ee:01  eth0 (Gateway — REACHABLE)
192.168.10.50   ether   aa:bb:cc:dd:ee:50  eth0 (Webserver — REACHABLE)`;
      } else if (low.startsWith("cat /etc/hosts")) {
        resp = `127.0.0.1       localhost
::1             localhost ip6-localhost
192.168.10.50   app.netcraft.local`;
      } else if (low.startsWith("ufw")) {
        resp = `Status: Aktiv
Zu                         Aktion      Von
--                         ------      ---
22/tcp                     ALLOW       Anywhere
443/tcp                    ALLOW       Anywhere
5432/tcp                   DENY        Anywhere`;
      } else if (low.startsWith("curl")) {
        resp = `HTTP/2 200 OK
server: nginx/1.24.0
content-type: text/html; charset=utf-8
strict-transport-security: max-age=31536000`;
      } else {
        resp = `Befehl '${cmd}' im Simulator nicht bekannt. Tippe 'help' für unterstützte Netzwerk-Befehle.`;
      }

      out.textContent += `\n${prompt} ${cmd}\n${resp}\n`;
      out.scrollTop = out.scrollHeight;
      renderMissions();
    }

    el.querySelector("#term-os-linux").onclick = () => switchOs("linux");
    el.querySelector("#term-os-win").onclick = () => switchOs("windows");
    el.querySelector("#term-clear").onclick = () => { el.querySelector("#term-out").textContent = ""; };
    el.querySelector("#term-in").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        runCmd(e.target.value);
        e.target.value = "";
      }
    });

    switchOs("linux");
    renderMissions();
  }

  /* ------------------------------------------------------------------------
     LAB 10: Interactive Network Troubleshooting Detective (5 Cases!)
     ------------------------------------------------------------------------ */
  function renderTroubleshootLab(el, labId) {
    const cases = [
      {
        title: "Fall 1: Browser lädt keine Webseiten, aber Ping auf 8.8.8.8 funktioniert!",
        symptom: "Ein Mitarbeiter meldet: 'Das Internet ist tot!' Du testest `ping 8.8.8.8` → 12ms Antwortzeit! Aber `ping google.de` liefert 'Name or service not known'.",
        clues: [
          { cmd: "ip route", out: "default via 192.168.1.1 dev eth0 (OK)" },
          { cmd: "cat /etc/resolv.conf", out: "nameserver 192.168.1.99  ← (Alter Server offline!)" }
        ],
        options: [
          "Defektes Netzwerkkabel (Layer 1)",
          "Falscher / nicht erreichbarer DNS-Server konfiguriert (Layer 7)",
          "Default Gateway fehlt in der Routing-Tabelle (Layer 3)"
        ],
        correct: 1,
        explain: "Genau! Da `ping 8.8.8.8` funktioniert, laufen Layer 1 bis 3 (Kabel, Switch, IP, Routing) perfekt. Nur die Namensauflösung (DNS) schlägt fehl."
      },
      {
        title: "Fall 2: Neuer Büro-PC bekommt IP 169.254.88.14 und kommt nicht ins Netz",
        symptom: "Ein Windows-PC wurde neu eingesteckt. `ipconfig` zeigt `169.254.88.14 / 255.255.0.0`, kein Standardgateway.",
        clues: [
          { cmd: "ipconfig /renew", out: "Zeitüberschreitung: Es kann kein Kontakt mit dem DHCP-Server hergestellt werden." },
          { cmd: "Switch-Port Status", out: "Link UP (1000 Mbit/s), aber Port im falschen VLAN ohne DHCP-Relay." }
        ],
        options: [
          "APIPA-Notfalladresse: Der Client erreicht keinen DHCP-Server",
          "IPv6-Konflikt auf dem Router",
          "Windows Defender Firewall blockiert HTTP-Port 80"
        ],
        correct: 0,
        explain: "Richtig! 169.254.x.x (APIPA) vergibt Windows/Linux automatisch, wenn kein DHCP-Server antwortet."
      },
      {
        title: "Fall 3: Neue Web-App läuft auf Linux-Server, aber niemand aus dem LAN erreicht sie",
        symptom: "Auf dem Server selbst funktioniert `curl http://localhost:8080` perfekt. Vom Laptop im selben Netz gibt `curl http://192.168.10.50:8080` jedoch 'Connection refused'.",
        clues: [
          { cmd: "ss -tulnp | grep 8080", out: "tcp LISTEN 127.0.0.1:8080  users:(('node',pid=2210))" },
          { cmd: "ufw status", out: "8080/tcp ALLOW Anywhere" }
        ],
        options: [
          "Die App lauscht nur auf 127.0.0.1 (Loopback) statt auf 0.0.0.0",
          "DNS-Eintrag für 192.168.10.50 fehlt",
          "MTU-Größe ist zu klein"
        ],
        correct: 0,
        explain: "Volltreffer! Wenn eine Applikation nur an `127.0.0.1` bindet, akzeptiert sie ausschließlich lokale Verbindungen. Sie muss an `0.0.0.0:8080` binden!"
      },
      {
        title: "Fall 4: HTTPS-Webserver lauscht auf 0.0.0.0:443, aber Clients laufen ins Timeout",
        symptom: "Nginx läuft stabil auf `0.0.0.0:443`, `ping 203.0.113.50` klappt, aber `curl https://203.0.113.50` hängt 30 Sekunden und bricht mit Timeout ab.",
        clues: [
          { cmd: "ss -tulnp | grep 443", out: "tcp LISTEN 0.0.0.0:443 users:(('nginx',pid=910)) (OK!)" },
          { cmd: "sudo ufw status", out: "Default: deny (incoming) | Erlaubt: nur 22/tcp (Port 443 fehlt!)" }
        ],
        options: [
          "Nginx ist abgestürzt",
          "Die Server-Firewall (ufw) blockiert eingehenden Traffic auf TCP Port 443 (DROP → Timeout)",
          "Das Netzwerkkabel ist zu lang (>100 m)"
        ],
        correct: 1,
        explain: "Stark erkannt! Bei einem stillen Firewall-DROP kommt kein TCP-RST zurück, sondern der Client wartet bis zum Timeout. Lösung: `sudo ufw allow 443/tcp`."
      },
      {
        title: "Fall 5: PC erreicht alle Geräte im LAN, aber nichts im Internet (auch kein ping 8.8.8.8)",
        symptom: "Ein manuell konfigurierter Server erreicht `192.168.10.50` und `192.168.10.1` per Ping, aber `ping 8.8.8.8` meldet sofort 'Network is unreachable'.",
        clues: [
          { cmd: "ip addr", out: "inet 192.168.10.77/24 dev eth0 (OK)" },
          { cmd: "ip route", out: "192.168.10.0/24 dev eth0 proto kernel  ← (KEINE default via ... Route!)" }
        ],
        options: [
          "Fehlende Default-Route (Default Gateway 192.168.10.1 wurde bei der statischen Konfiguration vergessen)",
          "Falscher DNS-Record (AAAA statt A)",
          "Defekte MAC-Adresse am Switch"
        ],
        correct: 0,
        explain: "Exakt! Ohne Default Gateway (`0.0.0.0/0 via 192.168.10.1`) weiß der Kernel nur, wie er das eigene /24-Subnetz erreicht — alles außerhalb liefert sofort 'Network is unreachable'!"
      }
    ];

    const solved = new Set();

    el.innerHTML = cases.map((c, idx) => `
      <div class="question-box" id="ts-case-${idx}" style="margin-bottom:14px;">
        <div style="font-weight:700;color:var(--accent-cyan);margin-bottom:6px;">🔎 ${c.title}</div>
        <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:10px;">${c.symptom}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          ${c.clues.map((cl, ci) => `<button class="btn btn-ghost btn-sm" data-ts-clue="${idx}-${ci}">🔧 Diagnose: <code>${cl.cmd}</code></button>`).join("")}
        </div>
        <div id="ts-clue-out-${idx}" style="display:none;background:#070c18;color:#38bdf8;font-family:var(--font-mono);font-size:0.8rem;padding:10px;border-radius:8px;margin-bottom:10px;"></div>
        <div class="options-list">
          ${c.options.map((opt, oi) => `
            <button class="option-btn" data-ts-ans="${idx}-${oi}">
              <span class="option-letter">${String.fromCharCode(65 + oi)}</span>
              <span>${opt}</span>
            </button>
          `).join("")}
        </div>
        <div class="feedback-box" id="ts-fb-${idx}"></div>
      </div>
    `).join("");

    el.querySelectorAll("[data-ts-clue]").forEach((btn) => {
      btn.onclick = () => {
        const [ci, cli] = btn.dataset.tsClue.split("-").map(Number);
        const clue = cases[ci].clues[cli];
        const box = el.querySelector(`#ts-clue-out-${ci}`);
        box.style.display = "block";
        box.innerHTML += `<div>$ ${clue.cmd} → <span style="color:#e2e8f0;">${clue.out}</span></div>`;
        btn.disabled = true;
      };
    });

    el.querySelectorAll("[data-ts-ans]").forEach((btn) => {
      btn.onclick = () => {
        const [ci, oi] = btn.dataset.tsAns.split("-").map(Number);
        const c = cases[ci];
        const fb = el.querySelector(`#ts-fb-${ci}`);
        const ok = oi === c.correct;
        fb.className = `feedback-box show ${ok ? "ok" : "err"}`;
        fb.innerHTML = ok ? `<strong>✓ Richtig diagnostiziert!</strong> ${c.explain}` : `<strong>✕ Nicht die Ursache.</strong> Nutze oben die Diagnose-Buttons und prüfe die Hinweise!`;
        if (ok) {
          solved.add(ci);
          el.querySelector(`#ts-case-${ci}`).classList.add("answered-correct");
          if (solved.size === cases.length) markDone(labId, { casesSolved: cases.length });
        }
      };
    });
  }

  return { renderLab };
})();
