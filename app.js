// ===== Editable token constants =====
const CONFIG = {
  TOKEN_NAME: "Kekius Maximas",
  TICKER: "KEKIMAS",
  CHAIN: "ethereum",
  CA: "0x99342b88c4fa3b53b4d21ef2fc70480ceaf1b03d",
  PAIR_ADDRESS: "0x55d88893e4a8a2780225f16277231fa946661f0548385b59249a55d21336af32",
  DEX_URL: "https://dexscreener.com/ethereum/0x55d88893e4a8a2780225f16277231fa946661f0548385b59249a55d21336af32",
  DEX_TOKEN_API: "https://api.dexscreener.com/latest/dex/tokens/",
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
    nav0: "\"Ok\"", nav1: "Arena", nav2: "Story", nav3: "Gallery", nav4: "Ledger", nav5: "Channels",
    tag: "Santa armor on. Controller loaded. The Christmas gladiator of Ethereum.",
    copy: "Copy", copied: "Copied ✓", toastCopied: "CA copied to clipboard!", copyCA: "Copy CA", buyBtn: "Buy $KEKIMAS", buyShort: "Buy", swapUni: "Swap on Uniswap",
    liveEth: "Live · Ethereum", indexingEth: "CA Live · Ethereum",
    liveLedger: "LIVE HOLIDAY LEDGER", holidayLedger: "IMPERIAL HOLIDAY LEDGER",
    price: "Price USD", mcap: "Market Cap", liq: "Liquidity", vol: "24h Volume", chg: "24h Change", kChain: "Chain",
    arenaTitle: "The Living Arena", arenaSub: "Three moving scenes of the Santa gladiator — click any reel to watch it full screen.", reelCount: "3 MOVING SCENES",
    sc1k: "Scene I · Flight Over Rome", sc1t: "The Sleigh Chariot",
    sc2k: "Scene II · Oath of the Evergreen", sc2t: "Salute Before the Tree",
    sc3k: "Scene III · Fireside Victory", sc3t: "Gaming by the Fire",
    carolTitle: "The Carol of the Arena", carolSub: "Four winter chapters — how a gladiator frog put on the Santa hat and marched into a Roman Christmas.",
    ch1n: "The Santa Gladiator", ch1t: "Bronze Armor, Velvet Cloak", ch1p: "Pepe the Frog, the gladiator of the arena, trades his laurel for a plush crimson Santa hat and a fur-trimmed commander's cloak. Bronze armor polished, controller loaded — Kekius Maximas is ready for the winter games.",
    ch2n: "Born from Cultural Fire", ch2t: "A Legend Born on New Year's Eve", ch2p: "On December 31, 2024, Elon Musk changed his X display name to \"Kekius Maximus\" and adopted the gladiator Pepe image, turning the Roman-armored frog into a global meme. That cultural moment is the inspiration for Kekius Maximas ($KEKIMAS) — a separate Christmas tribute, not the original token.",
    ch3n: "Christmas Eve Over Rome", ch3t: "Snow Falls on the Colosseum", ch3p: "Snow settles on the ancient arches, pine garlands hang between the columns and golden torches burn. High above, the sleigh chariot crosses the Roman sky — and the community turns the arena into the grandest Christmas legend in Rome.",
    ch4n: "Minted on Ethereum", ch4t: "The Winter Legion Gathers", ch4a: "$KEKIMAS is minted for Ethereum mainnet and is now live. The official contract address is ", ch4b: " — always verify it on this website before trading.",
    galTitle: "Gallery of the Colosseum", galSub: "Eight original artworks from the Santa gladiator's Roman Christmas. Click any piece to view full size and download.", artCount: "8 ORIGINAL ARTWORKS",
    art1: "The Sleigh Chariot", art2: "Colosseum Christmas Tree", art3: "Fireside & Gifts", art4: "Snow Legion Night",
    art5: "The Feast Hall", art6: "Gifts Under the Pantheon", art7: "Arena Fireworks", art8: "Wishes at the Fountain",
    download: "Download", downloadMp4: "Download MP4", replay: "Replay",
    ledTitle: "Launch Ledger & Acquire", ledSub: "The official Ethereum contract dossier, the live DexScreener chart, and four steps to join the winter legion.", ethOnly: "ETHEREUM MAINNET",
    cdXmas: "Until Christmas", cdNY: "Until New Year 2027", days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    dossier: "Contract Dossier", kCA: "Contract Address", kToken: "Token", kTicker: "Ticker", dexLive: "Uniswap",
    statusLive: "Live · Ethereum", statusIndex: "CA Live · Ethereum",
    dossierNote: "Always verify the contract address before trading. Only trust the CA published on this website.",
    pressure: "24h Buy vs Sell Pressure", buys: "Buys", sells: "Sells",
    acqTitle: "Join the Winter Legion",
    st1t: "Prepare Wallet", st1p: "Install MetaMask, Rabby or another Ethereum wallet and keep your recovery phrase safe.",
    st2t: "Fund ETH", st2p: "Buy ETH on an exchange and withdraw it to your wallet on Ethereum mainnet, keeping some for gas.",
    st3t: "Verify Official CA", st3p: "Copy the official $KEKIMAS contract address from this site and paste it into Uniswap.",
    st4t: "Enter Uniswap", st4p: "Swap ETH for $KEKIMAS on Uniswap, add it to your wallet and join the winter legion.",
    finA: "RALLY THE", finB: "SLEIGH.",
    legSub: "Follow Kekius Maximas on X @kekimaseth and watch the live chart on DexScreener.",
    xOfficial: "Official X Channel", followX: "Follow the legion ↗", dexChart: "Live Chart · Ethereum", viewChart: "View the chart ↗",
    elonBadge: "DEC 23, 2026 · 1:07 PM ET", elonTitle: "The \"Ok\" Moment",
    elonSub: "When @giuseppe_maxims asked Elon Musk to bring back his Kekius Maximus persona, Elon replied \"Ok.\" — an independent tribute moment, unaffiliated with Elon Musk.",
    elonReplied: "replied", elonTime: "Dec 23, 2026 · 1:07 PM ET", viewOnX: "View on X",
    elonNote: "$KEKIMAS is an independent Christmas-themed tribute meme token and is not affiliated with, endorsed by, or created by Elon Musk.",
    evOkLabel: "Elon × Kekius Maximas · The Nod", evThroneLabel: "Fireside Co-Op", evSleighLabel: "Sleigh Over Rome",
    evStillsHint: "Artworks · click to view & download",
    art9: "The \"Ok\" Nod", art10: "Fireside Co-Op", art11: "Sleigh Over Rome",
    disclaimer: "$KEKIMAS is a meme token made for entertainment, with no intrinsic value or financial return. Crypto is volatile — always verify the official contract address and do your own research."
  },
  zh: {
    nav0: "\"Ok\"", nav1: "竞技场", nav2: "故事", nav3: "画廊", nav4: "账册", nav5: "频道",
    tag: "穿上圣诞盔甲，手柄已就绪。以太坊的圣诞角斗士。",
    copy: "复制", copied: "已复制 ✓", toastCopied: "已复制官方合约地址！", copyCA: "复制合约", buyBtn: "购买 $KEKIMAS", buyShort: "购买", swapUni: "在 Uniswap 兑换",
    liveEth: "已上线 · 以太坊", indexingEth: "合约已上线 · 以太坊",
    liveLedger: "实时圣诞账册", holidayLedger: "帝国圣诞账册",
    price: "美元价格", mcap: "市值", liq: "流动性", vol: "24小时交易量", chg: "24小时涨跌", kChain: "链",
    arenaTitle: "鲜活竞技场", arenaSub: "圣诞角斗士的三个动态场景——点击任意片段即可全屏观看。", reelCount: "3 个动态场景",
    sc1k: "场景一 · 飞越罗马", sc1t: "雪橇战车",
    sc2k: "场景二 · 常青树之誓", sc2t: "圣诞树前的敬礼",
    sc3k: "场景三 · 炉边胜利", sc3t: "炉火旁的游戏",
    carolTitle: "竞技场颂歌", carolSub: "四个冬日篇章——一只角斗士青蛙如何戴上圣诞帽，走进罗马的圣诞。",
    ch1n: "圣诞角斗士", ch1t: "青铜盔甲，丝绒斗篷", ch1p: "竞技场的角斗士悲伤蛙 Pepe 以月桂换上柔软的深红圣诞帽和毛边统帅斗篷。青铜盔甲擦亮，手柄就绪——Kekius Maximas 已为冬日赛会做好准备。",
    ch2n: "诞生于文化之火", ch2t: "诞生于跨年夜的传奇", ch2p: "2024年12月31日，埃隆·马斯克将自己的 X 显示名称改为“Kekius Maximus”，并换上角斗士 Pepe 形象，使这只身披罗马盔甲的青蛙成为全球迷因。这一文化时刻正是 Kekius Maximas ($KEKIMAS) 的灵感来源——它是独立的圣诞致敬作品，并非原始代币。",
    ch3n: "罗马上空的圣诞夜", ch3t: "大雪落在斗兽场", ch3p: "白雪落在古老的拱门上，松枝花环悬挂在立柱之间，金色火炬燃烧。高空之上，雪橇战车划过罗马的夜空——社区将竞技场化作罗马最盛大的圣诞传奇。",
    ch4n: "铸造于以太坊", ch4t: "冬日军团集结", ch4a: "$KEKIMAS 为以太坊主网而铸造，现已上线。官方合约地址为 ", ch4b: "——交易前请务必通过本网站核实官方合约地址。",
    galTitle: "斗兽场画廊", galSub: "圣诞角斗士罗马圣诞之旅的八幅原创艺术作品。点击任意作品可查看大图并下载。", artCount: "8 幅原创艺术作品",
    art1: "雪橇战车", art2: "斗兽场圣诞树", art3: "炉火与礼物", art4: "雪军团之夜",
    art5: "盛宴大厅", art6: "万神殿下的礼物", art7: "竞技场烟花", art8: "喷泉前的心愿",
    download: "下载", downloadMp4: "下载 MP4", replay: "重播",
    ledTitle: "发行账册与入伍", ledSub: "官方以太坊合约档案、实时 DexScreener 图表，以及加入冬日军团的四个步骤。", ethOnly: "以太坊主网",
    cdXmas: "距离圣诞", cdNY: "距离 2027 新年", days: "天", hours: "时", mins: "分", secs: "秒",
    dossier: "合约档案", kCA: "合约地址", kToken: "代币", kTicker: "代码", dexLive: "Uniswap",
    statusLive: "已上线 · 以太坊", statusIndex: "合约已上线 · 以太坊",
    dossierNote: "交易前请务必核实合约地址，只信任本网站公布的合约地址。",
    pressure: "24小时买卖力量对比", buys: "买入", sells: "卖出",
    acqTitle: "加入冬日军团",
    st1t: "准备钱包", st1p: "安装 MetaMask、Rabby 或其他以太坊钱包，并妥善保管助记词。",
    st2t: "充值 ETH", st2p: "在交易所购买 ETH，并提取到以太坊主网上的钱包，预留部分作为 Gas 费。",
    st3t: "核实官方合约", st3p: "从本网站复制官方 $KEKIMAS 合约地址，并粘贴到 Uniswap。",
    st4t: "进入 Uniswap", st4p: "在 Uniswap 用 ETH 兑换 $KEKIMAS，添加到钱包，加入冬日军团。",
    finA: "集结", finB: "雪橇。",
    legSub: "在 X 上关注 Kekius Maximas：@kekimaseth，并在 DexScreener 查看实时图表。",
    xOfficial: "官方 X 频道", followX: "关注军团 ↗", dexChart: "实时图表 · 以太坊", viewChart: "查看图表 ↗",
    elonBadge: "2026年12月23日 · 美东时间下午1:07", elonTitle: "“Ok”时刻",
    elonSub: "当 @giuseppe_maxims 请求埃隆·马斯克带回他的 Kekius Maximus 形象时，埃隆回复了“Ok”。——这是一个独立的致敬时刻，与埃隆·马斯克无关。",
    elonReplied: "回复", elonTime: "2026年12月23日 · 美东时间下午1:07", viewOnX: "在 X 上查看",
    elonNote: "$KEKIMAS 是一个独立的圣诞主题致敬迷因代币，与埃隆·马斯克无关联，未获其认可，也非由其创建。",
    evOkLabel: "Elon × Kekius Maximas · 点头", evThroneLabel: "炉边双人游戏", evSleighLabel: "罗马上空的雪橇",
    evStillsHint: "艺术作品 · 点击查看并下载",
    art9: "“Ok”点头", art10: "炉边双人游戏", art11: "罗马上空的雪橇",
    disclaimer: "$KEKIMAS 是为娱乐而创建的迷因代币，没有内在价值或财务回报。加密货币波动剧烈——请务必核实官方合约地址并自行研究。"
  }
};

