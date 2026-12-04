/**
 * iOS Development Lab · Facultad de Ingeniería, UNAM
 */

const COURSES = {
  swiftui: {
    tag: "Curso 01 · Desarrollo iOS",
    tone: "swift",
    title: "Mi Primera App con SwiftUI",
    subtitle: "Taller teórico-práctico de desarrollo iOS desde cero bajo arquitectura Modelo-Vista-Controlador",
    dates: "4 al 8 de enero de 2027",
    schedule: "9:00 a 13:00 h · 20 horas totales",
    venue: "iOS Development Lab, Ciudad Universitaria (80% práctico)",
    instructor: "M. I. Aurelio Sánchez Vaca",
    about:
      "Diseñado para introducirte paso a paso al desarrollo de aplicaciones móviles para iPhone, incluso si nunca antes has programado en el ecosistema Apple. Utilizarás Xcode, el lenguaje Swift y SwiftUI para construir interfaces modernas aplicando la arquitectura Modelo-Vista-Controlador (MVC).",
    modules: [
      {
        name: "Fundamentos de Swift y Xcode",
        detail: "Uso de variables, constantes, tipos de datos, estructuras de control y funciones mediante Xcode Playgrounds."
      },
      {
        name: "Diseño de interfaces con SwiftUI",
        detail: "Construcción de vistas declarativas, contenedores (VStack, HStack, ZStack), modificadores visuales y pantallas."
      },
      {
        name: "Modelado de datos",
        detail: "Creación de estructuras (struct), protocolos (Identifiable) y colecciones para organizar información."
      },
      {
        name: "Estado y lógica de la aplicación",
        detail: "Manejo de estados, clases @Observable, botones, formularios y separación limpia de responsabilidades (MVC)."
      },
      {
        name: "Listas, navegación y proyecto final",
        detail: "Catálogos dinámicos, navegación entre pantallas y desarrollo de una app funcional con operaciones CRUD."
      }
    ],
    audience: "Estudiantes de ingeniería, bachillerato y público interesado en el desarrollo de aplicaciones móviles en iOS.",
    requisites: "No se requieren conocimientos previos de programación en Swift ni experiencia previa en Xcode.",
    equipment: "Si tienes una Mac puedes traerla; de lo contrario, se te prestará un equipo en el laboratorio durante el curso."
  },
  spritekit: {
    tag: "Curso 02 · Videojuegos 2D",
    tone: "sprite",
    title: "Desarrollo de Videojuegos en iOS con SpriteKit, Swift y SwiftUI",
    subtitle: "Programa académico intensivo · Crea tu propio videojuego 2D para iPhone desde cero",
    dates: "11 al 23 de enero de 2027",
    schedule: "15:00 a 18:00 h · 20 horas totales",
    venue: "iOS Development Lab (100% Práctico)",
    instructor: "Mtro. Germán Santos Jaimes",
    about:
      "Comprende desde cero cómo funciona un videojuego en dos dimensiones para iPhone y construye tu propio juego funcional de principio a fin. Combinarás la lógica clara de Swift, el motor gráfico SpriteKit para dar vida y físicas a personajes, y la agilidad de SwiftUI para menús y marcadores.",
    modules: [
      {
        name: "Conectar SwiftUI con SpriteKit",
        detail: "Integrar un escenario interactivo dentro de una app moderna de iOS, controlando inicio, pausa y reinicio de cada partida."
      },
      {
        name: "Dar vida a objetos en pantalla",
        detail: "Crear personajes, fondos con efecto parallax, etiquetas de texto y animaciones fluidas cuadro por cuadro mediante sprites."
      },
      {
        name: "Aplicar gravedad y colisiones reales",
        detail: "Configurar cuerpos físicos para que los objetos caigan, reboten, salten o detecten contactos al atrapar monedas o esquivar obstáculos."
      },
      {
        name: "Responder a gestos táctiles",
        detail: "Programar controles intuitivos para mover personajes al tocar la pantalla, arrastrar el dedo o disparar proyectiles."
      },
      {
        name: "Construir un videojuego completo y pulido",
        detail: "Añadir efectos de sonido, música de fondo, sistema de puntuación, conteo de vidas, guardado de récords y pantalla de Game Over."
      }
    ],
    audience: "Estudiantes de licenciatura (2.º a 6.º semestre) y alumnos de Servicio Social de la Facultad de Ingeniería, UNAM.",
    requisites: "No se requiere experiencia previa en desarrollo de videojuegos; enfoque didáctico paso a paso.",
    equipment: "Si cuentas con una Mac puedes traerla; de lo contrario, se te asignará un equipo en el laboratorio durante las sesiones."
  },
  humanai: {
    tag: "Curso 03 · Diseño e IA Ética",
    tone: "ai",
    title: "Diseño de Apps con IA Centrada en Humanos",
    subtitle: "Crea experiencias móviles inteligentes, éticas, transparentes y empáticas en el ecosistema Apple",
    dates: "25 al 29 de enero de 2027",
    schedule: "13:00 a 17:00 h · 20 horas totales",
    venue: "iOS Development Lab, Ciudad Universitaria",
    instructor: "Ing. Marduk Pérez de Lara Domínguez",
    about:
      "No toda inteligencia artificial es igual: algunas explican lo que hacen, protegen tus datos y te permiten decidir, mientras otras operan como una caja negra. Aprenderás a diseñar apps móviles que integren la IA de forma ética, intuitiva y empática, cuidando la privacidad desde el diseño.",
    modules: [
      {
        name: "Fundamentos de IA Centrada en Humanos",
        detail: "Comprender qué significa este enfoque, por qué es clave hoy en día y qué diferencia a las apps responsables."
      },
      {
        name: "Principios clave de diseño ético",
        detail: "Aplicar criterios de transparencia, privacidad, equidad, inclusión y control del usuario en soluciones móviles."
      },
      {
        name: "Herramientas inteligentes de Apple",
        detail: "Conocer las tecnologías del ecosistema Apple diseñadas para ofrecer funciones inteligentes cuidando la privacidad local."
      },
      {
        name: "Evaluación crítica de aplicaciones",
        detail: "Analizar cualquier aplicación móvil existente con una mirada crítica, ética y centrada en las necesidades reales de las personas."
      },
      {
        name: "Ideación de proyecto propio",
        detail: "Estructurar una propuesta de aplicación móvil inteligente con propósito e impacto social."
      }
    ],
    audience: "Estudiantes de bachillerato y licenciatura (nivel básico a intermedio) interesados en diseño, desarrollo de apps o tecnología con propósito.",
    requisites: "No se necesita experiencia previa en programación ni en inteligencia artificial; solo manejo básico de computadora y curiosidad.",
    equipment: "Si tienes una Mac puedes traerla. Si no, se te prestará un equipo en el laboratorio durante el curso."
  }
};

