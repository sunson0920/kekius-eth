// ===== Editable token constants =====
const CONFIG = {
  TOKEN_NAME: "Kekius Maximas",
  TICKER: "KEKIMAS",
  CHAIN: "ethereum",
  CA: "0x99342b88c4fa3b53b4d21ef2fc70480ceaf1b03d",
  PAIR_ADDRESS: "0x55d88893e4a8a2780225f16277231fa946661f0548385b59249a55d21336af32",
  DEX_URL: "https://dexscreener.com/ethereum/0x55d88893e4a8a2780225f16277231fa946661f0548385b59249a55d21336af32",
  DEX_TOKEN_API: "https://api.dexscreener.com/latest/dex/tokens/",   // + CA (used while no pair is known)
  UNISWAP_URL: "https://app.uniswap.org/swap?chain=ethereum&outputCurrency=0x99342b88c4fa3b53b4d21ef2fc70480ceaf1b03d",
  X_URL: "https://x.com/kekimaseth",
  SITE_URL: "kekiusmaximas.fun",
  REFRESH_MS: 30000
};

const isRealCA = /^0x[a-fA-F0-9]{40}$/.test(CONFIG.CA);
const isPair = s => /^0x[a-fA-F0-9]{40,64}$/.test(s || "");
let livePair = isPair(CONFIG.PAIR_ADDRESS) ? CONFIG.PAIR_ADDRESS : "";