let lang = "en";
try { lang = localStorage.getItem("kekimas_lang") === "zh" ? "zh" : "en"; } catch (e) {}


function handleOf(url) {
  try {
    const p = new URL(url).pathname.replace(/^\//, "");
    return p ? "@" + p : url;
  } catch (e) { return url; }
}

function dexUrl() {
  return livePair ? "https://dexscreener.com/ethereum/" + livePair : (CONFIG.DEX_URL || "https://dexscreener.com/ethereum/" + CONFIG.CA);
}

function updateLiveLabels() {
  const d = I18N[lang], live = !!livePair;
  document.querySelectorAll('[data-i18n="liveEth"]').forEach(el => { el.textContent = live ? d.liveEth : d.indexingEth; });
  document.querySelectorAll('[data-i18n="statusLive"]').forEach(el => { el.textContent = live ? d.statusLive : d.statusIndex; });
  const lbl = document.getElementById("ledgerLabel");
  if (lbl) lbl.textContent = live ? d.liveLedger : d.holidayLedger;
}

function applyLang() {
  const d = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (d[k]) el.textContent = d[k];
  });
  document.querySelectorAll('[data-social="x"]').forEach(el => { el.textContent = handleOf(CONFIG.X_URL); });
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "zh" ? "EN" : "中文";
  updateLiveLabels();
  const c4 = document.querySelector('[data-i18n="ch4p"]');
  if (c4) {
    c4.textContent = "";
    c4.append(d.ch4a);
    const code = document.createElement("code");
    code.className = "inline-ca";
    code.setAttribute("data-ca", "");
    code.textContent = CONFIG.CA;
    c4.append(code);
    c4.append(d.ch4b);
  }
  buildMarquee();
  updateLightboxCaption();
  updateVideoCaption();
}

