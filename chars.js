/* Cartoon cast for «Сердце ангела» — fan-art, drawn as SVG.
   Chars.svg(id, face, opts) returns markup; faces: neutral happy love shock smug sad angry eyeroll sleep cry. */
(() => {
  'use strict';
  const OL = '#3A2A26';
  const SKIN = '#F8D7C4';
  const SKIN_SH = '#E5B69F';
  const SKIN_LINE = '#CE967E';
  const S = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const S18 = `stroke="${OL}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
  const S14 = `stroke="${OL}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const S2 = `stroke="${OL}" stroke-width="2.2" stroke-linecap="round" fill="none"`;

  const heart = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 3C-1.5 0-6-0.5-6 3.2c0 3 6 6.8 6 6.8s6-3.8 6-6.8C6-0.5 1.5 0 0 3z" fill="${c}" stroke="${OL}" stroke-width="1.1" stroke-linejoin="round"/><ellipse cx="-2.1" cy="2.6" rx="1.4" ry=".9" transform="rotate(-28 -2.1 2.6)" fill="#fff" opacity=".68"/></g>`;

  /* ---------------- Face & Head ---------------- */
  function face(f, o) {
    const lip = o.lips || '#B43A53';
    const blush = o.blush || '#F09AA6';
    const mk = !!o.makeup;
    let s = '';

    /* soft layered cheek blush + subtle glam highlight */
    s += `<ellipse cx="39.5" cy="73.2" rx="7.8" ry="4.4" fill="${blush}" opacity="${mk ? .3 : .19}"/>`;
    s += `<ellipse cx="80.5" cy="73.2" rx="7.8" ry="4.4" fill="${blush}" opacity="${mk ? .3 : .19}"/>`;
    s += `<ellipse cx="40.5" cy="73" rx="5.2" ry="2.8" fill="${blush}" opacity="${mk ? .56 : .34}"/>`;
    s += `<ellipse cx="79.5" cy="73" rx="5.2" ry="2.8" fill="${blush}" opacity="${mk ? .56 : .34}"/>`;
    if (mk) {
      s += `<ellipse cx="38" cy="70.8" rx="2.2" ry=".9" transform="rotate(-14 38 70.8)" fill="#FFF8F4" opacity=".65"/>`;
      s += `<ellipse cx="82" cy="70.8" rx="2.2" ry=".9" transform="rotate(14 82 70.8)" fill="#FFF8F4" opacity=".65"/>`;
    }

    /* delicate nose hint */
    s += `<path d="M58.4 69.2q1.6 2 3.2 0" stroke="${SKIN_LINE}" stroke-width="1.7" stroke-linecap="round" fill="none"/>`;
    if (mk) s += `<circle cx="60" cy="67.8" r="1.1" fill="#FFF8F4" opacity=".6"/>`;

    /* soft glam eyeshadow wash on lid */
    const L = 47; const R = 73; const Y = 62;
    if (mk && f !== 'love') {
      const sh = o.shadow || '#C48A9A';
      s += `<ellipse cx="${L}" cy="${Y - 2.6}" rx="6.2" ry="3.2" fill="${sh}" opacity=".25"/>`;
      s += `<ellipse cx="${R}" cy="${Y - 2.6}" rx="6.2" ry="3.2" fill="${sh}" opacity=".25"/>`;
    }

    /* expressive sculpted brows */
    const brows = {
      neutral: ['M40.5 51.4q6.2-3.4 12.6-.4', 'M66.9 51q6.4-3 12.6.4'],
      happy: ['M40.5 50.2q6.2-4.2 12.6-.2', 'M66.9 50q6.4-4 12.6.2'],
      love: ['M40.5 50.2q6.2-4.2 12.6-.2', 'M66.9 50q6.4-4 12.6.2'],
      shock: ['M40.5 46.5q6.2-4.8 12.6-1.2', 'M66.9 45.3q6.4-3.6 12.6 1.2'],
      smug: ['M40.5 53.2q6.2-1 12.6 0', 'M66.9 47.2q6.4-4 12.6-.8'],
      sad: ['M40.8 54.2q6.2-1.8 12.2-4.2', 'M79.2 54.2q-6.2-1.8-12.2-4.2'],
      cry: ['M40.8 54.4q6.2-1.8 12.2-4.4', 'M79.2 54.4q-6.2-1.8-12.2-4.4'],
      angry: ['M40.8 49.2l12.4 5', 'M79.2 49.2l-12.4 5'],
      eyeroll: ['M40.5 49.4q6.2-3 12.6 0', 'M66.9 49.4q6.4-3 12.6 0'],
      sleep: ['M41 53.2q6-2 12 0', 'M67 53.2q6-2 12 0'],
    }[f] || ['M40.5 51.4q6.2-3.4 12.6-.4', 'M66.9 51q6.4-3 12.6.4'];
    const bc = o.brow || OL;
    s += `<path d="${brows[0]}" stroke="${bc}" stroke-width="${mk ? 2.5 : 2.8}" stroke-linecap="round" fill="none"/>`;
    s += `<path d="${brows[1]}" stroke="${bc}" stroke-width="${mk ? 2.5 : 2.8}" stroke-linecap="round" fill="none"/>`;

    /* eyes with rich catchlights & crease hints */
    const dotEye = (x, ry = 4, sad = false) =>
      `<path d="M${x - 4.4} ${Y - ry - 1.6}q4.4-2.2 8.8 0" stroke="${SKIN_LINE}" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".7"/>`
      + `<ellipse cx="${x}" cy="${Y}" rx="3.5" ry="${ry}" fill="${OL}"/>`
      + `<ellipse cx="${x}" cy="${Y + .8}" rx="2.1" ry="${(ry * .52).toFixed(1)}" fill="#5A3F38" opacity=".45"/>`
      + `<circle cx="${x + 1.2}" cy="${Y - 1.5}" r="1.3" fill="#fff"/>`
      + `<circle cx="${x - 1.1}" cy="${Y + 1.3}" r="${sad ? 1.1 : .6}" fill="${sad ? '#BFE6FF' : '#fff'}" opacity="${sad ? .95 : .85}"/>`;

    switch (f) {
      case 'happy':
        s += `<path d="M41.5 64.2q5.5-6.8 11 0M67.5 64.2q5.5-6.8 11 0" ${S2} stroke-width="2.7"/>`;
        s += `<path d="M43 66.2q4-2 8 0M69 66.2q4-2 8 0" stroke="${SKIN_LINE}" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".55"/>`;
        break;
      case 'love':
        s += heart(L, Y - 4.2, 1.02, '#D7385E') + heart(R, Y - 4.2, 1.02, '#D7385E');
        break;
      case 'shock':
        s += `<circle cx="${L}" cy="${Y}" r="5.8" fill="#fff" ${S18}/><circle cx="${R}" cy="${Y}" r="5.8" fill="#fff" ${S18}/>`;
        s += `<circle cx="${L}" cy="${Y}" r="2.4" fill="${OL}"/><circle cx="${R}" cy="${Y}" r="2.4" fill="${OL}"/>`;
        s += `<circle cx="${L + .9}" cy="${Y - .9}" r=".85" fill="#fff"/><circle cx="${R + .9}" cy="${Y - .9}" r=".85" fill="#fff"/>`;
        break;
      case 'smug':
        s += `<path d="M41.8 61.2q5.2-.8 10.4 0v2.5q-5.2 2.4-10.4 0z" fill="#fff"/>`;
        s += `<path d="M67.8 61.2q5.2-.8 10.4 0v2.5q-5.2 2.4-10.4 0z" fill="#fff"/>`;
        s += `<ellipse cx="${L + .5}" cy="63.3" rx="2.7" ry="1.9" fill="${OL}"/><ellipse cx="${R + .5}" cy="63.3" rx="2.7" ry="1.9" fill="${OL}"/>`;
        s += `<circle cx="${L + 1.4}" cy="62.5" r=".75" fill="#fff"/><circle cx="${R + 1.4}" cy="62.5" r=".75" fill="#fff"/>`;
        s += `<path d="M41.2 59.8h11.4M67.4 59.8h11.4" stroke="${SKIN}" stroke-width="2" stroke-linecap="round"/>`;
        s += `<path d="M41.2 61q5.8-1.2 11.4.4M67.4 61.4q5.8-1.6 11.4-.4" ${S2} stroke-width="2.4"/>`;
        break;
      case 'sad':
        s += dotEye(L, 3.4, true) + dotEye(R, 3.4, true);
        s += `<path d="M43 65.8q4 1.6 8 0M69 65.8q4 1.6 8 0" stroke="#9BD4F6" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".9"/>`;
        break;
      case 'cry':
        s += `<path d="M42 63.2q5-4.4 10 0M68 63.2q5-4.4 10 0" ${S2} stroke-width="2.4"/>`;
        s += `<path d="M44 65.5c-3 6-2 11.5 0 13.5 2-2 3-7.5 0-13.5zM76 65.5c-3 6-2 11.5 0 13.5 2-2 3-7.5 0-13.5z" fill="#82CAF2" stroke="#4D9CC9" stroke-width="1.2"/>`;
        s += `<ellipse cx="43.5" cy="72" rx=".7" ry="2" fill="#fff" opacity=".75"/><ellipse cx="75.5" cy="72" rx=".7" ry="2" fill="#fff" opacity=".75"/>`;
        break;
      case 'angry':
        s += dotEye(L, 3.2) + dotEye(R, 3.2);
        s += `<path d="M42 58.2l10 2.8M78 58.2l-10 2.8" stroke="${SKIN}" stroke-width="2.6" stroke-linecap="round"/>`;
        s += `<path d="M42.2 58.8l9.8 2.6M77.8 58.8l-9.8 2.6" ${S2} stroke-width="1.9"/>`;
        break;
      case 'eyeroll':
        s += `<ellipse cx="${L}" cy="${Y}" rx="4.8" ry="5.3" fill="#fff" ${S18}/><ellipse cx="${R}" cy="${Y}" rx="4.8" ry="5.3" fill="#fff" ${S18}/>`;
        s += `<circle cx="${L + .6}" cy="${Y - 2.5}" r="2.2" fill="${OL}"/><circle cx="${R + .6}" cy="${Y - 2.5}" r="2.2" fill="${OL}"/>`;
        s += `<circle cx="${L + 1.3}" cy="${Y - 3.2}" r=".7" fill="#fff"/><circle cx="${R + 1.3}" cy="${Y - 3.2}" r=".7" fill="#fff"/>`;
        break;
      case 'sleep':
        s += `<path d="M42 62.2q5 4.2 10 0M68 62.2q5 4.2 10 0" ${S2} stroke-width="2.3"/>`;
        s += `<path d="M43.5 64.5l-1 1.6M47 65v1.8M73 65v1.8M76.5 64.5l1 1.6" stroke="${OL}" stroke-width="1.2" stroke-linecap="round"/>`;
        break;
      default:
        s += dotEye(L) + dotEye(R);
    }

    /* winged eyeliner & fluttery lashes */
    if (o.lashes && !['love', 'happy', 'sleep'].includes(f)) {
      const ly = f === 'smug' ? 61 : 59.6;
      s += `<path d="M43 ${ly}c-2.2-.4-4-1.5-5.2-3.1M43.6 ${ly - 1.5}c-1.5-1.2-2.6-2.6-3.1-4.1M77 ${ly}c2.2-.4 4-1.5 5.2-3.1M76.4 ${ly - 1.5}c1.5-1.2 2.6-2.6 3.1-4.1" ${S2} stroke-width="1.7"/>`;
    }
    if (o.lashes && f === 'happy') {
      s += `<path d="M42 63.8l-3.4-2.2M43 61.6l-2.8-2.4M78 63.8l3.4-2.2M77 61.6l2.8-2.4" ${S2} stroke-width="1.7"/>`;
    }

    /* mouths — sculpted painted lips when makeup, clean friendly curves otherwise */
    const paintedNeutral = `<path d="M52.8 78.6q3.8-2.4 7.2-.8q3.4-1.6 7.2.8q-3.2 4.6-7.2 4.6q-4 0-7.2-4.6z" fill="${lip}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`
      + `<path d="M54 78.8q6 1.8 12 0" stroke="${OL}" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".7"/>`
      + `<ellipse cx="60" cy="81.2" rx="2.6" ry=".85" fill="#fff" opacity=".48"/>`;
    const paintedSmug = `<path d="M53.4 79.6q3.8-1.6 6.8-.8q3.2-1.2 6.8-3.4q-2 5.4-6.6 6q-4.4.6-7-1.8z" fill="${lip}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`
      + `<path d="M54.2 79.4q6.4 1.4 11.8-3.4" stroke="${OL}" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".7"/>`
      + `<ellipse cx="60.4" cy="80.2" rx="2.1" ry=".7" transform="rotate(-12 60.4 80.2)" fill="#fff" opacity=".45"/>`;
    const paintedSad = `<path d="M53.2 81.6q6.8-6.4 13.6 0q-6.8-2.6-13.6 0z" fill="${lip}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`
      + `<path d="M53.8 81.4q6.2-4.6 12.4 0" stroke="${OL}" stroke-width="1.4" stroke-linecap="round" fill="none"/>`;
    const paintedAngry = `<path d="M52.6 80.6q7.4-5.2 14.8 0q-7.4-1.2-14.8 0z" fill="${lip}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`
      + `<path d="M53.2 80.5q6.8-3.6 13.6 0" stroke="${OL}" stroke-width="1.6" stroke-linecap="round" fill="none"/>`;
    const paintedRoll = `<path d="M54 79.2q3-1.4 6-.4q3-1 6 .4q-3 2.8-6 2.8q-3 0-6-2.8z" fill="${lip}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>`
      + `<path d="M54.8 79.2h10.4" stroke="${OL}" stroke-width="1.1" stroke-linecap="round"/>`;
    const happyMouth = `<path d="M50.8 75.8q9.2 13.8 18.4 0z" fill="#8C283C" ${S18}/>`
      + `<path d="M53.2 76.2h13.6q-1.2 3-6.8 3t-6.8-3z" fill="#FFFDF9"/>`
      + `<path d="M54.8 82.6q5.2-3.2 10.4 0q-5.2 4-10.4 0z" fill="#F07D95"/>`
      + (mk ? `<path d="M50.8 75.8q4.6-2 9.2-.4q4.6-1.6 9.2.4" stroke="${lip}" stroke-width="2.1" stroke-linecap="round" fill="none"/>` : '');
    const shockMouth = `<ellipse cx="60" cy="80.2" rx="4.3" ry="5.6" fill="#8C283C" stroke="${mk ? lip : OL}" stroke-width="${mk ? 2.5 : 2}"/>`
      + `<ellipse cx="60" cy="80.2" rx="4.3" ry="5.6" fill="none" stroke="${OL}" stroke-width="1.2"/>`
      + `<ellipse cx="60" cy="83.4" rx="2.4" ry="1.4" fill="#E87790" opacity=".8"/>`;

    const mouths = {
      neutral: mk ? paintedNeutral
        : `<path d="M53.8 78q6.2 4.2 12.4 0" ${S2} stroke-width="2.3"/><path d="M57.6 81.8q2.4 1 4.8 0" stroke="${SKIN_LINE}" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".7"/>`,
      happy: happyMouth,
      love: happyMouth,
      shock: shockMouth,
      smug: mk ? paintedSmug
        : `<path d="M54 79.2q6.8 2 12.2-4" ${S2} stroke-width="2.3"/><path d="M64.8 74.2q2 .4 2.4 1.8" stroke="${SKIN_LINE}" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".7"/>`,
      sad: mk ? paintedSad : `<path d="M54 81.2q6-5.8 12 0" ${S2} stroke-width="2.2"/>`,
      angry: mk ? paintedAngry : `<path d="M53 80.2q7-4.2 14 0" ${S2} stroke-width="2.5"/>`,
      eyeroll: mk ? paintedRoll : `<path d="M55 79.2h10" ${S2} stroke-width="2.2"/>`,
      sleep: mk
        ? `<ellipse cx="60" cy="79.5" rx="2.6" ry="2.9" fill="#8E2C3F" stroke="${lip}" stroke-width="1.6"/><ellipse cx="60" cy="79.5" rx="2.6" ry="2.9" fill="none" stroke="${OL}" stroke-width=".9"/>`
        : `<ellipse cx="60" cy="79.2" rx="2.2" ry="2.8" fill="#8E2C3F" stroke="${OL}" stroke-width="1.2"/>`,
      cry: `<path d="M51.8 82.6q8.2-9.2 16.4 0z" fill="#8C283C" ${S18}/><path d="M54.8 82q5.2-2.6 10.4 0" stroke="#F07D95" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    };
    s += mouths[f] || mouths.neutral;
    return s;
  }

  const ears = (wide) => {
    const lx = wide ? 27.5 : 30;
    const rx = wide ? 92.5 : 90;
    return `<ellipse cx="${lx}" cy="67" rx="4.2" ry="6" fill="${SKIN}" ${S18}/>`
      + `<path d="M${lx - 1.2} 65.2q2.2 1.6.4 4" stroke="${SKIN_LINE}" stroke-width="1.3" stroke-linecap="round" fill="none"/>`
      + `<ellipse cx="${rx}" cy="67" rx="4.2" ry="6" fill="${SKIN}" ${S18}/>`
      + `<path d="M${rx + 1.2} 65.2q-2.2 1.6-.4 4" stroke="${SKIN_LINE}" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  };

  const head = (wide) => wide
    ? `<path d="M27 65c0-20 14-34 33-34s33 14 33 34c0 20-15 32-33 32S27 85 27 65z" fill="${SKIN}" ${S}/>`
      + `<path d="M31 74c3 13 14 21 29 21s26-8 29-21c-4 10-15 17-29 17S35 84 31 74z" fill="${SKIN_SH}" opacity=".45"/>`
      + `<ellipse cx="60" cy="40" rx="14" ry="4.5" fill="#FFF9F4" opacity=".28"/>`
    : `<path d="M30 64c0-19 13-33 30-33s30 14 30 33c0 19-13 32-30 32S30 83 30 64z" fill="${SKIN}" ${S}/>`
      + `<path d="M33.5 73c3 12.5 13 20.5 26.5 20.5S83.5 85.5 86.5 73c-3.5 9.5-13.5 16.5-26.5 16.5S37 82.5 33.5 73z" fill="${SKIN_SH}" opacity=".42"/>`
      + `<ellipse cx="60" cy="40" rx="12" ry="4" fill="#FFF9F4" opacity=".25"/>`;

  /* Seamless neck: blends naturally into open necklines with NO hard horizontal cutoff bar */
  const neck = (w = 10) => `<path d="M${60 - w} 90v15q${w} 5 ${2 * w} 0V90z" fill="${SKIN}"/>`
    + `<path d="M${60 - w} 91c4 8 14 8 ${2 * w} 0v8c-6 4.5-14 4.5-${2 * w} 0z" fill="${SKIN_SH}" opacity=".82"/>`
    + `<path d="M${60 - w} 90v15M${60 + w} 90v15" stroke="${OL}" stroke-width="2" stroke-linecap="round" fill="none"/>`;

  /* Seamless open neckline: fills décolletage skin without drawing a closing bar across the throat */
  const openNeck = (d) => `<path d="${d}z" fill="${SKIN}"/><path d="${d}" fill="none" ${S18}/>`;

  /* ---------------- Shared Outfit & Accessory Helpers ---------------- */
  const shirt = (c, extra = '', sh = '#1A1214') => `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="${c}" ${S}/>`
    + `<path d="M23.5 161c1-27 10-46 25-53-9 10-13 28-13 53z" fill="${sh}" opacity=".13"/>`
    + `<path d="M37 126q-2 16-3 35M83 126q2 16 3 35" stroke="${sh}" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".22"/>`
    + extra;

  const blazer = (c, inner, lapel, sh = '#1A1214', opts = {}) => {
    const hi = opts.hi || '#fff';
    const skinV = opts.skinV ? `<path d="M46 103q14 21 28 0z" fill="${SKIN}"/>` : '';
    const innerExtra = opts.innerExtra || '';
    const btn = opts.btn ? `<circle cx="58" cy="147" r="2.6" fill="${opts.btn}" ${S14}/><circle cx="57.2" cy="146.2" r=".7" fill="#fff" opacity=".6"/>` : '';
    return `<path d="M14 162c0-30 10-50 27-57 6 6 32 6 38 0 17 7 27 27 27 57z" fill="${c}" ${S}/>`
      + `<path d="M16 161c1-24 8-42 22-52-8 12-12 30-12 52z" fill="${sh}" opacity=".18"/>`
      + `<path d="M98 117c5 11 7 26 7 44h-9c0-18-3-34-8-46z" fill="${sh}" opacity=".12"/>`
      + `<path d="M36 108c-9 6-14 16-16 28" stroke="${hi}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".22"/>`
      + `<path d="M44 104c-6 13-5 26 3 33 5 4 11 3 13-2 2 5 8 6 13 2 8-7 9-20 3-33-8 5-24 5-32 0z" fill="${inner}"/>`
      + skinV + innerExtra
      + `<path d="M42 105l-9 18 11 5-3 6 14 27h5l-9-38-3-18z" fill="${c}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`
      + `<path d="M78 105l9 18-11 5 3 6-14 27h-5l9-38 3-18z" fill="${c}" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`
      + `<path d="M42 106l-7 16 9 4 4 21M78 106l7 16-9 4-4 21" fill="none" stroke="${lapel}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<path d="M27 132q-2 14-2 29M93 132q2 14 2 29" stroke="${sh}" stroke-width="1.7" fill="none" opacity=".28" stroke-linecap="round"/>`
      + btn;
  };

  const cleavage = `<path d="M49 121q5.5 4.4 11 3M60 124q5.5 1.4 11-3" stroke="${SKIN_LINE}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    + `<path d="M60 124v4" stroke="${SKIN_LINE}" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>`;

  const goldChain = (yMid = 122, pendant = 'coin') => `<path d="M47 104q13 ${yMid - 101} 26 0" fill="none" stroke="#DFB44E" stroke-width="1.9" stroke-dasharray="2.4 1.5" stroke-linecap="round"/>`
    + (pendant === 'cross'
      ? `<path d="M60 ${yMid - 1}v9M57 ${yMid + 2.2}h6" stroke="#F0CC6E" stroke-width="2.1" stroke-linecap="round"/><path d="M60 ${yMid - 1}v9M57 ${yMid + 2.2}h6" stroke="${OL}" stroke-width=".6" stroke-linecap="round" opacity=".5"/>`
      : pendant === 'coin'
        ? `<circle cx="60" cy="${yMid + 2.6}" r="3.5" fill="#E8BF5A" ${S14}/><circle cx="59" cy="${yMid + 1.6}" r="1" fill="#FFF7D6"/>`
        : '');

  const GLASSES_CHIC = `<g fill="rgba(255,255,255,.16)" stroke="#241C1A" stroke-width="2.5" stroke-linejoin="round"><path d="M35.5 55.5c0-2 2.2-3 9.5-3 7.5 0 11 1.4 11 5.5 0 6.5-3.2 10.5-10.2 10.5-6.8 0-10.3-3.6-10.3-13z"/><path d="M84.5 55.5c0-2-2.2-3-9.5-3-7.5 0-11 1.4-11 5.5 0 6.5 3.2 10.5 10.2 10.5 6.8 0 10.3-3.6 10.3-13z"/></g>`
    + `<path d="M56 57.5q4-2.4 8 0" stroke="#241C1A" stroke-width="2.2" fill="none"/><path d="M38.5 57.5l5-2.5M67.5 57.5l5-2.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`;

  const GLASSES_THIN = `<g fill="rgba(255,255,255,.14)" stroke="#6A503E" stroke-width="1.7" stroke-linejoin="round"><rect x="36" y="54.5" width="20.5" height="14.5" rx="4.5"/><rect x="63.5" y="54.5" width="20.5" height="14.5" rx="4.5"/></g>`
    + `<path d="M56.5 59.5q3.5-2 7 0" stroke="#6A503E" stroke-width="1.6" fill="none"/><path d="M39 58l4.5-2M66.5 58l4.5-2" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>`;

  const GLASSES_ROUND = `<g fill="rgba(255,255,255,.15)" stroke="#382C26" stroke-width="1.7"><circle cx="47" cy="62" r="8.2"/><circle cx="73" cy="62" r="8.2"/></g>`
    + `<path d="M55.2 61q4.8-2 9.6 0M38.8 60.5l-5-1.5M81.2 60.5l5-1.5" stroke="#382C26" stroke-width="1.6" fill="none"/>`
    + `<path d="M43 57.5q2-1.8 4.8-1.4M69 57.5q2-1.8 4.8-1.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`;

  const roseFlower = (x, y, r, c1, c2) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c1}" stroke="${OL}" stroke-width="1.5"/>`
    + `<path d="M${(-r * .55).toFixed(1)} ${(-r * .15).toFixed(1)}c${(r * .3).toFixed(1)} ${(-r * .7).toFixed(1)} ${(r * 1.1).toFixed(1)} ${(-r * .5).toFixed(1)} ${(r * .95).toFixed(1)} ${(r * .25).toFixed(1)}c-.2 ${(r * .55).toFixed(1)} ${(-r * .9).toFixed(1)} ${(r * .6).toFixed(1)} ${(-r * 1.05).toFixed(1)} 0" fill="${c2}" stroke="${OL}" stroke-width="1"/>`
    + `<circle cx="${(r * .12).toFixed(1)}" cy="${(-r * .1).toFixed(1)}" r="${(r * .28).toFixed(1)}" fill="${c1}" opacity=".85"/></g>`;

  const BOUQUET = (c1 = '#6E1838', c2 = '#9E2A50', wrap = '#2B201E', rib = '#D9AE47') => `<g transform="translate(86 126)">`
    + `<path d="M-15 0c-6-10-4-18 4-14M15-2c6-9 5-17-3-14M0-14c-2-8 6-10 8-2" fill="#467C4E" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/>`
    + roseFlower(-8, -5, 7.2, c1, c2) + roseFlower(4, -9.5, 7.6, c2, '#C7486C') + roseFlower(11.5, -1, 6.8, c1, c2) + roseFlower(-1, 0, 6.2, c2, '#D46282')
    + `<circle cx="-12" cy="-12" r="1.4" fill="#FFFDF9"/><circle cx="13" cy="-9" r="1.4" fill="#FFFDF9"/><circle cx="2" cy="-16" r="1.3" fill="#FFFDF9"/>`
    + `<path d="M-15 2l15 34 15-34q-15 5-30 0z" fill="${wrap}" ${S18}/>`
    + `<path d="M-10 3l10 30L10 3" fill="none" stroke="#fff" stroke-width="1.2" opacity=".18"/>`
    + `<path d="M-7 18q7 4 14 0" fill="none" stroke="${rib}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<path d="M0 19l-5 6M0 19l5 6" stroke="${rib}" stroke-width="2" stroke-linecap="round"/></g>`;

  /* ---------------- Hair & Jewellery Libraries ---------------- */
  /* Igor's signature long dark-root blonde ombré hair — smooth blended layers, soft wave, zero neck gap! */
  const IGOR_HAIR_BACK = `<path d="M24 66C20 31 38 19 60 19s40 12 36 47c3 22 7 44 10 64-9 8-19 5-24-4V106H38v20c-5 9-15 12-24 4 3-20 7-42 10-64z" fill="#6F4F37"/>`
    /* mid-length warm honey-caramel ombré blend */
    + `<path d="M23 58c10-4 24-6 37-6s27 2 37 6c2 22 6 48 9 72-9 8-19 5-24-4V106H38v20c-5 9-15 12-24 4 3-24 7-50 9-72z" fill="#C49A5A"/>`
    /* bright golden-blonde lower flow */
    + `<path d="M21 76c10-3 25-4 39-4s29 1 39 4c2 18 5 36 7 54-9 8-19 5-24-4V106H38v20c-5 9-15 12-24 4 2-18 5-36 7-54z" fill="#E7CC88"/>`
    /* luminous butter-blonde ends */
    + `<path d="M18 106c6-3 14-3 20 1v19c-5 9-15 12-24 4 1-8 3-16 4-24zM102 106c-6-3-14-3-20 1v19c5 9 15 12 24 4-1-8-3-16-4-24z" fill="#F3E2A6"/>`
    /* darker underside tucked cleanly behind jaw & shoulder line (y=74..107) */
    + `<path d="M36 74h48v33H36z" fill="#7D5C36" opacity=".68"/>`
    /* soft flowing wave strands & blonde highlights */
    + `<path d="M23 86q-3 20-5 39M30 88q-2 19-3 36M97 86q3 20 5 39M90 88q2 19 3 36" stroke="#B68E4E" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".68"/>`
    + `<path d="M21 98q-2 14-3 25M99 98q2 14 3 25" stroke="#FAF2CC" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`
    /* crisp outer silhouette outline */
    + `<path d="M24 66C20 31 38 19 60 19s40 12 36 47c3 22 7 44 10 64-9 8-19 5-24-4V106H38v20c-5 9-15 12-24 4 3-20 7-42 10-64z" fill="none" ${S}/>`;

  /* Graceful center-parted front crown + natural tapered side waves (not chunky bars!) */
  const IGOR_HAIR_FRONT = `<path d="M26 65c-1-28 14-41 34-41 21 0 35 13 34 41-5-13-14-21-25-23-3-.6-6-1-9-3-3 2-6 2.4-9 3-11 2-20 10-25 23z" fill="#6F4F37"/>`
    + `<path d="M26 65c-1-12 4-22 12-28-4 10-7 21-8 31-2 1-4-1-4-3zM94 65c1-12-4-22-12-28 4 10 7 21 8 31 2 1 4-1 4-3z" fill="#BC9354"/>`
    + `<path d="M26 65c-1-28 14-41 34-41 21 0 35 13 34 41-5-13-14-21-25-23-3-.6-6-1-9-3-3 2-6 2.4-9 3-11 2-20 10-25 23z" fill="none" ${S}/>`
    + `<path d="M60 24v14" stroke="#473123" stroke-width="1.6" stroke-linecap="round"/>`
    + `<path d="M44 29c-7 4-12 12-15 22M76 29c7 4 12 12 15 22" stroke="#A67E4C" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".82"/>`
    /* soft tapered face-framing blonde curtain waves sweeping gently onto the collarbones */
    + `<path d="M27 72c-4 12-5 27-2 41 3 3 6 1 7-4-1-11-1-22-2-32z" fill="#EBD390" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M93 72c4 12 5 27 2 41-3 3-6 1-7-4 1-11 1-22 2-32z" fill="#EBD390" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M28 84q-2 12 0 23M92 84q2 12 0 23" stroke="#FAF2CC" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".82"/>`;

  const IGOR_HAIR_FRONT_CLEAR = `<path d="M26 65c-1-28 14-41 34-41 21 0 35 13 34 41-5-13-14-21-25-23-3-.6-6-1-9-3-3 2-6 2.4-9 3-11 2-20 10-25 23z" fill="#6F4F37"/>`
    + `<path d="M26 65c-1-12 4-22 12-28-4 10-7 21-8 31-2 1-4-1-4-3zM94 65c1-12-4-22-12-28 4 10 7 21 8 31 2 1 4-1 4-3z" fill="#BC9354"/>`
    + `<path d="M26 65c-1-28 14-41 34-41 21 0 35 13 34 41-5-13-14-21-25-23-3-.6-6-1-9-3-3 2-6 2.4-9 3-11 2-20 10-25 23z" fill="none" ${S}/>`
    + `<path d="M60 24v14" stroke="#473123" stroke-width="1.6" stroke-linecap="round"/>`
    + `<path d="M44 29c-7 4-12 12-15 22M76 29c7 4 12 12 15 22" stroke="#A67E4C" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".82"/>`;

  const IGOR_HOOPS = `<circle cx="28" cy="78" r="4.6" fill="none" stroke="#D9AE47" stroke-width="2.6"/><circle cx="28" cy="78" r="4.6" fill="none" stroke="#FFF4C2" stroke-width=".9" stroke-dasharray="4 10"/>`
    + `<circle cx="92" cy="78" r="4.6" fill="none" stroke="#D9AE47" stroke-width="2.6"/><circle cx="92" cy="78" r="4.6" fill="none" stroke="#FFF4C2" stroke-width=".9" stroke-dasharray="4 10"/>`;

  const IGOR_CRYSTAL_DROPS = `<g stroke="${OL}" stroke-width="1.1"><circle cx="28" cy="76" r="2.2" fill="#EEF4FA"/><path d="M28 79l3.2 5.5-3.2 5.5-3.2-5.5z" fill="#DCE8F5"/><circle cx="92" cy="76" r="2.2" fill="#EEF4FA"/><path d="M92 79l3.2 5.5-3.2 5.5-3.2-5.5z" fill="#DCE8F5"/></g>`
    + `<circle cx="27.2" cy="83.2" r="1" fill="#fff"/><circle cx="91.2" cy="83.2" r="1" fill="#fff"/>`;

  /* Sergei's textured champagne-blonde shag/bob — sleek natural part, soft feathered ends, zero blotchy oval */
  const SERGEI_HAIR_BACK = `<path d="M25 68c-4-34 14-47 35-47s39 13 35 47c2 11 0 23-5 28-6 4-11 0-12-7H42c-1 7-6 11-12 7-5-5-7-17-5-28z" fill="#E8CE86" ${S}/>`
    + `<path d="M33 76h54c-1 10-3 16-7 18-5 2-8-1-9-6H49c-1 5-4 8-9 6-4-2-6-8-7-18z" fill="#C4A25A" opacity=".78"/>`
    + `<path d="M27 77q-2 10 3 16M93 77q2 10-3 16" stroke="#B69249" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
    + `<path d="M25 68c-4-34 14-47 35-47s39 13 35 47c2 11 0 23-5 28-6 4-11 0-12-7H42c-1 7-6 11-12 7-5-5-7-17-5-28z" fill="none" ${S}/>`;

  const SERGEI_HAIR_FRONT = `<path d="M27 66c-3-29 14-43 33-43 20 0 36 13 33 43-4-11-11-19-21-22-5 7-14 11-25 14-9 2.4-15 5-20 8z" fill="#F2DC9A"/>`
    /* subtle sandy-ash root shadow along the natural off-center part */
    + `<path d="M54 24c4-1 12-1 17 1-3 5-8 10-15 13-3-4-4-9-2-14z" fill="#A68858" opacity=".46"/>`
    + `<path d="M64 25c-4 10-14 16-28 21" stroke="#B89752" stroke-width="2" fill="none" stroke-linecap="round"/>`
    + `<path d="M38 33c-5 6-8 14-9 23M76 31c6 5 10 13 11 22" stroke="#FAF3CE" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".82"/>`
    + `<path d="M27 66c-3-29 14-43 33-43 20 0 36 13 33 43-4-11-11-19-21-22-5 7-14 11-25 14-9 2.4-15 5-20 8z" fill="none" ${S}/>`
    /* wispy feathered side tips curving softly around jawline */
    + `<path d="M27 65c-2 10 0 19 4 24 2-3 2-9 1-17M93 65c2 10 0 19-4 24-2-3-2-9-1-17" fill="#F2DC9A" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`;

  /* Kholodenko's lush dark-brown wavy hair, sleek bun, and earrings */
  const KH_HAIR_BACK = `<path d="M22 70C16 34 37 20 60 20s44 14 38 50c5 11 8 24 3 34-7 7-16 4-18-3 2-10-1-18-4-25H41c-3 7-6 15-4 25-2 7-11 10-18 3-5-10-2-23 3-34z" fill="#3B231E" ${S}/>`
    + `<path d="M36 74h48c-1 10-3 18-6 26H42c-3-8-5-16-6-26z" fill="#261512" opacity=".72"/>`
    + `<path d="M23 78c-3 7-3 14 0 21M97 78c3 7 3 14 0 21" stroke="#623C32" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>`
    + `<path d="M22 70C16 34 37 20 60 20s44 14 38 50c5 11 8 24 3 34-7 7-16 4-18-3 2-10-1-18-4-25H41c-3 7-6 15-4 25-2 7-11 10-18 3-5-10-2-23 3-34z" fill="none" ${S}/>`;

  const KH_HAIR_FRONT = `<path d="M27 66c-4-25 10-40 33-40 21 0 36 13 33 37-4-7-9-11-14-14 2 6 0 11-4 13-2-10-10-17-21-19-10 4-20 12-27 23z" fill="#4E2F26" ${S}/>`
    + `<path d="M43 32c-7 5-11 12-13 21M74 32c7 4 11 11 13 19" stroke="#784B3E" stroke-width="2" fill="none" stroke-linecap="round" opacity=".82"/>`
    + `<path d="M24 76c-4 8-3 17 2 24 4-3 6-9 5-17zM96 76c4 8 3 17-2 24-4-3-6-9-5-17z" fill="#4A2D25" ${S18}/>`
    + `<path d="M24 84q-2 6 1 11M96 84q2 6-1 11" stroke="#75493C" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".7"/>`;

  const KH_BUN = `<circle cx="60" cy="21" r="13.5" fill="#3B231E" ${S}/>`
    + `<path d="M51 17q9-5 18 0M52 23q8-3 16 0" stroke="#6B4338" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    + `<path d="M28 64c-2-26 12-38 32-38s34 12 32 38l-2 9H30z" fill="#3B231E" ${S}/>`;

  const KH_BUN_FRONT = `<path d="M29 61c2-21 14-31 31-31s29 10 31 31c-8-13-18-17-31-17S37 48 29 61z" fill="#4E2F26" ${S}/>`
    + `<path d="M44 35q8-3 16-2M76 35q-8-3-16-2" stroke="#784B3E" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>`;

  const KH_EAR_GOLD = `<path d="M27.5 76v6M92.5 76v6" stroke="#D9AE47" stroke-width="2.1"/>`
    + `<circle cx="27.5" cy="85" r="3.4" fill="#E9C25B" ${S14}/><circle cx="26.6" cy="84" r="1" fill="#FFF7D4"/>`
    + `<circle cx="92.5" cy="85" r="3.4" fill="#E9C25B" ${S14}/><circle cx="91.6" cy="84" r="1" fill="#FFF7D4"/>`;

  const KH_EAR_PEARL = `<circle cx="27.5" cy="75.5" r="2.1" fill="#EAE6E2" ${S14}/><circle cx="92.5" cy="75.5" r="2.1" fill="#EAE6E2" ${S14}/>`
    + `<path d="M27.5 78.2c-2.6 2.8-3.2 5.4-2.2 7.2 1 1.6 3.4 1.6 4.4 0 1-1.8.4-4.4-2.2-7.2z" fill="#FAF6EE" ${S14}/>`
    + `<path d="M92.5 78.2c-2.6 2.8-3.2 5.4-2.2 7.2 1 1.6 3.4 1.6 4.4 0 1-1.8.4-4.4-2.2-7.2z" fill="#FAF6EE" ${S14}/>`
    + `<circle cx="26.6" cy="82.2" r="1" fill="#fff"/><circle cx="91.6" cy="82.2" r="1" fill="#fff"/>`;

  const KH_EAR_CHANDELIER = `<g stroke="${OL}" stroke-width="1.1"><circle cx="27.5" cy="75.5" r="2.2" fill="#F2F6FA"/><path d="M27.5 78l4 6-4 7-4-7z" fill="#DCE6F2"/><circle cx="27.5" cy="92.5" r="1.8" fill="#F2F6FA"/>`
    + `<circle cx="92.5" cy="75.5" r="2.2" fill="#F2F6FA"/><path d="M92.5 78l4 6-4 7-4-7z" fill="#DCE6F2"/><circle cx="92.5" cy="92.5" r="1.8" fill="#F2F6FA"/></g>`
    + `<circle cx="26.5" cy="83" r="1.1" fill="#fff"/><circle cx="91.5" cy="83" r="1.1" fill="#fff"/>`;

  /* Kholodenko's wavy shoulder-length hair tailored for the signature `hat` outfit (clear eyes, organic S-waves onto shoulders) */
  const KH_HAIR_BACK_HAT = `<path d="M22 64C18 35 37 24 60 24s42 11 38 40c5 8 10 18 7 31-2 9-8 14-17 15-4-3-6-10-7-22H39c-1 12-3 19-7 22-9-1-15-6-17-15-3-13 2-23 7-31z" fill="#39211C" ${S}/>`
    + `<path d="M19 74c-4 8-3 17 2 27M101 74c4 8 3 17-2 27" stroke="#6B4338" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`
    + `<path d="M24 85c-2 8 0 15 6 20M96 85c2 8 0 15-6 20" stroke="#24120F" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".62"/>`
    + `<path d="M22 64C18 35 37 24 60 24s42 11 38 40c5 8 10 18 7 31-2 9-8 14-17 15-4-3-6-10-7-22H39c-1 12-3 19-7 22-9-1-15-6-17-15-3-13 2-23 7-31z" fill="none" ${S}/>`;

  const KH_HAIR_FRONT_HAT = `<path d="M26 62c-1-17 5-28 19-31 4 4 1 11-5 15-7 5-10 10-14 16zM94 62c1-17-5-28-19-31-4 4-1 11 5 15 7 5 10 10 14 16z" fill="#4B2C24" ${S18}/>`
    + `<path d="M31 45c3-5 7-8 12-10M89 45c-3-5-7-8-12-10" stroke="#7D5042" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".78"/>`
    /* organic S-wave shoulder-length locks framing the face while keeping both eyes & pearl drop earrings completely clear */
    + `<path d="M25 69c-3 5-6 11-5 18 1 6-2 12 1 17 3 5 9 8 14 8-1-5-4-10-6-16-2-6-1-15-1-25z" fill="#472A22" ${S18}/>`
    + `<path d="M95 69c3 5 6 11 5 18-1 6 1 13-2 18-3 5-8 8-14 9 1-6 4-11 6-17 2-6 2-15 2-26z" fill="#472A22" ${S18}/>`
    + `<path d="M22 79c-2 6 0 11 2 16 2 4 4 8 7 11M98 79c2 6 0 11-2 16-2 4-4 8-8 11" stroke="#7F5244" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".82"/>`;

  /* Kholodenko's signature BIG, TALL sculptural tilted black organza/sinamay hat (kholodenko-hat-outfit.png) */
  const KH_SIGN_HAT = `<g>`
    /* subtle grounding cast shadow right under the tilted brim */
    + `<path d="M18 46.5q23-1 44-4.5t35-6.5" fill="none" stroke="#1E1418" stroke-width="3.5" stroke-linecap="round" opacity=".18"/>`
    /* SHEER translucent outer organza brim — dips low on left under rose, sweeps UP-right into an airy upturned sheer wing (hair & light show through!) */
    + `<path d="M7 40c-2-10 7-20 21-26C44 6 66 2 84 3.5c14 1.2 23 10 26 20 3 2.5 6 5 5.5 8.5-.6 3.5-6.5 5.5-18.5 6.8-19 2-39 4.5-57 7.5-17 2.8-31 2-33-6.3z" fill="#1D1824" opacity=".46"/>`
    /* TALL billowing sheer organza upper crown dome & airy pleated top loop peaking at y=2.2 */
    + `<path d="M26 20C39 6 60 1.5 81 3c15 1.2 25 10.5 28 23.5-16 4-38 5-60 2-11-1.5-18-4.5-23-8.5z" fill="#231E2C" opacity=".52"/>`
    /* translucent upper-right sheer organza arch light-window (gives unmistakable airy millinery height) */
    + `<path d="M52 13C61 3.5 78 2 92 8.5c8 3.8 13 10.5 11.5 16.5-16-2-35-6-51.5-12z" fill="#322B3E" opacity=".44"/>`
    + `<path d="M62 5.2c11-2.2 22-.5 30 6.5-9.5.5-20-2-30-6.5z" fill="#B2A8C6" opacity=".34"/>`
    /* solid velvety deep-black inner crown cap tucked inside the sheer shell (leaves sheer translucent brim & top edges!) */
    + `<path d="M30 40.5c2-14.5 15-25.5 38-27.5 19-1.6 31 5.5 32.5 18.5-16 4.5-36 6.8-54.5 9.2-7.5 1-13 .8-16-.2z" fill="#120F16" opacity=".88"/>`
    /* dramatic upper-left sheer organza crown puff rising behind the rose to give full asymmetric volume */
    + `<path d="M25 22c5-10 18-16 34-17.5 9-.8 19 .5 27 4.5-19-1-38 3-61 13z" fill="#292334" opacity=".76"/>`
    /* bold sculpted diagonal draped organza ribbon swags sweeping steeply from upper-left crown down-right to the upturned brim */
    + `<path d="M32 11.5c19 1.5 44 8 73 16.5 3.5 1.5 3.5 4.2-1 5-28-6.5-52-12-74-16.5z" fill="#2A2435" opacity=".9" stroke="#100D14" stroke-width="1" stroke-linejoin="round"/>`
    + `<path d="M30 18c19 4.5 46 10 79 13 3 1.4 1 3.8-4.5 4.5-30-2-55-7.5-76.5-12z" fill="#120F16" opacity=".94"/>`
    + `<path d="M39 28.5c19 2.5 42 4.5 69 3-4 4.2-23 6.8-48 8.5-12 .8-19-1-21-11.5z" fill="#201B28" opacity=".7"/>`
    /* delicate organza sheen & sinamay weave ribs on tall dome, diagonal folds & sheer right brim wing */
    + `<path d="M47 8.5c14-6 32-5.5 46 3.5M58 13c13-3.5 27-2 39 5.5" fill="none" stroke="#B2A8C8" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`
    + `<path d="M36 13.5c18 2.5 42 8.5 68 16" fill="none" stroke="#A69CC0" stroke-width="1.35" stroke-linecap="round" opacity=".78"/>`
    + `<path d="M36 20.8c19 4 44 8.5 70 11" fill="none" stroke="#9086A6" stroke-width="1.25" stroke-linecap="round" opacity=".68"/>`
    + `<path d="M45 31.8c18 1.5 40 2 62 0" fill="none" stroke="#8C82A2" stroke-width="1.15" stroke-linecap="round" opacity=".58"/>`
    + `<path d="M92 36.2c10-.5 18-2.5 21.5-6.2M97 26.5c8 1 13.5 2.5 16.5 4.5" fill="none" stroke="#AFA5C4" stroke-width="1.15" stroke-linecap="round" opacity=".62"/>`
    /* crisp yet airy millinery silhouette outline (lighter opacity along outer sheer edge so organza stays translucent) */
    + `<path d="M7.5 40.5c-2-10 7-20 20.5-26C44 6 66 2 84 3.5c14 1.2 23 10 26 20 3 2.5 6 5 5.5 8.5-.6 3.5-6.5 5.5-18.5 6.8-19 2-39 4.5-57 7.5-17 2.8-30.5 2-32.5-5.8z" fill="none" stroke="${OL}" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" opacity=".82"/>`
    /* LARGE SCULPTED FABRIC ROSE / ROSETTE on left front (~1/3 of hat width — layered organic ruffled petals, tilted along brim) */
    /* scalloped outer cupped organza petals */
    + `<path d="M9 35.5c-3.5-8 3-17 13.5-17 3.5 5-2 15-13.5 17z" fill="#231E2D" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M18 20.5c6-6 18.5-4.5 24 3.5-6.5 5-17 4.5-24-3.5z" fill="#2E283A" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M8 36.5c1 8.5 12.5 12 24 9.5-5.5-5-16-6.5-24-9.5z" fill="#17131D" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M26 43c9 2.5 18-1.5 19.5-9.5-7.5-1-15.5 3-19.5 9.5z" fill="#1D1926" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M35.5 23c8.5 2 11.5 10.5 6.5 17.5-7-2.5-10-10.5-6.5-17.5z" fill="#262031" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`
    /* mid-layer ruffled overlapping crescent petals (organic rose folds, NOT concentric rings!) */
    + `<path d="M13.5 33.5c-.5-7.5 7.5-13 16.5-11 6 1.5 9 8.5 5.5 14.5-6.5 2-15.5.5-22-3.5z" fill="#1B1723" stroke="${OL}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<path d="M14 35.5c4.5 6 15.5 7.5 22.5 2-2.5-5.5-10-7.5-17-6.5-2.5.4-4.5 2-5.5 4.5z" fill="#282233" stroke="#110E16" stroke-width="1.35" stroke-linejoin="round"/>`
    + `<path d="M18.5 29.5c2.5-5 10-6.5 15-3 3.5 2.5 3 8-2 10.5-5.5 2.5-13-.5-13-7.5z" fill="#231E2D" stroke="#100D15" stroke-width="1.35" stroke-linejoin="round"/>`
    /* soft sculpted off-center rosebud heart */
    + `<path d="M22 31.5c1-3.5 6-4.8 8.5-2.2 2 2.2.4 5.5-3 5.8-3 .2-5-1.8-3.8-3.8 1-1.6 3.8-1.5 4.3.4" fill="#100D16" stroke="#09070C" stroke-width="1.3" stroke-linecap="round"/>`
    /* broken luminous organza petal-lip glints (reads crisply as ruffled fabric rose petals at 120 px and 240 px!) */
    + `<path d="M11 26.5c2.5-4.5 7.5-7 13-6.5" fill="none" stroke="#A69CC0" stroke-width="1.35" stroke-linecap="round" opacity=".82"/>`
    + `<path d="M22.5 18.8c5.5-2 12.8-.2 17 4.2" fill="none" stroke="#B6ACCE" stroke-width="1.35" stroke-linecap="round" opacity=".84"/>`
    + `<path d="M39.5 26.8c2.8 3.5 2.8 8.2.2 11.8" fill="none" stroke="#9B91B4" stroke-width="1.3" stroke-linecap="round" opacity=".78"/>`
    + `<path d="M13 42.2c5.5 3 13 3.5 19.5 1.2" fill="none" stroke="#8C82A4" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>`
    + `<path d="M19.5 28.5c2.5-3.5 8-4.5 12.2-2.2" fill="none" stroke="#B0A6C8" stroke-width="1.25" stroke-linecap="round" opacity=".82"/>`
    + `<path d="M17.5 37.5c4.5 2.5 10.5 2.5 15-.2" fill="none" stroke="#9C92B5" stroke-width="1.2" stroke-linecap="round" opacity=".76"/>`
    + `<path d="M24 33.8c2 1.2 4.8.8 6-1" fill="none" stroke="#ABA1C4" stroke-width="1.15" stroke-linecap="round" opacity=".78"/>`
    + `</g>`;

  const KH_CARDS_PROP = `<g transform="translate(92 126) rotate(-8)">`
    + `<rect x="-15" y="-19" width="16.5" height="24.5" rx="2.6" fill="#1F2A44" ${S18} transform="rotate(-18)"/>`
    + `<path d="M-11 -11l3-4 3 4-3 4z" fill="#D9AE47" transform="rotate(-18)"/>`
    + `<rect x="-6.5" y="-21" width="16.5" height="24.5" rx="2.6" fill="#F6D9E1" ${S18}/>`
    + `<circle cx="1.8" cy="-9" r="3.4" fill="#C9466A" opacity=".8"/><path d="M-2.5 -16h8.5" stroke="#D9AE47" stroke-width="1.2"/>`
    + `<rect x="2" y="-19" width="16.5" height="24.5" rx="2.6" fill="#BFD9EE" ${S18} transform="rotate(16)"/>`
    + `<circle cx="10.2" cy="-8" r="3" fill="#4274AD" opacity=".6" transform="rotate(16)"/>`
    + `<circle cx="2" cy="6.5" r="6.2" fill="${SKIN}" ${S18}/>`
    + `<path d="M-1.5 8.5l1.2 4M2 9.5l1 4M5 8.5l.8 3.6" stroke="#A3243B" stroke-width="2.1" stroke-linecap="round"/></g>`;

  /* ---------------- Character Definitions ---------------- */
  const DEF = {
    igor_base: {
      wide: true,
      opts: { lashes: true, makeup: true, lips: '#C9466A', blush: '#F28CA0', brow: '#5B3A2A', shadow: '#C48A9E' },
      back: IGOR_HAIR_BACK,
      body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#231E23" ${S}/>`
        + `<path d="M14 161c2-28 13-47 32-55-12 12-17 31-17 55z" fill="#110E12" opacity=".4"/>`
        /* sheer ruffled tulle shoulders & sleeves (igor-couture-lusya + ep01 signature) */
        + `<path d="M16 142c-5-8-1-18 7-20-3-8 4-15 12-14 4-6 12-6 16-1l-8 16c-6 3-11 10-13 19z" fill="#352E36" ${S18}/>`
        + `<path d="M104 142c5-8 1-18-7-20 3-8-4-15-12-14-4-6-12-6-16-1l8 16c6 3 11 10 13 19z" fill="#352E36" ${S18}/>`
        + `<path d="M22 128q6-5 12-1t10 2M98 128q-6-5-12-1t-10 2" stroke="#594E5C" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
        /* draped V-neck + subtle collarbone + delicate gold chain */
        + openNeck('M44 103q16 25 32 0')
        + `<path d="M51 117q9 4 18 0" stroke="${SKIN_LINE}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>`
        + `<path d="M35 128q25 10 50 0M32 146q28 8 56 0" stroke="#3F3640" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>`
        + goldChain(121, 'coin'),
      front: IGOR_HAIR_FRONT + IGOR_HOOPS,
    },

    sergei_base: {
      opts: { brow: '#8C6E42' },
      back: SERGEI_HAIR_BACK,
      body: `<path d="M27 162c0-34 12-55 33-57 21 2 33 23 33 57z" fill="#252734" ${S}/>`
        + `<path d="M29 161c1-27 10-46 23-53-9 10-12 28-12 53z" fill="#12131C" opacity=".36"/>`
        /* iconic white upper sleeve stripes & knit folds (igor-couture-lusya.jpg) */
        + `<path d="M29 138q10-3 17-1M74 137q7-2 17 1" stroke="#FAF6EE" stroke-width="5.2" fill="none" stroke-linecap="round"/>`
        + `<path d="M36 117c-3 14-4 28-4 44M84 117c3 14 4 28 4 44" stroke="#161722" stroke-width="1.8" fill="none" opacity=".55"/>`
        + `<path d="M44 132q16 5 32 0M42 148q18 4 36 0" stroke="#3C3F52" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".6"/>`,
      collar: `<path d="M47 100q13 11 26 0l2 9q-15 11-30 0z" fill="#FAF6EE" ${S18}/><path d="M51 104q9 6 18 0" stroke="#DDD5C8" stroke-width="1.4" fill="none"/>`,
      front: SERGEI_HAIR_FRONT,
      neckW: 9,
    },

    /* Наталья Холоденко — по кадрам серий + новый фирменный образ `hat` по умолчанию */
    kholodenko: (outfit) => {
      const o = { lashes: true, makeup: true, mature: true, lips: '#A83248', blush: '#EE9AA2', brow: '#2E1C18', shadow: '#BD8692' };

      const outfits = {
        /* NEW SIGNATURE DEFAULT (kholodenko-hat-outfit.png + ep03/04): big organza hat w/ left rose, black sweetheart 2-button puff-sleeve dress, pearls */
        hat: {
          back: KH_HAIR_BACK_HAT,
          body: `<path d="M13 162c0-18 3-34 8-45h78c5 11 8 27 8 45z" fill="${SKIN}" ${S18}/>`
            /* short structured puff-shoulder sleeves + fitted black bodice */
            + `<path d="M14 146c-4-16-1-37 11-45 5-3 10-1 14 3h42c4-4 9-6 14-3 12 8 15 29 11 45-4 2-9 2-13-1v17H27v-17c-4 3-9 3-13 1z" fill="#1B181E" ${S}/>`
            /* soft garment shading + puffed shoulder cap gathers */
            + `<path d="M28 144v17h12c0-18 1-34 4-47-6 3-11 10-16 30z" fill="#0B0A0D" opacity=".45"/>`
            + `<path d="M21 109c5 8 5 17 3 26M99 109c-5 8-5 17-3 26" stroke="#423B49" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
            /* crisp wide angular-sweetheart neckline exposing décolletage */
            + openNeck('M36 104l3 13c7 3 14 5 21 10.5 7-5.5 14-7.5 21-10.5l3-13')
            + `<path d="M47 113.5q6 2.6 10 1.4M73 113.5q-6 2.6-10 1.4" stroke="${SKIN_LINE}" stroke-width="1.25" fill="none" stroke-linecap="round" opacity=".78"/>`
            /* subtle waist contour seams */
            + `<path d="M40 132q3 15 2 29M80 132q-3 15-2 29" stroke="#3A343E" stroke-width="1.3" fill="none" opacity=".62"/>`
            /* two glossy round black dome buttons sitting close below the sweetheart notch */
            + `<circle cx="60" cy="131.5" r="3.6" fill="#0F0D12" stroke="#575060" stroke-width="1.25"/><circle cx="58.7" cy="130.2" r="1.2" fill="#fff" opacity=".88"/>`
            + `<circle cx="60" cy="143.5" r="3.6" fill="#0F0D12" stroke="#575060" stroke-width="1.25"/><circle cx="58.7" cy="142.2" r="1.2" fill="#fff" opacity=".88"/>`,
          front: KH_HAIR_FRONT_HAT + KH_EAR_PEARL + KH_SIGN_HAT,
          prop: '',
          opts: { ...o, lips: '#B24358', blush: '#F09DA4' },
        },

        /* ep02: silver-grey satin pinstripe blazer over black sweetheart top */
        salon: {
          back: KH_HAIR_BACK,
          body: blazer('#7E8490', '#1E1A1E', '#575C66', '#222630', {
            hi: '#E8ECF4',
            skinV: true,
            innerExtra: `<path d="M45 104q7.5 18 15 21 7.5-3 15-21z" fill="${SKIN}"/>` + cleavage,
            btn: '#3B3F48',
          }) + `<path d="M26 122l-3 36M34 116l-2 42M86 116l2 42M94 122l3 36" stroke="#A8AEBC" stroke-width="1.1" opacity=".45"/>`
            + `<path d="M18 136q12-4 20 2M102 136q-12-4-20 2" stroke="#B6BCC8" stroke-width="1.5" fill="none" opacity=".4"/>`,
          front: KH_HAIR_FRONT + KH_EAR_GOLD,
          prop: KH_CARDS_PROP,
        },

        /* ep06: sleek pulled-back hair + crisp cream polka-dot collared blouse */
        polka: {
          back: KH_BUN,
          body: `<path d="M18 162c0-32 12-52 32-58 6 8 14 8 20 0 20 6 32 26 32 58z" fill="#FCF7EE" ${S}/>`
            + `<path d="M20 161c1-26 10-44 24-52-8 11-12 29-12 52z" fill="#B8AA96" opacity=".2"/>`
            + openNeck('M47 103l13 24 13-24')
            + `<path d="M47 104l-7 13 12 4 8 3M73 104l7 13-12 4-8 3" fill="#FFFDF9" ${S18}/>`
            + `<path d="M60 127v35" stroke="#DDD2C2" stroke-width="1.8"/>`
            + `<path d="M51 118q5 3.6 9 2.4M60 120.4q4 1.2 9-2.4" stroke="${SKIN_LINE}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
            + `<g fill="#231E22">${[[34, 126], [46, 144], [80, 124], [88, 146], [68, 152], [30, 148], [52, 134], [73, 136], [38, 114], [83, 114], [42, 156], [82, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`
            + `<circle cx="60" cy="136" r="1.7" fill="#E8DFD0" ${S14}/><circle cx="60" cy="150" r="1.7" fill="#E8DFD0" ${S14}/>`,
          front: KH_BUN_FRONT + KH_EAR_PEARL,
          prop: KH_CARDS_PROP,
        },

        /* ep11: black velvet wrap blazer-dress + pearl lapel pin + chic dark-frame glasses */
        cafe: {
          back: KH_HAIR_BACK,
          body: blazer('#1E1A20', SKIN, '#3C3540', '#0A080C', {
            hi: '#6C6274',
            innerExtra: cleavage + `<path d="M46 128l14 14 14-14v34H46z" fill="#1E1A20"/>`,
          }) + `<circle cx="79" cy="128" r="2.7" fill="#FAF6EE" ${S14}/><circle cx="78.3" cy="127.3" r=".9" fill="#fff"/>`,
          front: KH_HAIR_FRONT + KH_EAR_PEARL + GLASSES_CHIC,
          prop: KH_CARDS_PROP,
        },

        /* ep07: wide-brimmed royal blue sun hat + cream off-shoulder ruffled peasant dress + lace fan */
        pool: {
          back: KH_HAIR_BACK,
          body: `<path d="M16 162c0-32 12-52 34-58 4 6 16 6 20 0 22 6 34 26 34 58z" fill="${SKIN}" ${S}/>`
            /* cream ruffled off-shoulder dress bodice */
            + `<path d="M16 162c0-20 4-36 12-45 10 4 20 6 32 6s22-2 32-6c8 9 12 25 12 45z" fill="#FAF3E4" ${S}/>`
            + `<path d="M18 161c1-16 4-30 11-40-4 12-5 25-5 40z" fill="#C9BA9E" opacity=".28"/>`
            /* billowing ruffled bust flounce */
            + `<path d="M22 124c6-6 14-2 18 2 6-5 14-4 20 1 6-5 14-6 20-1 4-4 12-8 18-2-3 9-10 13-18 10-6 5-14 5-20 1-6 4-14 4-20-1-8 3-15-1-18-10z" fill="#FFFDF8" ${S18}/>`
            + `<path d="M36 146q24 8 48 0" stroke="#E4D6BE" stroke-width="1.8" fill="none"/>`
            + goldChain(116, 'coin'),
          front: KH_HAIR_FRONT + KH_EAR_GOLD
            /* royal blue wide sun hat w/ navy ribbon */
            + `<path d="M4 46q56-24 112 0q-16 10-56 8T4 46z" fill="#1D3F7A" ${S}/>`
            + `<path d="M6 45q54-22 108 0q-16 8-54 6T6 45z" fill="#2A58A3" ${S}/>`
            + `<path d="M32 43c2-21 14-29 28-29s26 8 28 29q-28 8-56 0z" fill="#2E60B0" ${S}/>`
            + `<path d="M34 37q26 8 52 0l1 5q-27 8-54 0z" fill="#182B4D" stroke="${OL}" stroke-width="1.4"/>`
            + `<path d="M46 19q14-4 28 2" stroke="#5F8ED4" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".65"/>`,
          prop: `<g transform="translate(92 128) rotate(-20)"><path d="M0 0l-18-22a24 24 0 0 1 36 0z" fill="#FAF0E8" ${S18}/><path d="M-16-20q4-4 8-1t8-2 8 0 8 1 4 2" fill="none" stroke="#E4B8C4" stroke-width="2"/><path d="M0 0l-10-22M0 0l-4-24M0 0l4-24M0 0l10-22" stroke="#D1B2B8" stroke-width="1.1"/><circle cx="0" cy="0" r="2.2" fill="#D9AE47" ${S14}/></g>`,
        },

        /* ep09: high dark bun, chandelier crystal drops, sheer black floral-lace kimono over black slip dress */
        lace: {
          back: KH_BUN,
          body: `<path d="M16 162c0-32 12-52 34-58 4 6 16 6 20 0 22 6 34 26 34 58z" fill="#18151A" ${S}/>`
            /* sheer lace kimono cape draped over shoulders */
            + `<path d="M14 162c0-30 11-50 30-57l10 25v32H14zM106 162c0-30-11-50-30-57l-10 25v32h40z" fill="#2B242F" opacity=".88" ${S18}/>`
            + openNeck('M42 104c5 13 12 20 18 24 6-4 13-11 18-24')
            + `<path d="M50 118q5 3.6 10 2.5M60 120.5q5 1.1 10-2.5" stroke="${SKIN_LINE}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
            /* delicate scalloped lace filigree rows */
            + `<g stroke="#5C5064" stroke-width="1.15" fill="none">${[120, 131, 142, 153].map((y) => `<path d="M18 ${y}q6-5 12 0t12 0 10 0M68 ${y}q5-5 10 0t12 0 12 0"/>`).join('')}</g>`
            + `<g fill="#6E6078" opacity=".6">${[[28, 126], [38, 138], [26, 149], [92, 126], [82, 138], [94, 149]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
          front: KH_BUN_FRONT + KH_EAR_CHANDELIER,
          prop: '',
        },

        /* ep01: loose wavy hair, ivory puff-sleeve sweetheart milkmaid dress w/ red-pink tiny floral print */
        floral: {
          back: KH_HAIR_BACK,
          body: `<path d="M15 162c-1-28 8-50 28-57 6 4 11 4 17 4s11 0 17-4c20 7 29 29 28 57z" fill="#FDF7F3" ${S}/>`
            + `<path d="M17 161c0-22 7-42 20-50-6 11-9 29-9 50z" fill="#D8C0C4" opacity=".25"/>`
            /* puffed shoulder seams */
            + `<path d="M35 110q-6 18-4 51M85 110q6 18 4 51" stroke="#DFC8CC" stroke-width="1.6" fill="none"/>`
            /* sweetheart bust neckline */
            + openNeck('M41 104c5 13 11 19 19 22 8-3 14-9 19-22')
            + `<path d="M50 119q5 3.6 10 2.4M60 121.4q5 1.2 10-2.4" stroke="${SKIN_LINE}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
            + goldChain(114, 'coin')
            /* scattered tiny coral-rose floral sprigs + sage leaves */
            + `<g>${[[27, 132], [44, 144], [58, 136], [76, 142], [92, 132], [32, 152], [62, 153], [88, 152], [48, 129], [72, 129]].map(([x, y], i) => `<ellipse cx="${x + 3}" cy="${y + 2}" rx="2.4" ry="1.2" transform="rotate(-30 ${x + 3} ${y + 2})" fill="#7CA374"/><circle cx="${x}" cy="${y}" r="2.7" fill="${i % 2 ? '#D95A6A' : '#E88FA0'}"/><circle cx="${x}" cy="${y}" r=".9" fill="#F8D88A"/>`).join('')}</g>`,
          front: KH_HAIR_FRONT + KH_EAR_GOLD,
          prop: '',
        },
      };

      const pick = outfits[outfit] || outfits.hat;
      return {
        wide: true,
        opts: pick.opts || o,
        back: pick.back,
        body: pick.body,
        front: pick.front,
        prop: pick.prop,
      };
    },

    igor: (outfit) => {
      const b = DEF.igor_base;

      /* ep03/04: lush sculpted black-emerald feather halo fan (tapered plumes, not stiff sticks!) */
      const featherHalo = `<path d="M12 126C4 102 4 74 12 48c5-17 20-34 48-34s43 17 48 34c8 26 8 54 0 78-10 8-24 6-30-6H42c-6 12-20 14-30 6z" fill="#17151C" ${S}/>`
        + Array.from({ length: 13 }, (_, i) => {
          const a = -182 + i * 15.3;
          const r = (a * Math.PI) / 180;
          const tipR = i % 2 === 0 ? 55 : 50;
          const bx = 60 + Math.cos(r) * 34;
          const by = 78 + Math.sin(r) * 36;
          const tx = 60 + Math.cos(r) * tipR;
          const ty = 74 + Math.sin(r) * (tipR + 6);
          const nx = -Math.sin(r) * 6.5;
          const ny = Math.cos(r) * 6.5;
          const c = i % 3 === 1 ? '#1B3A35' : i % 2 ? '#25222E' : '#18161E';
          return `<path d="M${(bx - nx * .6).toFixed(1)} ${(by - ny * .6).toFixed(1)}Q${((bx + tx) / 2 - nx).toFixed(1)} ${((by + ty) / 2 - ny).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${((bx + tx) / 2 + nx).toFixed(1)} ${((by + ty) / 2 + ny).toFixed(1)} ${(bx + nx * .6).toFixed(1)} ${(by + ny * .6).toFixed(1)}z" fill="${c}" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/>`
            + `<path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="${i % 3 === 1 ? '#36756A' : '#4E4A5C'}" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>`;
        }).join('');

      const leopardSpots = (spot, center) => `<g>${[[24, 138], [38, 122], [50, 148], [69, 132], [84, 145], [95, 128], [32, 154], [60, 120], [82, 120], [45, 134], [74, 153], [22, 152], [96, 149]].map(([x, y], i) => `<path d="M${x - 4} ${y}c1-4 7-4 8 0 1 3-3 5-6 3" fill="none" stroke="${spot}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${x}" cy="${y + (i % 2 ? -.4 : .5)}" r="1.8" fill="${center}"/>`).join('')}</g>`;

      const looks = {
        feathers: {
          back: featherHalo + IGOR_HAIR_BACK,
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#18161C" ${S}/>`
            + openNeck('M44 103q16 26 32 0')
            /* feathered shoulder ruff tufts */
            + `<path d="M18 118c4-9 14-12 22-8-3 8-9 13-18 14zM102 118c-4-9-14-12-22-8 3 8 9 13 18 14z" fill="#25222C" ${S18}/>`
            /* sparkling black-and-gold sequins */
            + `<g fill="#E8D8A8" opacity=".78">${[[26, 146], [36, 136], [42, 154], [52, 142], [68, 144], [78, 134], [86, 150], [95, 140], [60, 154], [32, 128], [88, 128]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.5 : 1.1}"/>`).join('')}</g>`
            /* long dramatic gold bead chain necklace */
            + `<path d="M43 104q17 34 34 0" fill="none" stroke="#E5BA4E" stroke-width="3.2" stroke-dasharray="2.5 3" stroke-linecap="round"/>`
            + `<path d="M47 104q13 46 26 0" fill="none" stroke="#F4D378" stroke-width="2.4" stroke-dasharray="2.2 3.2" stroke-linecap="round"/>`
            + `<circle cx="60" cy="144" r="4" fill="#E8BF5A" ${S14}/>`,
          front: IGOR_HAIR_FRONT + IGOR_CRYSTAL_DROPS,
        },

        /* ep06 (Boulogne): warm chocolate & caramel leopard-print puffed-sleeve sweetheart dress */
        leopard: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#B9844E" ${S}/>`
            + `<path d="M14 161c2-27 12-46 28-54-10 12-15 30-15 54z" fill="#4A2E1A" opacity=".28"/>`
            + leopardSpots('#3A2318', '#8F592C')
            /* sweetheart gathered neckline + cute bust bow tie */
            + openNeck('M42 104c5 11 11 16 18 18 7-2 13-7 18-18')
            + `<path d="M35 110q-5 16-4 51M85 110q5 16 4 51" stroke="#3A2318" stroke-width="1.6" fill="none" opacity=".45"/>`
            + `<path d="M55 124q5 4 10 0M60 125l-4 7M60 125l4 7" stroke="#3A2318" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
            + goldChain(115, 'coin'),
        },

        /* ep11 NEW: golden-tan leopard pussy-bow blouse + high-waist blue denim skirt */
        denim_leopard: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#CFA166" ${S}/>`
            + `<path d="M14 161c2-27 12-46 28-54-10 12-15 30-15 54z" fill="#5A3A1E" opacity=".2"/>`
            + leopardSpots('#462C1B', '#A3703C')
            /* denim skirt rising at bottom hem */
            + `<path d="M16 146h88l3 16H13z" fill="#466284" ${S18}/>`
            + `<path d="M18 150h84" stroke="#C9A26B" stroke-width="1.2" stroke-dasharray="3 2"/>`
            /* V-collar + leopard tie-bow ribbons */
            + openNeck('M46 103l14 21 14-21')
            + `<path d="M60 123l-7 16M60 123l7 16" stroke="#8C5B30" stroke-width="3.4" stroke-linecap="round"/>`
            + `<path d="M60 123l-7 16M60 123l7 16" stroke="${OL}" stroke-width="1" stroke-linecap="round" opacity=".55"/>`
            + goldChain(115, 'coin'),
        },

        /* scandal + ep10: crisp ivory/cream relaxed button-down blouse w/ open V-collar & soft folds */
        white: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#FAF5EA" ${S}/>`
            + `<path d="M14 161c2-28 12-47 30-55-10 11-16 30-16 55z" fill="#CBBBA4" opacity=".26"/>`
            + openNeck('M45 103l15 25 15-25')
            + `<path d="M44 104l-7 14 13 5 10 5M76 104l7 14-13 5-10 5" fill="#FFFDF8" ${S18}/>`
            + `<path d="M60 128v34" stroke="#DCD0BE" stroke-width="2"/>`
            + `<circle cx="60" cy="138" r="2" fill="#FFFDF8" ${S14}/><circle cx="60" cy="151" r="2" fill="#FFFDF8" ${S14}/>`
            + `<path d="M26 130q10 5 18 2M94 130q-10 5-18 2" stroke="#DFD2BE" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
            + goldChain(117, 'cross'),
        },

        /* ep05: structured charcoal-grey blazer + black scoop top + sparkling crystal drop earrings + chic thin glasses */
        grey: {
          body: blazer('#70747D', '#222026', '#4E525A', '#1B1D24', {
            hi: '#C8CCD6',
            skinV: true,
            innerExtra: `<path d="M46 103q14 18 28 0z" fill="${SKIN}"/>` + goldChain(115, 'coin'),
            btn: '#3C4048',
          }),
          front: IGOR_HAIR_FRONT + IGOR_CRYSTAL_DROPS + GLASSES_THIN,
        },

        /* special (Натальная карта): deep wine/burgundy ribbed knit top with signature criss-cross shoulder cutouts */
        red: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#681826" ${S}/>`
            + `<path d="M14 161c2-27 12-46 28-54-10 11-15 30-15 54z" fill="#320911" opacity=".42"/>`
            /* exposed skin shoulder cutouts placed cleanly visible outside front hair! */
            + `<path d="M16 135c3-13 10-22 21-25l-1 17c-6 4-11 9-14 16z" fill="${SKIN}" ${S14}/>`
            + `<path d="M104 135c-3-13-10-22-21-25l1 17c6 4 11 9 14 16z" fill="${SKIN}" ${S14}/>`
            + `<path d="M22 120l13 11M35 113l-15 16M98 120l-13 11M85 113l15 16" stroke="#681826" stroke-width="2.8" stroke-linecap="round"/>`
            /* V-neckline + vertical ribbed knit lines */
            + openNeck('M45 103q15 22 30 0')
            + `<g stroke="#460D17" stroke-width="1.3" opacity=".6">${[38, 48, 60, 72, 82].map((x) => `<path d="M${x} 124v37"/>`).join('')}</g>`
            + goldChain(117, 'coin'),
          front: IGOR_HAIR_FRONT_CLEAR + IGOR_HOOPS,
        },

        /* ep08 NEW (Berlin Bratz look): cropped olive-khaki utility bomber over white scalloped broderie lace top */
        berlin: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#9A9B82" ${S}/>`
            + `<path d="M14 161c2-26 11-45 27-53-9 11-14 29-14 53z" fill="#5D5E4A" opacity=".28"/>`
            /* white scalloped lace top peeking at center & lower hem */
            + `<path d="M44 104h32l4 58H40z" fill="#FAF8F2" ${S18}/>`
            + `<path d="M44 103q16 16 32 0z" fill="${SKIN}"/>`
            + `<path d="M41 148q5-5 10 0t10 0 10 0 9 0" stroke="#DDD6C8" stroke-width="1.6" fill="none"/>`
            /* bomber open front panels, collar & utility pockets */
            + `<path d="M44 104l-6 14 8 2-2 42M76 104l6 14-8 2 2 42" fill="none" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`
            + `<rect x="24" y="134" width="14" height="14" rx="2" fill="#8A8B73" ${S14}/><rect x="82" y="134" width="14" height="14" rx="2" fill="#8A8B73" ${S14}/>`
            + goldChain(114, 'coin'),
        },

        /* ep07 NEW (19 - много или мало?): dusty plum-mauve off-shoulder gathered puff-sleeve top w/ front tie */
        plum: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#6B5760" ${S}/>`
            + `<path d="M14 161c2-26 11-45 27-53-10 11-14 29-14 53z" fill="#3B2D34" opacity=".35"/>`
            + openNeck('M36 105c7 11 15 16 24 19 9-3 17-8 24-19')
            + `<path d="M53 125q7 5 14 0M60 127l-5 9M60 127l5 9" stroke="#45363E" stroke-width="1.9" fill="none" stroke-linecap="round"/>`
            + `<path d="M26 126q8 6 12 22M94 126q-8 6-12 22" stroke="#85707A" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
            + goldChain(116, 'coin'),
        },

        /* ep09 NEW (С кем была близость?): deep-V black cozy cardigan over white scalloped lace camisole */
        cardigan: {
          body: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#1E1B20" ${S}/>`
            + openNeck('M44 103l16 32 16-32')
            + `<path d="M46 122q7 5 14 2t14-2l4 40H42z" fill="#FAF8F4" ${S18}/>`
            + `<path d="M46 123q4-4 8 0t8 0 8 0 6 0M44 148q5-4 10 0t10 0 10 0 8 0" stroke="#DDD6CC" stroke-width="1.4" fill="none"/>`
            + `<path d="M43 105l4 57M77 105l-4 57" stroke="#3C3642" stroke-width="2.4" fill="none"/>`
            + goldChain(116, 'coin'),
        },
      };

      const pick = looks[outfit] || {};
      return {
        ...b,
        back: pick.back || b.back,
        body: pick.body || b.body,
        front: pick.front || b.front,
      };
    },

    sergei: (outfit) => {
      const b = DEF.sergei_base;
      const pearlChain = `<path d="M49 104q11 12 22 0" fill="none" stroke="#FAF6EE" stroke-width="2.4" stroke-dasharray="1.6 2.8" stroke-linecap="round"/>`;
      const looks = {
        /* ep01, scandal, ep07: ivory/cream luxury open-collar draped shirt */
        white: {
          body: `<path d="M26 162c0-34 12-55 34-57 22 2 34 23 34 57z" fill="#FAF6EE" ${S}/>`
            + `<path d="M28 161c1-27 10-46 23-53-8 10-12 28-12 53z" fill="#C9BCAA" opacity=".26"/>`
            + openNeck('M47 103l13 23 13-23')
            + `<path d="M46 104l-6 13 11 4 9 5M74 104l6 13-11 4-9 5" fill="#FFFDF9" ${S18}/>`
            + `<path d="M60 126v36" stroke="#DFD5C6" stroke-width="1.8"/>`
            + `<circle cx="60" cy="138" r="1.8" fill="#FFFDF9" ${S14}/><circle cx="60" cy="151" r="1.8" fill="#FFFDF9" ${S14}/>`
            + `<path d="M35 128q6 14 4 33M85 128q-6 14-4 33" stroke="#E2D7C6" stroke-width="1.6" fill="none"/>`,
          collar: '',
        },

        /* ep02: vibrant crimson button-up silk shirt + open V-neck + diagonal white/gold crossbody strap */
        red: {
          body: `<path d="M24 162c0-34 14-55 36-57 22 2 36 23 36 57z" fill="#C92434" ${S}/>`
            + `<path d="M26 161c1-26 10-45 24-53-9 10-13 28-13 53z" fill="#78101C" opacity=".32"/>`
            + openNeck('M48 103l12 22 12-22')
            + `<path d="M47 104l-6 12 11 4 8 5M73 104l6 12-11 4-8 5" fill="#D93242" ${S18}/>`
            + `<path d="M60 125v37" stroke="#9A1826" stroke-width="1.8"/>`
            + `<circle cx="60" cy="137" r="1.7" fill="#F29AA4" ${S14}/><circle cx="60" cy="150" r="1.7" fill="#F29AA4" ${S14}/>`
            /* iconic ep02 white leather crossbody purse strap */
            + `<path d="M41 111L78 161" stroke="${OL}" stroke-width="5.6" stroke-linecap="round"/>`
            + `<path d="M41 111L78 161" stroke="#FAF6EE" stroke-width="3.8" stroke-linecap="round"/>`
            + `<circle cx="49" cy="122" r="2.1" fill="#DFB44E" stroke="${OL}" stroke-width=".9"/>`,
          collar: '',
        },

        /* ep03/04 + special: SLEEVELESS champagne-gold liquid-satin cowl-neck halter top with bare shoulders! */
        satin: {
          body: `<path d="M26 162c0-34 12-55 34-57 22 2 34 23 34 57z" fill="${SKIN}" ${S}/>`
            + `<path d="M28 161c1-24 6-40 13-48-4 12-6 28-6 48z" fill="${SKIN_SH}" opacity=".45"/>`
            /* liquid champagne satin draped halter/cowl bodice */
            + `<path d="M47 103h26c2 14 7 25 11 36l3 23H33l3-23c4-11 9-22 11-36z" fill="#DFC79A" ${S}/>`
            + `<path d="M47 105c-1 14-5 24-9 35l-2 21h12c1-18 4-36 7-56z" fill="#B59662" opacity=".4"/>`
            /* soft draped cowl neck fold & liquid silk sheen */
            + `<path d="M47 105q13 18 26 0" fill="#F6EBD0" stroke="#B69964" stroke-width="1.6"/>`
            + `<path d="M44 118c10 11 22 11 32 0M40 134c12 10 28 10 40-1M37 149c14 7 32 7 46-1" stroke="#B69964" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
            + `<path d="M48 114q12 9 24-2M46 130q14 8 28-1M46 145q15 5 28-1" stroke="#FFF9E8" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".75"/>`,
          collar: '',
        },

        /* ep05: charcoal tailored blazer over sparkly rhinestone mesh V-neck */
        grey: {
          body: blazer('#6E727C', '#E8D8CC', '#4E525C', '#1C1E26', {
            hi: '#C5C9D4',
            innerExtra: `<g fill="#FFFDF9" opacity=".9">${[[52, 114], [60, 118], [68, 114], [56, 124], [64, 124], [60, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>` + pearlChain,
            btn: '#3C4048',
          }),
          collar: '',
        },

        /* ep09: cream silk shirt w/ refined Parisian brown-and-bronze abstract botanical print */
        print: {
          body: `<path d="M26 162c0-34 12-55 34-57 22 2 34 23 34 57z" fill="#F2E4D2" ${S}/>`
            + `<path d="M28 161c1-26 10-45 23-53-8 10-12 28-12 53z" fill="#B59E84" opacity=".22"/>`
            /* crisp abstract leaf & baroque petal print motifs strictly inside torso */
            + `<g fill="#3E2820" opacity=".88">`
            + `<path d="M36 126q8-7 12 2q-8 6-12-2zM73 125q9-6 12 3q-9 5-12-3zM44 146q9-7 13 2q-9 6-13-2zM67 148q8-7 13 2q-8 6-13-2zM32 153q7-5 10 3q-7 4-10-3zM81 143q6-5 8 4q-6 4-8-4z"/>`
            + `</g><g fill="#8F6348" opacity=".82">`
            + `<path d="M49 135q7-5 10 3q-7 4-10-3zM64 134q7-5 10 2q-7 5-10-2zM35 138q6-4 8 3q-6 3-8-3zM77 156q6-4 9 3q-6 3-9-3zM56 155q6-4 9 3q-6 3-9-3z"/>`
            + `</g>`
            + openNeck('M47 103l13 21 13-21')
            + `<path d="M46 104l-6 12 11 4 9 4M74 104l6 12-11 4-9 4" fill="#F2E4D2" ${S18}/>`
            + `<path d="M60 124v38" stroke="#D2BFA8" stroke-width="1.5"/>`,
          collar: '',
        },

        /* ep06, ep08, ep10, pravda: sharp Parisian black collared utility/denim jacket w/ silver buttons & pearl chain */
        black: {
          body: `<path d="M25 162c0-34 12-55 35-57 23 2 35 23 35 57z" fill="#1E1C22" ${S}/>`
            + `<path d="M27 161c1-27 10-46 23-53-9 10-12 28-12 53z" fill="#0B0A0E" opacity=".45"/>`
            + openNeck('M48 103l12 19 12-19')
            + `<path d="M47 104l-7 13 12 4 8 1M73 104l7 13-12 4-8 1" fill="#2A2730" ${S18}/>`
            + `<path d="M60 122v40" stroke="#3D3846" stroke-width="2"/>`
            + `<rect x="38" y="130" width="13" height="12" rx="1.5" fill="none" stroke="#3D3846" stroke-width="1.5"/>`
            + `<rect x="69" y="130" width="13" height="12" rx="1.5" fill="none" stroke="#3D3846" stroke-width="1.5"/>`
            + `<circle cx="60" cy="131" r="2.1" fill="#D5D8E0" ${S14}/><circle cx="60" cy="144" r="2.1" fill="#D5D8E0" ${S14}/><circle cx="60" cy="156" r="2.1" fill="#D5D8E0" ${S14}/>`
            + pearlChain,
          collar: '',
        },

        /* ep11 NEW: black satin shirt with continuous draped fur-trimmed cape/coat collar */
        furcoat: {
          body: `<path d="M16 162c0-34 14-56 44-58 30 2 44 24 44 58z" fill="#474642" ${S}/>`
            + `<path d="M38 105h44l3 57H35z" fill="#1E1C22" ${S18}/>`
            + openNeck('M48 103l12 19 12-19')
            /* continuous lush fur shawl collar cascading from behind neck down open coat edges */
            + `<path d="M42 103c-10 0-19 5-21 15-1 6 3 10 8 11 4 7 6 19 6 33h8c0-18-1-34 2-47l-3-12z" fill="#9A8862" ${S18}/>`
            + `<path d="M78 103c10 0 19 5 21 15 1 6-3 10-8 11-4 7-6 19-6 33h-8c0-18 1-34-2-47l3-12z" fill="#9A8862" ${S18}/>`
            + `<path d="M25 114q6-4 13 0M36 132q2 10 2 22M95 114q-6-4-13 0M84 132q-2 10-2 22" stroke="#C9B78C" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
            + `<circle cx="60" cy="134" r="1.9" fill="#524D5A"/><circle cx="60" cy="148" r="1.9" fill="#524D5A"/>`,
          collar: '',
        },

        /* ep07 NEW: minimalist flowing cream-ivory draped cape-tunic */
        tunic: {
          body: `<path d="M20 162c2-36 14-56 40-58 26 2 38 22 40 58z" fill="#F5EFE2" ${S}/>`
            + `<path d="M22 161c2-26 10-45 24-53-8 12-12 30-12 53z" fill="#CFC3AE" opacity=".3"/>`
            + `<path d="M46 103q14 10 28 0" fill="none" ${S18}/>`
            + `<path d="M34 114c-4 16-6 32-6 47M86 114c4 16 6 32 6 47M48 126q12 6 24 0" stroke="#DDD1BC" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
          collar: '',
        },
      };

      const pick = looks[outfit];
      return pick ? { ...b, ...pick } : b;
    },

    /* ---------------- Suitors & Supporting Cast ---------------- */
    /* ep02: Олег — tousled dark side-swept hair, boxy cream graphic tee ("33" + round emblem) & forearm ink */
    oleg: {
      showEars: true,
      opts: { brow: '#2E1C18' },
      back: `<path d="M28 70c-4-29 12-43 32-43s36 14 32 43c-2-6-5-12-7-16H35c-2 4-5 10-7 16z" fill="#2A1B17" ${S}/>`,
      body: shirt('#F6EFE2',
        `<path d="M47 104q13 9 26 0" fill="none" ${S18}/>`
        + `<path d="M48 107q12 8 24 0" fill="none" stroke="#DFD4C2" stroke-width="1.6"/>`
        /* right chest "33" + left chest round emblem (ep02 real tee!) */
        + `<text x="39" y="131" font-family="sans-serif" font-size="8.5" font-weight="800" fill="#2B2626">33</text>`
        + `<circle cx="75" cy="128" r="5.5" fill="none" stroke="#2B2626" stroke-width="1.7"/><circle cx="75" cy="128" r="2.2" fill="#2B2626"/>`
        /* subtle blue-grey fine-line forearm tattoos peeking at sleeves */
        + `<path d="M23 144q5-3 8 3M24 152q5-2 7 3M97 146q-5-3-7 3" stroke="#5B6E84" stroke-width="1.6" fill="none" opacity=".75"/>`, '#C8B8A2'),
      front: `<path d="M29 61c-2-23 14-34 31-34 19 0 33 11 31 32-6-9-13-12-20-12 2 4 0 8-5 8-3-6-9-8-15-8-7 0-14 4-22 14z" fill="#3B2720" ${S}/>`
        + `<path d="M45 33c-7 4-11 9-14 16M64 31c8 2 15 6 20 13" stroke="#5E4237" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`,
    },

    /* ep06: Максим — short faded dark crop + sculpted short beard, cream ribbed zip-up jacket over white tee */
    maksim: {
      showEars: true,
      opts: { brow: '#241A16' },
      back: '',
      body: shirt('#EBE1D0',
        `<path d="M48 104h24l-2 12H50z" fill="#FFFDF9" ${S18}/>`
        + `<path d="M46 103l6 14 8-3 8 3 6-14" fill="none" ${S18}/>`
        + `<path d="M60 114v48" stroke="#9C9284" stroke-width="2.2"/>`
        + `<path d="M60 115v47" stroke="#FFFDF9" stroke-width=".9" stroke-dasharray="2 2"/>`
        + `<path d="M36 140l4 21M84 140l-4 21M30 128q30 5 60 0" stroke="#CFC0A8" stroke-width="1.6" fill="none"/>`, '#BFA98B'),
      front: `<path d="M31 55c0-18 12-28 29-28s29 10 29 28c-6-9-14-12-29-12s-23 3-29 12z" fill="#241A16" ${S}/>`
        + `<path d="M42 33q18-5 36 0" stroke="#47362E" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`
        + `<path d="M33 52v11M87 52v11" stroke="#241A16" stroke-width="2.2" stroke-linecap="round"/>`
        /* neat sculpted beard & mustache contour (stays clear of mouth!) */
        + `<path d="M33 75c2 14 12 22 27 22s25-8 27-22c-3 5-7 8-11 9-4 5-10 7-16 7s-12-2-16-7c-4-1-8-4-11-9z" fill="#3B2B23" opacity=".82"/>`
        + `<path d="M40 84q20 12 40 0" stroke="#241A16" stroke-width="1.2" fill="none" opacity=".4"/>`,
    },

    /* ep07: Кандидат, 19 — bouncy dark curly mop-top, charcoal-grey striped star-panel sweater + diagonal black strap */
    teen: {
      showEars: true,
      opts: { brow: '#241A16' },
      back: `<path d="M26 68c-6-6-5-16 1-21-2-10 6-19 16-18 6-8 19-9 26-2 10-3 20 4 19 14 7 5 8 15 3 22l-5 6H31z" fill="#231713" ${S}/>`,
      body: shirt('#44464E',
        `<g stroke="#DFDCD6" stroke-width="3.4"><path d="M33 119h54"/><path d="M27 131h66"/><path d="M24 143h72"/><path d="M23 155h74"/></g>`
        /* ep07 lower-front star patchwork panel */
        + `<path d="M39 135h42v27H39z" fill="#383A42" stroke="#2A2B32" stroke-width="1.4"/>`
        + `<g fill="#F2EFE9">${[[47, 143], [60, 141], [73, 144], [52, 155], [67, 154]].map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 3 .3-2.2 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.2-2 3-.3z"/>`).join('')}</g>`
        /* diagonal black crossbody bag strap strictly inside shoulders */
        + `<path d="M77 109L34 161" stroke="#18171B" stroke-width="5"/>`
        + `<path d="M77 109L34 161" stroke="#45434E" stroke-width="1" stroke-dasharray="4 3"/>`
        + `<path d="M47 104q13 9 26 0" fill="none" ${S18}/>`
        + `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="none" ${S}/>`, '#191A20'),
      front: `<path d="M31 54c-3-7 2-15 9-16 3-8 12-11 20-8 8-4 18 0 21 8 7 2 11 9 8 16-5-5-11-7-17-6-5-4-12-5-18-1-7-3-16-1-23 7z" fill="#33221C" ${S}/>`
        + `<path d="M40 42q5-6 11-2M55 37q6-5 12-1M70 40q5-4 10 2" stroke="#563C32" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    },

    /* ep08: Никита — fitted black baseball cap, jet-black athletic tank top w/ swoosh (+ optional Checkpoint Charlie jacket!) */
    nikita: (outfit) => {
      const cap = `<path d="M30 53c-1-14 9-25 30-25s31 11 30 25q-30-6-60 0z" fill="#232227" ${S}/>`
        + `<path d="M60 28v22M44 31c-2 7-3 13-3 19M76 31c2 7 3 13 3 19" stroke="#3C3B44" stroke-width="1.4" fill="none"/>`
        + `<circle cx="60" cy="27.5" r="2.2" fill="#232227" ${S14}/>`
        + `<path d="M31 52q29-6 58 0" stroke="#4D4C57" stroke-width="1.8" fill="none"/>`
        /* sleek visor angled slightly right (ep08-1.jpg) */
        + `<path d="M54 50h46c2 4-2 8-12 9H56z" fill="#1C1B20" ${S}/>`
        + `<path d="M60 54h33" stroke="#3F3E48" stroke-width="1.4" stroke-linecap="round"/>`;
      /* smooth sculpted athletic shoulders & fitted black tank */
      const tank = `<path d="M19 162c0-32 10-50 28-56h26c18 6 28 24 28 56z" fill="${SKIN}" ${S}/>`
        + `<path d="M23 136q4 11 4 25M97 136q-4 11-4 25" stroke="${SKIN_SH}" stroke-width="2" fill="none" stroke-linecap="round"/>`
        + `<path d="M31 162c0-25 4-44 12-56h34c8 12 12 31 12 56z" fill="#18171B" ${S}/>`
        + `<path d="M33 161c1-21 4-38 11-50-4 14-5 31-5 50z" fill="#08080A" opacity=".45"/>`
        /* tank scoop neckline + tiny crisp white swoosh */
        + openNeck('M47 104q13 13 26 0')
        + `<path d="M67 121q5 4 9-1q-5 5-9 3z" fill="#F2EFEA"/>`;
      /* ep08 NEW: charcoal workwear zip jacket w/ tan contrast stitching over black tank */
      const jacket = `<path d="M20 162c0-34 14-55 40-57 26 2 40 23 40 57z" fill="#2F3038" ${S}/>`
        + `<path d="M46 105h28v57H46z" fill="#18171B" ${S18}/>`
        + `<path d="M48 103q12 12 24 0z" fill="${SKIN}"/>`
        + `<path d="M64 121q4 3 7-1q-4 4-7 2z" fill="#F2EFEA"/>`
        + `<path d="M46 105l-7 14 7 4v39M74 105l7 14-7 4v39" fill="none" stroke="#B69468" stroke-width="1.3" stroke-dasharray="3 2"/>`
        + `<path d="M30 132h10M80 132h10" stroke="#B69468" stroke-width="1.3"/>`;

      return {
        showEars: true,
        opts: { brow: '#241A16' },
        back: '',
        body: outfit === 'jacket' ? jacket : tank,
        front: cap,
      };
    },

    /* ep08: Парфюмер — silver swept hair, black gallery blazer over ribbed turtleneck, glass amber flacon */
    perfumer: {
      showEars: true,
      opts: { brow: '#ABAAB2' },
      mature: true,
      back: `<path d="M29 66c-2-27 12-39 31-39s33 12 31 39c-2-5-4-9-6-11H35c-2 2-4 6-6 11z" fill="#C6C7CE" ${S}/>`,
      body: blazer('#1A191E', '#131217', '#35343E', '#08080A', { hi: '#52515E' }),
      collar: `<path d="M47 98h26v13q-13 6-26 0z" fill="#16151B" ${S18}/><path d="M49 103q11 4 22 0M49 107q11 4 22 0" stroke="#363540" stroke-width="1.4" fill="none"/>`,
      front: `<path d="M29 58c0-21 14-31 31-31 19 0 32 9 31 25-10-10-22-12-34-10-10 2-19 8-28 16z" fill="#DCDDE3" ${S}/>`
        + `<path d="M42 35q16-7 36-1M38 42q15-6 33-2" stroke="#F6F6F9" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".85"/>`,
      prop: `<g transform="translate(91 128)"><rect x="-8" y="-14" width="16" height="24" rx="3" fill="#E8F3F8" ${S18}/>`
        + `<rect x="-6.5" y="-2" width="13" height="10.5" rx="1.8" fill="#E0A252" opacity=".82"/>`
        + `<rect x="-5" y="-9" width="10" height="6.5" rx="1" fill="#FFFDF7" stroke="#C9BCA8" stroke-width=".9"/>`
        + `<path d="M-3-6.5h6M-2-4.5h4" stroke="#7A6B60" stroke-width=".9"/>`
        + `<rect x="-3.2" y="-21" width="6.4" height="7" rx="1.2" fill="#D5AE52" ${S14}/>`
        + `<path d="M-5.5-11v18" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".75"/></g>`,
    },

    /* ep10: Паша Бумчик — tousled chestnut-brown hair, black leather biker jacket w/ silver zip + wrapped bouquet */
    bumchik: {
      showEars: true,
      opts: { brow: '#3A261E' },
      back: '',
      body: `<path d="M18 162c0-35 16-56 42-58 26 2 42 23 42 58z" fill="#1D1A20" ${S}/>`
        + `<path d="M20 161c2-27 11-45 25-53-9 11-13 29-13 53z" fill="#0B0A0D" opacity=".45"/>`
        + `<path d="M46 104l14 21 14-21z" fill="#2F2C34" ${S18}/>`
        /* biker jacket asymmetric lapels + silver diagonal zipper + snaps */
        + `<path d="M45 104l-11 16 12 6-4 36M75 104l11 16-12 6 4 36" fill="#28242E" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`
        + `<path d="M68 126l-4 36" stroke="#B4B8C4" stroke-width="2.2" stroke-dasharray="2.4 1.6"/>`
        + `<circle cx="38" cy="118" r="1.7" fill="#D0D4DE"/><circle cx="82" cy="118" r="1.7" fill="#D0D4DE"/>`
        + `<path d="M24 128q6-10 14-14" stroke="#4D4856" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      front: `<path d="M30 58c-1-21 13-32 30-32 18 0 31 11 30 32-7-9-16-13-27-13-12 0-22 4-33 13z" fill="#462F24" ${S}/>`
        + `<path d="M38 37c10-6 26-7 39-1M46 31q14-4 28 1" stroke="#6E4C3B" stroke-width="2.1" fill="none" stroke-linecap="round"/>`,
      prop: BOUQUET('#D94A68', '#B8283A', '#FAF5EE', '#C9466A'),
    },

    /* ep11: Сбежавший кандидат — pale-blonde buzzcut, open black blouson zip jacket over crisp white tee */
    runner: {
      showEars: true,
      opts: { brow: '#947B5C' },
      back: '',
      body: `<path d="M22 162c0-35 14-56 38-58 24 2 38 23 38 58z" fill="#1D1E23" ${S}/>`
        + `<path d="M24 161c1-27 10-46 23-53-9 10-12 28-12 53z" fill="#0B0C0F" opacity=".45"/>`
        + `<path d="M47 104h26l2 58H45z" fill="#FAF8F4" ${S18}/>`
        + `<path d="M50 105q10 7 20 0" fill="none" stroke="#DDD6CC" stroke-width="1.6"/>`
        /* blouson collar & jacket seams */
        + `<path d="M46 104l-7 13 8 3M74 104l7 13-8 3" fill="#282A31" ${S18}/>`
        + `<path d="M32 142l3 19M88 142l-3 19" stroke="#3A3C46" stroke-width="1.7" fill="none"/>`,
      front: `<path d="M31 54c0-17 12-26 29-26s29 9 29 26c-8-9-18-12-29-12s-21 3-29 12z" fill="#C2AC88" ${S}/>`
        + `<path d="M34 45c6-9 15-13 26-13s20 4 26 13" stroke="#DAC6A2" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>`,
    },

    /* ep05 + special: Астролог — blonde wavy bob, pearl drops, sky-blue blazer + white lace cami (ep05) or crimson blazer + natal book (special) */
    astro: (outfit) => {
      const isRed = outfit === 'red';
      const ear = `<circle cx="30" cy="76" r="2.2" fill="#FAF6EE" ${S14}/><circle cx="90" cy="76" r="2.2" fill="#FAF6EE" ${S14}/>`;
      return {
        opts: { brow: '#9A774A', makeup: true, lashes: true, lips: '#C24A5E', blush: '#F09AA8' },
        back: `<path d="M25 66c-4-30 13-43 35-43s39 13 35 43c2 18 5 30 6 41-6 6-14 4-18-2V96H37v9c-4 6-12 8-18 2 1-11 4-23 6-41z" fill="#DFC384" ${S}/>`
          + `<path d="M37 76h46v24H37z" fill="#B69658" opacity=".68"/>`,
        body: isRed
          ? blazer('#C42034', '#221C20', '#8E1424', '#580B16', {
            hi: '#F06A78',
            skinV: true,
            innerExtra: `<path d="M46 103q14 18 28 0z" fill="${SKIN}"/>` + goldChain(116, 'coin'),
            btn: '#DFB44E',
          })
          : blazer('#5A90CE', '#FFFDF9', '#3D6FA8', '#264974', {
            hi: '#A8CEF2',
            skinV: true,
            innerExtra: `<path d="M46 103q14 16 28 0z" fill="${SKIN}"/><path d="M46 116q4-3 8 0t8 0 8 0 4 0" stroke="#DDD6CC" stroke-width="1.4" fill="none"/>` + goldChain(114, 'coin'),
            btn: '#DCE8F5',
          }),
        front: `<path d="M29 63c-2-25 12-36 31-36s33 11 31 34c-8-13-18-17-31-17s-23 6-31 19z" fill="#F2DC9C" ${S}/>`
          + `<path d="M43 32c-6 5-10 12-12 20M75 32c6 5 10 12 12 20" stroke="#FAF2CE" stroke-width="2" fill="none" stroke-linecap="round" opacity=".82"/>`
          + `<path d="M56 28v8" stroke="#A68550" stroke-width="1.5" stroke-linecap="round"/>` + ear,
        prop: isRed
          ? `<g transform="translate(92 126) rotate(8)"><rect x="-13" y="-17" width="26" height="34" rx="2.4" fill="#7A1D38" ${S18}/>`
            + `<rect x="-10" y="-14" width="20" height="28" rx="1" fill="none" stroke="#E7BE57" stroke-width="1.1"/>`
            + `<path d="M0-9l2.4 5.6 6 .6-4.5 4 1.3 5.8L0 4l-5.2 3 1.3-5.8-4.5-4 6-.6z" fill="#E7BE57"/>`
            + `<path d="M-13-15v30" stroke="#4D1022" stroke-width="3"/></g>`
          : '',
      };
    },

    /* Анкеты (pile + zodiac): dynamic hair|shirt hex with cel-shading + collar + layered bangs */
    anon: (outfit) => {
      const [h, c] = (outfit || '#3A2620|#8DB6D9').split('|');
      return {
        showEars: true,
        opts: { brow: h },
        back: '',
        body: shirt(c, `<path d="M48 104l12 14 12-14" fill="none" ${S18}/><path d="M47 104l-5 10 10 4 8 0M73 104l5 10-10 4-8 0" fill="${c}" ${S14}/><rect x="66" y="128" width="12" height="11" rx="1.6" fill="none" stroke="#1A1214" stroke-width="1.3" opacity=".32"/>`),
        front: `<path d="M30 59c0-21 13-32 30-32s30 11 30 32c-8-9-18-13-30-13s-22 4-30 13z" fill="${h}" ${S}/>`
          + `<path d="M42 35q16-6 34-1" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".24"/>`
          + `<path d="M32 54q14-9 28-9t28 9" stroke="#1A1214" stroke-width="1.4" fill="none" opacity=".2"/>`,
      };
    },

    /* pravda1: Бобёр — textured fur tufts, cross-hatched beaver tail, rosy cheeks, buck teeth, wooden log */
    bober: {
      noHead: true,
      noFace: true,
      back: `<g transform="rotate(-24 92 140)"><ellipse cx="92" cy="140" rx="23" ry="12.5" fill="#634227" ${S}/>`
        + `<path d="M74 136h36M72 142h38M76 147h30M80 130l10 20M90 128l10 24M100 130l8 20" stroke="#472E1A" stroke-width="1.4" opacity=".8"/></g>`,
      body: `<ellipse cx="58" cy="122" rx="31" ry="35" fill="#9A6B43" ${S}/>`
        + `<path d="M31 122c0 18 11 31 27 33-10-4-16-16-16-33s6-29 16-33c-16 2-27 15-27 33z" fill="#704B2C" opacity=".4"/>`
        + `<ellipse cx="58" cy="128" rx="18.5" ry="22.5" fill="#CFA172"/>`
        /* rounded ears w/ inner hollows */
        + `<circle cx="37.5" cy="40" r="8.2" fill="#9A6B43" ${S}/><circle cx="38" cy="40.5" r="4.2" fill="#D9A886"/>`
        + `<circle cx="80.5" cy="40" r="8.2" fill="#9A6B43" ${S}/><circle cx="80" cy="40.5" r="4.2" fill="#D9A886"/>`
        /* plump furry beaver head */
        + `<path d="M32 66c0-20 12-33 27-33s27 13 27 33c0 17-11 27-27 27S32 83 32 66z" fill="#A9774D" ${S}/>`
        + `<path d="M54 34q5-5 10 0" stroke="#C99668" stroke-width="2" fill="none" stroke-linecap="round"/>`
        + `<ellipse cx="59" cy="76.5" rx="15" ry="10.5" fill="#D9B186"/>`
        + `<ellipse cx="42" cy="73" rx="4.5" ry="2.6" fill="#E8939A" opacity=".45"/><ellipse cx="76" cy="73" rx="4.5" ry="2.6" fill="#E8939A" opacity=".45"/>`
        /* bright eyes + catchlights */
        + `<circle cx="48.5" cy="61" r="3.8" fill="${OL}"/><circle cx="69.5" cy="61" r="3.8" fill="${OL}"/>`
        + `<circle cx="49.8" cy="59.6" r="1.3" fill="#fff"/><circle cx="70.8" cy="59.6" r="1.3" fill="#fff"/>`
        + `<circle cx="47.5" cy="62.2" r=".6" fill="#fff"/><circle cx="68.5" cy="62.2" r=".6" fill="#fff"/>`
        /* shiny nose + adorable buck teeth */
        + `<ellipse cx="59" cy="70" rx="5.4" ry="3.6" fill="${OL}"/><ellipse cx="57.4" cy="68.8" rx="1.8" ry="1" fill="#fff" opacity=".45"/>`
        + `<path d="M53.2 78.2h11.6v10.2q-5.8 1.5-11.6 0z" fill="#FFFDF9" ${S18}/><path d="M59 78.2v10.6" stroke="${OL}" stroke-width="1.5"/>`
        /* little paws gripping a bark-textured log */
        + `<g transform="rotate(-6 60 150)"><rect x="37" y="145" width="46" height="10" rx="4.5" fill="#B58352" ${S18}/>`
        + `<ellipse cx="81" cy="150" rx="3.2" ry="4.5" fill="#DEC09A" stroke="${OL}" stroke-width="1.4"/><circle cx="81" cy="150" r="1.3" fill="#B58352"/>`
        + `<path d="M44 148h18M52 152h16" stroke="#7D5432" stroke-width="1.3" stroke-linecap="round"/></g>`
        + `<path d="M35 122c-5 7-2 17 6 20M83 122c5 7 2 17-6 20" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      front: '',
    },

    /* Комменты — polished smartphone character (pure vector icons, crisp spacing) */
    net: {
      noHead: true,
      opts: { brow: '#1F2A44' },
      back: '',
      body: `<rect x="27" y="21" width="66" height="124" rx="15" fill="#262632" ${S}/>`
        + `<rect x="29" y="23" width="62" height="120" rx="13" fill="none" stroke="#4D4D62" stroke-width="1.3"/>`
        + `<rect x="33" y="30" width="54" height="104" rx="8.5" fill="#F4F8FC" stroke="#1A1A22" stroke-width="1.3"/>`
        /* subtle glass diagonal screen sheen */
        + `<path d="M35 56l26-24h14L35 70z" fill="#fff" opacity=".55"/>`
        + `<rect x="49" y="24.5" width="22" height="3.8" rx="1.9" fill="#14141A"/><circle cx="67.5" cy="26.4" r="1.1" fill="#46587A"/>`
        /* social comment footer bar */
        + `<rect x="35" y="114" width="50" height="16" rx="5" fill="#E6EEF6"/>`
        + `<path d="M40.5 120.5c-1-1.5-3.6-1.2-3.6.8 0 1.8 3.6 4.1 3.6 4.1s3.6-2.3 3.6-4.1c0-2-2.6-2.3-3.6-.8z" fill="#C9385A"/>`
        + `<text x="45.6" y="125" font-family="sans-serif" font-size="7.6" font-weight="800" fill="#7A2140">99+</text>`
        + `<path d="M67 119.2h6.8a1.8 1.8 0 0 1 1.8 1.8v3a1.8 1.8 0 0 1-1.8 1.8h-3.6l-2.2 1.8v-1.8H67a1.8 1.8 0 0 1-1.8-1.8v-3a1.8 1.8 0 0 1 1.8-1.8z" fill="#1F2A44"/>`
        + `<text x="77" y="125" font-family="sans-serif" font-size="7.4" font-weight="800" fill="#1F2A44">2к</text>`
        /* arms & legs */
        + `<path d="M27 96q-12 4-14 18M93 96q12 4 14 18" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`
        + `<circle cx="13" cy="115" r="2.8" fill="#262632" ${S14}/><circle cx="107" cy="115" r="2.8" fill="#262632" ${S14}/>`
        + `<path d="M46 145v13l-5 1M74 145v13l5 1" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      front: '',
    },

    /* Кеша (личная кухарка баронессы) — pleated chef toque, brown hair, crimson shirt & crisp white apron w/ wooden spoon */
    kesha: {
      showEars: true,
      opts: { brow: '#5A3B2A' },
      back: '',
      body: shirt('#C2343F',
        `<path d="M46 105q14 10 28 0" fill="none" stroke="#FAF6EE" stroke-width="2.8" stroke-linecap="round"/>`
        + `<path d="M39 117h42v45H39z" fill="#FFFDF9" ${S18}/>`
        + `<path d="M40 118v43h8v-43z" fill="#E6DDD2" opacity=".45"/>`
        /* apron pocket + wooden cooking spoon peeking out */
        + `<path d="M68 128l4 14" stroke="#B67C46" stroke-width="3" stroke-linecap="round"/>`
        + `<ellipse cx="67.5" cy="126.5" rx="3.4" ry="4.5" transform="rotate(-14 67.5 126.5)" fill="#C98E56" ${S14}/>`
        + `<rect x="46" y="138" width="28" height="16" rx="2.5" fill="#F7F1E8" ${S14}/>`, '#7A1A22'),
      front: `<path d="M31 54c2-6 8-9 15-8 8-3 20-3 28 0 7-1 13 2 15 8-6-5-16-7-29-7s-23 2-29 7z" fill="#5E3E2C" ${S18}/>`
        /* tall pleated white chef toque */
        + `<path d="M31 44c-9-4-7-17 4-17 3-9 15-11 22-4 7-7 19-5 22 4 11 0 13 13 4 17z" fill="#FFFDF9" ${S}/>`
        + `<path d="M45 27q2 8 2 15M60 24v18M75 27q-2 8-2 15" stroke="#E4DAD0" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
        + `<path d="M33 43h54v7.5H33z" fill="#F2E9E0" ${S18}/>`,
    },

    /* Иоанн (backstage.jpg!) — bouncy curly dark hair, thin round glasses, powder-blue knit sweater + Hermès & Chanel bags */
    ioann: {
      showEars: true,
      opts: { brow: '#33241E' },
      back: `<path d="M27 66c-6-6-4-16 2-20-2-10 7-19 16-18 6-8 19-8 26-2 10-3 20 5 19 15 6 5 7 15 2 22l-4 5H31z" fill="#2A1C17" ${S}/>`,
      body: shirt('#B5D0E4',
        `<path d="M47 104q13 9 26 0" fill="#FFFDF9" ${S14}/>`
        + `<path d="M45 104q15 11 30 0" fill="none" stroke="#8FB2CC" stroke-width="3.2" stroke-linecap="round"/>`
        + `<path d="M36 126q24 6 48 0M35 144q25 6 50 0" stroke="#96B7D0" stroke-width="1.5" fill="none" opacity=".7"/>`, '#5E7C94'),
      front: `<path d="M30 52c-2-7 3-14 10-15 4-8 13-11 20-7 8-4 17 0 21 8 7 1 11 7 8 14-6-5-12-7-19-6-6-4-13-4-19 0-7-2-15 0-21 6z" fill="#3B2820" ${S}/>`
        + `<path d="M41 39q5-5 11-1M56 35q6-5 12-1M71 39q5-4 9 2" stroke="#62463A" stroke-width="1.7" fill="none" stroke-linecap="round"/>`
        + GLASSES_ROUND,
      prop: `<g ${S18}>`
        /* Hermès orange luxury shopping bag (left) */
        + `<path d="M3 127h23v30H3z" fill="#E2661F"/><path d="M26 127l4 4v26h-4z" fill="#B54B12"/>`
        + `<path d="M9 127q5.5-12 11 0" fill="none" stroke="#241C1A" stroke-width="2.2"/>`
        + `<rect x="8.5" y="137" width="12" height="8" rx="1" fill="none" stroke="#241C1A" stroke-width="1.1"/>`
        + `<path d="M11 141h7" stroke="#241C1A" stroke-width="1.2"/>`
        /* Chanel black glossy shopping bag (right) */
        + `<path d="M94 127h23v30H94z" fill="#231F24"/><path d="M94 127l-4 4v26h4z" fill="#131015"/>`
        + `<path d="M100 127q5.5-12 11 0" fill="none" stroke="#FAF6EE" stroke-width="2.2"/>`
        + `<text x="105.5" y="146" font-family="Georgia,serif" font-size="9.5" text-anchor="middle" fill="#FFFDF9" stroke="none" font-weight="700">CC</text>`
        + `</g>`,
    },

    /* Мама Люба — warm auburn wavy bob, pearl studs, lavender buttoned cardigan over cream blouse, plate of steaming pirozhki */
    mama: {
      wide: true,
      opts: { brow: '#7A4A2A', makeup: true, lips: '#BA485E', blush: '#F09CA6' },
      mature: true,
      back: `<path d="M26 71c-5-31 12-44 34-44s39 13 34 44c-4 3-9 1-11-4H37c-2 5-7 7-11 4z" fill="#944B2E" ${S}/>`,
      body: shirt('#8669AC',
        `<path d="M47 104l13 22 13-22z" fill="#FAF5EA" ${S18}/>`
        + `<path d="M60 126v36" stroke="#604684" stroke-width="2.4"/>`
        + `<circle cx="60" cy="133" r="2.2" fill="#FAF5EE" ${S14}/><circle cx="60" cy="145" r="2.2" fill="#FAF5EE" ${S14}/>`
        + `<path d="M46 105l-5 14 11 7 8 0M74 105l5 14-11 7-8 0" fill="#9578BC" ${S14}/>`, '#4B3669'),
      front: `<path d="M28 59c-2-11 6-22 15-24 5-8 19-10 26-4 10-2 22 8 23 25-6-8-13-11-21-11-5 4-13 4-19 2-8 2-17 5-24 12z" fill="#B5623A" ${S}/>`
        + `<path d="M42 38c-5 4-9 9-11 15M76 38c6 4 10 9 12 15" stroke="#D98B5E" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".8"/>`
        + `<circle cx="28" cy="76" r="2.4" fill="#FAF6EE" ${S14}/><circle cx="92" cy="76" r="2.4" fill="#FAF6EE" ${S14}/>`,
      prop: `<g transform="translate(60 137)">`
        + `<ellipse cx="0" cy="9" rx="31" ry="7.5" fill="#FFFDF9" ${S18}/>`
        + `<ellipse cx="0" cy="8.2" rx="25" ry="4.5" fill="none" stroke="#8EB2D4" stroke-width="1.2"/>`
        + `<g ${S14}>`
        + `<ellipse cx="-13" cy="2" rx="10.5" ry="6.2" fill="#DC9A46"/><ellipse cx="-14" cy=".2" rx="5" ry="2.2" fill="#F5CB82" stroke="none"/>`
        + `<ellipse cx="10" cy="1" rx="10.5" ry="6.2" fill="#D48E3A"/><ellipse cx="9" cy="-.8" rx="5" ry="2.2" fill="#F2C274" stroke="none"/>`
        + `<ellipse cx="-1" cy="-5.5" rx="10.5" ry="6.2" fill="#E3A450"/><ellipse cx="-2" cy="-7.2" rx="5" ry="2.2" fill="#F8D694" stroke="none"/>`
        + `</g>`
        + `<path d="M-9-14q-2-4 1-7M2-15q-2-4 1-7M12-12q-2-4 1-7" stroke="#E2D2C0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/></g>`,
    },
  };

  /* ---------------- Accessories (ACC) ---------------- */
  const ACC = {
    kitel: `<path d="M12 162c0-36 16-58 48-60 32 2 48 24 48 60z" fill="#586448" ${S}/>`
      + `<path d="M14 161c2-27 12-46 28-54-10 11-15 30-15 54z" fill="#323B28" opacity=".4"/>`
      /* military stand-up collar w/ crimson collar tabs */
      + `<path d="M46 101h28v10q-14 5-28 0z" fill="#4C583E" ${S18}/>`
      + `<rect x="49" y="103.5" width="7" height="4" rx=".8" fill="#A82434" ${S14}/><rect x="64" y="103.5" width="7" height="4" rx=".8" fill="#A82434" ${S14}/>`
      /* gold-piped shoulder epaulettes (погоны) */
      + `<path d="M24 114l16-6 3 6-16 6zM96 114l-16-6-3 6 16 6z" fill="#687654" stroke="#E0B64C" stroke-width="1.7" stroke-linejoin="round"/>`
      + `<circle cx="33" cy="114" r="1.6" fill="#F5D77A"/><circle cx="87" cy="114" r="1.6" fill="#F5D77A"/>`
      /* double-breasted seams, brass buttons & chest pockets */
      + `<path d="M60 111v51" stroke="#39442D" stroke-width="2.2"/>`
      + `<rect x="33" y="134" width="16" height="12" rx="1.5" fill="#4F5B40" ${S14}/><rect x="71" y="134" width="16" height="12" rx="1.5" fill="#4F5B40" ${S14}/>`
      + `<g fill="#E5BC54" ${S14}>${[120, 134, 148].map((y) => `<circle cx="54" cy="${y}" r="2.3"/><circle cx="66" cy="${y}" r="2.3"/>`).join('')}</g>`,

    medal: `<g transform="translate(41 128)">`
      + `<polygon points="-6.5,-13 6.5,-13 6.5,-2 0,3 -6.5,-2" fill="#8C1E38" ${S14}/>`
      + `<path d="M-3-12v11M0-12v13M3-12v11" stroke="#F6D9E1" stroke-width="1.5"/>`
      + `<rect x="-7.5" y="-14" width="15" height="2.4" rx="1" fill="#E0B64C" ${S14}/>`
      + `<circle cx="0" cy="10" r="6.8" fill="#E7BE57" ${S14}/><circle cx="0" cy="10" r="4.8" fill="none" stroke="#FFF4C2" stroke-width=".9"/>`
      + `<path d="M0 6.5l1.1 2.3 2.5.3-1.8 1.7.5 2.5L0 12l-2.3 1.3.5-2.5-1.8-1.7 2.5-.3z" fill="#B57B14"/></g>`,

    pilotka: `<g>`
      + `<path d="M32 37l8-15q20 4 40 0l8 15q-28 9-56 0z" fill="#525B6C" ${S}/>`
      + `<path d="M32 37l5-10q23 8 46 0l5 10q-28 9-56 0z" fill="#778294" ${S18}/>`
      + `<path d="M37 28q23 7 46 0" stroke="#D8E0EA" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
      + `<path d="M35 35q25 7 50 0" stroke="#424A58" stroke-width="1.5" fill="none"/>`
      /* gleaming gold star cockade emblem */
      + `<path d="M60 30l1.4 3 3.2.4-2.3 2.2.6 3.2-2.9-1.6-2.9 1.6.6-3.2-2.3-2.2 3.2-.4z" fill="#E8BF5A" stroke="${OL}" stroke-width="1.1" stroke-linejoin="round"/></g>`,

    mask: `<path d="M29 61h8M83 61h8" stroke="#D988A2" stroke-width="2.6" stroke-linecap="round"/>`
      + `<path d="M35 56.5q12.5-8.5 25 1 12.5-9.5 25-1 2.2 13-10.5 13-8.5-1-14.5-4.2-6 3.2-14.5 4.2-12.7 0-10.5-13z" fill="#F3A9C0" ${S18}/>`
      + `<path d="M37.5 58.2q10.5-6.2 22.5 1.2 12-7.4 22.5-1.2" fill="none" stroke="#FCE2EA" stroke-width="1.8" stroke-linecap="round"/>`
      + `<path d="M43 62.5q4.5 3.6 9 0M68 62.5q4.5 3.6 9 0" stroke="#A64668" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,

    rose: `<g transform="translate(89 124) rotate(-14)">`
      + `<path d="M0 1v28" stroke="#427B4A" stroke-width="3" stroke-linecap="round"/>`
      + `<path d="M0 14q9-6 11 2q-6 4-11-2zM0 19q-8-5-10 2q5 4 10-2z" fill="#4E8E56" stroke="${OL}" stroke-width="1.2"/>`
      + `<path d="M-4 0l4 3 4-3" fill="#427B4A" stroke="${OL}" stroke-width="1.2"/>`
      + roseFlower(0, -6.5, 7.8, '#B82238', '#E0445C') + `</g>`,

    mic: `<g transform="translate(91 122) rotate(18)">`
      + `<rect x="-3.4" y="1" width="6.8" height="22" rx="2.4" fill="#23222A" ${S14}/>`
      + `<rect x="-5.5" y="6" width="11" height="7" rx="1.4" fill="#7A2140" ${S14}/>`
      + `<circle cx="0" cy="-3.5" r="6.4" fill="#928B86" ${S18}/>`
      + `<path d="M-6-3.5h12" stroke="#D5D0CA" stroke-width="1.8"/>`
      + `<path d="M-4-7l8 7M4-7l-8 7" stroke="#5E5854" stroke-width="1" opacity=".65"/>`
      + `<circle cx="-2.2" cy="-6" r="1.4" fill="#fff" opacity=".6"/></g>`,

    birkin: `<g transform="translate(21 124)">`
      /* rolled double handles */
      + `<path d="M-7 6c0-11 14-11 14 0" fill="none" stroke="#5A86B2" stroke-width="2.8"/>`
      + `<path d="M-9 6c0-13 18-13 18 0" fill="none" ${S18}/>`
      /* sky-blue Birkin body + side gusset shade */
      + `<path d="M-15 6h30l-3 24h-24z" fill="#7EAEDB" ${S18}/>`
      + `<path d="M-15 6h5l-2 24h-1z" fill="#5885B0" opacity=".45"/>`
      /* signature 3-lobe flap + horizontal sangles straps + gold touret lock & padlock */
      + `<path d="M-14 6v7h8l2-3h8l2 3h8V6z" fill="#94C0E8" ${S14}/>`
      + `<path d="M-14 13h28" stroke="#5885B0" stroke-width="2.4"/>`
      + `<rect x="-3.5" y="10.5" width="7" height="5" rx="1" fill="#E6BC54" ${S14}/>`
      + `<rect x="-1.8" y="16" width="3.6" height="4.5" rx=".8" fill="#E6BC54" stroke="${OL}" stroke-width="1"/>`
      + `<path d="M-10 26h20" stroke="#5885B0" stroke-width="1" stroke-dasharray="2 2"/></g>`,

    tear: '',
  };

  function svg(id, f = 'neutral', opts = {}) {
    const d0 = DEF[id];
    if (!d0) return '';
    const d = typeof d0 === 'function' ? d0(opts.outfit) : d0;
    const baseOpts = d.opts || {};
    const o = {
      ...baseOpts,
      ...(opts.makeup !== undefined ? { makeup: opts.makeup } : {}),
      ...(opts.lashes !== undefined ? { lashes: opts.lashes } : {}),
      ...(opts.lips !== undefined ? { lips: opts.lips } : {}),
      ...(opts.blush !== undefined ? { blush: opts.blush } : {}),
      ...(opts.brow !== undefined ? { brow: opts.brow } : {}),
      mature: d.mature || baseOpts.mature,
    };
    const acc = (opts.acc || []).map((a) => ACC[a] || '').join('');
    const lines = o.mature && !d.noFace
      ? `<path d="M46.5 76q-2 4.8.8 8.6M73.5 76q2 4.8-.8 8.6" stroke="${SKIN_LINE}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7"/>`
      : '';
    return `<svg class="ch-svg" viewBox="0 0 120 162" aria-hidden="true">${d.back || ''}${d.body}${d.noHead ? '' : neck(d.neckW || 10) + (d.collar || '') + (d.showEars ? ears(d.wide) : '') + head(d.wide)}${lines}${d.noFace ? '' : face(f, o)}${d.front}${d.prop || ''}${opts.bouquet ? BOUQUET() : ''}${acc}</svg>`;
  }

  /* Люся — Серёжина лохматая бежево-серая терьериха (igor-couture-lusya.jpg + lusya-sleeping.svg) */
  function lusya(awake) {
    return `<svg class="ch-svg" viewBox="0 0 110 70" aria-hidden="true">
      <ellipse cx="58" cy="61" rx="45" ry="6.5" fill="rgba(42,31,29,.16)"/>
      <path d="M88 41c7-8 14-6 14 2 0 5-5 8-12 7" fill="#E6DAC6" ${S}/>
      <path d="M24 45c4-15 24-22 48-20 19 2 31 11 31 23 0 10-12 14-38 14S20 61 24 45z" fill="#EAE0CE" ${S}/>
      <path d="M40 28c14-4 32-3 46 4 8 4 10 11 5 16-10 4-26 3-38-1-10-4-16-11-13-19z" fill="#9A8E80" opacity=".68"/>
      <path d="M36 33q5-5 11-2t12-1 12 2 11 4" stroke="#B6A998" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="58.5" rx="7.5" ry="4" fill="#F6EFE2" ${S18}/>
      <ellipse cx="53" cy="59.5" rx="7" ry="3.8" fill="#F6EFE2" ${S18}/>
      <path d="M36 58v3M40 58v3M51 59v3M55 59v3" stroke="${OL}" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M9 26c-7 5-9 18-4 24 5-2 9-11 9-19z" fill="#8C7D6C" ${S18}/>
      <path d="M46 25c7 5 9 18 4 24-5-2-9-11-9-19z" fill="#8C7D6C" ${S18}/>
      <path d="M6 39q1 5 3 8M49 38q-1 5-3 8" stroke="#C4B6A4" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <path d="M8 36c0-13 10-21 21.5-21S50 23 50 36c0 12-9 21-20.5 21S8 48 8 36z" fill="#EFE6D6" ${S}/>
      <path d="M18 44c0 6 5 10 11.5 10S41 50 41 44c-6 3-17 3-23 0z" fill="#FAF4E9"/>
      <path d="M13 21q5-8 12-5q6-7 13-1q6-2 7 5" fill="#FAF4E9" stroke="#B5A692" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="18" cy="42" rx="3.4" ry="2" fill="#E89AA4" opacity=".45"/><ellipse cx="40" cy="42" rx="3.4" ry="2" fill="#E89AA4" opacity=".45"/>
      ${awake
        ? `<circle cx="21.5" cy="35.5" r="3" fill="${OL}"/><circle cx="36.5" cy="35.5" r="3" fill="${OL}"/><circle cx="22.5" cy="34.4" r="1.1" fill="#fff"/><circle cx="37.5" cy="34.4" r="1.1" fill="#fff"/><path d="M26 46.5q3 8.5 6 0z" fill="#F07D95" ${S14}/>`
        : `<path d="M17.5 36.5q4.2 3.5 8.4 0M32.5 36.5q4.2 3.5 8.4 0" ${S2} stroke-width="2"/>`}
      <ellipse cx="29" cy="42" rx="3.8" ry="2.8" fill="${OL}"/><ellipse cx="27.8" cy="41.1" rx="1.2" ry=".7" fill="#fff" opacity=".55"/>
      <path d="M25.5 46q3.5 2.4 7 0" stroke="${OL}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  window.Chars = { svg, lusya, ids: Object.keys(DEF), OL, SKIN };
})();