const I18N = {
  en: {
    nav1:"Living Arena", nav2:"Carol", nav3:"Gallery", nav4:"Forger", nav5:"Status", nav6:"Legion",
    eyebrow:"ETHEREUM MAINNET · CHRISTMAS MMXXVI",
    tag:"Santa armor on. Controller loaded. The Christmas gladiator of Ethereum.",
    copy:"Copy", copied:"Copied!", copyCA:"Copy CA", buyBtn:"Buy $KEKIMAS", buyShort:"Buy", swapUni:"Swap on Uniswap",
    liveEth:"Live · Ethereum", indexingEth:"CA Live · Ethereum",
    liveLedger:"LIVE HOLIDAY LEDGER", holidayLedger:"IMPERIAL HOLIDAY LEDGER",
    price:"Price USD", mcap:"Market Cap", liq:"Liquidity", vol:"24h Volume", chg:"24h Change", kChain:"Chain", kStatus:"Status",
    arenaTitle:"The Living Arena", arenaSub:"Three moving scenes of the Santa gladiator — click any reel to watch it full screen.", reelCount:"3 MOVING SCENES",
    sc1k:"Scene I · Flight Over Rome", sc1t:"The Sleigh Chariot",
    sc2k:"Scene II · Oath of the Evergreen", sc2t:"Salute Before the Tree",
    sc3k:"Scene III · Fireside Victory", sc3t:"Gaming by the Fire",
    carolTitle:"The Carol of the Arena", carolSub:"Four winter chapters — how a gladiator frog put on the Santa hat and marched into a Roman Christmas.",
    ch1n:"The Santa Gladiator", ch1t:"Bronze Armor, Velvet Cloak", ch1p:"Pepe the Frog, the gladiator of the arena, trades his laurel for a plush crimson Santa hat and a fur-trimmed commander's cloak. Bronze armor polished, controller loaded — Kekius Maximas is ready for the winter games.",
    ch2n:"Born from Cultural Fire", ch2t:"A Legend Born on New Year's Eve", ch2p:"On December 31, 2024, Elon Musk changed his X display name to \"Kekius Maximus\" and adopted the gladiator Pepe image, turning the Roman-armored frog into a global meme. That cultural moment is the inspiration for Kekius Maximas ($KEKIMAS) — a separate Christmas tribute, not the original token.",
    ch3n:"Christmas Eve Over Rome", ch3t:"Snow Falls on the Colosseum", ch3p:"Snow settles on the ancient arches, pine garlands hang between the columns and golden torches burn. High above, the sleigh chariot crosses the Roman sky — and the community turns the arena into the grandest Christmas legend in Rome.",
    ch4n:"Forged on Ethereum", ch4t:"The Winter Legion Gathers", ch4a:"$KEKIMAS is forged for Ethereum mainnet and is now live. The official contract address is ", ch4b:" — always verify the official CA from this site before trading.",
    galTitle:"Gallery of the Colosseum", galSub:"Eight original artworks of the Santa gladiator's Christmas in Rome. Click any piece to view and download it in full size.", artCount:"8 ORIGINAL ARTWORKS",
    art1:"The Sleigh Chariot", art2:"The Colosseum Tree", art3:"Fireside & Gifts", art4:"Night of the Snow Legion",
    art5:"The Feast Hall", art6:"Gifts Under the Pantheon", art7:"Arena Fireworks", art8:"Wishes at the Fountain",
    download:"Download", downloadMp4:"Download MP4", replay:"Replay",
    fgTitle:"Forge Your Legion Card", fgSub:"Carve your name into a Roman Christmas poster, choose your scene and rank, then download it or share it on X.",
    fgHandle:"Gladiator / X Handle", fgScene:"Scene Artwork", fgRank:"Legion Rank", fgLang:"Poster Language",
    fgDownload:"Download Poster (PNG)", fgShare:"Share on X ↗", fgNote:"1080 × 1350 PNG · rendered live in your browser",
    rank0:"Emperor of Snow", rank1:"Santa Centurion", rank2:"Controller Tribune", rank3:"Evergreen Legate",
    pRank:"LEGION RANK", pLegion:"WINTER LEGION", pMember:"MEMBER OF THE",
    ledTitle:"Launch Ledger & Acquire", ledSub:"The official Ethereum contract dossier, the live DexScreener chart, and four steps to join the winter legion.", ethOnly:"ETHEREUM MAINNET",
    cdXmas:"Until Christmas", cdNY:"Until New Year 2027", days:"Days", hours:"Hours", mins:"Minutes", secs:"Seconds",
    dossier:"Contract Dossier", kCA:"Contract Address", kToken:"Token", kTicker:"Ticker", dexLive:"Uniswap",
    statusLive:"Live · Ethereum", statusIndex:"CA Live · Ethereum",
    dossierNote:"Always verify the contract address before trading. Only trust the CA published on this website.",
    pressure:"24h Buy vs Sell Pressure", buys:"Buys", sells:"Sells",
    acqTitle:"Join the Winter Legion",
    st1t:"Prepare Wallet", st1p:"Install MetaMask, Rabby or another Ethereum wallet and keep your recovery phrase safe.",
    st2t:"Fund ETH", st2p:"Buy ETH on an exchange and withdraw it to your wallet on Ethereum mainnet, keeping some for gas.",
    st3t:"Verify Official CA", st3p:"Copy the official $KEKIMAS contract address from this site and paste it into Uniswap.",
    st4t:"Enter Uniswap", st4p:"Swap ETH for $KEKIMAS on Uniswap, add it to your wallet and join the winter legion.",
    finA:"RALLY THE", finB:"SLEIGH.",
    legSub:"Follow Kekius Maximas on X @kekimaseth and watch the live chart on DexScreener.",
    xOfficial:"Official X Channel", followX:"Follow the legion ↗", dexChart:"Live Chart · Ethereum", viewChart:"View the chart ↗",
    disclaimer:"$KEKIMAS is a meme token made for entertainment, with no intrinsic value or financial return. Crypto is volatile — always verify the official contract address and do your own research."
  },
  zh: {
    nav1:"鲜活竞技场", nav2:"颂歌", nav3:"画廊", nav4:"锻造", nav5:"状态", nav6:"军团",
    eyebrow:"以太坊主网 · 圣诞 MMXXVI",
    tag:"穿上圣诞盔甲，手柄已就绪。以太坊的圣诞角斗士。",
    copy:"复制", copied:"已复制！", copyCA:"复制合约", buyBtn:"购买 $KEKIMAS", buyShort:"购买", swapUni:"在 Uniswap 兑换",
    liveEth:"已上线 · 以太坊", indexingEth:"合约已上线 · 以太坊",
    liveLedger:"实时圣诞账册", holidayLedger:"帝国圣诞账册",
    price:"美元价格", mcap:"市值", liq:"流动性", vol:"24小时交易量", chg:"24小时涨跌", kChain:"链", kStatus:"状态",
    arenaTitle:"鲜活竞技场", arenaSub:"圣诞角斗士的三个动态场景——点击任意片段即可全屏观看。", reelCount:"3 个动态场景",
    sc1k:"场景一 · 飞越罗马", sc1t:"雪橇战车",
    sc2k:"场景二 · 常青树之誓", sc2t:"圣诞树前的敬礼",
    sc3k:"场景三 · 炉边胜利", sc3t:"炉火旁的游戏",
    carolTitle:"竞技场颂歌", carolSub:"四个冬日篇章——一只角斗士青蛙如何戴上圣诞帽，走进罗马的圣诞。",
    ch1n:"圣诞角斗士", ch1t:"青铜盔甲，丝绒斗篷", ch1p:"竞技场的角斗士悲伤蛙 Pepe 以月桂换上柔软的深红圣诞帽和毛边统帅斗篷。青铜盔甲擦亮，手柄就绪——Kekius Maximas 已为冬日赛会做好准备。",
    ch2n:"诞生于文化之火", ch2t:"诞生于跨年夜的传奇", ch2p:"2024年12月31日，埃隆·马斯克将自己的 X 显示名称改为“Kekius Maximus”，并换上角斗士 Pepe 形象，使这只身披罗马盔甲的青蛙成为全球迷因。这一文化时刻正是 Kekius Maximas ($KEKIMAS) 的灵感来源——它是独立的圣诞致敬作品，并非原始代币。",
    ch3n:"罗马上空的圣诞夜", ch3t:"大雪落在斗兽场", ch3p:"白雪落在古老的拱门上，松枝花环悬挂在立柱之间，金色火炬燃烧。高空之上，雪橇战车划过罗马的夜空——社区将竞技场化作罗马最盛大的圣诞传奇。",
    ch4n:"铸造于以太坊", ch4t:"冬日军团集结", ch4a:"$KEKIMAS 为以太坊主网而铸造，现已上线。官方合约地址为 ", ch4b:"——交易前请务必通过本网站核实官方合约地址。",
    galTitle:"斗兽场画廊", galSub:"圣诞角斗士罗马圣诞之旅的八幅原创艺术作品。点击任意作品可查看大图并下载。", artCount:"8 幅原创艺术作品",
    art1:"雪橇战车", art2:"斗兽场圣诞树", art3:"炉火与礼物", art4:"雪军团之夜",
    art5:"盛宴大厅", art6:"万神殿下的礼物", art7:"竞技场烟花", art8:"喷泉前的心愿",
    download:"下载", downloadMp4:"下载 MP4", replay:"重播",
    fgTitle:"锻造你的军团卡", fgSub:"将你的名字刻入罗马圣诞海报，选择场景与军衔，然后下载或分享到 X。",
    fgHandle:"角斗士 / X 账号", fgScene:"场景作品", fgRank:"军团军衔", fgLang:"海报语言",
    fgDownload:"下载海报 (PNG)", fgShare:"分享到 X ↗", fgNote:"1080 × 1350 PNG · 在浏览器中实时生成",
    rank0:"雪之皇帝", rank1:"圣诞百夫长", rank2:"手柄保民官", rank3:"常青军团长",
    pRank:"军团军衔", pLegion:"冬日军团", pMember:"军团成员 ·",
    ledTitle:"发行账册与入伍", ledSub:"官方以太坊合约档案、实时 DexScreener 图表，以及加入冬日军团的四个步骤。", ethOnly:"以太坊主网",
    cdXmas:"距离圣诞", cdNY:"距离 2027 新年", days:"天", hours:"时", mins:"分", secs:"秒",
    dossier:"合约档案", kCA:"合约地址", kToken:"代币", kTicker:"代码", dexLive:"Uniswap",
    statusLive:"已上线 · 以太坊", statusIndex:"合约已上线 · 以太坊",
    dossierNote:"交易前请务必核实合约地址，只信任本网站公布的合约地址。",
    pressure:"24小时买卖力量对比", buys:"买入", sells:"卖出",
    acqTitle:"加入冬日军团",
    st1t:"准备钱包", st1p:"安装 MetaMask、Rabby 或其他以太坊钱包，并妥善保管助记词。",
    st2t:"充值 ETH", st2p:"在交易所购买 ETH，并提取到以太坊主网上的钱包，预留部分作为 Gas 费。",
    st3t:"核实官方合约", st3p:"从本网站复制官方 $KEKIMAS 合约地址，并粘贴到 Uniswap。",
    st4t:"进入 Uniswap", st4p:"在 Uniswap 用 ETH 兑换 $KEKIMAS，添加到钱包，加入冬日军团。",
    finA:"集结", finB:"雪橇。",
    legSub:"在 X 上关注 Kekius Maximas：@kekimaseth，并在 DexScreener 查看实时图表。",
    xOfficial:"官方 X 频道", followX:"关注军团 ↗", dexChart:"实时图表 · 以太坊", viewChart:"查看图表 ↗",
    disclaimer:"$KEKIMAS 是为娱乐而创建的迷因代币，没有内在价值或财务回报。加密货币波动剧烈——请务必核实官方合约地址并自行研究。"
  }
};

