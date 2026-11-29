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

  /* outfit helpers */
  const shirt = (c, extra = '') => `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="${c}" ${S}/>${extra}`;
  const blazer = (c, inner, lapel) => `<path d="M14 162c0-30 10-50 27-57 6 6 32 6 38 0 17 7 27 27 27 57z" fill="${c}" ${S}/>
        <path d="M44 106c-6 10-6 22 2 28 6 4 12 2 14-3 2 5 8 7 14 3 8-6 8-18 2-28-8 5-24 5-32 0z" fill="${inner}" ${S} stroke-width="2"/>
        <path d="M41 105l-6 16 10 4 4 22M79 105l6 16-10 4-4 22" fill="none" stroke="${lapel}" stroke-width="3" stroke-linejoin="round"/>`;
  const cleavage = `<path d="M46 124q7 6 14 4M60 128q7 2 14-4" stroke="#D9A58F" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const KH_HAIR_BACK = `<path d="M24 70C18 36 38 22 60 22s42 14 36 48c4 10 8 22 4 32-6 6-14 4-16-2 2-10-2-18-4-24H40c-2 6-6 14-4 24-2 6-10 8-16 2-4-10 0-22 4-30z" fill="#3A2420" ${S}/>`;
  const KH_HAIR_FRONT = `<path d="M28 66c-4-24 10-38 32-38 20 0 34 12 32 34-4-6-8-10-12-12 2 6 0 10-4 12-2-10-10-16-20-18-10 4-20 12-28 22z" fill="#4A2E27" ${S}/>
        <path d="M44 34c-6 4-10 10-12 18M74 34c6 4 10 10 12 16" stroke="#6B443A" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const KH_BUN = `<circle cx="60" cy="24" r="13" fill="#3A2420" ${S}/><path d="M29 64c-2-26 12-37 31-37s33 11 31 37l-2 8H31z" fill="#3A2420" ${S}/>`;
  const KH_BUN_FRONT = `<path d="M30 60c2-20 14-30 30-30s28 10 30 30c-8-12-18-16-30-16S38 48 30 60z" fill="#4A2E27" ${S}/>`;
  const KH_EAR = `<path d="M28 80v6M92 80v6" stroke="#D9AE47" stroke-width="2.2"/><circle cx="28" cy="89" r="3" fill="#E7BE57" stroke="${OL}" stroke-width="1.2"/><circle cx="92" cy="89" r="3" fill="#E7BE57" stroke="${OL}" stroke-width="1.2"/>`;
  const GLASSES = `<g fill="rgba(255,255,255,.12)" stroke="#1E1A1A" stroke-width="3"><rect x="37" y="54" width="20" height="15" rx="4"/><rect x="63" y="54" width="20" height="15" rx="4"/></g><path d="M57 60q3-2 6 0" stroke="#1E1A1A" stroke-width="2.4" fill="none"/>`;
  const BOUQUET = (c1 = '#5A1530', c2 = '#7A2140', wrap = '#2A1F1D') => `<g transform="translate(86 126)"><circle cx="-8" cy="-4" r="7" fill="${c1}" ${S} stroke-width="1.6"/><circle cx="4" cy="-8" r="7.5" fill="${c2}" ${S} stroke-width="1.6"/><circle cx="12" cy="0" r="6.5" fill="${c1}" ${S} stroke-width="1.6"/><path d="M-14 2l14 34 14-34z" fill="${wrap}" ${S} stroke-width="1.8"/></g>`;

  const DEF = {
    igor_base: {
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
    sergei_base: {
      opts: { brow: '#9C7A3C' },
      back: `<path d="M28 68c-3-33 13-45 33-45s36 12 32 45c1 10-1 20-5 23-5 3-9-1-9-7H39c0 6-4 10-9 7-4-3-3-13-2-23z" fill="#EBD08A" ${S}/>`,
      body: `<path d="M28 162c0-34 12-55 32-57 20 2 32 23 32 57z" fill="#2C2D3A" ${S}/>
        <path d="M49 96h22v13H49z" fill="#FFFDF9" ${S} stroke-width="2"/>
        <path d="M29 138q31-6 62 0" stroke="#FFFDF9" stroke-width="5" fill="none"/>`,
      front: `<path d="M29 64c-2-27 14-39 33-39 18 0 32 11 31 36-6-10-14-17-24-18-6 6-18 9-29 13-5 2-9 5-11 8z" fill="#F2DC9C" ${S}/>
        <path d="M66 27c-4 8-12 14-22 17" stroke="#D2B36A" stroke-width="2" fill="none" stroke-linecap="round"/>`,
      neckW: 9,
    },

    /* Наталья Холоденко — по кадрам серий: тёмные волнистые волосы, комментирует из своих интерьеров */
    kholodenko: (outfit) => {
      const o = { lashes: true, makeup: true, mature: true, lips: '#A3243B', blush: '#EE9AA0', brow: '#2E1C18' };
      const pool = outfit === 'pool'; const lace = outfit === 'lace';
      const body = {
        salon: blazer('#8D929C', '#1E1A1A', '#6E737C') + cleavage,
        polka: `<path d="M18 162c0-32 12-52 32-58 6 8 14 8 20 0 20 6 32 26 32 58z" fill="#FFFDF9" ${S}/><path d="M50 104l10 16 10-16" fill="none" ${S} stroke-width="2"/>${cleavage}<g fill="#1E1A1A">${[[34,128],[46,146],[80,126],[90,148],[66,152],[30,150],[56,140],[74,112],[40,112]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`,
        cafe: blazer('#1E1A1A', '#F7D5C4', '#3A3438') + cleavage,
        pool: `<path d="M16 162c0-32 12-52 34-58 4 6 16 6 20 0 22 6 34 26 34 58z" fill="#FFFDF9" ${S}/><path d="M44 106q16 16 32 0" fill="#F7D5C4" ${S} stroke-width="2"/>${cleavage}<path d="M30 132q30 8 60 0" stroke="#E9DFD2" stroke-width="2" fill="none"/>`,
        lace: `<path d="M16 162c0-32 12-52 34-58 4 6 16 6 20 0 22 6 34 26 34 58z" fill="#1E1A1A" ${S}/><path d="M44 106q16 18 32 0" fill="#F7D5C4" ${S} stroke-width="2"/>${cleavage}<g stroke="#4A4048" stroke-width="1.2" fill="none">${[118,130,142,154].map((y) => `<path d="M22 ${y}q10-6 20 0t20 0 20 0 20 0"/>`).join('')}</g>`,
        floral: `<path d="M16 162c0-32 12-52 34-58 4 6 16 6 20 0 22 6 34 26 34 58z" fill="#FFF6F4" ${S}/><path d="M44 106q16 16 32 0" fill="#F7D5C4" ${S} stroke-width="2"/>${cleavage}<g fill="#E8A3B5">${[[32,130],[48,150],[84,132],[70,148],[90,154],[58,138]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>`,
      }[outfit || 'salon'] || '';
      const prop = pool ? `<g transform="translate(92 128) rotate(-20)"><path d="M0 0l-16-20a22 22 0 0 1 32 0z" fill="#F6D9E1" ${S} stroke-width="1.6"/><path d="M0 0l-8-22M0 0l0-24M0 0l8-22" stroke="#C9A0AC" stroke-width="1"/></g>`
        : lace || outfit === 'floral' ? '' : `<g transform="translate(92 126) rotate(-8)"><rect x="-14" y="-18" width="16" height="24" rx="2.5" fill="#1F2A44" ${S} stroke-width="1.8" transform="rotate(-18)"/><rect x="-6" y="-20" width="16" height="24" rx="2.5" fill="#F6D9E1" ${S} stroke-width="1.8"/><rect x="2" y="-18" width="16" height="24" rx="2.5" fill="#BFD9EE" ${S} stroke-width="1.8" transform="rotate(16)"/><circle cx="2" cy="6" r="6" fill="${SKIN}" ${S} stroke-width="1.8"/><path d="M-1 9l1 3M3 10l1 3" stroke="#A3243B" stroke-width="2.2" stroke-linecap="round"/></g>`;
      const hat = pool ? `<path d="M8 50q52-26 104 0q-14 10-52 8T8 50z" fill="#2F5FA8" ${S}/><path d="M34 46c2-20 14-28 26-28s24 8 26 28q-26 8-52 0z" fill="#2F5FA8" ${S}/><path d="M35 40q25 8 50 0" stroke="#1F2A44" stroke-width="3" fill="none"/>` : '';
      return { wide: true, opts: o, back: lace ? KH_BUN : KH_HAIR_BACK, body, front: (lace ? KH_BUN_FRONT : KH_HAIR_FRONT) + KH_EAR + (outfit === 'cafe' ? GLASSES : '') + hat, prop };
    },

    igor: (outfit) => {
      const b = DEF.igor_base;
      const bodies = {
        feathers: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#1E1A1A" ${S}/>${Array.from({ length: 13 }, (_, i) => { const a = -170 + i * 13.5; const r = a * Math.PI / 180; const x = 60 + Math.cos(r) * 52; const y = 92 + Math.sin(r) * 50; return `<path d="M60 96L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#141214" stroke-width="12" stroke-linecap="round"/><path d="M60 96L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#3A3640" stroke-width="2"/>`; }).join('')}<circle cx="60" cy="126" r="4" fill="#E7BE57" stroke="${OL}" stroke-width="1.4"/>`,
        leopard: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#C98A4B" ${S}/><g fill="#3A2420">${[[26,140],[40,124],[52,150],[70,130],[84,146],[94,128],[34,154],[62,116],[78,112],[46,112]].map(([x,y]) => `<path d="M${x} ${y}c3-4 8-2 7 2s-6 5-8 2" /><circle cx="${x+3}" cy="${y-1}" r="1.2" fill="#C98A4B"/>`).join('')}</g>`,
        white: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#FFFDF9" ${S}/><path d="M30 118q30 14 60 0" stroke="#E9DFD2" stroke-width="3" fill="none"/><path d="M40 106q20 10 40 0" fill="none" stroke="#D9AE47" stroke-width="2.4" stroke-dasharray="3 2"/>`,
        grey: blazer('#8D929C', '#2A2428', '#6E737C'),
        red: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#8C1D2E" ${S}/><path d="M36 112l10 40M84 112l-10 40" stroke="#5E1220" stroke-width="2.4"/>`,
      };
      return { ...b, body: bodies[outfit] || b.body, front: b.front + (outfit === 'grey' ? GLASSES : '') };
    },
    sergei: (outfit) => {
      const b = DEF.sergei_base;
      const bodies = {
        white: `<path d="M28 162c0-34 12-55 32-57 20 2 32 23 32 57z" fill="#FFFDF9" ${S}/><path d="M48 106l12 14 12-14" fill="none" ${S} stroke-width="2"/>`,
        red: `<path d="M24 162c0-34 14-55 36-57 22 2 36 23 36 57z" fill="#D2283C" ${S}/><path d="M50 106l10 20 10-20" fill="#FFFDF9" ${S} stroke-width="2"/>`,
        satin: `<path d="M28 162c0-34 12-55 32-57 20 2 32 23 32 57z" fill="#E7D3AE" ${S}/><path d="M46 104q14 22 28 0" fill="#F3E6CC" ${S} stroke-width="2"/><path d="M36 130q24 10 48 0" stroke="#CDB68C" stroke-width="2" fill="none"/>`,
        grey: blazer('#8D929C', '#FFFDF9', '#6E737C'),
        print: `<path d="M28 162c0-34 12-55 32-57 20 2 32 23 32 57z" fill="#F1E4D8" ${S}/><g fill="#5A3A30">${[[38,124],[52,140],[70,122],[82,144],[46,156],[66,154],[60,112]].map(([x,y]) => `<path d="M${x} ${y}l4-5 4 5-4 5z"/>`).join('')}</g>`,
        black: `<path d="M26 162c0-34 12-55 34-57 22 2 34 23 34 57z" fill="#1E1A1A" ${S}/><path d="M48 106l12 14 12-14" fill="none" stroke="#3A3438" stroke-width="2"/>`,
      };
      return { ...b, body: bodies[outfit] || b.body };
    },

    /* кандидаты — по обложкам и кадрам серий */
    oleg: {
      opts: { brow: '#2E1C18' },
      back: `<path d="M29 70c-4-28 12-42 31-42s35 14 31 42c-2-6-4-12-6-16H35c-2 4-4 10-6 16z" fill="#2E1C18" ${S}/>`,
      body: shirt('#FFFDF9', `<path d="M48 104q12 8 24 0" fill="none" ${S} stroke-width="2"/><rect x="48" y="126" width="24" height="16" rx="3" fill="none" stroke="#B9B0A8" stroke-width="2"/><path d="M24 140q6-2 10 4M26 150q6-2 8 4" stroke="#4A5A7A" stroke-width="2" fill="none"/>`),
      front: `<path d="M30 60c-2-22 14-32 30-32 18 0 32 10 30 30-6-8-12-10-18-10 2 4 0 8-4 8-2-6-8-8-14-8-6 0-14 4-24 12z" fill="#3A2620" ${S}/>`,
    },
    maksim: {
      opts: { brow: '#241A16' },
      back: '',
      body: shirt('#EDE3D3', `<path d="M60 104v58" stroke="#CDBFA8" stroke-width="2.4"/><path d="M52 104l8 10 8-10" fill="none" ${S} stroke-width="2"/><path d="M30 130h60M28 144h64" stroke="#DDD1BD" stroke-width="2"/>`),
      front: `<path d="M31 56c0-18 12-28 29-28s29 10 29 28c-6-8-14-12-29-12s-23 4-29 12z" fill="#241A16" ${S}/><path d="M33 52c0 4 0 8-2 10M87 52c0 4 0 8 2 10" stroke="#241A16" stroke-width="2"/>
        <path d="M34 76c2 14 12 22 26 22s24-8 26-22c-4 6-8 8-12 8-4 4-10 6-14 6s-10-2-14-6c-4 0-8-2-12-8z" fill="#3A2A22" opacity=".85"/>`,
    },
    teen: {
      opts: { brow: '#241A16' },
      back: `<g fill="#2A1C17" ${S} stroke-width="2">${[[34,52],[44,38],[58,32],[72,36],[84,48],[88,62],[30,66]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g>`,
      body: shirt('#5E6068', `<path d="M24 126h72M23 138h74M22 150h76" stroke="#ECE8E2" stroke-width="3.5"/><path d="M58 140l2-5 2 5 5 .5-4 3 1 5-4-3-4 3 1-5-4-3z" fill="#ECE8E2"/>`),
      front: `<g fill="#2A1C17" ${S} stroke-width="2">${[[38,46],[50,38],[62,36],[74,40],[84,52]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`,
    },
    nikita: {
      opts: { brow: '#241A16' },
      back: '',
      body: `<path d="M30 162c0-34 10-55 30-57 20 2 30 23 30 57z" fill="#141214" ${S}/><path d="M30 120c-8 8-10 26-10 42h10M90 120c8 8 10 26 10 42H90" fill="${SKIN}" ${S}/><path d="M50 104q10 8 20 0" fill="none" stroke="#3A3438" stroke-width="2"/><path d="M66 120l6 2-6 1" stroke="#ECE8E2" stroke-width="1.6" fill="none"/>`,
      front: `<path d="M31 56c-1-12 8-24 29-24s30 12 29 24z" fill="#2A2A2E" ${S}/><path d="M60 52h40q2 6-8 8H60z" fill="#2A2A2E" ${S}/><path d="M33 54q27-6 54 0" stroke="#45454C" stroke-width="2" fill="none"/>`,
    },
    perfumer: {
      opts: { brow: '#B9B9C0' }, mature: true,
      back: `<path d="M30 66c-2-26 12-38 30-38s32 12 30 38c-2-4-4-8-6-10H36c-2 2-4 6-6 10z" fill="#D9D9DE" ${S}/>`,
      body: `<path d="M26 162c0-34 12-55 34-57 22 2 34 23 34 57z" fill="#141214" ${S}/><path d="M46 96h28v14q-14 6-28 0z" fill="#141214" ${S} stroke-width="2"/><path d="M47 102h26" stroke="#3A3438" stroke-width="2"/>`,
      front: `<path d="M30 58c0-20 14-30 30-30 18 0 32 8 30 24-10-10-22-12-34-10-10 2-18 8-26 16z" fill="#E6E6EA" ${S}/>`,
      prop: `<g transform="translate(90 128)"><rect x="-7" y="-14" width="14" height="22" rx="3" fill="#E8F1F6" ${S} stroke-width="1.6"/><rect x="-3" y="-20" width="6" height="7" fill="#C9A24A" ${S} stroke-width="1.4"/><rect x="-7" y="-2" width="14" height="10" rx="2" fill="#E2A65F" opacity=".7"/></g>`,
    },
    bumchik: {
      opts: { brow: '#241A16' },
      back: '',
      body: `<path d="M18 162c0-35 16-56 42-58 26 2 42 23 42 58z" fill="#1A1718" ${S}/><path d="M46 104l14 20 14-20" fill="#2E2B30" ${S} stroke-width="2"/><path d="M42 106l-4 56M78 106l4 56" stroke="#3A3640" stroke-width="2.4"/><path d="M68 132v20" stroke="#9A9AA4" stroke-width="2.4"/>`,
      front: `<path d="M31 58c0-20 13-30 29-30s29 10 29 30c-8-8-18-12-29-12s-21 4-29 12z" fill="#241A16" ${S}/><path d="M40 36c8-6 26-8 40 0" stroke="#3A2A22" stroke-width="3" fill="none"/>`,
      prop: BOUQUET('#E8A3B5', '#C2343F', '#FFFDF9'),
    },
    runner: {
      opts: { brow: '#8A6A4A' },
      back: '',
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#1E1A1A" ${S}/><path d="M48 104l12 30 12-30z" fill="#FFFDF9" ${S} stroke-width="2"/>`,
      front: `<path d="M31 56c0-18 12-27 29-27s29 9 29 27c-8-8-18-11-29-11s-21 3-29 11z" fill="#B08A62" ${S}/>`,
    },
    astro: (outfit) => ({
      opts: { brow: '#A07A4A', makeup: true, lashes: true, lips: '#C24A5E' },
      back: `<path d="M26 66c-4-30 13-42 34-42s38 12 34 42c2 18 4 30 6 40-6 6-14 4-18-2V96H38v8c-4 6-12 8-18 2 2-10 4-22 6-40z" fill="#EBD196" ${S}/>`,
      body: outfit === 'red' ? blazer('#C2283C', '#FFFDF9', '#9A1C2E') : shirt('#7FA7D6', `<path d="M48 104l12 14 12-14" fill="none" ${S} stroke-width="2"/><path d="M60 118v44" stroke="#5E86B8" stroke-width="2"/>`),
      front: `<path d="M30 62c-2-24 12-34 30-34s32 10 30 32c-8-12-18-16-30-16s-22 6-30 18z" fill="#F2DC9C" ${S}/>`,
      prop: outfit === 'red' ? `<g transform="translate(92 126) rotate(8)"><rect x="-12" y="-16" width="24" height="32" rx="2" fill="#7A2140" ${S} stroke-width="1.6"/><path d="M-6-4l6-8 6 8-6 8z" fill="#E7BE57"/></g>` : '',
    }),
    anon: (outfit) => {
      const [h, c] = (outfit || '#3A2620|#8DB6D9').split('|');
      return { opts: { brow: h }, back: '', body: shirt(c, `<path d="M50 104l10 12 10-12" fill="none" ${S} stroke-width="2"/>`),
        front: `<path d="M31 58c0-20 13-30 29-30s29 10 29 30c-8-8-18-12-29-12s-21 4-29 12z" fill="${h}" ${S}/>` };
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
  };

  const ACC = {
    kitel: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#5E6A4E" ${S}/><path d="M48 104l12 58M72 104l-12 58" stroke="#3E4A32" stroke-width="3"/><g fill="#D9AE47">${[120, 134, 148].map((y) => `<circle cx="60" cy="${y}" r="2.4"/>`).join('')}</g><path d="M30 112l14 6M90 112l-14 6" stroke="#D9AE47" stroke-width="3"/>`,
    medal: `<g transform="translate(40 128)"><path d="M-5-12l5 10 5-10z" fill="#C2343F" ${S} stroke-width="1.2"/><circle cx="0" cy="2" r="6" fill="#E7BE57" ${S} stroke-width="1.4"/><path d="M0-1l1 2 2 .3-1.5 1.4.4 2.1L0 3.8l-1.9 1 .4-2.1L-3 1.3l2-.3z" fill="#B8860B"/></g>`,
    pilotka: `<path d="M34 38q26-20 52 0l-3 8q-23-14-46 0z" fill="#6A6B78" ${S}/><circle cx="60" cy="33" r="3" fill="#C9A24A" ${S} stroke-width="1.4"/>`,
    mask: `<path d="M36 57q12-8 24 1 12-9 24-1 2 12-10 12-8-1-14-4-6 3-14 4-12 0-10-12z" fill="#EFA6BC" ${S} stroke-width="2"/><path d="M60 58l-3-3m3 3l3-3" stroke="${OL}" stroke-width="1.6"/>`,
    rose: `<g transform="translate(88 124) rotate(-14)"><path d="M0 0v28" stroke="#4E8A55" stroke-width="3"/><path d="M0 12q8-6 10 2q-6 4-10-2z" fill="#4E8A55"/><path d="M-7-6c0-8 14-8 14 0 0 6-6 9-7 9s-7-3-7-9z" fill="#C2343F" ${S} stroke-width="1.6"/></g>`,
    mic: `<g transform="translate(90 122) rotate(18)"><rect x="-3" y="0" width="6" height="22" rx="2" fill="#2A2A33"/><circle cx="0" cy="-3" r="6" fill="#8C8279" ${S} stroke-width="1.6"/></g>`,
    birkin: `<g transform="translate(20 126)"><path d="M-14 6h28l-3 22h-22z" fill="#8FB4E0" ${S} stroke-width="1.8"/><path d="M-8 6q8-14 16 0" fill="none" ${S} stroke-width="1.8"/><rect x="-3" y="10" width="6" height="4" fill="#C9A24A"/></g>`,
    tear: '',
  };

  function svg(id, f = 'neutral', opts = {}) {
    const d0 = DEF[id];
    if (!d0) return '';
    const d = typeof d0 === 'function' ? d0(opts.outfit) : d0;
    const o = { ...(d.opts || {}), mature: d.mature || (d.opts || {}).mature };
    const acc = (opts.acc || []).map((a) => ACC[a] || '').join('');
    const lines = o.mature && !d.noFace ? `<path d="M47 76q-2 5 1 9M73 76q2 5-1 9" stroke="#D9A58F" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : '';
    return `<svg class="ch-svg" viewBox="0 0 120 162" aria-hidden="true">${d.back || ''}${d.body}${d.noHead ? '' : neck(d.neckW || 10) + head(d.wide)}${lines}${d.noFace ? '' : face(f, o)}${d.front}${d.prop || ''}${opts.bouquet ? BOUQUET() : ''}${acc}</svg>`;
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

  window.Chars = { svg, lusya, ids: Object.keys(DEF), OL, SKIN };
})();