function setLinks() {
  document.querySelectorAll("[data-uniswap]").forEach(a => { a.href = CONFIG.UNISWAP_URL; });
  document.querySelectorAll("[data-dex]").forEach(a => { a.href = dexUrl(); });
  document.querySelectorAll("[data-x]").forEach(a => { a.href = CONFIG.X_URL; });
  document.querySelectorAll("[data-ca]").forEach(el => { el.textContent = CONFIG.CA; });
  syncChart();
}

function syncChart() {
  const f = document.getElementById("chart"), box = document.getElementById("chartFrame");
  if (!f || !box) return;
  if (livePair) {
    const src = "https://dexscreener.com/ethereum/" + livePair + "?embed=1&theme=dark&trades=0&info=0";
    if (f.getAttribute("src") !== src) f.src = src;
    box.hidden = false;
    const dot = document.getElementById("ledgerDot");
    if (dot) dot.classList.add("live");
  } else {
    box.hidden = true;
  }
  document.querySelectorAll("[data-dex]").forEach(a => { a.href = dexUrl(); });
}

function toast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 1700);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
    return ok;
  }
}

function fmtUsd(n, small) {
  n = Number(n);
  if (!isFinite(n)) return "--";
  if (small) return "$" + (n < 0.01 ? n.toPrecision(4) : n.toFixed(4));
  if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
  if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
  return "$" + n.toFixed(2);
}