/* ==========================================================================
   1. Clip-Path Duplicate Tab Indicator (Emil Kowalski Recipe)
   ========================================================================== */

function setupClipTabs(container, onSelect) {
  if (!container) return;
  const baseRow = container.querySelector(".clip-tabs-base");
  const overlay = container.querySelector(".clip-tabs-overlay");
  if (!baseRow || !overlay) return;

  const buttons = Array.from(baseRow.querySelectorAll(".clip-tab-btn"));
  let activeIndex = Math.max(
    0,
    buttons.findIndex((btn) => btn.getAttribute("aria-selected") === "true")
  );

  function updateClip(index) {
    const target = buttons[index];
    if (!target) return;
    const totalW = baseRow.offsetWidth;
    if (totalW <= 0) return;

    const left = target.offsetLeft;
    const right = totalW - (left + target.offsetWidth);
    const leftPct = ((left / totalW) * 100).toFixed(2);
    const rightPct = (Math.max(0, right / totalW) * 100).toFixed(2);

    overlay.style.clipPath = `inset(0 ${rightPct}% 0 ${leftPct}% round 999px)`;
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      if (idx === activeIndex) return;
      activeIndex = idx;
      buttons.forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
      updateClip(idx);
      if (onSelect) onSelect(btn.dataset.tabValue, idx);
    });
  });

  const ro = new ResizeObserver(() => updateClip(activeIndex));
  ro.observe(baseRow);
  requestAnimationFrame(() => updateClip(activeIndex));
}

