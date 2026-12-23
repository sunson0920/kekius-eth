// ===== Editable token constants =====
const CONFIG = {
  TOKEN_NAME: "Kekius Maximas",
  TICKER: "KEKIMAS",
  CHAIN: "ethereum",
  CA: "0xcomingsoon",            // replace with the real contract address at launch
  PAIR_ADDRESS: "",              // replace with the Uniswap pair address at launch to unlock live stats + chart
  DEX_URL: "https://dexscreener.com/ethereum",
  DEX_API: "https://api.dexscreener.com/latest/dex/pairs/ethereum/",   // + PAIR_ADDRESS
  ETHERSCAN_URL: "https://etherscan.io/",
  GMGN_URL: "https://gmgn.ai/eth",
  UNISWAP_URL: "https://app.uniswap.org/swap?chain=ethereum",
  X_URL: "https://x.com/kekimaseth",
  TG_URL: "",                    // set the official Telegram link when announced
  REFRESH_MS: 30000
};

const isRealCA = /^0x[a-fA-F0-9]{40}$/.test(CONFIG.CA);
const isLive = isRealCA && /^0x[a-fA-F0-9]{40}$/.test(CONFIG.PAIR_ADDRESS || "");

const I18N = {
  en: {
    nav1:"Carol", nav2:"Gallery", nav3:"Ledger", nav4:"Acquire", nav5:"Legion",
    eyebrow:"ETHEREUM MAINNET · CHRISTMAS MMXXVI",
    tag:"Santa armor on. Controller loaded. The Christmas gladiator of Ethereum.",
    copy:"Copy", copied:"Copied!", copyCA:"Copy CA", buyBtn:"Buy $KEKIMAS", buyShort:"Buy", swapUni:"Swap on Uniswap",
    kChain:"Chain", kStatus:"Status", kSeason:"Season", prelaunch:"Pre-Launch", live:"Live",
    holidayLedger:"IMPERIAL HOLIDAY LEDGER", liveLedger:"LIVE HOLIDAY LEDGER",
    price:"Price USD", mcap:"Market Cap", liq:"Liquidity", vol:"24h Volume",
    carolTitle:"The Carol of the Arena", carolSub:"Four winter chapters — how a gladiator frog put on the Santa hat and marched into a Roman Christmas.",
    ch1n:"The Santa Gladiator", ch1t:"Armor of Bronze, Hat of Velvet", ch1p:"Pepe the Frog, the gladiator of the arena, trades his laurel for a plush crimson Santa hat and a fur-trimmed commander's cloak. Bronze armor polished, controller loaded — Kekius Maximas is ready for the winter games.",
    ch2n:"Inspired by Kekius Maximus", ch2t:"A Legend Born on New Year's Eve", ch2p:"On December 31, 2024, Elon Musk changed his X display name to \"Kekius Maximus\" and adopted the gladiator Pepe image, turning the Roman-armored frog into a global meme. That cultural moment is the inspiration for Kekius Maximas ($KEKIMAS) — a separate Christmas tribute, not the original token.",
    ch3n:"Christmas Eve in Rome", ch3t:"Snow Falls on the Colosseum", ch3p:"Snow settles on the ancient arches, pine garlands hang between the columns, golden torches burn and a giant evergreen glows at the heart of the Colosseum. The arena becomes the grandest Christmas square in Rome.",
    ch4n:"Forged on Ethereum", ch4t:"The Winter Legion Gathers", ch4p:"$KEKIMAS is forged for Ethereum mainnet. The contract address will be carved here as 0xcomingsoon until launch — always verify the official CA from this site before trading.",
    galTitle:"Christmas in the Colosseum", galSub:"Original artworks of the Santa gladiator. Click any piece to view and download it in full size.", artCount:"4 ORIGINAL ARTWORKS",
    art1:"The Sleigh Chariot", art2:"The Colosseum Tree", art3:"Fireside & Gifts", art4:"Night of the Snow Legion", download:"Download",
    ledTitle:"Contract & Launch Status", ledSub:"The Ethereum contract dossier for $KEKIMAS. Live chart and market data appear here automatically at launch.", ethOnly:"ETHEREUM MAINNET",
    ppKicker:"LAUNCH COUNTDOWN", cdXmas:"Until Christmas", cdNY:"Until New Year 2027",
    days:"Days", hours:"Hours", mins:"Minutes", secs:"Seconds",
    ck1:"Brand, Santa artwork & website forged", ck2:"Ethereum launch prepared", ck3:"Official contract address published here", ck4:"Uniswap liquidity live & DexScreener chart unlocked",
    dossier:"Contract Dossier", kCA:"Contract Address", kToken:"Token", kTicker:"Ticker", dexAtLaunch:"Uniswap (at launch)", dexLive:"Uniswap",
    statusPre:"Pre-Launch / Config Ready", statusLive:"Live on Ethereum",
    dossierNote:"Pre-launch: the contract is shown as 0xcomingsoon. Beware of fake contracts — only trust the CA published on this website.",
    dossierNoteLive:"Always verify the contract address before trading.",
    pressure:"24h Buy vs Sell Pressure", buys:"Buys", sells:"Sells",
    acqTitle:"Join the Winter Legion", acqSub:"Four steps from citizen to Christmas gladiator.",
    st1t:"Prepare Wallet", st1p:"Install MetaMask, Rabby or another Ethereum wallet and keep your recovery phrase safe.",
    st2t:"Fund ETH", st2p:"Buy ETH on an exchange and withdraw it to your wallet on Ethereum mainnet, keeping some for gas.",
    st3t:"Check Official CA", st3p:"Wait for the official $KEKIMAS contract address to replace 0xcomingsoon on this site, then copy it exactly.",
    st3pLive:"Copy the official $KEKIMAS contract address from this site and paste it into Uniswap.",
    st4t:"Enter the Arena", st4p:"Swap ETH for $KEKIMAS on Uniswap, add it to your wallet and join the winter legion.",
    legTitle:"Rally the Sleigh", legSub:"Follow Kekius Maximas on X @kekimaseth, and find the Ethereum records below. Telegram is coming soon.",
    comingSoon:"Coming Soon",
    disclaimer:"$KEKIMAS is a meme token made for entertainment, with no intrinsic value or financial return. Crypto is volatile — always verify the official contract address and do your own research."
  },
  zh: {
    nav1:"颂歌", nav2:"画廊", nav3:"账册", nav4:"入伍", nav5:"军团",
    eyebrow:"以太坊主网 · 圣诞 MMXXVI",
    tag:"穿上圣诞盔甲，手柄已就绪。以太坊的圣诞角斗士。",
    copy:"复制", copied:"已复制！", copyCA:"复制合约", buyBtn:"购买 $KEKIMAS", buyShort:"购买", swapUni:"在 Uniswap 兑换",
    kChain:"链", kStatus:"状态", kSeason:"季节", prelaunch:"待发行", live:"已上线",
    holidayLedger:"帝国圣诞账册", liveLedger:"实时圣诞账册",
    price:"美元价格", mcap:"市值", liq:"流动性", vol:"24小时交易量",
    carolTitle:"竞技场颂歌", carolSub:"四个冬日篇章——一只角斗士青蛙如何戴上圣诞帽，走进罗马的圣诞。",
    ch1n:"圣诞角斗士", ch1t:"青铜盔甲，丝绒帽子", ch1p:"竞技场的角斗士悲伤蛙 Pepe 以月桂换上柔软的深红圣诞帽和毛边统帅斗篷。青铜盔甲擦亮，手柄就绪——Kekius Maximas 已为冬日赛会做好准备。",
    ch2n:"灵感源自 Kekius Maximus", ch2t:"诞生于跨年夜的传奇", ch2p:"2024年12月31日，埃隆·马斯克将自己的 X 显示名称改为“Kekius Maximus”，并换上角斗士 Pepe 形象，使这只身披罗马盔甲的青蛙成为全球迷因。这一文化时刻正是 Kekius Maximas ($KEKIMAS) 的灵感来源——它是独立的圣诞致敬作品，并非原始代币。",
    ch3n:"罗马圣诞夜", ch3t:"大雪落在斗兽场", ch3p:"白雪落在古老的拱门上，松枝花环悬挂在立柱之间，金色火炬燃烧，一棵巨大的常青树在斗兽场中央闪耀。竞技场化作罗马最盛大的圣诞广场。",
    ch4n:"铸造于以太坊", ch4t:"冬日军团集结", ch4p:"$KEKIMAS 为以太坊主网而铸造。发行前合约地址将在此显示为 0xcomingsoon——交易前请务必通过本网站核实官方合约地址。",
    galTitle:"斗兽场里的圣诞", galSub:"圣诞角斗士的原创艺术作品。点击任意作品可查看大图并下载。", artCount:"4 幅原创艺术作品",
    art1:"雪橇战车", art2:"斗兽场圣诞树", art3:"炉火与礼物", art4:"雪军团之夜", download:"下载",
    ledTitle:"合约与发行状态", ledSub:"$KEKIMAS 的以太坊合约档案。发行后实时图表和市场数据将自动显示在这里。", ethOnly:"以太坊主网",
    ppKicker:"发行倒计时", cdXmas:"距圣诞节", cdNY:"距2027年新年",
    days:"天", hours:"小时", mins:"分钟", secs:"秒",
    ck1:"品牌、圣诞艺术与网站已完成", ck2:"以太坊发行已准备就绪", ck3:"官方合约地址将在此公布", ck4:"Uniswap 流动性上线并解锁 DexScreener 图表",
    dossier:"合约档案", kCA:"合约地址", kToken:"代币", kTicker:"代号", dexAtLaunch:"Uniswap（发行时）", dexLive:"Uniswap",
    statusPre:"待发行 / 配置就绪", statusLive:"已在以太坊上线",
    dossierNote:"待发行：合约当前显示为 0xcomingsoon。谨防假合约——请只信任本网站公布的合约地址。",
    dossierNoteLive:"交易前请务必核实合约地址。",
    pressure:"24小时 买卖力量对比", buys:"买入", sells:"卖出",
    acqTitle:"加入冬日军团", acqSub:"从公民到圣诞角斗士的四步。",
    st1t:"准备钱包", st1p:"安装 MetaMask、Rabby 或其他以太坊钱包，并妥善保管助记词。",
    st2t:"充值 ETH", st2p:"在交易所购买 ETH，并提取到以太坊主网上的钱包，预留部分作为 Gas 费。",
    st3t:"核对官方合约", st3p:"等待本网站上的 0xcomingsoon 替换为官方 $KEKIMAS 合约地址，然后准确复制。",
    st3pLive:"从本网站复制官方 $KEKIMAS 合约地址，并粘贴到 Uniswap。",
    st4t:"进入竞技场", st4p:"在 Uniswap 用 ETH 兑换 $KEKIMAS，添加到钱包并加入冬日军团。",
    legTitle:"集结雪橇", legSub:"在 X 上关注 Kekius Maximas：@kekimaseth，并在下方查看以太坊记录。Telegram 即将公布。",
    comingSoon:"即将公布",
    disclaimer:"$KEKIMAS 是为娱乐而创建的迷因代币，没有内在价值，也不提供任何财务回报。加密货币波动剧烈——请务必核实官方合约地址并自行研究。"
  }
};