async function loadStats() {
  if (!isRealCA) return;
  try {
    const url = livePair ? "https://api.dexscreener.com/latest/dex/pairs/ethereum/" + livePair : CONFIG.DEX_TOKEN_API + CONFIG.CA;
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("http " + r.status);
    const j = await r.json();
    const pairs = (j.pairs || (j.pair ? [j.pair] : [])).filter(p => p && p.chainId === "ethereum" &&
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
      else {
        const v = Number(ch);
        chEl.textContent = (v > 0 ? "+" : "") + v.toFixed(1) + "%";
        chEl.classList.toggle("up", v > 0);
        chEl.classList.toggle("down", v < 0);
      }
    }
    const t = (p.txns && p.txns.h24) || {};
    const b = Number(t.buys) || 0, s = Number(t.sells) || 0, tot = b + s;
    set("pBuys", t.buys ?? "--");
    set("pSells", t.sells ?? "--");
    if (tot > 0) {
      const bp = Math.round(b / tot * 100);
      const pb = document.getElementById("pBuy"), ps = document.getElementById("pSell");
      if (pb) pb.style.width = bp + "%";
      if (ps) ps.style.width = (100 - bp) + "%";
      set("pRatio", bp + "% / " + (100 - bp) + "%");
    }
  } catch (e) { /* graceful fallback */ }
}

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

