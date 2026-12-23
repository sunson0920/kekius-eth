// ===== Editable token constants =====
const CONFIG = {
  TOKEN_NAME: "Kekius Maximus",
  TICKER: "KEKIUS",
  CHAIN: "ethereum",
  CA: "0x26E550AC11B26f78A04489d5F20f24E3559f7Dd9",
  PAIR_ADDRESS: "0xFFf8D5fFF6Ee3226fa2F5d7D5D8C3Ff785be9C74",
  DEX_URL: "https://dexscreener.com/ethereum/0xfff8d5fff6ee3226fa2f5d7d5d8c3ff785be9c74",
  DEX_API: "https://api.dexscreener.com/latest/dex/pairs/ethereum/0xfff8d5fff6ee3226fa2f5d7d5d8c3ff785be9c74",
  DEX_EMBED: "https://dexscreener.com/ethereum/0xfff8d5fff6ee3226fa2f5d7d5d8c3ff785be9c74?embed=1&theme=dark&trades=0&info=0",
  GMGN_URL: "https://gmgn.ai/eth/token/0x26e550ac11b26f78a04489d5f20f24e3559f7dd9",
  ETHERSCAN_URL: "https://etherscan.io/token/0x26E550AC11B26f78A04489d5F20f24E3559f7Dd9",
  UNISWAP_URL: "https://app.uniswap.org/swap?chain=ethereum&outputCurrency=0x26E550AC11B26f78A04489d5F20f24E3559f7Dd9",
  X_URL: "https://x.com/kekiuscto",
  TG_URL: "https://t.me/KekiusMaximusOnEthportal",
  SUPPLY: "1,000,000,000",
  DECIMALS: 9,
  REFRESH_MS: 30000
};