/* ==========================================================================
   2. Theme Toggle (Xcode Midnight Dark <-> Apple Editorial Light)
   ========================================================================== */

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  const syncAria = () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const nextLabel = current === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    btn.setAttribute("aria-label", nextLabel);
    btn.setAttribute("title", nextLabel);
  };

  syncAria();

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ios-lab-theme", next);
    } catch {
      // Storage unavailable
    }
    syncAria();
  });
}

/* ==========================================================================
   3. Interactive Swift Workbench & Live Simulator
   ========================================================================== */

const WORKBENCH_SNIPPETS = {
  swiftui: (count) => `<span class="syn-kw">import</span> <span class="syn-type">SwiftUI</span>

<span class="syn-kw">struct</span> <span class="syn-type">MiPrimeraAppView</span>: <span class="syn-type">View</span> {
  <span class="syn-kw">@State private var</span> modulos = <span class="syn-num">${count}</span>
  <span class="syn-kw">let</span> meta = <span class="syn-num">5</span>

  <span class="syn-kw">var</span> body: <span class="syn-kw">some</span> <span class="syn-type">View</span> {
    <span class="syn-type">VStack</span>(alignment: .<span class="syn-prop">leading</span>, spacing: <span class="syn-num">12</span>) {
      <span class="syn-type">Text</span>(<span class="syn-str">"Progreso SwiftUI"</span>)
      <span class="syn-type">ProgressView</span>(value: <span class="syn-type">Double</span>(modulos), total: <span class="syn-num">5</span>)
      <span class="syn-type">Button</span>(<span class="syn-str">"Completar módulo"</span>) {
        modulos = min(meta, modulos + <span class="syn-num">1</span>)
      }
    }
  }
}`,
  spritekit: (score) => `<span class="syn-kw">import</span> <span class="syn-type">SpriteKit</span>

<span class="syn-kw">final class</span> <span class="syn-type">LabGameScene</span>: <span class="syn-type">SKScene</span> {
  <span class="syn-kw">var</span> puntos = <span class="syn-num">${score}</span>

  <span class="syn-kw">override func</span> touchesBegan(_ touches: <span class="syn-type">Set</span>&lt;<span class="syn-type">UITouch</span>&gt;,
                             with event: <span class="syn-type">UIEvent</span>?) {
    <span class="syn-kw">guard let</span> pos = touches.first?.location(in: <span class="syn-kw">self</span>) <span class="syn-kw">else</span> { <span class="syn-kw">return</span> }
    <span class="syn-kw">let</span> orb = <span class="syn-type">SKShapeNode</span>(circleOfRadius: <span class="syn-num">11</span>)
    orb.position = pos
    orb.physicsBody = <span class="syn-type">SKPhysicsBody</span>(circleOfRadius: <span class="syn-num">11</span>)
    orb.physicsBody?.restitution = <span class="syn-num">0.74</span>
    addChild(orb)
  }
}`,
  humanai: (onDevice) => `<span class="syn-kw">import</span> <span class="syn-type">SwiftUI</span>

<span class="syn-kw">struct</span> <span class="syn-type">AsistenteEticoCard</span>: <span class="syn-type">View</span> {
  <span class="syn-kw">@State var</span> privacidadLocal = <span class="syn-kw">${onDevice}</span>

  <span class="syn-kw">var</span> modoEjecucion: <span class="syn-type">String</span> {
    privacidadLocal
      ? <span class="syn-str">"En tu iPhone · Sin nube"</span>
      : <span class="syn-str">"Requiere consentimiento"</span>
  }
  <span class="syn-com">// Transparencia, agencia y control humano</span>
}`
};

