// Linh vật Rubix: robot đầu khối rubik, đeo tai nghe, ăng-ten khối nhỏ, giày sneaker nhiều màu.
// Mascot.svg(pose) trả về chuỗi SVG. Các tư thế: idle, think, sad, sleep, fire, read, point,
// dance, thumbs, surprised, cheer, spin, wink, cry, love, shrug.
(function (root) {
  const C = { y: '#ffd500', r: '#e6261f', b: '#1e6bff', g: '#00a651', w: '#f5f7fb', o: '#ff7a00' };
  const FACE = [['b', 'r', 'y'], ['r', 'y', 'b'], ['w', 'b', 'g']];
  const INK = '#1a1a2e';
  let uid = 0;

  // pose: tay [vai, khuỷu] (độ, 0 = thẳng xuống, + = sang phải), chân, biểu cảm, đạo cụ
  const POSES = {
    idle:      { la: [-18, -8], ra: [18, 8], eyes: 'open', mouth: 'smile' },
    think:     { la: [-12, -4], ra: [38, 200], eyes: 'up', mouth: 'flat', props: ['question'], tilt: -6 },
    sad:       { la: [-6, 4], ra: [6, -4], eyes: 'sad', mouth: 'frown', brows: 'sad', tilt: 5 },
    cry:       { la: [-10, 20], ra: [10, -20], eyes: 'closed', mouth: 'frown', brows: 'sad', props: ['tears'] },
    sleep:     { la: [-6, 4], ra: [6, -4], eyes: 'closed', mouth: 'o-small', props: ['zzz'], tilt: 10 },
    fire:      { la: [-25, -12], ra: [100, 140], eyes: 'happy', mouth: 'open', props: ['flame'] },
    read:      { la: [-28, 62], ra: [28, -62], eyes: 'down', mouth: 'smile', props: ['book'] },
    point:     { la: [-18, -8], ra: [82, 92], eyes: 'open', mouth: 'smile', props: ['finger'], tilt: 4 },
    dance:     { la: [-140, -110], ra: [55, 120], legs: 'kick', eyes: 'happy', mouth: 'open', props: ['notes'], tilt: -8, lean: -6 },
    thumbs:    { la: [-18, -8], ra: [40, 165], eyes: 'wink', mouth: 'smile', props: ['thumb'] },
    surprised: { la: [-130, -170], ra: [130, 170], eyes: 'big', mouth: 'o', props: ['bang'] },
    cheer:     { la: [-125, -150], ra: [125, 150], legs: 'jump', eyes: 'happy', mouth: 'open', props: ['confetti'] },
    spin:      { la: [-35, 55], ra: [35, -55], eyes: 'focus', mouth: 'flat', props: ['minicube', 'swirl'] },
    wink:      { la: [-18, -8], ra: [120, 150], eyes: 'wink', mouth: 'smile', props: ['sparkle'] },
    love:      { la: [-35, 60], ra: [35, -60], eyes: 'heart', mouth: 'smile', props: ['hearts'] },
    shrug:     { la: [-70, -140], ra: [70, 140], eyes: 'half', mouth: 'flat', props: ['dots'] }
  };

  const rad = d => d * Math.PI / 180;
  const step = (x, y, a, len) => [x + Math.sin(rad(a)) * len, y + Math.cos(rad(a)) * len];

  function arm(sx, sy, a1, a2, side) {
    const [ex, ey] = step(sx, sy, a1, 22);
    const [hx, hy] = step(ex, ey, a2, 20);
    const band = side < 0 ? C.o : C.o;
    return {
      hx, hy, ex, ey,
      svg: `<path d="M${sx} ${sy}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
<path d="M${sx} ${sy}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#e9edf3" stroke-width="10" stroke-linecap="round"/>
<path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
<path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="4.5" fill="#3a3f55" stroke="${INK}" stroke-width="1.5"/>
<path d="M${step(ex, ey, a2, 11).map(v => v.toFixed(1)).join(' ')}L${step(ex, ey, a2, 15).map(v => v.toFixed(1)).join(' ')}" stroke="${band}" stroke-width="9"/>
<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="7.5" fill="#fff" stroke="${INK}" stroke-width="2"/>`
    };
  }

  function eye(cx, cy, type, flip) {
    const s = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"`;
    switch (type) {
      case 'closed': return `<path d="M${cx - 7} ${cy}q7 6 14 0" ${s}/>`;
      case 'happy': return `<path d="M${cx - 7} ${cy + 3}q7 -9 14 0" ${s}/>`;
      case 'half': return `<path d="M${cx - 7} ${cy}h14" ${s}/><path d="M${cx - 5} ${cy}a5 4 0 0 0 10 0" fill="${INK}"/>`;
      case 'heart': return `<path d="M${cx} ${cy + 7}l-7 -7a4 4 0 0 1 7 -5a4 4 0 0 1 7 5z" fill="#ff3b6b" stroke="${INK}" stroke-width="1.6"/>`;
      default: {
        const big = type === 'big' ? 1.25 : 1;
        let px = 0, py = 0;
        if (type === 'up') py = -3; if (type === 'down') py = 3; if (type === 'sad') py = 2;
        if (type === 'focus') px = flip ? -2 : 2;
        const rw = 8 * big, rh = 9.5 * big;
        return `<ellipse cx="${cx}" cy="${cy}" rx="${rw}" ry="${rh}" fill="#fff" stroke="${INK}" stroke-width="2"/>
<ellipse cx="${cx + px}" cy="${cy + py + 1}" rx="${5.2 * big}" ry="${6.4 * big}" fill="#1b2a6b"/>
<ellipse cx="${cx + px}" cy="${cy + py + 1}" rx="${3 * big}" ry="${3.8 * big}" fill="${INK}"/>
<circle cx="${cx + px - 1.8}" cy="${cy + py - 2}" r="${1.9 * big}" fill="#fff"/>`;
      }
    }
  }

  function mouth(cx, cy, type) {
    const s = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"`;
    switch (type) {
      case 'open': return `<path d="M${cx - 8} ${cy - 2}q8 12 16 0z" fill="#7a1530" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${cx - 4} ${cy + 3}q4 3 8 0" fill="#ff7a8a"/>`;
      case 'frown': return `<path d="M${cx - 7} ${cy + 4}q7 -8 14 0" ${s}/>`;
      case 'flat': return `<path d="M${cx - 6} ${cy + 1}h12" ${s}/>`;
      case 'o': return `<ellipse cx="${cx}" cy="${cy + 1}" rx="4.5" ry="5.5" fill="#7a1530" stroke="${INK}" stroke-width="2"/>`;
      case 'o-small': return `<ellipse cx="${cx}" cy="${cy + 1}" rx="2.6" ry="3" fill="#7a1530" stroke="${INK}" stroke-width="1.6"/>`;
      default: return `<path d="M${cx - 8} ${cy - 1}q8 9 16 0" ${s}/>`;
    }
  }

  function head(p) {
    // khối lập phương: mặt trước 90x90 tại (52,48); mặt trên & phải nghiêng
    const x0 = 52, y0 = 48, S = 30;
    let g = `<polygon points="${x0},${y0} ${x0 + 90},${y0} ${x0 + 104},${y0 - 13} ${x0 + 14},${y0 - 13}" fill="#22243a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const topCols = ['g', 'y', 'r'];
    for (let i = 0; i < 3; i++) {
      const a = x0 + 4 + i * 29.5, b = a + 25;
      g += `<polygon points="${a + 3},${y0 - 3} ${b + 3},${y0 - 3} ${b + 12},${y0 - 11} ${a + 12},${y0 - 11}" fill="${C[topCols[i]]}"/>`;
    }
    g += `<polygon points="${x0 + 90},${y0} ${x0 + 104},${y0 - 13} ${x0 + 104},${y0 + 77} ${x0 + 90},${y0 + 90}" fill="#22243a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const sideCols = ['o', 'g', 'o'];
    for (let i = 0; i < 3; i++) {
      const t = y0 + 4 + i * 29.5;
      g += `<polygon points="${x0 + 93},${t + 1} ${x0 + 101},${t - 7} ${x0 + 101},${t + 17} ${x0 + 93},${t + 25}" fill="${C[sideCols[i]]}"/>`;
    }
    g += `<rect x="${x0}" y="${y0}" width="90" height="90" rx="9" fill="#22243a" stroke="${INK}" stroke-width="2.5"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const col = C[FACE[r][c]];
      g += `<rect x="${x0 + 3 + c * S}" y="${y0 + 3 + r * S}" width="${S - 6}" height="${S - 6}" rx="5" fill="${col}"/>
<rect x="${x0 + 6 + c * S}" y="${y0 + 5 + r * S}" width="${S - 14}" height="4" rx="2" fill="#fff" opacity=".35"/>`;
    }
    // má hồng
    g += `<ellipse cx="${x0 + 15}" cy="${y0 + 72}" rx="7" ry="4" fill="#ff8fa3" opacity=".75"/><ellipse cx="${x0 + 75}" cy="${y0 + 72}" rx="7" ry="4" fill="#ff8fa3" opacity=".75"/>`;
    // mắt ở ô giữa-trái và giữa-phải, miệng ở ô dưới-giữa
    const eL = p.eyes === 'wink' ? 'open' : p.eyes;
    const eR = p.eyes === 'wink' ? 'closed' : p.eyes;
    g += eye(x0 + 15, y0 + 45, eL, false) + eye(x0 + 75, y0 + 45, eR, true);
    if (p.brows === 'sad') g += `<path d="M${x0 + 8} ${y0 + 31}l13 4M${x0 + 82} ${y0 + 31}l-13 4" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    if (p.eyes === 'focus') g += `<path d="M${x0 + 7} ${y0 + 33}l15 5M${x0 + 83} ${y0 + 33}l-15 5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    g += mouth(x0 + 45, y0 + 72, p.mouth);
    // tai nghe + ăng-ten
    g += `<path d="M${x0 - 6} ${y0 + 40}C${x0 - 10} ${y0 - 38} ${x0 + 112} ${y0 - 42} ${x0 + 104} ${y0 + 34}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M${x0 - 6} ${y0 + 40}C${x0 - 10} ${y0 - 38} ${x0 + 112} ${y0 - 42} ${x0 + 104} ${y0 + 34}" fill="none" stroke="#dfe4ec" stroke-width="5.5" stroke-linecap="round"/>
<rect x="${x0 - 13}" y="${y0 + 30}" width="15" height="30" rx="7" fill="#dfe4ec" stroke="${INK}" stroke-width="2.2"/>
<rect x="${x0 - 9}" y="${y0 + 36}" width="6" height="18" rx="3" fill="#43e5ff"/>
<rect x="${x0 + 99}" y="${y0 + 24}" width="14" height="28" rx="7" fill="#dfe4ec" stroke="${INK}" stroke-width="2.2"/>
<path d="M${x0 - 4} ${y0 + 58}q4 20 22 22" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="${x0 + 19}" cy="${y0 + 80}" r="3" fill="${INK}"/>
<path d="M${x0 + 51} ${y0 - 25}v-12" stroke="${INK}" stroke-width="3"/>`;
    // ăng-ten khối nhỏ
    const ax = x0 + 44, ay = y0 - 50;
    const mini = [['r', 'b', 'y'], ['g', 'y', 'r'], ['b', 'o', 'g']];
    g += `<rect x="${ax - 1}" y="${ay - 1}" width="17" height="17" rx="3" fill="${INK}"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
      g += `<rect x="${ax + 0.6 + c * 5}" y="${ay + 0.6 + r * 5}" width="4.3" height="4.3" rx="1" fill="${C[mini[r][c]]}"/>`;
    return g;
  }

  function body(p) {
    const sneakers = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">
<path d="M-12 -6h14q14 2 16 10v4h-32z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-12 -6h10v10h-10z" fill="${C.r}"/><path d="M-2 -5q8 2 11 6l-11 2z" fill="${C.b}"/>
<path d="M-12 4h30v4h-30z" fill="${C.o}" stroke="${INK}" stroke-width="2"/></g>`;
    let legs;
    if (p.legs === 'kick') {
      legs = `<path d="M86 206L80 238" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M86 206L80 238" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
<path d="M110 206L134 226" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M110 206L134 226" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
${sneakers(80, 246, true)}<g transform="rotate(-35 140 230)">${sneakers(140, 236, false)}</g>`;
    } else if (p.legs === 'jump') {
      legs = `<path d="M86 206L76 230" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M86 206L76 230" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
<path d="M110 206L120 230" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M110 206L120 230" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
${sneakers(74, 238, true)}${sneakers(122, 238, false)}`;
    } else {
      legs = `<path d="M86 206V240" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M86 206V240" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
<path d="M110 206V240" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M110 206V240" stroke="#e9edf3" stroke-width="9.5" stroke-linecap="round"/>
<circle cx="86" cy="224" r="4" fill="${C.y}" stroke="${INK}" stroke-width="1.5"/><circle cx="110" cy="224" r="4" fill="${C.o}" stroke="${INK}" stroke-width="1.5"/>
${sneakers(82, 248, true)}${sneakers(114, 248, false)}`;
    }
    const torso = `<rect x="91" y="138" width="14" height="12" fill="#3a3f55" stroke="${INK}" stroke-width="2"/>
<path d="M72 152q26 -8 52 0l-3 50q-23 6 -46 0z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M74 155l10 0 -2 22 -9 -2z" fill="${C.r}"/><path d="M122 155l-10 0 2 22 9 -2z" fill="${C.o}"/>
<path d="M76 190q22 6 44 0l-1 9q-21 5 -42 0z" fill="${C.b}"/>
<rect x="88" y="160" width="20" height="20" rx="4" fill="#dff6ff" stroke="#43c8ff" stroke-width="2"/>
<rect x="92" y="164" width="5" height="5" fill="${C.r}"/><rect x="99" y="164" width="5" height="5" fill="${C.y}"/>
<rect x="92" y="171" width="5" height="5" fill="${C.g}"/><rect x="99" y="171" width="5" height="5" fill="${C.b}"/>
<path d="M82 186h32" stroke="#43c8ff" stroke-width="2.5" stroke-linecap="round"/>`;
    return { legs, torso };
  }

  function props(list, L, R) {
    let out = '';
    for (const pr of list || []) {
      if (pr === 'question') out += `<g font-family="Nunito,system-ui,sans-serif" font-weight="900"><circle cx="168" cy="30" r="17" fill="#fff" stroke="${INK}" stroke-width="2.5"/><text x="168" y="38" font-size="24" text-anchor="middle" fill="${C.b}">?</text><circle cx="152" cy="52" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/></g>`;
      if (pr === 'zzz') out += `<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="${C.b}" stroke="${INK}" stroke-width=".8"><text x="150" y="40" font-size="16">z</text><text x="162" y="26" font-size="21">z</text><text x="176" y="10" font-size="26">Z</text></g>`;
      if (pr === 'tears') out += `<path d="M64 102q-4 9 0 14q4 -5 0 -14z" fill="#43c8ff" stroke="${INK}" stroke-width="1.5"/><path d="M130 102q-4 9 0 14q4 -5 0 -14z" fill="#43c8ff" stroke="${INK}" stroke-width="1.5"/>`;
      if (pr === 'flame') out += `<g transform="translate(${(R.hx + 4).toFixed(1)} ${(R.hy - 6).toFixed(1)})"><path d="M0 0c-16 -6 -14 -24 -4 -34c0 8 6 10 8 4c2 -6 -2 -14 0 -20c14 10 20 28 8 44q-6 6 -12 6z" fill="${C.o}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M2 -2c-8 -4 -6 -14 0 -18c2 6 8 6 8 0c6 8 4 16 -2 18z" fill="${C.y}"/></g>`;
      if (pr === 'book') out += `<g transform="translate(98 182)"><path d="M-28 -16q14 -6 28 0q14 -6 28 0v30q-14 -6 -28 0q-14 -6 -28 0z" fill="${C.b}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-24 -13q12 -4 22 1v26q-10 -5 -22 -1z" fill="#fff"/><path d="M24 -13q-12 -4 -22 1v26q10 -5 22 -1z" fill="#fff"/><path d="M-19 -6h12M-19 0h12M5 -6h13M5 0h13" stroke="#9aa4bd" stroke-width="1.8"/><rect x="7" y="4" width="9" height="7" fill="${C.y}"/></g>`;
      if (pr === 'finger') out += `<path d="M${(R.hx + 5).toFixed(1)} ${R.hy.toFixed(1)}h12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${(R.hx + 5).toFixed(1)} ${R.hy.toFixed(1)}h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g fill="${C.y}" stroke="${INK}" stroke-width="1.4"><path d="M188 ${(R.hy - 10).toFixed(1)}l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z"/></g>`;
      if (pr === 'thumb') out += `<path d="M${R.hx.toFixed(1)} ${(R.hy - 6).toFixed(1)}v-10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${R.hx.toFixed(1)} ${(R.hy - 6).toFixed(1)}v-10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g fill="${C.y}" stroke="${INK}" stroke-width="1.4"><path d="M172 26l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z"/></g>`;
      if (pr === 'notes') out += `<g fill="${C.b}" stroke="${INK}" stroke-width="1.5"><path d="M160 40v-22l14 -4v20" fill="none" stroke-width="3"/><ellipse cx="156" cy="40" rx="5" ry="4"/><ellipse cx="170" cy="34" rx="5" ry="4"/><path d="M24 70v-16" fill="none" stroke-width="3"/><ellipse cx="20" cy="70" rx="5" ry="4" fill="${C.r}"/></g>`;
      if (pr === 'bang') out += `<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="${C.r}" stroke="${INK}" stroke-width="1"><text x="12" y="40" font-size="30">!</text><text x="176" y="40" font-size="30">!</text></g>`;
      if (pr === 'confetti') out += [[20, 30, C.r, 20], [176, 22, C.b, -30], [34, 90, C.y, 45], [170, 86, C.g, 10], [10, 140, C.o, -20], [186, 140, C.r, 30], [150, 8, C.y, 60], [44, 10, C.g, -50]].map(([x, y, c, a]) => `<rect x="${x}" y="${y}" width="9" height="5" rx="1.5" fill="${c}" stroke="${INK}" stroke-width="1" transform="rotate(${a} ${x} ${y})"/>`).join('');
      if (pr === 'minicube') out += `<g transform="translate(98 178) rotate(-12)"><rect x="-17" y="-17" width="34" height="34" rx="5" fill="${INK}"/>${[[C.r, C.y, C.b], [C.g, C.w, C.o], [C.y, C.b, C.r]].map((row, r) => row.map((c, k) => `<rect x="${-15 + k * 10.5}" y="${-15 + r * 10.5}" width="9" height="9" rx="2" fill="${c}"/>`).join('')).join('')}</g>`;
      if (pr === 'swirl') out += `<path d="M56 196q42 22 86 -6" fill="none" stroke="#43c8ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/><path d="M60 162q40 -14 80 2" fill="none" stroke="#ff7ad9" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 7"/>`;
      if (pr === 'sparkle') out += `<g fill="${C.y}" stroke="${INK}" stroke-width="1.3"><path d="M30 40l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path d="M178 70l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>`;
      if (pr === 'hearts') out += `<g fill="#ff3b6b" stroke="${INK}" stroke-width="1.5"><path d="M24 60l-9 -9a5 5 0 0 1 9 -6a5 5 0 0 1 9 6z"/><path d="M176 40l-7 -7a4 4 0 0 1 7 -5a4 4 0 0 1 7 5z"/><path d="M172 110l-6 -6a3.5 3.5 0 0 1 6 -4a3.5 3.5 0 0 1 6 4z"/></g>`;
      if (pr === 'dots') out += `<g fill="#9aa4bd"><circle cx="160" cy="34" r="4"/><circle cx="172" cy="28" r="4"/><circle cx="184" cy="22" r="4"/></g>`;
    }
    return out;
  }

  function svg(pose = 'idle', opts = {}) {
    const p = POSES[pose] || POSES.idle;
    const id = 'm' + (++uid);
    const L = arm(74, 158, p.la[0], p.la[1], -1);
    const R = arm(122, 158, p.ra[0], p.ra[1], 1);
    const { legs, torso } = body(p);
    const armsFront = ['read', 'love', 'spin'].includes(pose);
    const tilt = p.tilt || 0, lean = p.lean || 0;
    const lUp = Math.abs(p.la[0]) >= 90, rUp = Math.abs(p.ra[0]) >= 90;
    const anim = opts.still ? '' : ` class="rbx-bob"`;
    return `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linh vật Rubix" class="mascot">
<ellipse cx="98" cy="254" rx="46" ry="5" fill="#000" opacity=".12"/>
<g${anim}><g transform="rotate(${lean} 98 200)">
${legs}
${armsFront ? '' : (lUp ? '' : L.svg) + (rUp ? '' : R.svg)}
${torso}
${armsFront ? L.svg + R.svg : ''}
<g transform="rotate(${tilt} 98 140)">${head(p)}</g>
${armsFront ? '' : (lUp ? L.svg : '') + (rUp ? R.svg : '')}
${props(p.props, L, R)}
</g></g></svg>`;
  }

  const LABELS = {
    idle: 'Sẵn sàng', think: 'Suy nghĩ', sad: 'Buồn', cry: 'Khóc', sleep: 'Ngủ gật', fire: 'Chuỗi lửa',
    read: 'Đọc sách', point: 'Chỉ dẫn', dance: 'Nhảy múa', thumbs: 'Tuyệt vời', surprised: 'Ngạc nhiên',
    cheer: 'Ăn mừng', spin: 'Tập trung giải', wink: 'Nháy mắt', love: 'Yêu rubik', shrug: 'Nhún vai'
  };

  const api = { svg, POSES, LABELS };
  if (typeof module !== 'undefined') module.exports = api; else root.Mascot = api;
})(typeof window !== 'undefined' ? window : globalThis);
