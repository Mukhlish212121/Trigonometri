function initSimulasi() {
  initUnitCircleSim();
  initGraphSim();
  initProjectSim();
}

/* ==========================================
   1. SIMULASI LINGKARAN SATUAN & SUDUT GANDA
   ========================================== */
function initUnitCircleSim() {
  const slider = document.getElementById("simAngleSlider");
  const canvas = document.getElementById("unitCircleCanvas");
  if (!slider || !canvas) return;

  function render() {
    const deg = parseInt(slider.value, 10);
    const rad = (deg * Math.PI) / 180;
    const sinV = Math.sin(rad);
    const cosV = Math.cos(rad);
    const tanV = Math.abs(cosV) < 1e-6 ? null : Math.tan(rad);

    // Update readouts
    document.getElementById("simAngleVal").textContent = deg + "°";
    document.getElementById("simRadVal").textContent = rad.toFixed(2) + " rad";
    document.getElementById("simQuadVal").textContent =
      deg === 0 || deg === 360 ? "Sumbu X+" :
      deg < 90 ? "Kuadran I" :
      deg === 90 ? "Sumbu Y+" :
      deg < 180 ? "Kuadran II" :
      deg === 180 ? "Sumbu X−" :
      deg < 270 ? "Kuadran III" :
      deg === 270 ? "Sumbu Y−" : "Kuadran IV";

    document.getElementById("simSin").textContent = sinV.toFixed(3);
    document.getElementById("simCos").textContent = cosV.toFixed(3);
    document.getElementById("simTan").textContent = tanV === null ? "∞" : tanV.toFixed(3);
    document.getElementById("simSin2").textContent = (2 * sinV * cosV).toFixed(3);
    document.getElementById("simCos2").textContent = (cosV * cosV - sinV * sinV).toFixed(3);

    // Draw Canvas
    const ctx = canvas.getContext("2d");
    const size = Math.min(canvas.clientWidth || 300, 320);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const isDark = document.documentElement.classList.contains("dark");
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.36;

    // Axes
    ctx.strokeStyle = isDark ? "#4A3A33" : "#D6C7B8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(16, cy); ctx.lineTo(size - 16, cy);
    ctx.moveTo(cx, 16); ctx.lineTo(cx, size - 16);
    ctx.stroke();

    // Circle
    ctx.strokeStyle = isDark ? "#8D6E63" : "#A1887F";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const px = cx + r * cosV;
    const py = cy - r * sinV;

    // Angle arc
    ctx.strokeStyle = "#C88A3B";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, -rad, true);
    ctx.stroke();

    // cos line (horizontal)
    ctx.strokeStyle = "#2E7D32";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(px, cy);
    ctx.stroke();

    // sin line (vertical)
    ctx.strokeStyle = "#C62828";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, cy); ctx.lineTo(px, py);
    ctx.stroke();

    // radius line
    ctx.strokeStyle = isDark ? "#F3D5B5" : "#3E2723";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.lineTo(px, py);
    ctx.stroke();

    // Point dot
    ctx.fillStyle = "#C88A3B";
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Labels
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = isDark ? "#D7CCC8" : "#4E342E";
    ctx.fillText("Q I", cx + r * 0.65, cy - r * 0.65);
    ctx.fillText("Q II", cx - r * 0.9, cy - r * 0.65);
    ctx.fillText("Q III", cx - r * 0.9, cy + r * 0.8);
    ctx.fillText("Q IV", cx + r * 0.6, cy + r * 0.8);
  }

  slider.addEventListener("input", render);
  window.addEventListener("resize", render);
  window.addEventListener("themeChanged", render);
  render();
}

/* ==========================================
   2. SIMULASI GRAFIK FUNGSI TRIGONOMETRI
   ========================================== */
