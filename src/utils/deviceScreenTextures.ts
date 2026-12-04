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
 * Generates a sharp 2048x1280 retina CanvasTexture for the 3D laptop display
 * showing a fully populated Lush Commerce & Engineering dashboard.
 */
export function createLaptopScreenTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d')!;

  // Deep OLED slate background
  ctx.fillStyle = '#0D0A14';
  ctx.fillRect(0, 0, 2048, 1280);

  // Subtle ambient purple bloom in top-right of UI
  const glow = ctx.createRadialGradient(1620, 240, 40, 1620, 240, 820);
  glow.addColorStop(0, 'rgba(81, 69, 205, 0.22)');
  glow.addColorStop(1, 'rgba(13, 10, 20, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 2048, 1280);

  // Top browser chrome
  ctx.fillStyle = '#141020';
  ctx.fillRect(0, 0, 2048, 84);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 84);
  ctx.lineTo(2048, 84);
  ctx.stroke();

  // macOS traffic lights
  ['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(46 + idx * 30, 42, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // Address bar pill
  drawRoundedRect(ctx, 640, 20, 768, 44, 22);
  ctx.fillStyle = 'rgba(255,255,255,0.055)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#C4BFFF';
  ctx.font = '500 20px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('studio.lushsoftware.in / commerce-suite', 1024, 49);

  // Live indicator pill
  drawRoundedRect(ctx, 1764, 22, 236, 40, 20);
  ctx.fillStyle = 'rgba(39, 201, 63, 0.14)';
  ctx.fill();
  ctx.fillStyle = '#4ADE80';
  ctx.beginPath();
  ctx.arc(1792, 42, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '700 16px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('PRODUCTION LIVE', 1810, 48);

  // Left Sidebar
  ctx.fillStyle = '#120D1C';
  ctx.fillRect(0, 84, 316, 1196);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.beginPath();
  ctx.moveTo(316, 84);
  ctx.lineTo(316, 1280);
  ctx.stroke();

  // Sidebar Brand Mark
  drawRoundedRect(ctx, 36, 122, 46, 46, 12);
  const brandGrad = ctx.createLinearGradient(36, 122, 82, 168);
  brandGrad.addColorStop(0, '#5145CD');
  brandGrad.addColorStop(1, '#F36B21');
  ctx.fillStyle = brandGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('L', 52, 154);
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('Lush Suite', 98, 153);

  const navItems = [
    { label: 'Overview', active: true },
    { label: 'Storefront UI', active: false },
    { label: 'UPI & Checkout', active: false },
    { label: 'Mobile Apps', active: false },
    { label: 'Analytics', active: false },
    { label: 'Deployments', active: false },
  ];
  navItems.forEach((item, i) => {
    const y = 216 + i * 70;
    if (item.active) {
      drawRoundedRect(ctx, 26, y, 264, 54, 12);
      ctx.fillStyle = 'rgba(81, 69, 205, 0.28)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(141, 132, 240, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = item.active ? '#FFFFFF' : '#8E88A6';
    ctx.font = item.active
      ? '600 20px system-ui, -apple-system, sans-serif'
      : '500 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.label, 52, y + 34);
  });

  // Sidebar Release Widget
  drawRoundedRect(ctx, 26, 1044, 264, 192, 18);
  ctx.fillStyle = 'rgba(243, 107, 33, 0.09)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(243, 107, 33, 0.36)';
  ctx.stroke();
  ctx.fillStyle = '#FDBA74';
  ctx.font = '700 15px system-ui, -apple-system, sans-serif';
  ctx.fillText('NEXT RELEASE', 48, 1084);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 23px system-ui, -apple-system, sans-serif';
  ctx.fillText('v4.2 Storefront', 48, 1122);
  ctx.fillStyle = '#B4AEC8';
  ctx.font = '400 17px system-ui, -apple-system, sans-serif';
  ctx.fillText('Edge CDN + UPI Intent', 48, 1154);
  drawRoundedRect(ctx, 48, 1182, 220, 10, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  drawRoundedRect(ctx, 48, 1182, 184, 10, 5);
  ctx.fillStyle = '#F36B21';
  ctx.fill();

  // Main Header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 40px system-ui, -apple-system, sans-serif';
  ctx.fillText('Commerce & Product Performance', 368, 160);
  ctx.fillStyle = '#9D97B8';
  ctx.font = '400 21px system-ui, -apple-system, sans-serif';
  ctx.fillText('Unified web storefront, checkout telemetry, and mobile sync', 368, 198);

  // Header CTA pill
  drawRoundedRect(ctx, 1756, 128, 240, 56, 12);
  ctx.fillStyle = '#F36B21';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Deploy Preview', 1876, 163);
  ctx.textAlign = 'left';

  // 4 KPI Cards
  const kpis = [
    { title: 'CONVERSION RATE', value: '4.82%', delta: '+1.4% this month', accent: '#4ADE80' },
    { title: 'LCP LOAD SPEED', value: '0.94s', delta: 'Core Web Vitals', accent: '#8D84F0' },
    { title: 'UPI CHECKOUTS', value: '99.4%', delta: 'Instant Verify', accent: '#F36B21' },
    { title: 'ACTIVE CHANNELS', value: 'Web + App', delta: 'Synced Live', accent: '#38BDF8' },
  ];
  kpis.forEach((kpi, idx) => {
    const x = 368 + idx * 412;
    const y = 244;
    drawRoundedRect(ctx, x, y, 386, 180, 20);
    ctx.fillStyle = '#161122';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#8E88A6';
    ctx.font = '600 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.title, x + 28, y + 44);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.value, x + 28, y + 104);

    ctx.fillStyle = kpi.accent;
    ctx.font = '600 17px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.delta, x + 28, y + 148);
  });

  // Main Revenue & Order Velocity Card
  drawRoundedRect(ctx, 368, 460, 1080, 480, 22);
  ctx.fillStyle = '#161122';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefront Revenue & Order Velocity', 408, 518);
  ctx.fillStyle = '#8E88A6';
  ctx.font = '400 19px system-ui, -apple-system, sans-serif';
  ctx.fillText('Last 12 weeks across desktop, mobile web & native app', 408, 554);

  // Horizontal grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1.5;
  for (let g = 0; g < 4; g++) {
    const gy = 610 + g * 74;
    ctx.beginPath();
    ctx.moveTo(408, gy);
    ctx.lineTo(1408, gy);
    ctx.stroke();
  }

  // Smooth Area Curve
  const pts = [
    [408, 824],
    [520, 788],
    [630, 804],
    [742, 732],
    [852, 750],
    [964, 676],
    [1074, 694],
    [1186, 624],
    [1296, 646],
    [1408, 586],
  ];

  const areaGrad = ctx.createLinearGradient(0, 580, 0, 868);
  areaGrad.addColorStop(0, 'rgba(81, 69, 205, 0.5)');
  areaGrad.addColorStop(1, 'rgba(81, 69, 205, 0.0)');

  ctx.beginPath();
  ctx.moveTo(pts[0][0], 868);
  pts.forEach(([px, py]) => ctx.lineTo(px, py));
  ctx.lineTo(pts[pts.length - 1][0], 868);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = '#8D84F0';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Orange highlight node on peak
  const peak = pts[pts.length - 1];
  ctx.fillStyle = 'rgba(243, 107, 33, 0.28)';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F36B21';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 8, 0, Math.PI * 2);
  ctx.fill();

  // Right Side Panel: Active Stack Modules
  drawRoundedRect(ctx, 1478, 460, 518, 480, 22);
  ctx.fillStyle = '#161122';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('Active Stack Modules', 1514, 518);

  const modules = [
    { name: 'Next.js Edge Storefront', sub: 'SSR + Static Optimization', tag: 'LIVE', color: '#4ADE80' },
    { name: 'Razorpay & UPI Intent', sub: 'Zero-redirect mobile flow', tag: 'ACTIVE', color: '#F36B21' },
    { name: 'iOS & Android Sync API', sub: 'Real-time catalog webhook', tag: 'SYNCED', color: '#8D84F0' },
    { name: 'SEO & Schema Engine', sub: 'JSON-LD + OpenGraph', tag: '100%', color: '#38BDF8' },
  ];
  modules.forEach((m, idx) => {
    const my = 556 + idx * 90;
    drawRoundedRect(ctx, 1514, my, 446, 74, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 19px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.name, 1534, my + 31);
    ctx.fillStyle = '#8E88A6';
    ctx.font = '400 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.sub, 1534, my + 57);
    ctx.fillStyle = m.color;
    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(m.tag, 1940, my + 43);
    ctx.textAlign = 'left';
  });

  // Bottom Wide Card: Recent Production Releases
  drawRoundedRect(ctx, 368, 974, 1628, 260, 22);
  ctx.fillStyle = '#161122';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 25px system-ui, -apple-system, sans-serif';
  ctx.fillText('Recent Production Releases & Storefront Activity', 408, 1028);

  const rows = [
    ['#LSH-4092', 'Custom Checkout Flow', 'UPI + Card Gateway', 'Completed', '#4ADE80'],
    ['#LSH-4091', 'Mobile Catalog Drawer', 'React Native / Web', 'Deployed', '#8D84F0'],
    ['#LSH-4090', 'Lighthouse Performance', 'LCP 0.94s · CLS 0.01', 'Verified', '#F36B21'],
  ];
  rows.forEach((r, idx) => {
    const ry = 1064 + idx * 50;
    ctx.fillStyle = '#C4BFFF';
    ctx.font = '600 18px monospace';
    ctx.fillText(r[0], 408, ry + 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 19px system-ui, -apple-system, sans-serif';
    ctx.fillText(r[1], 620, ry + 22);
    ctx.fillStyle = '#8E88A6';
    ctx.fillText(r[2], 1020, ry + 22);
    ctx.fillStyle = r[4];
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(r[3], 1956, ry + 22);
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

  // Anodized space-black aluminum deck
  ctx.fillStyle = '#1B1724';
  ctx.fillRect(0, 0, 1600, 960);

  // Speaker grilles left and right of keyboard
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

  // Recessed keyboard well
  drawRoundedRect(ctx, 144, 60, 1312, 464, 18);
  ctx.fillStyle = '#0B0910';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Key rows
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

  // Force Touch glass trackpad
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
 * Generates a sharp 900x1900 retina CanvasTexture for the smartphone OLED display.
 */
export function createPhoneScreenTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1900;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#100B19';
  ctx.fillRect(0, 0, 900, 1900);

  const glow = ctx.createRadialGradient(450, 220, 30, 450, 220, 620);
  glow.addColorStop(0, 'rgba(81, 69, 205, 0.32)');
  glow.addColorStop(1, 'rgba(16, 11, 25, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 900, 1900);

  // Status bar
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('9:41', 70, 84);

  // Dynamic Island pill
  drawRoundedRect(ctx, 312, 44, 276, 66, 33);
  ctx.fillStyle = '#040307';
  ctx.fill();

  // Battery icon
  drawRoundedRect(ctx, 770, 60, 60, 28, 8);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  drawRoundedRect(ctx, 776, 66, 44, 16, 4);
  ctx.fillStyle = '#4ADE80';
  ctx.fill();

  // App Header
  ctx.fillStyle = '#C4BFFF';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('LUSH MOBILE', 56, 190);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 48px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefront Live', 56, 248);

  // Avatar badge
  drawRoundedRect(ctx, 760, 178, 84, 84, 24);
  const avatarGrad = ctx.createLinearGradient(760, 178, 844, 262);
  avatarGrad.addColorStop(0, '#5145CD');
  avatarGrad.addColorStop(1, '#F36B21');
  ctx.fillStyle = avatarGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 32px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LS', 802, 232);
  ctx.textAlign = 'left';

  // Hero UPI Card
  drawRoundedRect(ctx, 56, 308, 788, 396, 36);
  const cardGrad = ctx.createLinearGradient(56, 308, 844, 704);
  cardGrad.addColorStop(0, '#5145CD');
  cardGrad.addColorStop(0.65, '#33287C');
  cardGrad.addColorStop(1, '#21183D');
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('UPI INSTANT CHECKOUT', 100, 378);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 72px system-ui, -apple-system, sans-serif';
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

  // Quick Action Tiles
  const actions = [
    { label: 'Orders', sub: '24 New', bg: 'rgba(81, 69, 205, 0.22)' },
    { label: 'Catalog', sub: 'Synced', bg: 'rgba(243, 107, 33, 0.2)' },
    { label: 'Builds', sub: 'v4.2', bg: 'rgba(56, 189, 248, 0.16)' },
  ];
  actions.forEach((a, idx) => {
    const ax = 56 + idx * 272;
    drawRoundedRect(ctx, ax, 742, 244, 158, 28);
    ctx.fillStyle = a.bg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.label, ax + 30, 812);
    ctx.fillStyle = '#C4BFFF';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.sub, ax + 30, 858);
  });

  // Activity List
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('Live Mobile Events', 56, 976);

  const items = [
    { title: 'Express UPI Payment', sub: 'Order #4092 · Verified', right: '+₹21,999', color: '#4ADE80' },
    { title: 'App Store & Play Build', sub: 'iOS 18 & Android 15', right: 'Ready', color: '#8D84F0' },
    { title: 'Push Notification Sent', sub: 'Cart Recovery Flow', right: '98% Open', color: '#F36B21' },
    { title: 'Edge Cache Purge', sub: 'Global CDN Refresh', right: '18ms', color: '#38BDF8' },
  ];

  items.forEach((item, idx) => {
    const iy = 1020 + idx * 162;
    drawRoundedRect(ctx, 56, iy, 788, 134, 28);
    ctx.fillStyle = '#191228';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawRoundedRect(ctx, 86, iy + 30, 74, 74, 20);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(123, iy + 67, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 27px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.title, 188, iy + 60);
    ctx.fillStyle = '#9D97B8';
    ctx.font = '400 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.sub, 188, iy + 100);

    ctx.fillStyle = item.color;
    ctx.font = '700 27px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(item.right, 812, iy + 78);
    ctx.textAlign = 'left';
  });

  // Bottom Tab Bar
  drawRoundedRect(ctx, 56, 1710, 788, 114, 38);
  ctx.fillStyle = 'rgba(25, 18, 40, 0.96)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.stroke();

  const tabs = ['Home', 'Orders', 'Stats', 'Profile'];
  tabs.forEach((t, idx) => {
    const tx = 154 + idx * 197;
    ctx.fillStyle = idx === 0 ? '#F36B21' : '#8E88A6';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t, tx, 1778);
  });
  ctx.textAlign = 'left';

  // Home Indicator
  drawRoundedRect(ctx, 312, 1858, 276, 10, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, maxAnisotropy);
  return tex;
}
