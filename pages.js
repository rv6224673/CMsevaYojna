/**
 * @fileoverview Multi-Page Government Portal Renderers (Pages 1–6).
 * Uses `SevaDOM` DocumentFragment builders exclusively — zero `innerHTML`
 * and zero inline styles for strict CSP and WCAG 2.1 AA compliance.
 */
(function (root) {
  "use strict";

  const { el, svgEl, mount, createPill, createProgressRow, createEmptyRow } = root.SevaDOM;
  const Core = root.SevaCore;

  /* =========================================================================
     DEPARTMENT DEEP-DIVE METADATA (SUB-ISSUES, FAILURE MODES, SLA & SOPs)
     Gives every department topic its own nested sub-options & playbooks.
     ========================================================================= */
  const CATEGORY_PLAYBOOKS = {
    PHE: {
      nodalOfficer: "Executive Engineer, Public Health Engineering (PHE)",
      escalationPath: "Sub-Engineer (48 hrs) -> Assistant Engineer (4 days) -> Executive Engineer (7 days)",
      subIssues: [
        {
          title: "Contaminated / Muddy Tap Water",
          sharePct: 38,
          failureMode: "Cross-contamination from hairline cracks in aging cast-iron sub-mains alongside open drains.",
          fix: "Isolate affected valve zone, perform pressure-drop leak localization, and test residual chlorine (>= 0.2 mg/L)."
        },
        {
          title: "Low Pressure / Zero Tail-End Supply",
          sharePct: 34,
          failureMode: "Unbalanced sluice valve timing and illegal booster pumps starving elevated ward lanes.",
          fix: "Re-calibrate overhead tank valve schedule and install pressure gauges at tail-end junctions."
        },
        {
          title: "Missed Backup Water Tanker Dispatch",
          sharePct: 28,
          failureMode: "Tickets closed upon tanker booking without verifying physical delivery at ward coordinates.",
          fix: "Enforce GPS trip-sheet sign-off before allowing CM Helpline 181 ticket closure."
        }
      ],
      sopSteps: [
        "Verify whether >= 3 tickets exist in the same ward feeder zone within 7 days before treating as isolated.",
        "Dispatch acoustic/pressure leak audit team to inspect primary sluice valves and sub-mains.",
        "Collect potable water turbidity and residual chlorine test sign-off at tail-end tap.",
        "Monitor 14-day shadow window post-closure to confirm repeat complaint rate drops below 15%."
      ],
      quickSample: "Ward 12 Kolar mein 5 din se nal mein ganda aur kam pressure ka paani aa raha hai, main feeder pipeline leak hai. Pichli complaint bina fix kiye close kar di."
    },
    ENERGY: {
      nodalOfficer: "Divisional Engineer, MPMKVVCL / Discom Operations",
      escalationPath: "Junior Engineer (24 hrs) -> Assistant Engineer (3 days) -> Divisional Engineer (7 days)",
      subIssues: [
        {
          title: "Evening Peak-Hour Feeder Tripping (7–10 PM)",
          sharePct: 44,
          failureMode: "Overloaded 11kV distribution transformer running > 95% rated capacity during peak domestic load.",
          fix: "Perform phase load balancing across R-Y-B lines and schedule transformer capacity augmentation."
        },
        {
          title: "Chronic Low Voltage & Motor Burnout",
          sharePct: 31,
          failureMode: "Loose LT jumper joints and long unreinforced overhead conductors in expanding residential colonies.",
          fix: "Replace oxidized jumpers, tighten AB cable lugs, and install capacitor banks."
        },
        {
          title: "Repeated Fuse Replacement Without Root Fix",
          sharePct: 25,
          failureMode: "Field lineman replaces DO fuse to close 181 ticket quickly, leaving underlying short-circuit intact.",
          fix: "Auto-flag transformers with >= 3 fuse calls in 10 days for mandatory preventive maintenance."
        }
      ],
      sopSteps: [
        "Pull 14-day feeder outage log for the cluster's distribution transformer ID (DTR).",
        "Conduct infrared hotspot check on jumpers, bushings, and LT distribution boxes.",
        "Re-balance phase currents during evening peak load and log pre/post voltage readings.",
        "Verify zero repeat tripping for 7 consecutive evenings before marking preventive action closed."
      ],
      quickSample: "Every evening 7 PM to 10 PM transformer trips 3-4 times in Vijay Nagar due to overloaded 11kV feeder. Ticket was closed after fuse change but failed again."
    },
    PDS: {
      nodalOfficer: "District Supply Officer (DSO), Food & Civil Supplies",
      escalationPath: "Junior Supply Officer (3 days) -> Assistant Supply Officer (7 days) -> DSO (15 days)",
      subIssues: [
        {
          title: "e-POS Biometric Authentication Failures",
          sharePct: 42,
          failureMode: "Worn fingerprints among senior citizens/laborers and unstable cellular connectivity at FPS shops.",
          fix: "Activate OTP / iris fallback authentication protocol and provide offline-sync whitelist for verified beneficiaries."
        },
        {
          title: "Delayed Monthly Portal Stock Sync",
          sharePct: 33,
          failureMode: "Physical grain arrives at Fair Price Shop before digital allotment reflects on e-POS server.",
          fix: "Run automated pre-month allotment reconciliation 48 hours prior to distribution window opening."
        },
        {
          title: "Irregular Fair Price Shop Opening Hours",
          sharePct: 25,
          failureMode: "Citizens make 3–4 blind trips due to unannounced shop closures or stock-out timing.",
          fix: "Publish verified shop operating schedule and live stock availability via ward notice/SMS."
        }
      ],
      sopSteps: [
        "Audit e-POS authentication failure logs for the hotspot Fair Price Shop code.",
        "Verify monthly wheat/rice stock sync status against warehouse dispatch challan.",
        "Enable fallback authentication for repeat-failed beneficiary households (non-punitive support).",
        "Track repeat citizen filings in next monthly distribution cycle."
      ],
      quickSample: "राशन की दुकान पर e-POS बायोमेट्रिक मशीन काम नहीं कर रही है और पूरा गेहूं-चावल नहीं मिल रहा, तीन बार शिकायत कर चुके हैं।"
    },
    ULB: {
      nodalOfficer: "Health & Sanitation Officer, Urban Local Body (Municipal Corp)",
      escalationPath: "Ward Daroga (24 hrs) -> Sanitary Inspector (4 days) -> Health Officer (10 days)",
      subIssues: [
        {
          title: "Skipped Door-to-Door Waste Collection Lanes",
          sharePct: 39,
          failureMode: "Tipper vans bypass narrow inner lanes to finish route early, triggering daily repeat complaints.",
          fix: "Cross-check vehicle GPS breadcrumbs against ward lane geofences and reassign route timing."
        },
        {
          title: "Silt-Choked Open Drains & Waterlogging",
          sharePct: 37,
          failureMode: "Spot clearing one culvert pushes silt downstream without cleaning the connected ward drain.",
          fix: "Schedule end-to-end ward desilting drive with silt carting within 24 hours of excavation."
        },
        {
          title: "Closure Using Mismatched Street Photos",
          sharePct: 24,
          failureMode: "Premature ticket closure without GPS coordinate verification leads to immediate citizen reopening.",
          fix: "Require geo-tagged before/after evidence within 50m of reported ward coordinates."
        }
      ],
      sopSteps: [
        "Export 7-day GPS route compliance summary for the assigned ward waste tipper vehicle.",
        "Inspect connected upstream and downstream storm drains across the affected street.",
        "Verify desilted waste removal (preventing silt wash-back into drains).",
        "Confirm citizen satisfaction and zero reopened tickets over a 14-day audit window."
      ],
      quickSample: "Kachra gaadi 1 hafte se gali mein nahi aayi hai aur nali jam hone se ganda paani road par beh raha hai. Pichli complaint bina safai kiye close kar di."
    },
    PWD: {
      nodalOfficer: "Executive Engineer, Public Works Department (PWD)",
      escalationPath: "Sub-Engineer (4 days) -> Assistant Engineer (8 days) -> Executive Engineer (15 days)",
      subIssues: [
        {
          title: "Uncoordinated Utility Cable/Pipe Trenching",
          sharePct: 45,
          failureMode: "Telecom/water agencies excavate resurfaced roads without compacting backfill or restoring bitumen.",
          fix: "Enforce joint PWD-utility restoration sign-off and single-window trenching permits."
        },
        {
          title: "Temporary Patchwork Washing Away",
          sharePct: 35,
          failureMode: "Loose cold-mix patching laid over standing water without correcting sub-base drainage slope.",
          fix: "Upgrade recurring pothole stretches (>= 3 repeats) to full sub-base resurfacing."
        },
        {
          title: "Arterial Waterlogging & Broken Camber",
          sharePct: 20,
          failureMode: "Blocked roadside storm-water inlets trap rainwater on asphalt, accelerating pothole recurrence.",
          fix: "Clear and re-grade roadside drainage inlets alongside carriageway restoration."
        }
      ],
      sopSteps: [
        "Map repeat pothole tickets onto the road chainage segment to spot chronic structural failure.",
        "Verify whether recent utility trenching occurred and coordinate joint restoration.",
        "Clear adjacent storm-water drains before laying compacted sub-base and bitumen coat.",
        "Track 30-day post-repair repeat rate on the repaired road segment."
      ],
      quickSample: "Main road par cable khudai ke baad bade gaddhe ho gaye hain, temporary patchwork 3 din mein ukhad gaya aur roz accidents ho rahe hain."
    },
    REV: {
      nodalOfficer: "Tehsildar / Sub-Divisional Magistrate (Revenue)",
      escalationPath: "Patwari Verification (7 days) -> Revenue Inspector (15 days) -> Tehsildar (30 days)",
      subIssues: [
        {
          title: "Stuck Patwari Field Verification Reports",
          sharePct: 46,
          failureMode: "Uncontested mutation (Namantaran) files wait > 60 days for field report upload on RCMS portal.",
          fix: "Schedule weekly tehsil-level camp clearance for all uncontested applications pending > 30 days."
        },
        {
          title: "Khasra Map & Digitization Mismatch",
          sharePct: 32,
          failureMode: "Legacy revenue map boundaries do not sync with digitized Khasra entries, stalling online orders.",
          fix: "Batch-reconcile digitized Khasra map discrepancies at the Revenue Inspector circle level."
        },
        {
          title: "Lack of Citizen Stage-Wise Visibility",
          sharePct: 22,
          failureMode: "Applicants file repeat 181 tickets solely because portal status stays stuck at 'Under Process'.",
          fix: "Trigger automated SMS stage notifications at Patwari upload, hearing date, and final order."
        }
      ],
      sopSteps: [
        "Extract aging queue of mutation and Khasra correction files pending > 30 days in the tehsil.",
        "Separate uncontested cases for fast-track weekly revenue camp disposal.",
        "Reconcile digital Khasra map mismatches in batch rather than ad-hoc individual tickets.",
        "Send automated stage-wise updates to reduce status-inquiry repeat complaints."
      ],
      quickSample: "Namantaran mutation application 90 din se pending hai aur patwari verification report upload nahi hui, online portal hamesha under process dikhata hai."
    }
  };

  /* =========================================================================
     1. PERSISTENT 5 SUCCESS MEASURE KPIs
     ========================================================================= */
  function renderKPIs(state) {
    const metrics = state.analysis.metrics;
    const reviews = Object.values(state.officerFeedback);
    const reviewed = reviews.length;
    const accepted = reviews.filter((r) => r.decision === "Accepted Root Cause").length;
    const closed = reviews.filter((r) => r.status === "Action Closed - Verified").length;

    const acceptancePct = reviewed > 0 ? Math.round((accepted / reviewed) * 100) : 0;
    const closurePct = accepted > 0 ? Math.round((closed / accepted) * 100) : 0;

    document.getElementById("kpiRepeatRate").textContent = `${metrics.repeatComplaintRate}%`;
    document.getElementById("kpiTotalSub").textContent = `${metrics.totalTickets} de-identified tickets`;
    document.getElementById("kpiF1").textContent = metrics.classificationF1.toFixed(2);
    document.getElementById("kpiF1Sub").textContent = `${metrics.totalPiiMasked} PII items redacted`;
    document.getElementById("kpiAcceptance").textContent = `${acceptancePct}%`;
    document.getElementById("kpiReviewSub").textContent = `${reviewed} clusters officer-reviewed`;
    document.getElementById("kpiClosure").textContent = `${closurePct}%`;
    document.getElementById("kpiClosureSub").textContent = `${closed} preventive actions verified`;
    document.getElementById("kpiDetectTime").textContent = `${metrics.avgTimeToDetectHrs} hrs`;
    document.getElementById("kpiAlertSub").textContent = `${metrics.activeAlerts} active 7-day trend surges`;
  }

  /* =========================================================================
     2. PAGE 1: COMMAND CENTER, AREA SEARCH, SATELLITE MAP & 30-DAY SVG CHART
     ========================================================================= */
  function applyMapIframe(loc, styleMode) {
    const frame = document.getElementById("liveMapFrame");
    const label = document.getElementById("mapStyleLabel");
    if (!frame || !loc) return;

    const coords = Core.validateCoordinates(loc.lat, loc.lon);
    const q = encodeURIComponent(`${coords.lat.toFixed(5)},${coords.lon.toFixed(5)}`);

    if (styleMode === "satellite") {
      frame.classList.remove("dark-filter");
      frame.src = `https://maps.google.com/maps?q=${q}&t=k&z=14&ie=UTF8&iwloc=&output=embed`;
      label.textContent = "Mode: Satellite Imagery";
    } else if (styleMode === "hybrid") {
      frame.classList.remove("dark-filter");
      frame.src = `https://maps.google.com/maps?q=${q}&t=h&z=14&ie=UTF8&iwloc=&output=embed`;
      label.textContent = "Mode: Satellite + Nagar Labels";
    } else if (styleMode === "dark") {
      const dLat = 0.045;
      const dLon = 0.075;
      const bbox = `${(coords.lon - dLon).toFixed(4)},${(coords.lat - dLat).toFixed(4)},${(coords.lon + dLon).toFixed(4)},${(coords.lat + dLat).toFixed(4)}`;
      frame.classList.add("dark-filter");
      frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coords.lat.toFixed(5)},${coords.lon.toFixed(5)}`;
      label.textContent = "Mode: Dark Map";
    } else {
      const dLat = 0.045;
      const dLon = 0.075;
      const bbox = `${(coords.lon - dLon).toFixed(4)},${(coords.lat - dLat).toFixed(4)},${(coords.lon + dLon).toFixed(4)},${(coords.lat + dLat).toFixed(4)}`;
      frame.classList.remove("dark-filter");
      frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coords.lat.toFixed(5)},${coords.lon.toFixed(5)}`;
      label.textContent = "Mode: Street Map";
    }
  }

  function renderCommandOverview(loc, areaData, mapStyle, onSelectNagar) {
    const shortTitle = loc.shortName.split(",")[0].trim();

    // Nagar Details Panel
    document.getElementById("nagarPanelTitle").textContent = `Area Details & Nagars — ${shortTitle}`;
    document.getElementById("activeNagarBadge").textContent = `Active Nagar: ${loc.nagarName}`;
    document.getElementById("detNagar").textContent = loc.nagarName;
    document.getElementById("detTehsil").textContent = loc.tehsil;
    document.getElementById("detDistrict").textContent = loc.district;
    document.getElementById("detPin").textContent = `${loc.pin} • ${loc.lat.toFixed(3)}, ${loc.lon.toFixed(3)}`;

    const chips = loc.nagars.map((nagar) => {
      const isAct = nagar.toLowerCase() === loc.shortName.toLowerCase();
      const btn = el("button", {
        type: "button",
        className: isAct ? "nagar-chip active" : "nagar-chip",
        text: nagar
      });
      btn.addEventListener("click", () => onSelectNagar(nagar));
      return btn;
    });
    mount(document.getElementById("nagarChipsContainer"), chips);

    // Box 1: Map & Summary
    document.getElementById("mapTitle").textContent = `Area Hotspot Map — ${shortTitle}`;
    document.getElementById("coordLabel").textContent = `${loc.lat.toFixed(4)}° N, ${loc.lon.toFixed(4)}° E`;
    document.getElementById("resolvedPlaceName").textContent = `Location: ${loc.displayName}`;
    document.getElementById("areaTotalCount").textContent = String(areaData.total30);
    document.getElementById("areaRepeatRate").textContent = `${areaData.repeatRate}%`;
    document.getElementById("areaTopShare").textContent = `${areaData.depts[0].sharePct}%`;

    const newsQ = encodeURIComponent(`${shortTitle} Madhya Pradesh CM Helpline 181 civic grievance water power road`);
    document.getElementById("googleNewsLink").setAttribute("href", `https://www.google.com/search?q=${newsQ}&tbm=nws`);
    applyMapIframe(loc, mapStyle);

    // Box 2: Dept Repeat vs Reopened using native accessible <progress>
    document.getElementById("deptTitle").textContent = `Repeat vs Reopened by Dept — ${shortTitle}`;
    const deptNodes = areaData.depts.map((d) =>
      el("div", { className: "dept-item" }, [
        el("div", { className: "dept-top" }, [
          el("strong", { text: d.shortName }),
          el("span", { className: "muted-text", text: `${d.count} tickets (${d.sharePct}% share)` })
        ]),
        createProgressRow(`${d.shortName} repeat rate`, d.repeatPct, "slate"),
        createProgressRow(`${d.shortName} reopened rate`, d.reopenedPct, "amber")
      ])
    );
    mount(document.getElementById("deptBarsList"), deptNodes);

    const top = areaData.depts[0];
    mount(document.getElementById("areaSolutionTip"), [
      el("strong", { text: `Top Priority Preventive Fix (${top.shortName}): ` }),
      top.solution
    ]);

    // Box 3: 30-Day Daily Volume Accessible SVG Line Chart
    render30DayChart(shortTitle, areaData);
  }

  function render30DayChart(shortTitle, areaData) {
    document.getElementById("trendAreaLabel").textContent = shortTitle;
    const svg = document.getElementById("volumeSvg");
    const readout = document.getElementById("chartReadout");
    const daily = areaData.daily;

    const W = 1000;
    const H = 260;
    const padL = 46;
    const padR = 20;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxVal = Math.max(...daily.map((d) => d.total), 10);
    const yMax = Math.ceil(maxVal / 5) * 5;
    const xOf = (idx) => padL + (idx / (daily.length - 1)) * plotW;
    const yOf = (val) => padT + plotH - (val / yMax) * plotH;

    const svgNodes = [];

    // Gridlines and Y labels
    for (let step = 0; step <= 4; step++) {
      const val = Math.round((yMax / 4) * step);
      const y = yOf(val);
      svgNodes.push(
        svgEl("line", { className: "svg-grid", x1: padL, y1: y, x2: W - padR, y2: y }),
        svgEl("text", { className: "svg-label", x: padL - 8, y: y + 4, "text-anchor": "end", text: String(val) })
      );
    }

    const totalPts = daily.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.total).toFixed(1)}`);
    const repeatPts = daily.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.repeat).toFixed(1)}`);

    const totAreaD = `M ${xOf(0)},${padT + plotH} L ${totalPts.join(" L ")} L ${xOf(daily.length - 1)},${padT + plotH} Z`;
    const repAreaD = `M ${xOf(0)},${padT + plotH} L ${repeatPts.join(" L ")} L ${xOf(daily.length - 1)},${padT + plotH} Z`;

    svgNodes.push(
      svgEl("path", { className: "svg-area-tot", d: totAreaD }),
      svgEl("path", { className: "svg-area-rep", d: repAreaD }),
      svgEl("polyline", { className: "svg-line-tot", points: totalPts.join(" ") }),
      svgEl("polyline", { className: "svg-line-rep", points: repeatPts.join(" ") })
    );

    const colW = plotW / daily.length;
    daily.forEach((d, i) => {
      const cx = xOf(i);
      const pct = Math.round((d.repeat / Math.max(d.total, 1)) * 100);
      svgNodes.push(
        svgEl("circle", { className: "svg-dot-tot", cx, cy: yOf(d.total), r: 3.4 }),
        svgEl("circle", { className: "svg-dot-rep", cx, cy: yOf(d.repeat), r: 3.4 })
      );

      if (i % 5 === 0 || i === daily.length - 1) {
        svgNodes.push(
          svgEl("text", { className: "svg-label", x: cx, y: H - 10, "text-anchor": "middle", text: d.label })
        );
      }

      const hit = svgEl("rect", {
        className: "svg-hit-col",
        x: (cx - colW / 2).toFixed(1),
        y: padT,
        width: colW.toFixed(1),
        height: plotH,
        tabindex: "0",
        role: "button",
        "aria-label": `${d.label} in ${shortTitle}: ${d.total} total, ${d.repeat} repeat (${pct}%)`
      });

      const showDay = () => {
        readout.textContent = `${d.label} (${shortTitle}) — Total: ${d.total} | Repeat/Reopened: ${d.repeat} (${pct}%)`;
      };
      hit.addEventListener("mouseenter", showDay);
      hit.addEventListener("focus", showDay);
      svgNodes.push(hit);
    });

    mount(svg, svgNodes);

    const latest = daily[daily.length - 1];
    readout.textContent = `Latest (${latest.label}): ${latest.total} total, ${latest.repeat} repeat (${Math.round((latest.repeat / latest.total) * 100)}%)`;

    document.getElementById("trendStatsText").textContent =
      `30-Day Total: ${areaData.total30} grievances | Repeat/Reopened: ${areaData.repeat30} (${areaData.repeatRate}%) | Last 7 Days Repeat: ${areaData.last7Repeat}`;

    const pill = document.getElementById("trendSurgePill");
    if (areaData.surgePct >= 20) {
      pill.className = "pill pill-red";
      pill.textContent = `7-Day Repeat Surge: +${areaData.surgePct}% vs Prior Week`;
    } else {
      pill.className = "pill pill-green";
      pill.textContent = `7-Day Trend Stable (${areaData.surgePct >= 0 ? "+" : ""}${areaData.surgePct}%)`;
    }
  }

  /* =========================================================================
     3. PAGE 1 SUB-VIEWS: STATE SVG HOTSPOT MAP, MATRIX & SURGE ALERTS
     ========================================================================= */
  function renderStateHotspots(enrichedTickets, onInspectDistrict) {
    const svg = document.getElementById("mpOverviewSvg");
    const districts = ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain"];
    const svgNodes = [
      svgEl("path", {
        className: "mp-state-path",
        d: "M90,180 L135,120 L215,115 L265,60 L325,30 L380,90 L485,110 L540,165 L495,240 L405,250 L300,235 L185,260 L105,235 Z"
      }),
      svgEl("text", {
        className: "svg-label",
        x: 18,
        y: 24,
        text: "MADHYA PRADESH — CLICK ANY DISTRICT NODE TO INSPECT AREA"
      })
    ];

    const tableRows = [];

    for (const distName of districts) {
      const city = Core.MP_CITY_DB[distName.toLowerCase()];
      const list = enrichedTickets.filter((t) => t.district === distName);
      const count = list.length;
      const repPct = count ? Math.round((list.filter((t) => t.isRepeat).length / count) * 100) : 0;
      const reopenPct = count
        ? Math.round((list.filter((t) => t.status === "Reopened" || t.status === "Closed - Unsatisfied").length / count) * 100)
        : 0;
      const slaPct = count ? Math.round((list.filter((t) => t.slaBreached).length / count) * 100) : 0;

      const r = Math.max(14, Math.min(30, Math.sqrt(count) * 3.8));
      const colorClass = repPct >= 50 ? "node-red" : repPct >= 38 ? "node-amber" : "node-slate";

      const group = svgEl("g", {
        tabindex: "0",
        role: "button",
        "aria-label": `${distName}: ${count} tickets, ${repPct}% repeat rate. Click to inspect.`
      }, [
        svgEl("circle", { className: `mp-node-ring ${colorClass}`, cx: city.x, cy: city.y, r: r + 7 }),
        svgEl("circle", { className: `mp-node-core ${colorClass}`, cx: city.x, cy: city.y, r }),
        svgEl("text", { className: "mp-node-text", x: city.x, y: city.y + 4, "text-anchor": "middle", text: String(count) }),
        svgEl("text", { className: "mp-node-label", x: city.x, y: city.y + r + 15, "text-anchor": "middle", text: `${distName} (${repPct}%)` })
      ]);

      const activate = () => onInspectDistrict(distName);
      group.addEventListener("click", activate);
      group.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
      svgNodes.push(group);

      const inspectBtn = el("button", { type: "button", className: "btn-outline", text: "Inspect" });
      inspectBtn.addEventListener("click", activate);

      tableRows.push(
        el("tr", {}, [
          el("td", {}, [el("strong", { text: distName })]),
          el("td", { text: String(count) }),
          el("td", {}, [createPill(`${repPct}%`, repPct >= 50 ? "red" : repPct >= 38 ? "amber" : "slate")]),
          el("td", { text: `${reopenPct}%` }),
          el("td", { text: `${slaPct}%` }),
          el("td", {}, [inspectBtn])
        ])
      );
    }

    mount(svg, svgNodes);
    mount(document.getElementById("districtMatrixBody"), tableRows);
  }

  function renderAlertsAndQuality(clusters, onOpenReview) {
    const alerts = clusters.filter((c) => c.trendStatus !== "STABLE");
    document.getElementById("surgeAlertBadge").textContent = `${alerts.length} Active Surges`;

    const alertNodes = alerts.length
      ? alerts.map((c) => {
          const btn = el("button", { type: "button", className: "btn-outline", text: "Review Cluster" });
          btn.addEventListener("click", () => onOpenReview(c));

          return el("article", {
            className: c.trendStatus === "CRITICAL SURGE" ? "callout-red" : "callout-amber"
          }, [
            el("div", { className: "panel-head" }, [
              el("strong", { text: `${c.clusterId} • ${c.district}` }),
              createPill(c.trendStatus, c.trendStatus === "CRITICAL SURGE" ? "red" : "amber")
            ]),
            el("p", { text: `${c.category} — Hotspot: ${c.hotspotWard}` }),
            el("p", { text: `7-Day Surge: +${c.surgePct}% | Repeat: ${c.repeatRatePct}% | Premature Closures: ${c.prematureClosurePct}%` }),
            el("div", { className: "panel-footer-row" }, [
              el("span", { text: c.qualitySignal }),
              btn
            ])
          ]);
        })
      : [el("div", { className: "callout-green", text: "No abnormal 7-day trend surges detected across active districts." })];

    mount(document.getElementById("surgeAlertsContainer"), alertNodes);

    const qualityNodes = clusters.slice(0, 6).map((c) =>
      el("article", { className: "cluster-card" }, [
        el("div", { className: "panel-head" }, [
          el("strong", { text: `${c.clusterId}: ${c.district} — ${c.department}` }),
          createPill(c.qualitySignal, c.prematureClosurePct >= 35 ? "red" : "amber")
        ]),
        el("p", { className: "muted-text", text: c.explainableSummary }),
        createProgressRow("Repeat rate", c.repeatRatePct, "slate"),
        createProgressRow("Premature closure risk", c.prematureClosurePct, "red")
      ])
    );

    mount(document.getElementById("qualityRiskContainer"), qualityNodes);
  }

  /* =========================================================================
     4. PAGE 2: ROOT-CAUSE CLUSTERS, PRIORITY TABLE & TICKET EXPLORER
     ========================================================================= */
  function renderClustersPage(state, callbacks) {
    const distFilter = document.getElementById("filterDistrict").value;
    const deptFilter = document.getElementById("filterDept").value;
    const trendFilter = document.getElementById("filterTrend").value;

    const filteredClusters = state.analysis.clusters.filter((c) => {
      const mDist = distFilter === "ALL" || c.district === distFilter;
      const mDept = deptFilter === "ALL" || c.department === deptFilter;
      const mTrend = trendFilter === "ALL" || c.trendStatus === trendFilter;
      return mDist && mDept && mTrend;
    });

    document.getElementById("clusterCountBadge").textContent = `${filteredClusters.length} Clusters Active`;

    // 1. Cluster Action Cards
    const cardNodes = filteredClusters.length
      ? filteredClusters.map((c) => {
          const fb = state.officerFeedback[c.clusterId];
          const statusText = fb ? fb.status : "Pending Review";
          const statusVariant = statusText === "Action Closed - Verified" ? "green" : statusText === "Team Dispatched" ? "skin" : "amber";
          const sevClass = c.trendStatus === "CRITICAL SURGE" ? "sev-critical" : c.trendStatus === "ELEVATED SPIKE" ? "sev-elevated" : "";

          const reviewBtn = el("button", { type: "button", className: "btn-outline", text: "Log Officer Review" });
          reviewBtn.addEventListener("click", () => callbacks.onOpenReview(c));

          return el("article", { className: `cluster-card ${sevClass}` }, [
            el("div", { className: "panel-head" }, [
              el("div", {}, [
                el("strong", { text: `${c.clusterId} • ${c.category}` }),
                el("div", { className: "muted-text", text: `${c.department} • Hotspot: ${c.hotspotWard}` })
              ]),
              createPill(c.trendStatus, c.trendStatus === "CRITICAL SURGE" ? "red" : c.trendStatus === "ELEVATED SPIKE" ? "amber" : "slate")
            ]),
            el("div", { className: "stat-strip" }, [
              el("div", { className: "mini-stat" }, [el("span", { className: "tile-label", text: "Tickets" }), el("strong", { text: String(c.totalTickets) })]),
              el("div", { className: "mini-stat" }, [el("span", { className: "tile-label", text: "Repeat Rate" }), el("strong", { className: "val-amber", text: `${c.repeatRatePct}%` })]),
              el("div", { className: "mini-stat" }, [el("span", { className: "tile-label", text: "Priority" }), el("strong", { className: "val-red", text: String(c.priorityScore) })])
            ]),
            el("div", { className: "callout-blue" }, [
              el("strong", { text: "Explainable Root Cause: " }),
              `${c.likelyRootCause} (${c.explainableSummary})`
            ]),
            el("div", { className: "callout-green" }, [
              el("strong", { text: `Preventive Action Checklist (${c.slaDays}-Day SLA):` }),
              el("ol", {}, c.preventiveInterventions.map((step) => el("li", { text: step })))
            ]),
            el("div", { className: "panel-footer-row" }, [
              createPill(`Officer: ${statusText}`, statusVariant),
              reviewBtn
            ])
          ]);
        })
      : [el("div", { className: "panel", text: "No root-cause clusters match the current filter criteria." })];

    mount(document.getElementById("clusterCardsGrid"), cardNodes);

    // 2. Analytical Priority Table
    const tableRows = filteredClusters.length
      ? filteredClusters.map((c) => {
          const fb = state.officerFeedback[c.clusterId];
          const statusText = fb ? fb.status : "Pending Review";
          const btn = el("button", { type: "button", className: "btn-outline", text: "Review" });
          btn.addEventListener("click", () => callbacks.onOpenReview(c));

          return el("tr", {}, [
            el("td", {}, [el("strong", { text: c.clusterId })]),
            el("td", {}, [el("strong", { text: c.district }), el("div", { className: "muted-text", text: c.hotspotWard })]),
            el("td", { text: c.department }),
            el("td", { text: String(c.totalTickets) }),
            el("td", { text: `${c.repeatRatePct}%` }),
            el("td", { text: `${c.prematureClosurePct}%` }),
            el("td", {}, [createPill(c.trendStatus, c.trendStatus === "CRITICAL SURGE" ? "red" : c.trendStatus === "ELEVATED SPIKE" ? "amber" : "slate")]),
            el("td", {}, [el("strong", { text: String(c.priorityScore) })]),
            el("td", {}, [createPill(statusText, statusText === "Action Closed - Verified" ? "green" : "amber")]),
            el("td", {}, [btn])
          ]);
        })
      : [createEmptyRow(10, "No clusters match the selected filters.")];

    mount(document.getElementById("clusterTableBody"), tableRows);

    // 3. De-identified Ticket Explorer
    renderTicketExplorer(state.analysis.enriched, distFilter, deptFilter);
  }

  function renderTicketExplorer(enrichedTickets, distFilter = "ALL", deptFilter = "ALL") {
    const query = (document.getElementById("ticketSearchInput")?.value || "").toLowerCase().trim();
    const statusFilter = document.getElementById("ticketStatusFilter")?.value || "ALL";

    const matches = enrichedTickets.filter((t) => {
      const mDist = distFilter === "ALL" || t.district === distFilter;
      const mDept = deptFilter === "ALL" || t.predictedDepartment === deptFilter;
      const mStatus = statusFilter === "ALL" || t.status === statusFilter;
      const mQuery = !query || t.cleanText.toLowerCase().includes(query) || t.ward.toLowerCase().includes(query) || t.ticketId.toLowerCase().includes(query);
      return mDist && mDept && mStatus && mQuery;
    }).slice(0, 40);

    const rows = matches.length
      ? matches.map((t) =>
          el("tr", {}, [
            el("td", {}, [el("code", { text: t.ticketId })]),
            el("td", { text: `${t.district} • ${t.ward}` }),
            el("td", { text: t.predictedDepartment }),
            el("td", {}, [createPill(t.status, t.status === "Reopened" || t.status === "Closed - Unsatisfied" ? "red" : t.status === "Closed - Resolved" ? "green" : "slate")]),
            el("td", { text: String(t.nearDupCount) }),
            el("td", { text: t.cleanText })
          ])
        )
      : [createEmptyRow(6, "No de-identified grievances match your search filter.")];

    mount(document.getElementById("ticketTableBody"), rows);
  }

  /* =========================================================================
     5. PAGE 3: DEPARTMENT CATEGORY DEEP-DIVE (6 TOPICS × 4 NESTED SUB-OPTIONS)
     ========================================================================= */
  function renderCategoryDirectory(state, activeDeptId, callbacks) {
    const depts = Core.DEPARTMENTS;
    const activeDept = depts.find((d) => d.id === activeDeptId) || depts[0];
    const playbook = CATEGORY_PLAYBOOKS[activeDept.id] || CATEGORY_PLAYBOOKS.PHE;

    // Sidebar Buttons
    const sidebarBtns = depts.map((d) => {
      const deptTickets = state.analysis.enriched.filter((t) => t.predictedDepartment === d.name);
      const isAct = d.id === activeDept.id;
      const btn = el("button", {
        type: "button",
        role: "tab",
        "aria-selected": isAct ? "true" : "false",
        className: isAct ? "cat-nav-btn active" : "cat-nav-btn"
      }, [
        d.shortName,
        el("small", { text: `${deptTickets.length} tickets • ${d.slaDays}-day SLA` })
      ]);
      btn.addEventListener("click", () => callbacks.onSelectCategory(d.id));
      return btn;
    });
    mount(document.getElementById("categorySidebar"), sidebarBtns);

    // Compute live department stats
    const tickets = state.analysis.enriched.filter((t) => t.predictedDepartment === activeDept.name);
    const total = tickets.length;
    const repeatCount = tickets.filter((t) => t.isRepeat).length;
    const repeatPct = total ? Math.round((repeatCount / total) * 100) : 0;
    const reopenPct = total
      ? Math.round((tickets.filter((t) => t.status === "Reopened" || t.status === "Closed - Unsatisfied").length / total) * 100)
      : 0;
    const slaPct = total ? Math.round((tickets.filter((t) => t.slaBreached).length / total) * 100) : 0;

    // Header
    document.getElementById("catDeptName").textContent = activeDept.name;
    document.getElementById("catTitle").textContent = activeDept.category;
    document.getElementById("catSlaBadge").textContent = `SLA Norm: ${activeDept.slaDays} Days`;
    document.getElementById("catRepeatBadge").textContent = `Repeat Rate: ${repeatPct}%`;

    // Sub-Option A: Topic Overview & Hotspots
    const distCounts = new Map();
    for (const t of tickets) distCounts.set(t.district, (distCounts.get(t.district) || 0) + 1);
    const hotspotRows = Array.from(distCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([dist, cnt]) => {
        const share = total ? Math.round((cnt / total) * 100) : 0;
        return el("div", { className: "dept-item" }, [
          el("div", { className: "dept-top" }, [
            el("strong", { text: dist }),
            el("span", { className: "muted-text", text: `${cnt} tickets (${share}% of dept load)` })
          ]),
          createProgressRow(`${dist} share`, share, "slate")
        ]);
      });

    mount(document.getElementById("catOverviewBody"), [
      el("div", { className: "detail-grid" }, [
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Department Volume" }), el("strong", { text: `${total} grievances` })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Repeat Rate" }), el("strong", { className: "val-amber", text: `${repeatPct}%` })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Reopened / Unsat" }), el("strong", { className: "val-red", text: `${reopenPct}%` })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "SLA Breach Rate" }), el("strong", { text: `${slaPct}%` })])
      ]),
      el("div", { className: "callout-blue" }, [
        el("strong", { text: "Primary Systemic Root Cause: " }),
        activeDept.rootCause
      ]),
      el("div", { className: "dept-list" }, hotspotRows.length ? hotspotRows : [el("p", { className: "muted-text", text: "No active district hotspots." })])
    ]);

    // Sub-Option B: Sub-Issues & Failure Modes
    const subIssueCards = playbook.subIssues.map((sub) =>
      el("article", { className: "dept-item" }, [
        el("div", { className: "dept-top" }, [
          el("strong", { text: sub.title }),
          createPill(`${sub.sharePct}% of repeats`, "skin")
        ]),
        createProgressRow(sub.title, sub.sharePct, "amber"),
        el("p", { className: "muted-text", text: `Failure Mode: ${sub.failureMode}` }),
        el("div", { className: "callout-green" }, [
          el("strong", { text: "Targeted Fix: " }),
          sub.fix
        ])
      ])
    );
    mount(document.getElementById("catSubIssuesBody"), el("div", { className: "stack-sm" }, subIssueCards));

    // Sub-Option C: SLA Rules & Preventive SOP
    mount(document.getElementById("catSopBody"), [
      el("div", { className: "detail-grid" }, [
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Service Standard" }), el("strong", { text: activeDept.serviceStandard })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Nodal Officer Role" }), el("strong", { text: playbook.nodalOfficer })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Escalation Ladder" }), el("strong", { text: playbook.escalationPath })]),
        el("div", { className: "detail-tile" }, [el("span", { className: "tile-label", text: "Guardrail Policy" }), el("strong", { className: "val-green", text: "Advisory Only (No Auto-Penalty)" })])
      ]),
      el("div", { className: "callout-green" }, [
        el("h3", { text: "Standard Operating Procedure (SOP) to Prevent Repeat Complaints" }),
        el("ol", {}, playbook.sopSteps.map((s) => el("li", { text: s })))
      ]),
      el("div", { className: "callout-blue" }, [
        el("strong", { text: "Bilingual NLP Signal Keywords Monitored: " }),
        activeDept.keywords.slice(0, 12).join(", ")
      ])
    ]);

    // Sub-Option D: Category Tickets & Quick File Shortcut
    const quickFileBtn = el("button", { type: "button", className: "btn-primary", text: `Open AI Triage Pre-filled for ${activeDept.shortName}` });
    quickFileBtn.addEventListener("click", () => callbacks.onQuickFileCategory(activeDept.id, playbook.quickSample));

    const ticketRows = tickets.slice(0, 10).map((t) =>
      el("tr", {}, [
        el("td", {}, [el("code", { text: t.ticketId })]),
        el("td", { text: `${t.district} • ${t.ward}` }),
        el("td", {}, [createPill(t.status, t.isRepeat ? "red" : "slate")]),
        el("td", { text: t.cleanText })
      ])
    );

    mount(document.getElementById("catTicketsBody"), [
      el("div", { className: "panel-footer-row" }, [
        el("span", { className: "muted-text", text: `Showing ${Math.min(10, tickets.length)} of ${tickets.length} de-identified complaints` }),
        quickFileBtn
      ]),
      el("div", { className: "table-wrap" }, [
        el("table", { className: "data-table" }, [
          el("caption", { className: "sr-only", text: `De-identified tickets for ${activeDept.name}` }),
          el("thead", {}, [
            el("tr", {}, [
              el("th", { scope: "col", text: "Ticket ID" }),
              el("th", { scope: "col", text: "Location" }),
              el("th", { scope: "col", text: "Status" }),
              el("th", { scope: "col", text: "De-identified Text" })
            ])
          ]),
          el("tbody", {}, ticketRows.length ? ticketRows : [createEmptyRow(4, "No tickets in this category.")])
        ])
      ])
    ]);
  }

  /* =========================================================================
     6. PAGE 5: MP 8-12 WEEK PILOT ROADMAP & LIVE SCORECARD
     ========================================================================= */
  function renderPilotAndScorecard(state) {
    const phases = [
      {
        phase: "Weeks 1–3",
        title: "Historical Data Calibration",
        scope: "1 Line Department (PHE) across 3–5 MP Districts",
        deliverables: [
          "Validate bilingual Hindi/Hinglish/English taxonomy Classification F1 >= 0.90.",
          "Audit 7-category PII redaction on de-identified CM Helpline 181 archives.",
          "Establish district & ward baseline repeat-complaint and premature-closure rates."
        ]
      },
      {
        phase: "Weeks 4–8",
        title: "Shadow-Mode Control Room Trial",
        scope: "Parallel execution alongside existing 181 workflows (Zero disruption)",
        deliverables: [
          "Deliver weekly explainable root-cause briefs to District Nodal Officers.",
          "Collect human-in-the-loop Root-Cause Review Acceptance scores.",
          "Tune 7-day rolling surge alert thresholds to eliminate false alarms."
        ]
      },
      {
        phase: "Weeks 9–12",
        title: "Preventive Loop & Impact Audit",
        scope: "Targeted ward interventions on top recurring failure hotspots",
        deliverables: [
          "Track Action Closure Rate across accepted preventive interventions.",
          "Measure 30-day repeat complaint reduction in treated vs control wards.",
          "Publish SHA-256 governance audit report for state-wide scaling approval."
        ]
      }
    ];

    mount(
      document.getElementById("pilotPhaseGrid"),
      phases.map((p) =>
        el("article", { className: "cluster-card" }, [
          el("div", { className: "panel-head" }, [
            el("strong", { text: p.title }),
            createPill(p.phase, "skin")
          ]),
          el("p", { className: "muted-text", text: `Scope: ${p.scope}` }),
          el("div", { className: "callout-green" }, [
            el("ol", {}, p.deliverables.map((d) => el("li", { text: d })))
          ])
        ])
      )
    );

    // Live Success Measures Scorecard
    const m = state.analysis.metrics;
    const reviews = Object.values(state.officerFeedback);
    const accepted = reviews.filter((r) => r.decision === "Accepted Root Cause").length;
    const closed = reviews.filter((r) => r.status === "Action Closed - Verified").length;
    const accPct = reviews.length ? Math.round((accepted / reviews.length) * 100) : 0;
    const clsPct = accepted ? Math.round((closed / accepted) * 100) : 0;

    const cards = [
      { title: "1. Bilingual Classification F1", pct: Math.round(m.classificationF1 * 100), note: `Live weighted F1 = ${m.classificationF1.toFixed(3)} across Hindi, Hinglish & English.`, variant: "slate" },
      { title: "2. Repeat Complaint Rate (Lower is Better)", pct: Math.round(m.repeatComplaintRate), note: `Currently ${m.repeatComplaintRate}% across ${m.totalTickets} tickets; pilot targets >= 25% reduction.`, variant: "red" },
      { title: "3. Root-Cause Review Acceptance", pct: accPct, note: `${accepted} of ${reviews.length} reviewed clusters validated by Nodal Officers.`, variant: "slate" },
      { title: "4. Preventive Action Closure Rate", pct: clsPct, note: `${closed} of ${accepted} accepted preventive playbooks verified closed on ground.`, variant: "amber" }
    ];

    mount(
      document.getElementById("scorecardGrid"),
      cards.map((c) =>
        el("article", { className: "dept-item" }, [
          el("div", { className: "dept-top" }, [el("strong", { text: c.title }), createPill(`${c.pct}%`, c.variant === "red" ? "red" : "skin")]),
          createProgressRow(c.title, c.pct, c.variant),
          el("p", { className: "muted-text", text: c.note })
        ])
      )
    );
  }

  /* =========================================================================
     7. PAGE 6: SECURITY & TAMPER-EVIDENT AUDIT CENTER
     ========================================================================= */
  function renderSecurityCenter(state) {
    document.getElementById("secPiiCount").textContent = `${state.totalPiiMasked} masked`;
    document.getElementById("secBlockedCount").textContent = `${state.totalBlocked} blocked`;
    document.getElementById("secChainStatus").textContent = `Intact (${state.auditChain.length} entries)`;

    const recentAudit = [...state.auditChain].reverse().slice(0, 18);
    const auditRows = recentAudit.map((r) =>
      el("tr", {}, [
        el("td", {}, [el("code", { text: r.time })]),
        el("td", {}, [el("strong", { text: r.module })]),
        el("td", { text: r.event }),
        el("td", {}, [createPill(r.status, r.status.startsWith("BLOCK") ? "red" : "green")]),
        el("td", {}, [el("code", { text: r.hash })])
      ])
    );
    mount(document.getElementById("auditTableBody"), auditRows.length ? auditRows : [createEmptyRow(5, "Audit chain initializing...")]);

    const piiSamples = state.analysis.enriched.filter((t) => t.piiCount > 0).slice(0, 12);
    const piiRows = piiSamples.map((t) =>
      el("tr", {}, [
        el("td", {}, [el("code", { text: t.ticketId })]),
        el("td", { text: t.district }),
        el("td", {}, [createPill(t.piiTypes.join(", "), "green")]),
        el("td", { text: t.cleanText })
      ])
    );
    mount(document.getElementById("piiProofBody"), piiRows.length ? piiRows : [createEmptyRow(4, "No PII entities detected in active dataset.")]);
  }

  const SevaPages = {
    CATEGORY_PLAYBOOKS,
    renderKPIs,
    applyMapIframe,
    renderCommandOverview,
    renderStateHotspots,
    renderAlertsAndQuality,
    renderClustersPage,
    renderTicketExplorer,
    renderCategoryDirectory,
    renderPilotAndScorecard,
    renderSecurityCenter
  };

  if (typeof root !== "undefined") {
    root.SevaPages = SevaPages;
  }
})(typeof window !== "undefined" ? window : globalThis);
<script src="js/ambulance.js" defer></script>
