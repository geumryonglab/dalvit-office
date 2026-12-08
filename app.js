(() => {
  "use strict";

  const FALLBACK_CONFIG = {
    channelId: "UCflosI-CJYSD8Gp4qM9lW_Q",
    showSubscribers: false,
    businessEmail: "dalvit.biz@gmail.com",
    counterEndpoint: "https://dalvit-site-counter.sunkyu-yun.workers.dev/hit",
  };

  const FALLBACK_METRICS = {
    auto: {
      viewCount: 327239,
      videoCount: 198,
      updatedAt: "2026-12-07T09:46:01+09:00",
      latestVideos: [
        {
          id: "dQGCDaHgDLc",
          title: "혼자 8시간 삽질하다 친구랑 켜니 갓겜 [래틀크루]",
          thumbnail: "https://i.ytimg.com/vi/dQGCDaHgDLc/maxresdefault.jpg",
          publishedAt: "2026-12-06T08:00:02Z",
          url: "https://www.youtube.com/watch?v=dQGCDaHgDLc",
        },
        {
          id: "3_N8OpoYBmA",
          title: "할 게임 없다더니 대반전?! 조용히 반응 터진 정식 출시 신작 총정리",
          thumbnail: "https://i.ytimg.com/vi/3_N8OpoYBmA/maxresdefault.jpg",
          publishedAt: "2026-12-05T02:30:13Z",
          url: "https://www.youtube.com/watch?v=3_N8OpoYBmA",
        },
        {
          id: "m0emWaTc1Gg",
          title: "모듈 갈아끼우는 스팀 신작 액션 로그라이트! ㅣ 래틀크루 (Rattlecrew)",
          thumbnail: "https://i.ytimg.com/vi/m0emWaTc1Gg/maxresdefault.jpg",
          publishedAt: "2026-12-04T20:29:47Z",
          url: "https://www.youtube.com/watch?v=m0emWaTc1Gg",
        },
      ],
    },
    manual: {
      watchTimeHours: "1,800h+",
      topCurationViews: "35,000+",
      browseTrafficPct: "67.5%",
    },
  };

  const I18N = {
    ko: {
      metaTitle: "달빛용병사무소 — 직접 깨보고, 진짜만 남깁니다",
      metaDesc: "스팀·인디 종합 게임 크리에이터 달빛용병사무소(Dalvit Mercenary Office) 공식 허브 및 협업 안내.",
      "a11y.skip": "본문으로 바로가기",
      "brand.name": "달빛용병사무소",

      "nav.dispatches": "최신 영상",
      "nav.formats": "콘텐츠",
      "nav.standards": "리뷰 기준",
      "nav.business": "협업 안내",
      "nav.cta": "협업 문의",

      "hero.eyebrow": "STEAM CURATION · HONEST PLAY · KR",
      "hero.headline": "직접 깨보고,<br>진짜만 남깁니다.",
      "hero.subtitle":
        "피지컬은 조금 닳았지만, 게임을 보는 눈은 여전히 날카롭습니다. 재밌으면 밤을 새워 파고들고, 아니면 미련 없이 철수합니다.",
      "hero.ctaPrimary": "유튜브 구독하기",
      "hero.ctaSecondary": "협업 · 게임 키 문의",
      "hero.hostName": "금단장",
      "hero.hostRole": "달빛용병사무소 · PC·스팀 게임 크리에이터",

      "metrics.eyebrow": "LIVE CHANNEL TELEMETRY",
      "metrics.updatedPrefix": "기준일",
      "metrics.viewsLabel": "누적 조회수",
      "metrics.viewsSub": "YouTube Data API 매일 자동 집계",
      "metrics.watchLabel": "누적 시청시간",
      "metrics.watchSub": "롱폼 중심의 몰입 시청 성과",
      "metrics.topLabel": "큐레이션 최고 조회수",
      "metrics.topSub": "단일 스팀 큐레이션 최고 도달",
      "metrics.browseLabel": "탐색·추천 유입",
      "metrics.browseSub": "유튜브 홈·탐색 알고리즘 유입 비중",
      "metrics.subsLabel": "구독자 수",
      "metrics.subsSub": "YouTube Data API 매일 자동 집계",

      "dispatches.title": "최근에 파고든 게임들.",
      "dispatches.desc":
        "단독 리뷰와 TOP 10 큐레이션 최신 3편씩을 매일 자동으로 동기화합니다.",
      "dispatches.tabReview": "단독 리뷰",
      "dispatches.tabTop10": "TOP 10 큐레이션",
      "dispatches.viewAll": "유튜브 전체 보기",
      "dispatches.latest": "LATEST",
      "dispatches.watch": "YouTube에서 보기",
      "dispatches.empty": "해당 카테고리에 동기화된 영상이 아직 없습니다. 유튜브 채널에서 전체 업로드를 확인하세요.",
      "dispatches.subPitch":
        "매주 3~4편, 스팀 신작부터 숨은 인디 명작까지 직접 플레이한 기록만 올립니다.",
      "dispatches.subCta": "새 영상 놓치지 않기",

      "formats.title": "단순 신작 나열이 아니라,\n할 만한 이유를 찾습니다.",
      "formats.desc":
        "롱폼 리뷰와 테마 큐레이션을 중심에 두고, 라이브와 숏폼까지 하나의 흐름으로 연결합니다.",
      "formats.item1Title": "단독 집중 리뷰",
      "formats.item1Desc":
        "핵심 플레이 루프와 메커니즘, 손맛과 호불호까지 직접 부딪혀 보고 한국 게이머가 찜할지 말지 결정할 기준을 정리합니다.",
      "formats.item1Meta": "Long-Form · Mechanics · Honest Verdict",
      "formats.item2Title": "뻔한 압긍을 뺀 큐레이션",
      "formats.item2Desc":
        "누구나 아는 대작만 반복하는 대신, 독특한 시스템과 확실한 취향을 가진 스팀 숨은 명작을 격주 특별 기획과 TOP 10 포맷으로 발굴합니다.",
      "formats.item2Meta": "Steam TOP 10 · Hidden Gems · Bi-Weekly Special",
      "formats.item3Title": "실시간 검증과 숏폼 확산",
      "formats.item3Desc":
        "유튜브 라이브와 SOOP에서 데모·신작을 날것 그대로 플레이하고, 본편의 핵심 순간은 유튜브 쇼츠와 인스타그램 릴스(@dalvit.office)로 확장해 더 많은 게이머에게 닿게 합니다.",
      "formats.item3Meta": "YouTube Live · SOOP · Shorts & Reels",

      "standards.title": "추천에는 기준이,\n협업에는 원칙이 있습니다.",
      "standards.desc":
        "시청자가 채널을 믿고 게임을 고를 수 있어야, 함께하는 개발사와 퍼블리셔에게도 진짜 성과가 돌아간다고 믿습니다.",
      "standards.s1Title": "직접 검증 · 선별 기준",
      "standards.s1Body":
        "보도자료 대독이나 억지 과장을 지양합니다. 단독 리뷰와 라이브는 직접 플레이로 검증하고, 큐레이션은 메커니즘과 재미가 뚜렷한 작품만 엄선해 소개합니다.",
      "standards.s1Note": "단독 리뷰 직접 플레이 · 큐레이션 엄선 기준",
      "standards.s2Title": "투명한 고지 원칙",
      "standards.s2Body":
        "무상 게임 키(Steam Key), 프리뷰 빌드, 유료 스폰서십 여부를 영상과 설명란에 명확하게 구분해 고지합니다.",
      "standards.s2Note": "광고·키 제공 명확 표기 · 엠바고 준수",
      "standards.s3Title": "한국 게이머의 눈높이",
      "standards.s3Body":
        "한국어 지원 여부, 가격 대비 볼륨, 비슷한 장르와의 차별점 등 국내 플레이어가 실제로 구매 전 확인하는 포인트를 짚습니다.",
      "standards.s3Note": "한글화 · 스팀 찜하기(Wishlist) 전환 중심",

      "business.title": "게임의 단계에 맞게,\n필요한 협업을 연결합니다.",
      "business.desc":
        "데모 공개, 얼리액세스, 정식 출시까지 국내외 개발사·퍼블리셔와 유연하게 협업합니다. 한국어와 영어 문의 모두 대응합니다.",
      "business.pkg1Badge": "단독 리뷰",
      "business.pkg1Lead": "게임의 핵심 재미를 깊이 있게 알리고 싶다면.",
      "business.pkg1Desc":
        "시스템과 플레이 루프를 집중 분석해 한국 게이머에게 명확한 찜하기(Wishlist) 및 구매 동기를 전달합니다.",
      "business.pkg1Item1": "핵심 메커니즘 중심 롱폼 리뷰 제작",
      "business.pkg1Item2": "공식 스토어(Steam 등) 및 찜하기 링크 고정",
      "business.pkg1Item3": "한국어 타겟 제목·썸네일 패키징",
      "business.pkg1Cta": "단독 리뷰 문의하기",

      "business.pkg2Badge": "실시간 시연",
      "business.pkg2Lead": "데모·출시 빌드의 현장 반응을 보고 싶다면.",
      "business.pkg2Desc":
        "유튜브 라이브와 SOOP 동시 송출로 실제 플레이 감각을 시청자와 실시간으로 공유하고 소통합니다.",
      "business.pkg2Item1": "유튜브 라이브 × SOOP 동시 플레이 시연",
      "business.pkg2Item2": "데모·얼리액세스·정식 출시 빌드 피드백",
      "business.pkg2Item3": "방송 종료 후 다시보기 재생목록 아카이브",
      "business.pkg2Cta": "라이브 협업 문의하기",

      "business.pkg3Badge": "숏폼 확산",
      "business.pkg3Lead": "짧은 임팩트로 인지도를 넓히고 싶다면.",
      "business.pkg3Desc":
        "본편의 핵심 하이라이트를 세로형 숏폼으로 재가공해 유튜브 쇼츠와 인스타그램 릴스로 동시 확산합니다.",
      "business.pkg3Item1": "초반 훅 중심 파생 유튜브 쇼츠 제작",
      "business.pkg3Item2": "인스타그램 릴스(@dalvit.office) 동시 배포",
      "business.pkg3Item3": "개발사 공식 계정 태그 및 본편 유입 연결",
      "business.pkg3Cta": "숏폼 확산 문의하기",

      "faq.title": "문의하기 전,\n자주 묻는 이야기.",
      "faq.desc": "스팀 키 전달부터 유료 협업, 엠바고 일정까지 먼저 확인해 보세요.",
      "faq.q1": "스팀 키나 데모 빌드만 보내도 리뷰를 다뤄주시나요?",
      "faq.a1":
        "네, 언제든 환영합니다. 전달해 주신 키와 빌드는 모두 검토하며, 채널의 방향성(독특한 메커니즘·재미)과 맞을 경우 단독 리뷰, TOP 10 큐레이션, 또는 라이브 시연으로 다룹니다. 다만 무상 키 제공만으로 영상 제작이 보장되지는 않습니다.",
      "faq.q2": "유료 스폰서십과 일반 리뷰는 어떻게 다른가요?",
      "faq.a2":
        "유료 스폰서십은 합의된 공개 일정(출시일·세일·스팀 넥스트 페스트 등)과 필수 안내 포인트(스토어 링크, 핵심 특징)를 맞춰 제작하며, 유료 광고 표시를 투명하게 고지합니다. 이 경우에도 억지 찬사보다 게임의 실제 장점을 설득력 있게 전달하는 방식을 유지합니다.",
      "faq.q3": "프리뷰 엠바고나 출시일 동시 공개도 가능한가요?",
      "faq.a3":
        "가능합니다. 엠바고 해제 시각(KST/UTC)과 사전 검수 필요 여부를 메일에 함께 적어 주시면 제작 일정을 역산해 회신드립니다.",
      "faq.q4": "해외 인디 스튜디오인데 영어로 문의해도 되나요?",
      "faq.a4":
        "물론입니다. 한국어와 영어(English) 모두 편하게 소통할 수 있으며, 영문 프레스킷이나 스팀 상점 페이지를 기반으로 한국 게이머에게 자연스럽게 현지화된 영상으로 소개해 드립니다.",

      "contact.title": "함께 소개할 게임이 있나요?",
      "contact.desc":
        "거창한 제안서보다 게임 링크와 출시 일정부터 편하게 들려주세요. 24~48시간 내에 확인 후 회신드립니다.",
      "contact.openModal": "협업 · 게임 키 문의하기",
      "business.copyEmail": "이메일 복사",
      "business.copied": "복사 완료 ✓",
      "business.gmailCompose": "Gmail ↗",
      "business.sendEmail": "메일 앱",
      "business.mailSubject": "[달빛용병사무소] 협업 / 게임 키 문의",

      "footer.tagline": "Good games deserve honest play.",
      "footer.top": "맨 위로 ↑",

      "modal.title": "어떤 게임과 함께할까요?",
      "modal.step1Label": "01. 게임 · 협업 내용",
      "modal.step2Label": "02. 담당자 · 전송",
      "modal.typeLabel": "협업 유형",
      "modal.typeKey": "스팀 키 / 데모 빌드 전달",
      "modal.typeReview": "단독 집중 리뷰 (Dedicated Review)",
      "modal.typeLive": "라이브 쇼케이스 (YouTube × SOOP)",
      "modal.typeShort": "파생 쇼츠 · 인스타 릴스 확산",
      "modal.typeCustom": "복합 캠페인 / 기타 협업",
      "modal.gameLabel": "게임 타이틀",
      "modal.gamePlaceholder": "예: 래틀크루 (Rattlecrew)",
      "modal.scheduleLabel": "희망 일정 / 엠바고",
      "modal.schedulePlaceholder": "예: 12월 말 출시 / 협의 가능",
      "modal.urlLabel": "스팀 상점 · 프레스킷 링크",
      "modal.urlPlaceholder": "https://store.steampowered.com/app/...",
      "modal.notesLabel": "간단한 소개 또는 요청사항",
      "modal.notesPlaceholder": "게임의 핵심 매력이나 원하시는 협업 범위를 편하게 적어 주세요.",
      "modal.nextBtn": "다음 단계",
      "modal.nameLabel": "담당자명",
      "modal.namePlaceholder": "성함 또는 닉네임",
      "modal.orgLabel": "개발사 · 퍼블리셔 · 에이전시",
      "modal.orgPlaceholder": "소속 스튜디오 또는 회사명",
      "modal.emailLabel": "회신받을 이메일",
      "modal.emailPlaceholder": "name@studio.com",
      "modal.sendNote":
        "작성한 내용은 자동으로 정리되어 메일 작성창(Gmail 또는 기본 메일 앱)에 바로 채워집니다.",
      "modal.prevBtn": "이전으로",
      "modal.copyBrief": "내용 복사",
      "modal.sendGmail": "Gmail로 보내기 ↗",
      "modal.sendMailto": "메일 앱",

      "toast.copied": "이메일 복사 완료: ",
      "toast.briefCopied": "문의 내용이 클립보드에 복사되었습니다.",
      "toast.mailtoFallback": "기본 메일 앱이 연결되지 않아 이메일을 복사했습니다: ",
      "toast.copyFailed": "복사에 실패했습니다. 직접 선택해 복사해 주세요.",
      "toast.requiredStep1": "게임 타이틀을 입력해 주세요.",
      "toast.requiredStep2": "담당자명과 회신 이메일을 입력해 주세요.",
    },
    en: {
      metaTitle: "Dalvit Mercenary Office — Played in full. Curated honestly.",
      metaDesc: "Korean PC & Indie Gaming Creator Dalvit Mercenary Office — official hub, live telemetry, and B2B media kit.",
      "a11y.skip": "Skip to content",
      "brand.name": "DALVIT OFFICE",

      "nav.dispatches": "Videos",
      "nav.formats": "Formats",
      "nav.standards": "Standards",
      "nav.business": "Collaborate",
      "nav.cta": "Inquire",

      "hero.eyebrow": "STEAM CURATION · HONEST PLAY · KR",
      "hero.headline": "Played in full.<br>Curated honestly.",
      "hero.subtitle":
        "Sharp eyes for mechanics and true fun. If a game clicks, we stay up all night dissecting it — if it doesn't, we call it straight.",
      "hero.ctaPrimary": "Subscribe on YouTube",
      "hero.ctaSecondary": "Send Key / Inquire",
      "hero.hostName": "Geumdanjang",
      "hero.hostRole": "Dalvit Mercenary Office · Gaming Creator (KR)",

      "metrics.eyebrow": "LIVE CHANNEL TELEMETRY",
      "metrics.updatedPrefix": "Updated",
      "metrics.viewsLabel": "Total Channel Views",
      "metrics.viewsSub": "Auto-synced daily via YouTube Data API",
      "metrics.watchLabel": "Total Watch Time",
      "metrics.watchSub": "Long-form focused viewing depth",
      "metrics.topLabel": "Peak Curation Views",
      "metrics.topSub": "Highest single Steam curation reach",
      "metrics.browseLabel": "Browse Discovery",
      "metrics.browseSub": "Organic YouTube Home & Browse traffic",
      "metrics.subsLabel": "Subscribers",
      "metrics.subsSub": "Auto-synced daily via YouTube Data API",

      "dispatches.title": "Recent deep dives.",
      "dispatches.desc":
        "The latest three dedicated reviews and TOP 10 curations synced automatically from YouTube.",
      "dispatches.tabReview": "Dedicated Reviews",
      "dispatches.tabTop10": "TOP 10 Curations",
      "dispatches.viewAll": "View all on YouTube",
      "dispatches.latest": "LATEST",
      "dispatches.watch": "Watch on YouTube",
      "dispatches.empty": "No videos synced in this category yet. Visit YouTube for all uploads.",
      "dispatches.subPitch":
        "3–4 weekly videos covering standout PC & indie releases, deep-dive reviews, and curated TOP 10s.",
      "dispatches.subCta": "Never miss an upload",

      "formats.title": "More than release lists —\nreal reasons to play.",
      "formats.desc":
        "Long-form reviews and themed curations at the core, extended through live sessions and vertical highlights.",
      "formats.item1Title": "Dedicated Deep-Dive",
      "formats.item1Desc":
        "Hands-on breakdowns of core gameplay loops, feel, and trade-offs so Korean gamers know whether a title belongs on their wishlist.",
      "formats.item1Meta": "Long-Form · Mechanics · Honest Verdict",
      "formats.item2Title": "Beyond the Obvious",
      "formats.item2Desc":
        "Instead of repeating mainstream charts, bi-weekly specials and TOP 10 curations spotlight distinctive mechanics and overlooked indie gems.",
      "formats.item2Meta": "Steam TOP 10 · Hidden Gems · Bi-Weekly Special",
      "formats.item3Title": "Live × Short-Form Loop",
      "formats.item3Desc":
        "Unfiltered live playtests on YouTube Live & SOOP paired with high-retention YouTube Shorts and Instagram Reels (@dalvit.office) to extend reach.",
      "formats.item3Meta": "YouTube Live · SOOP · Shorts & Reels",

      "standards.title": "Clear standards for viewers.\nReliable craft for studios.",
      "standards.desc":
        "Audience trust is what makes creator partnerships convert. Every video follows three non-negotiable rules.",
      "standards.s1Title": "Verification & Curation",
      "standards.s1Body":
        "No PR-script reads or empty hype. Dedicated reviews and live sessions are verified through hands-on play, while curations spotlight only titles with distinct mechanics and appeal.",
      "standards.s1Note": "Hands-on reviews · Selective curation",
      "standards.s2Title": "Clear Disclosure",
      "standards.s2Body":
        "Review keys, preview builds, and paid sponsorships are transparently disclosed in both video and description.",
      "standards.s2Note": "Transparent labels · Strict embargo respect",
      "standards.s3Title": "Localized for Korea",
      "standards.s3Body":
        "We highlight what Korean players actually check before buying: localization quality, value, and how it compares within its genre.",
      "standards.s3Note": "KR market framing · Steam Wishlist focus",

      "business.title": "Tailored coverage for\nevery stage of launch.",
      "business.desc":
        "From Steam Next Fest demos to Early Access and 1.0 launch, we work directly with Korean and global studios in English or Korean.",
      "business.pkg1Badge": "Long-Form",
      "business.pkg1Lead": "Best for showcasing depth and core mechanics.",
      "business.pkg1Desc":
        "A standalone editorial breakdown that gives Korean gamers a concrete reason to wishlist and play.",
      "business.pkg1Item1": "Mechanics-first long-form video review",
      "business.pkg1Item2": "Pinned Steam / official store & wishlist links",
      "business.pkg1Item3": "Localized Korean title & thumbnail packaging",
      "business.pkg1Cta": "Inquire about Dedicated Review",

      "business.pkg2Badge": "Live Stream",
      "business.pkg2Lead": "Best for demos, playtests, and launch hype.",
      "business.pkg2Desc":
        "Simultaneous live gameplay on YouTube Live and SOOP for unfiltered community reactions and Q&A.",
      "business.pkg2Item1": "Simulcast hands-on play on YouTube & SOOP",
      "business.pkg2Item2": "Demo, Early Access, or 1.0 launch showcase",
      "business.pkg2Item3": "Archived in our public replay playlist",
      "business.pkg2Cta": "Inquire about Live Showcase",

      "business.pkg3Badge": "Short-Form",
      "business.pkg3Lead": "Best for rapid vertical discovery.",
      "business.pkg3Desc":
        "Hook-driven vertical highlight cuts distributed across YouTube Shorts and Instagram Reels.",
      "business.pkg3Item1": "High-retention derivative YouTube Shorts",
      "business.pkg3Item2": "Cross-posted to Instagram Reels (@dalvit.office)",
      "business.pkg3Item3": "Official studio tagging & long-form funnel",
      "business.pkg3Cta": "Inquire about Shorts & Reels",

      "faq.title": "A few good questions\nbefore you reach out.",
      "faq.desc": "Quick answers on review keys, sponsorships, embargoes, and language.",
      "faq.q1": "Do you accept Steam keys or demo builds without a paid budget?",
      "faq.a1":
        "Yes, always welcome. Every submitted key or build is reviewed. If it fits the channel's focus on standout mechanics and fun, we may feature it in a dedicated video, TOP 10 curation, or live stream. Please note that sending a key does not guarantee coverage.",
      "faq.q2": "How do paid sponsorships differ from editorial reviews?",
      "faq.a2":
        "Sponsored coverage aligns with agreed launch windows (release day, Steam Next Fest, sales) and required store CTAs, always with clear sponsorship disclosure. Even in sponsored slots, we focus on authentic strengths rather than hollow hype.",
      "faq.q3": "Can you align with preview embargoes or launch-day drops?",
      "faq.a3":
        "Yes. Share your embargo lift time (UTC or KST) and any review milestones, and we'll confirm feasibility with a clear production schedule.",
      "faq.q4": "Can international studios communicate in English?",
      "faq.a4":
        "Absolutely. Feel free to email in English with your Steam page or press kit — we handle all Korean localization and viewer packaging on our end.",

      "contact.title": "Have a game worth playing?",
      "contact.desc":
        "No formal deck needed — share your Steam link and timeline, and we'll get back to you within 24–48 hours.",
      "contact.openModal": "Start an Inquiry",
      "business.copyEmail": "Copy Email",
      "business.copied": "Copied ✓",
      "business.gmailCompose": "Gmail ↗",
      "business.sendEmail": "Mail App",
      "business.mailSubject": "[Dalvit Office] Game Key / Collaboration Inquiry",

      "footer.tagline": "Good games deserve honest play.",
      "footer.top": "Back to top ↑",

      "modal.title": "Tell us about your game.",
      "modal.step1Label": "01. Game & Scope",
      "modal.step2Label": "02. Contact & Send",
      "modal.typeLabel": "Collaboration Type",
      "modal.typeKey": "Steam Key / Demo Build Submission",
      "modal.typeReview": "Dedicated Long-Form Review",
      "modal.typeLive": "Live Showcase (YouTube × SOOP)",
      "modal.typeShort": "Shorts & Instagram Reels Amplification",
      "modal.typeCustom": "Custom Campaign / Other",
      "modal.gameLabel": "Game Title",
      "modal.gamePlaceholder": "e.g., Rattlecrew",
      "modal.scheduleLabel": "Target Date / Embargo",
      "modal.schedulePlaceholder": "e.g., Late Dec launch / Flexible",
      "modal.urlLabel": "Steam Page / Press Kit URL",
      "modal.urlPlaceholder": "https://store.steampowered.com/app/...",
      "modal.notesLabel": "Short Pitch or Notes",
      "modal.notesPlaceholder": "Share what makes the game fun or what kind of collaboration you have in mind.",
      "modal.nextBtn": "Next step",
      "modal.nameLabel": "Your Name",
      "modal.namePlaceholder": "Name or handle",
      "modal.orgLabel": "Studio / Publisher / Agency",
      "modal.orgPlaceholder": "Company or team name",
      "modal.emailLabel": "Reply Email",
      "modal.emailPlaceholder": "name@studio.com",
      "modal.sendNote":
        "Your brief will be formatted cleanly and pre-filled into Gmail or your default mail app.",
      "modal.prevBtn": "Back",
      "modal.copyBrief": "Copy Brief",
      "modal.sendGmail": "Open in Gmail ↗",
      "modal.sendMailto": "Mail App",

      "toast.copied": "Email copied: ",
      "toast.briefCopied": "Inquiry brief copied to clipboard.",
      "toast.mailtoFallback": "No default mail app detected — email copied: ",
      "toast.copyFailed": "Copy failed. Please select and copy manually.",
      "toast.requiredStep1": "Please enter the game title.",
      "toast.requiredStep2": "Please enter your name and reply email.",
    },
  };

  const TOP10_TITLE_RE = /(?:top\s*\d+|탑\s*\d+|총정리|모음|큐레이션|라인업|추천\s*\d+|\d+\s*선|best\s*\d+|hidden\s+gems|스팀\s*신작.*정리)/i;

  const state = {
    lang: "ko",
    dispatchTab: "review",
    config: FALLBACK_CONFIG,
    metrics: FALLBACK_METRICS,
    toastTimer: null,
    copyResetTimer: null,
    modalStep: 1,
    lastFocused: null,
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
    if (!isoString || typeof isoString !== "string") return "2026-12-07";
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
    return formatDateYMD(isoString).replace(/-/g, ".");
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
    return (
      location.protocol !== "file:" &&
      location.hostname !== "localhost" &&
      location.hostname !== "127.0.0.1" &&
      location.origin === "https://geumryonglab.github.io" &&
      Boolean(state.config.counterEndpoint)
    );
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
      // Ignore storage access restrictions
    }

    if (!(await sendCounterHit("visit")) && reserved) {
      try {
        if (window.localStorage.getItem(key) === day) window.localStorage.removeItem(key);
      } catch (_err) {
        // Never interrupt page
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
      if (!key) return;
      const val = t(key);
      if (val.includes("\n")) {
        el.innerHTML = val
          .split("\n")
          .map((line) => line.replace(/</g, "&lt;").replace(/>/g, "&gt;"))
          .join("<br>");
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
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

    const subject = encodeURIComponent(t("business.mailSubject"));
    const mailtoBtn = document.getElementById("mailto-btn");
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

    const subUrl = `https://www.youtube.com/channel/${channelId}/?sub_confirmation=1`;
    const heroSubBtn = document.getElementById("hero-subscribe-btn");
    if (heroSubBtn) heroSubBtn.setAttribute("href", subUrl);

    const stripSubBtn = document.getElementById("strip-subscribe-btn");
    if (stripSubBtn) stripSubBtn.setAttribute("href", subUrl);

    const allLink = document.getElementById("dispatches-all-link");
    if (allLink) {
      allLink.setAttribute("href", `https://www.youtube.com/channel/${channelId}/videos`);
    }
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

    const items = [
      {
        value: formatNumber(auto.viewCount),
        label: t("metrics.viewsLabel"),
        sub: t("metrics.viewsSub"),
        accent: false,
      },
      {
        value: String(manual.watchTimeHours != null ? manual.watchTimeHours : "1,800h+"),
        label: t("metrics.watchLabel"),
        sub: t("metrics.watchSub"),
        accent: false,
      },
      {
        value: topViewsClean,
        label: t("metrics.topLabel"),
        sub: t("metrics.topSub"),
        accent: true,
      },
      {
        value: browsePctStr,
        label: t("metrics.browseLabel"),
        sub: t("metrics.browseSub"),
        accent: false,
      },
    ];

    // Strict subscriber visibility gate
    if (state.config.showSubscribers === true && auto.subscriberCount != null) {
      items.push({
        value: formatNumber(auto.subscriberCount),
        label: t("metrics.subsLabel"),
        sub: t("metrics.subsSub"),
        accent: false,
      });
    }

    grid.classList.toggle("metrics-grid--5", items.length > 4);
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const div = document.createElement("div");
      div.className = "metric-item";

      const val = document.createElement("div");
      val.className = `metric-value ${item.accent ? "metric-value--accent" : ""}`.trim();
      val.textContent = item.value;

      const label = document.createElement("p");
      label.className = "metric-label";
      label.textContent = item.label;

      const sub = document.createElement("p");
      sub.className = "metric-sub";
      sub.textContent = item.sub;

      div.append(val, label, sub);
      fragment.appendChild(div);
    });

    grid.replaceChildren(fragment);
  }

  function createFallbackThumb(index) {
    const wrap = document.createElement("div");
    wrap.className = "dispatch-fallback";
    const top = document.createElement("span");
    top.textContent = `VIDEO 0${index + 1}`;
    const bottom = document.createElement("span");
    bottom.textContent = "DALVIT OFFICE · YOUTUBE";
    wrap.append(top, bottom);
    return wrap;
  }

  function getCategorizedVideos(auto) {
    const rawAll = Array.isArray(auto.latestVideos) ? auto.latestVideos : [];
    const hasDedicatedReviews = Array.isArray(auto.latestReviews) && auto.latestReviews.length > 0;
    const hasDedicatedTop10 = Array.isArray(auto.latestTop10) && auto.latestTop10.length > 0;

    const classify = (video) => {
      if (video && video.category === "top10") return "top10";
      if (video && video.category === "review") return "review";
      return TOP10_TITLE_RE.test(String((video && video.title) || "")) ? "top10" : "review";
    };

    const reviews = hasDedicatedReviews
      ? auto.latestReviews
      : rawAll.filter((v) => classify(v) === "review");
    const top10 = hasDedicatedTop10
      ? auto.latestTop10
      : rawAll.filter((v) => classify(v) === "top10");

    return {
      review: reviews.slice(0, 3),
      top10: top10.slice(0, 3),
    };
  }

  function initDispatchTabs() {
    document.querySelectorAll("[data-dispatch-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.getAttribute("data-dispatch-tab");
        if (nextTab !== "review" && nextTab !== "top10") return;
        if (nextTab === state.dispatchTab) return;

        state.dispatchTab = nextTab;
        document.querySelectorAll("[data-dispatch-tab]").forEach((el) => {
          const active = el.getAttribute("data-dispatch-tab") === nextTab;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-selected", String(active));
        });
        renderDispatches();
      });
    });
  }

  function renderDispatches() {
    const grid = document.getElementById("dispatches-grid");
    if (!grid) return;

    const auto = state.metrics.auto || FALLBACK_METRICS.auto;
    const buckets = getCategorizedVideos(auto);
    const videos = buckets[state.dispatchTab] || [];

    if (videos.length === 0) {
      const empty = document.createElement("p");
      empty.className = "section-desc";
      empty.textContent = t("dispatches.empty");
      grid.replaceChildren(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    videos.forEach((video, index) => {
      const isFeatured = index === 0;
      const displayTitle = video.title || "Dalvit Mercenary Office Video";

      const link = document.createElement("a");
      link.className = `dispatch-card ${isFeatured ? "dispatch-card--featured" : ""}`.trim();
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
        img.loading = isFeatured ? "eager" : "lazy";
        img.decoding = "async";
        img.addEventListener(
          "error",
          () => {
            thumbBox.replaceChildren(createFallbackThumb(index));
          },
          { once: true }
        );
        thumbBox.appendChild(img);
      } else {
        thumbBox.appendChild(createFallbackThumb(index));
      }

      const playIcon = document.createElement("span");
      playIcon.className = "dispatch-thumb__play";
      playIcon.setAttribute("aria-hidden", "true");
      playIcon.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg>`;
      thumbBox.appendChild(playIcon);

      const body = document.createElement("div");
      body.className = "dispatch-body";

      const topGroup = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "dispatch-meta";

      if (isFeatured) {
        const badge = document.createElement("span");
        badge.className = "dispatch-badge";
        badge.textContent = t("dispatches.latest");
        meta.appendChild(badge);
      }

      const timeEl = document.createElement("time");
      timeEl.setAttribute("datetime", formatDateYMD(video.publishedAt));
      timeEl.textContent = formatDisplayDate(video.publishedAt);
      meta.appendChild(timeEl);

      const titleEl = document.createElement("h3");
      titleEl.className = "dispatch-title";
      titleEl.textContent = displayTitle;

      topGroup.append(meta, titleEl);

      const cta = document.createElement("span");
      cta.className = "dispatch-cta";
      cta.innerHTML = `<span>${t("dispatches.watch")}</span><span aria-hidden="true">↗</span>`;

      body.append(topGroup, cta);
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

  function initFaqAccordion() {
    document.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panel = trigger.nextElementSibling;
        if (!panel) return;
        trigger.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  function initInquiryModal() {
    const modal = document.getElementById("inquiry-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const form = document.getElementById("inquiry-form");
    const nextBtn = document.getElementById("modal-next-btn");
    const prevBtn = document.getElementById("modal-prev-btn");
    const copyBriefBtn = document.getElementById("modal-copy-brief-btn");
    const mailtoSubmitBtn = document.getElementById("modal-mailto-submit");
    const typeSelect = document.getElementById("inq-type");
    if (!modal || !form) return;

    const setStep = (step) => {
      state.modalStep = step;
      modal.querySelectorAll("[data-step-pane]").forEach((pane) => {
        pane.hidden = Number(pane.getAttribute("data-step-pane")) !== step;
      });
      modal.querySelectorAll("[data-step-indicator]").forEach((ind) => {
        ind.classList.toggle("is-active", Number(ind.getAttribute("data-step-indicator")) === step);
      });
    };

    const openModal = (presetType) => {
      state.lastFocused = document.activeElement;
      if (presetType && typeSelect) {
        typeSelect.value = presetType;
      }
      setStep(1);
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      const gameInput = document.getElementById("inq-game");
      if (gameInput) window.setTimeout(() => gameInput.focus(), 40);
    };

    const closeModal = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (state.lastFocused && typeof state.lastFocused.focus === "function") {
        state.lastFocused.focus();
      }
    };

    const buildBriefPayload = () => {
      const typeText = typeSelect
        ? typeSelect.options[typeSelect.selectedIndex]?.textContent?.trim() || ""
        : "";
      const game = document.getElementById("inq-game")?.value.trim() || "";
      const schedule = document.getElementById("inq-schedule")?.value.trim() || "-";
      const url = document.getElementById("inq-url")?.value.trim() || "-";
      const notes = document.getElementById("inq-notes")?.value.trim() || "-";
      const name = document.getElementById("inq-name")?.value.trim() || "";
      const org = document.getElementById("inq-org")?.value.trim() || "-";
      const replyEmail = document.getElementById("inq-email")?.value.trim() || "";

      const isEn = state.lang === "en";
      const subject = isEn
        ? `[Dalvit Office] ${typeText} — ${game}`
        : `[달빛용병사무소] ${typeText} — ${game}`;

      const bodyLines = isEn
        ? [
            `Collaboration Type: ${typeText}`,
            `Game Title: ${game}`,
            `Target Date / Embargo: ${schedule}`,
            `Store / Press Kit URL: ${url}`,
            "",
            `Pitch / Notes:`,
            notes,
            "",
            `---`,
            `Contact: ${name} (${org})`,
            `Reply Email: ${replyEmail}`,
          ]
        : [
            `[협업 유형] ${typeText}`,
            `[게임 타이틀] ${game}`,
            `[희망 일정 / 엠바고] ${schedule}`,
            `[스팀 상점 / 프레스킷] ${url}`,
            "",
            `[소개 및 요청사항]`,
            notes,
            "",
            `---`,
            `[담당자] ${name} (${org})`,
            `[회신 이메일] ${replyEmail}`,
          ];

      return { subject, body: bodyLines.join("\n") };
    };

    const validateStep1 = () => {
      const gameEl = document.getElementById("inq-game");
      if (!gameEl) return true;
      const valid = gameEl.value.trim().length > 0;
      gameEl.classList.toggle("is-invalid", !valid);
      if (!valid) {
        gameEl.focus();
        showToast(t("toast.requiredStep1"));
      }
      return valid;
    };

    const validateStep2 = () => {
      const nameEl = document.getElementById("inq-name");
      const emailEl = document.getElementById("inq-email");
      const nameOk = Boolean(nameEl && nameEl.value.trim().length > 0);
      const emailOk = Boolean(emailEl && emailEl.value.trim().includes("@"));
      if (nameEl) nameEl.classList.toggle("is-invalid", !nameOk);
      if (emailEl) emailEl.classList.toggle("is-invalid", !emailOk);
      if (!nameOk || !emailOk) {
        (!nameOk ? nameEl : emailEl)?.focus();
        showToast(t("toast.requiredStep2"));
        return false;
      }
      return true;
    };

    document.querySelectorAll("[data-open-inquiry]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openModal(trigger.getAttribute("data-inquiry-type") || "");
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (validateStep1()) {
          setStep(2);
          document.getElementById("inq-name")?.focus();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => setStep(1));
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateStep2()) return;
      const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
      const { subject, body } = buildBriefPayload();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      void sendCounterHit("email_copy");
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      closeModal();
    });

    if (mailtoSubmitBtn) {
      mailtoSubmitBtn.addEventListener("click", () => {
        if (!validateStep2()) return;
        const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
        const { subject, body } = buildBriefPayload();
        void sendCounterHit("email_copy");
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        closeModal();
      });
    }

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener("click", async () => {
        if (!validateStep2()) return;
        const email = state.config.businessEmail || FALLBACK_CONFIG.businessEmail;
        const { subject, body } = buildBriefPayload();
        try {
          await copyText(`To: ${email}\nSubject: ${subject}\n\n${body}`);
          void sendCounterHit("email_copy");
          showToast(t("toast.briefCopied"));
        } catch (_err) {
          showToast(t("toast.copyFailed"));
        }
      });
    }
  }

  function initLanguageToggle() {
    try {
      const saved = window.localStorage.getItem("dalvit_lang");
      if (saved === "ko" || saved === "en") {
        state.lang = saved;
      }
    } catch (_err) {
      // Ignore storage restrictions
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
          // Ignore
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

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  async function bootstrap() {
    initLogoFallback();
    initLanguageToggle();
    initDispatchTabs();
    initCopyEmail();
    initMailtoFallback();
    initFaqAccordion();
    initInquiryModal();
    initSmoothScroll();
    initScrollReveal();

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