let lang = "en";
try { lang = localStorage.getItem("kekimas_lang") === "zh" ? "zh" : "en"; } catch (e) {}

function applyLang() {
  const d = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    let k = el.getAttribute("data-i18n");
    if (isLive && d[k + "Live"]) k = k + "Live";
    if (k === "prelaunch" && isLive) k = "live";
    if (d[k]) el.textContent = d[k];
  });
  document.querySelectorAll('[data-social="x"]').forEach(el => el.textContent = CONFIG.X_URL ? handleOf(CONFIG.X_URL) : d.comingSoon);
  document.querySelectorAll('[data-social="tg"]').forEach(el => el.textContent = CONFIG.TG_URL ? handleOf(CONFIG.TG_URL) : d.comingSoon);
  const lbl = document.getElementById("ledgerLabel");
  if (lbl) lbl.textContent = isLive ? d.liveLedger : d.holidayLedger;
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "zh" ? "EN" : "中文";
  updateLightboxCaption();
}
function handleOf(url) { try { const p = new URL(url).pathname.replace(/^\//, ""); return p ? "@" + p : url; } catch (e) { return url; } }

function setLinks() {
  const ca = isRealCA ? CONFIG.CA : "";
  const uni = ca ? CONFIG.UNISWAP_URL + "&outputCurrency=" + ca : CONFIG.UNISWAP_URL;
  const dex = isLive ? "https://dexscreener.com/ethereum/" + CONFIG.PAIR_ADDRESS : (ca ? "https://dexscreener.com/ethereum/" + ca : CONFIG.DEX_URL);
  const eth = ca ? "https://etherscan.io/token/" + ca : CONFIG.ETHERSCAN_URL;
  const gmgn = ca ? "https://gmgn.ai/eth/token/" + ca.toLowerCase() : CONFIG.GMGN_URL;
  const map = { "[data-uniswap]": uni, "[data-dex]": dex, "[data-etherscan]": eth, "[data-gmgn]": gmgn };
  for (const sel in map) document.querySelectorAll(sel).forEach(a => a.href = map[sel]);
  [["[data-x]", CONFIG.X_URL], ["[data-tg]", CONFIG.TG_URL]].forEach(([sel, url]) => {
    document.querySelectorAll(sel).forEach(a => {
      if (url) { a.href = url; a.classList.remove("soon"); a.removeAttribute("aria-disabled"); }
      else { a.removeAttribute("href"); a.removeAttribute("target"); a.classList.add("soon"); a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link"); }
    });
  });
  document.querySelectorAll("[data-ca]").forEach(el => el.textContent = CONFIG.CA);
  if (isLive) {
    const f = document.getElementById("chart");
    f.src = "https://dexscreener.com/ethereum/" + CONFIG.PAIR_ADDRESS + "?embed=1&theme=dark&trades=0&info=0";
    f.hidden = false;
    document.getElementById("prelaunchPanel").hidden = true;
    document.getElementById("pressureBox").hidden = false;
    document.getElementById("ledgerDot").classList.add("live");
  }
}

function toast(msg) {
  const t = document.getElementById("toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1600);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove(); return ok;
  }
}

function fmtUsd(n, small) {
  n = Number(n); if (!isFinite(n)) return "--";
  if (small) return "$" + (n < 0.01 ? n.toPrecision(4) : n.toFixed(4));
  if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
  if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
  return "$" + n.toFixed(2);
}

async function loadStats() {
  if (!isLive) return; // pre-launch: keep "--"
  try {
    const r = await fetch(CONFIG.DEX_API + CONFIG.PAIR_ADDRESS, { cache: "no-store" });
    if (!r.ok) throw new Error("http " + r.status);
    const j = await r.json();
    const p = (j.pairs && j.pairs[0]) || j.pair;
    if (!p) throw new Error("no pair");
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set("sPrice", fmtUsd(p.priceUsd, true));
    set("sMcap", fmtUsd(p.marketCap ?? p.fdv));
    set("sLiq", fmtUsd(p.liquidity && p.liquidity.usd));
    set("sVol", fmtUsd(p.volume && p.volume.h24));
    const t = (p.txns && p.txns.h24) || {};
    const b = Number(t.buys) || 0, s = Number(t.sells) || 0, tot = b + s;
    set("pBuys", t.buys ?? "--"); set("pSells", t.sells ?? "--");
    if (tot > 0) {
      const bp = Math.round(b / tot * 100);
      document.getElementById("pBuy").style.width = bp + "%";
      document.getElementById("pSell").style.width = (100 - bp) + "%";
      set("pRatio", bp + "% / " + (100 - bp) + "%");
    }
  } catch (e) { /* keep graceful "--" fallback */ }
}

// ===== Countdown to Christmas / New Year =====
function tickCountdown() {
  if (isLive) return;
  const now = new Date();
  const xmas = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  let target = xmas, key = "cdXmas";
  if (now >= xmas) { target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0); key = "cdNY"; }
  let s = Math.max(0, Math.floor((target - now) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  const pad = n => String(n).padStart(2, "0");
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("cdD", pad(d)); set("cdH", pad(h)); set("cdM", pad(m)); set("cdS", pad(s));
  const t = document.getElementById("cdTitle");
  if (t && t.getAttribute("data-i18n") !== key) { t.setAttribute("data-i18n", key); t.textContent = I18N[lang][key]; }
}

// ===== Evergreen & holly wreath (SVG, drawn outside the gold ring) =====
function buildWreath() {
  const svg = document.getElementById("wreathSvg"); if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const cx = 200, cy = 200, R = 176;
  let html = "";
  html += '<circle cx="200" cy="200" r="176" fill="none" stroke="#0c2417" stroke-width="34"/>';
  html += '<circle cx="200" cy="200" r="176" fill="none" stroke="#17402a" stroke-width="24"/>';
  const N = 64;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const deg = a * 180 / Math.PI;
    for (const [rr, len, tone] of [[R + 15, 30, i % 2 ? "#236b40" : "#1d5a36"], [R - 14, 26, i % 2 ? "#1a4d2e" : "#21603a"]]) {
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      const rot = deg + (rr > R ? 58 : -58) + 90 - 90;
      html += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (len / 2) + '" ry="5.2" fill="' + tone + '" stroke="#0a1f13" stroke-width="0.8" transform="rotate(' + rot.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
  }
  // holly clusters with golden berries + crimson ribbon bows
  const clusters = [45, 135, 225, 315];
  clusters.forEach((deg, idx) => {
    const a = deg * Math.PI / 180;
    const bx = cx + Math.cos(a) * R, by = cy + Math.sin(a) * R;
    if (idx % 2 === 0) {
      for (let k = 0; k < 3; k++) {
        const la = a + (k - 1) * 0.42;
        const lx = cx + Math.cos(la) * (R + 4), ly = cy + Math.sin(la) * (R + 4);
        html += '<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="17" ry="8" fill="#1f6b3c" stroke="#0a1f13" stroke-width="1.2" transform="rotate(' + (la * 180 / Math.PI + 90 + (k - 1) * 35).toFixed(1) + ' ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ')"/>';
      }
      [[0, 0], [-8, 6], [8, 6]].forEach(([ox, oy]) => {
        const gx = bx + ox * Math.cos(a + Math.PI / 2) , gy = by + oy;
        html += '<circle cx="' + gx.toFixed(1) + '" cy="' + gy.toFixed(1) + '" r="5.2" fill="#e8c26e" stroke="#8a5a25" stroke-width="1"/>';
        html += '<circle cx="' + (gx - 1.6).toFixed(1) + '" cy="' + (gy - 1.8).toFixed(1) + '" r="1.6" fill="#fff3cf"/>';
      });
    } else {
      // crimson bow
      html += '<g transform="translate(' + bx.toFixed(1) + ' ' + by.toFixed(1) + ') rotate(' + deg + ')">';
      html += '<path d="M0 0 L-26 -16 Q-34 0 -26 16 Z" fill="#a82026" stroke="#5e1014" stroke-width="1.2"/>';
      html += '<path d="M0 0 L26 -16 Q34 0 26 16 Z" fill="#c2282e" stroke="#5e1014" stroke-width="1.2"/>';
      html += '<path d="M-4 4 L-14 34 L-4 28 L2 36 L4 6 Z" fill="#8e1a20"/>';
      html += '<path d="M4 4 L12 34 L6 28 L0 36 L-2 6 Z" fill="#a82026"/>';
      html += '<circle cx="0" cy="0" r="7" fill="#c2282e" stroke="#e8c26e" stroke-width="1.5"/>';
      html += '</g>';
    }
  });
  // small golden berries scattered along the ring
  for (let i = 0; i < 16; i++) {
    const deg = i * 22.5 + 11;
    if (clusters.some(c => Math.abs(((deg - c + 540) % 360) - 180) > 160)) continue;
    const a = deg * Math.PI / 180;
    const x = cx + Math.cos(a) * (R + 2), y = cy + Math.sin(a) * (R + 2);
    html += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="#e8c26e" stroke="#8a5a25" stroke-width="0.8"/>';
  }
  svg.innerHTML = html;
}

// ===== Lightweight snowfall =====
function startSnow() {
  const c = document.getElementById("snowCanvas"); if (!c) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = c.getContext("2d");
  let w = 0, h = 0, flakes = [], raf = 0, last = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = w < 700 ? 22 : 45;
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4,
      vy: 18 + Math.random() * 34, vx: -8 + Math.random() * 16, ph: Math.random() * 6.28,
      gold: Math.random() < 0.3
    }));
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) { last = t; return; }
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.ph += dt * 1.2;
      f.y += f.vy * dt; f.x += (f.vx + Math.sin(f.ph) * 10) * dt;
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
      ctx.beginPath();
      ctx.fillStyle = f.gold ? "rgba(240,210,140,.75)" : "rgba(255,250,240,.8)";
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fill();
    }
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });
  raf = requestAnimationFrame(frame);
}

