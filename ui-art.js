/* Reusable small SVG icons and illustrations for «Сердце ангела» UI polish.
   Exposed on window.UiArt; matches the warm ink (#3A2A26), cream, rose, wine and gold palette. */
(() => {
  'use strict';

  const OL = '#3A2A26';
  const S = `stroke="${OL}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"`;
  const S14 = `stroke="${OL}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;

  /* ---------- color helpers for luminous liquid shading ---------- */
  const hex2rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const rgb2hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (hex, target, t) => {
    const a = hex2rgb(hex); const b = hex2rgb(target);
    return rgb2hex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  };
  const tint = (c, t) => mix(c, '#FFFFFF', t);
  const shade = (c, t) => mix(c, '#231418', t);

  /* ---------- 6 distinct luxury perfume flacons ---------- */
  function flacon(k, c) {
    const hi = tint(c, 0.38);
    const lo = shade(c, 0.28);
    const id = `ua-fl-${k}`;
    switch (k) {
      case 0: // Лес — tall apothecary cylinder, smoked wood cap, pine leaf label
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/>
            </linearGradient>
            <linearGradient id="${id}-w" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#6B4D3B"/><stop offset=".45" stop-color="#4B3427"/><stop offset="1" stop-color="#35231A"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="18" ry="3.2" fill="#3A2A26" opacity=".12"/>
          <rect x="24" y="5" width="16" height="12" rx="3.5" fill="url(#${id}-w)" ${S}/>
          <line x1="27" y1="8.5" x2="37" y2="8.5" stroke="#8C6A52" stroke-width="1" opacity=".55"/>
          <rect x="25.5" y="16.5" width="13" height="4.5" rx="1.4" fill="#D8B35D" ${S14}/>
          <path d="M26 21h12v3.5c6 1.8 10 5.5 10 11V61a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7V35.5c0-5.5 4-9.2 10-11z" fill="#FFFDF9" ${S}/>
          <path d="M18.5 36.5c0-3.2 2.4-6 6.5-7.4h14c4.1 1.4 6.5 4.2 6.5 7.4V60a4.8 4.8 0 0 1-4.8 4.8H23.3A4.8 4.8 0 0 1 18.5 60z" fill="url(#${id}-g)"/>
          <ellipse cx="32" cy="36.2" rx="13.2" ry="2.2" fill="${tint(c, 0.55)}" opacity=".65"/>
          <path d="M20.5 62.5h23" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>
          <rect x="22" y="42" width="20" height="17" rx="2.5" fill="#FFFDF7" stroke="#C9A24A" stroke-width="1"/>
          <path d="M32 45.2v10.2M32 48.2l-3.6 2.6M32 48.2l3.6 2.6M32 51.4l-4.2 2.8M32 51.4l4.2 2.8" fill="none" stroke="#3E6E46" stroke-width="1.35" stroke-linecap="round"/>
          <path d="M21 34.5v23" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
          <path d="M43 37v16" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".32"/>
        </svg>`;

      case 1: // Night Life — Art-Deco faceted octagonal evening crystal bottle
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="${tint(c, 0.28)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#280715"/>
            </linearGradient>
            <linearGradient id="${id}-cap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#4A3842"/><stop offset=".55" stop-color="#231920"/><stop offset="1" stop-color="#120C10"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="19" ry="3.2" fill="#3A2A26" opacity=".14"/>
          <polygon points="24,6 40,6 43,12 39,18 25,18 21,12" fill="url(#${id}-cap)" ${S}/>
          <polygon points="27,7.5 34,7.5 36,11.5 31,15 26,11.5" fill="#fff" opacity=".16"/>
          <rect x="26" y="17.5" width="12" height="5" rx="1.2" fill="#D8B35D" ${S14}/>
          <line x1="29" y1="18.2" x2="29" y2="21.8" stroke="#8C6720" stroke-width=".9"/>
          <line x1="35" y1="18.2" x2="35" y2="21.8" stroke="#8C6720" stroke-width=".9"/>
          <polygon points="22,23 42,23 50,33 50,59 42,68 22,68 14,59 14,33" fill="#FFFDF9" ${S}/>
          <polygon points="23.5,27 40.5,27 47,34.5 47,57.5 40.5,64.2 23.5,64.2 17,57.5 17,34.5" fill="url(#${id}-g)"/>
          <polygon points="23.5,27 40.5,27 45,32 19,32" fill="${tint(c, 0.42)}" opacity=".4"/>
          <path d="M17 34.5l5 3v18l-5 2M47 34.5l-5 3v18l5 2" fill="none" stroke="#fff" stroke-width="1" opacity=".28"/>
          <polygon points="32,37 40,45.5 32,54 24,45.5" fill="#230A15" stroke="#DFBD69" stroke-width="1.4"/>
          <circle cx="32" cy="45.5" r="2.3" fill="#E8A3B5"/>
          <path d="M21 35l-2 2v16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>
          <path d="M24 65.5h16" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
        </svg>`;

      case 2: // Ваниль · яблоко · корица — plump vintage Parisian orb flacon with silk bow
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <radialGradient id="${id}-g" cx="38%" cy="34%" r="65%">
              <stop offset="0" stop-color="${tint(c, 0.5)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/>
            </radialGradient>
            <linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#F5DC93"/><stop offset=".5" stop-color="#C9A24A"/><stop offset="1" stop-color="#967028"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="18" ry="3.2" fill="#3A2A26" opacity=".13"/>
          <circle cx="32" cy="11.5" r="7" fill="url(#${id}-gold)" ${S}/>
          <ellipse cx="29.6" cy="9.2" rx="2.2" ry="1.4" transform="rotate(-24 29.6 9.2)" fill="#FFF9E4" opacity=".75"/>
          <rect x="26.5" y="18" width="11" height="5" rx="1.5" fill="#FFFDF9" ${S14}/>
          <path d="M26 23.5c-9 3-14 11.2-14 21.5 0 11.5 6.8 20 14.5 22.2h11C45.2 65 52 56.5 52 45c0-10.3-5-18.5-14-21.5z" fill="#FFFDF9" ${S}/>
          <path d="M15.2 44.5c0 10 5.8 17.5 12.2 19.6h9.2C43 62 48.8 54.5 48.8 44.5c0-6-2.2-11.2-6-14.6H21.2c-3.8 3.4-6 8.6-6 14.6z" fill="url(#${id}-g)"/>
          <ellipse cx="32" cy="30.2" rx="10.8" ry="2.1" fill="#FFF5DF" opacity=".7"/>
          <ellipse cx="32" cy="46.5" rx="10.5" ry="7.8" fill="#FFFDF7" stroke="#C9A24A" stroke-width="1.15"/>
          <path d="M32 42.2l1.1 3.1 3.2.2-2.5 2 .9 3.1-2.7-1.8-2.7 1.8.9-3.1-2.5-2 3.2-.2z" fill="#C98338"/>
          <path d="M26.5 21.5c-4-2-7.5-.8-7 2 .5 2.4 4.2 1.6 7-.6M37.5 21.5c4-2 7.5-.8 7 2-.5 2.4-4.2 1.6-7-.6" fill="#E8A3B5" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>
          <circle cx="32" cy="21.5" r="2.6" fill="#7A2140" stroke="${OL}" stroke-width="1.2"/>
          <path d="M19 37.5c-1.8 4.2-2 9.5-.2 14.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>
        </svg>`;

      case 3: // Бергамот · зелёное яблоко — sleek square Jo Malone / modern cologne flacon
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/>
            </linearGradient>
            <linearGradient id="${id}-cap" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#F6F2EC"/><stop offset=".35" stop-color="#DCD4C8"/><stop offset=".75" stop-color="#B8AEA1"/><stop offset="1" stop-color="#E5DED4"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="20" ry="3.1" fill="#3A2A26" opacity=".12"/>
          <rect x="24" y="6" width="16" height="14" rx="2.5" fill="url(#${id}-cap)" ${S}/>
          <rect x="27" y="20" width="10" height="4.5" fill="#C9A24A" ${S14}/>
          <rect x="13" y="24.5" width="38" height="43.5" rx="5.5" fill="#FFFDF9" ${S}/>
          <rect x="16.2" y="30.5" width="31.6" height="33.2" rx="3" fill="url(#${id}-g)"/>
          <line x1="17" y1="31" x2="47" y2="31" stroke="#EEFFCC" stroke-width="1.8" opacity=".75"/>
          <circle cx="23" cy="56" r="1.5" fill="#fff" opacity=".6"/>
          <circle cx="26.5" cy="59.5" r="1" fill="#fff" opacity=".5"/>
          <circle cx="41" cy="57" r="1.3" fill="#fff" opacity=".55"/>
          <rect x="18" y="38.5" width="28" height="15.5" rx="1.8" fill="#FFFDF8" stroke="${OL}" stroke-width="1.15"/>
          <line x1="22.5" y1="44.2" x2="41.5" y2="44.2" stroke="${OL}" stroke-width="1.3" stroke-linecap="round"/>
          <line x1="26" y1="48.8" x2="38" y2="48.8" stroke="#6F9A44" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M18.8 27.5v34" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
          <line x1="18" y1="65.6" x2="46" y2="65.6" stroke="#D9E7C4" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;

      case 4: // Жасмин — graceful teardrop / amphora floral pearl flacon
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <radialGradient id="${id}-g" cx="40%" cy="42%" r="60%">
              <stop offset="0" stop-color="#FFFDF5"/><stop offset=".52" stop-color="${c}"/><stop offset="1" stop-color="#D7BE8E"/>
            </radialGradient>
            <radialGradient id="${id}-p" cx="35%" cy="32%" r="65%">
              <stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F2E4CC"/><stop offset="1" stop-color="#C8AF82"/>
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="17" ry="3" fill="#3A2A26" opacity=".12"/>
          <path d="M25.5 16.5c0-5 2.9-9.5 6.5-9.5s6.5 4.5 6.5 9.5z" fill="url(#${id}-p)" ${S}/>
          <rect x="26.5" y="16.5" width="11" height="5" rx="1.5" fill="#D8B35D" ${S14}/>
          <path d="M28 21.5h8c.5 5 11.5 15 13 26.5 1.3 10.2-5 20-17 20s-18.3-9.8-17-20c1.5-11.5 12.5-21.5 13-26.5z" fill="#FFFDF9" ${S}/>
          <path d="M21 37.5h22c2 3.8 3.2 7.5 3.6 11 1 8.2-4.2 16-14.6 16s-15.6-7.8-14.6-16c.4-3.5 1.6-7.2 3.6-11z" fill="url(#${id}-g)"/>
          <ellipse cx="32" cy="37.6" rx="11" ry="1.8" fill="#FFFFFF" opacity=".8"/>
          <g transform="translate(32 50)">
            <circle cx="0" cy="-4.6" r="3" fill="#FFFDF9" stroke="#C9A24A" stroke-width="1"/>
            <circle cx="4.4" cy="-1.4" r="3" fill="#FFFDF9" stroke="#C9A24A" stroke-width="1"/>
            <circle cx="2.7" cy="3.8" r="3" fill="#FFFDF9" stroke="#C9A24A" stroke-width="1"/>
            <circle cx="-2.7" cy="3.8" r="3" fill="#FFFDF9" stroke="#C9A24A" stroke-width="1"/>
            <circle cx="-4.4" cy="-1.4" r="3" fill="#FFFDF9" stroke="#C9A24A" stroke-width="1"/>
            <circle cx="0" cy="0" r="2.2" fill="#D8B35D"/>
          </g>
          <path d="M21.5 41c-2 4.5-2.6 9.8-1.4 14.5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>
        </svg>`;

      default: // Нота «ацетон» — witty nail-lacquer / lab chemist trapezoid flacon
        return `<svg class="fl-svg" viewBox="0 0 64 76" aria-hidden="true">
          <defs>
            <linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#E7F4FD"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#89B4D8"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="70.5" rx="19" ry="3.1" fill="#3A2A26" opacity=".12"/>
          <rect x="24.5" y="4.5" width="15" height="20" rx="2.5" fill="#2E272B" ${S}/>
          <line x1="28" y1="7.5" x2="28" y2="21.5" stroke="#6B6268" stroke-width="1.2"/>
          <line x1="32" y1="7.5" x2="32" y2="21.5" stroke="#6B6268" stroke-width="1.2"/>
          <line x1="36" y1="7.5" x2="36" y2="21.5" stroke="#6B6268" stroke-width="1.2"/>
          <rect x="23" y="24" width="18" height="4" rx="1.4" fill="#D7DEE6" ${S14}/>
          <path d="M22 28h20l8.5 34.5A4.8 4.8 0 0 1 45.8 68H18.2a4.8 4.8 0 0 1-4.7-5.5z" fill="#FFFDF9" ${S}/>
          <path d="M22.8 36h18.4l6 24.4a2.8 2.8 0 0 1-2.7 3.4H19.5a2.8 2.8 0 0 1-2.7-3.4z" fill="url(#${id}-g)"/>
          <line x1="23.5" y1="36.2" x2="40.5" y2="36.2" stroke="#FFFFFF" stroke-width="1.8" opacity=".8"/>
          <rect x="22" y="44.5" width="20" height="12.5" rx="2" fill="#FFFDF9" stroke="${OL}" stroke-width="1.15"/>
          <path d="M25 51l3-3 3 3 3-3 3 3" fill="none" stroke="#5386B3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M22 39l-3.6 18" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".68"/>
          <path d="M44 45l2.2 11" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".4"/>
        </svg>`;
    }
  }

  /* ---------- Atelier crystal mixing decanter (0..3 notes + final blend) ---------- */
  function mixerFlask(picked, ready) {
    const n = picked.length;
    const c0 = picked[0] ? picked[0].c : '#F4ECE6';
    const c1 = picked[1] ? picked[1].c : c0;
    const c2 = picked[2] ? picked[2].c : c1;

    let liquid = '';
    if (ready && n === 3) {
      liquid = `
        <rect x="26" y="49" width="80" height="66" fill="url(#ua-mix-blend)"/>
        <path d="M26 51q16-4.5 32 0t32 0t20 0v6H26z" fill="${tint(c2, 0.48)}" opacity=".58"/>
        <circle cx="44" cy="96" r="2.2" fill="#fff" opacity=".5"/>
        <circle cx="86" cy="88" r="1.7" fill="#fff" opacity=".45"/>
        <circle cx="52" cy="64" r="1.5" fill="#fff" opacity=".4"/>
        <circle cx="78" cy="60" r="2" fill="#fff" opacity=".45"/>`;
    } else if (n > 0) {
      const h = 21;
      picked.forEach((p, idx) => {
        const y = 113 - (idx + 1) * h;
        liquid += `<rect x="26" y="${y}" width="80" height="${h + 3}" fill="${p.c}"/>`;
        liquid += `<path d="M26 ${y + 1.5}q18-3.8 38 0t42 0v4H26z" fill="${tint(p.c, 0.42)}" opacity=".52"/>`;
      });
      liquid += `<circle cx="48" cy="${113 - n * h + 9}" r="1.8" fill="#fff" opacity=".55"/>`;
      liquid += `<circle cx="80" cy="${113 - n * h + 13}" r="1.4" fill="#fff" opacity=".45"/>`;
    }

    const label = ready && n === 3
      ? `<g class="mix-label">
          <rect x="42" y="67" width="48" height="31" rx="4.5" fill="#FFFDF7" stroke="#C9A24A" stroke-width="1.5"/>
          <rect x="45.2" y="70.2" width="41.6" height="24.6" rx="2.5" fill="none" stroke="#DFBD69" stroke-width=".85"/>
          <line x1="53" y1="76.5" x2="79" y2="76.5" stroke="#7A2140" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="57" y1="81.2" x2="75" y2="81.2" stroke="#C9A24A" stroke-width="1" stroke-linecap="round"/>
          <circle cx="56" cy="88.5" r="3.4" fill="${c0}" stroke="${OL}" stroke-width=".9"/>
          <circle cx="66" cy="88.5" r="3.4" fill="${c1}" stroke="${OL}" stroke-width=".9"/>
          <circle cx="76" cy="88.5" r="3.4" fill="${c2}" stroke="${OL}" stroke-width=".9"/>
        </g>`
      : `<g opacity=".55">
          <line x1="89" y1="92" x2="96" y2="92" stroke="#9C877C" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="91" y1="72" x2="96" y2="72" stroke="#9C877C" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="89" y1="53" x2="96" y2="53" stroke="#9C877C" stroke-width="1.1" stroke-linecap="round"/>
        </g>`;

    const mist = ready
      ? `<g class="mix-mist" aria-hidden="true">
          <circle cx="88" cy="18" r="14" fill="#F6D9E1" opacity=".42"/>
          <circle cx="102" cy="14" r="9" fill="#FFF6DC" opacity=".55"/>
          <path d="M97 8l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#D8B35D"/>
          <path d="M113 21l1.1 2.8 2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8-2.8-1.1 2.8-1.1z" fill="#E8A3B5"/>
          <path d="M23 26l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#D8B35D"/>
          <circle cx="83" cy="17" r="1.4" fill="#D8B35D"/>
          <circle cx="90" cy="23" r="1.2" fill="#E8A3B5"/>
          <circle cx="108" cy="10" r="1.3" fill="#7A2140" opacity=".6"/>
        </g>`
      : '';

    return `<svg class="mix-svg" viewBox="0 0 132 132" aria-hidden="true">
      <defs>
        <clipPath id="ua-mix-clip">
          <path d="M44 43h44c7.2 0 12.5 5.4 12.5 13v42c0 9.4-7 15.5-16.5 15.5H48c-9.5 0-16.5-6.1-16.5-15.5V56c0-7.6 5.3-13 12.5-13z"/>
        </clipPath>
        <linearGradient id="ua-mix-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#F6E1A2"/><stop offset=".42" stop-color="#C9A24A"/><stop offset=".75" stop-color="#EBD082"/><stop offset="1" stop-color="#9A752A"/>
        </linearGradient>
        <linearGradient id="ua-mix-blend" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${c2}"/><stop offset=".5" stop-color="${c1}"/><stop offset="1" stop-color="${c0}"/>
        </linearGradient>
        <radialGradient id="ua-mix-aura" cx="50%" cy="56%" r="48%">
          <stop offset="0" stop-color="${ready ? '#E8A3B5' : '#DFBD69'}" stop-opacity="${ready ? '.36' : '.16'}"/>
          <stop offset="1" stop-color="#FBF4EE" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="66" cy="74" r="56" fill="url(#ua-mix-aura)"/>
      <ellipse cx="66" cy="123.5" rx="34" ry="4.6" fill="#3A2A26" opacity=".15"/>
      ${mist}
      <!-- gold atomizer spray nozzle -->
      <rect x="57.5" y="13" width="17" height="13.5" rx="3.5" fill="url(#ua-mix-gold)" ${S}/>
      <circle cx="71.2" cy="19.5" r="2.2" fill="#3A2A26"/>
      <circle cx="71.2" cy="19.5" r=".9" fill="#FFFDF9"/>
      <rect x="54.5" y="26.5" width="23" height="7" rx="2" fill="url(#ua-mix-gold)" ${S14}/>
      <line x1="60" y1="27.2" x2="60" y2="32.8" stroke="#8C6720" stroke-width="1"/>
      <line x1="66" y1="27.2" x2="66" y2="32.8" stroke="#8C6720" stroke-width="1"/>
      <line x1="72" y1="27.2" x2="72" y2="32.8" stroke="#8C6720" stroke-width="1"/>
      <!-- neck & outer crystal body -->
      <path d="M56 33.5h20v6c14.5 1.2 28.5 7 28.5 18.5v42c0 12.2-8.8 20.5-21 20.5h-35c-12.2 0-21-8.3-21-20.5V58c0-11.5 14-17.3 28.5-18.5z" fill="#FFFDF9" ${S}/>
      <!-- crystal glass cavity & dip tube -->
      <path d="M44 43h44c7.2 0 12.5 5.4 12.5 13v42c0 9.4-7 15.5-16.5 15.5H48c-9.5 0-16.5-6.1-16.5-15.5V56c0-7.6 5.3-13 12.5-13z" fill="#F6EEE8"/>
      <path d="M66 39v66c0 3 2 5 5 6" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      <g clip-path="url(#ua-mix-clip)">${liquid}</g>
      <!-- thick refracted crystal base -->
      <path d="M42 115.5h48" stroke="${n ? tint(c0, 0.3) : '#E8D9CE'}" stroke-width="3.2" stroke-linecap="round" opacity=".65"/>
      <!-- glossy crystal reflections -->
      <path d="M35.5 54v43" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity=".62"/>
      <path d="M96.5 57v34" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".35"/>
      <path d="M42 45.5h15" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      ${label}
    </svg>`;
  }

  /* ---------- 3 gold-foil zodiac medallions (Taurus, Gemini, Libra) ---------- */
  function zodiacMedallion(k) {
    const palettes = [
      { bg1: '#28365A', bg2: '#151E34', glyph: 'M19 20.5c1.8 4.4 5 6.8 9 6.8s7.2-2.4 9-6.8M28 27.3a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4z' },
      { bg1: '#7B2548', bg2: '#421024', glyph: 'M18.5 18.5q9.5 3.6 19 0M18.5 41.5q9.5-3.6 19 0M24 20.4v19.2M32 20.4v19.2' },
      { bg1: '#2A5557', bg2: '#153134', glyph: 'M16.5 39.5h23M16.5 34h6a5.8 5.8 0 1 1 11 0h6' },
    ];
    const p = palettes[k] || palettes[0];
    const id = `ua-zod-${k}`;
    return `<svg class="z-med-svg" viewBox="0 0 56 56" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-bg" cx="35%" cy="28%" r="72%">
          <stop offset="0" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/>
        </radialGradient>
        <linearGradient id="${id}-au" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FCE7AE"/><stop offset=".5" stop-color="#D4AE52"/><stop offset="1" stop-color="#A67E2B"/>
        </linearGradient>
      </defs>
      <circle cx="28" cy="28" r="25.5" fill="url(#${id}-bg)" stroke="url(#${id}-au)" stroke-width="2.2"/>
      <circle cx="28" cy="28" r="21.5" fill="none" stroke="#F6E0A0" stroke-width=".75" stroke-dasharray="2 2.4" opacity=".6"/>
      <circle cx="15" cy="16" r="1" fill="#F8E2A6" opacity=".85"/>
      <circle cx="42" cy="18" r="1.2" fill="#F8E2A6" opacity=".8"/>
      <circle cx="41" cy="40" r=".9" fill="#F8E2A6" opacity=".7"/>
      <path d="${p.glyph}" fill="none" stroke="url(#${id}-au)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  /* ---------- Kholodenko gold-foil metaphorical card back ---------- */
  function makBack(k) {
    const id = `ua-mk-${k || 0}`;
    return `<svg class="mk-back-svg" viewBox="0 0 100 134" aria-hidden="true">
      <defs>
        <linearGradient id="${id}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#27365B"/><stop offset=".55" stop-color="#1A243E"/><stop offset="1" stop-color="#11182C"/>
        </linearGradient>
        <linearGradient id="${id}-au" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8E3A6"/><stop offset=".5" stop-color="#C9A24A"/><stop offset="1" stop-color="#9B7528"/>
        </linearGradient>
      </defs>
      <rect width="100" height="134" fill="url(#${id}-bg)"/>
      <circle cx="50" cy="67" r="34" fill="#324675" opacity=".32"/>
      <rect x="7" y="7" width="86" height="120" rx="7" fill="none" stroke="url(#${id}-au)" stroke-width="1.3"/>
      <rect x="12" y="12" width="76" height="110" rx="4" fill="none" stroke="#DFBD69" stroke-width=".7" opacity=".65"/>
      <!-- corner ornaments -->
      <path d="M12 22a10 10 0 0 0 10-10M88 22a10 10 0 0 1-10-10M12 112a10 10 0 0 1 10 10M88 112a10 10 0 0 0-10 10" fill="none" stroke="#DFBD69" stroke-width="1.1" opacity=".8"/>
      <circle cx="50" cy="24" r="1.6" fill="#F8E3A6"/>
      <circle cx="50" cy="110" r="1.6" fill="#F8E3A6"/>
      <!-- center mystical diamond & moon-heart emblem -->
      <polygon points="50,36 74,67 50,98 26,67" fill="none" stroke="url(#${id}-au)" stroke-width="1.25"/>
      <circle cx="50" cy="67" r="16" fill="#172038" stroke="url(#${id}-au)" stroke-width="1.2"/>
      <path d="M53.5 57.5a10 10 0 1 0 0 19 7.8 7.8 0 1 1 0-19z" fill="url(#${id}-au)"/>
      <path d="M58 63l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#F6D9E1"/>
      <circle cx="24" cy="40" r="1" fill="#F8E3A6" opacity=".65"/>
      <circle cx="76" cy="94" r="1" fill="#F8E3A6" opacity=".65"/>
      <circle cx="76" cy="40" r="1" fill="#F8E3A6" opacity=".5"/>
      <circle cx="24" cy="94" r="1" fill="#F8E3A6" opacity=".5"/>
    </svg>`;
  }

  /* ---------- Vintage cabinet-card brass corners for AI portrait ---------- */
  function aiCorners() {
    return `<svg class="ai-corners" viewBox="0 0 220 293" preserveAspectRatio="none" aria-hidden="true">
      <rect x="6" y="6" width="208" height="281" fill="none" stroke="#8C6F47" stroke-width="1.2" opacity=".55"/>
      <path d="M6 28V6h22M192 6h22v22M6 265v22h22M192 287h22v-22" fill="none" stroke="#6E512E" stroke-width="2.6"/>
      <polygon points="6,6 24,6 6,24" fill="#A68757" opacity=".45"/>
      <polygon points="214,6 196,6 214,24" fill="#A68757" opacity=".45"/>
      <polygon points="6,287 24,287 6,269" fill="#A68757" opacity=".45"/>
      <polygon points="214,287 196,287 214,269" fill="#A68757" opacity=".45"/>
    </svg>`;
  }

  /* ---------- Blurred frosted 18+ chat screenshot graphic ---------- */
  function chatCensor() {
    return `<svg class="msg-censor-svg" viewBox="0 0 180 92" aria-hidden="true">
      <rect width="180" height="92" rx="10" fill="#DCD4CA"/>
      <rect x="10" y="10" width="92" height="16" rx="8" fill="#FFFDF9" opacity=".65"/>
      <rect x="64" y="32" width="106" height="18" rx="9" fill="#C7E8B5" opacity=".7"/>
      <rect x="10" y="56" width="118" height="22" rx="9" fill="#FFFDF9" opacity=".62"/>
      <rect x="18" y="16" width="54" height="4" rx="2" fill="#ACA298" opacity=".6"/>
      <rect x="74" y="39" width="76" height="4" rx="2" fill="#7FA46F" opacity=".55"/>
      <rect x="18" y="65" width="84" height="4" rx="2" fill="#ACA298" opacity=".6"/>
      <rect width="180" height="92" rx="10" fill="#2A1F1D" opacity=".18"/>
      <rect x="62" y="29" width="56" height="30" rx="15" fill="#9A1F38" stroke="#FFFDF9" stroke-width="2"/>
      <text x="90" y="49.5" text-anchor="middle" fill="#FFFDF9" font-family="-apple-system,system-ui,sans-serif" font-size="14" font-weight="800" letter-spacing=".5">18+</text>
    </svg>`;
  }

  /* ---------- Crisp small UI icons ---------- */
  const ICONS = {
    clip: '<path d="M16.8 6.8 9.2 14.4a2.3 2.3 0 0 0 3.3 3.3l8.1-8.1a4.2 4.2 0 0 0-5.9-5.9L6.1 12.3a6 6 0 0 0 8.5 8.5l7.2-7.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    flask: '<path d="M9.5 3h5M10.5 3v4.5L6 15.8A3.6 3.6 0 0 0 9.1 21h5.8a3.6 3.6 0 0 0 3.1-5.2L13.5 7.5V3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.8 14.5h8.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    star: '<path d="M12 2.4 14.5 9l6.6 2.5-6.6 2.5-2.5 6.6-2.5-6.6-6.6-2.5L9.5 9z" fill="currentColor"/>',
    mail: '<rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="m3.8 6.5 8.2 6.3 8.2-6.3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    cards: '<rect x="3" y="5.5" width="10.2" height="14.5" rx="2.2" transform="rotate(-11 8 12.5)" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="10.2" y="4" width="10.2" height="14.5" rx="2.2" transform="rotate(9 15 11.2)" fill="currentColor" opacity=".88"/>',
    spark: '<path d="M10.5 3 12.4 8.2 17.6 10.1 12.4 12 10.5 17.2 8.6 12 3.4 10.1 8.6 8.2z" fill="currentColor"/><path d="M18.2 14.2 19 16.6 21.4 17.4 19 18.2 18.2 20.6 17.4 18.2 15 17.4 17.4 16.6z" fill="currentColor" opacity=".8"/>',
    run: '<path d="M13.5 2.5 6 13h5.5L10.5 21.5 18 11h-5.5z" fill="currentColor"/>',
    pin: '<path d="M12 21s6.2-5.4 6.2-10.6a6.2 6.2 0 1 0-12.4 0C5.8 15.6 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="10.4" r="2.2" fill="currentColor"/>',
    check: '<path d="M5.5 12.5 10 17l8.5-9.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    tgCheck: '<circle cx="12" cy="12" r="10" fill="#2FA4E7"/><path d="M7.6 12.3 10.6 15.3 16.5 9" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
    eye: '<path d="M2.2 12S5.8 6 12 6s9.8 6 9.8 6-3.6 6-9.8 6-9.8-6-9.8-6z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7" fill="currentColor"/>',
    chev: '<path d="m9.5 6.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    sparkleBurst: '<path d="M12 2.5 13.7 7.3 18.5 9 13.7 10.7 12 15.5 10.3 10.7 5.5 9 10.3 7.3z" fill="#D8B35D"/><path d="M19.5 14 20.3 16.2 22.5 17 20.3 17.8 19.5 20 18.7 17.8 16.5 17 18.7 16.2z" fill="#E8A3B5"/><path d="M4.5 14.8 5.2 16.8 7.2 17.5 5.2 18.2 4.5 20.2 3.8 18.2 1.8 17.5 3.8 16.8z" fill="#D8B35D" opacity=".85"/>',
  };

  function icon(name, cls = '') {
    const body = ICONS[name] || '';
    return `<svg class="ui-ic ui-ic-${name}${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  window.UiArt = { flacon, mixerFlask, zodiacMedallion, makBack, aiCorners, chatCensor, icon };
})();