// ===== Zero-Freeze Video Engine (v7) =====
// Inline videos carry a real src + autoplay in HTML. They are paused ONLY while the tab is
// hidden or the video lightbox is open, and are nudged back to play by events + a 2s watchdog.
let vlboxOpen = false;
const inlineVideos = () => Array.from(document.querySelectorAll("video.live-video"));
function nudge(v) {
  if (!v || document.hidden) return;
  if (vlboxOpen && v.id !== "vlVideo") return;
  if (v.paused || v.ended) {
    v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }
}
function resumeInline() { if (document.hidden || vlboxOpen) return; inlineVideos().forEach(nudge); }
function pauseInline() { inlineVideos().forEach(v => { try { v.pause(); } catch (_) {} }); }
function initVideos() {
  inlineVideos().forEach(v => {
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    ["stalled", "suspend", "waiting", "error", "ended", "pause", "loadeddata", "canplay"].forEach(ev => {
      v.addEventListener(ev, () => {
        if (ev === "pause" && (document.hidden || vlboxOpen)) return;
        setTimeout(() => nudge(v), ev === "error" ? 800 : 120);
      });
    });
    nudge(v);
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pauseInline(); else resumeInline(); });
  window.addEventListener("pageshow", resumeInline);
  window.addEventListener("focus", resumeInline);
  setInterval(() => {
    if (document.hidden) return;
    if (vlboxOpen) { nudge(document.getElementById("vlVideo")); return; }
    resumeInline();
  }, 2000);
}

// ===== Gallery Data + Opposing Marquee (Original Artworks Only) =====
const ART = [
  { src: "assets/art_01_sleigh_chariot.jpg", key: "art1" },
  { src: "assets/art_02_colosseum_tree.jpg", key: "art2" },
  { src: "assets/art_03_fireside_gifts.jpg", key: "art3" },
  { src: "assets/art_04_snow_legion.jpg", key: "art4" },
  { src: "assets/art_05_feast_hall.jpg", key: "art5" },
  { src: "assets/art_06_pantheon_gift.jpg", key: "art6" },
  { src: "assets/art_07_arena_fireworks.jpg", key: "art7" },
  { src: "assets/art_08_trevi_wishes.jpg", key: "art8" },
  { src: "assets/elon_kekimas_ok.jpg", key: "art9" },
  { src: "assets/elon_kekimas_throne.jpg", key: "art10" },
  { src: "assets/elon_kekimas_sleigh.jpg", key: "art11" }
];

function buildMarquee() {
  const top = document.getElementById("marqueeTop"), bot = document.getElementById("marqueeBottom");
  if (!top || !bot) return;
  const tile = i => '<figure class="mq-tile" data-art="' + i + '" tabindex="0" role="button"><img src="' + ART[i].src + '?v=7" alt="' + I18N[lang][ART[i].key] + '" loading="lazy" decoding="async"><figcaption class="mq-cap">' + I18N[lang][ART[i].key] + '</figcaption></figure>';
  const rowA = [0, 1, 2, 3, 4, 5, 6, 7], rowB = [7, 6, 5, 4, 3, 2, 1, 0];
  const mk = row => '<div class="marquee-track">' + row.map(tile).join("") + row.map(tile).join("") + '</div>';
  top.innerHTML = mk(rowA);
  bot.innerHTML = mk(rowB);
  document.querySelectorAll(".mq-tile").forEach(t => {
    const i = Number(t.getAttribute("data-art"));
    t.addEventListener("click", () => openLightbox(i));
    t.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
  });
}

