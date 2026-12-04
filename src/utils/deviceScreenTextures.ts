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
 * Generates a high-DPI retina CanvasTexture for the 3D laptop display
 * showing a fully populated Lush business analytics & commerce dashboard.
 */
export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d')!;

  // Base background
  ctx.fillStyle = '#0F0B17';
  ctx.fillRect(0, 0, 1600, 1000);

  // Subtle ambient glow inside screen
  const glow = ctx.createRadialGradient(1200, 220, 40, 1200, 220, 720);
  glow.addColorStop(0, 'rgba(81, 69, 205, 0.24)');
  glow.addColorStop(1, 'rgba(15, 11, 23, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1600, 1000);

  // Top browser/app bar
  ctx.fillStyle = '#171124';
  ctx.fillRect(0, 0, 1600, 68);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 68);
  ctx.lineTo(1600, 68);
  ctx.stroke();

  // macOS traffic lights
  const dots = ['#FF5F56', '#FFBD2E', '#27C93F'];
  dots.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(36 + idx * 24, 34, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL pill
  drawRoundedRect(ctx, 480, 16, 640, 36, 18);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#C4BFFF';
  ctx.font = '500 16px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('studio.lushsoftware.in / commerce-overview', 800, 40);

  // Status pill on top right
  drawRoundedRect(ctx, 1380, 18, 184, 32, 16);
  ctx.fillStyle = 'rgba(39, 201, 63, 0.14)';
  ctx.fill();
  ctx.fillStyle = '#4ADE80';
  ctx.beginPath();
  ctx.arc(1402, 34, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '600 14px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SYSTEMS ONLINE', 1416, 39);

  // Left Sidebar
  ctx.fillStyle = '#140E20';
  ctx.fillRect(0, 68, 250, 932);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.beginPath();
  ctx.moveTo(250, 68);
  ctx.lineTo(250, 1000);
  ctx.stroke();

  // Brand mark in sidebar
  drawRoundedRect(ctx, 28, 96, 38, 38, 10);
  const brandGrad = ctx.createLinearGradient(28, 96, 66, 134);
  brandGrad.addColorStop(0, '#5145CD');
  brandGrad.addColorStop(1, '#F36B21');
  ctx.fillStyle = brandGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('L', 41, 122);
  ctx.font = '700 19px system-ui, -apple-system, sans-serif';
  ctx.fillText('Lush Suite', 78, 121);

  const navItems = [
    { label: 'Overview', active: true },
    { label: 'Storefront UI', active: false },
    { label: 'UPI & Checkout', active: false },
    { label: 'Mobile Builds', active: false },
    { label: 'Analytics', active: false },
    { label: 'Deployments', active: false },
  ];
  navItems.forEach((item, i) => {
    const y = 172 + i * 56;
    if (item.active) {
      drawRoundedRect(ctx, 20, y, 210, 44, 10);
      ctx.fillStyle = 'rgba(81, 69, 205, 0.28)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(141, 132, 240, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = item.active ? '#FFFFFF' : '#8E88A6';
    ctx.font = item.active
      ? '600 16px system-ui, -apple-system, sans-serif'
      : '500 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.label, 42, y + 28);
  });

  // Sidebar bottom deployment card
  drawRoundedRect(ctx, 20, 820, 210, 148, 14);
  ctx.fillStyle = 'rgba(243, 107, 33, 0.1)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(243, 107, 33, 0.35)';
  ctx.stroke();
  ctx.fillStyle = '#FDBA74';
  ctx.font = '700 13px system-ui, -apple-system, sans-serif';
  ctx.fillText('NEXT RELEASE', 36, 852);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('v4.2 Storefront', 36, 882);
  ctx.fillStyle = '#B4AEC8';
  ctx.font = '400 14px system-ui, -apple-system, sans-serif';
  ctx.fillText('Edge CDN + UPI Flow', 36, 908);
  drawRoundedRect(ctx, 36, 928, 178, 8, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  drawRoundedRect(ctx, 36, 928, 146, 8, 4);
  ctx.fillStyle = '#F36B21';
  ctx.fill();

  // Main Header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 32px system-ui, -apple-system, sans-serif';
  ctx.fillText('Commerce & Product Performance', 292, 128);
  ctx.fillStyle = '#9D97B8';
  ctx.font = '400 17px system-ui, -apple-system, sans-serif';
  ctx.fillText('Unified web platform, checkout telemetry, and mobile sync', 292, 160);

  // Header action pill
  drawRoundedRect(ctx, 1370, 104, 186, 46, 10);
  ctx.fillStyle = '#F36B21';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 16px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Deploy Preview', 1463, 133);
  ctx.textAlign = 'left';

  // 4 KPI Cards
  const kpis = [
    { title: 'CONVERSION RATE', value: '4.82%', delta: '+1.4%', accent: '#4ADE80' },
    { title: 'LCP LOAD SPEED', value: '0.94s', delta: 'Core Web Vitals', accent: '#8D84F0' },
    { title: 'UPI CHECKOUTS', value: '99.4%', delta: 'Instant Verify', accent: '#F36B21' },
    { title: 'ACTIVE CHANNELS', value: 'Web + App', delta: 'Synced Live', accent: '#38BDF8' },
  ];
  kpis.forEach((kpi, idx) => {
    const x = 292 + idx * 320;
    const y = 194;
    drawRoundedRect(ctx, x, y, 298, 142, 16);
    ctx.fillStyle = '#181226';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#8E88A6';
    ctx.font = '600 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.title, x + 22, y + 34);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.value, x + 22, y + 82);

    ctx.fillStyle = kpi.accent;
    ctx.font = '600 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(kpi.delta, x + 22, y + 116);
  });

  // Main Chart Card (Left 2/3)
  drawRoundedRect(ctx, 292, 364, 836, 376, 18);
  ctx.fillStyle = '#181226';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefront Revenue & Order Velocity', 324, 412);
  ctx.fillStyle = '#8E88A6';
  ctx.font = '400 15px system-ui, -apple-system, sans-serif';
  ctx.fillText('Last 12 weeks across desktop, mobile web & native app', 324, 440);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let g = 0; g < 4; g++) {
    const gy = 486 + g * 56;
    ctx.beginPath();
    ctx.moveTo(324, gy);
    ctx.lineTo(1096, gy);
    ctx.stroke();
  }

  // Smooth Area Curve
  const pts = [
    [324, 650],
    [410, 622],
    [496, 634],
    [582, 578],
    [668, 592],
    [754, 534],
    [840, 548],
    [926, 496],
    [1012, 512],
    [1096, 466],
  ];

  const areaGrad = ctx.createLinearGradient(0, 460, 0, 680);
  areaGrad.addColorStop(0, 'rgba(81, 69, 205, 0.52)');
  areaGrad.addColorStop(1, 'rgba(81, 69, 205, 0.0)');

  ctx.beginPath();
  ctx.moveTo(pts[0][0], 680);
  pts.forEach(([px, py]) => ctx.lineTo(px, py));
  ctx.lineTo(pts[pts.length - 1][0], 680);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = '#8D84F0';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Orange highlight node on peak
  const peak = pts[pts.length - 1];
  ctx.fillStyle = 'rgba(243, 107, 33, 0.25)';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F36B21';
  ctx.beginPath();
  ctx.arc(peak[0], peak[1], 6, 0, Math.PI * 2);
  ctx.fill();

  // Right Side Panel: Live Architecture Modules
  drawRoundedRect(ctx, 1152, 364, 404, 376, 18);
  ctx.fillStyle = '#181226';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 21px system-ui, -apple-system, sans-serif';
  ctx.fillText('Active Stack Modules', 1180, 412);

  const modules = [
    { name: 'Next.js Edge Storefront', sub: 'SSR + Static Optimization', tag: 'LIVE', color: '#4ADE80' },
    { name: 'Razorpay & UPI Intent', sub: 'Zero-redirect mobile flow', tag: 'ACTIVE', color: '#F36B21' },
    { name: 'iOS & Android Sync API', sub: 'Real-time catalog webhook', tag: 'SYNCED', color: '#8D84F0' },
    { name: 'SEO & Schema Engine', sub: 'JSON-LD + OpenGraph', tag: '100%', color: '#38BDF8' },
  ];
  modules.forEach((m, idx) => {
    const my = 442 + idx * 70;
    drawRoundedRect(ctx, 1180, my, 348, 58, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.name, 1196, my + 24);
    ctx.fillStyle = '#8E88A6';
    ctx.font = '400 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.sub, 1196, my + 44);
    ctx.fillStyle = m.color;
    ctx.font = '700 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(m.tag, 1512, my + 34);
    ctx.textAlign = 'left';
  });

  // Bottom Wide Card: Recent Orders & Builds
  drawRoundedRect(ctx, 292, 766, 1264, 198, 18);
  ctx.fillStyle = '#181226';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('Recent Production Releases & Storefront Activity', 324, 810);

  const rows = [
    ['#LSH-4092', 'Custom Checkout Flow', 'UPI + Card Gateway', 'Completed', '#4ADE80'],
    ['#LSH-4091', 'Mobile Catalog Drawer', 'React Native / Web', 'Deployed', '#8D84F0'],
    ['#LSH-4090', 'Lighthouse Performance', 'LCP 0.94s · CLS 0.01', 'Verified', '#F36B21'],
  ];
  rows.forEach((r, idx) => {
    const ry = 836 + idx * 38;
    ctx.fillStyle = '#C4BFFF';
    ctx.font = '600 14px monospace';
    ctx.fillText(r[0], 324, ry + 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(r[1], 480, ry + 18);
    ctx.fillStyle = '#8E88A6';
    ctx.fillText(r[2], 780, ry + 18);
    ctx.fillStyle = r[4];
    ctx.font = '600 14px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(r[3], 1524, ry + 18);
    ctx.textAlign = 'left';
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates a high-DPI CanvasTexture for the laptop's dark backlit keyboard deck & trackpad.
 */
export function createKeyboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  // Brushed dark aluminum palm rest
  ctx.fillStyle = '#1E1A27';
  ctx.fillRect(0, 0, 1200, 720);

  // Recessed keyboard well
  drawRoundedRect(ctx, 96, 48, 1008, 356, 16);
  ctx.fillStyle = '#100D16';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Key rows
  const rowCounts = [14, 14, 13, 12, 10];
  const rowY = [68, 130, 192, 254, 316];
  const rowH = [48, 52, 52, 52, 54];

  rowCounts.forEach((cols, rIdx) => {
    const startX = 114;
    const totalW = 972;
    const gap = 8;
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

      drawRoundedRect(ctx, curX, rowY[rIdx], kw, rowH[rIdx], 6);
      ctx.fillStyle = '#191522';
      ctx.fill();
      ctx.strokeStyle = 'rgba(141, 132, 240, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      curX += kw + gap;
    }
  });

  // Force Touch glass trackpad
  drawRoundedRect(ctx, 380, 434, 440, 244, 18);
  ctx.fillStyle = '#252031';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a high-DPI retina CanvasTexture for the smartphone OLED display
 * showing a polished mobile commerce & project companion application.
 */
export function createPhoneScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1520;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#120D1C';
  ctx.fillRect(0, 0, 720, 1520);

  // Subtle top glow
  const glow = ctx.createRadialGradient(360, 180, 20, 360, 180, 480);
  glow.addColorStop(0, 'rgba(81, 69, 205, 0.35)');
  glow.addColorStop(1, 'rgba(18, 13, 28, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 720, 1520);

  // Status bar
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('9:41', 56, 68);

  // Dynamic Island pill
  drawRoundedRect(ctx, 250, 36, 220, 52, 26);
  ctx.fillStyle = '#050408';
  ctx.fill();

  // Battery & signal indicators
  drawRoundedRect(ctx, 616, 48, 48, 22, 6);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawRoundedRect(ctx, 620, 52, 36, 14, 3);
  ctx.fillStyle = '#4ADE80';
  ctx.fill();

  // App Header
  ctx.fillStyle = '#C4BFFF';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('LUSH MOBILE', 44, 152);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px system-ui, -apple-system, sans-serif';
  ctx.fillText('Storefront Live', 44, 198);

  // Avatar badge
  drawRoundedRect(ctx, 608, 142, 68, 68, 20);
  const avatarGrad = ctx.createLinearGradient(608, 142, 676, 210);
  avatarGrad.addColorStop(0, '#5145CD');
  avatarGrad.addColorStop(1, '#F36B21');
  ctx.fillStyle = avatarGrad;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 26px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LS', 642, 185);
  ctx.textAlign = 'left';

  // Hero Wallet / Revenue Card
  drawRoundedRect(ctx, 44, 246, 632, 316, 30);
  const cardGrad = ctx.createLinearGradient(44, 246, 676, 562);
  cardGrad.addColorStop(0, '#5145CD');
  cardGrad.addColorStop(0.65, '#33287C');
  cardGrad.addColorStop(1, '#231942');
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('UPI INSTANT CHECKOUT', 80, 302);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 58px system-ui, -apple-system, sans-serif';
  ctx.fillText('99.4% Success', 80, 378);

  // Pill inside card
  drawRoundedRect(ctx, 80, 412, 232, 42, 21);
  ctx.fillStyle = '#F36B21';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Avg. 1.2s Checkout', 196, 439);
  ctx.textAlign = 'left';

  // Mini sparkline inside card
  const mPts = [
    [80, 514],
    [170, 502],
    [260, 510],
    [350, 488],
    [440, 494],
    [530, 466],
    [632, 448],
  ];
  ctx.beginPath();
  mPts.forEach(([mx, my], idx) => {
    if (idx === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  });
  ctx.strokeStyle = '#FDBA74';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Quick Action Tiles
  const actions = [
    { label: 'Orders', sub: '24 New', bg: 'rgba(81, 69, 205, 0.22)' },
    { label: 'Catalog', sub: 'Synced', bg: 'rgba(243, 107, 33, 0.2)' },
    { label: 'Builds', sub: 'v4.2', bg: 'rgba(56, 189, 248, 0.16)' },
  ];
  actions.forEach((a, idx) => {
    const ax = 44 + idx * 218;
    drawRoundedRect(ctx, ax, 594, 196, 126, 22);
    ctx.fillStyle = a.bg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.label, ax + 24, 650);
    ctx.fillStyle = '#C4BFFF';
    ctx.font = '500 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(a.sub, ax + 24, 686);
  });

  // Activity List Header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('Live Mobile Events', 44, 782);

  const items = [
    { title: 'Express UPI Payment', sub: 'Order #4092 · Verified', right: '+₹21,999', color: '#4ADE80' },
    { title: 'App Store & Play Build', sub: 'iOS 18 & Android 15', right: 'Ready', color: '#8D84F0' },
    { title: 'Push Notification Sent', sub: 'Cart Recovery Flow', right: '98% Open', color: '#F36B21' },
    { title: 'Edge Cache Purge', sub: 'Global CDN Refresh', right: '18ms', color: '#38BDF8' },
  ];

  items.forEach((item, idx) => {
    const iy = 816 + idx * 130;
    drawRoundedRect(ctx, 44, iy, 632, 108, 22);
    ctx.fillStyle = '#1B142B';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawRoundedRect(ctx, 68, iy + 24, 60, 60, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(98, iy + 54, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.title, 150, iy + 48);
    ctx.fillStyle = '#9D97B8';
    ctx.font = '400 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(item.sub, 150, iy + 80);

    ctx.fillStyle = item.color;
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(item.right, 650, iy + 62);
    ctx.textAlign = 'left';
  });

  // Bottom Tab Bar
  drawRoundedRect(ctx, 44, 1368, 632, 92, 30);
  ctx.fillStyle = 'rgba(27, 20, 43, 0.96)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.stroke();

  const tabs = ['Home', 'Orders', 'Stats', 'Profile'];
  tabs.forEach((t, idx) => {
    const tx = 122 + idx * 158;
    ctx.fillStyle = idx === 0 ? '#F36B21' : '#8E88A6';
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t, tx, 1422);
  });
  ctx.textAlign = 'left';

  // iOS Home Indicator
  drawRoundedRect(ctx, 250, 1486, 220, 8, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