const I18N = {
  en: {
    nav1:"Decree", nav2:"Ledger", nav3:"Acquire", nav4:"Legion",
    eyebrow:"ETHEREUM MAINNET · UNISWAP V2",
    tag:"Gladiator of the arena. Controller in hand. Community-forged legend on Ethereum.",
    copy:"Copy", copied:"Copied!", copyCA:"Copy CA", buyUni:"Buy on Uniswap",
    kSupply:"Supply", kPair:"Pair", kBorn:"Forged", kCA:"Contract Address", kPairAddr:"Pair Address",
    kDec:"Decimals", kChain:"Chain", kCreated:"Created", created:"Dec 13, 2024",
    liveLedger:"LIVE IMPERIAL LEDGER", price:"Price USD", mcap:"Market Cap", liq:"Liquidity", vol:"24h Volume", chg:"24h Change", bs:"24h Buys / Sells",
    decreeTitle:"The Decree", decreeSub:"Four chapters carved in stone — how a gladiator frog became a legend on Ethereum.",
    ch1n:"The Meme", ch1t:"A Gladiator Called Kekius Maximus", ch1p:"Pepe the Frog, reborn as a Roman gladiator: bronze armor, laurel shoulders and a game controller firmly in hand. The name \"Kekius Maximus\" fuses internet \"kek\" culture with the grandeur of imperial Rome.",
    ch2n:"The Spotlight", ch2t:"Seen Across the Empire", ch2p:"At the end of 2024, Elon Musk changed his X display name to \"Kekius Maximus\" and adopted the gladiator Pepe as his profile picture, putting the meme in front of a global audience. The @pepe account also engaged with the Kekius Maximus moment.",
    ch3n:"The Takeover", ch3t:"The Community Takes the Standard", ch3p:"After the original launch, the community stepped forward and took over the project — a community takeover (CTO). Holders now carry the banner themselves through @kekiuscto and the official Telegram.",
    ch4n:"Built on Ethereum", ch4t:"Carved on Ethereum Mainnet", ch4p:"$KEKIUS trades on Uniswap v2 against WETH since December 13, 2024. Total supply is 1,000,000,000 tokens with 9 decimals — verifiable on Etherscan and DexScreener.",
    arenaTitle:"The Arena Ledger", arenaSub:"Live chart and the contract dossier, straight from the chain.", ethOnly:"ETHEREUM MAINNET",
    dossier:"Contract Dossier", pressure:"24h Buy vs Sell Pressure", buys:"Buys", sells:"Sells",
    acqTitle:"Join the Legion", acqSub:"Four steps from citizen to gladiator.",
    st1t:"Prepare Wallet", st1p:"Install MetaMask, Rabby or another Ethereum wallet and keep your recovery phrase safe.",
    st2t:"Fund ETH", st2p:"Buy ETH on an exchange and withdraw it to your wallet on Ethereum mainnet, keeping some for gas.",
    st3t:"Swap on Uniswap", st3p:"Open Uniswap, paste the official $KEKIUS contract address and swap ETH for $KEKIUS.",
    st4t:"Enter the Arena", st4p:"Confirm the transaction, add $KEKIUS to your wallet and join the legion on X and Telegram.",
    legTitle:"Rally the Legion", legSub:"Official channels and on-chain records of Kekius Maximus.",
    liveChart:"Live chart · Ethereum", contractRec:"Contract record", trading:"Trading · Ethereum",
    disclaimer:"$KEKIUS is a meme token created for entertainment. It has no intrinsic value and offers no financial return. Crypto is volatile — always verify the contract address and do your own research."
  },
  zh: {
    nav1:"诏令", nav2:"账册", nav3:"入伍", nav4:"军团",
    eyebrow:"以太坊主网 · UNISWAP V2",
    tag:"竞技场的角斗士。手握游戏手柄。由社区锻造的以太坊传奇。",
    copy:"复制", copied:"已复制！", copyCA:"复制合约", buyUni:"在 Uniswap 购买",
    kSupply:"总量", kPair:"交易对", kBorn:"创建", kCA:"合约地址", kPairAddr:"交易对地址",
    kDec:"精度", kChain:"链", kCreated:"创建时间", created:"2024年12月13日",
    liveLedger:"帝国实时账册", price:"美元价格", mcap:"市值", liq:"流动性", vol:"24小时交易量", chg:"24小时涨跌", bs:"24小时 买 / 卖",
    decreeTitle:"诏令", decreeSub:"刻于石上的四章——一只角斗士青蛙如何成为以太坊上的传奇。",
    ch1n:"迷因", ch1t:"名为 Kekius Maximus 的角斗士", ch1p:"悲伤蛙 Pepe 化身为罗马角斗士：青铜盔甲、月桂肩饰，手中紧握游戏手柄。“Kekius Maximus”这个名字将网络“kek”文化与罗马帝国的恢宏融为一体。",
    ch2n:"聚光灯", ch2t:"名扬帝国", ch2p:"2024年底，埃隆·马斯克将自己的 X 显示名称改为“Kekius Maximus”，并换上角斗士 Pepe 头像，让这个迷因走进全球视野。@pepe 账号也参与了 Kekius Maximus 的热潮。",
    ch3n:"接管", ch3t:"社区接过旗帜", ch3p:"最初发行之后，社区站出来接管了项目——即社区接管（CTO）。如今持有者通过 @kekiuscto 和官方 Telegram 亲自扛起旗帜。",
    ch4n:"构建于以太坊", ch4t:"镌刻于以太坊主网", ch4p:"自2024年12月13日起，$KEKIUS 在 Uniswap v2 上与 WETH 交易。总供应量为 1,000,000,000 枚，精度为 9，可在 Etherscan 和 DexScreener 上查验。",
    arenaTitle:"竞技场账册", arenaSub:"实时图表与合约档案，直接来自链上。", ethOnly:"以太坊主网",
    dossier:"合约档案", pressure:"24小时 买卖力量对比", buys:"买入", sells:"卖出",
    acqTitle:"加入军团", acqSub:"从公民到角斗士的四步。",
    st1t:"准备钱包", st1p:"安装 MetaMask、Rabby 或其他以太坊钱包，并妥善保管助记词。",
    st2t:"充值 ETH", st2p:"在交易所购买 ETH，并提取到以太坊主网上的钱包，预留部分作为 Gas 费。",
    st3t:"在 Uniswap 兑换", st3p:"打开 Uniswap，粘贴官方 $KEKIUS 合约地址，用 ETH 兑换 $KEKIUS。",
    st4t:"进入竞技场", st4p:"确认交易，将 $KEKIUS 添加到钱包，并在 X 和 Telegram 上加入军团。",
    legTitle:"集结军团", legSub:"Kekius Maximus 的官方渠道与链上记录。",
    liveChart:"实时图表 · 以太坊", contractRec:"合约记录", trading:"交易 · 以太坊",
    disclaimer:"$KEKIUS 是为娱乐而创建的迷因代币，没有内在价值，也不提供任何财务回报。加密货币波动剧烈——请务必核对合约地址并自行研究。"
  }
};

