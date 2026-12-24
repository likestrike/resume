/* 포트폴리오(만든 사이트·스킬) 데이터 — 화면은 js/gate.js 가 그린다.
   항목 추가: items 에 객체 하나를 더 넣고, 대표 이미지는 assets/portfolio/ 에 둔다.
   - url 이 "" 이면 링크 없이 그린다. image 가 없거나 못 불러오면 빈 상자에 domain 을 표시한다.
   - open 은 카드 아래 링크 문구(없으면 '사이트 열기').
   - category 는 등장 순서대로 필터 칩이 된다. featured:true 는 '전체' 필터에서 2열 가로형 카드. */
window.SITES = {
  intro: "AI로 기획·코드·에셋 제작부터 Cloudflare 배포까지 직접 수행한 모바일 웹 콘텐츠와, 직접 만들어 GitHub에 공개한 Claude 스킬입니다.",
  items: [
    { id: "harucinema", name: "하루극장", url: "https://harucinema.simiya.site/", domain: "harucinema.simiya.site",
      image: "assets/portfolio/harucinema.jpg", imageW: 1200, imageH: 630, category: "생성 도구",
      summary: "AI로 생성한 배경·인물·소품 에셋을 클라이언트에서 조합해 렌더링하는 나만의 포스터 생성기. 공유 URL에 조합 상태를 담아 동일한 포스터를 재현하며, Open-Meteo·Nager.Date·OpenStreetMap 외부 API를 연동했습니다.",
      points: [
        "나이·성별과 지금의 시간·요일·날씨·도시·기념일로 오늘 하루를 영화 포스터 한 장으로",
        "배경 57종 · 주인공 50종 · 소품 20종 · 레이아웃 35종 · 영화 129편을 조합",
        "Next.js 16 · React 19를 OpenNext로 Cloudflare Workers에 배포"
      ],
      tags: ["AI Assets", "Next.js", "Canvas/Web", "External APIs", "Cloudflare Workers"], featured: true },
    { id: "pixelcamp", name: "픽셀 캠핑 불멍", url: "https://pixelcamp.simiya.site/", domain: "pixelcamp.simiya.site",
      image: "assets/portfolio/pixelcamp.png", imageW: 1200, imageH: 630, category: "힐링",
      summary: "오픈소스 Pixel Plays 엔진(MIT)을 커스터마이징해 실제 날씨와 계절 데이터에 따라 캠핑장 장면이 실시간으로 바뀌도록 구현했습니다. 효과음은 Web Audio 코드로 직접 합성하고 기록은 로컬 저장소에 보관합니다.",
      points: [
        "Open-Meteo 실제 날씨를 15분마다 반영해 비·눈이 오면 캠퍼의 행동이 달라짐",
        "호숫가·계곡·잣나무숲 3곳과 사계절 장면",
        "AI로 만든 배경 음악 4곡(블루스·보사노바·재즈·로파이)"
      ],
      tags: ["Pixel Art", "Canvas", "Web Audio", "Weather API", "Cloudflare Workers"], featured: false },
    { id: "meetway", name: "이상형 산책", url: "https://meetway.simiya.site/", domain: "meetway.simiya.site",
      image: "assets/portfolio/meetway.jpg", imageW: 1200, imageH: 630, category: "스토리",
      summary: "약 5분 분량의 분기형 인터랙티브 스토리 웹 앱. 접속 시점의 현재 날씨·시각·계절에 따라 배경 풍경이 동적으로 변화하며, 산책 중 내린 선택 결과에 따라 20가지 유형 중 하나를 제공합니다.",
      points: [
        "메신저로 대화하며 걷는 계절별 대본 4개, 길 끝에서 만나는 인물 카드 14명",
        "인물과 배경 그림은 AI 이미지 모델로 제작, 걷는 모습은 스프라이트 시트 애니메이션",
        "결과마다 고유 주소와 링크 미리보기 그림을 제공"
      ],
      tags: ["Interactive Story", "Dynamic Scene", "AI Assets", "Mobile Web", "Cloudflare Workers"], featured: false },
    { id: "ialki", name: "이세계 둥지", url: "https://ialki.simiya.site/", domain: "ialki.simiya.site",
      image: "assets/portfolio/ialki.png", imageW: 1200, imageH: 630, category: "게임",
      summary: "사용자의 육성 데이터에 따라 5가지 형태로 분기하는 성장 로직을 구현한 가상 펫 웹 게임. 수집한 개체를 기록하는 도감 시스템과 추억 카드 공유 기능을 제공합니다.",
      points: [
        "이세계 포탈에서 내려온 알을 부화시켜, 종족과 속성 조합으로 매번 다른 환수를 코드로 그리는 절차적 픽셀 도트",
        "4일 동안 알에서 성체까지 성장, 접속하지 않은 동안에도 이어지는 오프라인 진행",
        "빌드 도구 없는 바닐라 JS, 진행 상황은 브라우저에 저장"
      ],
      tags: ["Game Logic", "Virtual Pet", "Procedural Pixel", "Card Share", "Cloudflare"], featured: false },
    { id: "palmrpg", name: "손바닥 RPG", url: "https://palmrpg.simiya.site/", domain: "palmrpg.simiya.site",
      image: "assets/portfolio/palmrpg.jpg", imageW: 1200, imageH: 630, category: "게임",
      summary: "GPT Image 2로 만든 컨셉 아트에서 출발해 아이소메트릭 뷰 RPG의 구조까지 만들 수 있는지를 AI로 검증한 프로젝트. 스토리를 바탕으로 생성한 이미지를 아이소메트릭 SD 캐릭터로 전환하는 파이프라인을 구성하고, 실제로 플레이되는 택틱스 RPG로 완성하는 단계까지 확인했습니다.",
      points: [
        "주인공과 마왕의 원화(표정 초상)를 같은 디자인의 2등신 SD 스프라이트와 공격·시전 동작 시트로 전환",
        "아이소메트릭 좌표 변환과 격자 턴제 전투를 게임 라이브러리 없이 Canvas 2D로 직접 구현, 맵 6곳",
        "첫눈에 반한 마왕에게 고백하려면 이겨야 하는 코미디 판타지, 지면 아침으로 되돌아가 다시 도전"
      ],
      tags: ["AI Concept Art", "Isometric", "SD Sprite Pipeline", "Tactics RPG", "Cloudflare"], featured: false },
    { id: "lamp", name: "등불호", url: "https://lamp.simiya.site/", domain: "lamp.simiya.site",
      image: "assets/portfolio/lamp.jpg", imageW: 1200, imageH: 630, category: "게임",
      summary: "안개 낀 군도의 다섯 섬에 타일을 놓아 등불을 밝히고, 밤마다 몰려오는 안개 괴물을 막아 내며 생물 도감을 채우는 3D 타일 게임. 게임 엔진 없이 Three.js와 TypeScript로 직접 구현했고, 원화를 게임용 저폴리 3D 모델로 바꾸는 AI 파이프라인을 구성했습니다.",
      points: [
        "캐릭터·생물·보스 원화를 Nano Banana Pro(측면·후면 생성) → Meshy 3D 변환 → Blender 저폴리화 → meshopt 압축으로 전환, 모델 15종 합계 약 250KB",
        "이야기 장면 39개(그림 51장)는 기준 그림으로 화풍을 고정해 AI 이미지 모델로 제작, 배경음악과 효과음 17종은 음원 파일 없이 Web Audio 코드로 합성",
        "렌더러와 분리한 순수 TypeScript 게임 코어를 Vitest로 검증, IndexedDB 저장·서비스 워커 오프라인 실행·모바일 터치 조작 지원"
      ],
      tags: ["Three.js", "TypeScript", "AI 3D Pipeline", "Web Audio", "Cloudflare Workers"], featured: false },
    { id: "video-director", name: "video-director 스킬", url: "https://github.com/likestrike/video-director-skill", domain: "github.com/likestrike", open: "GitHub에서 보기",
      image: "assets/portfolio/video-director.jpg", imageW: 1200, imageH: 630, category: "Claude 스킬",
      summary: "영상 기획 한 줄을 연출가의 판단이 담긴 AI 영상 프롬프트로 바꿔 주는 Claude 스킬. 꾸밈말을 늘리는 대신 주인공을 정하고, 시간을 구간으로 나누고, 제품이 두 개로 늘거나 바퀴가 헛도는 것 같은 실패를 미리 문장으로 막습니다.",
      points: [
        "대표 이미지는 같은 모델에 '아이스 아메리카노 광고' 한 줄만 넣은 결과(왼쪽)와 스킬이 ①피사체 ②순간 ③카메라 ④빛과 색을 정해 준 결과(오른쪽)",
        "자동차·음식 광고부터 게임 시네마틱·애니메이션·실사까지 장르 규칙 13개와 연출 갈래 46개로 나누어, 기획에 맞는 규칙만 골라 읽는 구조",
        "주제 4개를 정지 그림으로 비교한 소규모 블라인드 시험에서 AI 채점자 둘이 '영상의 한 장면으로 쓸 만한 쪽'으로 8번 모두 스킬 쪽을 선택"
      ],
      tags: ["Claude Skill", "Prompt Engineering", "AI Video", "Open Source (MIT)"], featured: false }
  ]
};