const WORKBENCH_META = {
  swiftui: {
    caption: "Curso 01 · 4 al 8 de enero · M. I. Aurelio Sánchez Vaca",
    accent: "#f05138"
  },
  spritekit: {
    caption: "Curso 02 · 11 al 23 de enero · Mtro. Germán Santos Jaimes",
    accent: "#0284c7"
  },
  humanai: {
    caption: "Curso 03 · 25 al 29 de enero · Ing. Marduk Pérez de Lara",
    accent: "#059669"
  }
};

function initWorkbench() {
  const tabsEl = document.getElementById("workbench-tabs");
  const codeEl = document.getElementById("workbench-code");
  const captionEl = document.getElementById("workbench-caption");
  const simScreen = document.getElementById("sim-screen");
  const overlayEl = tabsEl?.querySelector(".clip-tabs-overlay");

  if (!tabsEl || !codeEl || !simScreen) return;

  let currentMode = "swiftui";
  let swiftModules = 2;
  let spriteScore = 3;
  let aiLocal = true;

  // Render code helper
  function renderCode() {
    if (currentMode === "swiftui") {
      codeEl.innerHTML = WORKBENCH_SNIPPETS.swiftui(swiftModules);
    } else if (currentMode === "spritekit") {
      codeEl.innerHTML = WORKBENCH_SNIPPETS.spritekit(spriteScore);
    } else {
      codeEl.innerHTML = WORKBENCH_SNIPPETS.humanai(aiLocal);
    }
  }

  // SwiftUI interactive mini-app controls
  const modCountEl = document.getElementById("sim-mod-count");
  const modProgressEl = document.getElementById("sim-mod-progress");
  const btnAddMod = document.getElementById("sim-btn-inc");
  const btnResetMod = document.getElementById("sim-btn-reset");

  function syncSwiftUISim() {
    if (modCountEl) modCountEl.textContent = `${swiftModules} / 5`;
    if (modProgressEl) modProgressEl.style.transform = `scaleX(${Math.max(0.08, swiftModules / 5)})`;
    if (currentMode === "swiftui") renderCode();
  }

  btnAddMod?.addEventListener("click", () => {
    swiftModules = swiftModules < 5 ? swiftModules + 1 : 1;
    syncSwiftUISim();
  });

  btnResetMod?.addEventListener("click", () => {
    swiftModules = 0;
    syncSwiftUISim();
  });

  // Human-Centered AI interactive switch
  const aiSwitch = document.getElementById("sim-ai-switch");
  const aiStatusText = document.getElementById("sim-ai-status");
  const aiPill = document.getElementById("sim-ai-pill");

  aiSwitch?.addEventListener("click", () => {
    aiLocal = !aiLocal;
    aiSwitch.setAttribute("aria-checked", String(aiLocal));
    if (aiStatusText) {
      aiStatusText.textContent = aiLocal
        ? "Datos procesados en tu iPhone · Cero envío externo"
        : "Pausa activa · Solicita autorización explícita antes de enviar";
    }
    if (aiPill) {
      aiPill.textContent = aiLocal ? "Local" : "Permiso";
      aiPill.classList.toggle("teal", aiLocal);
      aiPill.classList.toggle("amber", !aiLocal);
    }
    if (currentMode === "humanai") renderCode();
  });

  // SpriteKit 2D Physics Mini-Canvas
  const spriteController = initSpriteCanvas((newScore) => {
    spriteScore = newScore;
    if (currentMode === "spritekit") renderCode();
  });

  // Tab switching with blur-masked crossfade (animate/RECIPES.md)
  setupClipTabs(tabsEl, (mode) => {
    if (!mode || mode === currentMode) return;
    currentMode = mode;

    const meta = WORKBENCH_META[mode];
    if (overlayEl && meta) overlayEl.style.backgroundColor = meta.accent;

    codeEl.classList.add("is-swapping");
    simScreen.classList.add("is-swapping");

    window.setTimeout(() => {
      if (captionEl && meta) captionEl.textContent = meta.caption;
      renderCode();

      simScreen.querySelectorAll(".sim-view").forEach((view) => {
        view.classList.toggle("is-active", view.dataset.simView === mode);
      });

      spriteController.setActive(mode === "spritekit");

      codeEl.classList.remove("is-swapping");
      simScreen.classList.remove("is-swapping");
    }, 130);
  });

  renderCode();
  syncSwiftUISim();
}