let lang = "en";
try { lang = localStorage.getItem("kekius_lang") === "zh" ? "zh" : "en"; } catch (e) {}

function applyLang() {
  const d = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.getAttribute("data-i18n"); if (d[k]) el.textContent = d[k]; });
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "zh" ? "EN" : "中文";
}

function setLinks() {
  const map = { "[data-uniswap]": CONFIG.UNISWAP_URL, "[data-dex]": CONFIG.DEX_URL, "[data-etherscan]": CONFIG.ETHERSCAN_URL, "[data-gmgn]": CONFIG.GMGN_URL, "[data-x]": CONFIG.X_URL, "[data-tg]": CONFIG.TG_URL };
  for (const sel in map) document.querySelectorAll(sel).forEach(a => a.href = map[sel]);
  document.querySelectorAll("[data-ca]").forEach(el => el.textContent = CONFIG.CA);
  document.querySelectorAll("[data-pair]").forEach(el => el.textContent = CONFIG.PAIR_ADDRESS);
  document.querySelectorAll("[data-supply]").forEach(el => el.textContent = CONFIG.SUPPLY);
  document.querySelectorAll("[data-decimals]").forEach(el => el.textContent = CONFIG.DECIMALS);
  const f = document.getElementById("chart"); if (f) f.src = CONFIG.DEX_EMBED;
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
const fmtInt = n => (n === undefined || n === null || !isFinite(Number(n))) ? "--" : Number(n).toLocaleString("en-US");

async function loadStats() {
  try {
    const r = await fetch(CONFIG.DEX_API, { cache: "no-store" });
    if (!r.ok) throw new Error("http " + r.status);
    const j = await r.json();
    const p = (j.pairs && j.pairs[0]) || j.pair;
    if (!p) throw new Error("no pair");
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set("sPrice", fmtUsd(p.priceUsd, true));
    set("sMcap", fmtUsd(p.marketCap ?? p.fdv));
    set("sLiq", fmtUsd(p.liquidity && p.liquidity.usd));
    set("sVol", fmtUsd(p.volume && p.volume.h24));
    const ch = p.priceChange && p.priceChange.h24;
    const chEl = document.getElementById("sChg");
    if (chEl) {
      chEl.textContent = (ch === undefined || ch === null) ? "--" : (ch > 0 ? "+" : "") + Number(ch).toFixed(2) + "%";
      chEl.classList.toggle("up", ch > 0); chEl.classList.toggle("down", ch < 0);
    }
    const t = (p.txns && p.txns.h24) || {};
    set("sBS", fmtInt(t.buys) + " / " + fmtInt(t.sells));
    const b = Number(t.buys) || 0, s = Number(t.sells) || 0, tot = b + s;
    set("pBuys", fmtInt(t.buys)); set("pSells", fmtInt(t.sells));
    if (tot > 0) {
      const bp = Math.round(b / tot * 100);
      document.getElementById("pBuy").style.width = bp + "%";
      document.getElementById("pSell").style.width = (100 - bp) + "%";
      set("pRatio", bp + "% / " + (100 - bp) + "%");
    }
  } catch (e) { /* keep graceful "--" fallback */ }
}

document.addEventListener("DOMContentLoaded", () => {
  setLinks();
  applyLang();
  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("kekius_lang", lang); } catch (e) {}
    applyLang();
  });
  document.querySelectorAll("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy") === "pair" ? CONFIG.PAIR_ADDRESS : CONFIG.CA;
    const ok = await copyText(text);
    if (!ok) return;
    const span = btn.querySelector("[data-i18n]");
    toast(I18N[lang].copied);
    if (span) { span.textContent = I18N[lang].copied; btn.classList.add("ok"); setTimeout(() => { span.textContent = I18N[lang][span.getAttribute("data-i18n")]; btn.classList.remove("ok"); }, 1500); }
  }));
  loadStats();
  setInterval(loadStats, CONFIG.REFRESH_MS);
});
