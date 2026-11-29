/* «Сердце ангела»: декорации серий, нарисованные по реальным кадрам (assets/eps/*.jpg),
   и комнаты Холоденко, из которых она смотрит выпуски. viewBox 360×560, низ — пол сцены. */
(() => {
  'use strict';
  const OL = '#3A2A26';
  const S = `stroke="${OL}" stroke-width="2" stroke-linejoin="round"`;
  const wrap = (inner, bg) => `<svg viewBox="0 0 360 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="360" height="560" fill="${bg}"/>${inner}</svg>`;
  const palm = (x, y, s = 1, c = '#5E9A5A') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-90" stroke="#7A5A3A" stroke-width="6"/>${[-60, -25, 10, 45, 80, 120, 160].map((a) => `<path d="M0 -90q${Math.cos(a * Math.PI / 180) * 40} ${Math.sin(a * Math.PI / 180) * 30 - 20} ${Math.cos(a * Math.PI / 180) * 70} ${Math.sin(a * Math.PI / 180) * 50}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const tree = (x, y, r, c = '#6FA35E') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .6}" cy="${y + r * .3}" r="${r * .7}" fill="${c}"/><circle cx="${x + r * .6}" cy="${y + r * .25}" r="${r * .75}" fill="${c}"/><rect x="${x - 4}" y="${y + r * .6}" width="8" height="${r}" fill="#6B4A2E"/>`;
  const pine = (x, y, h, c = '#3F6B4A') => `<path d="M${x} ${y - h}l${h * .22} ${h * .55}h-${h * .1}l${h * .18} ${h * .45}h-${h * .6}l${h * .18}-${h * .45}h-${h * .1}z" fill="${c}"/><rect x="${x - 3}" y="${y}" width="6" height="14" fill="#5A3E28"/>`;
  const photos = (y, n = 9) => Array.from({ length: n }, (_, i) => {
    const x = 10 + (i % 5) * 70 + (i > 4 ? 30 : 0); const yy = y + (i > 4 ? 46 : 0); const c = ['#D9A58F', '#8DB6D9', '#C98A4B', '#9BBF8A', '#E8A3B5', '#B9B0A8'][i % 6];
    return `<g transform="rotate(${(i * 37) % 11 - 5} ${x + 30} ${yy + 20})"><rect x="${x}" y="${yy}" width="60" height="42" fill="#FFFDF9" ${S} stroke-width="1.4"/><rect x="${x + 4}" y="${yy + 4}" width="52" height="34" fill="${c}"/><circle cx="${x + 30}" cy="${yy + 16}" r="7" fill="#F8D7C4"/><path d="M${x + 18} ${yy + 38}q12-14 24 0z" fill="#3A3438"/></g>`;
  }).join('');

  const SETS = {
    /* Серия 1: сад с белыми диванами и пальмами, потом стол с распечатанными анкетами */
    garden: wrap(`<rect width="360" height="300" fill="#CFE6D6"/>${palm(40, 330, 1.2)}${palm(300, 320, 1.1, '#4E8A55')}${tree(170, 170, 60, '#7FB06A')}
      <path d="M40 120q140-40 280 0l-10 40q-130-34-260 0z" fill="#F4EFE6" stroke="#D8CFC2" stroke-width="2"/>
      <rect y="380" width="360" height="180" fill="#E6DCCC"/><g fill="#FFFDF9" ${S}><rect x="10" y="330" width="150" height="54" rx="10"/><rect x="200" y="330" width="150" height="54" rx="10"/></g>
      <g fill="#EFE6D8">${[30, 80, 220, 270].map((x) => `<rect x="${x}" y="318" width="40" height="22" rx="8" stroke="#D8CFC2"/>`).join('')}</g>`, '#E9F2EA'),
    casting: wrap(`<rect width="360" height="560" fill="#F8F4EE"/><g transform="translate(40 60)">${['#E2661F', '#F4D35E', '#2F5FA8', '#D2283C', '#4E8A55', '#7A2140', '#E8A3B5'].map((c, i) => `<rect x="${(i % 4) * 34}" y="${Math.floor(i / 4) * 70}" width="30" height="64" fill="${c}"/>`).join('')}</g>
      <path d="M250 60h80v260h-80z" fill="#FFFDF9" stroke="#E6DCCC" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M250 ${300 - i * 40}h${30 + i * 8}" stroke="#E6DCCC" stroke-width="2"/>`).join('')}
      <path d="M300 250q10-40 20-20" stroke="#4E8A55" stroke-width="5" fill="none"/><rect x="290" y="250" width="30" height="40" fill="#C98A4B"/>
      <rect y="380" width="360" height="180" fill="#E8DFD2"/>${photos(392)}`, '#F8F4EE'),
    /* Серия 2: парк в 19-м округе — озеро, рукотворная скала, деревянная ограда */
    parklake: wrap(`<rect width="360" height="300" fill="#CFE3EE"/>${tree(60, 140, 60, '#5E9A5A')}${tree(300, 120, 70, '#4E8A55')}${tree(180, 100, 50, '#7FB06A')}
      <path d="M200 260l40-150 30 20 20 130z" fill="#BDB2A2" ${S}/><rect y="250" width="360" height="90" fill="#8FB9A8"/><path d="M0 270q60-8 120 0t120 0 120 0" stroke="#B8D8CC" stroke-width="3" fill="none"/>
      <rect y="340" width="360" height="220" fill="#CFC0A2"/><g stroke="#8A6A4A" stroke-width="7" stroke-linecap="round" fill="none"><path d="M0 352q90-12 180 0t180 0"/><path d="M20 340v40M120 340v40M240 340v40M330 340v40"/></g>
      <rect x="292" y="282" width="40" height="30" fill="#2F6B4A" ${S} stroke-width="1.6"/><path d="M312 312v28" stroke="#2F6B4A" stroke-width="4"/>`, '#E4EFE6'),
    /* Серия 6: Булонский лес — сосны, озеро, белый пластиковый столик со свечами */
    boulogne: wrap(`<rect width="360" height="290" fill="#DCE8F0"/>${[30, 80, 130, 190, 250, 300, 340].map((x, i) => pine(x, 250, 120 + (i % 3) * 30, i % 2 ? '#3F6B4A' : '#4E7A56')).join('')}
      <rect y="250" width="360" height="110" fill="#7FA8B8"/><path d="M0 280q60-6 120 0t120 0 120 0M0 310q60-6 120 0t120 0 120 0" stroke="#A9CBD6" stroke-width="2" fill="none"/>
      <rect y="360" width="360" height="200" fill="#D9CDB5"/><g fill="#FFFDF9" ${S}><ellipse cx="180" cy="372" rx="70" ry="12"/><path d="M130 372l-6 60M230 372l6 60M180 384v50" fill="none" stroke="#FFFDF9" stroke-width="5"/></g>
      <g fill="#F4D35E">${[160, 196].map((x) => `<rect x="${x}" y="340" width="6" height="26" fill="#D2283C"/><path d="M${x + 3} 334q4 4 0 8q-4-4 0-8z"/>`).join('')}</g>`, '#E8EEF2'),
    /* Экстренный выпуск: диван с пледом Hermès, Мона Лиза на мольберте */
    hermes: wrap(`<rect width="360" height="560" fill="#E9E1D3"/><path d="M20 40h320v6H20zM20 300h320v4H20z" fill="#D8CDB8"/>
      <g transform="translate(220 70)"><rect width="100" height="130" fill="#C9A24A" ${S}/><rect x="10" y="10" width="80" height="110" fill="#6E6A48"/><circle cx="50" cy="52" r="16" fill="#D9B48A"/><path d="M28 120q22-50 44 0z" fill="#3A3428"/><path d="M34 46q16-26 32 0" fill="#3A2E22"/></g>
      <path d="M240 200l-10 120M300 200l10 120" stroke="#8A6A4A" stroke-width="5"/>
      <rect y="380" width="360" height="180" fill="#D8C9B0"/><path d="M0 330h360v70H0z" fill="#F3EADC" ${S}/>
      <g transform="translate(10 300)"><rect width="140" height="90" rx="8" fill="#8C2A2E" ${S}/>${[0, 1, 2, 3].map((i) => `<text x="${14 + i * 32}" y="${40 + (i % 2) * 34}" font-family="Georgia,serif" font-weight="700" font-size="28" fill="#E9D9B8">H</text>`).join('')}</g>`, '#E9E1D3'),
    /* Серия 7: парижское кафе — белая скатерть, плетёные стулья, оранжевый пакет */
    cafe: wrap(`<rect width="360" height="560" fill="#E9DCC6"/>${[0, 1, 2, 3].map((i) => `<rect x="${20 + i * 86}" y="40" width="60" height="150" rx="30" fill="#5A4A3A" opacity=".85"/><rect x="${26 + i * 86}" y="46" width="48" height="138" rx="24" fill="#8FA6B4" opacity=".6"/>`).join('')}
      <path d="M0 220h360v14H0z" fill="#CDBB9E"/><rect y="370" width="360" height="190" fill="#B9A88E"/>
      <g ${S} stroke-width="1.6"><ellipse cx="180" cy="366" rx="96" ry="16" fill="#FFFDF9"/><path d="M84 366v40q96 20 192 0v-40" fill="#FFFDF9"/></g>
      <rect x="270" y="380" width="44" height="50" fill="#E2661F" ${S}/><path d="M280 380q12-18 24 0" fill="none" ${S}/><path d="M160 350h14v14h-14z" fill="#F4E7C8" ${S} stroke-width="1.4"/>`, '#E9DCC6'),
    /* Серия 8: Берлин — галерея с чёрно-белыми фото, флаконы парфюмера */
    gallery: wrap(`<rect width="360" height="560" fill="#F2F1EE"/>${[[20, 60], [120, 50], [230, 70], [40, 190], [150, 180], [260, 200]].map(([x, y]) => `<rect x="${x}" y="${y}" width="76" height="96" fill="#FFFFFF" stroke="#1E1A1A" stroke-width="3"/><rect x="${x + 10}" y="${y + 10}" width="56" height="76" fill="#9A9AA0"/><circle cx="${x + 38}" cy="${y + 40}" r="12" fill="#CFCFD4"/>`).join('')}
      <rect y="360" width="360" height="200" fill="#D9D6CF"/><rect x="40" y="320" width="280" height="12" fill="#FFFFFF" stroke="#C9C6BF"/>
      ${[60, 100, 140, 220, 260, 300].map((x, i) => `<rect x="${x}" y="${292 - (i % 2) * 8}" width="18" height="${28 + (i % 2) * 8}" rx="3" fill="#E8F1F6" stroke="#9AA" /><rect x="${x + 5}" y="${284 - (i % 2) * 8}" width="8" height="8" fill="#C9A24A"/>`).join('')}`, '#F2F1EE'),
    /* Серия 9 и «Пора рассказать правду»: белый диван, яркая тропическая картина, Люся */
    living: wrap(`<rect width="360" height="560" fill="#F7F4EF"/><g transform="translate(30 40)"><rect width="300" height="120" fill="#FFFDF9" stroke="#E6DCCC" stroke-width="3"/>
      <path d="M10 110q30-90 70-40t60-50 60 60 80-40v70H10z" fill="#5FB36A"/><circle cx="230" cy="40" r="22" fill="#F4D35E"/><path d="M40 100q20-40 50-10M150 100q30-60 60-20" stroke="#E2661F" stroke-width="8" fill="none"/><path d="M250 110q10-50 40-30" stroke="#D2283C" stroke-width="8" fill="none"/></g>
      <rect y="380" width="360" height="180" fill="#C9AE8C"/><path d="M0 300h360v100H0z" fill="#FFFDF9" ${S}/><path d="M0 300q90-20 180 0t180 0" fill="#FBF8F3" stroke="#E6DCCC" stroke-width="2"/>
      <g transform="translate(250 300)"><rect width="60" height="50" rx="10" fill="#FFFDF9" ${S}/>${[10, 22, 34, 46].map((y) => `<path d="M6 ${y}h48" stroke="#2F5FA8" stroke-width="4"/>`).join('')}</g>`, '#F7F4EF'),
    /* Серия 10: набережная Сены */
    quay: wrap(`<rect width="360" height="300" fill="#DCE6EE"/><path d="M0 220q90-60 180-50t180 30v40H0z" fill="#C8BFAE"/><path d="M40 200h280v16H40z" fill="#B9AE98"/>${[60, 120, 180, 240, 300].map((x) => `<path d="M${x} 216a20 20 0 0 1 40 0" fill="#DCE6EE"/>`).join('')}
      <rect y="240" width="360" height="110" fill="#6E95A8"/><path d="M0 270q60-6 120 0t120 0 120 0M0 300q60-6 120 0t120 0 120 0" stroke="#9FC0CE" stroke-width="2" fill="none"/>
      <rect y="350" width="360" height="210" fill="#D9CCB2"/><path d="M0 350h360v12H0z" fill="#BFAE90"/>`, '#E4EBF0'),
    /* Серия 11: аркада — неоновые автоматы, дорожки боулинга */
    arcade: wrap(`<rect width="360" height="560" fill="#241A2E"/>${[0, 1, 2, 3].map((i) => `<g transform="translate(${16 + i * 86} 60)"><rect width="70" height="240" rx="10" fill="#3A2A4E" stroke="${['#F06BD0', '#5FD3F3', '#F4D35E', '#7CF27C'][i]}" stroke-width="4"/><rect x="10" y="20" width="50" height="60" rx="6" fill="${['#5FD3F3', '#F06BD0', '#7CF27C', '#F4D35E'][i]}" opacity=".7"/><text x="35" y="60" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="15" fill="#241A2E">${['POW', '1UP', 'WIN', '★'][i]}</text><path d="M10 120h50v100H10z" fill="#2A1F38"/>${[0, 1, 2].map((k) => `<circle cx="${22 + k * 13}" cy="${200 - k * 30}" r="5" fill="#FFFDF9"/>`).join('')}</g>`).join('')}
      <rect y="360" width="360" height="200" fill="#5A3E6E"/>${[0, 1, 2].map((i) => `<path d="M${60 + i * 120} 560L${150 + i * 30} 360" stroke="#F06BD0" stroke-width="3" opacity=".6"/>`).join('')}`, '#241A2E'),
    /* Серия 5 и спецвыпуск: тёмный буфет, хрусталь, белый стол */
    dining: wrap(`<rect width="360" height="560" fill="#F1E8DA"/><path d="M180 0v40" stroke="#C9A24A" stroke-width="3"/><g transform="translate(180 60)" fill="#F4E9C8" stroke="#C9A24A" stroke-width="2"><circle r="14"/>${[-40, -20, 20, 40].map((x) => `<circle cx="${x}" cy="10" r="8"/>`).join('')}</g>
      <rect x="20" y="170" width="320" height="140" fill="#5A3022" ${S}/><rect x="30" y="180" width="300" height="50" fill="#7A4A30"/>${[50, 90, 130, 230, 270, 310].map((x) => `<path d="M${x} 170v-26h12v26z" fill="rgba(255,255,255,.6)" stroke="#BFB5A6"/>`).join('')}
      <rect y="380" width="360" height="180" fill="#C9B79C"/><path d="M0 330h360v60H0z" fill="#FFFDF9" ${S}/>`, '#F1E8DA'),
  };

  /* Комнаты Холоденко (по кадрам серий 2, 6, 7, 11). screen — куда «уезжает» видео, в % от сцены. */
  const ROOMS = {
    salon: {
      outfit: 'salon', x: 74, screen: { x: 4, y: 50, w: 50 },
      svg: wrap(`<rect width="360" height="560" fill="#EADFC8"/><path d="M14 30h332v300H14z" fill="none" stroke="#D8C9A8" stroke-width="3"/>
        <g transform="translate(150 40)"><rect width="190" height="240" rx="6" fill="#C9A24A" ${S}/><rect x="14" y="14" width="162" height="212" fill="#7A6A54"/><circle cx="95" cy="70" r="40" fill="#F4E3B0" opacity=".55"/>${[-30, -10, 10, 30].map((x) => `<path d="M${95 + x} 70v26" stroke="#F4E3B0" stroke-width="3"/>`).join('')}</g>
        <path d="M30 230h60v80H30z" fill="#1E1A1A" ${S}/><path d="M36 230q24-30 48 0" fill="#141214"/>
        <rect y="380" width="360" height="180" fill="#E6C77A"/><path d="M0 340h360v80H0z" fill="#D9B65E" ${S}/>
        <g transform="translate(250 340)"><ellipse cx="40" cy="30" rx="56" ry="36" fill="#1E1A1A" ${S}/>${[[20, 22], [52, 18], [36, 42], [64, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#C2283C"/><circle cx="${x}" cy="${y}" r="4" fill="#8C1D2E"/>`).join('')}</g>`, '#EADFC8'),
    },
    polka: {
      outfit: 'polka', x: 74, screen: { x: 4, y: 50, w: 50 },
      svg: wrap(`<rect width="360" height="560" fill="#F4EEE6"/><rect x="200" y="60" width="150" height="230" fill="#7FC8D6" opacity=".85"/><path d="M200 220q40-30 80 0t70 0v70H200z" fill="#BFE6EE"/>
        ${palm(40, 330, .9, '#6FA35E')}<path d="M150 330V120" stroke="#C9A24A" stroke-width="5"/><path d="M110 120h80l-14-60h-52z" fill="#E9D9B8" ${S}/>
        <rect y="380" width="360" height="180" fill="#E6DED2"/><path d="M0 330h360v60H0z" fill="#FFFDF9" stroke="#E6DCCC" stroke-width="2"/>
        <g transform="translate(30 400)" fill="#E2661F">${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i % 3) * 16}" cy="${Math.floor(i / 3) * 14}" r="12"/>`).join('')}</g>
        <g transform="translate(270 360)"><path d="M0 0h30v18q-15 10-30 0z" fill="#FFFDF9" ${S}/><path d="M30 6q10 0 8 10" stroke="${OL}" stroke-width="2" fill="none"/></g>`, '#F4EEE6'),
    },
    cafe: {
      outfit: 'cafe', x: 74, screen: { x: 4, y: 52, w: 48 },
      svg: wrap(`<rect width="360" height="560" fill="#F3E9DC"/>${[0, 1, 2].map((i) => `<rect x="${20 + i * 120}" y="40" width="90" height="140" fill="#E6D8C4" stroke="#C9A24A" stroke-width="2"/>`).join('')}
        <path d="M0 220h360v170H0z" fill="#B0192E" ${S}/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 60 + 30} 230v150" stroke="#8C1424" stroke-width="3"/>`).join('')}
        <rect y="390" width="360" height="170" fill="#E9E1D6"/><path d="M10 360h340v30H10z" fill="#FFFFFF" ${S}/><path d="M30 372h80M180 368h120" stroke="#E6E0D8" stroke-width="2"/>
        <g transform="translate(280 330)"><path d="M0 0h34v22q-17 12-34 0z" fill="#FFFDF9" ${S}/><ellipse cx="17" cy="2" rx="15" ry="4" fill="#8A5A3A"/></g>`, '#F3E9DC'),
    },
    pool: {
      outfit: 'pool', x: 74, screen: { x: 4, y: 50, w: 48 },
      svg: wrap(`<rect width="360" height="300" fill="#BFE0F4"/>${[30, 70, 290, 330].map((x) => `<path d="M${x} 280q-14-90 0-160q14 70 0 160z" fill="#3F6B4A"/>`).join('')}
        <g transform="translate(170 150)" fill="none" stroke="#FFFDF9" stroke-width="5"><path d="M0 130V40q50-50 100 0v90"/><path d="M0 40h100"/></g>
        <rect y="290" width="360" height="270" fill="#E9DCC6"/><rect x="0" y="330" width="360" height="110" fill="#4FB6E0"/><path d="M0 360q40-8 80 0t80 0 80 0 80 0 80 0" stroke="#A8E2F6" stroke-width="3" fill="none"/>
        <g transform="translate(70 350)"><ellipse cx="0" cy="10" rx="34" ry="12" fill="#FFFDF9" ${S}/><path d="M20 6q14-40-6-36q-10 2-4 12" fill="none" stroke="#FFFDF9" stroke-width="9" stroke-linecap="round"/><path d="M12-30l10 4" stroke="#E2661F" stroke-width="5"/></g>`, '#BFE0F4'),
    },
  };

  window.Sets = { SETS, ROOMS };
})();
