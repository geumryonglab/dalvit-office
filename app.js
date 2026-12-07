(() => {
  "use strict";

  // Local fallback seed data used ONLY when opened directly via file://
  // (where browser CORS blocks fetch() to local JSON files).
  const FALLBACK_CONFIG = {
    channelId: "UCflosI-CJYSD8Gp4qM9lW_Q",
    showSubscribers: false,
    businessEmail: "dalvit.biz@gmail.com",
    counterEndpoint: "https://dalvit-site-counter.sunkyu-yun.workers.dev/hit",
  };

  const FALLBACK_METRICS = {
    auto: {
      viewCount: 118420,
      videoCount: 54,
      updatedAt: "2026-12-06T09:00:00+09:00",
      latestVideos: [
        {
          id: "seed-01",
          title: "뻔한 압긍은 뺐습니다｜독특한 시스템 하나로 밤새게 만든 스팀 숨은 명작 TOP 10",
          thumbnail: "",
          publishedAt: "2026-12-03T04:30:00Z",
          url: "https://www.youtube.com/channel/UCflosI-CJYSD8Gp4qM9lW_Q/videos",
        },
        {
          id: "seed-02",
          title: "첫 30분 만에 감이 왔습니다｜메커니즘 완성도로 승부하는 신작 인디 덱빌딩 집중 리뷰",
          thumbnail: "",
          publishedAt: "2026-11-30T09:00:00Z",
          url: "https://www.youtube.com/channel/UCflosI-CJYSD8Gp4qM9lW_Q/videos",
        },
        {
          id: "seed-03",
          title: "할인 때 안 사면 손해｜지금 스팀에서 가장 저평가된 전략·로그라이크 추천 큐레이션",
          thumbnail: "",
          publishedAt: "2026-11-27T04:30:00Z",
          url: "https://www.youtube.com/channel/UCflosI-CJYSD8Gp4qM9lW_Q/videos",
        },
      ],
    },
    manual: {
      watchTimeHours: "1,800h+",
      topCurationViews: "35,000+",
      browseTrafficPct: "67.5%",
    },
  };

  // Localized EN preview titles for initial seed placeholders only.
  // Live YouTube API videos always display their authentic published titles.
  const SEED_EN_TITLES = {
    "seed-01": "Beyond the Obvious | 10 Hidden Steam Gems With Unforgettable Core Mechanics",
    "seed-02": "Hooked in 30 Minutes | Deep-Dive Review of a Mechanics-First Indie Deckbuilder",
    "seed-03": "Steam Sale Picks | Underrated Strategy & Roguelike Curations Worth Your Night",
  };

  const I18N = {
    ko: {
      metaTitle: "달빛용병사무소 | Dalvit Mercenary Office — 공식 허브 & 미디어 킷",
      metaDesc: "종합 게임 크리에이터 & 스트리머 달빛용병사무소(Dalvit Mercenary Office) 공식 허브 및 비즈니스 미디어 킷.",
      "nav.metrics": "채널 지표",
      "nav.direction": "방향성",
      "nav.dispatches": "최신 영상",
      "nav.business": "협업 문의",

      "hero.hostTag": "HOST // 금단장 · GUILD MASTER",
      "hero.title": "달빛용병사무소",
      "hero.subtitle":
        "\"피지컬은 조금 닳았지만, 게임을 보는 눈은 여전히 날카롭습니다. 재밌으면 밤을 새워 파고들고, 아니면 미련 없이 철수합니다.\"",
      "hero.ctaPrimary": "유튜브 구독하기",
      "hero.ctaSecondary": "협업·스폰서 문의",
      "hero.channelsLabel": "공식 채널",

      "dossier.focusLabel": "CURATION FOCUS",
      "dossier.focusValue": "PC·스팀·인디 종합 게임 큐레이션 & 리뷰",
      "dossier.cadenceLabel": "CONTENT PIPELINE",
      "dossier.cadenceValue": "주 3~4회 롱폼 + 쇼츠·릴스 멀티유즈",
      "dossier.liveLabel": "LIVE ECOSYSTEM",
      "dossier.liveValue": "YouTube Live × SOOP 실시간 검증",
      "dossier.bizLabel": "B2B DESK",

      "metrics.title": "라이브 채널 지표",
      "metrics.desc":
        "매일 자동 동기화되는 채널 성과와 검증된 핵심 오디언스 지표를 투명하게 공개합니다.",
      "metrics.viewsLabel": "누적 조회수",
      "metrics.viewsSub": "YouTube Data API 매일 자동 집계",
      "metrics.watchLabel": "누적 시청시간",
      "metrics.watchSub": "롱폼 중심의 깊은 몰입 시청 성과",
      "metrics.topLabel": "대표 큐레이션 성과",
      "metrics.topSub": "단일 큐레이션 콘텐츠 최고 조회수",
      "metrics.browseLabel": "탐색 유입 비중",
      "metrics.browseSub": "알고리즘 홈·탐색 추천 기반 유입력",
      "metrics.subsLabel": "구독자 수",
      "metrics.subsSub": "YouTube Data API 매일 자동 집계",

      "direction.title": "채널 방향성",
      "direction.desc":
        "단순 신작 소개를 넘어, 게임의 본질적인 재미를 발굴하고 전 채널로 확산하는 구조적 큐레이션 시스템을 운영합니다.",
      "direction.card1Title": "뻔한 압긍 탈피",
      "direction.card1Body":
        "대형작·유행작 나열 대신 독특한 메커니즘과 숨은 명작을 발굴하는 격주 특별 기획.",
      "direction.card1Tag1": "격주 특별 기획",
      "direction.card1Tag2": "숨은 명작 발굴",
      "direction.card2Title": "롱폼·쇼츠·릴스 순환",
      "direction.card2Body":
        "주 3~4회 롱폼 리뷰·TOP 10 선공개 후, 파생 쇼츠와 인스타그램 릴스로 유입을 극대화하는 멀티유즈 전략.",
      "direction.card2Tag1": "주 3~4회 롱폼",
      "direction.card2Tag2": "쇼츠·릴스 확산",
      "direction.card3Title": "유튜브 & SOOP 라이브",
      "direction.card3Body":
        "실시간 플레이 검증과 공개 다시보기 아카이브를 통한 진정성 있는 게임 검증.",
      "direction.card3Tag1": "실시간 플레이 검증",
      "direction.card3Tag2": "공개 VOD 아카이브",

      "dispatches.title": "최신 업로드 영상",
      "dispatches.desc":
        "유튜브 채널의 최신 큐레이션 및 리뷰 업로드 3편을 자동으로 불러옵니다.",
      "dispatches.viewAll": "채널 전체 보기",
      "dispatches.watch": "YouTube에서 보기",
      "dispatches.seedTag": "PREVIEW",
      "dispatches.empty": "아직 불러온 영상이 없습니다. 유튜브 채널에서 최신 업로드를 확인하세요.",

      "business.title": "비즈니스 & 협업 안내",
      "business.desc":
        "국내외 게임 개발사·퍼블리셔를 위한 맞춤형 협업 패키지입니다. 세부 범위와 일정은 메일로 유연하게 협의합니다.",
      "business.pkg1Badge": "LONG-FORM",
      "business.pkg1Sub": "단독 집중 리뷰 롱폼",
      "business.pkg1Desc":
        "핵심 게임플레이 루프와 메커니즘의 강점을 깊이 있게 분석해 한국 게이머에게 명확한 플레이 동기를 전달합니다.",
      "business.pkg1Item1": "게임 본연의 재미·시스템 중심 심층 구성",
      "business.pkg1Item2": "공식 스토어(Steam 등) 및 찜하기(Wishlist) 링크 고정",
      "business.pkg1Item3": "한국어 시청자 맞춤 패키징(제목·썸네일)",
      "business.pkg2Badge": "LIVE STREAM",
      "business.pkg2Sub": "유튜브 & SOOP 실시간 플레이",
      "business.pkg2Desc":
        "유튜브 라이브와 SOOP 동시 송출을 통해 실제 플레이 감각을 시청자와 실시간으로 검증하고 소통합니다.",
      "business.pkg2Item1": "유튜브 라이브 & SOOP 실시간 플레이 시연",
      "business.pkg2Item2": "데모·얼리액세스·정식 출시 빌드 현장 피드백",
      "business.pkg2Item3": "방송 종료 후 공개 다시보기 아카이브 유지",
      "business.pkg3Badge": "MULTI-USE",
      "business.pkg3Sub": "파생 쇼츠 + 인스타 릴스 멀티유즈",
      "business.pkg3Desc":
        "본편의 핵심 하이라이트를 세로형 숏폼으로 재가공해 유튜브 쇼츠와 인스타그램 릴스로 동시 확산합니다.",
      "business.pkg3Item1": "고밀도 핵심 훅 기반 파생 유튜브 쇼츠 제작",
      "business.pkg3Item2": "인스타그램 릴스(@dalvit.office) 동시 배포",
      "business.pkg3Item3": "개발사 공식 계정 태그 및 본편 유입 브리지",
      "business.contactNote":
        "게임 키(Steam 등), 데모 빌드, 프리뷰 엠바고, 스폰서십 및 브랜디드 협업 문의를 환영합니다. (한국어 / English 대응)",
      "business.copyEmail": "이메일 복사",
      "business.copied": "복사 완료 ✓",
      "business.gmailCompose": "Gmail 작성 ↗",
      "business.sendEmail": "메일 앱 열기",
      "business.mailSubject": "[달빛용병사무소] 협업 / 스폰서십 문의",
      "toast.copied": "이메일 복사 완료: ",
      "toast.mailtoFallback": "기본 메일 앱이 연결되지 않아 이메일을 복사했습니다: ",
      "toast.copyFailed": "복사에 실패했습니다. 직접 선택해 복사해 주세요.",
    },
    en: {
      metaTitle: "Dalvit Mercenary Office — Gaming Creator & Streamer (KR) Media Kit",
      metaDesc: "Gaming Creator & Streamer (KR). Sharp eyes for mechanics and true fun — deep-dive game curation hub and B2B media kit.",
      "nav.metrics": "Metrics",
      "nav.direction": "Direction",
      "nav.dispatches": "Dispatches",
      "nav.business": "Business",

      "hero.hostTag": "HOST // GEUMDANJANG · GUILD MASTER",
      "hero.title": "Dalvit Mercenary Office",
      "hero.subtitle":
        "\"Sharp eyes for mechanics and true fun. Deep-dive game curation & live showcase for Korean gamers.\"",
      "hero.ctaPrimary": "Subscribe on YouTube",
      "hero.ctaSecondary": "Business Inquiry",
      "hero.channelsLabel": "CHANNELS",

      "dossier.focusLabel": "CURATION FOCUS",
      "dossier.focusValue": "PC · Steam · Indie & All-Genre Deep Reviews",
      "dossier.cadenceLabel": "CONTENT PIPELINE",
      "dossier.cadenceValue": "3–4x Weekly Long-Form + Shorts & Reels",
      "dossier.liveLabel": "LIVE ECOSYSTEM",
      "dossier.liveValue": "YouTube Live × SOOP Hands-On Play",
      "dossier.bizLabel": "B2B DESK",

      "metrics.title": "Live Channel Metrics",
      "metrics.desc":
        "Daily auto-synced YouTube telemetry alongside verified long-form retention and discovery benchmarks.",
      "metrics.viewsLabel": "Total Channel Views",
      "metrics.viewsSub": "Auto-synced daily via YouTube Data API",
      "metrics.watchLabel": "Total Watch Time",
      "metrics.watchSub": "High-retention long-form viewing depth",
      "metrics.topLabel": "Top Curation Hit",
      "metrics.topSub": "Peak reach on a single curation feature",
      "metrics.browseLabel": "Browse Traffic Share",
      "metrics.browseSub": "Strong algorithmic Home & Browse discovery",
      "metrics.subsLabel": "Subscribers",
      "metrics.subsSub": "Auto-synced daily via YouTube Data API",

      "direction.title": "Curation Direction",
      "direction.desc":
        "A structured curation engine designed to spotlight standout game mechanics and maximize discovery across Korean gamers.",
      "direction.card1Title": "Beyond the Obvious",
      "direction.card1Body":
        "Bi-weekly curated specials uncovering distinctive mechanics and hidden indie gems beyond mainstream charts.",
      "direction.card1Tag1": "BI-WEEKLY SPECIAL",
      "direction.card1Tag2": "HIDDEN GEMS",
      "direction.card2Title": "Full-Funnel Content Loop",
      "direction.card2Body":
        "3–4 weekly long-form reviews and TOP 10 curations amplified across derivative YouTube Shorts and Instagram Reels.",
      "direction.card2Tag1": "3–4X WEEKLY LONG-FORM",
      "direction.card2Tag2": "SHORTS + REELS",
      "direction.card3Title": "Live × VOD Ecosystem",
      "direction.card3Body":
        "Authentic hands-on game verification through live YouTube & SOOP gameplay sessions backed by public replay archives.",
      "direction.card3Tag1": "LIVE VERIFICATION",
      "direction.card3Tag2": "PUBLIC VOD ARCHIVE",

      "dispatches.title": "Latest Dispatches",
      "dispatches.desc":
        "Automatically synced feed of the three most recent uploads from Dalvit Mercenary Office.",
      "dispatches.viewAll": "View All on YouTube",
      "dispatches.watch": "Watch on YouTube",
      "dispatches.seedTag": "PREVIEW",
      "dispatches.empty": "No videos synced yet. Visit the YouTube channel for the latest uploads.",

      "business.title": "Business & Collaboration",
      "business.desc":
        "Tailored collaboration packages for Korean and global game developers and publishers. Scope and schedule arranged via email.",
      "business.pkg1Badge": "LONG-FORM",
      "business.pkg1Sub": "Standalone Deep-Dive Long-Form Video",
      "business.pkg1Desc":
        "Focused analysis of core gameplay loops and mechanics that gives Korean gamers a clear reason to wishlist and play.",
      "business.pkg1Item1": "Mechanics-first editorial breakdown & honest framing",
      "business.pkg1Item2": "Pinned official store (Steam, etc.) & wishlist CTA links",
      "business.pkg1Item3": "Localized Korean title & thumbnail packaging",
      "business.pkg2Badge": "LIVE STREAM",
      "business.pkg2Sub": "Real-Time Gameplay on YouTube & SOOP",
      "business.pkg2Desc":
        "Live interactive playtests streamed simultaneously to YouTube Live and SOOP for unfiltered community engagement.",
      "business.pkg2Item1": "Simulcast hands-on play on YouTube Live & SOOP",
      "business.pkg2Item2": "Demo, Early Access, or Launch build live showcase",
      "business.pkg2Item3": "Permanent public replay archive after stream ends",
      "business.pkg3Badge": "MULTI-USE",
      "business.pkg3Sub": "YouTube Shorts + Instagram Reels Multi-Use",
      "business.pkg3Desc":
        "High-retention vertical highlight cuts distributed across YouTube Shorts and Instagram Reels to extend campaign reach.",
      "business.pkg3Item1": "Hook-driven derivative YouTube Shorts cuts",
      "business.pkg3Item2": "Cross-posted to Instagram Reels (@dalvit.office)",
      "business.pkg3Item3": "Official studio tagging & funnel back to long-form",
      "business.contactNote":
        "Review keys (Steam & more), demo builds, preview embargoes, sponsorships, and custom campaigns welcome. Inquiries accepted in English or Korean.",
      "business.copyEmail": "Copy Email",
      "business.copied": "Copied ✓",
      "business.gmailCompose": "Open in Gmail ↗",
      "business.sendEmail": "Mail App",
      "business.mailSubject": "[Dalvit Office] Business / Collaboration Inquiry",
      "toast.copied": "Email copied: ",
      "toast.mailtoFallback": "No default mail app detected — email copied: ",
      "toast.copyFailed": "Copy failed. Please select and copy the email manually.",
    },
  };

  const state = {
    lang: "ko",
    config: FALLBACK_CONFIG,
    metrics: FALLBACK_METRICS,
    toastTimer: null,
    copyResetTimer: null,
  };

  function t(key) {
    const dict = I18N[state.lang] || I18N.ko;
    if (dict[key] !== undefined) return dict[key];
    if (I18N.ko[key] !== undefined) return I18N.ko[key];
    return key;
  }

  function formatNumber(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return String(value != null ? value : "—");
    return new Intl.NumberFormat("en-US").format(num);
  }

  function formatDateYMD(isoString) {
    if (!isoString || typeof isoString !== "string") return "2026-12-06";
    const match = isoString.match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) return match[1];
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return isoString;
    const y = parsed.getFullYear();
    const m = String(parsed.getMonth() + 1).padStart(2, "0");
    const d = String(parsed.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDisplayDate(isoString) {
    const ymd = formatDateYMD(isoString);
    return ymd.replace(/-/g, ".");
  }

  function parsePercent(pctStr) {
    const parsed = Number.parseFloat(String(pctStr != null ? pctStr : "0").replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(parsed)) return 0;
    return Math.max(0, Math.min(100, parsed));
  }

  async function fetchJsonWithFallback(path, fallback) {
    try {
      const response = await fetch(path, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (_err) {
      return fallback;
    }
  }

  function siteCounterEnabled() {
    return location.protocol !== "file:"
      && location.hostname !== "localhost"
      && location.hostname !== "127.0.0.1"
      && location.origin === "https://geumryonglab.github.io"
      && Boolean(state.config.counterEndpoint);
  }

  async function sendCounterHit(type) {
    if (!siteCounterEnabled()) return false;
    try {
      const response = await fetch(state.config.counterEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({ type, lang: state.lang }),
        keepalive: true,
        credentials: "omit",
        referrerPolicy: "no-referrer",
      });
      return response.ok;
    } catch (_err) {
      return false;
    }
  }

  async function trackSiteVisit() {
    if (!siteCounterEnabled()) return;
    const key = "dalvit_visit_day";
    const day = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    let reserved = false;
    try {
      if (window.localStorage.getItem(key) === day) return;
      window.localStorage.setItem(key, day);
      reserved = true;
    } catch (_err) {
      // Some browsers deny storage access.
    }

    if (!await sendCounterHit("visit") && reserved) {
      try {
        if (window.localStorage.getItem(key) === day) window.localStorage.removeItem(key);
      } catch (_err) {
        // Tracking must never interrupt the page.
      }
    }
  }

  function initLogoFallback() {
    const brand = document.getElementById("brand-link");
    const img = document.getElementById("brand-logo-img");
    const fallback = document.getElementById("brand-logo-fallback");
    if (!brand || !img || !fallback) return;

    const showImage = () => {
      if (img.naturalWidth > 0) {
        brand.classList.add("has-logo-img");
        fallback.setAttribute("aria-hidden", "true");
      }
    };

    const showFallback = () => {
      brand.classList.remove("has-logo-img");
      fallback.setAttribute("aria-hidden", "false");
    };

    if (img.complete) {
      if (img.naturalWidth > 0) showImage();
      else showFallback();
    } else {
      img.addEventListener("load", showImage, { once: true });
      img.addEventListener("error", showFallback, { once: true });
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("metaTitle");

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("metaDesc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateConfigBindings();
  }

  function updateConfigBindings() {
    const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
    const channelId = state.config.channelId || FALLBACK_CONFIG.channelId;

    const emailDisplay = document.getElementById("business-email-display");
    if (emailDisplay) emailDisplay.textContent = email;

    const dossierEmail = document.getElementById("dossier-email-link");
    if (dossierEmail) dossierEmail.textContent = email;

    const mailtoBtn = document.getElementById("mailto-btn");
    const subject = encodeURIComponent(t("business.mailSubject"));
    if (mailtoBtn) {
      mailtoBtn.setAttribute("href", `mailto:${email}?subject=${subject}`);
    }

    const gmailBtn = document.getElementById("gmail-btn");
    if (gmailBtn) {
      gmailBtn.setAttribute(
        "href",
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}`
      );
    }

    const heroSubBtn = document.getElementById("hero-subscribe-btn");
    if (heroSubBtn) {
      heroSubBtn.setAttribute(
        "href",
        `https://www.youtube.com/channel/${channelId}/?sub_confirmation=1`
      );
    }

    const allLink = document.getElementById("dispatches-all-link");
    if (allLink) {
      allLink.setAttribute("href", `https://www.youtube.com/channel/${channelId}/videos`);
    }
  }

  function createMetricCard(card) {
    const article = document.createElement("article");
    article.className = "metric-card hud-frame";

    const corners = document.createElement("span");
    corners.className = "hud-corners";
    corners.setAttribute("aria-hidden", "true");
    article.appendChild(corners);

    const top = document.createElement("div");
    top.className = "metric-card__top";

    const code = document.createElement("span");
    code.className = "metric-code";
    code.textContent = card.code;

    const pill = document.createElement("span");
    pill.className = `metric-pill ${card.pillClass || ""}`.trim();
    pill.textContent = card.badge;

    top.append(code, pill);

    const valueWrap = document.createElement("div");
    valueWrap.className = `metric-value ${card.valueClass || ""}`.trim();

    const valueNum = document.createElement("span");
    valueNum.textContent = card.value;
    valueWrap.appendChild(valueNum);

    if (card.unit) {
      const unit = document.createElement("span");
      unit.className = "metric-unit";
      unit.textContent = card.unit;
      valueWrap.appendChild(unit);
    }

    const body = document.createElement("div");
    body.appendChild(valueWrap);

    if (typeof card.progressPct === "number") {
      const bar = document.createElement("div");
      bar.className = "metric-bar";
      bar.setAttribute("aria-hidden", "true");

      const fill = document.createElement("div");
      fill.className = "metric-bar__fill";
      fill.style.width = `${card.progressPct}%`;
      bar.appendChild(fill);
      body.appendChild(bar);
    }

    const footer = document.createElement("div");
    footer.className = "metric-footer";

    const label = document.createElement("h3");
    label.className = "metric-label";
    label.textContent = card.label;

    const sub = document.createElement("p");
    sub.className = "metric-sub";
    sub.textContent = card.sub;

    footer.append(label, sub);

    article.append(top, body, footer);
    return article;
  }

  function renderMetrics() {
    const grid = document.getElementById("metrics-grid");
    const updatedEl = document.getElementById("metrics-updated-date");
    if (!grid) return;

    const auto = state.metrics.auto || FALLBACK_METRICS.auto;
    const manual = state.metrics.manual || FALLBACK_METRICS.manual;

    if (updatedEl) {
      const formatted = formatDateYMD(auto.updatedAt);
      updatedEl.textContent = formatted;
      updatedEl.setAttribute("datetime", formatted);
    }

    const topViewsRaw = String(manual.topCurationViews != null ? manual.topCurationViews : "35,000+").trim();
    const topViewsClean = topViewsRaw.replace(/\s*views$/i, "");
    const browsePctStr = String(manual.browseTrafficPct != null ? manual.browseTrafficPct : "67.5%").trim();

    const cards = [
      {
        code: "M-01",
        badge: "AUTO",
        pillClass: "metric-pill--cyan",
        value: formatNumber(auto.viewCount),
        label: t("metrics.viewsLabel"),
        sub: t("metrics.viewsSub"),
      },
      {
        code: "M-02",
        badge: "RETENTION",
        pillClass: "metric-pill--violet",
        value: String(manual.watchTimeHours != null ? manual.watchTimeHours : "1,800h+"),
        label: t("metrics.watchLabel"),
        sub: t("metrics.watchSub"),
      },
      {
        code: "M-03",
        badge: "PEAK HIT",
        pillClass: "metric-pill--gold",
        value: topViewsClean,
        unit: "Views",
        valueClass: "metric-value--gold",
        label: t("metrics.topLabel"),
        sub: t("metrics.topSub"),
      },
      {
        code: "M-04",
        badge: "BROWSE",
        pillClass: "metric-pill--green",
        value: browsePctStr,
        valueClass: "metric-value--green",
        progressPct: parsePercent(browsePctStr),
        label: t("metrics.browseLabel"),
        sub: t("metrics.browseSub"),
      },
    ];

    // Strict subscriber visibility gate: NEVER render unless config.showSubscribers === true.
    if (state.config.showSubscribers === true && auto.subscriberCount != null) {
      cards.push({
        code: "M-05",
        badge: "AUTO",
        pillClass: "metric-pill--cyan",
        value: formatNumber(auto.subscriberCount),
        label: t("metrics.subsLabel"),
        sub: t("metrics.subsSub"),
      });
    }

    grid.classList.toggle("metrics-grid--5", cards.length > 4);
    grid.replaceChildren(...cards.map(createMetricCard));
  }

  function createFallbackThumb(index, isSeed) {
    const wrap = document.createElement("div");
    wrap.className = "dispatch-fallback";

    const top = document.createElement("div");
    top.className = "dispatch-fallback__top";

    const code = document.createElement("span");
    code.textContent = `DISPATCH // 0${index + 1}`;

    const badge = document.createElement("span");
    badge.className = "dispatch-fallback__badge";
    badge.textContent = isSeed ? t("dispatches.seedTag") : "YOUTUBE";

    top.append(code, badge);

    const center = document.createElement("div");
    center.className = "dispatch-fallback__center";
    center.innerHTML = `
      <span class="dispatch-fallback__play" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="8 5 20 12 8 19 8 5"/>
        </svg>
      </span>
    `;

    const bottom = document.createElement("div");
    bottom.className = "dispatch-fallback__bottom";

    const brand = document.createElement("span");
    brand.textContent = "DALVIT // OFFICE";

    const ratio = document.createElement("span");
    ratio.textContent = "16:9 HD";

    bottom.append(brand, ratio);
    wrap.append(top, center, bottom);
    return wrap;
  }

  function renderDispatches() {
    const grid = document.getElementById("dispatches-grid");
    if (!grid) return;

    const auto = state.metrics.auto || FALLBACK_METRICS.auto;
    const videos = Array.isArray(auto.latestVideos) ? auto.latestVideos.slice(0, 3) : [];

    if (videos.length === 0) {
      const empty = document.createElement("div");
      empty.className = "contact-card";
      empty.textContent = t("dispatches.empty");
      grid.replaceChildren(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    videos.forEach((video, index) => {
      const isSeed = typeof video.id === "string" && video.id.startsWith("seed-");
      const displayTitle =
        state.lang === "en" && isSeed && SEED_EN_TITLES[video.id]
          ? SEED_EN_TITLES[video.id]
          : video.title || "Dalvit Mercenary Office Dispatch";

      const link = document.createElement("a");
      link.className = "dispatch-card";
      link.href =
        video.url ||
        `https://www.youtube.com/channel/${state.config.channelId || FALLBACK_CONFIG.channelId}/videos`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const thumbBox = document.createElement("div");
      thumbBox.className = "dispatch-thumb";

      if (video.thumbnail && typeof video.thumbnail === "string" && video.thumbnail.trim() !== "") {
        const img = document.createElement("img");
        img.className = "dispatch-thumb__img";
        img.src = video.thumbnail;
        img.alt = displayTitle;
        img.loading = "lazy";
        img.decoding = "async";

        img.addEventListener(
          "error",
          () => {
            thumbBox.replaceChildren(createFallbackThumb(index, isSeed));
          },
          { once: true }
        );

        const overlay = document.createElement("div");
        overlay.className = "dispatch-thumb__overlay";
        overlay.setAttribute("aria-hidden", "true");
        overlay.innerHTML = `
          <span class="dispatch-play-pill">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="8 5 20 12 8 19 8 5"/>
            </svg>
          </span>
        `;

        thumbBox.append(img, overlay);
      } else {
        thumbBox.appendChild(createFallbackThumb(index, isSeed));
      }

      const body = document.createElement("div");
      body.className = "dispatch-body";

      const meta = document.createElement("div");
      meta.className = "dispatch-meta";

      const timeEl = document.createElement("time");
      timeEl.setAttribute("datetime", formatDateYMD(video.publishedAt));
      timeEl.textContent = formatDisplayDate(video.publishedAt);

      const platform = document.createElement("span");
      platform.className = "dispatch-meta__platform";
      platform.textContent = `YT // 0${index + 1}`;

      meta.append(timeEl, platform);

      const titleEl = document.createElement("h3");
      titleEl.className = "dispatch-title";
      titleEl.textContent = displayTitle;

      const cta = document.createElement("span");
      cta.className = "dispatch-cta";

      const ctaText = document.createElement("span");
      ctaText.textContent = t("dispatches.watch");

      const arrow = document.createElement("span");
      arrow.className = "dispatch-cta__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";

      cta.append(ctaText, arrow);

      body.append(meta, titleEl, cta);
      link.append(thumbBox, body);
      fragment.appendChild(link);
    });

    grid.replaceChildren(fragment);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    const msg = document.getElementById("toast-message");
    if (!toast || !msg) return;

    msg.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    if (!ok) throw new Error("execCommand copy failed");
    return true;
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    if (!btn || !label) return;

    btn.addEventListener("click", async () => {
      const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
      try {
        await copyText(email);
        void sendCounterHit("email_copy");
        btn.classList.add("is-copied");
        label.textContent = t("business.copied");
        showToast(`${t("toast.copied")}${email}`);

        window.clearTimeout(state.copyResetTimer);
        state.copyResetTimer = window.setTimeout(() => {
          btn.classList.remove("is-copied");
          label.textContent = t("business.copyEmail");
        }, 2200);
      } catch (_err) {
        showToast(t("toast.copyFailed"));
      }
    });
  }

  function initMailtoFallback() {
    const mailtoBtn = document.getElementById("mailto-btn");
    if (!mailtoBtn) return;

    mailtoBtn.addEventListener("click", () => {
      const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
      let leftWindow = false;

      const onBlurOrHide = () => {
        leftWindow = true;
      };

      window.addEventListener("blur", onBlurOrHide, { once: true });
      document.addEventListener("visibilitychange", onBlurOrHide, { once: true });

      window.setTimeout(async () => {
        window.removeEventListener("blur", onBlurOrHide);
        document.removeEventListener("visibilitychange", onBlurOrHide);

        if (!leftWindow && document.hasFocus()) {
          try {
            await copyText(email);
            void sendCounterHit("email_copy");
            showToast(`${t("toast.mailtoFallback")}${email}`);
          } catch (_err) {
            showToast(t("toast.copyFailed"));
          }
        }
      }, 750);
    });
  }

  function initLanguageToggle() {
    try {
      const saved = window.localStorage.getItem("dalvit_lang");
      if (saved === "ko" || saved === "en") {
        state.lang = saved;
      }
    } catch (_err) {
      // Ignore storage access restrictions (e.g. strict file:// sandboxes)
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang !== "ko" && nextLang !== "en") return;
        if (nextLang === state.lang) return;

        state.lang = nextLang;
        try {
          window.localStorage.setItem("dalvit_lang", nextLang);
        } catch (_err) {
          // Ignore storage error
        }

        const copyBtn = document.getElementById("copy-email-btn");
        if (copyBtn) copyBtn.classList.remove("is-copied");

        applyStaticTranslations();
        renderMetrics();
        renderDispatches();
      });
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  async function bootstrap() {
    initLogoFallback();
    initLanguageToggle();
    initCopyEmail();
    initMailtoFallback();
    initSmoothScroll();

    const [configData, metricsData] = await Promise.all([
      fetchJsonWithFallback("./data/config.json", FALLBACK_CONFIG),
      fetchJsonWithFallback("./data/metrics.json", FALLBACK_METRICS),
    ]);

    state.config = { ...FALLBACK_CONFIG, ...(configData || {}) };
    state.metrics = {
      auto: { ...FALLBACK_METRICS.auto, ...((metricsData && metricsData.auto) || {}) },
      manual: { ...FALLBACK_METRICS.manual, ...((metricsData && metricsData.manual) || {}) },
    };

    applyStaticTranslations();
    renderMetrics();
    renderDispatches();
    void trackSiteVisit();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