// ===== Artwork Lightbox =====
let artIdx = 0, lastFocus = null;
function updateLightboxCaption() {
  const cap = document.getElementById("lbCap");
  if (cap) cap.textContent = I18N[lang][ART[artIdx].key];
}
function showArt(i) {
  artIdx = (i + ART.length) % ART.length;
  const img = document.getElementById("lbImg");
  img.src = ART[artIdx].src + "?v=7";
  img.alt = I18N[lang][ART[artIdx].key];
  const dl = document.getElementById("lbDownload");
  dl.href = ART[artIdx].src;
  dl.setAttribute("download", ART[artIdx].src.split("/").pop());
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

// ===== Video Lightbox =====
const REELS = [
  { src: "assets/clip_sleigh_chariot.mp4", poster: "assets/clip_sleigh_chariot_poster.jpg", key: "sc1t" },
  { src: "assets/clip_tree_salute.mp4", poster: "assets/clip_tree_salute_poster.jpg", key: "sc2t" },
  { src: "assets/clip_fireside_game.mp4", poster: "assets/clip_fireside_game_poster.jpg", key: "sc3t" },
  { src: "assets/clip_elon_ok.mp4", poster: "assets/clip_elon_ok_poster.jpg", key: "evOkLabel" },
  { src: "assets/clip_elon_throne.mp4", poster: "assets/clip_elon_throne_poster.jpg", key: "evThroneLabel" }
];
let reelIdx = 0;
function updateVideoCaption() {
  const cap = document.getElementById("vlCap");
  if (cap) cap.textContent = I18N[lang][REELS[reelIdx].key];
}
function openVideo(i) {
  reelIdx = i;
  lastFocus = document.activeElement;
  const v = document.getElementById("vlVideo");
  v.poster = REELS[i].poster + "?v=7";
  v.src = REELS[i].src + "?v=7";
  const dl = document.getElementById("vlDownload");
  dl.href = REELS[i].src;
  dl.setAttribute("download", REELS[i].src.split("/").pop());
  updateVideoCaption();
  document.getElementById("vlbox").hidden = false;
  document.body.style.overflow = "hidden";
  vlboxOpen = true;
  pauseInline();
  v.muted = true;
  v.play().catch(() => {});
  document.getElementById("vlClose").focus();
}
function closeVideo() {
  const v = document.getElementById("vlVideo");
  v.pause();
  document.getElementById("vlbox").hidden = true;
  document.body.style.overflow = "";
  vlboxOpen = false;
  resumeInline();
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", () => {
  setLinks();
  applyLang();
  tickCountdown();
  setInterval(tickCountdown, 1000);
  loadStats();
  setInterval(loadStats, CONFIG.REFRESH_MS);
  initVideos();

  // Scrolled topbar solid glass transition
  const tb = document.getElementById("topbar");
  const syncScroll = () => { if (tb) tb.classList.toggle("scrolled", window.scrollY > 80); };
  syncScroll();
  window.addEventListener("scroll", syncScroll, { passive: true });

  // Language toggle
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      lang = lang === "en" ? "zh" : "en";
      try { localStorage.setItem("kekimas_lang", lang); } catch (e) {}
      applyLang();
    });
  }

  // Copy CA buttons with instant emerald feedback
  document.querySelectorAll('[data-copy="ca"]').forEach(btn => {
    btn.addEventListener("click", async () => {
      const ok = await copyText(CONFIG.CA);
      if (ok) {
        toast(I18N[lang].toastCopied);
        const span = btn.querySelector("span") || btn;
        const origKey = span.getAttribute("data-i18n");
        btn.classList.add("copied");
        span.textContent = I18N[lang].copied;
        clearTimeout(btn._ct);
        btn._ct = setTimeout(() => {
          btn.classList.remove("copied");
          if (origKey && I18N[lang][origKey]) span.textContent = I18N[lang][origKey];
        }, 1600);
      }
    });
  });

  // Reel cards -> video lightbox
  document.querySelectorAll(".reel-card").forEach(card => {
    const idx = Number(card.getAttribute("data-reel"));
    card.addEventListener("click", () => openVideo(idx));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(idx); } });
  });

  // Elon × Kekius Maximas cards
  document.querySelectorAll("[data-elon-video]").forEach(card => {
    const idx = 3 + Number(card.getAttribute("data-elon-video"));
    card.addEventListener("click", () => openVideo(idx));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(idx); } });
  });
  document.querySelectorAll("[data-elon-art]").forEach(card => {
    const idx = Number(card.getAttribute("data-elon-art"));
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(idx); } });
  });

  // Lightbox controls
  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => showArt(artIdx - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => showArt(artIdx + 1));
  document.getElementById("lightbox")?.addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });

  document.getElementById("vlClose")?.addEventListener("click", closeVideo);
  document.getElementById("vlReplay")?.addEventListener("click", () => {
    const v = document.getElementById("vlVideo");
    if (v) { v.currentTime = 0; v.play().catch(() => {}); }
  });
  document.getElementById("vlbox")?.addEventListener("click", e => { if (e.target.id === "vlbox") closeVideo(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!document.getElementById("lightbox")?.hidden) closeLightbox();
      if (!document.getElementById("vlbox")?.hidden) closeVideo();
    } else if (!document.getElementById("lightbox")?.hidden) {
      if (e.key === "ArrowLeft") showArt(artIdx - 1);
      if (e.key === "ArrowRight") showArt(artIdx + 1);
    }
  });
});