function initGraphSim() {
  const fnSel = document.getElementById("graphFunc");
  const sA = document.getElementById("graphA");
  const sB = document.getElementById("graphB");
  const sC = document.getElementById("graphC");
  const sD = document.getElementById("graphD");
  const canvas = document.getElementById("graphCanvas");
  if (!canvas || !fnSel) return;

  function render() {
    const fn = fnSel.value;
    const a = parseFloat(sA.value);
    const b = parseFloat(sB.value);
    const c = parseFloat(sC.value);
    const d = parseFloat(sD.value);

    document.getElementById("valGraphA").textContent = a.toFixed(1);
    document.getElementById("valGraphB").textContent = b.toFixed(1);
    document.getElementById("valGraphC").textContent = c + "°";
    document.getElementById("valGraphD").textContent = d.toFixed(1);

    const period = (fn === "tan" ? 180 : 360) / Math.abs(b);
    const signC = c >= 0 ? ` − ${c}°` : ` + ${Math.abs(c)}°`;
    const signD = d >= 0 ? ` + ${d.toFixed(1)}` : ` − ${Math.abs(d).toFixed(1)}`;
    document.getElementById("graphFormulaOut").textContent =
      `y = ${a.toFixed(1)} · ${fn}(${b.toFixed(1)}(x${signC}))${signD}  |  Periode = ${period.toFixed(0)}°`;

    const ctx = canvas.getContext("2d");
    const w = canvas.clientWidth || 320;
    const h = 210;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.classList.contains("dark");
    const xMin = -360, xMax = 360;
    const yBound = Math.max(4, Math.abs(a) + Math.abs(d) + 1);
    const yMin = -yBound, yMax = yBound;
    const pad = 12;

    const toPx = (x, y) => ({
      x: pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad),
      y: pad + (1 - (y - yMin) / (yMax - yMin)) * (h - 2 * pad)
    });

    // Grid
    ctx.strokeStyle = isDark ? "#352924" : "#E6D9CC";
    ctx.lineWidth = 1;
    for (let gx = -360; gx <= 360; gx += 90) {
      const p1 = toPx(gx, yMin), p2 = toPx(gx, yMax);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = isDark ? "#6D584F" : "#A1887F";
    ctx.lineWidth = 1.4;
    const ax1 = toPx(0, yMin), ax2 = toPx(0, yMax);
    ctx.beginPath(); ctx.moveTo(ax1.x, ax1.y); ctx.lineTo(ax2.x, ax2.y); ctx.stroke();
    const ay1 = toPx(xMin, 0), ay2 = toPx(xMax, 0);
    ctx.beginPath(); ctx.moveTo(ay1.x, ay1.y); ctx.lineTo(ay2.x, ay2.y); ctx.stroke();

    // Curve
    ctx.strokeStyle = fn === "sin" ? "#C88A3B" : fn === "cos" ? "#D85C3C" : "#2E8B6E";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let started = false;
    let prevY = null;

    for (let xDeg = xMin; xDeg <= xMax; xDeg += 1) {
      const rad = (b * (xDeg - c) * Math.PI) / 180;
      let y = fn === "sin" ? Math.sin(rad) : fn === "cos" ? Math.cos(rad) : Math.tan(rad);
      y = a * y + d;

      const broken = !isFinite(y) || Math.abs(y) > yBound * 2 || (prevY !== null && Math.abs(y - prevY) > yBound * 1.4);
      if (broken) {
        started = false;
      } else {
        const pt = toPx(xDeg, y);
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
        else { ctx.lineTo(pt.x, pt.y); }
      }
      prevY = y;
    }
    ctx.stroke();
  }

  [fnSel, sA, sB, sC, sD].forEach(el => el.addEventListener("input", render));
  window.addEventListener("resize", render);
  window.addEventListener("themeChanged", render);
  render();
}

/* ==========================================
   3. KALKULATOR APLIKASI (POHON & ATAP)
   ========================================== */
function initProjectSim() {
  // Proyek A: Buku terbidik
  const bIn = document.getElementById("treeBook");
  const xIn = document.getElementById("treeArm");
  const dIn = document.getElementById("treeDist");
  const t0In = document.getElementById("treeEye");

  function calcTree() {
    const b = parseFloat(bIn.value) / 100; // cm -> m
    const x = parseFloat(xIn.value) / 100; // cm -> m
    const d = parseFloat(dIn.value);
    const t0 = parseFloat(t0In.value);
    if (!b || !x || !d || x <= 0) return;

    const tanT = b / x;
    const deg = (Math.atan(tanT) * 180) / Math.PI;
    const hPrime = d * tanT;
    const total = hPrime + t0;

    document.getElementById("outTreeTan").textContent = tanT.toFixed(2);
    document.getElementById("outTreeDeg").textContent = deg.toFixed(2) + "°";
    document.getElementById("outTreeTotal").textContent = total.toFixed(2) + " m";
  }
  if (bIn) {
    [bIn, xIn, dIn, t0In].forEach(el => el.addEventListener("input", calcTree));
    calcTree();
  }

  // Proyek B: Atap rumah
  const wIn = document.getElementById("roofWidth");
  const tIn = document.getElementById("roofHeight");

  function calcRoof() {
    const w = parseFloat(wIn.value);
    const t = parseFloat(tIn.value);
    if (!w || !t || w <= 0 || t <= 0) return;

    const a = w / 2;
    const r = Math.sqrt(a * a + t * t);
    const tanT = t / a;
    const deg = (Math.atan(tanT) * 180) / Math.PI;
    const sinT = t / r;
    const cosT = a / r;
    const sin2 = 2 * sinT * cosT;
    const cos2 = cosT * cosT - sinT * sinT;

    document.getElementById("outRoofR").textContent = r.toFixed(2) + " m";
    document.getElementById("outRoofDeg").textContent = deg.toFixed(2) + "°";
    document.getElementById("outRoofDouble").textContent =
      `sin 2θ = ${sin2.toFixed(3)} | cos 2θ = ${cos2.toFixed(3)}`;
  }
  if (wIn) {
    [wIn, tIn].forEach(el => el.addEventListener("input", calcRoof));
    calcRoof();
  }
}
