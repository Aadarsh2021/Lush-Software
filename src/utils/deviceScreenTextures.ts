import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * Generates a sharp 2048x1280 light-mode editorial website & commerce UI texture
 * for the 3D laptop display so it pops with high contrast against the #17111D hero.
 */
export function createLaptopScreenTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d')!;

  // Clean light editorial canvas (#FAFAFC)
  ctx.fillStyle = '#FAFAFC';
  ctx.fillRect(0, 0, 2048, 1280);

  // Subtle top-right lavender tint
  const bgGlow = ctx.createRadialGradient(1680, 260, 40, 1680, 260, 760);
  bgGlow.addColorStop(0, 'rgba(81, 69, 205, 0.09)');
  bgGlow.addColorStop(1, 'rgba(250, 250, 252, 0)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, 2048, 1280);

  // Browser chrome bar
  ctx.fillStyle = '#F2F2F7';
  ctx.fillRect(0, 0, 2048, 82);
  ctx.strokeStyle = '#E4E3EE';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.lineTo(2048, 82);
  ctx.stroke();

  // Traffic lights
  ['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(46 + idx * 30, 41, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL pill
  drawRoundedRect(ctx, 640, 19, 768, 44, 22);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E4E3EE';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#4B4B5E';
  ctx.font = '500 19px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('lushsoftware.in / commerce-suite', 1024, 48);
  ctx.textAlign = 'left';

  // Live badge on browser right
  drawRoundedRect(ctx, 1782, 22, 214, 38, 19);
  ctx.fillStyle = 'rgba(22, 163, 74, 0.1)';
  ctx.fill();
  ctx.fillStyle = '#16A34A';
  ctx.beginPath();
  ctx.arc(1808, 41, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '700 15px system-ui, -apple-system, sans-serif';
  ctx.fillText('PRODUCTION LIVE', 1826, 46);

  // Website Top Nav inside viewport
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 82, 2048, 108);
  ctx.strokeStyle = '#E8E7EF';
  ctx.beginPath();
  ctx.moveTo(0, 190);
  ctx.lineTo(2048, 190);
  ctx.stroke();

  // Lush Logo inside website
  drawRoundedRect(ctx, 96, 114, 44, 44, 10);
  ctx.fillStyle = '#5145CD';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('L', 110, 145);
  ctx.fillStyle = '#171923';
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('Lush Suite', 156, 145);

  // Nav links
  const navLinks = ['Storefront', 'UPI Checkout', 'Analytics', 'Mobile Apps'];
  navLinks.forEach((link, idx) => {
    ctx.fillStyle = idx === 0 ? '#5145CD' : '#626274';
    ctx.font = '600 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(link, 640 + idx * 190, 144);
  });

  // Nav CTA pill
  drawRoundedRect(ctx, 1742, 111, 210, 50, 25);
  ctx.fillStyle = '#171923';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 19px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Get in touch →', 1847, 143);
  ctx.textAlign = 'left';

  // Editorial Hero Split inside Laptop Screen
  drawRoundedRect(ctx, 96, 254, 240, 38, 19);
  ctx.fillStyle = 'rgba(81, 69, 205, 0.1)';
  ctx.fill();
  ctx.fillStyle = '#5145CD';
  ctx.font = '700 15px system-ui, -apple-system, sans-serif';
  ctx.fillText('DIGITAL COMMERCE PLATFORM', 116, 279);

  ctx.fillStyle = '#171923';
  ctx.font = '800 66px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefronts built', 96, 368);
  ctx.fillStyle = '#5145CD';
  ctx.fillText('for instant scale.', 96, 444);

  ctx.fillStyle = '#626274';
  ctx.font = '400 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('Fast Next.js storefronts, zero-redirect UPI checkout,', 96, 506);
  ctx.fillText('and synced iOS & Android apps engineered in-house.', 96, 540);

  // Hero CTA buttons inside screen
  drawRoundedRect(ctx, 96, 586, 250, 62, 14);
  ctx.fillStyle = '#F36B21';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 21px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Launch Project →', 221, 624);

  drawRoundedRect(ctx, 366, 586, 224, 62, 14);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D7D5E4';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#171923';
  ctx.fillText('View Pricing', 478, 624);
  ctx.textAlign = 'left';

  // Right-side Elevated Analytics Card inside Laptop Screen
  drawRoundedRect(ctx, 1016, 246, 936, 448, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E8E7EF';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#171923';
  ctx.font = '700 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('Live Conversion & Checkout Velocity', 1058, 304);
  ctx.fillStyle = '#626274';
  ctx.font = '400 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Desktop, mobile web & native app telemetry', 1058, 336);

  // Metric badges inside chart card
  drawRoundedRect(ctx, 1660, 272, 126, 52, 14);
  ctx.fillStyle = 'rgba(81, 69, 205, 0.08)';
  ctx.fill();
  ctx.fillStyle = '#5145CD';
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('4.82%', 1723, 306);

  drawRoundedRect(ctx, 1802, 272, 114, 52, 14);
  ctx.fillStyle = 'rgba(243, 107, 33, 0.1)';
  ctx.fill();
  ctx.fillStyle = '#F36B21';
  ctx.fillText('0.94s', 1859, 306);
  ctx.textAlign = 'left';

  // Grid lines
  ctx.strokeStyle = '#EFEFF5';
  ctx.lineWidth = 1.5;
  for (let g = 0; g < 4; g++) {
    const gy = 392 + g * 68;
    ctx.beginPath();
    ctx.moveTo(1058, gy);
    ctx.lineTo(1910, gy);
    ctx.stroke();
  }

  // Smooth Area Curve
  const pts = [
    [1058, 594],
    [1164, 560],
    [1270, 574],
    [1376, 504],
    [1482, 520],
    [1588, 454],
    [1694, 468],
    [1800, 408],
    [1910, 382],
  ];

  const areaGrad = ctx.createLinearGradient(0, 380, 0, 640);
  areaGrad.addColorStop(0, 'rgba(81, 69, 205, 0.22)');
  areaGrad.addColorStop(1, 'rgba(81, 69, 205, 0.0)');

  ctx.beginPath();
  ctx.moveTo(pts[0][0], 640);
  pts.forEach(([px, py]) => ctx.lineTo(px, py));
  ctx.lineTo(pts[pts.length - 1][0], 640);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = '#5145CD';
  ctx.lineWidth = 5;
  ctx.stroke();

  const peak = pts[pts.length - 1];
  ctx.fillStyle = 'rgba(243, 107, 33, 0.22)';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F36B21';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 8, 0, Math.PI * 2);
  ctx.fill();

  // Bottom 3 Clean Service / Package Showcase Cards
  const cards = [
    {
      tag: 'BUSINESS WEBSITES',
      title: 'Fast Responsive Sites',
      price: 'From ₹9,999',
      desc: 'SEO-ready, WhatsApp integrated, 5–7 day delivery.',
      accent: '#5145CD',
    },
    {
      tag: 'E-COMMERCE',
      title: 'UPI-Ready Storefronts',
      price: 'From ₹21,999',
      desc: 'Cart, Razorpay/UPI checkout & admin order panel.',
      accent: '#F36B21',
    },
    {
      tag: 'MOBILE & CUSTOM',
      title: 'Android, iOS & SaaS',
      price: 'From ₹69,999',
      desc: 'Cross-platform mobile apps & scalable APIs.',
      accent: '#5145CD',
    },
  ];

  cards.forEach((c, idx) => {
    const cx = 96 + idx * 630;
    const cy = 758;
    drawRoundedRect(ctx, cx, cy, 596, 444, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = idx === 1 ? '#5145CD' : '#E8E7EF';
    ctx.lineWidth = idx === 1 ? 3 : 2;
    ctx.stroke();

    // Accent bar
    drawRoundedRect(ctx, cx + 36, cy + 38, 52, 8, 4);
    ctx.fillStyle = c.accent;
    ctx.fill();

    ctx.fillStyle = '#626274';
    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(c.tag, cx + 36, cy + 86);

    ctx.fillStyle = '#171923';
    ctx.font = '800 32px system-ui, -apple-system, sans-serif';
    ctx.fillText(c.title, cx + 36, cy + 142);

    ctx.fillStyle = c.accent;
    ctx.font = '800 42px system-ui, -apple-system, sans-serif';
    ctx.fillText(c.price, cx + 36, cy + 218);

    ctx.fillStyle = '#626274';
    ctx.font = '400 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(c.desc, cx + 36, cy + 278);

    // Bottom pill button inside card
    drawRoundedRect(ctx, cx + 36, cy + 338, 524, 64, 14);
    ctx.fillStyle = idx === 1 ? '#5145CD' : '#F4F4F9';
    ctx.fill();
    ctx.fillStyle = idx === 1 ? '#FFFFFF' : '#171923';
    ctx.font = '700 19px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Explore Scope →', cx + 298, cy + 377);
    ctx.textAlign = 'left';
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, maxAnisotropy);
  return tex;
}

/**
 * Generates a high-DPI CanvasTexture for the laptop's dark backlit keyboard deck & Force Touch trackpad.
 */
export function createKeyboardTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 960;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1B1724';
  ctx.fillRect(0, 0, 1600, 960);

  for (let side = 0; side < 2; side++) {
    const gx = side === 0 ? 44 : 1484;
    ctx.fillStyle = '#0D0A12';
    for (let r = 0; r < 34; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.beginPath();
        ctx.arc(gx + c * 12, 86 + r * 12, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawRoundedRect(ctx, 144, 60, 1312, 464, 18);
  ctx.fillStyle = '#0B0910';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const rowCounts = [14, 14, 13, 12, 10];
  const rowY = [84, 166, 248, 330, 412];
  const rowH = [62, 68, 68, 68, 74];

  rowCounts.forEach((cols, rIdx) => {
    const startX = 166;
    const totalW = 1268;
    const gap = 10;
    const baseW = (totalW - gap * (cols - 1)) / cols;
    let curX = startX;

    for (let c = 0; c < cols; c++) {
      let kw = baseW;
      if (rIdx === 4 && c === 4) {
        kw = baseW * 3.4;
      } else if (rIdx === 4 && c > 4) {
        kw = baseW * 0.7;
      }
      if (curX + kw > startX + totalW + 2) break;

      drawRoundedRect(ctx, curX, rowY[rIdx], kw, rowH[rIdx], 8);
      ctx.fillStyle = '#181421';
      ctx.fill();
      ctx.strokeStyle = 'rgba(165, 180, 252, 0.25)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      curX += kw + gap;
    }
  });

  drawRoundedRect(ctx, 510, 566, 580, 340, 24);
  ctx.fillStyle = '#221D2E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, maxAnisotropy);
  return tex;
}

/**
 * Generates a sharp 900x1900 light-mode editorial iOS app texture for the smartphone.
 */
export function createPhoneScreenTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1900;
  const ctx = canvas.getContext('2d')!;

  // Clean light editorial background (#FAFAFC)
  ctx.fillStyle = '#FAFAFC';
  ctx.fillRect(0, 0, 900, 1900);

  // Status bar
  ctx.fillStyle = '#171923';
  ctx.font = '700 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('9:41', 70, 84);

  // Dynamic Island pill
  drawRoundedRect(ctx, 312, 44, 276, 66, 33);
  ctx.fillStyle = '#09090D';
  ctx.fill();

  // Battery icon
  drawRoundedRect(ctx, 770, 60, 60, 28, 8);
  ctx.strokeStyle = '#171923';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  drawRoundedRect(ctx, 776, 66, 44, 16, 4);
  ctx.fillStyle = '#16A34A';
  ctx.fill();

  // App Header
  ctx.fillStyle = '#5145CD';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('LUSH MOBILE', 56, 190);
  ctx.fillStyle = '#171923';
  ctx.font = '800 46px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefront App', 56, 248);

  // Avatar badge
  drawRoundedRect(ctx, 760, 178, 84, 84, 24);
  ctx.fillStyle = '#5145CD';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LS', 802, 232);
  ctx.textAlign = 'left';

  // Rich Purple Hero Card inside light phone UI
  drawRoundedRect(ctx, 56, 308, 788, 396, 36);
  const cardGrad = ctx.createLinearGradient(56, 308, 844, 704);
  cardGrad.addColorStop(0, '#5145CD');
  cardGrad.addColorStop(1, '#2D2268');
  ctx.fillStyle = cardGrad;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('UPI INSTANT CHECKOUT', 100, 378);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 68px system-ui, -apple-system, sans-serif';
  ctx.fillText('99.4% Success', 100, 472);

  drawRoundedRect(ctx, 100, 514, 290, 52, 26);
  ctx.fillStyle = '#F36B21';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Avg. 1.2s Checkout', 245, 548);
  ctx.textAlign = 'left';

  // Mini sparkline
  const mPts = [
    [100, 642],
    [212, 628],
    [325, 636],
    [438, 610],
    [550, 618],
    [662, 582],
    [790, 560],
  ];
  ctx.beginPath();
  mPts.forEach(([mx, my], idx) => {
    if (idx === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  });
  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Quick Action Tiles (White cards with crisp borders)
  const actions = [
    { label: 'Orders', sub: '24 New', dot: '#5145CD' },
    { label: 'Catalog', sub: 'Synced', dot: '#F36B21' },
    { label: 'Builds', sub: 'v4.2', dot: '#16A34A' },
  ];
  actions.forEach((a, idx) => {
    const ax = 56 + idx * 272;
    drawRoundedRect(ctx, ax, 742, 244, 158, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E8E7EF';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#171923';
    ctx.font = '700 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.label, ax + 30, 812);
    ctx.fillStyle = a.dot;
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.sub, ax + 30, 858);
  });

  // Activity List
  ctx.fillStyle = '#171923';
  ctx.font = '700 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('Live Mobile Events', 56, 976);

  const items = [
    { title: 'Express UPI Payment', sub: 'Order #4092 · Verified', right: '+₹21,999', color: '#16A34A' },
    { title: 'App Store & Play Build', sub: 'iOS 18 & Android 15', right: 'Ready', color: '#5145CD' },
    { title: 'Push Notification', sub: 'Cart Recovery Flow', right: '98% Open', color: '#F36B21' },
    { title: 'Edge Cache Purge', sub: 'Global CDN Refresh', right: '18ms', color: '#0284C7' },
  ];

  items.forEach((item, idx) => {
    const iy = 1020 + idx * 162;
    drawRoundedRect(ctx, 56, iy, 788, 134, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E8E7EF';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawRoundedRect(ctx, 86, iy + 30, 74, 74, 20);
    ctx.fillStyle = '#F4F4F9';
    ctx.fill();
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(123, iy + 67, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#171923';
    ctx.font = '700 26px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.title, 188, iy + 60);
    ctx.fillStyle = '#626274';
    ctx.font = '400 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.sub, 188, iy + 100);

    ctx.fillStyle = item.color;
    ctx.font = '700 26px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(item.right, 812, iy + 78);
    ctx.textAlign = 'left';
  });

  // Bottom Tab Bar
  drawRoundedRect(ctx, 56, 1710, 788, 114, 38);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E8E7EF';
  ctx.lineWidth = 2;
  ctx.stroke();

  const tabs = ['Home', 'Orders', 'Stats', 'Profile'];
  tabs.forEach((t, idx) => {
    const tx = 154 + idx * 197;
    ctx.fillStyle = idx === 0 ? '#5145CD' : '#626274';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t, tx, 1778);
  });
  ctx.textAlign = 'left';

  // Home Indicator
  drawRoundedRect(ctx, 312, 1858, 276, 10, 5);
  ctx.fillStyle = '#D1D5DB';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, maxAnisotropy);
  return tex;
}