function initSpriteCanvas(onScoreChange) {
  const canvas = document.getElementById("sprite-canvas");
  const scoreHud = document.getElementById("sprite-score");
  const resetBtn = document.getElementById("sprite-reset-btn");
  if (!canvas) return { setActive() {} };

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isActive = false;
  let rafId = 0;
  let score = 3;

  const PALETTE = [
    { base: "#f05138", light: "#ff9b87" },
    { base: "#38bdf8", light: "#bae6fd" },
    { base: "#f59e0b", light: "#fde68a" },
    { base: "#34d399", light: "#a7f3d0" }
  ];

  let orbs = [];
  let sparks = [];
  let ripples = [];

  function seedInitialOrbs() {
    orbs = [
      { x: 54, y: 54, vx: 1.25, vy: -0.5, r: 9.5, tone: PALETTE[0] },
      { x: 106, y: 42, vx: -1.05, vy: 0.3, r: 8.5, tone: PALETTE[1] },
      { x: 152, y: 62, vx: 0.85, vy: -0.8, r: 10, tone: PALETTE[2] }
    ];
    sparks = [];
    ripples = [];
    score = 3;
    if (scoreHud) scoreHud.textContent = `Nodos: ${score}`;
    if (onScoreChange) onScoreChange(score);
  }

  seedInitialOrbs();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (rect.width > 0 && rect.height > 0) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function drawBackdropAndFloor(w, h, floor) {
    ctx.clearRect(0, 0, w, h);

    // Subtle SpriteKit coordinate blueprint grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
    ctx.lineWidth = 1;
    const step = 26;
    ctx.beginPath();
    for (let gx = step; gx < w; gx += step) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, floor);
    }
    for (let gy = step; gy < floor; gy += step) {
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
    }
    ctx.stroke();

    // Glowing arcade platform floor
    const floorGlow = ctx.createLinearGradient(0, floor - 6, 0, h);
    floorGlow.addColorStop(0, "rgba(56, 189, 248, 0.18)");
    floorGlow.addColorStop(1, "rgba(56, 189, 248, 0.02)");
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, floor, w, h - floor);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(8, floor);
    ctx.lineTo(w - 8, floor);
    ctx.stroke();
  }

  function drawOrb(o) {
    const grad = ctx.createRadialGradient(
      o.x - o.r * 0.32,
      o.y - o.r * 0.35,
      o.r * 0.12,
      o.x,
      o.y,
      o.r
    );
    grad.addColorStop(0, o.tone.light);
    grad.addColorStop(0.55, o.tone.base);
    grad.addColorStop(1, "rgba(8, 13, 24, 0.92)");

    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 0.75;
    ctx.stroke();
  }

  function resolveOrbCollisions() {
    for (let i = 0; i < orbs.length; i++) {
      for (let j = i + 1; j < orbs.length; j++) {
        const a = orbs[i];
        const b = orbs[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDist = a.r + b.r;
        const distSq = dx * dx + dy * dy;

        if (distSq > 0 && distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const ny = dy / dist;

          const overlap = (minDist - dist) * 0.52;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;

          const dvx = b.vx - a.vx;
          const dvy = b.vy - a.vy;
          const relVel = dvx * nx + dvy * ny;
          if (relVel < 0) {
            const restitution = 0.82;
            const impulse = -(1 + restitution) * relVel * 0.5;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
          }
        }
      }
    }
  }

  function drawStatic() {
    const w = canvas.clientWidth || 210;
    const h = canvas.clientHeight || 164;
    drawBackdropAndFloor(w, h, h - 14);
    for (const o of orbs) drawOrb(o);
  }

  function tick() {
    if (!isActive || document.hidden) {
      rafId = 0;
      return;
    }

    if (reducedMotion.matches) {
      drawStatic();
      rafId = 0;
      return;
    }

    const w = canvas.clientWidth || 210;
    const h = canvas.clientHeight || 164;
    const floor = h - 14;

    drawBackdropAndFloor(w, h, floor);

    for (const o of orbs) {
      o.vy += 0.22; // gravity
      o.vx *= 0.996;
      o.x += o.vx;
      o.y += o.vy;

      if (o.y + o.r > floor) {
        o.y = floor - o.r;
        o.vy = -Math.abs(o.vy) * 0.76;
        if (Math.abs(o.vy) < 0.75) {
          o.vy = -3.4 - Math.random() * 0.8;
        }
      }
      if (o.y - o.r < 26) {
        o.y = 26 + o.r;
        o.vy = Math.abs(o.vy) * 0.65;
      }
      if (o.x - o.r < 8) {
        o.x = 8 + o.r;
        o.vx = Math.abs(o.vx) * 0.88;
      } else if (o.x + o.r > w - 8) {
        o.x = w - 8 - o.r;
        o.vx = -Math.abs(o.vx) * 0.88;
      }
    }

    resolveOrbCollisions();

    for (const o of orbs) drawOrb(o);

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 1.35;
      rp.alpha -= 0.045;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(125, 211, 252, ${rp.alpha.toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.08;
      sp.alpha -= 0.038;
      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    resize();
    if (!rafId && isActive && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function spawnAt(x, y) {
    const tone = PALETTE[score % PALETTE.length];
    if (orbs.length >= 10) orbs.shift();

    orbs.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 3.6,
      vy: -3.2 - Math.random() * 1.2,
      r: 7.5 + Math.random() * 3,
      tone
    });

    ripples.push({ x, y, r: 5, alpha: 0.65 });
    for (let k = 0; k < 6; k++) {
      const angle = (Math.PI * 2 * k) / 6 + Math.random() * 0.4;
      const speed = 1.2 + Math.random() * 1.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        alpha: 0.9,
        color: tone.light
      });
    }

    score += 1;
    if (scoreHud) scoreHud.textContent = `Nodos: ${score}`;
    if (onScoreChange) onScoreChange(score);
    if (reducedMotion.matches) drawStatic();
  }

  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(18, Math.min(rect.width - 18, e.clientX - rect.left));
    const y = Math.max(34, Math.min(rect.height - 28, e.clientY - rect.top));
    spawnAt(x, y);
  });

  resetBtn?.addEventListener("click", () => {
    seedInitialOrbs();
    if (reducedMotion.matches) drawStatic();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isActive) startLoop();
  });

  window.addEventListener("resize", () => {
    if (isActive) resize();
  });

  return {
    setActive(flag) {
      isActive = flag;
      if (flag) {
        startLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };
}

/* ==========================================================================
   4. Dynamic Course Registration Links from `cursos.json`
   ========================================================================== */

const courseLinksMap = {
  swiftui: {
    texto: "Inscríbete",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdDY8WNVYcSVvZG-Gnk_ND4Trf326Dpxake1bataklCRiit3g/viewform",
    activo: true
  },
  spritekit: {
    texto: "Inscríbete",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdDY8WNVYcSVvZG-Gnk_ND4Trf326Dpxake1bataklCRiit3g/viewform",
    activo: true
  },
  humanai: {
    texto: "Inscríbete",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdDY8WNVYcSVvZG-Gnk_ND4Trf326Dpxake1bataklCRiit3g/viewform",
    activo: true
  }
};

function applyEnrollLinkState(anchorEl, labelEl, entry) {
  if (!anchorEl || !entry) return;
  const isActive = entry.activo !== false && Boolean(entry.url);

  if (labelEl && entry.texto) {
    labelEl.textContent = entry.texto;
  }

  if (isActive) {
    anchorEl.setAttribute("href", entry.url);
    anchorEl.removeAttribute("aria-disabled");
  } else {
    anchorEl.removeAttribute("href");
    anchorEl.setAttribute("aria-disabled", "true");
    if (labelEl) labelEl.textContent = "Registro cerrado";
  }
}

async function initCourseLinksFromJson() {
  try {
    const response = await fetch("./cursos.json", { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      const source = payload?.cursos || payload;
      for (const key of Object.keys(courseLinksMap)) {
        if (source?.[key]) {
          courseLinksMap[key] = { ...courseLinksMap[key], ...source[key] };
        }
      }
    }
  } catch {
    // Fallback to default URLs if opened via file:// protocol without server
  }

  document.querySelectorAll("[data-enroll-course]").forEach((anchor) => {
    const courseId = anchor.getAttribute("data-enroll-course");
    const label = anchor.querySelector("[data-enroll-label]");
    applyEnrollLinkState(anchor, label, courseLinksMap[courseId]);
  });
}

/* ==========================================================================
   5. Native Top-Layer Syllabus <dialog> (Modern Web Guidance Fallbacks)
   ========================================================================== */

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function initSyllabusDialog() {
  const dialog = document.getElementById("syllabus-dialog");
  if (!dialog) return;

  const tagEl = document.getElementById("dialog-tag");
  const titleEl = document.getElementById("dialog-course-title");
  const subEl = document.getElementById("dialog-subtitle");
  const datesEl = document.getElementById("dialog-dates");
  const schedEl = document.getElementById("dialog-schedule");
  const venueEl = document.getElementById("dialog-venue");
  const aboutEl = document.getElementById("dialog-about");
  const modulesEl = document.getElementById("dialog-modules");
  const audienceEl = document.getElementById("dialog-audience");
  const reqEl = document.getElementById("dialog-requisites");
  const equipEl = document.getElementById("dialog-equipment");
  const instructorEl = document.getElementById("dialog-instructor");
  const enrollLinkEl = document.getElementById("dialog-enroll-link");
  const enrollLabelEl = document.getElementById("dialog-enroll-label");
  const closeBtns = dialog.querySelectorAll("[data-close-dialog]");

  function openCourseModal(courseId) {
    const data = COURSES[courseId];
    if (!data) return;

    if (tagEl) {
      tagEl.textContent = data.tag;
      tagEl.setAttribute("data-tone", data.tone);
    }
    if (titleEl) titleEl.textContent = data.title;
    if (subEl) subEl.textContent = data.subtitle;
    if (datesEl) datesEl.textContent = data.dates;
    if (schedEl) schedEl.textContent = data.schedule;
    if (venueEl) venueEl.textContent = data.venue;
    if (aboutEl) aboutEl.textContent = data.about;
    if (audienceEl) audienceEl.textContent = data.audience;
    if (reqEl) reqEl.textContent = data.requisites;
    if (equipEl) equipEl.textContent = data.equipment;
    if (instructorEl) instructorEl.textContent = `Ponente: ${data.instructor}`;
    applyEnrollLinkState(enrollLinkEl, enrollLabelEl, courseLinksMap[courseId]);

    if (modulesEl) {
      modulesEl.innerHTML = "";
      data.modules.forEach((mod) => {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = `${mod.name}: `;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(mod.detail));
        modulesEl.appendChild(li);
      });
    }

    dialog.removeAttribute("data-closing");
    dialog.showModal();
  }

  document.querySelectorAll("[data-open-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCourseModal(btn.getAttribute("data-open-course"));
    });
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => closeTopLayer(dialog));
  });

  // Route Esc / native close requests through closeTopLayer so exit animates cleanly
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  // Mandatory fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (isDialogContent) return;
      closeTopLayer(dialog);
    });
  }
}

/* ==========================================================================
   6. FAQ Accordion
   ========================================================================== */

function initFaq() {
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.setAttribute("data-open", String(!expanded));
    });
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

initThemeToggle();
initWorkbench();
initCourseLinksFromJson();
initSyllabusDialog();
initFaq();
