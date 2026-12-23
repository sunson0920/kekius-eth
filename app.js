(() => {
  "use strict";

  const CA = "0x99342b88c4fa3b53b4d21ef2fc70480ceaf1b03d";
  const PAIR = "0x55d88893e4a8a2780225f16277231fa946661f0548385b59249a55d21336af32";
  const DEX_API = "https://api.dexscreener.com/latest/dex/pairs/ethereum/" + PAIR;

  const I18N = {
    en: {
      ribbon_eth: "ETHEREUM MAINNET",
      ribbon_uni: "LIVE ON UNISWAP V4",
      ribbon_ca: "VERIFY CA: 0x9934...b03d (CLICK TO COPY)",
      nav_market: "Market",
      nav_reels: "Reels",
      nav_lore: "Lore",
      nav_gallery: "Gallery",
      nav_join: "Join",
      nav_buy: "BUY",
      hero_badge: "SPQR · XMAS MMXXVI · ETHEREUM",
      hero_sub: "Santa armor on. Controller loaded. The Christmas gladiator of Ethereum.",
      cta_buy: "Buy $KEKIMAS",
      cta_swap: "Swap on Uniswap ↗",
      ca_label: "OFFICIAL ETHEREUM CA",
      copy_btn: "Copy CA",
      copy_short: "Copy",
      copied: "Copied ✓",
      st_price: "PRICE USD",
      st_mcap: "MARKET CAP",
      st_liq: "LIQUIDITY",
      st_vol: "24H VOLUME",
      st_chg: "24H CHANGE",
      st_live: "LIVE · ETHEREUM",
      m_eyebrow: "I · LIVE MARKET COMMAND DECK",
      m_title: "THE IMPERIAL LEDGER",
      m_open_dex: "Open Full Chart ↗",
      cd_label: "UNTIL CHRISTMAS",
      cd_d: "DAYS",
      cd_h: "HRS",
      cd_m: "MIN",
      cd_s: "SEC",
      bs_label: "24H BUY VS SELL PRESSURE",
      bs_buys: "Buys",
      bs_sells: "Sells",
      cv_label: "CONTRACT VERIFICATION",
      sp_token: "Token",
      sp_ticker: "Ticker",
      sp_chain: "Chain",
      sp_dex: "DEX",
      s1_t: "Wallet",
      s1_p: "Install MetaMask or Rabby on Ethereum mainnet.",
      s2_t: "Fund ETH",
      s2_p: "Hold ETH for your swap and mainnet gas.",
      s3_t: "Verify CA",
      s3_p: "Paste 0x9934...b03d directly into Uniswap.",
      s4_t: "Swap",
      s4_p: "Confirm ETH → $KEKIMAS and join the sleigh.",
      r_eyebrow: "II · MOVING ARENA",
      r_title: "THE LIVING REELS",
      r_lead: "Three continuous holiday scenes from the Colosseum — tap any reel to watch full screen or download.",
      expand: "Expand ↗",
      r1_t: "The Sleigh Chariot",
      r1_p: "Golden reindeer thunder across the midnight Roman sky.",
      r2_t: "Salute Before the Tree",
      r2_p: "Blade raised, controller in hand beneath the arena star.",
      r3_t: "Gaming by the Fire",
      r3_p: "Stockings hung, gifts stacked, late-night ranked session.",
      l_eyebrow: "III · LORE & ORIGIN",
      l_title: "THE WINTER CHRONICLE",
      l_arch_t: "THE THRONE PORTRAIT",
      l_arch_s: "Bronze cuirass, velvet cloak, dual-stick command.",
      l1_tag: "01 · THE SANTA GLADIATOR",
      l1_t: "Armor Forged for December",
      l1_p: "Kekius Maximas ($KEKIMAS) fuses the iconic armored frog gladiator with the warmth of Christmas Eve — plush fur-trimmed Santa velvet, a brass jingle bell, and a game controller locked in for holiday raids.",
      l2_tag: "02 · CULTURAL HOMAGE",
      l2_t: "Born From a New Year's Eve Meme",
      l2_p: 'Inspired by the viral Dec 31, 2024 moment when Elon Musk renamed his X profile to "Kekius Maximus" with an armored gaming Pepe avatar. Kekius Maximas ($KEKIMAS) is an independent Christmas-themed tribute on Ethereum — not the original token and unaffiliated with Elon Musk.',
      l_post_cap: "Christmas Eve Over Rome",
      l3_tag: "03 · MIDNIGHT ARENA",
      l3_t: "Garlands Over Ancient Stone",
      l3_p: "Every detail of the world stays true to one winter night in Rome: midnight navy skies, snow-capped travertine arches, evergreen pine garlands, and fairy-light gold glowing against Santa crimson banners.",
      l4_tag: "04 · LIVE ON ETHEREUM",
      l4_t: "Verified & Trading Now",
      g_eyebrow: "IV · COLLECTOR PRINTS",
      g_title: "GALLERY OF THE COLOSSEUM",
      g_lead: "8 original holiday artworks — hover to pause, click any print to inspect or download.",
      a1: "01 · The Sleigh Chariot",
      a2: "02 · Colosseum Tree",
      a3: "03 · Fireside Gifts",
      a4: "04 · The Snow Legion",
      a5: "05 · The Feast Hall",
      a6: "06 · Pantheon Delivery",
      a7: "07 · Arena Fireworks",
      a8: "08 · Trevi Wishes",
      f_eyebrow: "V · OFFICIAL CHANNELS",
      f_t1: "RALLY THE",
      f_t2: "SLEIGH.",
      f_sub: "Two official doors to the arena — follow live announcements on X and track real-time Ethereum trades on DexScreener.",
      ch_x_k: "OFFICIAL X CHANNEL",
      ch_x_cta: "Follow the legion ↗",
      ch_dex_k: "LIVE CHART · ETHEREUM",
      ch_dex_cta: "View the chart ↗",
      disclaimer: "$KEKIMAS is a community meme token on Ethereum created purely for holiday entertainment with no intrinsic value or expectation of financial return. Always verify the contract address and DYOR.",
      mob_buy: "$KEKIMAS · Buy",
      replay: "Replay",
      download_mp4: "Download MP4",
      download_jpg: "Download JPG",
      toast_copied: "CA copied to clipboard!"
    },
    zh: {
      ribbon_eth: "以太坊主网",
      ribbon_uni: "UNISWAP V4 实时交易",
      ribbon_ca: "核对合约: 0x9934...b03d (点击复制)",
      nav_market: "行情",
      nav_reels: "实景视频",
      nav_lore: "起源故事",
      nav_gallery: "画廊",
      nav_join: "频道",
      nav_buy: "购买",
      hero_badge: "SPQR · 圣诞 MMXXVI · 以太坊",
      hero_sub: "圣诞铠甲加身，手柄已就位。以太坊上的圣诞角斗士。",
      cta_buy: "购买 $KEKIMAS",
      cta_swap: "前往 Uniswap 兑换 ↗",
      ca_label: "官方以太坊合约地址",
      copy_btn: "复制合约",
      copy_short: "复制",
      copied: "已复制 ✓",
      st_price: "美元价格",
      st_mcap: "总市值",
      st_liq: "流动性",
      st_vol: "24小时成交额",
      st_chg: "24小时涨跌",
      st_live: "实时 · 以太坊",
      m_eyebrow: "壹 · 实时行情指挥台",
      m_title: "帝国行情总账",
      m_open_dex: "打开完整图表 ↗",
      cd_label: "距离圣诞节",
      cd_d: "天",
      cd_h: "时",
      cd_m: "分",
      cd_s: "秒",
      bs_label: "24小时买卖盘对比",
      bs_buys: "买入",
      bs_sells: "卖出",
      cv_label: "合约核验信息",
      sp_token: "代币名称",
      sp_ticker: "代码",
      sp_chain: "公链",
      sp_dex: "交易所",
      s1_t: "准备钱包",
      s1_p: "在以太坊主网安装 MetaMask 或 Rabby。",
      s2_t: "充入 ETH",
      s2_p: "准备用于兑换与 Gas 的 ETH。",
      s3_t: "核对合约",
      s3_p: "在 Uniswap 直接粘贴 0x9934...b03d。",
      s4_t: "完成兑换",
      s4_p: "确认 ETH → $KEKIMAS，加入圣诞战车。",
      r_eyebrow: "贰 · 动态竞技场",
      r_title: "斗兽场实景视频",
      r_lead: "三段无缝循环的圣诞罗马实景，点击任意画面即可全屏播放或下载。",
      expand: "全屏 ↗",
      r1_t: "圣诞雪橇战车",
      r1_p: "金色驯鹿拉着丝绒雪橇飞越午夜罗马天空。",
      r2_t: "圣诞树前致敬",
      r2_p: "左手手柄右手金剑，在巨型圣诞树下致敬。",
      r3_t: "壁炉夜战",
      r3_p: "壁炉火焰摇曳，礼物满地，深夜排位开黑。",
      l_eyebrow: "叁 · 起源与世界观",
      l_title: "罗马冬夜编年史",
      l_arch_t: "圣诞王座实景",
      l_arch_s: "青铜胸甲、丝绒披风与双摇杆手柄。",
      l1_tag: "01 · 圣诞角斗士",
      l1_t: "为十二月锻造的战甲",
      l1_p: "Kekius Maximas ($KEKIMAS) 将经典的铠甲青蛙角斗士与平安夜温暖氛围融为一体：毛绒白边红丝绒斗篷、金色铃铛与随时开战的游戏手柄。",
      l2_tag: "02 · 文化致敬",
      l2_t: "源自跨年夜的经典迷因",
      l2_p: '灵感源自 2024 年 12 月 31 日马斯克将 X 账号更名为 “Kekius Maximus” 并换上铠甲青蛙手柄头像的出圈时刻。Kekius Maximas ($KEKIMAS) 是以太坊上独立的圣诞主题致敬代币，并非原版代币，亦与马斯克无任何关联。',
      l_post_cap: "罗马平安夜",
      l3_tag: "03 · 午夜竞技场",
      l3_t: "古罗马石拱上的松枝花环",
      l3_p: "整个视觉世界忠于同一个罗马冬夜：深蓝星海夜空、覆雪石拱、常青松枝花环，以及映照在圣诞红旗帜上的暖金星光。",
      l4_tag: "04 · 以太坊实时交易",
      l4_t: "合约已验证，现已上线",
      g_eyebrow: "肆 · 典藏画作",
      g_title: "斗兽场圣诞画廊",
      g_lead: "8 幅原创节日艺术画作 —— 悬停暂停，点击任意画作查看大图或下载。",
      a1: "01 · 圣诞雪橇战车",
      a2: "02 · 斗兽场圣诞树",
      a3: "03 · 壁炉礼物夜",
      a4: "04 · 雪夜军团",
      a5: "05 · 圣诞盛宴大厅",
      a6: "06 · 万神殿送礼",
      a7: "07 · 斗兽场烟火",
      a8: "08 · 许愿池之夜",
      f_eyebrow: "伍 · 官方频道",
      f_t1: "集结",
      f_t2: "圣诞战车。",
      f_sub: "进入竞技场的两个官方入口 —— 在 X 关注实时动态，在 DexScreener 查看以太坊实时行情。",
      ch_x_k: "官方 X 频道",
      ch_x_cta: "关注军团动态 ↗",
      ch_dex_k: "实时图表 · 以太坊",
      ch_dex_cta: "查看实时图表 ↗",
      disclaimer: "$KEKIMAS 是以太坊上的社区节日迷因代币，仅供娱乐，不具内在价值或财务回报预期。请务必核对合约地址并自行研究 (DYOR)。",
      mob_buy: "$KEKIMAS · 购买",
      replay: "重播",
      download_mp4: "下载 MP4",
      download_jpg: "下载 JPG",
      toast_copied: "已复制合约地址！"
    }
  };

  let lang = "en";
  let vlboxOpen = false;
  const inlineVideos = Array.from(document.querySelectorAll("video.live-video"));

  /* =========================================================
     1. BULLETPROOF VIDEO ENGINE (ZERO FREEZE / ZERO PAUSE ON SCROLL)
     ========================================================= */
  function safePlay(v) {
    if (!v || document.hidden || vlboxOpen) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  function playAllInline() {
    inlineVideos.forEach(safePlay);
  }

  function pauseAllInline() {
    inlineVideos.forEach((v) => {
      try { v.pause(); } catch (_) {}
    });
  }

  inlineVideos.forEach((v) => {
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.loop = true;

    v.addEventListener("ended", () => {
      v.currentTime = 0;
      safePlay(v);
    });

    ["stalled", "waiting", "suspend", "canplay"].forEach((ev) => {
      v.addEventListener(ev, () => {
        if (v.paused) safePlay(v);
      });
    });

    v.addEventListener("pause", () => {
      if (!document.hidden && !vlboxOpen) {
        setTimeout(() => safePlay(v), 120);
      }
    });
  });

  // Start immediately on load
  playAllInline();
  window.addEventListener("load", playAllInline);

  // One-time user-gesture unlock fallback
  const unlockOnce = () => {
    playAllInline();
    window.removeEventListener("pointerdown", unlockOnce);
    window.removeEventListener("touchstart", unlockOnce);
    window.removeEventListener("keydown", unlockOnce);
  };
  window.addEventListener("pointerdown", unlockOnce, { passive: true });
  window.addEventListener("touchstart", unlockOnce, { passive: true });
  window.addEventListener("keydown", unlockOnce, { passive: true });

  // Pause ONLY when tab hidden; resume immediately when visible
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseAllInline();
    else playAllInline();
  });

  // Gentle 2s watchdog to ensure no video stays accidentally paused
  setInterval(() => {
    if (document.hidden || vlboxOpen) return;
    inlineVideos.forEach((v) => {
      if (v.paused) safePlay(v);
    });
  }, 2000);

  /* =========================================================
     2. LANGUAGE TOGGLE (EN <-> 中文)
     ========================================================= */
  const langBtn = document.getElementById("langToggle");
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    if (langBtn) langBtn.textContent = lang === "en" ? "中文" : "EN";
  }
  if (langBtn) {
    langBtn.addEventListener("click", () => applyLang(lang === "en" ? "zh" : "en"));
  }

  /* =========================================================
     3. COPY CA & TOAST
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  async function copyCA(triggerEl) {
    try {
      await navigator.clipboard.writeText(CA);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = CA;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (__) {}
      document.body.removeChild(ta);
    }
    showToast(I18N[lang].toast_copied);
    if (triggerEl && triggerEl.tagName === "BUTTON") {
      const key = triggerEl.getAttribute("data-i18n") || "copy_btn";
      triggerEl.classList.add("is-copied");
      triggerEl.textContent = I18N[lang].copied;
      setTimeout(() => {
        triggerEl.classList.remove("is-copied");
        triggerEl.textContent = I18N[lang][key] || "Copy";
      }, 1800);
    }
  }

  document.querySelectorAll("[data-copy-ca]").forEach((el) => {
    el.addEventListener("click", () => copyCA(el));
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          copyCA(el);
        }
      });
    }
  });

  /* =========================================================
     4. CHRISTMAS COUNTDOWN
     ========================================================= */
  function updateCountdown() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    if (now >= target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
    const diff = Math.max(0, target.getTime() - now.getTime());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("cdD", pad(d));
    set("cdH", pad(h));
    set("cdM", pad(m));
    set("cdS", pad(s));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     5. LIVE DEXSCREENER STATS
     ========================================================= */
  function fmtUsd(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return "--";
    if (v >= 1e9) return "$" + (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return "$" + (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return "$" + (v / 1e3).toFixed(1) + "K";
    return "$" + v.toFixed(0);
  }
  function fmtPrice(p) {
    const v = Number(p);
    if (!Number.isFinite(v)) return "--";
    if (v >= 1) return "$" + v.toFixed(3);
    if (v >= 0.01) return "$" + v.toFixed(4);
    if (v >= 0.0001) return "$" + v.toFixed(6);
    return "$" + v.toFixed(7);
  }

  async function fetchStats() {
    try {
      const res = await fetch(DEX_API, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const pair = data && data.pairs && data.pairs[0] ? data.pairs[0] : data && data.pair ? data.pair : null;
      if (!pair) return;

      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set("stPrice", fmtPrice(pair.priceUsd));
      set("stMcap", fmtUsd(pair.marketCap || pair.fdv));
      set("stLiq", fmtUsd(pair.liquidity && pair.liquidity.usd));
      set("stVol", fmtUsd(pair.volume && pair.volume.h24));

      const chg = Number(pair.priceChange && pair.priceChange.h24);
      const chgEl = document.getElementById("stChg");
      if (chgEl && Number.isFinite(chg)) {
        chgEl.textContent = (chg >= 0 ? "+" : "") + chg.toFixed(1) + "%";
        chgEl.classList.toggle("is-up", chg >= 0);
        chgEl.classList.toggle("is-down", chg < 0);
      }

      const buys = Number(pair.txns && pair.txns.h24 && pair.txns.h24.buys) || 0;
      const sells = Number(pair.txns && pair.txns.h24 && pair.txns.h24.sells) || 0;
      const total = buys + sells;
      set("bsBuys", buys.toLocaleString());
      set("bsSells", sells.toLocaleString());
      const pct = total > 0 ? Math.round((buys / total) * 100) : 50;
      set("bsRatio", pct + "% / " + (100 - pct) + "%");
      const bar = document.getElementById("bsBuyBar");
      if (bar) bar.style.width = pct + "%";
    } catch (_) {}
  }
  fetchStats();
  setInterval(fetchStats, 30000);

  /* =========================================================
     6. VIDEO & IMAGE LIGHTBOXES
     ========================================================= */
  const vlbox = document.getElementById("vlbox");
  const vlboxVideo = document.getElementById("vlboxVideo");
  const vlboxTitle = document.getElementById("vlboxTitle");
  const vlboxDl = document.getElementById("vlboxDl");
  const vlboxClose = document.getElementById("vlboxClose");
  const vlboxReplay = document.getElementById("vlboxReplay");

  function openVideoBox(el) {
    const src = el.getAttribute("data-video-src");
    if (!src || !vlbox || !vlboxVideo) return;
    vlboxOpen = true;
    pauseAllInline();
    vlboxTitle.textContent = lang === "zh" ? (el.getAttribute("data-video-zh") || el.getAttribute("data-video-title")) : el.getAttribute("data-video-title");
    vlboxDl.href = src.split("?")[0];
    vlboxVideo.src = src;
    vlboxVideo.currentTime = 0;
    vlbox.hidden = false;
    vlboxVideo.play().catch(() => {});
  }

  function closeVideoBox() {
    if (!vlbox || vlbox.hidden) return;
    vlbox.hidden = true;
    vlboxOpen = false;
    try { vlboxVideo.pause(); } catch (_) {}
    vlboxVideo.removeAttribute("src");
    vlboxVideo.load();
    playAllInline();
  }

  document.querySelectorAll("[data-video-src]").forEach((el) => {
    el.addEventListener("click", () => openVideoBox(el));
  });
  if (vlboxClose) vlboxClose.addEventListener("click", closeVideoBox);
  if (vlboxReplay) vlboxReplay.addEventListener("click", () => {
    vlboxVideo.currentTime = 0;
    vlboxVideo.play().catch(() => {});
  });
  if (vlbox) vlbox.addEventListener("click", (e) => { if (e.target === vlbox) closeVideoBox(); });

  const ilbox = document.getElementById("ilbox");
  const ilboxImg = document.getElementById("ilboxImg");
  const ilboxTitle = document.getElementById("ilboxTitle");
  const ilboxDl = document.getElementById("ilboxDl");
  const ilboxClose = document.getElementById("ilboxClose");

  function openImgBox(el) {
    const src = el.getAttribute("data-img-src");
    if (!src || !ilbox || !ilboxImg) return;
    ilboxTitle.textContent = lang === "zh" ? (el.getAttribute("data-img-zh") || el.getAttribute("data-img-title")) : el.getAttribute("data-img-title");
    ilboxImg.src = src;
    ilboxImg.alt = ilboxTitle.textContent;
    ilboxDl.href = src;
    ilbox.hidden = false;
  }
  function closeImgBox() {
    if (!ilbox || ilbox.hidden) return;
    ilbox.hidden = true;
    ilboxImg.src = "";
  }

  document.querySelectorAll("[data-img-src]").forEach((el) => {
    el.addEventListener("click", () => openImgBox(el));
  });
  if (ilboxClose) ilboxClose.addEventListener("click", closeImgBox);
  if (ilbox) ilbox.addEventListener("click", (e) => { if (e.target === ilbox) closeImgBox(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoBox();
      closeImgBox();
    }
  });
})();