let lang = "en";
try { lang = localStorage.getItem("kekimas_lang") === "zh" ? "zh" : "en"; } catch (e) {}
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyLang() {
  const d = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (d[k]) el.textContent = d[k];
  });
  document.querySelectorAll('[data-social="x"]').forEach(el => el.textContent = handleOf(CONFIG.X_URL));
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "zh" ? "EN" : "中文";
  updateLiveLabels();
  const c4 = document.querySelector('[data-i18n="ch4p"]');
  if (c4) { c4.textContent = ""; c4.append(d.ch4a); const code = document.createElement("code"); code.className = "inline-ca"; code.setAttribute("data-ca", ""); code.textContent = CONFIG.CA; c4.append(code); c4.append(d.ch4b); }
  buildMarquee();
  updateLightboxCaption();
  updateVideoCaption();
  renderRanks();
  renderPoster();
}
function handleOf(url) { try { const p = new URL(url).pathname.replace(/^\//, ""); return p ? "@" + p : url; } catch (e) { return url; } }

function updateLiveLabels() {
  const d = I18N[lang], live = !!livePair;
  document.querySelectorAll('[data-i18n="liveEth"]').forEach(el => el.textContent = live ? d.liveEth : d.indexingEth);
  document.querySelectorAll('[data-i18n="statusLive"]').forEach(el => el.textContent = live ? d.statusLive : d.statusIndex);
  const lbl = document.getElementById("ledgerLabel");
  if (lbl) lbl.textContent = live ? d.liveLedger : d.holidayLedger;
}

function dexUrl() { return livePair ? "https://dexscreener.com/ethereum/" + livePair : (CONFIG.DEX_URL || "https://dexscreener.com/ethereum/" + CONFIG.CA); }

function setLinks() {
  document.querySelectorAll("[data-uniswap]").forEach(a => a.href = CONFIG.UNISWAP_URL);
  document.querySelectorAll("[data-dex]").forEach(a => a.href = dexUrl());
  document.querySelectorAll("[data-x]").forEach(a => { a.href = CONFIG.X_URL; });
  document.querySelectorAll("[data-ca]").forEach(el => el.textContent = CONFIG.CA);
  syncChart();
}
function syncChart() {
  const f = document.getElementById("chart"), box = document.getElementById("chartFrame");
  if (!f || !box) return;
  if (livePair) {
    const src = "https://dexscreener.com/ethereum/" + livePair + "?embed=1&theme=dark&trades=0&info=0";
    if (f.getAttribute("src") !== src) f.src = src;
    box.hidden = false;
    const dot = document.getElementById("ledgerDot"); if (dot) dot.classList.add("live");
  } else { box.hidden = true; }
  document.querySelectorAll("[data-dex]").forEach(a => a.href = dexUrl());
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

// Live stats: uses the configured pair; if none is known yet, polls the token endpoint until a pair is indexed.
async function loadStats() {
  if (!isRealCA) return;
  try {
    const url = livePair ? "https://api.dexscreener.com/latest/dex/pairs/ethereum/" + livePair : CONFIG.DEX_TOKEN_API + CONFIG.CA;
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("http " + r.status);
    const j = await r.json();
    let pairs = (j.pairs || (j.pair ? [j.pair] : [])).filter(p => p && p.chainId === "ethereum" &&
      p.baseToken && p.baseToken.address && p.baseToken.address.toLowerCase() === CONFIG.CA.toLowerCase());
    if (!pairs.length) return;
    pairs.sort((a, b) => ((b.liquidity && b.liquidity.usd) || 0) - ((a.liquidity && a.liquidity.usd) || 0));
    const p = pairs[0];
    if (!livePair && isPair(p.pairAddress)) { livePair = p.pairAddress; syncChart(); updateLiveLabels(); }
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set("sPrice", fmtUsd(p.priceUsd, true));
    set("sMcap", fmtUsd(p.marketCap ?? p.fdv));
    set("sLiq", fmtUsd(p.liquidity && p.liquidity.usd));
    set("sVol", fmtUsd(p.volume && p.volume.h24));
    const ch = p.priceChange && p.priceChange.h24;
    const chEl = document.getElementById("sChg");
    if (chEl) {
      if (ch == null || !isFinite(Number(ch))) chEl.textContent = "--";
      else { const v = Number(ch); chEl.textContent = (v > 0 ? "+" : "") + v.toFixed(1) + "%"; chEl.classList.toggle("up", v > 0); chEl.classList.toggle("down", v < 0); }
    }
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

// ===== Evergreen & holly wreath around the hero arch =====
function buildWreath() {
  const svg = document.getElementById("wreathSvg"); if (!svg) return;
  const cx = 200, cy = 222, R = 184;
  let html = "";
  html += '<defs><linearGradient id="goldRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e6ad"/><stop offset=".35" stop-color="#c08a3e"/><stop offset=".6" stop-color="#f3d78f"/><stop offset="1" stop-color="#8a5a25"/></linearGradient></defs>';
  html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#0c2417" stroke-width="40"/>';
  html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#17402a" stroke-width="30"/>';
  const N = 72;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const deg = a * 180 / Math.PI;
    for (const [rr, len, tone] of [[R + 17, 32, i % 2 ? "#2a7a48" : "#22683d"], [R - 16, 28, i % 2 ? "#1d5734" : "#246a3e"], [R, 34, i % 3 ? "#1f6138" : "#2c8250"]]) {
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      const rot = deg + (rr > R ? 55 : rr < R ? -55 : 80);
      html += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (len / 2) + '" ry="5.4" fill="' + tone + '" stroke="#0a1f13" stroke-width="0.8" transform="rotate(' + rot.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
  }
  const clusters = [40, 140, 220, 320];
  clusters.forEach((deg, idx) => {
    const a = deg * Math.PI / 180;
    const bx = cx + Math.cos(a) * R, by = cy + Math.sin(a) * R;
    if (idx % 2 === 0) {
      for (let k = 0; k < 3; k++) {
        const la = a + (k - 1) * 0.42;
        const lx = cx + Math.cos(la) * (R + 4), ly = cy + Math.sin(la) * (R + 4);
        html += '<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="18" ry="8.5" fill="#238045" stroke="#0a1f13" stroke-width="1.2" transform="rotate(' + (la * 180 / Math.PI + 90 + (k - 1) * 35).toFixed(1) + ' ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ')"/>';
      }
      [[0, 0], [-9, 7], [9, 7]].forEach(([ox, oy]) => {
        const gx = bx + ox * Math.cos(a + Math.PI / 2), gy = by + ox * Math.sin(a + Math.PI / 2) + oy * 0.3;
        html += '<circle cx="' + gx.toFixed(1) + '" cy="' + gy.toFixed(1) + '" r="5.6" fill="#c8202a" stroke="#6e1014" stroke-width="1"/>';
        html += '<circle cx="' + (gx - 1.8).toFixed(1) + '" cy="' + (gy - 1.9).toFixed(1) + '" r="1.7" fill="#ffb3a8"/>';
      });
    } else {
      html += '<g transform="translate(' + bx.toFixed(1) + ' ' + by.toFixed(1) + ') rotate(' + deg + ')">';
      html += '<path d="M0 0 L-28 -17 Q-37 0 -28 17 Z" fill="#a82026" stroke="#e8c26e" stroke-width="1.2"/>';
      html += '<path d="M0 0 L28 -17 Q37 0 28 17 Z" fill="#c2282e" stroke="#e8c26e" stroke-width="1.2"/>';
      html += '<path d="M-4 4 L-15 38 L-4 31 L2 40 L4 6 Z" fill="#8e1a20"/>';
      html += '<path d="M4 4 L13 38 L6 31 L0 40 L-2 6 Z" fill="#a82026"/>';
      html += '<circle cx="0" cy="0" r="7.5" fill="#c2282e" stroke="#e8c26e" stroke-width="1.8"/>';
      html += '</g>';
    }
  });
  for (let i = 0; i < 18; i++) {
    const deg = i * 20 + 10;
    const a = deg * Math.PI / 180;
    const x = cx + Math.cos(a) * (R + 1), y = cy + Math.sin(a) * (R + 1);
    html += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.8" fill="#e8c26e" stroke="#8a5a25" stroke-width="0.8"/>';
  }
  // golden ring just inside the wreath, outside the arch frame
  html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 34) + '" fill="none" stroke="url(#goldRing)" stroke-width="5"/>';
  svg.innerHTML = html;
}

function initArchTilt() {
  const arch = document.getElementById("heroArch"); if (!arch || reduceMotion) return;
  if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  arch.addEventListener("pointermove", e => {
    const r = arch.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    arch.classList.add("tilting");
    arch.style.transform = "rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 8).toFixed(2) + "deg)";
  });
  arch.addEventListener("pointerleave", () => { arch.classList.remove("tilting"); arch.style.transform = ""; });
}

// ===== Lightweight snowfall =====
function startSnow() {
  const c = document.getElementById("snowCanvas"); if (!c) return;
  if (reduceMotion) return;
  const ctx = c.getContext("2d");
  let w = 0, h = 0, flakes = [], last = 0;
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
    requestAnimationFrame(frame);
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
  requestAnimationFrame(frame);
}

// ===== Video decoder gating =====
// At most 1 background video, 2 (desktop) / 1 (mobile) character clips, and 1 lightbox video play at once.
const VIDS = [];
let lightboxOpen = false;
function ensureSrc(v) { if (!v.getAttribute("src") && v.dataset.src) { v.src = v.dataset.src; v.load(); } }
function safePlay(v) { ensureSrc(v); const p = v.play(); if (p && p.catch) p.catch(() => {}); }
function initVideos() {
  document.querySelectorAll("video[data-video]").forEach(v => {
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    VIDS.push({ el: v, kind: v.dataset.video, ratio: 0 });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { const o = VIDS.find(x => x.el === en.target); if (o) o.ratio = en.isIntersecting ? en.intersectionRatio : 0; });
    gateVideos();
  }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
  VIDS.forEach(o => { if (o.kind !== "lightbox") io.observe(o.el); });
  // preload sources a little before they enter view
  const pre = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { ensureSrc(en.target); pre.unobserve(en.target); } });
  }, { rootMargin: "300px 0px" });
  VIDS.forEach(o => { if (o.kind !== "lightbox") pre.observe(o.el); });
  document.addEventListener("visibilitychange", gateVideos);
  window.addEventListener("resize", gateVideos, { passive: true });
}
function gateVideos() {
  const mobile = window.innerWidth < 760;
  const want = new Set();
  if (!document.hidden && !reduceMotion) {
    if (lightboxOpen) {
      const lv = document.getElementById("vlVideo"); if (lv) want.add(lv);
    } else {
      const bgs = VIDS.filter(o => o.kind === "bg" && o.ratio > 0.05).sort((a, b) => b.ratio - a.ratio);
      if (bgs[0]) want.add(bgs[0].el);
      const maxClips = mobile ? 1 : 2;
      VIDS.filter(o => o.kind === "clip" && o.ratio > 0.2).sort((a, b) => b.ratio - a.ratio).slice(0, maxClips).forEach(o => want.add(o.el));
    }
  }
  VIDS.forEach(o => {
    if (want.has(o.el)) safePlay(o.el);
    else if (!o.el.paused) o.el.pause();
  });
}

