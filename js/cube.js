// Mô hình rubik 3x3: mỗi ô màu (sticker) có vị trí (x,y,z) và hướng pháp tuyến.
// Trục: x sang phải, y lên trên, z hướng về người xem (mặt trước).
// Màu: U vàng, D trắng, F xanh lá, B xanh dương, R cam, L đỏ.
(function (root) {
  const FACES = {
    U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1]
  };
  const COLORS = { U: '#ffd500', D: '#ffffff', F: '#00a651', B: '#0a5cff', R: '#ff7a00', L: '#e6261f' };

  function solved() {
    const s = [];
    for (const f in FACES) {
      const n = FACES[f];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        let p;
        if (n[0]) p = [n[0], a, b];
        else if (n[1]) p = [a, n[1], b];
        else p = [a, b, n[2]];
        s.push({ p, n: n.slice(), c: f });
      }
    }
    return s;
  }

  // xoay vector v quanh trục (0=x,1=y,2=z) một góc q*90 độ (q = 1 hoặc -1)
  function rot(v, axis, q) {
    const [x, y, z] = v;
    const s = q; // sin(±90)
    if (axis === 0) return [x, -s * z, s * y];
    if (axis === 1) return [s * z, y, -s * x];
    return [-s * y, s * x, z];
  }

  // định nghĩa bước xoay: trục, chiều (theo quy tắc tay phải), điều kiện lớp
  const MOVES = {
    R: [0, -1, p => p[0] === 1], L: [0, 1, p => p[0] === -1], M: [0, 1, p => p[0] === 0],
    U: [1, -1, p => p[1] === 1], D: [1, 1, p => p[1] === -1], E: [1, 1, p => p[1] === 0],
    F: [2, -1, p => p[2] === 1], B: [2, 1, p => p[2] === -1], S: [2, -1, p => p[2] === 0],
    r: [0, -1, p => p[0] >= 0], l: [0, 1, p => p[0] <= 0],
    u: [1, -1, p => p[1] >= 0], d: [1, 1, p => p[1] <= 0],
    f: [2, -1, p => p[2] >= 0], b: [2, 1, p => p[2] <= 0],
    x: [0, -1, () => true], y: [1, -1, () => true], z: [2, -1, () => true]
  };

  function parse(alg) {
    return String(alg).trim().split(/\s+/).filter(Boolean).map(t => {
      const m = t.match(/^([RLUDFBMESrludfbxyz])(2|'|2')?$/);
      if (!m) throw new Error('Ký hiệu lạ: ' + t);
      return { face: m[1], turns: m[2] === "'" ? 3 : (m[2] ? 2 : 1) };
    });
  }

  function apply(state, alg) {
    const s = state.map(o => ({ p: o.p.slice(), n: o.n.slice(), c: o.c }));
    for (const mv of parse(alg)) {
      const [axis, dir, sel] = MOVES[mv.face];
      for (let t = 0; t < mv.turns; t++) {
        for (const o of s) {
          if (sel(o.p)) { o.p = rot(o.p, axis, dir); o.n = rot(o.n, axis, dir); }
        }
      }
    }
    return s;
  }

  function invert(alg) {
    return parse(alg).reverse().map(m => m.face + (m.turns === 1 ? "'" : m.turns === 3 ? '' : '2')).join(' ');
  }

  // Lấy lưới 3x3 màu của một mặt theo cách nhìn chuẩn (sơ đồ trải phẳng)
  function faceGrid(state, f) {
    const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    const n = FACES[f];
    for (const o of state) {
      if (o.n[0] !== n[0] || o.n[1] !== n[1] || o.n[2] !== n[2]) continue;
      const [x, y, z] = o.p;
      let r, c;
      if (f === 'U') { c = x + 1; r = z + 1; }
      else if (f === 'D') { c = x + 1; r = 1 - z; }
      else if (f === 'F') { c = x + 1; r = 1 - y; }
      else if (f === 'B') { c = 1 - x; r = 1 - y; }
      else if (f === 'R') { c = 1 - z; r = 1 - y; }
      else { c = z + 1; r = 1 - y; }
      g[r][c] = o.c;
    }
    return g;
  }

  function isSolved(state) {
    return Object.keys(FACES).every(f => faceGrid(state, f).flat().every(c => c === faceGrid(state, f)[1][1]));
  }

  // Trộn ngẫu nhiên kiểu WCA (không xoay 2 lần liền cùng mặt hoặc cùng trục)
  function scramble(len = 20) {
    const faces = ['U', 'D', 'R', 'L', 'F', 'B'], axis = { U: 0, D: 0, R: 1, L: 1, F: 2, B: 2 };
    const out = []; let last = null, prev = null;
    while (out.length < len) {
      const f = faces[Math.floor(Math.random() * 6)];
      if (f === last) continue;
      if (prev && axis[f] === axis[last] && f === prev) continue;
      out.push(f + ['', "'", '2'][Math.floor(Math.random() * 3)]);
      prev = last; last = f;
    }
    return out.join(' ');
  }

  // Vẽ sơ đồ trải phẳng (net) bằng SVG
  function netSVG(state, size = 14) {
    const pos = { U: [1, 0], L: [0, 1], F: [1, 1], R: [2, 1], B: [3, 1], D: [1, 2] };
    const fs = size * 3 + 4;
    let out = `<svg viewBox="0 0 ${fs * 4} ${fs * 3}" class="net" role="img" aria-label="Sơ đồ rubik trải phẳng">`;
    for (const f in pos) {
      const g = faceGrid(state, f), [px, py] = pos[f];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        out += `<rect x="${px * fs + c * size + 1}" y="${py * fs + r * size + 1}" width="${size - 2}" height="${size - 2}" rx="2.5" fill="${COLORS[g[r][c]]}" stroke="#1a1a2e" stroke-width="1"/>`;
      }
    }
    return out + '</svg>';
  }

  // Vẽ khối nhìn 3D (mặt trên, trước, phải) — chỉ tô màu vàng nếu topOnly (để nhận diện OLL)
  function isoSVG(state, opts = {}) {
    const S = 26, ox = 90, oy = 18;
    const iso = (x, y) => [ox + (x - y) * S * 0.87, oy + (x + y) * S * 0.5];
    const col = c => {
      if (opts.ollOnly) return c === 'U' ? COLORS.U : '#9aa0aa';
      return COLORS[c];
    };
    let out = `<svg viewBox="0 0 180 175" class="iso" role="img" aria-label="Hình khối rubik">`;
    const U = faceGrid(state, 'U'), F = faceGrid(state, 'F'), R = faceGrid(state, 'R');
    const quad = (pts, fill) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="#1a1a2e" stroke-width="1.6" stroke-linejoin="round"/>`;
    // mặt trên: hàng r (sau→trước), cột c (trái→phải). Gốc sau-trái ở đỉnh trên.
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const a = iso(c, r), b = iso(c + 1, r), d = iso(c, r + 1), e = iso(c + 1, r + 1);
      out += quad([a, b, e, d], col(U[r][c]));
    }
    // mặt trước (cạnh trái-dưới), mặt phải (cạnh phải-dưới)
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const base = iso(c, 3), base2 = iso(c + 1, 3);
      const h = S;
      const p1 = [base[0], base[1] + r * h], p2 = [base2[0], base2[1] + r * h];
      const p3 = [base2[0], base2[1] + (r + 1) * h], p4 = [base[0], base[1] + (r + 1) * h];
      const fc = opts.ollOnly ? (r === 0 ? col(F[r][c]) : '#5c6370') : col(F[r][c]);
      out += quad([p1, p2, p3, p4], fc);
      const q = iso(3, c), q2 = iso(3, c + 1);
      const s1 = [q[0], q[1] + r * h], s2 = [q2[0], q2[1] + r * h];
      const s3 = [q2[0], q2[1] + (r + 1) * h], s4 = [q[0], q[1] + (r + 1) * h];
      const rv = R[r][2 - c];
      const rc = opts.ollOnly ? (r === 0 ? col(rv) : '#5c6370') : col(rv);
      out += quad([s1, s2, s3, s4], rc);
    }
    return out + '</svg>';
  }

  // Sơ đồ mặt trên kiểu OLL/PLL (nhìn từ trên + viền 4 phía)
  function topSVG(state, mode = 'oll') {
    const U = faceGrid(state, 'U');
    const F = faceGrid(state, 'F')[0], R = faceGrid(state, 'R')[0], B = faceGrid(state, 'B')[0], L = faceGrid(state, 'L')[0];
    const S = 30, o = 16;
    const fill = c => mode === 'oll' ? (c === 'U' ? COLORS.U : '#4a4f5c') : COLORS[c];
    let out = `<svg viewBox="0 0 122 122" class="top" role="img" aria-label="Mặt trên rubik">`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
      out += `<rect x="${o + c * S + 1}" y="${o + r * S + 1}" width="${S - 2}" height="${S - 2}" rx="4" fill="${fill(U[r][c])}" stroke="#1a1a2e" stroke-width="1.5"/>`;
    const strip = (cells, kind) => cells.map((c, i) => {
      let x, y, w, h;
      if (kind === 'B') { x = o + (2 - i) * S + 3; y = 3; w = S - 6; h = 10; }
      if (kind === 'F') { x = o + i * S + 3; y = o + 3 * S + 3; w = S - 6; h = 10; }
      if (kind === 'L') { x = 3; y = o + i * S + 3; w = 10; h = S - 6; }
      if (kind === 'R') { x = o + 3 * S + 3; y = o + (2 - i) * S + 3; w = 10; h = S - 6; }
      if (mode === 'oll' && c !== 'U') return '';
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill(c)}" stroke="#1a1a2e" stroke-width="1.2"/>`;
    }).join('');
    out += strip(B, 'B') + strip(F, 'F') + strip(L, 'L') + strip(R, 'R');
    return out + '</svg>';
  }

  const api = { solved, apply, invert, parse, faceGrid, isSolved, scramble, netSVG, isoSVG, topSVG, COLORS };
  if (typeof module !== 'undefined') module.exports = api; else root.Cube = api;
})(typeof window !== 'undefined' ? window : globalThis);
