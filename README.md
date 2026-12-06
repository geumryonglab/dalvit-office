# Dalvit Mercenary Office (달빛용병사무소)

Official hub & live media kit for **Dalvit Mercenary Office** (Steam & Indie Game Curation).

- **Live Site**: https://geumryonglab.github.io/dalvit-office/
- **Business Inquiry**: `dalvit.biz@gmail.com`

## Setup & Maintenance

- **GitHub Pages**: `Settings → Pages → Deploy from a branch (main / root)`
- **Auto Metrics**: `Settings → Secrets → Actions`에 `YOUTUBE_API_KEY` 등록 (매일 09:00 · 18:00 KST 자동 갱신 / `Actions`에서 수동 실행 가능)
- **Manual Metrics**: `data/metrics.json`의 `manual` 필드만 수정 (`auto` 영역만 자동 갱신)
- **Logo / Subscribers**: `assets/logo.png` 추가 시 이미지 로고 자동 적용, `data/config.json`의 `showSubscribers`로 구독자 표시 제어
