
  window.kbCleanInit = function (root, ASSET_URLS) {
  if (!root || root.__kbcl) return; root.__kbcl = 1;
    const W = 1000;
    const H = 1250;

    const PIECES_META = {"table_left": {"id": "table_left", "x": 208, "y": 316, "w": 112, "h": 246, "cx": 264.0, "cy": 439.0, "kind": "table"}, "table_right": {"id": "table_right", "x": 449, "y": 318, "w": 107, "h": 244, "cx": 502.5, "cy": 440.0, "kind": "table"}, "chair_l1": {"id": "chair_l1", "x": 168, "y": 336, "w": 41, "h": 68, "cx": 188.5, "cy": 370.0, "kind": "chair", "side": "left"}, "chair_l2": {"id": "chair_l2", "x": 166, "y": 412, "w": 43, "h": 62, "cx": 187.5, "cy": 443.0, "kind": "chair", "side": "left"}, "chair_l3": {"id": "chair_l3", "x": 164, "y": 488, "w": 45, "h": 58, "cx": 186.5, "cy": 517.0, "kind": "chair", "side": "left"}, "chair_l4": {"id": "chair_l4", "x": 319, "y": 341, "w": 39, "h": 59, "cx": 338.5, "cy": 370.5, "kind": "chair", "side": "right"}, "chair_l5": {"id": "chair_l5", "x": 319, "y": 412, "w": 40, "h": 61, "cx": 339.0, "cy": 442.5, "kind": "chair", "side": "right"}, "chair_l6": {"id": "chair_l6", "x": 319, "y": 487, "w": 40, "h": 56, "cx": 339.0, "cy": 515.0, "kind": "chair", "side": "right"}, "chair_r1": {"id": "chair_r1", "x": 410, "y": 336, "w": 40, "h": 68, "cx": 430.0, "cy": 370.0, "kind": "chair", "side": "left"}, "chair_r2": {"id": "chair_r2", "x": 409, "y": 415, "w": 41, "h": 60, "cx": 429.5, "cy": 445.0, "kind": "chair", "side": "left"}, "chair_r3": {"id": "chair_r3", "x": 402, "y": 486, "w": 48, "h": 57, "cx": 426.0, "cy": 514.5, "kind": "chair", "side": "left"}, "chair_r4": {"id": "chair_r4", "x": 555, "y": 336, "w": 47, "h": 68, "cx": 578.5, "cy": 370.0, "kind": "chair", "side": "right"}, "chair_r5": {"id": "chair_r5", "x": 555, "y": 412, "w": 40, "h": 66, "cx": 575.0, "cy": 445.0, "kind": "chair", "side": "right"}, "chair_r6": {"id": "chair_r6", "x": 555, "y": 484, "w": 47, "h": 60, "cx": 578.5, "cy": 514.0, "kind": "chair", "side": "right"}, "bench_top": {"id": "bench_top", "x": 234, "y": 174, "w": 320, "h": 108, "cx": 394.0, "cy": 228.0, "kind": "bench"}, "bench_bottom": {"id": "bench_bottom", "x": 159, "y": 620, "w": 303, "h": 102, "cx": 310.5, "cy": 671.0, "kind": "bench"}, "armchair_left": {"id": "armchair_left", "x": 377, "y": 780, "w": 97, "h": 112, "cx": 425.5, "cy": 836.0, "kind": "armchair"}, "armchair_right": {"id": "armchair_right", "x": 478, "y": 780, "w": 98, "h": 112, "cx": 527.0, "cy": 836.0, "kind": "armchair"}, "wooden_closet": {"id": "wooden_closet", "x": 674, "y": 922, "w": 102, "h": 65, "cx": 725.0, "cy": 954.5, "kind": "closet"}};
    
    const HALL_PIECE_IDS = Object.keys(PIECES_META).filter((k) => PIECES_META[k].kind !== "closet");

    const MESS_LAYOUT = {
      table_left:     { cx: 138, cy: 486, rot: 0 },
      table_right:    { cx: 248, cy: 488, rot: 1.5 },

      bench_top:      { cx: 412, cy: 205, rot: 3 },
      bench_bottom:   { cx: 282, cy: 708, rot: -6 },

      armchair_left:  { cx: 422, cy: 810, rot: 30 },
      armchair_right: { cx: 522, cy: 806, rot: -36 },

      chair_r4:       { cx: 590, cy: 274, rot: -45 },
      chair_r5:       { cx: 642, cy: 302, rot: -135 },
      chair_r6:       { cx: 602, cy: 344, rot: 160 },

      chair_r1:       { cx: 626, cy: 426, rot: -12 },
      chair_r2:       { cx: 628, cy: 492, rot: 8 },
      chair_r3:       { cx: 618, cy: 558, rot: 24 },

      chair_l4:       { cx: 422, cy: 602, rot: 145 },
      chair_l5:       { cx: 364, cy: 612, rot: 105 },
      chair_l6:       { cx: 572, cy: 686, rot: -65 },

      chair_l1:       { cx: 204, cy: 312, rot: 70 },
      chair_l2:       { cx: 268, cy: 316, rot: 110 },
      chair_l3:       { cx: 106, cy: 646, rot: -35 }
    };

    const STATIC_OBSTACLES = [
      [0, 0, 1000, 34],
      [0, 0, 58, 1250],
      [976, 0, 1000, 1250],
      [0, 1230, 560, 1250],
      [772, 1226, 1000, 1250],
      [734, 174, 996, 616],
      [20, 20, 200, 272],
      [20, 246, 126, 356],
      [186, 22, 558, 158],
      [556, 24, 780, 242],
      [672, 316, 744, 608],
      [692, 600, 994, 686],
      [462, 618, 542, 728],
      [88, 784, 368, 888],
      [906, 678, 994, 790],
      [888, 804, 980, 898],
      [0, 892, 570, 926],
      [668, 892, 1000, 928],
      [0, 920, 566, 1250],
      [774, 920, 798, 1036],
      [774, 1128, 798, 1250],
      [964, 920, 1000, 1250],
      [840, 924, 924, 982],
      [800, 1164, 858, 1226],
      [878, 1144, 944, 1226],
      [832, 822, 872, 862]
    ];

    const HALL_EXIT       = { x: 650, y: 1246 };
    const HALL_BAG_SPOT   = { x: 616, y: 1152 };
    const CLOSET_STAND    = { x: 632, y: 970 };
    const CLOSET_PIVOT    = { x: 775, y: 922 };
    const MAIN_TRASH      = { x: 852, y: 842 };
    const MAIN_TRASH_STND = { x: 806, y: 842 };
    const BATH_TRASH      = { x: 828, y: 1196 };
    const BATH_TRASH_STND = { x: 834, y: 1136 };
    const SWITCH_POS      = { x: 724, y: 862 };
    const AC_UNIT         = { x: 374, y: 31, w: 94, h: 16 };

    // Minimalist SVG icons matching HaKibbutz's clean editorial look
    const ICONS = {
      furniture: `<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M5 16v3M19 16v3M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>`,
      closet:    `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M9 12h.01M15 12h.01"/></svg>`,
      sweep:     `<svg viewBox="0 0 24 24"><path d="M19 4 9 14"/><path d="M6 13l5 5-4 3-4-4 3-4Z"/></svg>`,
      bathroom:  `<svg viewBox="0 0 24 24"><path d="M12 3c2.5 3.5 5 6.5 5 9.5a5 5 0 1 1-10 0C7 9.5 9.5 6.5 12 3Z"/></svg>`,
      trash:     `<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>`,
      power:     `<svg viewBox="0 0 24 24"><path d="M12 3v8"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>`,
      done:      `<svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7"/></svg>`
    };

    const CELL = 10;
    const GW = Math.ceil(W / CELL);
    const GH = Math.ceil(H / CELL);
    const PERSON_PAD = 14;
    const staticGrid = new Uint8Array(GW * GH);

    function markRect(grid, x1, y1, x2, y2, pad) {
      const c1 = Math.max(0, Math.floor((x1 - pad) / CELL));
      const c2 = Math.min(GW - 1, Math.floor((x2 + pad) / CELL));
      const r1 = Math.max(0, Math.floor((y1 - pad) / CELL));
      const r2 = Math.min(GH - 1, Math.floor((y2 + pad) / CELL));
      for (let r = r1; r <= r2; r++) {
        const row = r * GW;
        for (let c = c1; c <= c2; c++) grid[row + c] = 1;
      }
    }

    function initStaticGrid() {
      staticGrid.fill(0);
      for (const [x1, y1, x2, y2] of STATIC_OBSTACLES) markRect(staticGrid, x1, y1, x2, y2, PERSON_PAD);
      for (let r = Math.floor(870 / CELL); r <= Math.floor(960 / CELL); r++) {
        for (let c = Math.floor(586 / CELL); c <= Math.floor(654 / CELL); c++) staticGrid[r * GW + c] = 0;
      }
      for (let r = Math.floor(1130 / CELL); r < GH; r++) {
        for (let c = Math.floor(590 / CELL); c <= Math.floor(740 / CELL); c++) staticGrid[r * GW + c] = 0;
      }
      for (let r = Math.floor(1056 / CELL); r <= Math.floor(1110 / CELL); r++) {
        for (let c = Math.floor(740 / CELL); c <= Math.floor(840 / CELL); c++) staticGrid[r * GW + c] = 0;
      }
    }
    initStaticGrid();

    function markRotatedPiece(grid, piece, state, pad) {
      const hw = piece.w / 2 + pad;
      const hh = piece.h / 2 + pad;
      const rad = (state.rot * Math.PI) / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const extX = Math.abs(hw * cos) + Math.abs(hh * sin);
      const extY = Math.abs(hw * sin) + Math.abs(hh * cos);
      const c1 = Math.max(0, Math.floor((state.cx - extX) / CELL));
      const c2 = Math.min(GW - 1, Math.floor((state.cx + extX) / CELL));
      const r1 = Math.max(0, Math.floor((state.cy - extY) / CELL));
      const r2 = Math.min(GH - 1, Math.floor((state.cy + extY) / CELL));
      for (let r = r1; r <= r2; r++) {
        const py = (r + 0.5) * CELL - state.cy;
        const row = r * GW;
        for (let c = c1; c <= c2; c++) {
          const px = (c + 0.5) * CELL - state.cx;
          const lx = px * cos + py * sin;
          const ly = -px * sin + py * cos;
          if (Math.abs(lx) <= hw && Math.abs(ly) <= hh) grid[row + c] = 1;
        }
      }
    }

    function buildDynamicGrid(ignoreIds = []) {
      const g = new Uint8Array(staticGrid);
      const ignoreSet = new Set(ignoreIds);
      for (const pid of HALL_PIECE_IDS) {
        if (ignoreSet.has(pid)) continue;
        markRotatedPiece(g, PIECES_META[pid], pieceState[pid], PERSON_PAD);
      }
      if (!ignoreSet.has("wooden_closet")) {
        if (scene.closetAngle < 0.25) markRect(g, 674, 922, 776, 987, 10);
        else markRect(g, 710, 922, 776, 1024, 8);
      }
      return g;
    }

    function isCellFree(grid, c, r) {
      if (c < 0 || c >= GW || r < 0 || r >= GH) return false;
      return grid[r * GW + c] === 0;
    }

    function nearestFreeCell(grid, x, y, maxRad = 20) {
      const sc = Math.max(0, Math.min(GW - 1, Math.floor(x / CELL)));
      const sr = Math.max(0, Math.min(GH - 1, Math.floor(y / CELL)));
      if (isCellFree(grid, sc, sr)) return [sc, sr];
      let best = null, bestD = Infinity;
      for (let rad = 1; rad <= maxRad; rad++) {
        for (let dr = -rad; dr <= rad; dr++) {
          for (let dc = -rad; dc <= rad; dc++) {
            if (Math.abs(dr) !== rad && Math.abs(dc) !== rad) continue;
            const c = sc + dc, r = sr + dr;
            if (isCellFree(grid, c, r)) {
              const d = dc * dc + dr * dr;
              if (d < bestD) { bestD = d; best = [c, r]; }
            }
          }
        }
        if (best) return best;
      }
      return [sc, sr];
    }

    function lineOfSightFree(grid, ax, ay, bx, by) {
      const dist = Math.hypot(bx - ax, by - ay);
      const steps = Math.max(2, Math.ceil(dist / 4));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const c = Math.floor((ax + (bx - ax) * t) / CELL);
        const r = Math.floor((ay + (by - ay) * t) / CELL);
        if (!isCellFree(grid, c, r)) return false;
      }
      return true;
    }

    function findPath(grid, sx, sy, gx, gy) {
      const [sc, sr] = nearestFreeCell(grid, sx, sy);
      const [gc, gr] = nearestFreeCell(grid, gx, gy);
      const startIdx = sr * GW + sc;
      const goalIdx = gr * GW + gc;
      if (startIdx === goalIdx) return [{ x: (sc + 0.5) * CELL, y: (sr + 0.5) * CELL }];

      const gScore = new Float32Array(GW * GH).fill(Infinity);
      const fScore = new Float32Array(GW * GH).fill(Infinity);
      const cameFrom = new Int32Array(GW * GH).fill(-1);
      const closed = new Uint8Array(GW * GH);

      const heap = [];
      function push(idx, f) {
        heap.push([idx, f]);
        let i = heap.length - 1;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (heap[p][1] <= heap[i][1]) break;
          const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
          i = p;
        }
      }
      function pop() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length) {
          heap[0] = last;
          let i = 0, n = heap.length;
          while (true) {
            let l = (i << 1) + 1, r = l + 1, m = i;
            if (l < n && heap[l][1] < heap[m][1]) m = l;
            if (r < n && heap[r][1] < heap[m][1]) m = r;
            if (m === i) break;
            const tmp = heap[m]; heap[m] = heap[i]; heap[i] = tmp;
            i = m;
          }
        }
        return top[0];
      }

      gScore[startIdx] = 0;
      fScore[startIdx] = Math.hypot(gc - sc, gr - sr);
      push(startIdx, fScore[startIdx]);

      const dirs = [
        [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
        [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]
      ];

      let found = false;
      while (heap.length) {
        const cur = pop();
        if (closed[cur]) continue;
        if (cur === goalIdx) { found = true; break; }
        closed[cur] = 1;
        const cc = cur % GW, cr = (cur / GW) | 0;
        const baseG = gScore[cur];
        for (let d = 0; d < 8; d++) {
          const dc = dirs[d][0], dr = dirs[d][1], cost = dirs[d][2];
          const nc = cc + dc, nr = cr + dr;
          if (!isCellFree(grid, nc, nr)) continue;
          if (dc !== 0 && dr !== 0) {
            if (!isCellFree(grid, cc + dc, cr) || !isCellFree(grid, cc, cr + dr)) continue;
          }
          const nIdx = nr * GW + nc;
          if (closed[nIdx]) continue;
          const ng = baseG + cost;
          if (ng < gScore[nIdx]) {
            cameFrom[nIdx] = cur;
            gScore[nIdx] = ng;
            fScore[nIdx] = ng + Math.hypot(gc - nc, gr - nr);
            push(nIdx, fScore[nIdx]);
          }
        }
      }

      if (!found) return [{ x: (sc + 0.5) * CELL, y: (sr + 0.5) * CELL }];

      const raw = [];
      let cur = goalIdx;
      while (cur !== -1) {
        raw.push({ x: ((cur % GW) + 0.5) * CELL, y: (((cur / GW) | 0) + 0.5) * CELL });
        cur = cameFrom[cur];
      }
      raw.reverse();

      const smooth = [raw[0]];
      let i = 0;
      while (i < raw.length - 1) {
        let next = i + 1;
        for (let j = raw.length - 1; j > i + 1; j--) {
          if (lineOfSightFree(grid, raw[i].x, raw[i].y, raw[j].x, raw[j].y)) {
            next = j;
            break;
          }
        }
        smooth.push(raw[next]);
        i = next;
      }
      return smooth;
    }

    function standPointBeside(grid, px, py, fromX, fromY, extraDist = 34) {
      const angles = [0, 45, 90, 135, 180, -135, -90, -45];
      let best = null, bestScore = Infinity;
      for (const deg of angles) {
        const rad = (deg * Math.PI) / 180;
        for (const dist of [extraDist, extraDist + 16, extraDist + 32]) {
          const tx = px + Math.cos(rad) * dist;
          const ty = py + Math.sin(rad) * dist;
          const c = Math.floor(tx / CELL), r = Math.floor(ty / CELL);
          if (isCellFree(grid, c, r)) {
            const score = Math.hypot(tx - fromX, ty - fromY) + dist * 0.4;
            if (score < bestScore) {
              bestScore = score;
              best = { x: (c + 0.5) * CELL, y: (r + 0.5) * CELL };
            }
            break;
          }
        }
      }
      if (best) return best;
      const [c, r] = nearestFreeCell(grid, px, py, 24);
      return { x: (c + 0.5) * CELL, y: (r + 0.5) * CELL };
    }

    function mulberry32(seed) {
      let a = seed >>> 0;
      return function() {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const CONFETTI_COLORS = ["#D97757", "#4A89B8", "#E3B23C", "#5E9C76", "#C86D88", "#8F7AC4"];
    let floorDebris = [];
    let tableCrumbs = [];
    let bathToiletPaper = [];
    let bathFootprints = [];
    let bathSparkles = [];

    function generateAllMess() {
      const rng = mulberry32(20261125);
      floorDebris = [];
      const zones = [
        [315, 280, 585, 590, 48],
        [150, 575, 455, 660, 14],
        [445, 700, 665, 815, 16],
        [320, 195, 575, 280, 10],
        [680, 710, 820, 845, 14]
      ];
      for (const [x1, y1, x2, y2, count] of zones) {
        for (let i = 0; i < count; i++) {
          const x = x1 + rng() * (x2 - x1);
          const y = y1 + rng() * (y2 - y1);
          if (x > 455 && x < 548 && y > 612 && y < 732) continue;
          const roll = rng();
          const type = roll > 0.76 ? "paper" : (roll > 0.48 ? "crumb" : "confetti");
          floorDebris.push({
            x, y, type,
            rot: rng() * Math.PI * 2,
            size: type === "paper" ? 5.5 + rng() * 3.5 : (type === "confetti" ? 3.8 + rng() * 3 : 2.2 + rng() * 1.8),
            color: type === "confetti" ? CONFETTI_COLORS[Math.floor(rng() * CONFETTI_COLORS.length)]
                 : (type === "paper" ? "#F7F5EE" : "#9E825E"),
            swept: 0
          });
        }
      }

      tableCrumbs = [];
      for (const tid of ["table_left", "table_right"]) {
        for (let i = 0; i < 16; i++) {
          tableCrumbs.push({
            tableId: tid,
            lx: (rng() - 0.5) * 76,
            ly: (rng() - 0.5) * 204,
            type: rng() > 0.72 ? "scrap" : "crumb",
            rot: rng() * Math.PI * 2,
            size: 2.4 + rng() * 2.4,
            cleaned: 0
          });
        }
      }

      bathToiletPaper = [
        { x: 856, y: 1126, rot: 0.4, s: 1.1, cleaned: 0 },
        { x: 896, y: 1106, rot: 1.7, s: 1.0, cleaned: 0 },
        { x: 822, y: 1094, rot: 2.5, s: 0.95, cleaned: 0 },
        { x: 928, y: 1054, rot: 0.9, s: 1.05, cleaned: 0 },
        { x: 842, y: 1020, rot: 2.1, s: 0.9, cleaned: 0 },
        { x: 904, y: 1002, rot: 0.2, s: 1.0, cleaned: 0 }
      ];

      bathFootprints = [
        { x: 816, y: 1076, rot: 0.12, cleaned: 0 },
        { x: 848, y: 1062, rot: -0.25, cleaned: 0 },
        { x: 878, y: 1086, rot: 0.45, cleaned: 0 },
        { x: 912, y: 1072, rot: 0.95, cleaned: 0 },
        { x: 892, y: 1122, rot: 1.45, cleaned: 0 },
        { x: 862, y: 1014, rot: -0.65, cleaned: 0 },
        { x: 924, y: 1026, rot: 0.35, cleaned: 0 },
        { x: 834, y: 1118, rot: -0.8, cleaned: 0 }
      ];
      bathSparkles = [];
    }
    generateAllMess();

    const pieceState = {};
    function resetPiecesToOrig() {
      for (const pid of HALL_PIECE_IDS) {
        const p = PIECES_META[pid];
        pieceState[pid] = { cx: p.cx, cy: p.cy, rot: 0 };
      }
    }
    function setPiecesToMess() {
      for (const pid of HALL_PIECE_IDS) {
        const m = MESS_LAYOUT[pid];
        pieceState[pid] = { cx: m.cx, cy: m.cy, rot: m.rot };
      }
    }
    resetPiecesToOrig();

    const scene = {
      mode: "ready",
      origBlend: 1,
      messAlpha: 0,
      lightsOn: true,
      lightsDim: 0,
      acOn: true,
      mainTrashState: "clean",
      bathTrashState: "clean",
      closetAngle: 0,
      closetTools: { broom: true, dustpan: true, mop: true, cloth: true },
      sweepPile: { visible: false, x: 420, y: 500, size: 0 },
      hallBags: 0,
      cam: { zoom: 1, cx: W / 2, cy: H / 2 },
      people: [
        { id: 1, visible: false, x: HALL_EXIT.x - 16, y: HALL_EXIT.y, angle: -Math.PI / 2, shirt: "#24543D", hair: "#2B211A", walkPhase: 0, tool: null },
        { id: 2, visible: false, x: HALL_EXIT.x + 16, y: HALL_EXIT.y, angle: -Math.PI / 2, shirt: "#C06C3A", hair: "#3B2B1E", walkPhase: 0, tool: null }
      ]
    };

    const canvas = root.querySelector(".kbcl-canvas");
    const ctx = canvas.getContext("2d");
    const mainBtn = root.querySelector(".kbcl-main");
    const replayBtn = root.querySelector(".kbcl-replay");
    const helperNote = root.querySelector(".kbcl-note");
    const bannerOverlay = root.querySelector(".kbcl-ov");
    const bannerIcon = root.querySelector(".kbcl-ico");
    const bannerTitle = root.querySelector(".kbcl-bt");
    const bannerBarFill = root.querySelector(".kbcl-fill");

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = reducedMotionQuery.matches;
    reducedMotionQuery.addEventListener("change", (e) => { prefersReduced = e.matches; });

    function hideBannerImmediate() {
      bannerOverlay.classList.remove("is-visible", "is-exiting", "is-done-mode");
      bannerBarFill.classList.remove("running");
    }

    // Full-attention center HaKibbutz banner for 2.8s, then smoothly floats upward and disappears
    async function showActionBanner(text, iconKey, token) {
      bannerOverlay.classList.remove("is-visible", "is-exiting", "is-done-mode");
      bannerBarFill.classList.remove("running");
      bannerIcon.innerHTML = ICONS[iconKey] || ICONS.done;
      bannerTitle.textContent = text;
      void bannerOverlay.offsetWidth;

      bannerOverlay.classList.add("is-visible");
      if (!prefersReduced) {
        void bannerBarFill.offsetWidth;
        bannerBarFill.classList.add("running");
      }

      const holdMs = prefersReduced ? 1000 : 2000;
      if (!(await waitMs(holdMs, token))) return false;

      // Pleasant upward exit
      bannerOverlay.classList.remove("is-visible");
      bannerOverlay.classList.add("is-exiting");
      if (!(await waitMs(prefersReduced ? 120 : 420, token))) return false;

      bannerOverlay.classList.remove("is-exiting");
      bannerBarFill.classList.remove("running");
      return true;
    }

    function showDoneBanner(text) {
      bannerOverlay.classList.remove("is-visible", "is-exiting");
      bannerBarFill.classList.remove("running");
      bannerIcon.innerHTML = ICONS.done;
      bannerTitle.textContent = text;
      bannerOverlay.classList.add("is-done-mode");
      void bannerOverlay.offsetWidth;
      bannerOverlay.classList.add("is-visible");
    }

    const images = {};
    let loadedCount = 0;
    const totalAssets = Object.keys(ASSET_URLS).length;
    let runToken = 0;

    function loadAllImages(onReady) {
      for (const [key, url] of Object.entries(ASSET_URLS)) {
        const img = new Image();
        img.onload = () => {
          images[key] = img;
          loadedCount++;
          if (loadedCount === totalAssets) onReady();
        };
        img.onerror = () => { root.classList.add("kbcl--fail"); };
        img.src = url;
      }
    }

    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function lerpAngle(a, b, t) {
      let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      return a + diff * t;
    }

    function waitMs(ms, token) {
      return new Promise((resolve) => {
        const start = performance.now();
        function tick(now) {
          if (token !== runToken) return resolve(false);
          if (now - start >= ms) return resolve(true);
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    function animateDuration(ms, token, onFrame) {
      return new Promise((resolve) => {
        const start = performance.now();
        function tick(now) {
          if (token !== runToken) return resolve(false);
          const t = Math.min(1, (now - start) / ms);
          onFrame(t);
          if (t >= 1) return resolve(true);
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    function clampCam(zoom, cx, cy) {
      const halfW = (W / 2) / zoom;
      const halfH = (H / 2) / zoom;
      return {
        zoom,
        cx: Math.max(halfW, Math.min(W - halfW, cx)),
        cy: Math.max(halfH, Math.min(H - halfH, cy))
      };
    }

    async function animateCamera(targetZoom, targetCx, targetCy, ms, token) {
      if (prefersReduced) {
        scene.cam = clampCam(targetZoom, targetCx, targetCy);
        return true;
      }
      const s = { ...scene.cam };
      const g = clampCam(targetZoom, targetCx, targetCy);
      return animateDuration(ms, token, (t) => {
        const e = easeInOutCubic(t);
        scene.cam = clampCam(lerp(s.zoom, g.zoom, e), lerp(s.cx, g.cx, e), lerp(s.cy, g.cy, e));
      });
    }

    async function walkPersonTo(person, targetX, targetY, speed, token, ignoreIds = [], onStep = null) {
      const grid = buildDynamicGrid(ignoreIds);
      const pts = findPath(grid, person.x, person.y, targetX, targetY);
      if (pts.length <= 1) return true;

      const segs = [];
      let totalLen = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
        if (len > 0.5) {
          segs.push({ ax: pts[i].x, ay: pts[i].y, bx: pts[i + 1].x, by: pts[i + 1].y, len, start: totalLen });
          totalLen += len;
        }
      }
      if (totalLen < 1) return true;
      const dur = Math.max(85, (totalLen / speed) * 1000);

      return animateDuration(dur, token, (t) => {
        const d = t * totalLen;
        let seg = segs[segs.length - 1];
        for (let i = 0; i < segs.length; i++) {
          if (d <= segs[i].start + segs[i].len) { seg = segs[i]; break; }
        }
        const lt = Math.min(1, Math.max(0, (d - seg.start) / seg.len));
        person.x = lerp(seg.ax, seg.bx, lt);
        person.y = lerp(seg.ay, seg.by, lt);
        const targetAng = Math.atan2(seg.by - seg.ay, seg.bx - seg.ax);
        person.angle = lerpAngle(person.angle, targetAng, 0.38);
        person.walkPhase += 0.34;
        if (onStep) onStep(person.x, person.y, t);
      });
    }

    async function returnPiecesWithHelper(person, pieceIds, durationMs, token) {
      if (token !== runToken) return false;
      const leadId = pieceIds[0];
      const leadState = pieceState[leadId];
      const leadOrig = PIECES_META[leadId];
      const gridNow = buildDynamicGrid([]);
      const padDist = leadOrig.kind === "table" ? 76 : (leadOrig.kind === "bench" ? 72 : 56);
      const startStand = standPointBeside(gridNow, leadState.cx, leadState.cy, person.x, person.y, padDist);

      if (!(await walkPersonTo(person, startStand.x, startStand.y, 680, token, []))) return false;

      const starts = {};
      for (const pid of pieceIds) starts[pid] = { ...pieceState[pid] };

      const gridAfter = buildDynamicGrid(pieceIds);
      markRotatedPiece(gridAfter, leadOrig, { cx: leadOrig.cx, cy: leadOrig.cy, rot: 0 }, PERSON_PAD);
      const endStand = standPointBeside(gridAfter, leadOrig.cx, leadOrig.cy, startStand.x, startStand.y, padDist);

      let canSlideTogether = lineOfSightFree(buildDynamicGrid(pieceIds), startStand.x, startStand.y, endStand.x, endStand.y);
      if (canSlideTogether) {
        for (const frac of [0.25, 0.5, 0.75]) {
          const px = lerp(startStand.x, endStand.x, frac);
          const py = lerp(startStand.y, endStand.y, frac);
          const lcx = lerp(starts[leadId].cx, leadOrig.cx, frac);
          const lcy = lerp(starts[leadId].cy, leadOrig.cy, frac);
          const lrot = (lerp(starts[leadId].rot, 0, frac) * Math.PI) / 180;
          const dx = px - lcx, dy = py - lcy;
          const lx = dx * Math.cos(lrot) + dy * Math.sin(lrot);
          const ly = -dx * Math.sin(lrot) + dy * Math.cos(lrot);
          if (Math.abs(lx) <= leadOrig.w / 2 + PERSON_PAD && Math.abs(ly) <= leadOrig.h / 2 + PERSON_PAD) {
            canSlideTogether = false;
            break;
          }
        }
      }

      return animateDuration(durationMs, token, (t) => {
        const e = easeInOutCubic(t);
        for (const pid of pieceIds) {
          const s = starts[pid], o = PIECES_META[pid];
          pieceState[pid].cx = lerp(s.cx, o.cx, e);
          pieceState[pid].cy = lerp(s.cy, o.cy, e);
          pieceState[pid].rot = lerp(s.rot, 0, e);
        }
        if (canSlideTogether) {
          person.x = lerp(startStand.x, endStand.x, e);
          person.y = lerp(startStand.y, endStand.y, e);
          person.walkPhase += 0.28;
        }
        person.angle = Math.atan2(pieceState[leadId].cy - person.y, pieceState[leadId].cx - person.x);
      });
    }

    function resetToInitial() {
      runToken++;
      scene.mode = "ready";
      scene.origBlend = 1;
      scene.messAlpha = 0;
      scene.lightsOn = true;
      scene.lightsDim = 0;
      scene.acOn = true;
      scene.mainTrashState = "clean";
      scene.bathTrashState = "clean";
      scene.closetAngle = 0;
      scene.closetTools = { broom: true, dustpan: true, mop: true, cloth: true };
      scene.sweepPile = { visible: false, x: 420, y: 500, size: 0 };
      scene.hallBags = 0;
      scene.cam = { zoom: 1, cx: W / 2, cy: H / 2 };
      scene.people.forEach((p, idx) => {
        p.visible = false;
        p.tool = null;
        p.x = HALL_EXIT.x + (idx === 0 ? -16 : 16);
        p.y = HALL_EXIT.y;
      });
      resetPiecesToOrig();
      generateAllMess();
      hideBannerImmediate();

      mainBtn.disabled = false;
      mainBtn.classList.remove("is-commit", "is-done");
      mainBtn.textContent = "מה קורה לחלל בזמן אירוע?";
      helperNote.textContent = "הפסנתר, הצמחים, המטבחון והמקרר נשארים במקומם.";
      replayBtn.hidden = true;
    }

    async function playEventMess() {
      if (scene.mode !== "ready") return;
      const token = ++runToken;
      scene.mode = "to_mess";
      mainBtn.disabled = true;
      mainBtn.textContent = "במהלך האירוע...";

      if (prefersReduced) {
        setPiecesToMess();
        scene.origBlend = 0;
        scene.messAlpha = 1;
        scene.mainTrashState = "full";
        scene.bathTrashState = "full";
        scene.mode = "mess";
        mainBtn.disabled = false;
        mainBtn.classList.add("is-commit");
        mainBtn.textContent = "אני מתחייב/ת להחזיר את החלל כמו שקיבלתי";
        return;
      }

      scene.origBlend = 0;
      scene.mainTrashState = "full";
      scene.bathTrashState = "full";

      const ok = await animateDuration(1250, token, (t) => {
        const e = easeInOutCubic(t);
        for (const pid of HALL_PIECE_IDS) {
          const orig = PIECES_META[pid], m = MESS_LAYOUT[pid];
          pieceState[pid].cx = lerp(orig.cx, m.cx, e);
          pieceState[pid].cy = lerp(orig.cy, m.cy, e);
          pieceState[pid].rot = lerp(0, m.rot, e);
        }
        scene.messAlpha = easeOutQuad(Math.max(0, (t - 0.18) / 0.82));
      });
      if (!ok) return;

      scene.mode = "mess";
      scene.messAlpha = 1;
      mainBtn.disabled = false;
      mainBtn.classList.add("is-commit");
      mainBtn.textContent = "אני מתחייב/ת להחזיר את החלל כמו שקיבלתי";
    }

    async function playCleanup() {
      if (scene.mode !== "mess") return;
      const token = ++runToken;
      scene.mode = "cleaning";
      mainBtn.disabled = true;
      mainBtn.textContent = "מחזירים את החלל...";
      replayBtn.hidden = true;

      if (prefersReduced) {
        const steps = [
          ["מחזירים ריהוט", "furniture", () => { resetPiecesToOrig(); }],
          ["ציוד נקיון נמצא בארון", "closet", () => { scene.closetAngle = 1.3; }],
          ["מנקים שולחנות ורצפה", "sweep", () => {
            for (const c of tableCrumbs) c.cleaned = 1;
            for (const d of floorDebris) d.swept = 1;
          }],
          ["מנקים את השירותים", "bathroom", () => {
            for (const tp of bathToiletPaper) tp.cleaned = 1;
            for (const fp of bathFootprints) fp.cleaned = 1;
            scene.bathTrashState = "fresh";
          }],
          ["מחליפים שקית זבל", "trash", () => { scene.mainTrashState = "fresh"; }],
          ["מכבים מזגן ואורות", "power", () => {
            scene.closetAngle = 0;
            scene.acOn = false;
            scene.lightsOn = false;
            scene.lightsDim = 1;
            scene.origBlend = 1;
          }]
        ];
        for (const [txt, ico, fn] of steps) {
          if (!(await showActionBanner(txt, ico, token))) return;
          fn();
          if (!(await waitMs(400, token))) return;
        }
        finishCleanup();
        return;
      }

      const p1 = scene.people[0];
      const p2 = scene.people[1];
      p1.visible = true; p1.x = HALL_EXIT.x - 16; p1.y = HALL_EXIT.y; p1.angle = -Math.PI / 2; p1.tool = null;
      p2.visible = true; p2.x = HALL_EXIT.x + 18; p2.y = HALL_EXIT.y + 18; p2.angle = -Math.PI / 2; p2.tool = null;

      // ---- 1. FURNITURE BACK IN PLACE (FAST!) ----
      if (!(await showActionBanner("מחזירים ריהוט", "furniture", token))) return;

      const entered = await Promise.all([
        walkPersonTo(p1, 616, 855, 680, token),
        walkPersonTo(p2, 636, 785, 680, token)
      ]);
      if (!entered.every(Boolean)) return;

      const wave1 = await Promise.all([
        (async () => {
          if (!(await returnPiecesWithHelper(p1, ["armchair_right", "armchair_left"], 310, token))) return false;
          if (!(await returnPiecesWithHelper(p1, ["bench_bottom"], 320, token))) return false;
          if (!(await returnPiecesWithHelper(p1, ["chair_l4", "chair_l5", "chair_l6"], 340, token))) return false;
          return true;
        })(),
        (async () => {
          if (!(await returnPiecesWithHelper(p2, ["bench_top"], 290, token))) return false;
          if (!(await returnPiecesWithHelper(p2, ["chair_r4", "chair_r5", "chair_r6"], 340, token))) return false;
          if (!(await returnPiecesWithHelper(p2, ["chair_r1", "chair_r2", "chair_r3"], 320, token))) return false;
          return true;
        })()
      ]);
      if (!wave1.every(Boolean)) return;

      if (!(await returnPiecesWithHelper(p2, ["table_right"], 360, token))) return;
      const wave2 = await Promise.all([
        (async () => {
          if (!(await returnPiecesWithHelper(p1, ["table_left"], 350, token))) return false;
          if (!(await returnPiecesWithHelper(p1, ["chair_l1", "chair_l2", "chair_l3"], 320, token))) return false;
          return true;
        })(),
        walkPersonTo(p2, 622, 825, 660, token)
      ]);
      if (!wave2.every(Boolean)) return;

      if (!(await waitMs(220, token))) return;

      // ---- 2. WHEELED WOODEN CLOSET ----
      if (!(await showActionBanner("ציוד נקיון נמצא בארון", "closet", token))) return;

      const zoomCloset = animateCamera(1.55, 690, 995, 420, token);
      const walkCloset = Promise.all([
        walkPersonTo(p1, CLOSET_STAND.x, CLOSET_STAND.y, 620, token),
        walkPersonTo(p2, 618, 1030, 620, token)
      ]);
      if (!(await Promise.all([zoomCloset, walkCloset])).every(Boolean)) return;

      p1.angle = 0;
      if (!(await animateDuration(420, token, (t) => {
        scene.closetAngle = easeInOutCubic(t) * 1.32;
      }))) return;

      if (!(await waitMs(150, token))) return;
      scene.closetTools.broom = false;
      scene.closetTools.dustpan = false;
      p1.tool = "broom";

      if (!(await walkPersonTo(p2, 650, 965, 560, token))) return;
      p2.angle = 0;
      if (!(await waitMs(120, token))) return;
      scene.closetTools.cloth = false;
      p2.tool = "cloth";

      if (!(await animateCamera(1, W / 2, H / 2, 400, token))) return;
      if (!(await waitMs(200, token))) return;

      // ---- 3. WIPE TABLES & SWEEP FLOOR ----
      if (!(await showActionBanner("מנקים שולחנות ורצפה", "sweep", token))) return;

      const wipeTablesTask = (async () => {
        const stops = [
          { x: 388, y: 525, tid: "table_right" },
          { x: 388, y: 365, tid: "table_right" },
          { x: 380, y: 365, tid: "table_left" },
          { x: 380, y: 525, tid: "table_left" }
        ];
        for (const st of stops) {
          if (!(await walkPersonTo(p2, st.x, st.y, 620, token))) return false;
          const tbl = pieceState[st.tid];
          p2.angle = Math.atan2(tbl.cy - p2.y, tbl.cx - p2.x);
          if (!(await animateDuration(280, token, () => {
            p2.walkPhase += 0.36;
            for (const c of tableCrumbs) {
              if (c.tableId !== st.tid) continue;
              if (Math.abs(tbl.cy + c.ly - st.y) < 135) c.cleaned = Math.min(1, c.cleaned + 0.22);
            }
          }))) return false;
        }
        for (const c of tableCrumbs) c.cleaned = 1;
        p2.tool = null;
        return walkPersonTo(p2, 680, 1065, 620, token);
      })();

      const sweepFloorTask = (async () => {
        const waypoints = [
          [130, 565], [130, 355], [384, 296], [384, 575],
          [622, 575], [622, 300], [622, 725], [755, 795]
        ];
        scene.sweepPile.visible = true;
        scene.sweepPile.size = 0;

        for (const [wx, wy] of waypoints) {
          const ok = await walkPersonTo(p1, wx, wy, 650, token, [], (px, py) => {
            scene.sweepPile.x = px + Math.cos(p1.angle) * 34;
            scene.sweepPile.y = py + Math.sin(p1.angle) * 34;
            let sweptCount = 0;
            for (const d of floorDebris) {
              if (d.swept < 1 && Math.hypot(d.x - px, d.y - py) < 125) {
                d.swept = Math.min(1, d.swept + 0.4);
              }
              if (d.swept >= 0.8) sweptCount++;
            }
            scene.sweepPile.size = Math.min(1, sweptCount / 45);
          });
          if (!ok) return false;
        }
        for (const d of floorDebris) d.swept = 1;

        p1.tool = "dustpan";
        if (!(await animateDuration(280, token, (t) => {
          scene.sweepPile.size = Math.max(0, 1 - t * 1.4);
        }))) return false;
        scene.sweepPile.visible = false;

        if (!(await walkPersonTo(p1, MAIN_TRASH_STND.x, MAIN_TRASH_STND.y, 620, token))) return false;
        p1.angle = 0;
        if (!(await waitMs(180, token))) return false;
        p1.tool = null;
        return true;
      })();

      if (!(await Promise.all([wipeTablesTask, sweepFloorTask])).every(Boolean)) return;
      if (!(await waitMs(220, token))) return;

      // ---- 4. BATHROOM CLEANUP (ZOOMED) ----
      if (!(await showActionBanner("מנקים את השירותים", "bathroom", token))) return;

      const zoomBath = animateCamera(1.75, 835, 1085, 420, token);
      const p1GetMop = (async () => {
        if (!(await walkPersonTo(p1, 646, 978, 620, token))) return false;
        p1.angle = 0;
        if (!(await waitMs(140, token))) return false;
        scene.closetTools.mop = false;
        p1.tool = "mop";
        return true;
      })();
      if (!(await Promise.all([zoomBath, p1GetMop])).every(Boolean)) return;

      const bathTrashAndPaper = (async () => {
        if (!(await walkPersonTo(p2, 855, 1082, 520, token))) return false;
        for (const tp of bathToiletPaper) {
          if (!(await walkPersonTo(p2, Math.max(816, Math.min(930, tp.x)), Math.max(1006, Math.min(1134, tp.y)), 560, token))) return false;
          tp.cleaned = 1;
        }
        if (!(await walkPersonTo(p2, BATH_TRASH_STND.x, BATH_TRASH_STND.y, 520, token))) return false;
        p2.angle = Math.PI / 2;
        if (!(await waitMs(220, token))) return false;
        scene.bathTrashState = "empty";
        p2.tool = "bag_full_small";

        if (!(await walkPersonTo(p2, HALL_BAG_SPOT.x, HALL_BAG_SPOT.y, 560, token))) return false;
        scene.hallBags = 1;
        p2.tool = "bag_fresh";
        if (!(await waitMs(160, token))) return false;

        if (!(await walkPersonTo(p2, BATH_TRASH_STND.x, BATH_TRASH_STND.y, 560, token))) return false;
        p2.angle = Math.PI / 2;
        if (!(await waitMs(220, token))) return false;
        scene.bathTrashState = "fresh";
        p2.tool = null;

        return walkPersonTo(p2, 715, 1085, 560, token);
      })();

      if (!(await bathTrashAndPaper)) return;

      const mopWaypoints = [
        [835, 1075], [895, 1075], [920, 1025], [848, 1018], [842, 1118], [892, 1116]
      ];
      for (const [mx, my] of mopWaypoints) {
        const ok = await walkPersonTo(p1, mx, my, 480, token, [], (px, py) => {
          for (const fp of bathFootprints) {
            if (fp.cleaned < 1 && Math.hypot(fp.x - px, fp.y - py) < 62) {
              fp.cleaned = Math.min(1, fp.cleaned + 0.38);
              if (fp.cleaned >= 0.95) bathSparkles.push({ x: fp.x, y: fp.y, born: performance.now() });
            }
          }
        });
        if (!ok) return;
      }
      for (const fp of bathFootprints) fp.cleaned = 1;
      if (!(await waitMs(180, token))) return;

      if (!(await walkPersonTo(p1, 695, 1045, 580, token))) return;
      if (!(await animateCamera(1, W / 2, H / 2, 400, token))) return;
      if (!(await waitMs(220, token))) return;

      // ---- 5. MAIN BLACK TRASH CAN BAG SWAP (ZOOMED) ----
      if (!(await showActionBanner("מחליפים שקית זבל", "trash", token))) return;

      if (!(await Promise.all([
        animateCamera(1.9, 830, 835, 420, token),
        walkPersonTo(p2, MAIN_TRASH_STND.x, MAIN_TRASH_STND.y, 600, token)
      ])).every(Boolean)) return;

      p2.angle = 0;
      if (!(await waitMs(240, token))) return;
      scene.mainTrashState = "empty";
      p2.tool = "bag_full";
      if (!(await waitMs(320, token))) return;

      if (!(await animateCamera(1.25, 745, 985, 340, token))) return;
      if (!(await walkPersonTo(p2, HALL_BAG_SPOT.x + 26, HALL_BAG_SPOT.y, 600, token))) return;
      scene.hallBags = 2;
      p2.tool = "bag_fresh";
      if (!(await waitMs(180, token))) return;

      if (!(await Promise.all([
        walkPersonTo(p2, MAIN_TRASH_STND.x, MAIN_TRASH_STND.y, 600, token),
        animateCamera(1.9, 830, 835, 420, token)
      ])).every(Boolean)) return;

      p2.angle = 0;
      if (!(await waitMs(240, token))) return;
      scene.mainTrashState = "fresh";
      p2.tool = null;
      if (!(await waitMs(360, token))) return;

      if (!(await animateCamera(1, W / 2, H / 2, 400, token))) return;
      if (!(await waitMs(220, token))) return;

      // ---- 6. CLOSE CLOSET, AC & LIGHTS OFF (STAY OFF!), EXIT WITH BAGS ----
      if (!(await showActionBanner("מכבים מזגן ואורות", "power", token))) return;

      if (!(await walkPersonTo(p1, CLOSET_STAND.x, CLOSET_STAND.y, 600, token))) return;
      p1.angle = 0;
      p1.tool = null;
      scene.closetTools = { broom: true, dustpan: true, mop: true, cloth: true };
      if (!(await waitMs(150, token))) return;

      if (!(await animateDuration(380, token, (t) => {
        scene.closetAngle = (1 - easeInOutCubic(t)) * 1.32;
      }))) return;

      const powerAndExit = await Promise.all([
        (async () => {
          if (!(await walkPersonTo(p2, SWITCH_POS.x, SWITCH_POS.y, 600, token))) return false;
          p2.angle = Math.PI / 2;
          if (!(await waitMs(180, token))) return false;
          scene.acOn = false;
          if (!(await waitMs(240, token))) return false;
          scene.lightsOn = false;
          if (!(await animateDuration(420, token, (t) => {
            scene.lightsDim = easeOutQuad(t);
          }))) return false;
          if (!(await walkPersonTo(p2, HALL_BAG_SPOT.x + 26, HALL_BAG_SPOT.y, 580, token))) return false;
          scene.hallBags = Math.max(0, scene.hallBags - 1);
          p2.tool = "bag_full";
          if (!(await walkPersonTo(p2, HALL_EXIT.x + 18, HALL_EXIT.y, 560, token))) return false;
          p2.visible = false;
          return true;
        })(),
        (async () => {
          if (!(await walkPersonTo(p1, HALL_BAG_SPOT.x, HALL_BAG_SPOT.y, 580, token))) return false;
          if (!(await waitMs(650, token))) return false;
          scene.hallBags = Math.max(0, scene.hallBags - 1);
          p1.tool = "bag_full_small";
          if (!(await walkPersonTo(p1, HALL_EXIT.x - 16, HALL_EXIT.y, 560, token))) return false;
          p1.visible = false;
          return true;
        })()
      ]);
      if (!powerAndExit.every(Boolean)) return;

      scene.hallBags = 0;
      if (!(await waitMs(240, token))) return;

      const okEnd = await animateDuration(480, token, (t) => {
        scene.origBlend = easeInOutCubic(t);
      });
      if (!okEnd) return;

      finishCleanup();
    }

    function finishCleanup() {
      scene.mode = "done";
      scene.origBlend = 1;
      scene.lightsOn = false;
      scene.acOn = false;
      scene.lightsDim = 1; // Lights stay OFF at the end
      scene.closetAngle = 0;
      scene.hallBags = 0;
      scene.cam = { zoom: 1, cx: W / 2, cy: H / 2 };
      scene.people.forEach((p) => { p.visible = false; p.tool = null; });
      showDoneBanner("החלל מוכן");
      mainBtn.disabled = true;
      mainBtn.classList.remove("is-commit");
      mainBtn.classList.add("is-done");
      mainBtn.textContent = "ככה החלל נראה בסיום השימוש";
      helperNote.textContent = "";
      replayBtn.hidden = false;
    }

    const DRAW_ORDER = [
      ...HALL_PIECE_IDS.filter((k) => PIECES_META[k].kind === "chair"),
      ...HALL_PIECE_IDS.filter((k) => PIECES_META[k].kind !== "chair")
    ];

    function drawFloorDebris() {
      if (scene.messAlpha <= 0.01) return;
      ctx.save();
      for (const d of floorDebris) {
        const a = scene.messAlpha * (1 - d.swept);
        if (a <= 0.02) continue;
        ctx.globalAlpha = a;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        if (d.type === "confetti") {
          ctx.fillStyle = d.color;
          ctx.fillRect(-d.size, -d.size * 0.55, d.size * 2, d.size * 1.1);
        } else if (d.type === "paper") {
          ctx.fillStyle = d.color;
          ctx.strokeStyle = "#9B9688";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-d.size, -d.size * 0.3);
          ctx.lineTo(-d.size * 0.2, -d.size * 0.9);
          ctx.lineTo(d.size * 0.9, -d.size * 0.2);
          ctx.lineTo(d.size * 0.4, d.size * 0.8);
          ctx.lineTo(-d.size * 0.7, d.size * 0.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(0, 0, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }

    function drawTableCrumbs() {
      if (scene.messAlpha <= 0.01) return;
      ctx.save();
      for (const c of tableCrumbs) {
        const a = scene.messAlpha * (1 - c.cleaned);
        if (a <= 0.02) continue;
        const st = pieceState[c.tableId];
        const rad = (st.rot * Math.PI) / 180;
        const wx = st.cx + c.lx * Math.cos(rad) - c.ly * Math.sin(rad);
        const wy = st.cy + c.lx * Math.sin(rad) + c.ly * Math.cos(rad);
        ctx.globalAlpha = a;
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(c.rot + rad);
        if (c.type === "scrap") {
          ctx.fillStyle = "#F7F4EC";
          ctx.strokeStyle = "#8C7D6B";
          ctx.lineWidth = 0.8;
          ctx.fillRect(-c.size, -c.size * 0.7, c.size * 2, c.size * 1.4);
          ctx.strokeRect(-c.size, -c.size * 0.7, c.size * 2, c.size * 1.4);
        } else {
          ctx.fillStyle = "#6B4A2B";
          ctx.beginPath();
          ctx.arc(0, 0, c.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }

    function drawSweepPile() {
      if (!scene.sweepPile.visible || scene.sweepPile.size <= 0.03) return;
      const { x, y, size } = scene.sweepPile;
      ctx.save();
      ctx.translate(x, y);
      const r = 6 + size * 13;
      ctx.fillStyle = "rgba(128, 108, 84, 0.85)";
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.72, 0.3, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        ctx.fillRect(Math.cos(i * 1.1) * r * 0.55 - 2, Math.sin(i * 1.3) * r * 0.45 - 1.5, 4, 2.5);
      }
      ctx.restore();
    }

    function drawBathroomMess(now) {
      if (scene.messAlpha <= 0.01 && bathSparkles.length === 0) return;
      ctx.save();
      for (const fp of bathFootprints) {
        const a = scene.messAlpha * (1 - fp.cleaned);
        if (a <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = a * 0.82;
        ctx.translate(fp.x, fp.y);
        ctx.rotate(fp.rot);
        ctx.fillStyle = "#524336";
        ctx.beginPath();
        ctx.ellipse(4, 0, 7.5, 4.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-6, 0.5, 4.2, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(82, 67, 54, 0.35)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 6.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const tp of bathToiletPaper) {
        const a = scene.messAlpha * (1 - tp.cleaned);
        if (a <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(tp.x, tp.y);
        ctx.rotate(tp.rot);
        ctx.scale(tp.s, tp.s);
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = "#A9A498";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-8, -4);
        ctx.lineTo(-1, -7);
        ctx.lineTo(9, -3);
        ctx.lineTo(6, 5);
        ctx.lineTo(-5, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#D5D2C8";
        ctx.beginPath();
        ctx.moveTo(-4, -1);
        ctx.lineTo(4, 2);
        ctx.stroke();
        ctx.restore();
      }
      for (const sp of bathSparkles) {
        const age = (now - sp.born) / 1000;
        if (age < 0 || age > 1) continue;
        const a = Math.sin(age * Math.PI) * 0.85;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(sp.x, sp.y);
        ctx.strokeStyle = "#76B8D6";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, 0); ctx.lineTo(6, 0);
        ctx.moveTo(0, -6); ctx.lineTo(0, 6);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawMainBlackTrashCan() {
      const { x, y } = MAIN_TRASH;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.arc(2.5, 3.5, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1E2226";
      ctx.strokeStyle = "#0F1113";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (scene.mainTrashState === "full") {
        ctx.fillStyle = "#2E343B";
        ctx.beginPath();
        ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ECE7DA";
        ctx.beginPath();
        ctx.arc(-5, -3, 5, 0, Math.PI * 2);
        ctx.arc(5, 3, 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#D97757";
        ctx.fillRect(-2, -8, 6, 3.5);
        ctx.fillStyle = "#4A89B8";
        ctx.fillRect(-7, 4, 5, 3);
      } else if (scene.mainTrashState === "empty") {
        ctx.fillStyle = "#31363B";
        ctx.beginPath();
        ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#4A5056";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.stroke();
      } else if (scene.mainTrashState === "fresh") {
        ctx.fillStyle = "#D8EEF7";
        ctx.strokeStyle = "#5B9AB8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#EFF8FC";
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#2B3036";
        ctx.beginPath();
        ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawBathroomBinOverlay() {
      if (scene.bathTrashState === "clean" || scene.origBlend > 0.98) return;
      const { x, y } = BATH_TRASH;
      ctx.save();
      ctx.globalAlpha = 1 - scene.origBlend;
      ctx.translate(x, y);
      if (scene.bathTrashState === "full") {
        ctx.fillStyle = "#30353A";
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(-5, -3, 5.5, 0, Math.PI * 2);
        ctx.arc(5, 2, 5, 0, Math.PI * 2);
        ctx.arc(0, -6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (scene.bathTrashState === "empty") {
        ctx.fillStyle = "#4A4E52";
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
      } else if (scene.bathTrashState === "fresh") {
        ctx.fillStyle = "#D8EEF7";
        ctx.strokeStyle = "#5B9AB8";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#EFF8FC";
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawWheeledCloset() {
      const p = PIECES_META.wooden_closet;
      ctx.save();
      if (scene.closetAngle > 0.04) {
        ctx.save();
        ctx.fillStyle = "#DFD8C8";
        ctx.strokeStyle = "#8C7D6B";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(p.x + 2, p.y + 2, p.w - 4, p.h - 4);
        ctx.setLineDash([]);
        if (scene.closetTools.broom) {
          ctx.strokeStyle = "#8C5A2B";
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(p.x + 16, p.y + 18);
          ctx.lineTo(p.x + 62, p.y + 18);
          ctx.stroke();
          ctx.fillStyle = "#D4A359";
          ctx.strokeStyle = "#2A241E";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(p.x + 58, p.y + 9, 10, 18, 3);
          ctx.fill();
          ctx.stroke();
        }
        if (scene.closetTools.dustpan) {
          ctx.fillStyle = "#4A89B8";
          ctx.strokeStyle = "#1E1E1E";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(p.x + 20, p.y + 34, 22, 18, 3);
          ctx.fill();
          ctx.stroke();
        }
        if (scene.closetTools.mop) {
          ctx.strokeStyle = "#6F8B9C";
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(p.x + 48, p.y + 44);
          ctx.lineTo(p.x + 84, p.y + 44);
          ctx.stroke();
          ctx.fillStyle = "#DCEEF6";
          ctx.strokeStyle = "#2A3E4C";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(p.x + 80, p.y + 32, 11, 24, 3);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.translate(CLOSET_PIVOT.x, CLOSET_PIVOT.y);
      ctx.rotate(-scene.closetAngle);
      if (scene.closetAngle > 0.05) {
        ctx.fillStyle = "#2C2C2C";
        ctx.beginPath();
        ctx.arc(-p.w + 8, p.h - 4, 4, 0, Math.PI * 2);
        ctx.arc(-10, p.h - 4, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.drawImage(images.wooden_closet, p.x - CLOSET_PIVOT.x, p.y - CLOSET_PIVOT.y, p.w, p.h);
      ctx.restore();
    }

    function drawHallCollectedBags() {
      if (scene.hallBags <= 0) return;
      ctx.save();
      const spots = [
        { x: HALL_BAG_SPOT.x, y: HALL_BAG_SPOT.y, r: 10 },
        { x: HALL_BAG_SPOT.x + 24, y: HALL_BAG_SPOT.y + 4, r: 13 }
      ];
      for (let i = 0; i < Math.min(2, scene.hallBags); i++) {
        const b = spots[i];
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.beginPath();
        ctx.arc(b.x + 2, b.y + 3, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#262B30";
        ctx.strokeStyle = "#111";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#4E565E";
        ctx.beginPath();
        ctx.arc(b.x - 2, b.y - 2, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawAcAndSwitch(now) {
      if (scene.origBlend > 0.98) return;
      const alpha = 1 - scene.origBlend;
      ctx.save();
      ctx.globalAlpha = alpha;
      const ac = AC_UNIT;
      ctx.fillStyle = "#F5F4F0";
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ac.x - ac.w / 2, ac.y, ac.w, ac.h, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = scene.acOn ? "#2EA66B" : "#B0ACA0";
      ctx.beginPath();
      ctx.arc(ac.x + ac.w / 2 - 10, ac.y + ac.h / 2, 3, 0, Math.PI * 2);
      ctx.fill();

      if (scene.acOn && !prefersReduced) {
        const phase = (now * 0.002) % 1;
        ctx.strokeStyle = "rgba(74, 152, 198, 0.42)";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        for (let i = -1; i <= 1; i++) {
          const bx = ac.x + i * 24;
          const by = ac.y + ac.h + 6 + phase * 18;
          ctx.globalAlpha = alpha * Math.sin(phase * Math.PI) * 0.75;
          ctx.beginPath();
          ctx.moveTo(bx - 4, by);
          ctx.quadraticCurveTo(bx, by + 6, bx + 4, by + 12);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#F5F4F0";
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(SWITCH_POS.x - 10, 888, 20, 10, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = scene.lightsOn ? "#F0B941" : "#9E9A90";
      ctx.beginPath();
      ctx.arc(SWITCH_POS.x, 893, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawPerson(p, now) {
      if (!p.visible) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const swing = Math.sin(p.walkPhase) * 3;

      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.beginPath();
      ctx.ellipse(2, 3, 14, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      if (p.tool === "broom") {
        const osc = Math.sin(now * 0.028) * 0.38;
        ctx.save();
        ctx.rotate(osc);
        ctx.strokeStyle = "#8C5A2B";
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-4, 6);
        ctx.lineTo(30, -2);
        ctx.stroke();
        ctx.fillStyle = "#D4A359";
        ctx.strokeStyle = "#2A241E";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(27, -14, 9, 24, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (p.tool === "dustpan") {
        ctx.fillStyle = "#4A89B8";
        ctx.strokeStyle = "#1E1E1E";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(14, -9, 15, 18, 3);
        ctx.fill();
        ctx.stroke();
      } else if (p.tool === "mop") {
        const osc = Math.sin(now * 0.026) * 0.38;
        ctx.save();
        ctx.rotate(osc);
        ctx.strokeStyle = "#6F8B9C";
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-4, 5);
        ctx.lineTo(29, -1);
        ctx.stroke();
        ctx.fillStyle = "#DCEEF6";
        ctx.strokeStyle = "#2A3E4C";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(26, -15, 10, 28, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (p.tool === "cloth") {
        const osc = Math.sin(now * 0.032) * 5;
        ctx.fillStyle = "#F4E29B";
        ctx.strokeStyle = "#7D6A2A";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(14, -6 + osc, 11, 12, 3);
        ctx.fill();
        ctx.stroke();
      } else if (p.tool === "bag_full" || p.tool === "bag_full_small") {
        const r = p.tool === "bag_full" ? 13 : 9.5;
        ctx.fillStyle = "#24292E";
        ctx.strokeStyle = "#0F1113";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(21, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.tool === "bag_fresh") {
        ctx.fillStyle = "#D8EEF7";
        ctx.strokeStyle = "#4B86A3";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(14, -8, 14, 16, 4);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = "#F0C9A6";
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(10 + swing * 0.4, -12, 4.2, 0, Math.PI * 2);
      ctx.arc(10 - swing * 0.4, 12, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = p.shirt;
      ctx.strokeStyle = "#1E1E1E";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 15.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.arc(2, 0, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawLightsOffOverlay() {
      if (scene.lightsDim <= 0.005) return;
      ctx.save();
      ctx.fillStyle = `rgba(18, 26, 38, ${(scene.lightsDim * 0.46).toFixed(3)})`;
      ctx.fillRect(24, 24, 960, 1206);
      ctx.restore();
    }

    function render(now) {
      if (loadedCount < totalAssets) {
        if (onScreen) requestAnimationFrame(render); else rafOn = false;
        return;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.save();

      const { zoom, cx, cy } = scene.cam;
      if (zoom > 1.001) {
        ctx.translate(W / 2, H / 2);
        ctx.scale(zoom, zoom);
        ctx.translate(-cx, -cy);
      }

      if (scene.origBlend >= 0.999) {
        ctx.drawImage(images.floor_orig, 0, 0, W, H);
        drawMainBlackTrashCan();
        drawLightsOffOverlay();
      } else {
        ctx.drawImage(images.floor_base, 0, 0, W, H);
        drawFloorDebris();
        drawBathroomMess(now);
        drawBathroomBinOverlay();
        drawMainBlackTrashCan();
        drawHallCollectedBags();
        drawWheeledCloset();

        for (const pid of DRAW_ORDER) {
          const p = PIECES_META[pid];
          const st = pieceState[pid];
          ctx.save();
          ctx.translate(st.cx, st.cy);
          ctx.rotate((st.rot * Math.PI) / 180);
          ctx.drawImage(images[pid], -p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }

        drawTableCrumbs();
        drawSweepPile();
        drawAcAndSwitch(now);

        for (const person of scene.people) {
          drawPerson(person, now);
        }

        if (scene.origBlend > 0.005) {
          ctx.save();
          ctx.globalAlpha = scene.origBlend;
          ctx.drawImage(images.floor_orig, 0, 0, W, H);
          drawMainBlackTrashCan();
          ctx.restore();
        }

        drawLightsOffOverlay();
      }

      ctx.restore();
      if (onScreen) requestAnimationFrame(render); else rafOn = false;
    }

    mainBtn.addEventListener("click", () => {
      if (scene.mode === "ready") playEventMess();
      else if (scene.mode === "mess") playCleanup();
    });

    replayBtn.addEventListener("click", () => {
      resetToInitial();
    });

    // Load the pictures only when the widget gets near the screen,
    // and draw only while it is on screen.
    let rafOn = false, onScreen = false, started = false;
    function kick() {
      if (!rafOn && onScreen && loadedCount === totalAssets) { rafOn = true; requestAnimationFrame(render); }
    }
    function seen(on) {
      onScreen = on;
      if (!on) return;
      if (!started) { started = true; loadAllImages(() => { resetToInitial(); kick(); }); }
      else kick();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => seen(es[es.length - 1].isIntersecting), { rootMargin: "300px 0px" }).observe(root);
    } else seen(true);
  };

window.KBCL_ASSETS={"armchair_left":"clean/a/armchair_left.webp","armchair_right":"clean/a/armchair_right.webp","bench_bottom":"clean/a/bench_bottom.webp","bench_top":"clean/a/bench_top.webp","chair_l1":"clean/a/chair_l1.webp","chair_l2":"clean/a/chair_l2.webp","chair_l3":"clean/a/chair_l3.webp","chair_l4":"clean/a/chair_l4.webp","chair_l5":"clean/a/chair_l5.webp","chair_l6":"clean/a/chair_l6.webp","chair_r1":"clean/a/chair_r1.webp","chair_r2":"clean/a/chair_r2.webp","chair_r3":"clean/a/chair_r3.webp","chair_r4":"clean/a/chair_r4.webp","chair_r5":"clean/a/chair_r5.webp","chair_r6":"clean/a/chair_r6.webp","floor_base":"clean/a/floor_base.webp","floor_orig":"clean/a/floor_orig.webp","table_left":"clean/a/table_left.webp","table_right":"clean/a/table_right.webp","wooden_closet":"clean/a/wooden_closet.webp"};
(function(){try{var r=document.querySelector("#clean .kbcl");if(r&&window.kbCleanInit)kbCleanInit(r,window.KBCL_ASSETS)}catch(e){}})();
