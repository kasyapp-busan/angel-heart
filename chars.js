/* Cartoon cast for «Сердце ангела» — fan-art, drawn as SVG.
   Chars.svg(id, face, opts) returns markup; faces: neutral happy love shock smug sad angry eyeroll sleep cry. */
(() => {
  'use strict';
  const OL = '#3A2A26';
  const SKIN = '#F8D7C4';
  const S = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const S2 = `stroke="${OL}" stroke-width="2.2" stroke-linecap="round" fill="none"`;

  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 3C-1.5 0-6-0.5-6 3.2c0 3 6 6.8 6 6.8s6-3.8 6-6.8C6-0.5 1.5 0 0 3z" fill="${c}"/>`;

  function face(f, o) {
    const lip = o.lips || '#B43A53';
    let s = '';
    s += `<ellipse cx="40" cy="73" rx="6.5" ry="3.8" fill="${o.blush || '#F09AA6'}" opacity="${o.makeup ? .75 : .45}"/>`;
    s += `<ellipse cx="80" cy="73" rx="6.5" ry="3.8" fill="${o.blush || '#F09AA6'}" opacity="${o.makeup ? .75 : .45}"/>`;
    const brows = {
      neutral: ['M41 51q6-3 12 0', 'M67 51q6-3 12 0'], happy: ['M41 50q6-4 12 0', 'M67 50q6-4 12 0'],
      love: ['M41 50q6-4 12 0', 'M67 50q6-4 12 0'], shock: ['M41 46q6-5 12-1', 'M67 45q6-4 12 1'],
      smug: ['M41 53q6-1 12 0', 'M67 47q6-4 12-1'], sad: ['M41 54l12-4', 'M79 54l-12-4'],
      cry: ['M41 54l12-4', 'M79 54l-12-4'], angry: ['M41 49l12 5', 'M79 49l-12 5'],
      eyeroll: ['M41 49q6-3 12 0', 'M67 49q6-3 12 0'], sleep: ['M41 53q6-2 12 0', 'M67 53q6-2 12 0'],
    }[f] || ['M41 51q6-3 12 0', 'M67 51q6-3 12 0'];
    const bc = o.brow || OL;
    s += `<path d="${brows[0]}" stroke="${bc}" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="${brows[1]}" stroke="${bc}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    const L = 47; const R = 73; const Y = 62;
    const dotEye = (x, ry = 3.8) => `<ellipse cx="${x}" cy="${Y}" rx="3.2" ry="${ry}" fill="${OL}"/><circle cx="${x + 1.1}" cy="${Y - 1.4}" r="1.1" fill="#fff"/>`;
    switch (f) {
      case 'happy': s += `<path d="M42 64q5-6 10 0M68 64q5-6 10 0" ${S2} stroke-width="2.6"/>`; break;
      case 'love': s += heart(L, Y - 4, .95, '#D7385E') + heart(R, Y - 4, .95, '#D7385E'); break;
      case 'shock': s += `<circle cx="${L}" cy="${Y}" r="5.6" fill="#fff" ${S} stroke-width="1.8"/><circle cx="${R}" cy="${Y}" r="5.6" fill="#fff" ${S} stroke-width="1.8"/><circle cx="${L}" cy="${Y}" r="2.2" fill="${OL}"/><circle cx="${R}" cy="${Y}" r="2.2" fill="${OL}"/>`; break;
      case 'smug': s += `<path d="M42 61h10M68 61h10" ${S2}/><ellipse cx="${L}" cy="63.2" rx="2.6" ry="1.9" fill="${OL}"/><ellipse cx="${R}" cy="63.2" rx="2.6" ry="1.9" fill="${OL}"/>`; break;
      case 'sad': s += dotEye(L, 3.2) + dotEye(R, 3.2); break;
      case 'cry': s += `<path d="M42 63q5-4 10 0M68 63q5-4 10 0" ${S2}/><path d="M44 66q-3 8 0 12q3-4 0-12zM76 66q-3 8 0 12q3-4 0-12z" fill="#7EC4EE" stroke="#4E9CCB" stroke-width="1"/>`; break;
      case 'angry': s += dotEye(L, 3) + dotEye(R, 3); break;
      case 'eyeroll': s += `<ellipse cx="${L}" cy="${Y}" rx="4.6" ry="5.2" fill="#fff" ${S} stroke-width="1.8"/><ellipse cx="${R}" cy="${Y}" rx="4.6" ry="5.2" fill="#fff" ${S} stroke-width="1.8"/><circle cx="${L + .6}" cy="${Y - 2.6}" r="2.1" fill="${OL}"/><circle cx="${R + .6}" cy="${Y - 2.6}" r="2.1" fill="${OL}"/>`; break;
      case 'sleep': s += `<path d="M42 62q5 4 10 0M68 62q5 4 10 0" ${S2}/>`; break;
      default: s += dotEye(L) + dotEye(R);
    }
    if (o.lashes && !['love', 'happy'].includes(f)) s += `<path d="M41.5 60l-3.5-3M42.5 58.5l-2.5-4M78.5 60l3.5-3M77.5 58.5l2.5-4" ${S2} stroke-width="1.8"/>`;
    if (o.lashes && f === 'happy') s += `<path d="M42 64l-3-2M78 64l3-2" ${S2} stroke-width="1.8"/>`;
    const mouths = {
      neutral: `<path d="M54 78q6 4 12 0" stroke="${o.makeup ? lip : OL}" stroke-width="${o.makeup ? 3.4 : 2.3}" stroke-linecap="round" fill="none"/>`,
      happy: `<path d="M51 76q9 13 18 0z" fill="#8E2C3F" ${S} stroke-width="2"/><path d="M55 82q5-3 10 0q-5 4-10 0z" fill="#F07D95"/>`,
      shock: `<ellipse cx="60" cy="80" rx="4.2" ry="5.6" fill="#8E2C3F" ${S} stroke-width="2"/>`,
      smug: `<path d="M54 79q7 2 12-4" stroke="${o.makeup ? lip : OL}" stroke-width="${o.makeup ? 3.4 : 2.3}" stroke-linecap="round" fill="none"/>`,
      sad: `<path d="M54 81q6-6 12 0" ${S2}/>`,
      angry: `<path d="M53 80q7-4 14 0" ${S2} stroke-width="2.6"/>`,
      eyeroll: `<path d="M55 79h10" ${S2}/>`,
      sleep: `<ellipse cx="60" cy="79" rx="2.2" ry="2.8" fill="#8E2C3F"/>`,
    };
    mouths.love = mouths.happy;
    mouths.cry = `<path d="M52 82q8-9 16 0z" fill="#8E2C3F" ${S} stroke-width="2"/>`;
    s += mouths[f] || mouths.neutral;
    return s;
  }

  const head = (wide) => wide
    ? `<path d="M27 65c0-20 14-34 33-34s33 14 33 34c0 20-15 32-33 32S27 85 27 65z" fill="${SKIN}" ${S}/>`
    : `<path d="M30 64c0-19 13-33 30-33s30 14 30 33c0 19-13 32-30 32S30 83 30 64z" fill="${SKIN}" ${S}/>`;
  const neck = (w = 10) => `<path d="M${60 - w} 90v14h${2 * w}V90z" fill="#EFC3AC" ${S} stroke-width="2"/>`;

  const DEF = {
    igor: {
      wide: true,
      opts: { lashes: true, makeup: true, lips: '#C9466A', blush: '#F28CA0', brow: '#5B3A2A' },
      back: `<path d="M27 66C23 34 40 23 60 23s37 11 33 43c2 22 6 44 9 60-8 7-18 4-22-5V96H40v25c-4 9-14 12-22 5 3-16 7-38 9-60z" fill="url(#g-igor-hair)" ${S}/>`,
      body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#2A2428" ${S}/>
        <path d="M30 116a6 6 0 0 0 11 2a6 6 0 0 0 11 0a6 6 0 0 0 11 0a6 6 0 0 0 11 0a6 6 0 0 0 11 -2" fill="none" stroke="#4A3F45" stroke-width="5" stroke-linecap="round"/>
        <path d="M45 104q15 26 30 0" fill="none" stroke="#D9AE47" stroke-width="3" stroke-dasharray="3.5 2.2" stroke-linecap="round"/>
        <circle cx="60" cy="124" r="3.6" fill="#E7BE57" stroke="${OL}" stroke-width="1.4"/>`,
      front: `<path d="M30 62c-1-25 13-35 30-35 19 0 31 11 30 33-6-13-16-19-28-19-13 0-24 8-32 21z" fill="url(#g-igor-hair)" ${S}/>
        <circle cx="30" cy="78" r="4.4" fill="none" stroke="#D9AE47" stroke-width="2.6"/><circle cx="90" cy="78" r="4.4" fill="none" stroke="#D9AE47" stroke-width="2.6"/>`,
    },
    sergei: {
      opts: { brow: '#9C7A3C' },
      back: `<path d="M28 68c-3-33 13-45 33-45s36 12 32 45c1 10-1 20-5 23-5 3-9-1-9-7H39c0 6-4 10-9 7-4-3-3-13-2-23z" fill="#EBD08A" ${S}/>`,
      body: `<path d="M28 162c0-34 12-55 32-57 20 2 32 23 32 57z" fill="#2C2D3A" ${S}/>
        <path d="M49 96h22v13H49z" fill="#FFFDF9" ${S} stroke-width="2"/>
        <path d="M29 138q31-6 62 0" stroke="#FFFDF9" stroke-width="5" fill="none"/>`,
      front: `<path d="M29 64c-2-27 14-39 33-39 18 0 32 11 31 36-6-10-14-17-24-18-6 6-18 9-29 13-5 2-9 5-11 8z" fill="#F2DC9C" ${S}/>
        <path d="M66 27c-4 8-12 14-22 17" stroke="#D2B36A" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      neckW: 9,
    },
    kholodenko: {
      opts: { lashes: true, makeup: true, lips: '#C8243F', blush: '#F2949F', brow: '#8C6A3A' },
      back: `<path d="M27 66C23 36 40 24 60 24s37 12 33 42c2 14 9 28 7 42-4 9-13 9-17 2 3-10-1-20-3-28H40c-2 8-6 18-3 28-4 7-13 7-17-2-2-14 5-28 7-42z" fill="#E0BE78" ${S}/>
        <path d="M24 100q5 8 2 18M96 100q-5 8-2 18" stroke="#C9A35E" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      body: `<path d="M14 162c0-30 10-50 27-57 6 6 32 6 38 0 17 7 27 27 27 57z" fill="#1F2A44" ${S}/>
        <path d="M44 106c-6 10-6 22 2 28 6 4 12 2 14-3 2 5 8 7 14 3 8-6 8-18 2-28-8 5-24 5-32 0z" fill="#F7D5C4" ${S} stroke-width="2"/>
        <path d="M46 126q7 6 14 4M60 130q7 2 14-4" stroke="#E8B8A4" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M41 105l-6 16 10 4 4 22M79 105l6 16-10 4-4 22" fill="none" stroke="#34436A" stroke-width="3" stroke-linejoin="round"/>
        <path d="M52 106q8 8 16 0" fill="none" stroke="#D9AE47" stroke-width="2"/><circle cx="60" cy="114" r="2.6" fill="#E7BE57" stroke="${OL}" stroke-width="1.2"/>`,
      front: `<path d="M30 64c-2-25 12-37 31-37 19 0 31 12 29 33-9-13-21-18-33-16-11 2-21 9-27 20z" fill="#EBD196" ${S}/>
        <path d="M48 31c-8 6-12 14-13 22M70 30c6 4 10 10 12 18" stroke="#D2B06A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <circle cx="29" cy="80" r="3.4" fill="#E7BE57" stroke="${OL}" stroke-width="1.2"/><circle cx="91" cy="80" r="3.4" fill="#E7BE57" stroke="${OL}" stroke-width="1.2"/>`,
      prop: `<g transform="translate(92 124) rotate(-8)"><rect x="-14" y="-18" width="16" height="24" rx="2.5" fill="#1F2A44" ${S} stroke-width="1.8" transform="rotate(-18)"/><rect x="-6" y="-20" width="16" height="24" rx="2.5" fill="#F6D9E1" ${S} stroke-width="1.8"/><rect x="2" y="-18" width="16" height="24" rx="2.5" fill="#BFD9EE" ${S} stroke-width="1.8" transform="rotate(16)"/><circle cx="2" cy="6" r="6" fill="${SKIN}" ${S} stroke-width="1.8"/><path d="M-1 9l1 3M3 10l1 3" stroke="#C8243F" stroke-width="2.2" stroke-linecap="round"/></g>`,
    },
    bober: {
      noHead: true, noFace: true,
      back: `<ellipse cx="92" cy="140" rx="22" ry="12" transform="rotate(-24 92 140)" fill="#6B4A2E" ${S}/><path d="M78 134l26-10M80 142l26-10M84 149l20-8" stroke="#55391F" stroke-width="1.6"/>`,
      body: `<ellipse cx="58" cy="122" rx="30" ry="34" fill="#9A6B43" ${S}/><ellipse cx="58" cy="128" rx="18" ry="22" fill="#C99A6B"/>
        <circle cx="38" cy="40" r="8" fill="#9A6B43" ${S}/><circle cx="80" cy="40" r="8" fill="#9A6B43" ${S}/>
        <path d="M33 66c0-20 11-32 26-32s26 12 26 32c0 16-11 26-26 26S33 82 33 66z" fill="#A9774D" ${S}/>
        <ellipse cx="59" cy="76" rx="14" ry="10" fill="#D4AB7E"/>
        <circle cx="49" cy="61" r="3.6" fill="${OL}"/><circle cx="70" cy="61" r="3.6" fill="${OL}"/><circle cx="50.2" cy="59.8" r="1.2" fill="#fff"/><circle cx="71.2" cy="59.8" r="1.2" fill="#fff"/>
        <ellipse cx="59.5" cy="70" rx="5" ry="3.4" fill="${OL}"/>
        <path d="M54 78h11v10h-11z" fill="#FFFDF9" ${S} stroke-width="1.8"/><path d="M59.5 78v10" stroke="${OL}" stroke-width="1.4"/>
        <path d="M34 116q-6 8 2 14M82 116q6 8-2 14" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <rect x="40" y="148" width="40" height="8" rx="4" fill="#B98A5C" ${S} stroke-width="1.8" transform="rotate(-6 60 152)"/>`,
      front: '',
    },
    net: {
      noHead: true,
      opts: { brow: '#1F2A44' },
      back: '',
      body: `<rect x="28" y="22" width="64" height="122" rx="14" fill="#2A2A33" ${S}/><rect x="33" y="30" width="54" height="104" rx="8" fill="#F4F8FC"/>
        <rect x="50" y="25" width="20" height="3.4" rx="1.7" fill="#55556A"/>
        <g font-family="sans-serif" font-size="8.5" font-weight="700" fill="#7A2140"><text x="37" y="124">♥99+</text><text x="62" y="124" fill="#1F2A44">💬2к</text></g>
        <path d="M28 96q-12 4-14 18M92 96q12 4 14 18" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M46 144v14M74 144v14" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`,
      front: '',
    },
    oleg: {
      opts: { brow: '#5B3A22' },
      back: '',
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#8DB6D9" ${S}/><path d="M50 104l10 12 10-12" fill="none" ${S} stroke-width="2"/>`,
      front: `<path d="M31 58c0-20 12-29 29-29 18 0 30 9 29 29-4-7-10-10-18-10-4 3-10 4-16 3-8-1-17 1-24 7z" fill="#6B4428" ${S}/>`,
      prop: `<g transform="translate(78 122)"><path d="M-6 4l8 30M2 4l2 30M10 4l-4 30" stroke="#4E8A55" stroke-width="2.6"/><circle cx="-8" cy="0" r="7" fill="#E8A3B5" ${S} stroke-width="1.6"/><circle cx="4" cy="-4" r="7.5" fill="#F4C1CF" ${S} stroke-width="1.6"/><circle cx="14" cy="2" r="6.5" fill="#D96C8B" ${S} stroke-width="1.6"/><path d="M-12 14h30l-6 10h-18z" fill="#FFFDF9" ${S} stroke-width="1.6"/></g>`,
    },
    maksim: {
      opts: { brow: '#2E241F' },
      back: '',
      body: `<path d="M24 162c0-35 14-56 36-58 22 2 36 23 36 58z" fill="#E2661F" ${S}/><path d="M44 106q16 14 32 0" fill="none" stroke="#B94E12" stroke-width="3"/>
        <g fill="#2A2A33" ${S} stroke-width="1.8"><path d="M36 104q24 18 48 0" fill="none" stroke="#2A2A33" stroke-width="4"/><circle cx="36" cy="106" r="7"/><circle cx="84" cy="106" r="7"/></g>`,
      front: `<path d="M30 56c0-18 13-28 30-28s30 10 30 28c-10-6-20-8-30-8s-20 2-30 8z" fill="#2E241F" ${S}/>
        <path d="M30 50c2-16 14-24 30-24s28 8 30 24z" fill="#C2343F" ${S}/><path d="M28 50h-12q-2-6 6-7h10z" fill="#C2343F" ${S} stroke-width="2"/>`,
    },
    nikita: {
      opts: { brow: '#3B2618' },
      back: `<path d="M29 66c-3-26 12-38 31-38s34 12 31 38c-4-4-6-9-6-14H35c0 5-2 10-6 14z" fill="#3B2618" ${S}/>`,
      body: `<path d="M24 162c0-35 14-56 36-58 22 2 36 23 36 58z" fill="#FFFDF9" ${S}/>
        <path d="M27 126h66M25 138h70M24 150h72" stroke="#1F2A44" stroke-width="4"/>`,
      front: `<path d="M31 58c3-12 12-19 22-18 6-6 18-6 24 0 8 3 12 10 12 18-6-6-14-8-22-6-4-4-12-5-18-1-6 1-12 3-18 7z" fill="#3B2618" ${S}/>
        <path d="M30 40c4-12 18-18 32-16 14 2 26 10 26 18-14 4-38 4-58-2z" fill="#7A2140" ${S}/><circle cx="60" cy="22" r="3" fill="#7A2140" ${S} stroke-width="1.6"/>`,
      prop: `<g transform="translate(86 120) rotate(20)"><path d="M0-22v30" stroke="#C9A24A" stroke-width="4" stroke-linecap="round"/><path d="M-3-22q3-10 6 0z" fill="#E2661F" ${S} stroke-width="1.4"/></g>`,
    },
    bumchik: {
      opts: { brow: '#C9A24A' },
      back: '',
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#9BE15D" ${S}/><path d="M48 104v20M72 104v20" stroke="#5E9A2A" stroke-width="3"/>
        <path d="M44 106q16 20 32 0" fill="none" stroke="#C0C0C8" stroke-width="3.4" stroke-dasharray="4 2"/>`,
      front: `<path d="M30 58l-2-16 9 6 3-16 8 10 6-16 6 14 8-12 4 16 10-8-2 16 9-2-6 12c-14-8-38-10-53-4z" fill="#F4E27A" ${S}/>`,
      prop: `<g transform="translate(88 112) rotate(14)"><rect x="-9" y="-16" width="18" height="30" rx="4" fill="#2A2A33" ${S} stroke-width="1.8"/><rect x="-6" y="-12" width="12" height="21" rx="2" fill="#BFD9EE"/><circle cx="0" cy="-8" r="2.2" fill="#E04848"/></g>`,
    },
    kesha: {
      opts: { brow: '#5A3B2A' },
      back: '',
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#C2343F" ${S}/><path d="M38 116h44v46H38z" fill="#FFFDF9" ${S} stroke-width="2"/><path d="M44 116q16-12 32 0" fill="none" stroke="#FFFDF9" stroke-width="3"/>`,
      front: `<path d="M32 46c-8-4-6-16 4-16 2-8 14-10 20-4 6-6 18-4 20 4 10 0 12 12 4 16z" fill="#FFFDF9" ${S}/><path d="M34 46h52v6H34z" fill="#F1E7E2" ${S} stroke-width="2"/>`,
    },
    ioann: {
      opts: { brow: '#3B2E28' },
      back: '',
      body: `<path d="M24 162c0-35 14-56 36-58 22 2 36 23 36 58z" fill="#D8C3A5" ${S}/><path d="M50 104l10 14 10-14" fill="none" ${S} stroke-width="2"/>`,
      front: `<path d="M31 58c0-20 13-29 29-29s29 9 29 29c-6-10-16-13-29-13S37 48 31 58z" fill="#3B2E28" ${S}/>`,
      prop: `<g ${S} stroke-width="1.8"><path d="M4 128h22v28H4z" fill="#E2661F"/><path d="M9 128q6-12 12 0" fill="none"/><path d="M94 128h22v28H94z" fill="#2A2428"/><path d="M99 128q6-12 12 0" fill="none"/><text x="105" y="146" font-size="9" text-anchor="middle" fill="#FFFDF9" stroke="none" font-weight="700">CC</text></g>`,
    },
    mama: {
      wide: true,
      opts: { brow: '#7A4A2A', makeup: true, lips: '#B8475C' },
      back: `<path d="M28 70c-4-30 12-42 32-42s36 12 32 42c-4 2-8 0-10-4H38c-2 4-6 6-10 4z" fill="#A65A3A" ${S}/>`,
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#8A6FB0" ${S}/><path d="M60 104v58" stroke="#6E5694" stroke-width="3"/>`,
      front: `<path d="M30 58c-2-10 6-20 14-22 4-8 18-10 24-4 10-2 22 8 22 24-6-8-12-10-20-10-4 4-12 4-18 2-8 2-16 4-22 10z" fill="#B8683F" ${S}/>`,
      prop: `<g transform="translate(60 136)"><ellipse cx="0" cy="8" rx="30" ry="7" fill="#FFFDF9" ${S} stroke-width="1.8"/><g fill="#E0A458" ${S} stroke-width="1.6"><ellipse cx="-12" cy="2" rx="10" ry="6"/><ellipse cx="8" cy="0" rx="10" ry="6"/><ellipse cx="-2" cy="-6" rx="10" ry="6"/></g></g>`,
    },
    astro: {
      opts: { brow: '#2B1F3A', makeup: true, lips: '#8E2C6A' },
      back: `<path d="M27 66c-4-30 13-42 33-42s37 12 33 42c2 20 4 34 6 44-6 6-14 4-18-2V96H39v12c-4 6-12 8-18 2 2-10 4-24 6-44z" fill="#2B1F3A" ${S}/>`,
      body: `<path d="M18 162c0-35 16-56 42-58 26 2 42 23 42 58z" fill="#5B3F8C" ${S}/><path d="M18 140q42-24 84 0v22H18z" fill="#7A5BB0" ${S} stroke-width="2"/>
        <g fill="#F4D35E"><path d="M40 150l2 4 4 1-4 2-2 4-2-4-4-2 4-1z"/><path d="M78 146l2 4 4 1-4 2-2 4-2-4-4-2 4-1z"/></g>`,
      front: `<path d="M30 60c0-22 13-32 30-32s30 10 30 32c-8-10-18-14-30-14S38 50 30 60z" fill="#2B1F3A" ${S}/><path d="M30 76l-2 6 4-2 2 5 1-6z M90 76l2 6-4-2-2 5-1-6z" fill="#F4D35E"/>`,
    },
  };

  const ACC = {
    pilotka: `<path d="M34 38q26-20 52 0l-3 8q-23-14-46 0z" fill="#6A6B78" ${S}/><circle cx="60" cy="33" r="3" fill="#C9A24A" ${S} stroke-width="1.4"/>`,
    mask: `<path d="M36 57q12-8 24 1 12-9 24-1 2 12-10 12-8-1-14-4-6 3-14 4-12 0-10-12z" fill="#EFA6BC" ${S} stroke-width="2"/><path d="M60 58l-3-3m3 3l3-3" stroke="${OL}" stroke-width="1.6"/>`,
    rose: `<g transform="translate(88 124) rotate(-14)"><path d="M0 0v28" stroke="#4E8A55" stroke-width="3"/><path d="M0 12q8-6 10 2q-6 4-10-2z" fill="#4E8A55"/><path d="M-7-6c0-8 14-8 14 0 0 6-6 9-7 9s-7-3-7-9z" fill="#C2343F" ${S} stroke-width="1.6"/></g>`,
    mic: `<g transform="translate(90 122) rotate(18)"><rect x="-3" y="0" width="6" height="22" rx="2" fill="#2A2A33"/><circle cx="0" cy="-3" r="6" fill="#8C8279" ${S} stroke-width="1.6"/></g>`,
    birkin: `<g transform="translate(20 126)"><path d="M-14 6h28l-3 22h-22z" fill="#8FB4E0" ${S} stroke-width="1.8"/><path d="M-8 6q8-14 16 0" fill="none" ${S} stroke-width="1.8"/><rect x="-3" y="10" width="6" height="4" fill="#C9A24A"/></g>`,
    tear: '',
  };

  function svg(id, f = 'neutral', opts = {}) {
    const d = DEF[id];
    if (!d) return '';
    const o = d.opts || {};
    const acc = (opts.acc || []).map((a) => ACC[a] || '').join('');
    return `<svg class="ch-svg" viewBox="0 0 120 162" aria-hidden="true">${d.back || ''}${d.body}${d.noHead ? '' : neck(d.neckW || 10) + head(d.wide)}${d.noFace ? '' : face(f, o)}${d.front}${d.prop || ''}${acc}</svg>`;
  }

  function lusya(awake) {
    return `<svg class="ch-svg" viewBox="0 0 110 70" aria-hidden="true">
      <ellipse cx="58" cy="60" rx="44" ry="6" fill="rgba(42,31,29,.15)"/>
      <path d="M26 44c4-14 24-20 46-18 18 2 30 10 30 22 0 10-12 14-36 14S22 60 26 44z" fill="#D8CBB8" ${S}/>
      <path d="M88 40q8-6 12 2" fill="none" ${S}/>
      <path d="M8 36c0-12 10-20 22-20s20 8 20 20-8 20-20 20S8 48 8 36z" fill="#E4D9C8" ${S}/>
      <path d="M10 26c-6 4-8 16-4 22 4-2 8-10 8-18z" fill="#9C8B78" ${S} stroke-width="2"/><path d="M44 24c6 4 8 16 4 22-4-2-8-10-8-18z" fill="#9C8B78" ${S} stroke-width="2"/>
      <path d="M14 22q4-8 12-6q6-6 14 0" fill="none" stroke="#B9A994" stroke-width="3" stroke-linecap="round"/>
      ${awake
        ? `<circle cx="22" cy="36" r="2.8" fill="${OL}"/><circle cx="36" cy="36" r="2.8" fill="${OL}"/><path d="M27 46q2 7 4 0" fill="#F07D95" ${S} stroke-width="1.4"/>`
        : `<path d="M18 37q4 3 8 0M32 37q4 3 8 0" ${S2} stroke-width="2"/>`}
      <ellipse cx="29" cy="42" rx="3.4" ry="2.6" fill="${OL}"/>
      <path d="M40 58q6-4 12 0" fill="none" ${S} stroke-width="2"/>
    </svg>`;
  }

  window.Chars = { svg, lusya, ids: Object.keys(DEF) };
})();
