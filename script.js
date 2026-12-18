/* =========================================================
   Dhanyasri Manne — Portfolio interactions
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };
  const LINKS = {
    email: "Mannedhanyasri@gmail.com",
    phone: "+919884068889",
    github: "https://github.com/Dhanyasri-Manne",
    linkedin: "https://www.linkedin.com/in/dhanyasri-manne-814280247",
    resume: "assets/Dhanyasri-Manne-Resume.pdf",
  };

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const saved = store.get("dm-theme");
  if (saved) root.dataset.theme = saved;
  const toggleTheme = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("dm-theme", root.dataset.theme);
    toast(`theme → ${root.dataset.theme}`);
  };
  $("#theme-btn").addEventListener("click", toggleTheme);

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* ---------- Boot sequence ---------- */
  const boot = $("#boot");
  let seenBoot = false;
  try { seenBoot = sessionStorage.getItem("dm-boot") === "1"; } catch {}
  const finishBoot = () => {
    if (boot.classList.contains("done")) return;
    boot.classList.add("done");
    try { sessionStorage.setItem("dm-boot", "1"); } catch {}
    startHero();
  };
  if (reduce || seenBoot) {
    boot.classList.add("done");
    queueMicrotask(startHero); // run after the rest of this script has initialised
  } else {
    const lines = [
      ["[ boot ] initializing dhanyasri.portfolio v2.0", ""],
      ["[  ok  ] mounting /experience ............ 2+ yrs", "ok"],
      ["[  ok  ] loading python, react.js, rest-apis", "ok"],
      ["[  ok  ] connecting rag-pipeline (langchain + faiss)", "ok"],
      ["[  ok  ] starting containers: docker · nginx · ci/cd", "ok"],
      ["[  ok  ] health check: 2,000+ incidents handled", "ok"],
      ["[ ready] welcome. ", ""],
    ];
    const log = $("#boot-log"), fill = $("#boot-fill");
    let i = 0;
    const step = () => {
      if (boot.classList.contains("done")) return;
      if (i >= lines.length) { setTimeout(finishBoot, 350); return; }
      const [txt, cls] = lines[i];
      const html = cls ? txt.replace("[  ok  ]", '[<span class="okk">  ok  </span>]') : txt;
      log.innerHTML += html + "\n";
      i++;
      fill.style.width = (i / lines.length) * 100 + "%";
      setTimeout(step, 210);
    };
    step();
    ["click", "keydown", "touchstart"].forEach((e) => boot.addEventListener(e, finishBoot, { once: true }));
    addEventListener("keydown", finishBoot, { once: true });
  }

  /* ---------- Hero: clock, greeting, typing ---------- */
  const clock = $("#clock");
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
  };
  tick(); setInterval(tick, 15000);

  const greetings = ["Hello", "வணக்கம்", "నమస్కారం", "नमस्ते"];
  let gi = 0, greetTimer;
  const greetEl = $("#greet-word");
  function setGreeting(word) {
    greetEl.classList.add("swap");
    setTimeout(() => { greetEl.textContent = word; greetEl.classList.remove("swap"); }, 250);
    $$(".locale").forEach((b) => b.classList.toggle("on", b.dataset.hello === word));
  }
  function cycleGreeting() {
    clearInterval(greetTimer);
    greetTimer = setInterval(() => { gi = (gi + 1) % greetings.length; setGreeting(greetings[gi]); }, 2600);
  }
  $$(".locale").forEach((b) => b.addEventListener("click", () => {
    gi = greetings.indexOf(b.dataset.hello);
    setGreeting(b.dataset.hello);
    cycleGreeting();
    toast(`locale → ${b.querySelector(".mono").textContent}`);
  }));

  const roles = [
    "Senior Software Engineer",
    "Python automation engineer",
    "Full-stack builder · React.js + REST APIs",
    "AI / RAG systems tinkerer",
    "Shift Lead · 2,000+ incidents handled",
    "Docker · Kubernetes · CI/CD",
  ];
  function typeLoop() {
    const el = $("#typed");
    if (reduce) { el.textContent = roles[0]; return; }
    let r = 0, c = 0, del = false;
    const go = () => {
      const word = roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; setTimeout(go, 55); }
      else if (!del) { del = true; setTimeout(go, 1700); }
      else if (c > 0) { c--; setTimeout(go, 25); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(go, 250); }
    };
    go();
  }
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    typeLoop();
    if (!reduce) cycleGreeting();
  }

  /* ---------- Photo tilt ---------- */
  const frame = $("#photo-frame");
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    frame.addEventListener("mousemove", (e) => {
      const r = frame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    frame.addEventListener("mouseleave", () => (frame.style.transform = ""));
  }

  /* ---------- Scroll progress, active nav, glow ---------- */
  const bar = $("#progress span");
  const navLinks = $$(".nav-links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    let cur = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === cur));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const glow = $("#glow");
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    addEventListener("pointermove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
  }

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  const dash = $(".dash");
  const countUp = (el) => {
    const target = +el.dataset.count;
    if (reduce) { el.textContent = target.toLocaleString("en-IN"); return; }
    const t0 = performance.now(), dur = 1600;
    const f = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  new IntersectionObserver((ents, obs) => {
    if (ents[0].isIntersecting) { dash.classList.add("live"); $$("[data-count]", dash).forEach(countUp); obs.disconnect(); }
  }, { threshold: 0.25 }).observe(dash);

  /* ---------- Demo 1: runbook search ---------- */
  // [name, short code, category, description, colour]
  const tools = [
    ["Server Upgrade", "SU", "infra", "OS & firmware upgrade workflows", "#6ef2c0"],
    ["Nutanix Prism", "NX", "infra", "Cluster, VM & capacity management", "#8ab4ff"],
    ["Nasuni", "NS", "storage", "File storage, shares & snapshots", "#ffc46b"],
    ["ServiceNow", "SN", "itsm", "Incidents, tasks & change requests", "#6ef2c0"],
    ["Splunk", "SP", "monitoring", "Logs, alerts & dashboards", "#ff9f7a"],
    ["VMware vSphere", "VS", "infra", "VM inventory & migration", "#8ab4ff"],
    ["Storage Capacity Report", "SC", "storage", "Usage trends per array", "#ffc46b"],
    ["Backup & Restore", "BR", "storage", "Backup job status & restores", "#ffc46b"],
    ["Patch Management", "PM", "infra", "Patch windows & compliance", "#6ef2c0"],
    ["Runbooks", "RB", "docs", "Step-by-step SOPs for the team", "#c4a7ff"],
    ["Jira", "JR", "itsm", "Sprint boards & team tasks", "#8ab4ff"],
    ["CI/CD Pipelines", "CI", "devops", "Build & deploy status", "#c4a7ff"],
  ];
  const cats = ["all", "infra", "storage", "itsm", "monitoring", "devops", "docs"];
  let cat = "all";
  const rbIn = $("#rb-search"), rbOut = $("#rb-results"), rbTime = $("#rb-time"), rbCats = $("#rb-cats");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hl = (s, q) => { const i = q ? s.toLowerCase().indexOf(q) : -1; return i < 0 ? esc(s) : esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + q.length)) + "</mark>" + esc(s.slice(i + q.length)); };
  rbCats.innerHTML = cats.map((c) => `<button data-c="${c}" class="${c === cat ? "on" : ""}">${c}</button>`).join("");
  rbCats.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    cat = b.dataset.c;
    $$("button", rbCats).forEach((x) => x.classList.toggle("on", x === b));
    renderRB();
  });
  function renderRB() {
    const q = rbIn.value.trim().toLowerCase();
    const t0 = performance.now();
    const res = tools.filter(([n, , c, d]) => (cat === "all" || c === cat) && (!q || n.toLowerCase().includes(q) || d.toLowerCase().includes(q) || c.includes(q)));
    const shown = res.slice(0, 6);
    rbOut.innerHTML = shown.map(([n, code, c, d, col], i) =>
      `<button class="tool" style="--c:${col};animation-delay:${i * 40}ms" data-n="${esc(n)}"><span class="tool-ic mono">${code}</span><span class="tool-txt"><b>${hl(n, q)}</b><small>${hl(d, q)}</small></span><span class="tool-cat mono">${c}</span></button>`
    ).join("") || `<div class="tool-empty mono">no tool matches “${esc(q)}” — request raised 😉</div>`;
    rbTime.textContent = `${res.length} tool${res.length === 1 ? "" : "s"} found · ${(performance.now() - t0 + 0.4).toFixed(1)}ms`;
  }
  rbOut.addEventListener("click", (e) => { const t = e.target.closest(".tool"); if (t) toast(`launching ${t.dataset.n}… (demo)`); });
  rbIn.addEventListener("input", renderRB);
  renderRB();

  /* ---------- Demo 2: VMScalar ---------- */
  const vms = [
    { n: "vm-app-01", cpu: 88, mem: 76, disk: 61 },
    { n: "vm-db-02", cpu: 34, mem: 91, disk: 72 },
    { n: "vm-web-03", cpu: 12, mem: 18, disk: 22 },
    { n: "vm-batch-04", cpu: 67, mem: 44, disk: 83 },
  ];
  const grid = $("#vm-grid");
  const cls = (v) => (v > 80 ? "hot" : v > 60 ? "warm" : "");
  const status = (vm) => Math.max(vm.cpu, vm.mem, vm.disk) > 80 ? '<span class="st" style="color:var(--err)">● over</span>' : Math.max(vm.cpu, vm.mem, vm.disk) < 25 ? '<span class="st" style="color:var(--warn)">● idle</span>' : '<span class="st ok">● optimal</span>';
  function renderVM() {
    grid.innerHTML = vms.map((vm) => `<div class="vm"><div class="vm-name"><span>${vm.n}</span>${status(vm)}</div>${["cpu", "mem", "disk"].map((k) => `<div class="meter"><span>${k}</span><div class="track"><div class="fill ${cls(vm[k])}" style="width:${vm[k]}%"></div></div><span class="val">${vm[k]}%</span></div>`).join("")}</div>`).join("");
  }
  renderVM();
  let scaled = false;
  const jitter = setInterval(() => {
    if (document.hidden) return;
    vms.forEach((vm) => ["cpu", "mem", "disk"].forEach((k) => {
      const base = scaled ? 55 : vm[k];
      vm[k] = Math.max(5, Math.min(97, Math.round(base + (Math.random() - 0.5) * 6)));
    }));
    renderVM();
  }, 2200);
  $("#vm-scale").addEventListener("click", (e) => {
    scaled = !scaled;
    if (scaled) vms.forEach((vm) => ["cpu", "mem", "disk"].forEach((k) => (vm[k] = 45 + Math.round(Math.random() * 20))));
    else { vms[0].cpu = 88; vms[1].mem = 91; vms[2].cpu = 12; vms[3].disk = 83; }
    renderVM();
    e.currentTarget.textContent = scaled ? "↺ reset cluster" : "▶ run auto-scale";
    if (scaled) toast("auto-scale complete · resources right-sized");
  });

  /* ---------- Demo 3: RAG ---------- */
  // Each prompt has a hallucinated answer (RAG off) and a grounded one (RAG on). Illustrative content.
  const prompts = [
    {
      q: "What's the snapshot retention period for our file shares?",
      off: { a: "Snapshots are retained for <b>365 days</b> by default, as defined in policy <b>STR-2019-07</b>.", tags: [["bad", "⚠ hallucinated"], ["bad", "policy doesn't exist"]] },
      on: { a: "Per the <b>Storage Backup SOP §4.2</b>, daily snapshots are kept for <b>30 days</b> and weekly copies for <b>90 days</b>.", tags: [["src", "📄 storage-backup-sop.pdf · p.4"], ["good", "✓ grounded"]] },
    },
    {
      q: "How do I upgrade firmware on a cluster node?",
      off: { a: "Just run <code>cluster --force-upgrade --all</code>. It's safe on production, no maintenance window needed.", tags: [["bad", "⚠ invented command"], ["bad", "risky advice"]] },
      on: { a: "Follow the <b>Server Upgrade runbook</b>: run pre-checks → put the node in maintenance mode → upgrade from the management console → post-validation, one node at a time.", tags: [["src", "📄 server-upgrade-runbook.md"], ["good", "✓ grounded"]] },
    },
    {
      q: "Who won the 2031 Cricket World Cup?",
      off: { a: "India won the 2031 World Cup, beating Australia by 7 wickets in the final! 🏆", tags: [["bad", "⚠ fabricated event"]] },
      on: { a: "I couldn't find that in my knowledge base, so I won't guess. Try asking about our infra, storage or runbooks.", tags: [["good", "✓ no source → no guess"]] },
    },
  ];
  const chatLog = $("#chat-log"), chatIn = $("#chat-in"), ragSw = $("#rag-switch");
  let ragOn = true, busy = false, chatTimers = [];
  const wait = (ms) => new Promise((r) => chatTimers.push(setTimeout(r, reduce ? 0 : ms)));
  const addMsg = (cls, html) => { const d = document.createElement("div"); d.className = "msg " + cls; d.innerHTML = html; chatLog.appendChild(d); chatLog.scrollTop = chatLog.scrollHeight; return d; };
  $("#chat-sugg").innerHTML = prompts.map((p, i) => `<button data-i="${i}">${esc(p.q)}</button>`).join("");
  async function ask(text) {
    if (busy || !text.trim()) return;
    busy = true; $("#chat-form button").disabled = true;
    addMsg("user", esc(text));
    const p = prompts.find((x) => x.q.toLowerCase() === text.trim().toLowerCase());
    const res = p ? (ragOn ? p.on : p.off) : ragOn
      ? { a: "I searched the knowledge base but found nothing relevant to that, so I'd rather not guess. 🙂", tags: [["good", "✓ no source → no guess"]] }
      : { a: "Great question! The answer is definitely <b>yes</b>. That's been fully supported since version 9.1.", tags: [["bad", "⚠ hallucinated"], ["bad", "no source"]] };
    if (ragOn) {
      const s = addMsg("steps", "");
      for (const step of ["embedding query…", "FAISS semantic search · top-3 chunks", "injecting context into prompt"]) {
        await wait(420);
        s.innerHTML += `<div><span class="ok">✓</span> ${step}</div>`;
        chatLog.scrollTop = chatLog.scrollHeight;
      }
    }
    const t = addMsg("bot", `<span class="typing"><i></i><i></i><i></i></span>`);
    await wait(900);
    t.classList.add(ragOn ? "good" : "bad");
    t.innerHTML = `${res.a}<div class="note">${res.tags.map(([c, l]) => `<span class="pill ${c}">${l}</span>`).join("")}</div>`;
    chatLog.scrollTop = chatLog.scrollHeight;
    busy = false; $("#chat-form button").disabled = false;
  }
  $("#chat-sugg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(prompts[+b.dataset.i].q); });
  $("#chat-form").addEventListener("submit", (e) => { e.preventDefault(); const v = chatIn.value; chatIn.value = ""; ask(v); });
  ragSw.addEventListener("click", () => {
    ragOn = !ragOn;
    ragSw.setAttribute("aria-pressed", ragOn);
    $("#rag-state").textContent = ragOn ? "ON" : "OFF";
    $("#chat-mode").textContent = ragOn ? "GPT + LangChain + FAISS knowledge base" : "plain GPT · no retrieval";
    addMsg("steps", ragOn ? '<span class="ok">● RAG enabled</span> answers are grounded in internal docs' : '<span style="color:var(--err)">● RAG disabled</span> the model answers from memory alone');
    toast(ragOn ? "RAG on · +20% accuracy" : "RAG off · watch it hallucinate");
  });
  addMsg("bot", "Hi! 👋 I'm an ops assistant. Ask me something, then switch <b>RAG</b> off and ask again to see the difference.");
  new IntersectionObserver(async (e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect();
    await ask(prompts[0].q);
  }, { threshold: 0.5 }).observe(chatLog);

  /* ---------- Stack + trace ---------- */
  const W = {
    sse: "Senior Software Engineer I · John Deere",
    get: "Graduate Engineer Trainee · John Deere",
    portal: "Server Storage Team Portal",
    vms: "VM Efficiency Analyzer (VMScalar)",
    rag: "LLM Hallucination Reduction using RAG",
  };
  const stack = {
    "Languages": { "Python": [[W.sse, "Full-stack features, automation tools & microservices (−35% ops overhead)"], [W.get, "VM resource-efficiency automation on Nutanix (−40% manual effort)"], [W.vms, "Python-driven suite auditing vSphere utilization"]], "SQL": [], "JavaScript": [[W.sse, "Full-stack features with React.js for GSSO Central"]] },
    "Frontend": { "React.js": [[W.sse, "Full-stack features for GSSO Central developer portal"]], "HTML5": [["This portfolio", "Hand-built, zero frameworks"]], "CSS3": [["This portfolio", "Hand-built, zero frameworks"]] },
    "Backend": { "REST APIs": [[W.sse, "Full-stack features with Okta-based authentication"], [W.vms, "Real-time CPU, memory and disk dashboards"]], "Data Structures & Algorithms": [] },
    "Databases": { "PostgreSQL": [], "MySQL": [] },
    "AI/ML": { "RAG": [[W.rag, "RAG pipeline boosting domain accuracy by 20%"]], "LangChain": [[W.rag, "Pipeline orchestration"]], "FAISS": [[W.rag, "Semantic vector search"]], "Prompt Engineering": [[W.rag, "Prompt engineering + context injection"]], "LLMs": [[W.rag, "Suppressing hallucinations in GPT-based outputs"], [W.sse, "AI-powered incident & task summarization"]] },
    "DevOps & Cloud": { "AWS": [["AWS Certified Cloud Practitioner", "May 2026"]], "Docker": [[W.sse, "CaaS deployment with Docker & Kubernetes"], [W.portal, "Containerized delivery"]], "Nginx": [[W.portal, "Containerized delivery via Docker + Nginx"]], "CI/CD": [[W.sse, "GitHub CI/CD pipelines for build, integration & deploy"], [W.portal, "Automated CI/CD pipelines"]], "CaaS": [[W.sse, "Application deployment through CaaS"]] },
    "Infrastructure": { "VMware vSphere": [[W.vms, "Audited VM utilization across vSphere"]], "Nutanix": [[W.get, "Platform administration (+20% utilization)"], ["Nutanix Certified Associate 6", "October 2025"]], "VM Migration": [[W.get, "VM migration activities, +20% infra utilization"]] },
    "Tools": { "Git": [[W.sse, "Version control across full-stack work"]], "GitHub": [[W.sse, "GitHub CI/CD pipelines"]], "Jira": [], "ServiceNow": [[W.get, "Incident monitoring & resolution (−25% MTTR)"], [W.sse, "Coordinating 800+ tasks & 2,000+ incidents as Shift Lead"]], "Splunk": [[W.get, "Production monitoring & troubleshooting (−25% MTTR)"]] },
  };
  const groups = $("#stack-groups");
  groups.innerHTML = Object.entries(stack).map(([g, skills]) =>
    `<div class="sg"><span class="sg-key">${g.toLowerCase().replace(/ & /g, "_").replace(/\//g, "_").replace(/ /g, "_")}</span><div class="sg-vals">${Object.keys(skills).map((s) => `<button class="skill" data-g="${esc(g)}" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`
  ).join("");
  groups.addEventListener("click", (e) => {
    const b = e.target.closest(".skill");
    if (!b) return;
    $$(".skill", groups).forEach((x) => x.classList.toggle("sel", x === b));
    const uses = stack[b.dataset.g][b.dataset.s];
    $("#trace-skill").textContent = `"${b.dataset.s}"`;
    $("#trace-body").classList.remove("dim");
    $("#trace-body").innerHTML = uses.length
      ? uses.map(([w, d], i) => `<div class="trace-item" style="animation-delay:${i * 80}ms"><b>${esc(w)}</b>${esc(d)}</div>`).join("")
      : `<div class="trace-item"><b>Core toolkit · ${esc(b.dataset.g)}</b>Part of my everyday engineering skill set — happy to talk through it.</div>`;
  });
  const first = $('.skill[data-s="Python"]', groups);
  if (first) first.click();

  /* ---------- Terminal ---------- */
  const out = $("#term-out"), tin = $("#term-in"), tbody = $("#term-body");
  const A = (t) => `<span class="t-acc">${t}</span>`, B = (t) => `<span class="t-acc2">${t}</span>`, Wn = (t) => `<span class="t-warn">${t}</span>`, D = (t) => `<span class="t-dim">${t}</span>`;
  const cmds = {
    help: () => [
      `${A("available commands")}`,
      `  ${B("whoami")}        who I am`,
      `  ${B("about")}         summary`,
      `  ${B("experience")}    work history`,
      `  ${B("projects")}      things I've shipped`,
      `  ${B("skills")}        tech stack`,
      `  ${B("education")}     degree`,
      `  ${B("certs")}         certifications`,
      `  ${B("languages")}     languages I speak`,
      `  ${B("interests")}     life outside work`,
      `  ${B("contact")}       reach me`,
      `  ${B("resume")}        download resume.pdf`,
      `  ${B("social")}        github + linkedin`,
      `  ${B("theme")}         toggle light/dark`,
      `  ${B("clear")}         clear screen`,
      D("  psst… there may be a hidden sudo command."),
    ].join("\n"),
    whoami: () => `${A("Dhanyasri Manne")}\nSenior Software Engineer I @ John Deere · Pune, Maharashtra\n${D("2+ yrs · python · full-stack · AI/RAG · devops · infra")}`,
    about: () => "Creative problem-solver and collaborative Software Engineer with 2+ years of experience transforming complex technical challenges into elegant, scalable solutions. Combines strong programmatic thinking with a passion for team-driven development, delivering Python-powered automation, full-stack applications, and AI-integrated systems that generate measurable business impact.",
    experience: () => [
      `${Wn("7e2a9f1")} ${A("(HEAD → main, v2.0)")} Senior Software Engineer I @ John Deere ${D("Jul 2025 – Present")}`,
      "  + GSSO Central developer portal — Python, React.js, REST APIs, Okta auth, AI summarization",
      "  + CaaS deploys with Docker & Kubernetes via GitHub CI/CD",
      "  + automation & microservices → −35% ops overhead for a 50+ member org",
      "  + Shift Lead: 800+ tasks, 2,000+ incidents",
      `${Wn("4c81d0b")} ${Wn("(merge)")} promoted to Shift Lead within 8 months`,
      `${Wn("19b3e6a")} ${B("(v1.0)")} Graduate Engineer Trainee @ John Deere ${D("Jul 2024 – Jul 2025")}`,
      "  + Python automation on Nutanix → −40% manual validation",
      "  + Nutanix admin & VM migration → +20% infra utilization",
      "  + ServiceNow & Splunk → −25% mean resolution time",
    ].join("\n"),
    projects: () => [
      `${A("●")} ${B("server-storage-portal")}   ${D("Feb–Apr 2026")}  full-stack runbook portal · −30% search time · docker/nginx/ci-cd`,
      `${A("●")} ${B("vmscalar")}                ${D("Jul 2024–Jul 2025")}  vSphere VM audit suite · −40% manual monitoring · −30% update turnaround`,
      `${A("●")} ${B("llm-rag-guard")}           ${D("Jan–Apr 2024")}  RAG with LangChain + FAISS · +20% domain accuracy`,
      D("scroll to #projects to play with live demos"),
    ].join("\n"),
    skills: () => Object.entries(stack).map(([g, s]) => `${B(g.padEnd(15))} ${Object.keys(s).join(", ")}`).join("\n"),
    education: () => `${A("B.Tech, Information Technology")} ${D("Jun 2020 – May 2024")}\nAnna University – Madras Institute of Technology, Chennai, Tamil Nadu\nCGPA: 8.5 / 10.0`,
    certs: () => `${A("✓")} AWS Certified Cloud Practitioner ${D("(May 2026)")}\n${A("✓")} Nutanix Certified Associate 6 ${D("(October 2025)")}`,
    languages: () => `${B("en")}  English   Hello\n${B("ta")}  Tamil     வணக்கம்\n${B("te")}  Telugu    నమస్కారం\n${B("hi")}  Hindi     नमस्ते`,
    interests: () => [
      D("USER       PID  STAT  COMMAND"),
      `dhanyasri  101  ${A("R")}     dancing`,
      `dhanyasri  102  ${A("R")}     sketching`,
      `dhanyasri  103  ${A("R")}     listening --podcasts`,
      `dhanyasri  104  ${A("R")}     watching --movies`,
      `dhanyasri  105  ${A("R")}     reading --books`,
    ].join("\n"),
    contact: () => `email     <a href="mailto:${LINKS.email}">${LINKS.email}</a>\nphone     <a href="tel:${LINKS.phone}">${LINKS.phone}</a>\nlocation  Pune, Maharashtra`,
    social: () => `github    <a href="${LINKS.github}" target="_blank" rel="noopener">${LINKS.github}</a>\nlinkedin  <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${LINKS.linkedin}</a>`,
    resume: () => { const a = document.createElement("a"); a.href = LINKS.resume; a.download = ""; a.click(); return `${A("↓")} downloading resume.pdf…`; },
    theme: () => { toggleTheme(); return `theme set to ${root.dataset.theme}`; },
    ls: () => `${B("experience/")}  ${B("projects/")}  ${B("skills/")}  ${B("interests/")}  resume.pdf  contact.txt`,
    pwd: () => "/home/dhanyasri",
    date: () => new Date().toString(),
    echo: (args) => esc(args.join(" ")),
    clear: () => { out.innerHTML = ""; return null; },
    sudo: (args) => {
      const a = args.join(" ");
      if (/hire/.test(a)) { confetti(); return `${A("[sudo] access granted ✓")}\nExcellent decision. Opening a channel to Dhanyasri…\n→ <a href="mailto:${LINKS.email}?subject=${encodeURIComponent("Let's talk — opportunity for you")}">${LINKS.email}</a>`; }
      return `<span class="t-err">dhanyasri is not in the sudoers file.</span> ${D("try: sudo hire-dhanyasri")}`;
    },
    exit: () => "nice try — there's no leaving a good portfolio 🙂",
  };
  cmds["cat"] = (args) => (args[0] || "").includes("contact") ? cmds.contact() : (args[0] || "").includes("resume") ? cmds.resume() : D(`cat: ${esc(args[0] || "")}: try 'ls'`);
  cmds["hire"] = () => cmds.sudo(["hire"]);
  const hist = []; let hi = 0;
  function print(html) { const d = document.createElement("div"); d.innerHTML = html; out.appendChild(d); tbody.scrollTop = tbody.scrollHeight; }
  function run(line) {
    const raw = line.trim();
    print(`<span class="prompt">dhanyasri@portfolio<span class="dim">:</span><span class="acc2">~</span><span class="dim">$</span></span> ${esc(raw)}`);
    if (!raw) return;
    hist.push(raw); hi = hist.length;
    const [c, ...args] = raw.split(/\s+/);
    const fn = cmds[c.toLowerCase()];
    const res = fn ? fn(args) : `<span class="t-err">command not found:</span> ${esc(c)} ${D("— type 'help'")}`;
    if (res !== null) print(res);
    tbody.scrollTop = tbody.scrollHeight;
  }
  tin.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { run(tin.value); tin.value = ""; }
    else if (e.key === "ArrowUp") { if (hi > 0) tin.value = hist[--hi]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); tin.value = hist[hi] || ""; e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(cmds).filter((k) => k.startsWith(tin.value.trim()));
      if (m.length === 1) tin.value = m[0] + " ";
      else if (m.length > 1) print(D(m.join("  ")));
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.innerHTML = ""; }
  });
  tbody.addEventListener("click", () => { if (!getSelection().toString()) tin.focus({ preventScroll: true }); });
  const sugg = ["help", "whoami", "experience", "projects", "skills", "interests", "languages", "contact", "sudo hire-dhanyasri"];
  $("#term-sugg").innerHTML = sugg.map((s) => `<button>${s}</button>`).join("");
  $("#term-sugg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { run(b.textContent); tin.focus({ preventScroll: true }); } });
  print(`${A("Welcome to dhanyasri.sh")} ${D("— last login: today on ttys001")}\nType ${B("help")} to see available commands, or tap a suggestion below.\n`);

  /* ---------- Command palette ---------- */
  const pal = $("#palette"), pin = $("#palette-in"), plist = $("#palette-list");
  const go = (id) => () => $(id).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  const actions = [
    ["Go to · Home", "section", go("#top")],
    ["Go to · Impact metrics", "section", go("#metrics")],
    ["Go to · Experience", "section", go("#experience")],
    ["Go to · Projects", "section", go("#projects")],
    ["Go to · Tech stack & certifications", "section", go("#stack")],
    ["Go to · Interactive shell", "section", () => { go("#shell")(); setTimeout(() => tin.focus({ preventScroll: true }), 500); }],
    ["Go to · Off-duty & languages", "section", go("#offduty")],
    ["Go to · Contact", "section", go("#contact")],
    ["Open 30-second recruiter view", "action", () => openTLDR()],
    ["Download resume (PDF)", "action", () => cmds.resume()],
    ["Copy email address", "action", () => copyEmail()],
    ["Toggle light / dark theme", "action", toggleTheme],
    ["Open GitHub profile", "link", () => open(LINKS.github, "_blank", "noopener")],
    ["Open LinkedIn profile", "link", () => open(LINKS.linkedin, "_blank", "noopener")],
    ["sudo hire-dhanyasri", "easter egg", () => { go("#shell")(); setTimeout(() => run("sudo hire-dhanyasri"), 500); }],
  ];
  let filtered = actions, sel = 0;
  function renderPal() {
    const q = pin.value.toLowerCase();
    filtered = actions.filter(([n]) => n.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, filtered.length - 1));
    plist.innerHTML = filtered.map(([n, t], i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}"><span>${n}</span><span>${t}</span></li>`).join("") || `<li><span>no matches</span><span></span></li>`;
  }
  function openPal() { pal.hidden = false; pin.value = ""; sel = 0; renderPal(); setTimeout(() => pin.focus(), 10); }
  function closePal() { pal.hidden = true; }
  function exec(i) { const a = filtered[i]; if (!a) return; closePal(); a[2](); }
  $("#palette-btn").addEventListener("click", openPal);
  pin.addEventListener("input", () => { sel = 0; renderPal(); });
  pin.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { sel = (sel + 1) % filtered.length; renderPal(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = (sel - 1 + filtered.length) % filtered.length; renderPal(); e.preventDefault(); }
    else if (e.key === "Enter") exec(sel);
  });
  plist.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) exec(+li.dataset.i); });
  pal.addEventListener("click", (e) => { if (e.target === pal) closePal(); });

  /* ---------- 30s view ---------- */
  const tldr = $("#tldr");
  const openTLDR = () => { tldr.hidden = false; };
  const closeTLDR = () => { tldr.hidden = true; };
  $("#tldr-btn").addEventListener("click", openTLDR);
  $("#tldr-close").addEventListener("click", closeTLDR);
  tldr.addEventListener("click", (e) => { if (e.target === tldr) closeTLDR(); });

  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (e.key === "Escape") { closePal(); closeTLDR(); }
    else if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      const r = rbIn.getBoundingClientRect();
      if (r.top > 0 && r.bottom < innerHeight) { e.preventDefault(); rbIn.focus(); }
    }
  });

  /* ---------- Contact ---------- */
  $("#inc-no").textContent = String(Math.floor(1000000 + Math.random() * 8999999));
  $("#ticket").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `${f.get("subject")} — from ${f.get("name")}`;
    const body = `${f.get("message") || ""}\n\n— ${f.get("name")}`;
    location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("ticket routed → opening your email app");
  });
  function copyText(text, label, btn) {
    const done = () => {
      toast(`${label} copied to clipboard ✓`);
      if (btn) { btn.classList.add("copied"); setTimeout(() => btn.classList.remove("copied"), 1600); }
    };
    // fallback for plain http, older browsers or a blocked clipboard API
    const legacy = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove();
      ok ? done() : toast(text);
    };
    if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(text).then(done, legacy);
    else legacy();
  }
  const copyEmail = () => copyText(LINKS.email, "email");
  $$(".copy-btn").forEach((b) => b.addEventListener("click", () => copyText(b.dataset.copy, b.dataset.label, b)));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Confetti ---------- */
  function confetti() {
    if (reduce) return;
    const c = $("#confetti"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    const colors = ["#6ef2c0", "#8ab4ff", "#ffc46b", "#ff7a7a", "#e7eaee"];
    const ps = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2, y: innerHeight / 2, vx: (Math.random() - 0.5) * 16, vy: Math.random() * -16 - 4,
      s: 4 + Math.random() * 5, c: colors[(Math.random() * colors.length) | 0], r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
    }));
    let f = 0;
    (function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore(); });
      if (++f < 150) requestAnimationFrame(draw); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  console.log("%cdhanyasri.sh", "color:#6ef2c0;font:700 20px monospace", "\nHey there, fellow dev 👋  Like what you see? → " + LINKS.email);
})();
