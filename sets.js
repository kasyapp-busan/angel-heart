/* «Сердце ангела»: декорации серий, нарисованные по реальным кадрам (assets/eps/*.jpg и tx/frames/*),
   и комнаты Холоденко, из которых она смотрит выпуски. viewBox 360×560, низ — пол сцены. */
(() => {
  'use strict';
  const OL = '#3A2A26';
  const S = `stroke="${OL}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
  const SM = `stroke="${OL}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (inner, bg) => `<svg viewBox="0 0 360 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="360" height="560" fill="${bg}"/>${inner}</svg>`;

  /* ---------- painterly helpers (strictly zero ids / zero url(#...)) ---------- */
  const hex2rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const rgb2hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lerp = (a, b, t) => {
    const c1 = hex2rgb(a); const c2 = hex2rgb(b);
    return rgb2hex(c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t);
  };
  const vBands = (y0, y1, stops, n = 10, x = 0, w = 360) => {
    const step = (y1 - y0) / n;
    let out = '';
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const pos = t * (stops.length - 1);
      const idx = Math.min(stops.length - 2, Math.floor(pos));
      const c = lerp(stops[idx], stops[idx + 1], pos - idx);
      out += `<rect x="${x}" y="${(y0 + i * step).toFixed(1)}" width="${w}" height="${(step + 1.2).toFixed(1)}" fill="${c}"/>`;
    }
    return out;
  };
  const halo = (cx, cy, r, c = '#FFF6D8', op = 0.22) => [1, 0.72, 0.46, 0.24].map((k, i) =>
    `<circle cx="${cx}" cy="${cy}" r="${(r * k).toFixed(1)}" fill="${c}" opacity="${(op * (0.42 + i * 0.28)).toFixed(2)}"/>`).join('');

  /* organic scalloped botanical foliage cluster (never flat single ovals) */
  const foliage = (cx, cy, rx, ry, c1, c2, c3, seed = 1) => {
    const lobes = [
      [-0.74, 0.18, 0.42], [-0.48, -0.26, 0.46], [-0.14, -0.44, 0.48], [0.22, -0.4, 0.46],
      [0.56, -0.18, 0.44], [0.76, 0.16, 0.4], [0.42, 0.34, 0.44], [-0.04, 0.36, 0.48], [-0.46, 0.32, 0.44],
    ];
    const base = lobes.map(([dx, dy, k], i) => {
      const jx = ((seed * 13 + i * 7) % 9 - 4) * 0.02;
      const jy = ((seed * 17 + i * 5) % 9 - 4) * 0.02;
      return `<ellipse cx="${(cx + rx * (dx + jx)).toFixed(1)}" cy="${(cy + ry * (dy + jy)).toFixed(1)}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k * 0.92).toFixed(1)}" fill="${c1}"/>`;
    }).join('');
    const mid = lobes.slice(1, 6).map(([dx, dy, k], i) =>
      `<ellipse cx="${(cx + rx * (dx - 0.04)).toFixed(1)}" cy="${(cy + ry * (dy - 0.08)).toFixed(1)}" rx="${(rx * k * 0.82).toFixed(1)}" ry="${(ry * k * 0.72).toFixed(1)}" fill="${c2}" opacity="${i === 2 ? '.95' : '.86'}"/>`).join('');
    const hi = [[-0.36, -0.34, 0.3], [0.02, -0.46, 0.34], [0.36, -0.3, 0.28], [-0.12, -0.14, 0.26], [0.24, -0.06, 0.24]].map(([dx, dy, k]) =>
      `<ellipse cx="${(cx + rx * dx).toFixed(1)}" cy="${(cy + ry * dy).toFixed(1)}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k * 0.7).toFixed(1)}" fill="${c3}" opacity=".68"/>`).join('');
    return base + mid + hi;
  };
  const willow = (x0, y0, count, dir = 1, c1 = '#56854B', c2 = '#8AB664') => {
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = x0 + dir * i * 16;
      const len = 62 + ((i * 29) % 48);
      const sway = dir * (10 + (i % 3) * 6);
      out += `<path d="M${x} ${y0}q${sway} ${len * 0.5} ${(sway * 0.6).toFixed(1)} ${len}" fill="none" stroke="${c1}" stroke-width="1.6" opacity=".75"/>`;
      for (let k = 1; k <= 5; k++) {
        const t = k / 6;
        const lx = x + sway * t * 0.85;
        const ly = y0 + len * t;
        out += `<ellipse cx="${(lx - 3).toFixed(1)}" cy="${ly.toFixed(1)}" rx="5.5" ry="2.2" transform="rotate(${dir * 26} ${lx.toFixed(1)} ${ly.toFixed(1)})" fill="${k % 2 ? c2 : c1}" opacity=".82"/>`;
        out += `<ellipse cx="${(lx + 3).toFixed(1)}" cy="${(ly + 3).toFixed(1)}" rx="5" ry="2" transform="rotate(${-dir * 20} ${lx.toFixed(1)} ${ly.toFixed(1)})" fill="${c1}" opacity=".78"/>`;
      }
    }
    return out;
  };
  const fanPalm = (x, y, s = 1, c1 = '#38633C', c2 = '#588C4C', c3 = '#8AB864') => {
    const fronds = [-156, -132, -106, -80, -54, -28, -2, 24].map((deg, i) => {
      const a = deg * Math.PI / 180;
      const len = 48 + (i % 3) * 12;
      const ex = Math.cos(a) * len; const ey = Math.sin(a) * len * 0.84;
      const cx = Math.cos(a) * len * 0.54; const cy = Math.sin(a) * len * 0.42 - 11;
      const nx = -Math.sin(a) * 6.5; const ny = Math.cos(a) * 6.5;
      const fill = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      return `<path d="M0 0Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(cx + nx).toFixed(1)} ${(cy + ny).toFixed(1)} 0 0Z" fill="${fill}" stroke="#2B492E" stroke-width="0.65" opacity=".95"/>`
        + `<path d="M0 0Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${c3}" stroke-width="1" opacity=".55"/>`;
    }).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})">${fronds}</g>`;
  };
  const tallPalm = (x, y, h = 156, s = 1) => {
    let segs = '';
    for (let i = 0; i < 12; i++) {
      const ty = -i * (h / 12);
      const w = 15.5 - i * 0.42;
      segs += `<path d="M${(-w / 2).toFixed(1)} ${ty.toFixed(1)}q${(w / 2).toFixed(1)} -4 ${w.toFixed(1)} 0l-1 -${(h / 12 + 1).toFixed(1)}h-${(w - 2).toFixed(1)}z" fill="${i % 2 ? '#8B7358' : '#786149'}" stroke="#564332" stroke-width="0.9"/>`;
    }
    const crown = [-170, -148, -124, -100, -76, -50, -24, 2, 26, 156].map((deg, i) => {
      const a = deg * Math.PI / 180;
      const len = 64 + (i % 3) * 15;
      const ex = Math.cos(a) * len; const ey = -h + Math.sin(a) * len * 0.72 + 14;
      const cx = Math.cos(a) * len * 0.54; const cy = -h + Math.sin(a) * len * 0.36 - 15;
      const col = i % 3 === 0 ? '#457644' : i % 3 === 1 ? '#619650' : '#8CB864';
      let blades = '';
      for (let k = 1; k <= 6; k++) {
        const t = k / 7;
        const bx = 2 * (1 - t) * t * cx + t * t * ex;
        const by = (1 - t) * (1 - t) * (-h) + 2 * (1 - t) * t * cy + t * t * ey;
        blades += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)}l${(Math.cos(a + 0.58) * 15).toFixed(1)} ${(Math.sin(a + 0.58) * 16 + 8).toFixed(1)}" stroke="${col}" stroke-width="3.1" stroke-linecap="round"/>`;
      }
      return blades + `<path d="M0 ${-h}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${i % 2 ? '#9CC472' : '#58894A'}" stroke-width="2.5" stroke-linecap="round"/>`;
    }).join('');
    return `<g transform="translate(${x} ${y}) scale(${s})">${segs}<ellipse cx="0" cy="${-h + 8}" rx="12" ry="9" fill="#6D5740"/>${crown}</g>`;
  };
  const cypress = (x, y, h, w = 22, c1 = '#2D5035', c2 = '#436F47') =>
    `<path d="M${x} ${y - h}C${x - w * 0.68} ${y - h * 0.62} ${x - w * 0.84} ${y - h * 0.18} ${x - w * 0.44} ${y}h${(w * 0.88).toFixed(1)}C${x + w * 0.84} ${y - h * 0.18} ${x + w * 0.68} ${y - h * 0.62} ${x} ${y - h}Z" fill="${c1}"/>`
    + `<path d="M${x - 1} ${y - h + 4}C${x - w * 0.44} ${y - h * 0.58} ${x - w * 0.46} ${y - h * 0.2} ${x - w * 0.16} ${y - 4}C${x + w * 0.16} ${y - h * 0.25} ${x + w * 0.18} ${y - h * 0.6} ${x - 1} ${y - h + 4}Z" fill="${c2}" opacity=".75"/>`;
  const boiserie = (x, y, w, h, stroke = '#D2C4AC', inner = '#F7F1E5', op = 1) =>
    `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${inner}" stroke="${stroke}" stroke-width="1.8"/>`
    + `<rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" fill="none" stroke="${stroke}" stroke-width="1" opacity=".75"/>`
    + `<line x1="${x + 1}" y1="${y + 1}" x2="${x + w - 1}" y2="${y + 1}" stroke="#FFFDF9" stroke-width="1.2" opacity=".7"/></g>`;
  const tiles = (y0, h, base, shade, grout) => {
    let out = vBands(y0, y0 + h, [base, shade], 6);
    for (let i = 1; i <= 5; i++) {
      const yy = y0 + Math.pow(i / 5, 1.35) * h;
      out += `<line x1="0" y1="${yy.toFixed(1)}" x2="360" y2="${yy.toFixed(1)}" stroke="${grout}" stroke-width="1.1" opacity=".52"/>`;
    }
    for (let i = -3; i <= 5; i++) {
      out += `<line x1="${180 + i * 54}" y1="${y0}" x2="${180 + i * 102}" y2="${y0 + h}" stroke="${grout}" stroke-width="1.1" opacity=".42"/>`;
    }
    return out;
  };
  const parquet = (y0, h, c1 = '#CCA77C', c2 = '#BA9266', line = '#967048') => {
    let out = vBands(y0, y0 + h, [c1, c2], 6);
    for (let r = 0; r < 6; r++) {
      const yy = y0 + r * (h / 6);
      out += `<line x1="0" y1="${yy.toFixed(1)}" x2="360" y2="${yy.toFixed(1)}" stroke="${line}" stroke-width="0.9" opacity=".3"/>`;
      for (let x = -20; x < 380; x += 48) {
        const off = (r % 2) * 24;
        out += `<path d="M${x + off} ${yy.toFixed(1)}l24 ${(h / 6).toFixed(1)}m0 -${(h / 6).toFixed(1)}l24 ${(h / 6).toFixed(1)}" stroke="${line}" stroke-width="0.9" opacity=".26"/>`;
      }
    }
    return out;
  };
  const stageGlow = (y = 524) => `<ellipse cx="102" cy="${y}" rx="68" ry="12" fill="#3A2A26" opacity=".08"/><ellipse cx="258" cy="${y}" rx="68" ry="12" fill="#3A2A26" opacity=".08"/>`;
  const frameArt = (x, y, w, h, frame, mat, inner) =>
    `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="2" fill="#3A2A26" opacity=".13"/>`
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${frame}" ${SM}/>`
    + `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="${mat}"/>`
    + `<g transform="translate(${x + 7} ${y + 7})">${inner}</g>`;
  const tablePhotos = (y0) => {
    const pal = [['#D9A58F', '#323846', '#3A2620'], ['#8DB6D9', '#4A3832', '#6E4C2E'], ['#C9956B', '#2E282A', '#221814'], ['#A8BE96', '#3A3A44', '#8A663E'], ['#E4AEB9', '#4E383C', '#2E201C'], ['#B8C2CE', '#2A3446', '#4A3628']];
    let out = '';
    const rows = [
      { y: y0, s: 0.84, cols: 5, x0: 26, dx: 64, op: 0.86 },
      { y: y0 + 46, s: 0.96, cols: 5, x0: 14, dx: 69, op: 0.78 },
      { y: y0 + 98, s: 1.06, cols: 4, x0: 32, dx: 78, op: 0.64 },
    ];
    let idx = 0;
    rows.forEach((row) => {
      for (let c = 0; c < row.cols; c++) {
        const [bg, suit, hair] = pal[idx % pal.length];
        const x = row.x0 + c * row.dx;
        const rot = ((idx * 17) % 9) - 4;
        const pw = 52 * row.s; const ph = 36 * row.s;
        out += `<g transform="translate(${x.toFixed(1)} ${row.y}) rotate(${rot})" opacity="${row.op}">`
          + `<rect x="1.5" y="2.5" width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" rx="1.5" fill="#5A4535" opacity=".16"/>`
          + `<rect width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" rx="1.5" fill="#FFFDF9" stroke="#C8BCAC" stroke-width="1"/>`
          + `<rect x="3" y="3" width="${(pw - 6).toFixed(1)}" height="${(ph - 7).toFixed(1)}" fill="${bg}"/>`
          + `<circle cx="${(pw / 2).toFixed(1)}" cy="${(ph * 0.36).toFixed(1)}" r="${(5.4 * row.s).toFixed(1)}" fill="${hair}"/>`
          + `<circle cx="${(pw / 2).toFixed(1)}" cy="${(ph * 0.41).toFixed(1)}" r="${(4.6 * row.s).toFixed(1)}" fill="#F6D7C4"/>`
          + `<path d="M${(pw * 0.28).toFixed(1)} ${(ph - 4).toFixed(1)}q${(pw * 0.22).toFixed(1)} -12 ${(pw * 0.44).toFixed(1)} 0z" fill="${suit}"/>`
          + `</g>`;
        idx++;
      }
    });
    return out;
  };

  const SETS = {
    /* Серия 1: средиземноморская терраса виллы — парусные тенты, пальмы, белые диваны и золотой слоник */
    garden: wrap(
      vBands(0, 260, ['#B6DAEE', '#D3E8E2', '#ECF2DF'], 9)
      /* distant sunlit Mediterranean hillside & cypresses */
      + `<path d="M0 162q74-28 154-12t142-20l64 16v116H0z" fill="#A6C7A0" opacity=".72"/>`
      + cypress(22, 236, 126, 22, '#547F56', '#6F9A67') + cypress(336, 240, 138, 25, '#4A744C', '#66905F')
      /* lush layered organic garden canopy */
      + foliage(58, 178, 86, 56, '#437342', '#5F9352', '#92BD6B', 2)
      + foliage(192, 166, 98, 60, '#50824A', '#6FA158', '#A3C876', 5)
      + foliage(308, 180, 86, 56, '#3A683F', '#53864C', '#82AF62', 8)
      + tallPalm(262, 276, 134, 0.72)
      + tallPalm(134, 306, 166, 0.98)
      /* midground green lawn, white stepping stones & slatted dark outdoor dining table right (02m24.jpg) */
      + `<rect x="206" y="254" width="154" height="62" fill="#789D54"/>`
      + `<g fill="#EDE7DA" opacity=".9"><polygon points="282,298 310,295 316,304 286,307"/><polygon points="296,314 328,311 335,321 300,324"/></g>`
      + `<g opacity=".88"><rect x="242" y="250" width="102" height="6" rx="2" fill="#C9B391" stroke="#5A4A3A" stroke-width="1"/>`
      + [250, 272, 294, 316].map((cx) => `<rect x="${cx}" y="246" width="16" height="22" rx="2" fill="#4E4E52" stroke="#2F2F33" stroke-width="1"/>`).join('')
      + `</g>`
      /* continuous low villa garden hedge & limestone terrace edge behind sofas */
      + `<rect x="0" y="314" width="360" height="36" fill="#5D8452" opacity=".78"/>`
      + `<rect x="0" y="340" width="360" height="10" fill="#DCD2C0"/>`
      /* dense foreground dwarf fan-palms & silvery olive/rosemary bush behind sofas */
      + fanPalm(32, 286, 1.06, '#335D38', '#52864A', '#86B462')
      + fanPalm(94, 284, 0.88, '#3D6C40', '#609350', '#94BF6A')
      + foliage(240, 280, 44, 24, '#5E7F64', '#7FA080', '#B0C8AE', 3)
      + fanPalm(322, 286, 0.92, '#38643D', '#588B4C', '#88B563')
      /* billowing villa shade sails (cream upper-left, rich terracotta-burgundy upper-right, pole tucked at corner) */
      + `<line x1="216" y1="80" x2="216" y2="232" stroke="#5C4438" stroke-width="3.6" opacity=".68"/>`
      + `<path d="M-8 -6H158Q114 48 92 84Q36 86 -8 80Z" fill="#F6F0E4" stroke="#D2C6B2" stroke-width="1.6"/>`
      + `<path d="M-8 66Q42 74 92 84Q104 62 126 30" fill="none" stroke="#E4DAC8" stroke-width="2"/>`
      + `<path d="M162 -4H368V74Q274 98 214 82Q182 44 162 -4Z" fill="#7D3E30" stroke="#56281F" stroke-width="1.6"/>`
      + `<path d="M178 16Q244 64 364 56" fill="none" stroke="#9A5646" stroke-width="2" opacity=".55"/>`
      /* warm Mediterranean sunbeams */
      + `<polygon points="104,82 222,78 298,400 44,400" fill="#FFFBE8" opacity=".15"/>`
      /* warm travertine stone terrace floor with dappled sunlight */
      + tiles(348, 212, '#EDE4D4', '#DFD3BE', '#C6B79D')
      + `<ellipse cx="182" cy="454" rx="112" ry="30" fill="#FFFDF4" opacity=".2"/>`
      /* tall woven rattan garden lantern */
      + `<g transform="translate(238 294)"><rect x="0" y="0" width="22" height="54" rx="4" fill="#D5C4A8" ${SM}/>`
      + [5, 10, 15].map((lx) => `<line x1="${lx}" y1="3" x2="${lx}" y2="51" stroke="#A69274" stroke-width="1"/>`).join('')
      + halo(11, 24, 15, '#FFE9A8', 0.3) + `</g>`
      /* white modular outdoor lounge sofas on driftwood slatted bases */
      + `<g>`
      + `<rect x="10" y="346" width="154" height="14" rx="2" fill="#BFA98B" ${SM}/>`
      + `<path d="M18 360v12M152 360v12" stroke="#3A383A" stroke-width="3.2"/>`
      + `<rect x="12" y="328" width="148" height="22" rx="6" fill="#FAF6EE" ${S}/>`
      + `<rect x="16" y="294" width="70" height="36" rx="9" fill="#FFFDF8" ${S}/>`
      + `<rect x="84" y="296" width="68" height="34" rx="9" fill="#FBF7EF" ${S}/>`
      + `<rect x="28" y="302" width="32" height="26" rx="6" fill="#F1E7D8" stroke="#C8BBA7" stroke-width="1.3"/>`
      + `<rect x="106" y="303" width="30" height="25" rx="6" fill="#EDE2D0" stroke="#C8BBA7" stroke-width="1.3"/>`
      + `<rect x="64" y="333" width="18" height="11" transform="rotate(-8 73 338)" fill="#FFFDF9" stroke="#B6A896" stroke-width="0.9"/>`
      + `<rect x="92" y="335" width="18" height="11" transform="rotate(6 101 340)" fill="#FFFDF9" stroke="#B6A896" stroke-width="0.9"/>`
      /* right modular lounge / daybed */
      + `<rect x="200" y="348" width="152" height="14" rx="2" fill="#BFA98B" ${SM}/>`
      + `<path d="M210 362v12M342 362v12" stroke="#3A383A" stroke-width="3.2"/>`
      + `<rect x="202" y="328" width="148" height="22" rx="6" fill="#FAF6EE" ${S}/>`
      + `<rect x="208" y="296" width="66" height="34" rx="9" fill="#FBF7EF" ${S}/>`
      + `<rect x="274" y="294" width="72" height="36" rx="9" fill="#FFFDF8" ${S}/>`
      + `<rect x="220" y="303" width="30" height="25" rx="6" fill="#EFE4D4" stroke="#C8BBA7" stroke-width="1.3"/>`
      + `<rect x="294" y="301" width="32" height="27" rx="6" fill="#F2E9DA" stroke="#C8BBA7" stroke-width="1.3"/>`
      + `</g>`
      /* low driftwood coffee table in foreground center with tiny golden elephant (02m24.jpg) */
      + `<g transform="translate(116 392)" opacity=".88">`
      + `<polygon points="8,0 120,0 132,26 -4,26" fill="#D5C4AA" stroke="#9B8A72" stroke-width="1.3"/>`
      + `<line x1="2" y1="13" x2="126" y2="13" stroke="#B8A68C" stroke-width="1"/>`
      + `<rect x="6" y="26" width="116" height="6" fill="#B9A589"/>`
      + `<g transform="translate(64 -4)"><ellipse cx="0" cy="4" rx="11" ry="4" fill="#8C7B63" opacity=".3"/>`
      + `<ellipse cx="0" cy="-4" rx="9" ry="6.5" fill="#C9A24A" stroke="#6E521C" stroke-width="1.1"/>`
      + `<circle cx="-8" cy="-8" r="4.5" fill="#D4AE56" stroke="#6E521C" stroke-width="1.1"/>`
      + `<path d="M-12 -8q-5 0-6 -5" fill="none" stroke="#C9A24A" stroke-width="2.4" stroke-linecap="round"/>`
      + `<path d="M-5 2v5M-1 2v5M4 2v5M7 1v5" stroke="#9E7C32" stroke-width="2" stroke-linecap="round"/></g></g>`
      + stageGlow(524),
      '#E6EFE8'
    ),

    /* Серия 1 (отбор) и 3–4: светлая гостиная виллы — две яркие картины, белая лестница, кактусы, дубовый стол с анкетами */
    casting: wrap(
      vBands(0, 380, ['#FAF7F2', '#F3EDE3', '#EAE2D5'], 8)
      /* soft sunlit sheer window curtains left */
      + `<rect x="0" y="0" width="46" height="370" fill="#FFFDF9" opacity=".78"/>`
      + `<path d="M8 0q4 170-2 360M22 0q5 170-3 360M36 0q4 170-2 360" stroke="#EBE4D8" stroke-width="2.2" fill="none"/>`
      + `<polygon points="0,0 116,0 246,390 0,390" fill="#FFFDF4" opacity=".24"/>`
      + `<rect x="0" y="346" width="360" height="14" fill="#DFD5C6"/>`
      /* two iconic tall colorful vertical-block paintings from ep01-1.jpg */
      + frameArt(74, 52, 76, 134, '#E8DFD2', '#FFFDF9',
        `<rect width="62" height="120" fill="#F8F3E8"/>`
        + `<rect x="2" y="4" width="14" height="72" fill="#2A62A8"/><rect x="16" y="0" width="16" height="90" fill="#F2C849"/>`
        + `<rect x="32" y="14" width="14" height="82" fill="#4BA89B"/><rect x="46" y="4" width="14" height="76" fill="#E36A2E"/>`
        + `<rect x="8" y="66" width="20" height="48" fill="#D4313E"/><rect x="28" y="76" width="18" height="40" fill="#283C66"/>`
        + `<rect x="44" y="68" width="16" height="48" fill="#F2C849"/>`)
      + frameArt(164, 52, 78, 134, '#E8DFD2', '#FFFDF9',
        `<rect width="64" height="120" fill="#FAF5EA"/>`
        + `<rect x="2" y="2" width="16" height="86" fill="#F0C23E"/><rect x="18" y="10" width="15" height="92" fill="#3FA68E"/>`
        + `<rect x="33" y="0" width="16" height="78" fill="#E36A2E"/><rect x="49" y="8" width="13" height="96" fill="#2E5FA4"/>`
        + `<rect x="10" y="72" width="18" height="44" fill="#D63644"/><rect x="28" y="68" width="18" height="48" fill="#F0C23E"/>`
        + `<rect x="46" y="84" width="16" height="32" fill="#7D243C"/>`)
      /* white floating staircase climbing right wall */
      + `<g>`
      + `<polygon points="262,0 360,0 360,350 262,350" fill="#EFE9DF"/>`
      + `<polygon points="274,0 360,0 360,96 290,96" fill="#E4DDD2"/>`
      + [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 326 - i * 32; const x = 278 + i * 11;
        return `<rect x="${x}" y="${y}" width="${360 - x}" height="10" fill="#FFFDF9" stroke="#D4CBC0" stroke-width="1.2"/>`
          + `<rect x="${x + 4}" y="${y + 10}" width="${356 - x}" height="22" fill="#EAE3D8"/>`;
      }).join('')
      + `<line x1="274" y1="336" x2="346" y2="112" stroke="#D8D0C4" stroke-width="4" stroke-linecap="round"/>`
      + `<line x1="274" y1="276" x2="346" y2="52" stroke="#CFC6B9" stroke-width="3.2" stroke-linecap="round"/>`
      + [0, 1, 2, 3].map((i) => `<line x1="${288 + i * 17}" y1="${310 - i * 54}" x2="${288 + i * 17}" y2="${250 - i * 54}" stroke="#D8D0C4" stroke-width="1.8"/>`).join('')
      + `</g>`
      /* cozy white sofa corner tucked beneath paintings with cushions & wooden stool */
      + `<g>`
      + `<rect x="142" y="252" width="136" height="82" rx="14" fill="#FAF7F0" stroke="#D0C5B6" stroke-width="1.6"/>`
      + `<rect x="136" y="274" width="18" height="58" rx="8" fill="#FFFDF9" stroke="#D0C5B6" stroke-width="1.4"/>`
      + `<line x1="154" y1="298" x2="274" y2="298" stroke="#E0D6C8" stroke-width="1.6"/>`
      + `<ellipse cx="192" cy="274" rx="22" ry="12" fill="#5D8C66" stroke="#3F6648" stroke-width="1.2"/>`
      + `<ellipse cx="242" cy="272" rx="20" ry="13" fill="#A6C5D6" stroke="#7696A8" stroke-width="1.2"/>`
      + `<ellipse cx="196" cy="330" rx="22" ry="6" fill="#C9A270" stroke="#9B7548" stroke-width="1.1"/><line x1="184" y1="336" x2="182" y2="354" stroke="#9B7548" stroke-width="2.4"/><line x1="208" y1="336" x2="210" y2="354" stroke="#9B7548" stroke-width="2.4"/>`
      + `</g>`
      /* warm honey-oak open shelving unit on left with potted cacti & leafy plant */
      + `<g>`
      + `<rect x="-6" y="218" width="84" height="148" fill="#C49A6A" ${SM}/>`
      + `<rect x="4" y="230" width="66" height="36" fill="#A87E52"/><rect x="4" y="274" width="66" height="38" fill="#A87E52"/>`
      + `<rect x="4" y="320" width="66" height="38" fill="#A87E52"/>`
      + `<rect x="10" y="240" width="8" height="26" fill="#7A2140"/><rect x="19" y="244" width="7" height="22" fill="#2F5FA8"/><rect x="27" y="238" width="9" height="28" fill="#E9D8B8"/>`
      + `<rect x="38" y="196" width="22" height="22" rx="3" fill="#FFFDF9" ${SM}/>`
      + `<path d="M49 196v-44c0-5 8-5 8 0v44z" fill="#4D7E52" stroke="#2F5234" stroke-width="1.4"/>`
      + `<path d="M49 178q-10 0-10-12v-10c0-4 6-4 6 0v10q0 5 4 5" fill="#5D8F5E" stroke="#2F5234" stroke-width="1.3"/>`
      + `<path d="M57 170q9 0 9-10v-8c0-4-6-4-6 0v8q0 4-3 4" fill="#427048" stroke="#2F5234" stroke-width="1.3"/>`
      + `<rect x="4" y="196" width="26" height="22" rx="4" fill="#EFE8DC" ${SM}/>`
      + foliage(17, 178, 22, 20, '#447442', '#649754', '#96C270', 6)
      + `</g>`
      /* warm oak casting table surface across lower third with neatly laid portrait printouts */
      + `<polygon points="-14,366 374,366 390,560 -30,560" fill="#DFC398" ${S}/>`
      + vBands(368, 560, ['#E5CBA2', '#D8B98B', '#CAA675'], 7)
      + [394, 434, 480, 528].map((y) => `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#B89362" stroke-width="1" opacity=".32"/>`).join('')
      + tablePhotos(380)
      + stageGlow(532),
      '#F8F4EE'
    ),

    /* Серия 2: Парк Бют-Шомон в 19-м округе — скала Бельведер с беседкой Сивиллы, ивы, озеро, ограда faux-bois и табличка */
    parklake: wrap(
      vBands(0, 255, ['#BBD8EC', '#D6E8EE', '#EDF2EC'], 10)
      + `<g fill="#FFFDF9" opacity=".62"><ellipse cx="92" cy="54" rx="54" ry="16"/><ellipse cx="128" cy="48" rx="36" ry="14"/><ellipse cx="280" cy="64" rx="62" ry="15"/></g>`
      /* iconic Buttes-Chaumont limestone cliff island (Île du Belvédère) + Temple de la Sibylle cupola */
      + `<g>`
      + `<g transform="translate(178 62)" opacity=".82">`
      + `<path d="M-12 0q12-14 24 0z" fill="#D5CBB8" stroke="#8C7E6A" stroke-width="1"/>`
      + `<line x1="-10" y1="0" x2="-10" y2="14" stroke="#B6AA96" stroke-width="2"/><line x1="-3" y1="0" x2="-3" y2="14" stroke="#B6AA96" stroke-width="2"/><line x1="4" y1="0" x2="4" y2="14" stroke="#B6AA96" stroke-width="2"/><line x1="10" y1="0" x2="10" y2="14" stroke="#B6AA96" stroke-width="2"/>`
      + `</g>`
      + `<path d="M106 248L128 142L152 94L176 74L204 82L232 126L256 248Z" fill="#C7BBA6" stroke="#8C7F6C" stroke-width="1.4" stroke-linejoin="round"/>`
      + `<path d="M152 94L176 74L188 128L164 176L142 246H106L128 142Z" fill="#D8CEBC"/>`
      + `<path d="M188 128L204 82L232 126L256 248H188Z" fill="#B2A48E"/>`
      + `<path d="M148 124l18 22-8 38M196 108l-14 34 12 42M168 94l-6 46M218 142l10 38" fill="none" stroke="#8A7D6A" stroke-width="1.3" opacity=".65"/>`
      + foliage(178, 86, 30, 14, '#568050', '#709C5F', '#9BBE78', 2)
      + foliage(132, 194, 42, 24, '#527E4E', '#6D985D', '#94B874', 4)
      + foliage(226, 198, 46, 26, '#487447', '#638F58', '#8AB06E', 7)
      + `</g>`
      /* organic park trees & delicate drooping weeping-willow strands framing top corners (01m25.jpg!) */
      + foliage(34, 118, 76, 62, '#4A7946', '#689858', '#99C074', 3)
      + foliage(326, 114, 84, 66, '#3F6F42', '#5C8E52', '#8CB66C', 6)
      + willow(8, 128, 6, 1, '#58884E', '#8EB868')
      + willow(352, 122, 6, -1, '#4C7B47', '#82AE60')
      + `<path d="M24 270l8-112 7 2-5 110z" fill="#7D6854" stroke="#584738" stroke-width="1.1"/>`
      + `<path d="M312 276l-10-124 8-2 12 126z" fill="#6F5B48" stroke="#4D3D30" stroke-width="1.1"/>`
      + `<path d="M32 162l28-24M304 166l-34-26" stroke="#6F5B48" stroke-width="4" stroke-linecap="round"/>`
      /* calm olive-jade park lake with reflections */
      + vBands(236, 344, ['#9BB386', '#ACC092', '#8FA87C', '#9EB588'], 8)
      + `<polygon points="122,236 240,236 226,318 138,318" fill="#C4BA9C" opacity=".32"/>`
      + `<ellipse cx="44" cy="272" rx="68" ry="26" fill="#5C8252" opacity=".24"/>`
      + `<ellipse cx="318" cy="276" rx="74" ry="28" fill="#52784B" opacity=".25"/>`
      + `<g stroke="#DCE8CA" stroke-width="1.6" stroke-linecap="round" opacity=".55" fill="none">`
      + `<path d="M18 262q38-4 76 0M136 276q48-4 96 0M254 264q44-4 88 0M62 302q54-4 108 0M218 312q52-4 104 0"/>`
      + `</g>`
      /* grassy bank & natural boulders */
      + `<path d="M0 336q90-14 180-6t180-8v44H0z" fill="#89A268"/>`
      + `<ellipse cx="78" cy="342" rx="34" ry="14" fill="#B5AA98" stroke="#7E7262" stroke-width="1.3"/>`
      + `<ellipse cx="268" cy="346" rx="28" ry="12" fill="#ACA08E" stroke="#7E7262" stroke-width="1.3"/>`
      /* iconic dark-green Parisian park sign (ep02-1.jpg) */
      + `<g transform="translate(274 268)"><line x1="16" y1="36" x2="16" y2="86" stroke="#2D5A3E" stroke-width="4"/>`
      + `<rect x="0" y="0" width="32" height="38" rx="2" fill="#2D5A3E" ${SM}/>`
      + `<rect x="3.5" y="3.5" width="25" height="31" fill="#F6F2EA"/>`
      + `<line x1="7" y1="11" x2="25" y2="11" stroke="#2D5A3E" stroke-width="1.8"/><line x1="7" y1="17" x2="22" y2="17" stroke="#9B9284" stroke-width="1.2"/><line x1="7" y1="22" x2="24" y2="22" stroke="#9B9284" stroke-width="1.2"/></g>`
      /* signature Buttes-Chaumont faux-bois (sculpted branch) concrete fence */
      + `<g stroke="${OL}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">`
      + `<path d="M-4 334q58-10 116-2l2 10q-58-8-118 2z" fill="#C4B9A6"/>`
      + `<path d="M-4 360q56 4 114-6l2 9q-58 10-116 6z" fill="#B5AA97"/>`
      + `<path d="M22 336l30 22M56 356l26-22M88 335l18 22" stroke="#B8AD9A" stroke-width="6"/>`
      + `<path d="M22 336l30 22M56 356l26-22M88 335l18 22" stroke="${OL}" stroke-width="1.1" opacity=".5"/>`
      + `<rect x="14" y="324" width="11" height="58" rx="4" fill="#C9BEA9"/>`
      + `<rect x="108" y="322" width="12" height="62" rx="4" fill="#C9BEA9"/>`
      + `<path d="M242 332q60-8 122 4l-2 10q-60-12-120-4z" fill="#C4B9A6"/>`
      + `<path d="M242 356q60 8 122 2l-2 9q-60 6-120-2z" fill="#B5AA97"/>`
      + `<path d="M258 334l28 24M298 358l24-22M330 338l22 20" stroke="#B8AD9A" stroke-width="6"/>`
      + `<rect x="238" y="322" width="12" height="62" rx="4" fill="#C9BEA9"/>`
      + `<rect x="336" y="326" width="12" height="58" rx="4" fill="#C9BEA9"/>`
      + `</g>`
      /* calm sandy-cream park gravel path */
      + vBands(374, 560, ['#E2D8C4', '#D7CBB4', '#CBBDA4'], 7)
      + `<ellipse cx="180" cy="402" rx="160" ry="18" fill="#EFE7D6" opacity=".4"/>`
      + `<g fill="#A89A82" opacity=".32">${[[48,412],[112,438],[228,422],[298,446],[84,484],[194,474],[272,504],[144,522],[320,486]].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="1.8"/>`).join('')}</g>`
      + stageGlow(524),
      '#DCE9E4'
    ),

    /* Серия 6: Булонский лес — золотой закат, живописный сосновый лес, зеркальное озеро, пластиковый столик, свечи и ананас */
    boulogne: wrap(
      vBands(0, 224, ['#A6CCE6', '#CDE1EC', '#EEE9D6', '#F7DFB4'], 10)
      + halo(92, 148, 82, '#FFF4D0', 0.3)
      /* varied, layered golden-hour French woodland skyline along opposite shore (ep06-3.jpg!) */
      + `<path d="M0 194q46-24 94-12t98-20 100 10 68-14v66H0z" fill="#466842" opacity=".75"/>`
      + `<g fill="#6B503B">${[[18,224,106],[46,224,84],[82,224,96],[122,224,126],[146,224,116],[198,224,94],[232,224,118],[274,224,102],[314,224,128],[346,224,98]].map(([tx, ty, th]) =>
        `<rect x="${tx - 2.2}" y="${ty - th}" width="4.4" height="${th}"/>`).join('')}</g>`
      + foliage(26, 134, 48, 36, '#36583C', '#527D4A', '#92B862', 1)
      + foliage(74, 152, 42, 30, '#446A42', '#649250', '#AAC86C', 2)
      + foliage(136, 114, 52, 44, '#2E5037', '#4B7647', '#89B25E', 3)
      + foliage(194, 148, 46, 32, '#426841', '#649050', '#AAC86E', 4)
      + foliage(244, 128, 50, 38, '#33553A', '#527E4B', '#92B762', 5)
      + foliage(314, 118, 56, 44, '#2C4D36', '#487246', '#84AA5C', 6)
      + foliage(90, 198, 54, 20, '#3C5E3B', '#5C864A', '#97B860', 7)
      + foliage(262, 198, 58, 22, '#3A5B3A', '#598249', '#94B55E', 8)
      + `<rect x="0" y="219" width="360" height="7" fill="#C9BC86"/>`
      /* mirror-calm lake with vertical woodland reflections & sunlit ripples */
      + vBands(226, 368, ['#6C8C7E', '#83A9AC', '#9EC0C8', '#7FA6B4'], 10)
      + `<g opacity=".26"><ellipse cx="32" cy="252" rx="46" ry="26" fill="#436443"/><ellipse cx="136" cy="260" rx="52" ry="34" fill="#3B5B3E"/><ellipse cx="244" cy="254" rx="48" ry="28" fill="#436443"/><ellipse cx="322" cy="258" rx="52" ry="32" fill="#39593C"/></g>`
      + `<ellipse cx="94" cy="284" rx="74" ry="18" fill="#FFF3CF" opacity=".26"/>`
      + `<g stroke="#E2F0F2" stroke-width="1.4" stroke-linecap="round" opacity=".55" fill="none">`
      + `<path d="M12 252q44-3 88 0M156 266q52-3 104 0M274 248q36-3 72 0M42 296q60-3 120 0M194 316q64-3 128 0M24 338q56-3 112 0"/>`
      + `</g>`
      + `<g stroke="#5E7B48" stroke-width="2" stroke-linecap="round">`
      + `<path d="M16 376q-6-32-12-54M24 378q-2-36 4-58M32 378q6-28 12-46"/>`
      + `<path d="M332 378q-6-30-10-50M342 378q2-34 8-54M350 378q6-24 10-42"/>`
      + `</g>`
      /* calm sunlit lakeside gravel shore */
      + vBands(366, 560, ['#DDD1BC', '#D1C3AA', '#C4B49A'], 7)
      + `<line x1="0" y1="366" x2="360" y2="366" stroke="#A69982" stroke-width="2"/>`
      /* iconic taupe-white plastic patio table & resin chairs with red/yellow candles & pineapple (ep06-3.jpg) */
      + `<g transform="translate(180 362)">`
      + `<ellipse cx="0" cy="66" rx="96" ry="14" fill="#6E5F4B" opacity=".2"/>`
      + `<g fill="#DFD8CE" stroke="#7E756B" stroke-width="1.3" stroke-linejoin="round">`
      + `<rect x="-92" y="14" width="30" height="26" rx="7"/><path d="M-88 40l-3 26M-66 40l2 26"/>`
      + `<rect x="62" y="14" width="30" height="26" rx="7"/><path d="M88 40l3 26M66 40l-2 26"/>`
      + `</g>`
      + `<path d="M-48 16l-4 52h8l4-52zM48 16l4 52h-8l-4-52z" fill="#CBC3B8" ${SM}/>`
      + `<polygon points="-60,4 60,4 68,18 -68,18" fill="#E8E1D6" ${S}/>`
      + `<rect x="-68" y="18" width="136" height="7" rx="2" fill="#D4CCC0" ${SM}/>`
      + `<rect x="-15" y="-28" width="6" height="34" rx="1" fill="#D42A36" stroke="#5A181E" stroke-width="1"/>`
      + `<rect x="-15" y="-6" width="6" height="12" fill="#F4D35E"/>`
      + `<rect x="4" y="-28" width="6" height="34" rx="1" fill="#D42A36" stroke="#5A181E" stroke-width="1"/>`
      + `<rect x="4" y="-6" width="6" height="12" fill="#F4D35E"/>`
      + halo(-12, -33, 11, '#FFE48C', 0.36) + halo(7, -33, 11, '#FFE48C', 0.36)
      + `<path d="M-12 -37q3 4 0 8q-3-4 0-8zM7 -37q3 4 0 8q-3-4 0-8z" fill="#F9C94E"/>`
      + `<g transform="translate(28 -5)"><ellipse cx="0" cy="2" rx="8.5" ry="11.5" fill="#D9943A" stroke="#6E4618" stroke-width="1.1"/>`
      + `<path d="M-5 -2l10 6M-5 4l10 -6" stroke="#9A601E" stroke-width="0.9"/>`
      + `<path d="M0 -8l-6 -10 5 4 1 -8 2 8 5 -4 -6 10z" fill="#4C7E44"/></g>`
      + `<rect x="42" y="-3" width="8" height="14" rx="1.5" fill="#3E6EA8" opacity=".82"/>`
      + `<ellipse cx="-34" cy="8" rx="18" ry="5" fill="#FFFDF9" stroke="#B6ACA0" stroke-width="1"/>`
      + `<circle cx="-38" cy="6" r="3" fill="#B8D458"/><circle cx="-32" cy="5" r="3" fill="#E8A038"/><circle cx="-27" cy="7" r="2.8" fill="#D83B48"/>`
      + `</g>`
      + stageGlow(526),
      '#E2EBEF'
    ),

    /* Экстренный выпуск: парижская гостиная — стеклянная витрина с Birkin, Мона Лиза на мольберте, диван с подушками Hermès */
    hermes: wrap(
      vBands(0, 380, ['#EAE1D0', '#DFD3BE', '#D4C5AC'], 8)
      /* Parisian gilded ceiling cornice */
      + `<rect x="0" y="0" width="360" height="14" fill="#DDD0B8" stroke="#BEA986" stroke-width="1.2"/>`
      /* tall Parisian casement window left & rich golden silk drapes */
      + `<rect x="14" y="18" width="84" height="254" fill="#F5F3EC" stroke="#B8AA92" stroke-width="2"/>`
      + `<rect x="20" y="24" width="32" height="106" fill="#C9D8E4" opacity=".65"/><rect x="58" y="24" width="32" height="106" fill="#C9D8E4" opacity=".65"/>`
      + `<rect x="20" y="138" width="32" height="126" fill="#B8C8D6" opacity=".5"/><rect x="58" y="138" width="32" height="126" fill="#B8C8D6" opacity=".5"/>`
      /* subtle dark acoustic unit beside window (scandal-1.jpg) */
      + `<rect x="4" y="218" width="44" height="72" rx="4" fill="#2A2628" stroke="#181516" stroke-width="1.4"/>`
      + `<rect x="12" y="226" width="28" height="44" rx="2" fill="#3A353A"/>`
      + `<path d="M0 0h34q-8 110 4 280H0Z" fill="#B8913E" stroke="#7A5B22" stroke-width="1.4"/>`
      + `<path d="M12 0q-4 120 4 280M24 0q-5 120 3 280" stroke="#96722C" stroke-width="2" fill="none" opacity=".6"/>`
      + `<path d="M360 0h-34q8 110-4 280h38Z" fill="#B8913E" stroke="#7A5B22" stroke-width="1.4"/>`
      /* antique mahogany glass vitrine cabinet center-back showcasing a camel Birkin (scandal-1.jpg!) */
      + `<g transform="translate(106 34)">`
      + `<rect x="2" y="4" width="136" height="240" rx="3" fill="#3A2A26" opacity=".16"/>`
      + `<rect x="0" y="0" width="136" height="238" rx="2" fill="#5A3524" ${S}/>`
      + `<path d="M-5 0h146l-5 12H0Z" fill="#6E4430" ${SM}/>`
      + `<rect x="10" y="20" width="116" height="132" fill="#462B1E" stroke="#361E14" stroke-width="1.5"/>`
      + halo(68, 86, 62, '#FFE8B0', 0.28)
      + `<rect x="12" y="128" width="112" height="6" fill="#7A4C34"/>`
      + `<g transform="translate(68 102)">`
      + `<path d="M-16 -24c0-14 32-14 32 0" fill="none" stroke="#8C6234" stroke-width="4" stroke-linecap="round"/>`
      + `<path d="M-28 -22h56l5 48h-66z" fill="#C49A64" ${SM}/>`
      + `<path d="M-28 -8h56" stroke="#8C6234" stroke-width="2.2"/>`
      + `<rect x="-6" y="-12" width="12" height="10" rx="1.5" fill="#E6C25A" stroke="#7A5A1C" stroke-width="1"/>`
      + `<circle cx="0" cy="-7" r="1.5" fill="#6E4E18"/>`
      + `</g>`
      + `<polygon points="16,24 38,24 16,118" fill="#FFFDF9" opacity=".14"/>`
      + `<polygon points="88,24 104,24 64,148 50,148" fill="#FFFDF9" opacity=".09"/>`
      + `<rect x="10" y="162" width="54" height="64" fill="#4E2D1E" stroke="#361E14" stroke-width="1.3"/>`
      + `<rect x="72" y="162" width="54" height="64" fill="#4E2D1E" stroke="#361E14" stroke-width="1.3"/>`
      + `</g>`
      /* Mona Lisa print on wooden artist easel right (scandal-1.jpg!) */
      + `<g transform="translate(248 62)">`
      + `<line x1="20" y1="126" x2="8" y2="236" stroke="#7A5638" stroke-width="5" stroke-linecap="round"/>`
      + `<line x1="80" y1="126" x2="92" y2="236" stroke="#7A5638" stroke-width="5" stroke-linecap="round"/>`
      + `<line x1="12" y1="140" x2="88" y2="140" stroke="#8F6746" stroke-width="6" stroke-linecap="round"/>`
      + `<rect x="2" y="4" width="96" height="128" fill="#3A2A26" opacity=".16"/>`
      + `<rect x="0" y="0" width="96" height="128" fill="#FAF8F3" ${S}/>`
      + `<rect x="14" y="14" width="68" height="82" fill="#B8C2B8"/>`
      + `<path d="M14 96q34-26 68 0z" fill="#8C9986"/>`
      + `<path d="M24 96q24-48 48 0z" fill="#2F2620"/>`
      + `<path d="M36 44c0-18 24-18 24 0v22c-6 8-18 8-24 0z" fill="#2A1E18"/>`
      + `<ellipse cx="48" cy="48" rx="9" ry="12" fill="#E6C29A"/>`
      + `<path d="M44 53q4 2.5 8 0" stroke="#7A4C34" stroke-width="1.3" fill="none"/>`
      + `<circle cx="44.5" cy="46" r="1.2" fill="#2A1E18"/><circle cx="51.5" cy="46" r="1.2" fill="#2A1E18"/>`
      + `</g>`
      /* warm floor & oversized cream plush sofa across lower stage */
      + vBands(395, 560, ['#E5D8C4', '#D7C7B0'], 5)
      + `<path d="M-8 292q188-16 376 0v126H-8Z" fill="#F4ECDE" ${S}/>`
      + `<path d="M-8 362q188-12 376 0" stroke="#D8CAB4" stroke-width="2" fill="none"/>`
      + `<path d="M-8 412h376v148H-8Z" fill="#EFE4D2"/>`
      /* tucked burgundy-and-cream checkered Hermès "H" Avalon pillows with soft sofa shadows */
      + `<ellipse cx="56" cy="396" rx="52" ry="10" fill="#8C7B63" opacity=".18"/>`
      + `<g transform="translate(8 308) rotate(-7)">`
      + `<rect width="100" height="84" rx="14" fill="#F5ECD9" ${S}/>`
      + `<rect x="8" y="8" width="40" height="33" rx="4" fill="#7D232A"/><rect x="52" y="43" width="40" height="33" rx="4" fill="#7D232A"/>`
      + `<text x="72" y="33" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="23" fill="#7D232A">H</text>`
      + `<text x="28" y="68" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="23" fill="#7D232A">H</text>`
      + `<text x="28" y="33" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="23" fill="#F5ECD9">H</text>`
      + `<text x="72" y="68" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="23" fill="#F5ECD9">H</text>`
      + `</g>`
      + `<ellipse cx="188" cy="378" rx="40" ry="8" fill="#8C7B63" opacity=".16"/>`
      + `<g transform="translate(152 308) rotate(8) scale(0.76)">`
      + `<rect width="98" height="82" rx="14" fill="#7D232A" ${S}/>`
      + `<rect x="8" y="8" width="38" height="32" rx="3" fill="#F5ECD9"/><rect x="52" y="42" width="38" height="32" rx="3" fill="#F5ECD9"/>`
      + `<text x="27" y="33" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="22" fill="#7D232A">H</text>`
      + `<text x="71" y="67" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="22" fill="#7D232A">H</text>`
      + `</g>`
      /* draped cream throw blanket folds right */
      + `<path d="M188 372q88-18 180 8v70H188Z" fill="#F8F2E6" stroke="#CFC1AA" stroke-width="1.5"/>`
      + `<path d="M214 388q54-8 124 8M226 410q48-6 112 6" fill="none" stroke="#E0D3BE" stroke-width="1.8"/>`
      + stageGlow(528),
      '#E9E1D3'
    ),

    /* Серия 7: парижское уличное кафе — фасад из известняка, решётчатое окно, плющ, белая скатерть, лампа и оранжевый пакет */
    cafe: wrap(
      vBands(0, 395, ['#EBE0CB', '#E0D2B8', '#D4C3A6'], 9)
      + [48, 96, 144, 192, 240, 290].map((y) => `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#C4B294" stroke-width="1.2" opacity=".65"/>`).join('')
      + `<rect x="0" y="182" width="360" height="12" fill="#D5C4A8" stroke="#B6A384" stroke-width="1.2"/>`
      + `<rect x="0" y="316" width="360" height="10" fill="#C9B799" stroke="#A99678" stroke-width="1.2"/>`
      /* fluted stone pilaster left */
      + `<rect x="18" y="0" width="66" height="380" fill="#E6D9C2" stroke="#BFB094" stroke-width="1.4"/>`
      + `<rect x="26" y="194" width="50" height="120" fill="none" stroke="#C5B498" stroke-width="1.3"/>`
      /* glowing brass wall sconce lantern (top left, ep07.jpg) */
      + halo(52, 54, 58, '#FFE6A4', 0.36)
      + `<rect x="30" y="22" width="44" height="58" rx="4" fill="#FFF4D2" stroke="#8C6D3B" stroke-width="2.4"/>`
      + `<rect x="26" y="76" width="52" height="10" rx="2" fill="#8C6D3B"/>`
      /* trailing green ivy vine down the Parisian limestone wall (ep07.jpg!) */
      + `<path d="M96 -4q8 46-4 92t6 92" fill="none" stroke="#4D7542" stroke-width="2"/>`
      + [[92,16],[102,32],[89,52],[100,72],[90,94],[101,116],[92,140],[99,162]].map(([lx, ly], i) =>
        `<ellipse cx="${lx}" cy="${ly}" rx="7" ry="4.5" transform="rotate(${i % 2 ? 28 : -28} ${lx} ${ly})" fill="${i % 2 ? '#5A894C' : '#73A25D'}" stroke="#395A32" stroke-width="0.8"/>`).join('')
      /* classic dark-iron grilled Parisian café window (center-right, ep07.jpg) */
      + `<g transform="translate(132 16)">`
      + `<rect x="0" y="0" width="166" height="162" fill="#3B322C" ${S}/>`
      + `<rect x="8" y="8" width="150" height="146" fill="#59483B"/>`
      + halo(83, 86, 66, '#FFD992', 0.28)
      + `<rect x="12" y="12" width="142" height="138" fill="#8C745B" opacity=".35"/>`
      + [42, 83, 124].map((x) => `<line x1="${x}" y1="8" x2="${x}" y2="154" stroke="#2B2420" stroke-width="4"/>`).join('')
      + [48, 96, 134].map((y) => `<line x1="8" y1="${y}" x2="158" y2="${y}" stroke="#2B2420" stroke-width="3.5"/>`).join('')
      + `<polygon points="14,16 52,16 14,96" fill="#FFFDF9" opacity=".1"/>`
      + `</g>`
      /* hint of Parisian bistro doorway awning edge far right */
      + `<path d="M320 0h40v30q-20 8-40 0z" fill="#7D2A34" stroke="#4E1820" stroke-width="1.3"/>`
      /* warm Parisian sidewalk pavement */
      + tiles(368, 192, '#CFC1AC', '#BEB09B', '#9D8E78')
      /* woven French rattan bistro chairs with cane diamond texture (left & right) */
      + [18, 294].map((cx) =>
        `<g><path d="M${cx} 286c0-32 48-32 48 0v82h-48z" fill="#D5B88A" ${SM}/>`
        + `<path d="M${cx + 6} 286c0-24 36-24 36 0v54h-36z" fill="#E6CFA6" stroke="#A6875A" stroke-width="1.2"/>`
        + `<path d="M${cx + 6} 298l36 22M${cx + 6} 314l26 16M${cx + 42} 298l-36 22M${cx + 42} 314l-26 16" stroke="#B69668" stroke-width="1" opacity=".55"/></g>`
      ).join('')
      /* round bistro table with crisp draped white tablecloth, cordless brass lamp & wine glasses */
      + `<g transform="translate(180 340)">`
      + `<ellipse cx="0" cy="86" rx="100" ry="16" fill="#5A4B3C" opacity=".18"/>`
      + `<path d="M-98 0h196v78q-34 14-66 4t-66 4-64-4z" fill="#F8F4EC" ${S}/>`
      + `<path d="M-64 8v72M24 10v72M74 6v70" stroke="#E0D8CC" stroke-width="2" fill="none"/>`
      + `<ellipse cx="0" cy="0" rx="98" ry="18" fill="#FFFDF9" ${S}/>`
      + `<ellipse cx="-44" cy="0" rx="34" ry="9" fill="#FFF2C2" opacity=".45"/>`
      /* glowing brass cordless table lamp (ep07.jpg!) */
      + halo(-46, -24, 38, '#FFE59A', 0.4)
      + `<ellipse cx="-46" cy="-2" rx="10" ry="3.5" fill="#C9A24A" stroke="#7A5A1C" stroke-width="1"/>`
      + `<line x1="-46" y1="-2" x2="-46" y2="-22" stroke="#C9A24A" stroke-width="3.2"/>`
      + `<path d="M-58 -20q12-16 24 0z" fill="#E6C25A" stroke="#7A5A1C" stroke-width="1.2"/>`
      + `<path d="M16 -24h14l-2 12q-5 5-10 0z" fill="#FFFDF9" opacity=".7" stroke="#8C8278" stroke-width="1.2"/>`
      + `<line x1="23" y1="-9" x2="23" y2="2" stroke="#8C8278" stroke-width="1.4"/><line x1="18" y1="2" x2="28" y2="2" stroke="#8C8278" stroke-width="1.4"/>`
      + `<path d="M40 -22h12l-2 10q-4 4-8 0z" fill="#FFFDF9" opacity=".65" stroke="#8C8278" stroke-width="1.2"/>`
      + `<line x1="46" y1="-9" x2="46" y2="2" stroke="#8C8278" stroke-width="1.4"/><line x1="42" y1="2" x2="50" y2="2" stroke="#8C8278" stroke-width="1.4"/>`
      + `</g>`
      /* iconic orange boutique bag resting beside table */
      + `<g transform="translate(248 398)">`
      + `<ellipse cx="22" cy="52" rx="28" ry="7" fill="#5A4B3C" opacity=".2"/>`
      + `<rect width="44" height="50" rx="2" fill="#E2661F" ${S}/>`
      + `<rect x="34" y="0" width="10" height="50" fill="#BF4E14"/>`
      + `<path d="M12 0q10-16 20 0" fill="none" stroke="#3A2A26" stroke-width="2.2"/>`
      + `<circle cx="18" cy="24" r="6" fill="none" stroke="#5A2812" stroke-width="1.2" opacity=".65"/>`
      + `</g>`
      + stageGlow(528),
      '#E6D9C4'
    ),

    /* Серия 8: Берлин, Кройцберг — светлая парфюмерная студия-галерея с чёрной лофт-рамой, флаконами и ч/б фото */
    gallery: wrap(
      vBands(0, 385, ['#F8F6F2', '#F0EDE7', '#E6E2DA'], 8)
      /* industrial black-framed Berlin loft glass partition window (ep08-3.jpg!) */
      + `<g transform="translate(106 32)">`
      + `<rect x="0" y="0" width="234" height="224" fill="#EEF4F8"/>`
      + vBands(0, 140, ['#D4E6F2', '#EEF4F6'], 5, 0, 234)
      /* warm Berlin Kreuzberg courtyard facade & airy birch trees outside */
      + `<rect x="0" y="102" width="112" height="122" fill="#DFD5C6" opacity=".65"/>`
      + [14, 48, 82].map((wx) => `<rect x="${wx}" y="118" width="18" height="32" fill="#B8C8D4" opacity=".55"/>`).join('')
      + foliage(62, 168, 48, 34, '#8EAE8B', '#AAC6A0', '#C8DEC0', 2)
      + foliage(178, 158, 56, 38, '#84A582', '#A2BE9A', '#C2D7B8', 5)
      /* studio track-lights visible through glass */
      + `<line x1="20" y1="24" x2="210" y2="54" stroke="#7A7A82" stroke-width="2.2" opacity=".5"/>`
      + [48, 92, 136, 180].map((tx, i) => `<rect x="${tx}" y="${28 + i * 6}" width="7" height="11" rx="1" fill="#4A4A50" opacity=".55"/>`).join('')
      /* crisp black steel grid mullions */
      + `<rect x="0" y="0" width="234" height="224" fill="none" stroke="#242226" stroke-width="5"/>`
      + [58, 117, 176].map((gx) => `<line x1="${gx}" y1="0" x2="${gx}" y2="224" stroke="#242226" stroke-width="3.2"/>`).join('')
      + [56, 112, 168].map((gy) => `<line x1="0" y1="${gy}" x2="234" y2="${gy}" stroke="#242226" stroke-width="3.2"/>`).join('')
      + `<polygon points="8,8 84,8 28,216 8,216" fill="#FFFFFF" opacity=".18"/>`
      + `</g>`
      + `<polygon points="110,44 334,110 278,440 30,440" fill="#FFFDF7" opacity=".2"/>`
      /* black-and-white minimalist gallery photo frames on left wall */
      + frameArt(16, 48, 72, 92, '#242226', '#FFFDF9',
        `<rect width="58" height="78" fill="#E8E7E4"/><ellipse cx="29" cy="30" rx="13" ry="16" fill="#9E9EA4"/><path d="M12 78q17-32 34 0z" fill="#6E6E74"/>`)
      + frameArt(20, 154, 66, 84, '#242226', '#FFFDF9',
        `<rect width="52" height="70" fill="#ECEBE8"/><path d="M14 58q14-44 26-26t-14 26" fill="none" stroke="#3A383C" stroke-width="2.4"/><circle cx="28" cy="24" r="9" fill="none" stroke="#6E6E74" stroke-width="1.8"/>`)
      /* sleek studio task lamp over workbench */
      + `<path d="M342 154l-36-22-20 14" fill="none" stroke="#2A282C" stroke-width="3" stroke-linecap="round"/>`
      + `<path d="M276 144l18-6-4 14z" fill="#2A282C"/>`
      + halo(282, 158, 38, '#FFF2C8', 0.28)
      /* Scandinavian perfumer's apothecary counter & glowing essence flacons */
      + `<g>`
      + `<rect x="24" y="302" width="312" height="84" fill="#FBF9F5" ${SM}/>`
      + `<rect x="20" y="294" width="320" height="12" rx="2" fill="#EDE4D6" ${S}/>`
      + `<line x1="22" y1="296" x2="338" y2="296" stroke="#FFFDF9" stroke-width="1.6"/>`
      + [34, 114, 194, 274].map((dx) => `<rect x="${dx}" y="314" width="68" height="24" fill="#F4F0E8" stroke="#D4CEC4" stroke-width="1.2"/><line x1="${dx + 24}" y1="326" x2="${dx + 44}" y2="326" stroke="#A69F94" stroke-width="2" stroke-linecap="round"/>`).join('')
      + [34, 114, 194, 274].map((dx) => `<rect x="${dx}" y="344" width="68" height="32" fill="#F0ECE3" stroke="#D4CEC4" stroke-width="1.2"/><line x1="${dx + 24}" y1="360" x2="${dx + 44}" y2="360" stroke="#A69F94" stroke-width="2" stroke-linecap="round"/>`).join('')
      + [
        [54, 260, 18, 34, '#E8C07A', '#C9A24A'],
        [82, 266, 14, 28, '#D88D48', '#2E2828'],
        [106, 256, 20, 38, '#F0D898', '#C9A24A'],
        [146, 270, 12, 24, '#B5D2E0', '#8C8278'],
        [204, 262, 18, 32, '#E4B878', '#C9A24A'],
        [232, 268, 13, 26, '#D69E68', '#2E2828'],
        [256, 254, 22, 40, '#F4DFB0', '#C9A24A'],
        [292, 266, 15, 28, '#C4DAE6', '#8C8278'],
      ].map(([bx, by, bw, bh, liq, cap]) =>
        `<ellipse cx="${bx + bw / 2}" cy="295" rx="${bw * 0.65}" ry="2.2" fill="#8C8274" opacity=".24"/>`
        + `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" fill="#EDF4F8" stroke="#6E7478" stroke-width="1.3"/>`
        + `<rect x="${bx + 2}" y="${by + bh * 0.42}" width="${bw - 4}" height="${bh * 0.54}" rx="1.5" fill="${liq}" opacity=".8"/>`
        + `<rect x="${bx + bw * 0.28}" y="${by - 7}" width="${bw * 0.44}" height="7" rx="1" fill="${cap}" stroke="#4A423C" stroke-width="1"/>`
        + `<line x1="${bx + 4}" y1="${by + 4}" x2="${bx + 4}" y2="${by + bh - 4}" stroke="#FFFFFF" stroke-width="1.6" opacity=".72"/>`
      ).join('')
      + `<g transform="translate(178 294)"><path d="M0 0l-6-26M0 0l2-28M0 0l9-24" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round"/><path d="M0 0l-6-26M0 0l2-28M0 0l9-24" stroke="#BDB6AC" stroke-width="0.9"/><rect x="-8" y="-12" width="16" height="12" rx="2" fill="#E6E1D8" stroke="#A8A196" stroke-width="1"/></g>`
      + `</g>`
      /* calm pale matte gallery floor */
      + vBands(386, 560, ['#E4DFD6', '#D8D2C8', '#CCC5BA'], 7)
      + `<polygon points="102,386 340,386 300,560 32,560" fill="#FFFDF9" opacity=".18"/>`
      + stageGlow(524),
      '#F2F0EC'
    ),

    /* Серия 9 и «Пора рассказать правду»: светлая парижская гостиная — буазери, яркие картины, торшер, белый диван и паркет */
    living: wrap(
      vBands(0, 385, ['#FAF7F1', '#F3EEE5', '#EBE4D8'], 8)
      + `<rect x="0" y="198" width="360" height="8" fill="#F8F4EC" stroke="#D8CFC2" stroke-width="1.2"/>`
      + boiserie(12, 22, 74, 162, '#DDD4C6', '#FAF7F1', 0.85)
      + boiserie(98, 22, 164, 162, '#DDD4C6', '#FAF7F1', 0.85)
      + boiserie(274, 22, 74, 162, '#DDD4C6', '#FAF7F1', 0.85)
      + boiserie(12, 218, 108, 86, '#DDD4C6', '#F5F0E6', 0.85)
      + boiserie(132, 218, 96, 86, '#DDD4C6', '#F5F0E6', 0.85)
      + boiserie(240, 218, 108, 86, '#DDD4C6', '#F5F0E6', 0.85)
      /* tall sculptural cream pleated floor lamp left (ep09-1.jpg!) */
      + halo(38, 114, 84, '#FFEAC0', 0.36)
      + `<rect x="20" y="156" width="34" height="148" fill="#EFE6D6" stroke="#C6B8A2" stroke-width="1.3"/>`
      + `<path d="M6 48h64l4 108H2Z" fill="#F7F0E2" stroke="#C8BAA4" stroke-width="1.6"/>`
      + [18, 30, 42, 54].map((lx) => `<line x1="${lx}" y1="50" x2="${lx}" y2="154" stroke="#E0D4BE" stroke-width="1.3"/>`).join('')
      /* left-center vibrant lime/turquoise/coral tropical abstract painting (ep09-1.jpg!) */
      + frameArt(88, 36, 122, 134, '#E8E0D2', '#FFFDF9',
        `<rect width="108" height="120" fill="#F4F6E6"/>`
        + `<path d="M0 120q18-62 42-38t34-54 32 42v50H0Z" fill="#63BE68"/>`
        + `<circle cx="78" cy="34" r="22" fill="#F4D85C" opacity=".88"/>`
        + `<path d="M8 94q24-44 48-16M50 112q22-56 54-22" stroke="#36A5A8" stroke-width="12" stroke-linecap="round" fill="none" opacity=".78"/>`
        + `<path d="M22 68q16-32 32-8M64 82q18-30 34-6" stroke="#EB645A" stroke-width="9" stroke-linecap="round" fill="none"/>`
        + `<path d="M12 36q14 26 24 6M82 102q10-28 20-10" stroke="#96D658" stroke-width="7" stroke-linecap="round" fill="none"/>`)
      /* right warm red-and-gold botanical abstract painting (ep09-1.jpg!) */
      + frameArt(242, 42, 108, 122, '#E8E0D2', '#FFFDF9',
        `<rect width="94" height="108" fill="#FBF5E4"/>`
        + `<path d="M6 108q20-66 44-32t44-42v74H6Z" fill="#E8C652" opacity=".68"/>`
        + `<path d="M12 96q18-52 38-22t38-36" stroke="#D83842" stroke-width="11" stroke-linecap="round" fill="none"/>`
        + `<path d="M36 98q16-42 36-18" stroke="#EA6B56" stroke-width="7" stroke-linecap="round" fill="none"/>`
        + `<circle cx="24" cy="30" r="14" fill="#F2D45A" opacity=".75"/>`)
      /* plush white Parisian bouclé sectional sofa */
      + `<g>`
      + `<rect x="4" y="286" width="352" height="122" rx="20" fill="#FAF7F0" ${S}/>`
      + `<rect x="0" y="318" width="40" height="90" rx="16" fill="#FFFDF9" ${S}/>`
      + `<rect x="320" y="318" width="40" height="90" rx="16" fill="#FFFDF9" ${S}/>`
      + `<path d="M40 356h280" stroke="#E0D8CC" stroke-width="2"/>`
      + `<line x1="136" y1="292" x2="136" y2="398" stroke="#E2DACD" stroke-width="1.6"/>`
      + `<line x1="226" y1="292" x2="226" y2="398" stroke="#E2DACD" stroke-width="1.6"/>`
      + `<rect x="44" y="302" width="54" height="48" rx="12" transform="rotate(-6 71 326)" fill="#F2EAE0" stroke="#CFC4B4" stroke-width="1.4"/>`
      + `<g transform="translate(248 302) rotate(7)">`
      + `<rect width="58" height="50" rx="11" fill="#FFFDF9" ${SM}/>`
      + `<path d="M6 12h46M6 25h46M6 38h46" stroke="#36629E" stroke-width="4.5" stroke-linecap="round"/>`
      + `<path d="M18 6v38M40 6v38" stroke="#6B8EC2" stroke-width="2" opacity=".55"/>`
      + `</g></g>`
      /* warm French honey-oak chevron parquet floor */
      + parquet(404, 156, '#D0AC80', '#BC9567', '#9A7246')
      /* chic clear acrylic coffee table & tiny leaning gilt frame right (ep09-1.jpg!) */
      + `<g transform="translate(136 402)" opacity=".72">`
      + `<rect x="0" y="0" width="88" height="36" rx="4" fill="#FFFDF9" opacity=".32" stroke="#B6C4CE" stroke-width="1.4"/>`
      + `<line x1="8" y1="36" x2="8" y2="62" stroke="#B6C4CE" stroke-width="2.6"/><line x1="80" y1="36" x2="80" y2="62" stroke="#B6C4CE" stroke-width="2.6"/>`
      + `<rect x="16" y="8" width="34" height="20" rx="2" fill="#FFFDF9" stroke="#C8C0B6" stroke-width="1"/>`
      + `</g>`
      + `<g transform="translate(324 388) rotate(-4)" opacity=".85"><rect width="32" height="42" rx="2" fill="#C9A24A" stroke="#6E521A" stroke-width="1.3"/><rect x="4" y="4" width="24" height="34" fill="#E8E4DC"/><circle cx="16" cy="18" r="6" fill="#9A9690"/></g>`
      + stageGlow(526),
      '#F7F4EF'
    ),

    /* Серия 10 (и прогулка в 8): солнечная набережная Сены — платаны, Османские фасады, силуэт башни, баржа, перила */
    quay: wrap(
      vBands(0, 215, ['#96C2E4', '#BFDDF0', '#E3EDF4', '#F5F2EB'], 10)
      + `<g fill="#FFFDF9" opacity=".72"><ellipse cx="78" cy="58" rx="54" ry="15"/><ellipse cx="118" cy="50" rx="34" ry="12"/><ellipse cx="272" cy="48" rx="64" ry="16"/><ellipse cx="312" cy="56" rx="38" ry="12"/></g>`
      /* soft distant Eiffel Tower silhouette in Parisian haze */
      + `<g opacity=".26" fill="#687C94"><path d="M180 56l-3 38-14 48h10l7-20 7 20h10l-14-48z"/><rect x="171" y="96" width="18" height="3"/><rect x="167" y="114" width="26" height="3.5"/></g>`
      /* distant Haussmann limestone facades & slate mansard roofs on opposite bank */
      + `<g opacity=".86">`
      + `<rect x="0" y="128" width="84" height="66" fill="#EAE1D2"/><polygon points="0,128 8,112 76,112 84,128" fill="#6D7C8B"/>`
      + `<rect x="262" y="122" width="98" height="72" fill="#E6DDD0"/><polygon points="262,122 272,106 354,106 360,122" fill="#657482"/>`
      + [14, 34, 54, 70, 276, 298, 320, 342].map((wx) => `<rect x="${wx}" y="138" width="10" height="18" rx="1" fill="#8C9AA6" opacity=".55"/>`).join('')
      + `</g>`
      /* varied Parisian boulevard plane trees (platanes) along far quay (ep10-3.jpg!) */
      + foliage(36, 166, 50, 28, '#557A48', '#739A58', '#A3C072', 1)
      + foliage(116, 160, 56, 32, '#4C7244', '#699254', '#99B86C', 3)
      + foliage(202, 164, 54, 30, '#557B48', '#749B59', '#A4C172', 5)
      + foliage(292, 162, 58, 32, '#4A6F43', '#689053', '#98B66B', 7)
      /* classic stone Seine embankment wall, arched Parisian bridge & moored riverboat (péniche) */
      + `<rect x="0" y="188" width="360" height="24" fill="#CFC4B2" stroke="#A69A86" stroke-width="1.2"/>`
      + `<rect x="86" y="182" width="188" height="32" fill="#D8CEBE" stroke="#A89C88" stroke-width="1.3"/>`
      + [98, 152, 206].map((ax) => `<path d="M${ax} 214a21 17 0 0 1 42 0z" fill="#6E9FB8"/>`).join('')
      + `<g transform="translate(268 198)" opacity=".88"><path d="M0 14h84l-8 10H6z" fill="#3B4856"/><rect x="16" y="4" width="48" height="10" rx="2" fill="#F4EFE6" stroke="#6E747C" stroke-width="1"/><rect x="22" y="7" width="10" height="5" fill="#7CA8C0"/><rect x="38" y="7" width="10" height="5" fill="#7CA8C0"/></g>`
      /* sparkling cerulean-teal Seine river */
      + vBands(212, 346, ['#588EA8', '#6DA2BA', '#82B4C8', '#99C5D5'], 10)
      + `<rect x="0" y="212" width="360" height="26" fill="#6E8A64" opacity=".18"/>`
      + `<g stroke="#DCF0F6" stroke-width="1.5" stroke-linecap="round" opacity=".6" fill="none">`
      + `<path d="M14 234q44-3 88 0M162 248q54-3 108 0M284 236q34-3 68 0M36 274q62-3 124 0M198 290q68-3 136 0M18 318q56-3 112 0M176 326q62-3 124 0"/>`
      + `</g>`
      /* riverside promenade railing with brushed-steel posts & warm wood handrail (ep10-3.jpg!) */
      + `<g>`
      + `<rect x="0" y="344" width="360" height="14" fill="#BFB5A4" stroke="#8C8272" stroke-width="1.3"/>`
      + [24, 96, 174, 254, 330].map((px) => `<rect x="${px}" y="294" width="7" height="58" fill="#8C949C" stroke="#5A626A" stroke-width="1.1"/>`).join('')
      + [312, 326, 338].map((cy) => `<line x1="0" y1="${cy}" x2="360" y2="${cy}" stroke="#9BA4AC" stroke-width="1.6"/>`).join('')
      + `<rect x="0" y="290" width="360" height="8" fill="#C9A882" ${SM}/>`
      + `<line x1="0" y1="292" x2="360" y2="292" stroke="#E8D2B4" stroke-width="1.4"/>`
      + `</g>`
      /* sunlit sandstone/granite riverside boardwalk */
      + tiles(358, 202, '#DED5C7', '#CFC4B4', '#AEA290')
      + `<polygon points="0,358 360,358 360,384 0,384" fill="#8C8274" opacity=".1"/>`
      + stageGlow(524),
      '#DCE6EE'
    ),

    /* Серия 11 и мини-игра «Не дай сбежать»: ночной зал аркады — неоновые дорожки Jetball, LED-дуги и отражения на полу */
    arcade: wrap(
      vBands(0, 366, ['#171124', '#221A34', '#2D2246'], 8)
      /* glowing white curved LED ceiling light strips (ep11-1.jpg!) */
      + `<path d="M-10 38q190-26 380 4" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".2"/>`
      + `<path d="M-10 38q190-26 380 4" fill="none" stroke="#F6F2FF" stroke-width="2.4"/>`
      + `<path d="M40 72q140-18 280 8" fill="none" stroke="#7AE8FF" stroke-width="4" opacity=".18"/>`
      + `<path d="M40 72q140-18 280 8" fill="none" stroke="#DDF8FF" stroke-width="1.6" opacity=".85"/>`
      + halo(96, 194, 80, '#F05CC8', 0.22)
      + halo(196, 186, 82, '#4EE2FF', 0.22)
      + halo(308, 198, 74, '#4A8CFF', 0.24)
      /* iconic twin Skee-Ball / "JETBALL" arcade lanes (left & center, ep11-1.jpg!) */
      + [22, 128].map((ax, i) =>
        `<g transform="translate(${ax} 96)">`
        + `<rect x="4" y="24" width="84" height="224" rx="10" fill="#2A1F3E" stroke="#161022" stroke-width="2"/>`
        + `<rect x="8" y="6" width="76" height="34" rx="10" fill="${i ? '#FF5E9C' : '#FF8246'}" stroke="#FFFDF9" stroke-width="2"/>`
        + `<rect x="14" y="12" width="64" height="22" rx="6" fill="#FFFDF9"/>`
        + `<text x="46" y="27" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="11.5" fill="#241A2E">${i ? 'ALLEY' : 'JETBALL'}</text>`
        + `<path d="M12 126V58q34-18 68 0v68" fill="none" stroke="#4CEBFF" stroke-width="3.6"/>`
        + `<rect x="18" y="58" width="56" height="62" rx="6" fill="#1A152C" stroke="#53E6FF" stroke-width="1.6"/>`
        + `<circle cx="46" cy="84" r="18" fill="none" stroke="#F06BD0" stroke-width="2.5"/>`
        + `<circle cx="46" cy="84" r="10" fill="none" stroke="#F4D35E" stroke-width="2"/>`
        + `<circle cx="46" cy="84" r="4" fill="#53E6FF"/>`
        + `<polygon points="18,128 74,128 84,228 8,228" fill="#3B2E52" stroke="#F06BD0" stroke-width="2.4"/>`
        + `<polygon points="26,132 66,132 72,222 20,222" fill="#E6C994" opacity=".8"/>`
        + `<line x1="46" y1="134" x2="46" y2="220" stroke="#C9A258" stroke-width="1.4" stroke-dasharray="6 5"/>`
        /* glowing rolling balls in return trough */
        + `<circle cx="24" cy="214" r="4.5" fill="#F4D35E" stroke="#6E4E18" stroke-width="0.9"/><circle cx="34" cy="214" r="4.5" fill="#FF6B9C" stroke="#6E1838" stroke-width="0.9"/>`
        + `<rect x="8" y="228" width="76" height="26" rx="3" fill="#B8243A" stroke="#181224" stroke-width="1.6"/>`
        + `</g>`
      ).join('')
      /* right sci-fi / shooting cabinet with electric blue screen & green floor underglow (ep11-1.jpg!) */
      + `<g transform="translate(244 108)">`
      + `<rect x="0" y="18" width="98" height="224" rx="10" fill="#231D36" stroke="#141020" stroke-width="2"/>`
      + `<rect x="8" y="8" width="82" height="22" rx="6" fill="#2C5FE0" stroke="#7AE8FF" stroke-width="1.8"/>`
      + `<text x="49" y="23" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="11" fill="#FFFDF9">ARCADE</text>`
      + `<rect x="10" y="38" width="78" height="92" rx="6" fill="#1C3DA8" stroke="#53E6FF" stroke-width="2.4"/>`
      + halo(49, 82, 34, '#5EE2FF', 0.34)
      + `<circle cx="34" cy="70" r="3" fill="#FFFDF9"/><circle cx="64" cy="92" r="2.4" fill="#FFE46B"/><circle cx="52" cy="60" r="2" fill="#F06BD0"/>`
      + `<rect x="10" y="142" width="36" height="32" rx="5" fill="#53E6FF" opacity=".78"/><rect x="52" y="142" width="36" height="32" rx="5" fill="#FF7B38" opacity=".82"/>`
      + `<rect x="10" y="184" width="78" height="52" rx="4" fill="#1B1826" stroke="#424056" stroke-width="1.4"/>`
      + `</g>`
      /* calm glossy terrazzo arcade floor with soft neon reflections */
      + vBands(364, 560, ['#4E3F64', '#3E3152', '#2E2340'], 8)
      + `<line x1="0" y1="364" x2="360" y2="364" stroke="#6E5B88" stroke-width="2"/>`
      + `<ellipse cx="82" cy="396" rx="64" ry="20" fill="#F06BD0" opacity=".22"/>`
      + `<ellipse cx="186" cy="402" rx="68" ry="22" fill="#53E6FF" opacity=".2"/>`
      + `<ellipse cx="294" cy="408" rx="60" ry="20" fill="#5CF294" opacity=".24"/>`
      + `<path d="M56 560L128 364M304 560L232 364" stroke="#B69CE0" stroke-width="1.2" opacity=".18"/>`
      + stageGlow(524),
      '#201830'
    ),

    /* Серия 5 и спецвыпуск «Натальная карта»: классическая парижская столовая — тёмный буфет, хрусталь, бра, французские двери и белый стол */
    dining: wrap(
      vBands(0, 385, ['#F4ECE0', '#EBE0CE', '#E2D4BE'], 8)
      /* subtle crystal chandelier edge descending top center */
      + `<g opacity=".72"><line x1="180" y1="0" x2="180" y2="18" stroke="#C9A24A" stroke-width="2.4"/><path d="M142 18q38 14 76 0" fill="none" stroke="#D9B45A" stroke-width="2"/>`
      + [148, 164, 180, 196, 212].map((cx) => `<circle cx="${cx}" cy="24" r="3" fill="#FFF7D8" stroke="#C9A24A" stroke-width="0.8"/>`).join('') + `</g>`
      /* left French multi-pane glass door (ep05-1.jpg!) */
      + `<g>`
      + `<rect x="-6" y="16" width="66" height="326" fill="#FAF6EE" stroke="#C6B8A2" stroke-width="2"/>`
      + [28, 78, 128, 178, 228, 278].map((py) =>
        `<rect x="2" y="${py}" width="22" height="40" fill="#9E8B70" opacity=".32" stroke="#CFC2AE" stroke-width="1.2"/>`
        + `<rect x="30" y="${py}" width="22" height="40" fill="#9E8B70" opacity=".32" stroke="#CFC2AE" stroke-width="1.2"/>`
      ).join('')
      + `</g>`
      /* right paneled Parisian white door with brass handle (ep05-1.jpg!) */
      + `<g>`
      + `<rect x="298" y="16" width="68" height="326" fill="#F7F2E8" stroke="#C6B8A2" stroke-width="2"/>`
      + `<rect x="308" y="34" width="46" height="122" fill="none" stroke="#D2C4AE" stroke-width="1.6"/>`
      + `<rect x="308" y="176" width="46" height="146" fill="none" stroke="#D2C4AE" stroke-width="1.6"/>`
      + `<rect x="304" y="164" width="12" height="10" rx="2" fill="#C9A24A" stroke="#7A5A1C" stroke-width="1"/>`
      + `</g>`
      /* center paneled wall, classic framed painting & two warm glowing brass wall sconces */
      + boiserie(70, 24, 220, 174, '#D2C4AE', '#F5EEE2', 0.9)
      + halo(110, 64, 48, '#FFE39E', 0.38) + halo(250, 64, 48, '#FFE39E', 0.38)
      + frameArt(136, 36, 88, 74, '#B89448', '#EFE6D6',
        `<rect width="74" height="60" fill="#9EB4A4"/><path d="M0 60q24-28 44-14t30-18v32H0Z" fill="#5E7856"/><circle cx="52" cy="18" r="10" fill="#F2D898" opacity=".7"/>`)
      + [110, 250].map((sx) =>
        `<ellipse cx="${sx}" cy="64" rx="8" ry="12" fill="#8C6B32" stroke="#4A3516" stroke-width="1.3"/>`
        + `<path d="M${sx - 6} 60l12 0-2 10h-8z" fill="#E6C25A"/><path d="M${sx} 46q4 5 0 10q-4-5 0-10z" fill="#FFF3B8"/>`
      ).join('')
      /* grand dark polished mahogany sideboard buffet (ep05-1.jpg!) */
      + `<g transform="translate(66 174)">`
      + `<rect x="0" y="0" width="228" height="156" rx="2" fill="#5A2F20" ${S}/>`
      + `<rect x="-6" y="-8" width="240" height="12" rx="2" fill="#6E3B28" ${S}/>`
      + `<line x1="-2" y1="-5" x2="232" y2="-5" stroke="#9E654A" stroke-width="1.5" opacity=".7"/>`
      + [12, 82, 152].map((dx) =>
        `<rect x="${dx}" y="18" width="64" height="124" rx="2" fill="#4B2518" stroke="#36180E" stroke-width="1.4"/>`
        + `<rect x="${dx + 7}" y="25" width="50" height="110" fill="none" stroke="#7A4834" stroke-width="1.2"/>`
        + `<circle cx="${dx + 52}" cy="76" r="2.6" fill="#C9A24A"/>`
      ).join('')
      + `<circle cx="24" cy="-22" r="14" fill="#FFFDF9" stroke="#C8BCAC" stroke-width="1.4"/><circle cx="24" cy="-22" r="9" fill="none" stroke="#C9A24A" stroke-width="1"/>`
      + `<path d="M74 -8v-30M62 -28q12 10 24 0" fill="none" stroke="#D2CCC2" stroke-width="2.2"/><circle cx="62" cy="-32" r="2.5" fill="#FFF4C2"/><circle cx="74" cy="-42" r="2.5" fill="#FFF4C2"/><circle cx="86" cy="-32" r="2.5" fill="#FFF4C2"/>`
      + `<path d="M154 -8v-30M142 -28q12 10 24 0" fill="none" stroke="#D2CCC2" stroke-width="2.2"/><circle cx="142" cy="-32" r="2.5" fill="#FFF4C2"/><circle cx="154" cy="-42" r="2.5" fill="#FFF4C2"/><circle cx="166" cy="-32" r="2.5" fill="#FFF4C2"/>`
      + `<path d="M188 -8q-6-16 0-26h18q6 10 0 26z" fill="#D4D0C8" stroke="#7A746C" stroke-width="1.2"/>`
      + `<circle cx="192" cy="-42" r="9" fill="#F2F5EE"/><circle cx="202" cy="-40" r="8" fill="#E6EFE8"/><circle cx="197" cy="-49" r="7" fill="#FFFDF9"/>`
      + `</g>`
      /* warm ivory linen dining table foreground + peek of orange bag left (ep05-1.jpg) */
      + `<polygon points="-16,356 376,356 392,560 -32,560" fill="#F8F4EC" ${S}/>`
      + vBands(358, 560, ['#FAF6EE', '#EFE7DA', '#E4D8C6'], 7)
      + `<path d="M0 378q90-6 180 0t180 0" stroke="#DDD2C0" stroke-width="1.5" fill="none"/>`
      + `<g transform="translate(-8 340) rotate(-6)" opacity=".9"><rect width="38" height="44" rx="2" fill="#E2661F" ${SM}/><path d="M10 0q9-12 18 0" fill="none" stroke="#3A2A26" stroke-width="1.8"/></g>`
      + `<g opacity=".45" stroke="#C9A24A" stroke-width="1.2" fill="none"><circle cx="180" cy="442" r="40"/><circle cx="180" cy="442" r="26"/><line x1="140" y1="442" x2="220" y2="442"/><line x1="180" y1="402" x2="180" y2="482"/></g>`
      + stageGlow(528),
      '#F1E8DA'
    ),
  };

  /* Комнаты Холоденко (по кадрам серий 2, 6, 7, 11). screen — куда «уезжает» видео, в % от сцены. */
  const ROOMS = {
    /* Серия 2 & Скандал (ep02-2.jpg): золотой салон с резным зеркалом, отражением люстры, чёрной вазой и подушкой с розами */
    salon: {
      outfit: 'salon', x: 74, screen: { x: 4, y: 46, w: 50 },
      svg: wrap(
        vBands(0, 385, ['#EFE5CE', '#E5D7B9', '#DBC9A5'], 8)
        + boiserie(10, 18, 108, 286, '#C9AE74', '#F2EAD6', 0.95)
        + `<path d="M36 226q28-24 56 0" fill="none" stroke="#C4A04E" stroke-width="2"/><circle cx="64" cy="212" r="4" fill="#C4A04E"/>`
        /* grand ornate rococo gilded mirror with corner flourishes (ep02-2.jpg!) */
        + `<g transform="translate(132 18)">`
        + `<rect x="4" y="5" width="214" height="278" rx="4" fill="#3A2A26" opacity=".16"/>`
        + `<rect x="0" y="0" width="214" height="276" rx="4" fill="#C9A24A" ${S}/>`
        + `<rect x="8" y="8" width="198" height="260" rx="2" fill="#DFBE68" stroke="#8C6A22" stroke-width="1.4"/>`
        + `<g fill="#E8CA74" stroke="#8C6A22" stroke-width="1"><circle cx="8" cy="8" r="5"/><circle cx="206" cy="8" r="5"/><circle cx="8" cy="268" r="5"/><circle cx="206" cy="268" r="5"/></g>`
        + `<rect x="16" y="16" width="182" height="244" fill="#8C806A" stroke="#6E521A" stroke-width="1.5"/>`
        + vBands(16, 260, ['#9E9278', '#83765E', '#6B5E49'], 6, 16, 182)
        + `<rect x="28" y="28" width="76" height="196" fill="none" stroke="#B6A88A" stroke-width="1.4" opacity=".45"/>`
        + `<rect x="116" y="28" width="70" height="196" fill="none" stroke="#B6A88A" stroke-width="1.4" opacity=".45"/>`
        + halo(116, 94, 54, '#FFF2C0', 0.3)
        + `<line x1="116" y1="16" x2="116" y2="56" stroke="#E8CE82" stroke-width="2" opacity=".7"/>`
        + `<path d="M84 94q32 14 64 0M94 74q22 10 44 0" fill="none" stroke="#F0D88A" stroke-width="2" opacity=".75"/>`
        + [84, 98, 116, 134, 148].map((cx, i) => `<circle cx="${cx}" cy="${i % 2 ? 70 : 88}" r="4.5" fill="#FFF7D6" opacity=".82"/>`).join('')
        + `<polygon points="20,20 74,20 20,174" fill="#FFFDF9" opacity=".1"/>`
        + `</g>`
        /* carved dark-wood side table & glossy black ceramic ginger jar left (ep02-2.jpg!) */
        + `<g transform="translate(18 228)">`
        + `<rect x="-2" y="82" width="76" height="10" rx="2" fill="#4A2E20" ${SM}/>`
        + `<rect x="4" y="92" width="8" height="72" fill="#3E261A"/><rect x="60" y="92" width="8" height="72" fill="#3E261A"/>`
        + `<path d="M12 104q24-12 48 0" fill="none" stroke="#6E4934" stroke-width="2"/>`
        + `<rect x="10" y="14" width="52" height="68" rx="10" fill="#221E20" ${S}/>`
        + `<rect x="20" y="6" width="32" height="11" rx="4" fill="#2E2A2E" ${SM}/>`
        + `<path d="M18 24v46" stroke="#5A545C" stroke-width="3" stroke-linecap="round" opacity=".55"/>`
        + `</g>`
        /* golden-ochre damask salon sofa & carved dark mahogany crest */
        + `<path d="M106 336q64-28 128-8t126-10v16H106z" fill="#4B2B1E" ${SM}/>`
        + vBands(342, 560, ['#E8C97E', '#DCB762', '#CCA34E'], 7)
        + `<g opacity=".16" fill="#9E7628">${[42, 112, 182, 252, 322].map((dx) => `<path d="M${dx} 426l10-14 10 14-10 14zM${dx - 24} 484l10-14 10 14-10 14z"/>`).join('')}</g>`
        + `<path d="M0 342h360" stroke="${OL}" stroke-width="1.8"/>`
        + `<path d="M0 404q90-8 180 0t180 0" stroke="#B68E3C" stroke-width="2" fill="none" opacity=".6"/>`
        /* iconic round black floral-tapestry rose pillow behind Холоденко (ep02-2.jpg!) */
        + `<g transform="translate(226 322)">`
        + `<ellipse cx="64" cy="48" rx="64" ry="44" fill="#201C1E" ${S}/>`
        + `<ellipse cx="64" cy="48" rx="56" ry="37" fill="#2A2428" stroke="#6E2434" stroke-width="1.5"/>`
        + `<g fill="#3E6E46"><ellipse cx="32" cy="42" rx="12" ry="6" transform="rotate(-24 32 42)"/><ellipse cx="88" cy="36" rx="12" ry="6" transform="rotate(28 88 36)"/><ellipse cx="66" cy="70" rx="13" ry="6" transform="rotate(-12 66 70)"/></g>`
        + [[40, 34, 13], [74, 28, 12], [58, 56, 14], [92, 54, 11]].map(([rx, ry, rr]) =>
          `<circle cx="${rx}" cy="${ry}" r="${rr}" fill="#B8243A" stroke="#5C1220" stroke-width="1.2"/>`
          + `<path d="M${rx - 5} ${ry - 2}q5-6 10 0q-4 7-10 0" fill="none" stroke="#EA7B8E" stroke-width="1.4"/>`
        ).join('')
        + `</g>`,
        '#EADFC8'
      ),
    },

    /* Серия 3 & 6 (ep06-1.jpg): светлый салон с золотыми рамками, шкатулкой, пальмой, торшером, бирюзовой картиной и мраморным столиком */
    polka: {
      outfit: 'polka', x: 74, screen: { x: 4, y: 46, w: 50 },
      svg: wrap(
        vBands(0, 380, ['#F8F4ED', '#F0EAE0', '#E6DEC9'], 8)
        + boiserie(12, 18, 86, 174, '#D6C08A', '#F9F5EE', 0.95)
        + boiserie(110, 18, 132, 174, '#D6C08A', '#F9F5EE', 0.95)
        + `<g transform="translate(274 28)">`
        + `<rect x="0" y="0" width="90" height="248" fill="#6AC4D0"/>`
        + vBands(0, 248, ['#B8E6EC', '#6BC5D2', '#3D9FB2', '#7ED2DC'], 8, 0, 90)
        + `<path d="M0 182q28-14 56-4t34-6v76H0Z" fill="#2E7D8E" opacity=".35"/>`
        + `</g>`
        /* fuller arching parlor palm behind the black-iron & bamboo frame (ep06-1.jpg!) */
        + `<g>`
        + fanPalm(156, 224, 1.16, '#38683C', '#588D4D', '#8BB966')
        + fanPalm(194, 214, 0.92, '#3E6E42', '#609452', '#94C06D')
        + `<line x1="102" y1="154" x2="102" y2="342" stroke="#242226" stroke-width="5"/>`
        + `<line x1="258" y1="154" x2="258" y2="342" stroke="#242226" stroke-width="5"/>`
        + `<line x1="94" y1="216" x2="266" y2="216" stroke="#B58A52" stroke-width="5.5"/>`
        + `<line x1="94" y1="262" x2="266" y2="262" stroke="#B58A52" stroke-width="5.5"/>`
        + `</g>`
        /* tall sculptural floor lamp with warm champagne-silk shade (ep06-1.jpg!) */
        + halo(264, 152, 74, '#FFF0BE', 0.34)
        + `<g transform="translate(262 34)">`
        + `<line x1="0" y1="118" x2="0" y2="320" stroke="#5A4C3E" stroke-width="6"/>`
        + `<line x1="14" y1="124" x2="14" y2="320" stroke="#7A6856" stroke-width="3.5"/>`
        + `<path d="M-34 2h68l22 114h-112Z" fill="#DFCEB0" ${S}/>`
        + `<path d="M-26 10h52l14 96h-80Z" fill="#EDE0C8" opacity=".68"/>`
        + `<ellipse cx="0" cy="116" rx="56" ry="8" fill="#F8EAC2" opacity=".78"/>`
        + `</g>`
        /* antique dark-wood cabinet & painted porcelain chest left (ep06-1.jpg!) */
        + `<g transform="translate(8 202)">`
        + `<rect x="4" y="42" width="68" height="120" fill="#6A4430" ${SM}/>`
        + `<rect x="0" y="38" width="76" height="8" rx="1" fill="#7D523A" ${SM}/>`
        + `<rect x="10" y="6" width="54" height="32" rx="3" fill="#EFEAE0" ${SM}/>`
        + `<path d="M10 14h54M28 6v32M46 6v32" stroke="#9B8A6E" stroke-width="1.3"/>`
        + `<circle cx="19" cy="24" r="4" fill="#7EA882"/><circle cx="37" cy="24" r="4" fill="#D4848E"/><circle cx="55" cy="24" r="4" fill="#7FA4C4"/>`
        + `</g>`
        /* plush burnt-orange faux-fur throw lower-left (ep06-1.jpg!) */
        + `<g transform="translate(0 326)">`
        + `<path d="M-6 26q38-36 74-18t36 48v80H-6Z" fill="#D86122" stroke="#8C3812" stroke-width="1.6"/>`
        + `<path d="M12 18q22 14 14 38M44 16q24 18 16 44M70 30q18 20 10 42" fill="none" stroke="#F08646" stroke-width="3.5" stroke-linecap="round" opacity=".65"/>`
        + `</g>`
        /* chic Carrara white marble round table (soft warm rim) & delicate floral porcelain teacup */
        + vBands(392, 560, ['#EAE3D8', '#DDD5C8'], 5)
        + `<ellipse cx="180" cy="414" rx="176" ry="44" fill="#CFC6B8"/>`
        + `<ellipse cx="180" cy="408" rx="176" ry="44" fill="#FAF8F4" stroke="#B6ABA0" stroke-width="1.6"/>`
        + `<path d="M62 396q48 16 116-8t110 14" stroke="#DDD6CC" stroke-width="1.6" fill="none" opacity=".7"/>`
        + `<g transform="translate(274 374)">`
        + `<ellipse cx="16" cy="22" rx="22" ry="6.5" fill="#FFFDF9" stroke="#A69B90" stroke-width="1.2"/>`
        + `<path d="M2 2h28v14q-14 10-28 0z" fill="#FFFDF9" ${SM}/>`
        + `<line x1="3" y1="3" x2="29" y2="3" stroke="#C9A24A" stroke-width="1.4"/>`
        + `<path d="M30 5q9 0 7 9q-2 4-7 2" fill="none" stroke="${OL}" stroke-width="1.8"/>`
        + `<circle cx="12" cy="11" r="2.6" fill="#E89CB0"/><circle cx="20" cy="12" r="2.4" fill="#7CA86E"/>`
        + `</g>`,
        '#F4EEE6'
      ),
    },

    /* Серия 11 (ep11-3.jpg): гламурное парижское кафе — кремово-золотые колонны, малиново-бархатные диваны и мраморные столики с розами */
    cafe: {
      outfit: 'cafe', x: 74, screen: { x: 4, y: 48, w: 48 },
      svg: wrap(
        vBands(0, 232, ['#F7EFE2', '#EDE0CC', '#E2D2BA'], 7)
        + `<rect x="14" y="16" width="136" height="196" fill="#EAF2F4" stroke="#C9A24A" stroke-width="2"/>`
        + `<rect x="242" y="16" width="106" height="196" fill="#E6EAE4" stroke="#C9A24A" stroke-width="2"/>`
        + `<ellipse cx="82" cy="138" rx="26" ry="34" fill="#A01C36" opacity=".68"/>`
        + `<rect x="22" y="156" width="118" height="32" fill="#FFFDF9" opacity=".88" stroke="#D2C2A8" stroke-width="1.2"/>`
        + `<ellipse cx="294" cy="146" rx="22" ry="30" fill="#9E1A34" opacity=".62"/>`
        + `<rect x="248" y="162" width="96" height="28" fill="#FFFDF9" opacity=".86" stroke="#D2C2A8" stroke-width="1.2"/>`
        + `<polygon points="20,20 56,20 20,124" fill="#FFFFFF" opacity=".24"/>`
        + `<polygon points="248,20 282,20 248,116" fill="#FFFFFF" opacity=".22"/>`
        + fanPalm(10, 68, 0.56, '#3D6B42', '#5A8D4E', '#88B464')
        /* fluted cream-and-gold architectural Parisian pillar center (ep11-3.jpg!) */
        + `<g transform="translate(154 0)">`
        + `<rect x="0" y="0" width="84" height="224" fill="#F8F3EA" stroke="#C9A24A" stroke-width="1.8"/>`
        + [14, 28, 42, 56, 70].map((fx) => `<line x1="${fx}" y1="0" x2="${fx}" y2="224" stroke="#D8C8AE" stroke-width="2.4"/><line x1="${fx + 2}" y1="0" x2="${fx + 2}" y2="224" stroke="#FFFDF9" stroke-width="1.2"/>`).join('')
        + `<line x1="6" y1="0" x2="6" y2="224" stroke="#C9A24A" stroke-width="2"/>`
        + `<line x1="78" y1="0" x2="78" y2="224" stroke="#C9A24A" stroke-width="2"/>`
        + `</g>`
        /* sumptuous raspberry-crimson velvet banquettes (ep11-3.jpg!) */
        + `<g>`
        + `<rect x="-6" y="206" width="372" height="176" rx="12" fill="#8C132C" ${S}/>`
        + vBands(210, 380, ['#A21836', '#8B122B', '#6E0D21'], 7)
        + `<path d="M-4 218q184 12 368-6" fill="none" stroke="#C43B58" stroke-width="6" opacity=".48"/>`
        + `<path d="M-4 234q184 14 368-4" fill="none" stroke="#580A1A" stroke-width="3" opacity=".55"/>`
        + [54, 118, 182, 246, 310].map((vx) => `<path d="M${vx} 228q-3 70 0 144" stroke="#580A1A" stroke-width="2.6" fill="none" opacity=".6"/>`).join('')
        + `</g>`
        /* white marble-topped Parisian bistro tables trimmed in brass (ep11-3.jpg!) */
        + `<g>`
        + `<polygon points="-10,378 370,378 386,560 -26,560" fill="#FAF7F2" ${S}/>`
        + `<line x1="-10" y1="382" x2="370" y2="382" stroke="#C9A24A" stroke-width="4"/>`
        + `<line x1="210" y1="382" x2="228" y2="560" stroke="#C9A24A" stroke-width="3.2"/>`
        + `<path d="M24 418q56 12 112-8M236 432q48-14 102 10M48 486q74-10 138 14" stroke="#E0D8CE" stroke-width="1.6" fill="none"/>`
        + `<ellipse cx="148" cy="442" rx="28" ry="18" fill="none" stroke="#C9A24A" stroke-width="1.6" opacity=".65"/>`
        + `<ellipse cx="148" cy="442" rx="22" ry="13" fill="none" stroke="#C9A24A" stroke-width="1" stroke-dasharray="3 2" opacity=".65"/>`
        + `<g transform="translate(274 354)">`
        + `<ellipse cx="14" cy="24" rx="18" ry="5.5" fill="#FFFDF9" ${SM}/>`
        + `<line x1="-4" y1="22" x2="6" y2="25" stroke="#C9A24A" stroke-width="2" stroke-linecap="round"/>`
        + `<path d="M2 4h24v15q-12 9-24 0z" fill="#FFFDF9" ${SM}/>`
        + `<ellipse cx="14" cy="5" rx="11" ry="3" fill="#B6865A"/>`
        + `</g>`
        + `<g transform="translate(230 342)">`
        + `<rect x="4" y="18" width="16" height="24" rx="4" fill="#D9AE47" ${SM}/>`
        + `<circle cx="8" cy="12" r="7" fill="#F4B2C2" stroke="#A6546A" stroke-width="1.1"/>`
        + `<circle cx="17" cy="14" r="6.5" fill="#F8C6D2" stroke="#A6546A" stroke-width="1.1"/>`
        + `<circle cx="13" cy="6" r="6" fill="#E89CB0" stroke="#A6546A" stroke-width="1.1"/>`
        + `</g></g>`,
        '#F3E9DC'
      ),
    },

    /* Серия 7 (ep07-3.jpg): тосканский бассейн — голубое небо, стройные кипарисы, ажурная белая беседка, терракота, бирюзовая вода и надувной единорог */
    pool: {
      outfit: 'pool', x: 74, screen: { x: 4, y: 48, w: 48 },
      svg: wrap(
        vBands(0, 266, ['#3E86C6', '#6AAEE0', '#A4D3F0', '#D4EBF8'], 10)
        + `<g fill="#FFFDF9" opacity=".48"><ellipse cx="76" cy="54" rx="58" ry="11"/><ellipse cx="268" cy="40" rx="52" ry="9"/></g>`
        + `<path d="M0 242q74-22 156-10t140-18l64 14v56H0z" fill="#5D7D58"/>`
        + cypress(20, 256, 78, 16, '#294B30', '#3E6843')
        + cypress(56, 256, 108, 20, '#26462C', '#3B6340')
        + cypress(88, 256, 134, 24, '#2B4E32', '#426E47')
        + cypress(120, 256, 122, 22, '#24442B', '#3A613E')
        + cypress(164, 256, 152, 24, '#2C5034', '#447049')
        + cypress(258, 256, 128, 22, '#27482E', '#3D6642')
        + cypress(318, 256, 144, 26, '#23422A', '#395F3E')
        /* ornate white wrought-iron garden gazebo / pavilion right (ep07-3.jpg!) */
        + `<g transform="translate(184 96)">`
        + `<rect x="6" y="130" width="166" height="44" fill="#8C7E6A" opacity=".82"/>`
        + `<path d="M18 70q70-48 140 0" fill="#F8F2E2" opacity=".8"/>`
        + `<path d="M62 34q26-30 52 0" fill="none" stroke="#FFFDF9" stroke-width="2.2"/>`
        + `<line x1="88" y1="6" x2="88" y2="34" stroke="#FFFDF9" stroke-width="2"/>`
        + `<path d="M6 74q82-56 164 0" fill="none" stroke="#FFFDF9" stroke-width="2.4"/>`
        + `<line x1="8" y1="74" x2="170" y2="74" stroke="#FFFDF9" stroke-width="2.2"/>`
        + [12, 62, 114, 164].map((gx) => `<line x1="${gx}" y1="74" x2="${gx}" y2="172" stroke="#FFFDF9" stroke-width="2.6"/>`).join('')
        + `<path d="M12 104q25-26 50 0M62 104q26-26 52 0M114 104q25-26 50 0" fill="none" stroke="#FFFDF9" stroke-width="1.6"/>`
        + [24, 48, 76, 100, 128, 152].map((sx) => `<circle cx="${sx}" cy="84" r="3" fill="none" stroke="#FFFDF9" stroke-width="1.2"/>`).join('')
        + foliage(116, 166, 52, 22, '#466A3E', '#60864E', '#85A466', 4)
        + `</g>`
        /* warm terracotta-tiled pool deck with subtle tile grid & white loungers */
        + vBands(264, 484, ['#CD7450', '#BD6341', '#AA5434'], 7)
        + [296, 336, 384, 436].map((ty) => `<line x1="0" y1="${ty}" x2="360" y2="${ty}" stroke="#8F4326" stroke-width="1" opacity=".28"/>`).join('')
        + `<g stroke="#FFFDF9" stroke-width="2.8" stroke-linecap="round">`
        + `<path d="M4 282h56l14 12M12 294l-6 18M56 294l4 18"/>`
        + `<path d="M-2 308h66l14 14M10 322l-6 20M62 322l4 20"/>`
        + `</g>`
        /* sparkling turquoise rectangular pool in perspective (ep07-3.jpg!) */
        + `<polygon points="88,284 224,284 320,478 24,478" fill="#FFFDF9" opacity=".82"/>`
        + `<polygon points="94,290 218,290 308,472 36,472" fill="#3AB4C8"/>`
        + `<polygon points="94,290 218,290 264,380 64,380" fill="#4DC8DA"/>`
        + `<polygon points="64,380 264,380 308,472 36,472" fill="#2E9EB4"/>`
        + `<g stroke="#B8F2FA" stroke-width="2.2" stroke-linecap="round" opacity=".62" fill="none">`
        + `<path d="M92 324q32-6 64 0t52 0M72 364q44-6 88 0t76 0M56 410q56-8 112 0t94 0M48 450q60-7 120 0t102 0"/>`
        + `</g>`
        /* adorable inflatable white unicorn floatie bobbing in pool (ep07-3.jpg!) */
        + `<g transform="translate(114 316)">`
        + `<ellipse cx="0" cy="14" rx="28" ry="10" fill="#227E92" opacity=".35"/>`
        + `<ellipse cx="0" cy="8" rx="26" ry="9" fill="#FFFDF9" ${SM}/>`
        + `<path d="M-12 6c-6-18-2-32 8-30 6 1 6 10 0 12-4 2-2 10 2 18" fill="#FFFDF9" ${SM}/>`
        + `<path d="M-2 -24l10-10-4 12z" fill="#F2C849" stroke="#8C6A1C" stroke-width="1"/>`
        + `<path d="M-14 -16q-6 4-4 12" fill="none" stroke="#E89CB0" stroke-width="3" stroke-linecap="round"/>`
        + `</g>`
        /* pale mint-cream rolled poolside lounge cushion across bottom foreground */
        + vBands(472, 560, ['#EEF4EC', '#DFE8DF', '#CFDCD2'], 5)
        + `<path d="M0 472q180-10 360 0" fill="none" stroke="#B8C8BC" stroke-width="2.4"/>`
        + `<line x1="22" y1="472" x2="10" y2="560" stroke="#76B5DE" stroke-width="6" opacity=".55"/>`,
        '#BFE0F4'
      ),
    },
  };

  window.Sets = { SETS, ROOMS };
})();