// ===== Gallery lightbox =====
const ART = [
  { src: "assets/art_01_sleigh_chariot.jpg", key: "art1" },
  { src: "assets/art_02_colosseum_tree.jpg", key: "art2" },
  { src: "assets/art_03_fireside_gifts.jpg", key: "art3" },
  { src: "assets/art_04_snow_legion.jpg", key: "art4" }
];
let artIdx = 0, lastFocus = null;
function updateLightboxCaption() {
  const cap = document.getElementById("lbCap");
  if (cap) cap.textContent = I18N[lang][ART[artIdx].key];
}
function showArt(i) {
  artIdx = (i + ART.length) % ART.length;
  const img = document.getElementById("lbImg");
  img.src = ART[artIdx].src; img.alt = I18N[lang][ART[artIdx].key];
  const dl = document.getElementById("lbDownload");
  dl.href = ART[artIdx].src; dl.setAttribute("download", ART[artIdx].src.split("/").pop());
  updateLightboxCaption();
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  showArt(i);
  document.getElementById("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

document.addEventListener("DOMContentLoaded", () => {
  setLinks();
  buildWreath();
  applyLang();
  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("kekimas_lang", lang); } catch (e) {}
    applyLang();
  });
  document.querySelectorAll("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const ok = await copyText(CONFIG.CA);
    if (!ok) return;
    const span = btn.querySelector("[data-i18n]");
    toast(I18N[lang].copied);
    if (span) { span.textContent = I18N[lang].copied; btn.classList.add("ok"); setTimeout(() => { span.textContent = I18N[lang][span.getAttribute("data-i18n")]; btn.classList.remove("ok"); }, 1500); }
  }));
  document.querySelectorAll(".tile").forEach(t => {
    const i = Number(t.getAttribute("data-art"));
    t.addEventListener("click", () => openLightbox(i));
    t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => showArt(artIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => showArt(artIdx + 1));
  document.getElementById("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (document.getElementById("lightbox").hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showArt(artIdx - 1);
    if (e.key === "ArrowRight") showArt(artIdx + 1);
  });
  tickCountdown();
  setInterval(tickCountdown, 1000);
  loadStats();
  setInterval(loadStats, CONFIG.REFRESH_MS);
  startSnow();
});
