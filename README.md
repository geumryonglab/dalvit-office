# 달빛용병사무소 (Dalvit Mercenary Office) — Official Hub & Live Media Kit

스팀·인디 게임 큐레이션 채널 **달빛용병사무소(Dalvit Mercenary Office)** 의 공식 허브이자 국내외 게임 개발사·퍼블리셔용 GitHub Pages 정적 미디어 킷입니다.

- **빌드 없는 순수 정적 구조**: HTML5 / CSS3 / Vanilla JS (KR·EN 즉시 전환, 데스크톱·모바일 반응형)
- **주간 YouTube 지표 자동 동기화**: GitHub Actions가 매주 월요일 09:00 KST에 YouTube Data API v3로 누적 조회수 및 최신 영상 3편을 `data/metrics.json`의 `auto` 영역에 자동 커밋합니다. (프론트엔드 API 키 미노출)
- **구독자 비노출 스위치**: `data/config.json`의 `showSubscribers`가 `false`인 동안 구독자 수 카드는 렌더링되지 않습니다.

---

## 디렉터리 구조

```text
dalvit-office/
├── index.html                           # 1-Page 원스크롤 허브 & 미디어 킷
├── styles.css                           # Neo Dalvit Pixel × Dev HUD 다크 테마
├── app.js                               # KR/EN 다국어 전환, 지표/영상 렌더링, 이메일 복사
├── assets/
│   └── .gitkeep                         # logo.png 추가 시 자동 표시 (미존재 시 SVG 폴백)
├── data/
│   ├── config.json                      # 채널 ID, 구독자 노출 스위치, 비즈니스 이메일
│   └── metrics.json                     # auto(자동 갱신) + manual(수동 관리) 지표 데이터
├── scripts/
│   └── update_metrics.py                # YouTube Data API v3 동기화 스크립트 (표준 라이브러리)
├── .github/
│   └── workflows/
│       └── update-metrics.yml           # 매주 월요일 09:00 KST 자동 실행 + 수동 트리거
├── .nojekyll                            # GitHub Pages Jekyll 처리 비활성화
└── README.md
```

---

## 1. GitHub Pages 활성화 방법

1. GitHub 저장소(`geumryonglab/dalvit-office`)에서 **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**를 `Deploy from a branch`로 선택합니다.
3. **Branch**를 `main`, 폴더를 `/ (root)`로 지정하고 **Save**를 클릭합니다.
4. 약 1~2분 뒤 `https://geumryonglab.github.io/dalvit-office/` 주소로 사이트가 배포됩니다.

---

## 2. `YOUTUBE_API_KEY` Secret 등록 및 자동 갱신 실행

1. [Google Cloud Console](https://console.cloud.google.com/)에서 **YouTube Data API v3**를 활성화하고 API 키를 발급받습니다.
2. GitHub 저장소 **Settings → Secrets and variables → Actions**로 이동합니다.
3. **New repository secret**을 클릭해 아래 정보를 추가합니다.
   - **Name**: `YOUTUBE_API_KEY`
   - **Secret**: 발급받은 YouTube Data API v3 키
4. **Actions → Update YouTube Channel Metrics → Run workflow**를 눌러 즉시 1회 실행하면 초기 시드 데이터가 실제 채널 누적 조회수와 최신 영상 3편으로 갱신됩니다.
5. 이후에는 매주 월요일 `09:00 KST` (`cron: '0 0 * * 1'`)마다 자동 실행되며, `data/metrics.json`에 변경이 있을 때만 `github-actions[bot]`으로 커밋·푸시됩니다.

---

## 3. 수동 지표 수정 방법 (`data/metrics.json`)

YouTube Data API로 수집되지 않는 스튜디오 지표는 `data/metrics.json`의 **`manual`** 블록에서 직접 수정합니다. 자동 갱신 스크립트(`scripts/update_metrics.py`)는 **`auto` 영역만 갱신하고 `manual` 영역은 절대 덮어쓰거나 초기화하지 않습니다.**

```json
{
  "auto": {
    "viewCount": 118420,
    "videoCount": 54,
    "updatedAt": "2026-12-06T09:00:00+09:00",
    "latestVideos": [ ... ]
  },
  "manual": {
    "watchTimeHours": "1,800h+",
    "topCurationViews": "35,000+",
    "browseTrafficPct": "67.5%"
  }
}
```

- `watchTimeHours`: 누적 시청시간 (예: `"2,400h+"`)
- `topCurationViews`: 대표 큐레이션 최고 조회수 (예: `"42,000+"`, UI에서 `Views` 단위가 함께 표시됩니다)
- `browseTrafficPct`: 탐색 유입 비중 (예: `"67.5%"`, 카드 하단 게이지 바가 수치에 맞춰 자동 조정됩니다)

### 선택 설정 (`data/config.json` / 로고)

- **구독자 카드 표시 전환**: 추후 구독자 수를 공개할 시점이 되면 `data/config.json`의 `"showSubscribers": true`로 변경한 뒤 워크플로우를 실행하세요.
- **이미지 로고 적용**: `assets/logo.png` 파일을 추가하면 상단 SVG 텍스트 로고(`DALVIT // OFFICE`) 대신 이미지 로고가 자동 표시됩니다.

---

## 4. 로컬 미리보기

```bash
# 방법 1: 로컬 HTTP 서버 실행 (권장 — data/*.json 실시간 fetch 확인)
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기

# 방법 2: index.html 직접 열기
# file:// 환경에서도 내장 시드 폴백으로 전체 UI가 정상 렌더링됩니다.
```