// ===== Gallery data + marquee =====
const ART = [
  { src: "assets/art_01_sleigh_chariot.jpg", key: "art1" },
  { src: "assets/art_02_colosseum_tree.jpg", key: "art2" },
  { src: "assets/art_03_fireside_gifts.jpg", key: "art3" },
  { src: "assets/art_04_snow_legion.jpg", key: "art4" },
  { src: "assets/art_05_feast_hall.jpg", key: "art5" },
  { src: "assets/art_06_pantheon_gift.jpg", key: "art6" },
  { src: "assets/art_07_arena_fireworks.jpg", key: "art7" },
  { src: "assets/art_08_trevi_wishes.jpg", key: "art8" }
];
function buildMarquee() {
  const top = document.getElementById("marqueeTop"), bot = document.getElementById("marqueeBottom");
  if (!top || !bot) return;
  const tile = i => '<figure class="mq-tile" data-art="' + i + '" tabindex="0" role="button"><img src="' + ART[i].src + '?v=4" alt="' + I18N[lang][ART[i].key] + '" loading="lazy" decoding="async"><figcaption class="mq-cap">' + I18N[lang][ART[i].key] + '</figcaption></figure>';
  const rowA = [0, 1, 2, 3, 4, 5, 6, 7], rowB = [7, 6, 5, 4, 3, 2, 1, 0];
  const mk = row => '<div class="marquee-track">' + row.map(tile).join("") + row.map(tile).join("") + '</div>';
  top.innerHTML = mk(rowA); bot.innerHTML = mk(rowB);
  document.querySelectorAll(".mq-tile").forEach(t => {
    const i = Number(t.getAttribute("data-art"));
    t.addEventListener("click", () => openLightbox(i));
    t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
  });
}

// ===== Artwork lightbox =====
let artIdx = 0, lastFocus = null;
function updateLightboxCaption() {
  const cap = document.getElementById("lbCap");
  if (cap) cap.textContent = I18N[lang][ART[artIdx].key];
}
function showArt(i) {
  artIdx = (i + ART.length) % ART.length;
  const img = document.getElementById("lbImg");
  img.src = ART[artIdx].src + "?v=4"; img.alt = I18N[lang][ART[artIdx].key];
  const dl = document.getElementById("lbDownload");
  dl.href = ART[artIdx].src; dl.setAttribute("download", ART[artIdx].src.split("/").pop());
  updateLightboxCaption();
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  lightboxOpen = true; gateVideos();
  showArt(i);
  document.getElementById("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
  document.body.style.overflow = "";
  lightboxOpen = false; gateVideos();
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// ===== Video lightbox =====
const REELS = [
  { src: "assets/clip_sleigh_chariot.mp4", poster: "assets/clip_sleigh_chariot_poster.jpg", key: "sc1t" },
  { src: "assets/clip_tree_salute.mp4", poster: "assets/clip_tree_salute_poster.jpg", key: "sc2t" },
  { src: "assets/clip_fireside_game.mp4", poster: "assets/clip_fireside_game_poster.jpg", key: "sc3t" }
];
let reelIdx = 0;
function updateVideoCaption() {
  const cap = document.getElementById("vlCap");
  if (cap) cap.textContent = I18N[lang][REELS[reelIdx].key];
}
function openVideo(i) {
  reelIdx = i; lastFocus = document.activeElement;
  const v = document.getElementById("vlVideo");
  v.poster = REELS[i].poster + "?v=4";
  v.src = REELS[i].src + "?v=4";
  const dl = document.getElementById("vlDownload");
  dl.href = REELS[i].src; dl.setAttribute("download", REELS[i].src.split("/").pop());
  updateVideoCaption();
  document.getElementById("vlbox").hidden = false;
  document.body.style.overflow = "hidden";
  lightboxOpen = true; gateVideos();
  v.muted = true; v.play().catch(() => {});
  document.getElementById("vlClose").focus();
}
function closeVideo() {
  const v = document.getElementById("vlVideo");
  v.pause(); v.removeAttribute("src"); v.load();
  document.getElementById("vlbox").hidden = true;
  document.body.style.overflow = "";
  lightboxOpen = false; gateVideos();
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// ===== Legion Card Forger =====
const SCENES = [0, 1, 2, 3];
const sceneImgs = {};
let fgScene = 0, fgRank = 0, fgLang = "en", posterToken = 0;
const RANKS_ROMAN = ["I", "II", "III", "IV"];

function renderScenes() {
  const box = document.getElementById("fgScenes"); if (!box) return;
  box.innerHTML = SCENES.map(i => '<button type="button" class="fg-scene' + (i === fgScene ? " active" : "") + '" data-scene="' + i + '" role="radio" aria-checked="' + (i === fgScene) + '"><img src="' + ART[i].src + '?v=4" alt="" loading="lazy"></button>').join("");
  box.querySelectorAll(".fg-scene").forEach(b => b.addEventListener("click", () => { fgScene = Number(b.dataset.scene); renderScenes(); renderPoster(); }));
}
function renderRanks() {
  const box = document.getElementById("fgRanks"); if (!box) return;
  box.innerHTML = [0, 1, 2, 3].map(i => '<button type="button" class="chip' + (i === fgRank ? " active" : "") + '" data-rank="' + i + '" role="radio" aria-checked="' + (i === fgRank) + '">' + RANKS_ROMAN[i] + ' · ' + I18N[lang]["rank" + i] + '</button>').join("");
  box.querySelectorAll("[data-rank]").forEach(b => b.addEventListener("click", () => { fgRank = Number(b.dataset.rank); renderRanks(); renderPoster(); }));
  document.querySelectorAll("[data-plang]").forEach(b => b.classList.toggle("active", b.dataset.plang === fgLang));
}
function loadScene(i) {
  if (sceneImgs[i]) return sceneImgs[i];
  sceneImgs[i] = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = ART[i].src + "?v=4"; });
  return sceneImgs[i];
}
function coverDraw(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}
function fitText(ctx, text, maxW, startPx, weight, family) {
  let px = startPx;
  do { ctx.font = weight + " " + px + "px " + family; if (ctx.measureText(text).width <= maxW) break; px -= 2; } while (px > 18);
  return px;
}
function goldGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, "#fff3cf"); g.addColorStop(.4, "#f1d28a"); g.addColorStop(.7, "#c9963f"); g.addColorStop(1, "#f6e2a6");
  return g;
}
async function renderPoster() {
  const c = document.getElementById("posterCanvas"); if (!c) return;
  const token = ++posterToken;
  const [img, logo] = await Promise.all([loadScene(fgScene), loadLogo()]);
  if (token !== posterToken) return;
  try { await document.fonts.load('900 80px Cinzel'); await document.fonts.load('700 40px "Noto Serif SC"'); } catch (e) {}
  if (token !== posterToken) return;
  const ctx = c.getContext("2d");
  const W = 1080, H = 1350;
  const L = fgLang;
  const zh = L === "zh";
  const serif = zh ? '"Noto Serif SC","Cinzel",serif' : '"Cinzel",Georgia,serif';
  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#2c0a0f"); bg.addColorStop(.55, "#1c0609"); bg.addColorStop(1, "#0c1a13");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // outer gold frame
  ctx.lineWidth = 26; ctx.strokeStyle = goldGrad(ctx, 0, H); ctx.strokeRect(13, 13, W - 26, H - 26);
  ctx.lineWidth = 4; ctx.strokeStyle = "#5e1014"; ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.lineWidth = 3; ctx.strokeStyle = "#e8c26e"; ctx.strokeRect(46, 46, W - 92, H - 92);
  // corner diamonds
  [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].forEach(([x, y]) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = "#a82026"; ctx.fillRect(-16, -16, 32, 32); ctx.lineWidth = 3; ctx.strokeStyle = "#f1d28a"; ctx.strokeRect(-16, -16, 32, 32); ctx.restore();
  });
  // header
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#e8c26e"; ctx.font = '700 30px "Cinzel",serif';
  ctx.fillText(zh ? "以太坊 · 圣诞 MMXXVI" : "ETHEREUM · CHRISTMAS MMXXVI", W / 2, 128);
  ctx.font = '900 92px "Cinzel",serif';
  ctx.fillStyle = goldGrad(ctx, 150, 250);
  ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 5;
  ctx.fillText("KEKIUS MAXIMAS", W / 2, 232);
  ctx.shadowOffsetY = 0;
  // divider
  ctx.strokeStyle = "#b9803a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(200, 268); ctx.lineTo(500, 268); ctx.moveTo(580, 268); ctx.lineTo(880, 268); ctx.stroke();
  ctx.save(); ctx.translate(W / 2, 268); ctx.rotate(Math.PI / 4); ctx.fillStyle = "#e8c26e"; ctx.fillRect(-9, -9, 18, 18); ctx.restore();
  // artwork window (arched)
  const ax = 110, ay = 300, aw = W - 220, ah = 640;
  ctx.save();
  ctx.beginPath();
  const r = aw / 2;
  ctx.moveTo(ax, ay + r); ctx.arc(ax + r, ay + r, r, Math.PI, 0); ctx.lineTo(ax + aw, ay + ah); ctx.lineTo(ax, ay + ah); ctx.closePath();
  ctx.clip();
  if (img) coverDraw(ctx, img, ax, ay, aw, ah); else { ctx.fillStyle = "#3a0d13"; ctx.fillRect(ax, ay, aw, ah); }
  const vg = ctx.createLinearGradient(0, ay + ah - 180, 0, ay + ah);
  vg.addColorStop(0, "rgba(20,5,7,0)"); vg.addColorStop(1, "rgba(20,5,7,.75)");
  ctx.fillStyle = vg; ctx.fillRect(ax, ay + ah - 180, aw, 180);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(ax, ay + r); ctx.arc(ax + r, ay + r, r, Math.PI, 0); ctx.lineTo(ax + aw, ay + ah); ctx.lineTo(ax, ay + ah); ctx.closePath();
  ctx.lineWidth = 14; ctx.strokeStyle = goldGrad(ctx, ay, ay + ah); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = "#5a3a12"; ctx.stroke();
  ctx.restore();
  // scene caption on artwork
  ctx.font = '700 30px ' + serif; ctx.fillStyle = "#fbeecf";
  ctx.fillText(I18N[L][ART[fgScene].key], W / 2, ay + ah - 36);
  // name plate
  let handle = (document.getElementById("fgHandle") || {}).value || "";
  handle = handle.trim() || "@gladiator";
  const plateY = 985;
  ctx.fillStyle = "rgba(10,30,20,.85)";
  ctx.fillRect(130, plateY, W - 260, 120);
  ctx.lineWidth = 3; ctx.strokeStyle = "#e8c26e"; ctx.strokeRect(130, plateY, W - 260, 120);
  ctx.fillStyle = "#cdb98f"; ctx.font = '700 24px ' + serif;
  ctx.fillText(I18N[L].pMember + " " + I18N[L].pLegion, W / 2, plateY + 40);
  const px = fitText(ctx, handle, W - 320, 58, "800", '"Cinzel","Noto Serif SC",serif');
  ctx.font = '800 ' + px + 'px "Cinzel","Noto Serif SC",serif';
  ctx.fillStyle = goldGrad(ctx, plateY + 50, plateY + 110);
  ctx.fillText(handle, W / 2, plateY + 100);
  // rank badge
  const rank = RANKS_ROMAN[fgRank] + " · " + I18N[L]["rank" + fgRank];
  ctx.font = '800 36px ' + serif;
  const rw = Math.min(W - 260, ctx.measureText(rank).width + 90);
  const ry = 1140;
  ctx.beginPath();
  ctx.moveTo(W / 2 - rw / 2 + 24, ry); ctx.lineTo(W / 2 + rw / 2 - 24, ry); ctx.lineTo(W / 2 + rw / 2, ry + 36); ctx.lineTo(W / 2 + rw / 2 - 24, ry + 72); ctx.lineTo(W / 2 - rw / 2 + 24, ry + 72); ctx.lineTo(W / 2 - rw / 2, ry + 36); ctx.closePath();
  const rg = ctx.createLinearGradient(0, ry, 0, ry + 72); rg.addColorStop(0, "#c2282e"); rg.addColorStop(1, "#7c1419");
  ctx.fillStyle = rg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#e8c26e"; ctx.stroke();
  ctx.fillStyle = "#fbe8c0"; ctx.fillText(rank, W / 2, ry + 50);
  // footer
  ctx.font = '700 28px "Cinzel",serif'; ctx.fillStyle = "#e8c26e";
  ctx.fillText(CONFIG.SITE_URL.toUpperCase() + "  ·  SPQR", W / 2, 1280);
  // small crest
  if (logo) {
    ctx.save(); ctx.beginPath(); ctx.arc(W / 2, ay - 2, 0.1, 0, 7); ctx.restore();
  }
  c.dataset.ready = "1";
}
let logoPromise = null;
function loadLogo() {
  if (!logoPromise) logoPromise = new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "assets/logo.jpg?v=4"; });
  return logoPromise;
}
function downloadPoster() {
  const c = document.getElementById("posterCanvas"); if (!c) return;
  const name = ((document.getElementById("fgHandle") || {}).value || "gladiator").replace(/[^a-zA-Z0-9_@\u4e00-\u9fff-]/g, "").replace(/^@/, "") || "gladiator";
  c.toBlob(b => {
    if (!b) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "kekius_maximas_legion_" + name + ".png";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, "image/png");
}
function shareUrl() {
  const handle = ((document.getElementById("fgHandle") || {}).value || "").trim();
  const rank = I18N[fgLang]["rank" + fgRank];
  const text = fgLang === "zh"
    ? (handle ? handle + " " : "") + "已加入 Kekius Maximas 冬日军团，军衔：" + rank + "。🎅⚔️ @kekimaseth\nhttps://kekiusmaximas.fun"
    : (handle ? handle + " " : "") + "has joined the Kekius Maximas Winter Legion as " + rank + ". Santa armor on! 🎅⚔️ @kekimaseth\nhttps://kekiusmaximas.fun";
  return "https://x.com/intent/post?text=" + encodeURIComponent(text);
}

// ===== Scroll reveal =====
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(e => io.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  setLinks();
  buildWreath();
  initArchTilt();
  renderScenes();
  applyLang();
  initVideos();
  initReveal();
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
  document.querySelectorAll(".reel").forEach(t => {
    const i = Number(t.getAttribute("data-reel"));
    t.addEventListener("click", () => openVideo(i));
    t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(i); } });
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => showArt(artIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => showArt(artIdx + 1));
  document.getElementById("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
  document.getElementById("vlClose").addEventListener("click", closeVideo);
  document.getElementById("vlbox").addEventListener("click", e => { if (e.target.id === "vlbox") closeVideo(); });
  document.getElementById("vlReplay").addEventListener("click", () => { const v = document.getElementById("vlVideo"); v.currentTime = 0; v.play().catch(() => {}); });
  document.addEventListener("keydown", e => {
    if (!document.getElementById("lightbox").hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showArt(artIdx - 1);
      if (e.key === "ArrowRight") showArt(artIdx + 1);
    } else if (!document.getElementById("vlbox").hidden) {
      if (e.key === "Escape") closeVideo();
    }
  });
  const fh = document.getElementById("fgHandle");
  if (fh) fh.addEventListener("input", () => { renderPoster(); const s = document.getElementById("fgShare"); if (s) s.href = shareUrl(); });
  document.querySelectorAll("[data-plang]").forEach(b => b.addEventListener("click", () => { fgLang = b.dataset.plang; renderRanks(); renderPoster(); const s = document.getElementById("fgShare"); if (s) s.href = shareUrl(); }));
  const fd = document.getElementById("fgDownload"); if (fd) fd.addEventListener("click", downloadPoster);
  const fs = document.getElementById("fgShare"); if (fs) { fs.href = shareUrl(); fs.addEventListener("click", () => { fs.href = shareUrl(); }); }
  tickCountdown();
  setInterval(tickCountdown, 1000);
  loadStats();
  setInterval(loadStats, CONFIG.REFRESH_MS);
  startSnow();
});
