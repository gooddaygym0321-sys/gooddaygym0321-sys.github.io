/**
 * 굿데이짐 (Good Day Gym) 사이트 설정 파일
 * ---------------------------------------------------------
 * 홈페이지의 연락처, 운영시간, 트레이너, 가격표, 예약 링크 등은
 * 이 파일만 수정하시면 자동으로 화면에 반영됩니다.
 */

window.GOODDAY_CONFIG = {
  brand: {
    nameKo: "굿데이짐",
    nameEn: "GOOD DAY GYM",
    subTitle: "Weight × Pilates 1:1 Private PT",
    slogan: "좋은 하루가 모여, 좋은 인생을 만든다",
    sloganEn: "GOOD DAYS BUILD A GOOD LIFE",
    representative: "임재완",
    businessNumber: "000-00-00000",
    phone: "010-2886-3829",
    phoneHref: "tel:01028863829",
  },

  // 사진 교체 설정 (images/ 폴더에 사진을 넣고 경로를 입력하면 일러스트 대신 실제 사진이 표시됩니다)
  // 예: hero: "images/hero-studio.jpg"
  photos: {
    hero: "",
    weightZone: "images/space-weight.jpg",
    pilatesZone: "images/space-pilates.jpg",
  },

  // 외부 예약 및 지도 링크 (카카오톡 채널·네이버 예약 URL은 실제 링크로 교체해 주세요)
  links: {
    kakaoChannel: "https://pf.kakao.com/",
    naverBooking: "https://map.naver.com/p/search/%EA%B5%BF%EB%8D%B0%EC%9D%B4%EC%A7%90/place/1282965769?placePath=%2Fticket%3Fbk_query%3D%EA%B5%BF%EB%8D%B0%EC%9D%B4%EC%A7%90%26entry%3Dpll%26fromNxList%3Dtrue%26from%3Dmap%26fromPanelNum%3D2%26locale%3Dko%26svcName%3Dmap_pcv5%26searchText%3D%EA%B5%BF%EB%8D%B0%EC%9D%B4%EC%A7%90&searchType=place&c=15.00,0,0,0,dh",
    naverMap: "https://map.naver.com/p/entry/place/1282965769",
    kakaoMap: "https://map.kakao.com/link/search/%EA%B2%BD%EA%B8%B0%EB%8F%84%20%ED%95%98%EB%82%A8%EC%8B%9C%20%EB%AF%B8%EC%82%AC%EA%B0%95%EB%B3%80%EC%84%9C%EB%A1%9C%2025%20%EB%AF%B8%EC%82%AC%ED%85%8C%EC%8A%A4%ED%83%80%ED%83%80%EC%9B%8C",
    instagram: "https://instagram.com/",
    // 무료 폼 수신 서비스(Formspree 또는 Web3Forms) 엔드포인트 URL
    // 예: "https://formspree.io/f/xxxxxxx" (비워두면 신청 내용 복사 + 카카오 안내 모드로 동작)
    formEndpoint: "",
  },

  // 위치 및 주차 정보
  location: {
    shortGuide: "하남 미사테스타 타워 1층 R118 · R119호 — 웨이트와 필라테스를 모두 갖춘 프라이빗 1:1 공간",
    address: "경기도 하남시 미사강변서로 25 미사테스타 타워 1층 R118, R119호",
    parking: "미사테스타 타워 건물 내 주차장 이용 가능",
    transit: "미사테스타 타워 1층 R118, R119호 (네비게이션 ‘미사테스타 타워’ 검색)",
  },

  // 운영 시간 (실시간 영업 상태 배지 계산에 사용됩니다)
  hours: {
    schedule: [
      {
        label: "평일 (월 ~ 금)",
        days: [1, 2, 3, 4, 5],
        open: "09:00",
        close: "23:00",
        note: "",
      },
      {
        label: "토요일",
        days: [6],
        open: "10:00",
        close: "13:00",
        note: "",
      },
      {
        label: "일요일",
        days: [0],
        open: null,
        close: null,
        note: "정기 휴무",
      },
    ],
    notice: "1:1 전담 수업으로 운영됩니다. 방문 상담 및 체험 문의는 사전 예약 후 방문해 주시면 대기 없이 정밀 상담을 도와드립니다.",
  },

  // 5대 핵심 프로그램
  programs: {
    weight: {
      tabLabel: "체중 감량",
      synergy: "웨이트 70% + 필라테스 30% 시너지",
      title: "체중 감량 (건강한 다이어트)",
      desc: "무작정 굶고 유산소만 반복하는 다이어트가 아닙니다. 기초대사량을 높이는 웨이트 트레이닝과 탄력 있는 속근육을 만드는 필라테스를 결합해 요요 없이 균형 잡힌 라인을 완성합니다.",
      points: [
        "주기적 체성분·체형 변화 추적 및 맞춤 리포트 관리",
        "대근육 중심 근력 향상 + 코어 안정화로 대사량 극대화",
        "외식·회식 속에서도 유지 가능한 현실적인 데일리 식단 피드백",
      ],
      targets: [
        "매번 요요를 겪어 지속 가능한 감량을 원하는 분",
        "체중 숫자보다 탄탄하고 슬림한 바디라인을 원하는 분",
        "식단과 운동을 혼자 하기 어려워 체계적 관리가 필요한 분",
      ],
    },
    muscle: {
      tabLabel: "근성장",
      synergy: "웨이트 85% + 관절 가동성·필라테스 15% 시너지",
      title: "근성장 (근비대 · 스트렝스 트레이닝)",
      desc: "단순히 무거운 중량만 드는 운동은 부상 위험을 높입니다. 관절 정렬과 가동성을 확보한 상태에서 정확한 타깃 자극과 점진적 과부하를 설계해 안전하고 확실하게 근육량과 스트렝스를 키웁니다.",
      points: [
        "체형·관절 비율에 맞춘 스쿼트·데드리프트·프레스 등 핵심 리프팅 교정",
        "부위별 정확한 고립 자극과 점진적 과부하(중량·볼륨) 데이터 기록 관리",
        "관절 안정화·가동성 루틴 병행으로 부상 없는 고중량 퍼포먼스 향상",
      ],
      targets: [
        "마른 체형(벌크업)을 탄탄하고 균형 잡힌 체격으로 바꾸고 싶은 분",
        "혼자 웨이트를 해도 타깃 부위에 자극이 잘 안 오거나 중량이 정체된 분",
        "부상 없이 안전하게 근력과 근육량을 체계적으로 키우고 싶은 분",
      ],
    },
    pain: {
      tabLabel: "통증 완화",
      synergy: "필라테스 60% + 기능성 웨이트 40% 시너지",
      title: "통증 완화 트레이닝",
      desc: "목·어깨 결림, 허리 뻐근함, 무릎 불편감의 원인은 잘못된 움직임 패턴에 있습니다. 근막 이완과 DNS 기반 안정화, 기능성 근력 운동으로 통증이 재발하지 않는 몸을 만듭니다.",
      points: [
        "통증 유발 동작 및 관절 가동범위(ROM) 정밀 평가",
        "필라테스 스프링 저항 및 근막·호흡 기반 저부하 안정화",
        "일상·사무실에서 바로 실천하는 맞춤 통증 예방 루틴 제공",
      ],
      targets: [
        "오래 앉아 일하며 목·어깨·허리 통증이 반복되는 직장인",
        "마사지나 도수치료 후에도 며칠 지나면 다시 아파지는 분",
        "몸이 아파 운동을 시작하기 두려우셨던 분",
      ],
    },
    rehab: {
      tabLabel: "재활 트레이닝",
      synergy: "스포츠재활 프로토콜 + 기구 필라테스 & 단계별 웨이트",
      title: "재활 트레이닝",
      desc: "하늘병원 스포츠재활센터 선수재활팀 출신의 전문 노하우로 부상·수술 이후 약해진 관절과 근력을 안전하게 회복합니다. 단계별 부하 조절로 건강한 일상과 스포츠 복귀를 돕습니다.",
      points: [
        "좌우 근력 불균형 및 보상 작용 정밀 기능 평가",
        "캐딜락·리포머 기반 관절 부담 없는 기능 회복 운동",
        "회복 단계별 점진적 근력 강화 및 스포츠·일상 동작 재교육",
      ],
      targets: [
        "디스크·회전근개·십자인대 등 부상 및 수술 후 회복이 필요한 분",
        "병원 치료 이후 일상 근력을 안전하게 되찾고 싶은 분",
        "출산 후 골반·코어 기능 회복이 필요한 분",
      ],
    },
    posture: {
      tabLabel: "체형 교정",
      synergy: "필라테스 50% + 교정 웨이트 50% 밸런스",
      title: "체형 교정 트레이닝",
      desc: "거북목, 라운드숄더, 굽은 등, 골반 틀어짐을 바로잡아 바르고 당당한 정렬을 되찾습니다. 필라테스로 정렬을 맞추고 웨이트로 바른 자세를 유지할 근력을 단단히 고정합니다.",
      points: [
        "전후·측면 체형 평가 및 단계별 시각적 변화 추적 관리",
        "단축된 근육 이완 + 약화된 등·코어·둔근 집중 강화",
        "앉기·서기·걷기 등 생활 속 바른 자세 습관 코칭",
      ],
      targets: [
        "거울 볼 때마다 굽은 어깨·거북목이 신경 쓰이는 분",
        "골반 비대칭이나 좌우 밸런스 무너짐이 고민이신 분",
        "바른 자세와 탄탄한 코어로 활기찬 인상을 만들고 싶은 분",
      ],
    },
  },

  // 트레이너 소개 (photo에 "images/trainer-ceo.jpg" 등을 넣으면 실제 사진이 표시됩니다)
  trainers: [
    {
      name: "임재완",
      role: "GoodDay Gym 대표",
      specialty: "스포츠재활 · 체형교정 · 통증완화 · 체중감량",
      quote: "“좋은 하루가 모여 좋은 인생을 만듭니다. 병원 스포츠재활센터와 현장 트레이닝 경험을 바탕으로, 통증 없이 지속 가능한 가장 안전하고 체계적인 운동을 함께하겠습니다.”",
      careers: [
        "한국체육대학교 사회체육학과 졸업",
        "현) GoodDay Gym 대표",
        "전) 헬스보이짐 상암점 트레이너 팀장",
        "전) 하늘병원 스포츠재활센터 선수재활팀 트레이너",
        "전) 드림한마음 재활운동센터 실습",
        "전) 슬림앤스트롱 구리수택점 트레이너",
      ],
      credentials: [
        "사단법인 스포츠 마사지 · 체형교정사",
        "생활스포츠지도사 2급 (보디빌딩)",
        "대한선수트레이너협회(R-KATA) 수료",
        "대한선수트레이너협회 R-KATA Bridge코스 수료",
        "STC Basic · Advance course 수료",
        "DNS Introduction 수료",
        "FPS NSCA Korea 플라이오메트릭 전문가과정 수료",
        "Dr. Robert Schleip Fascia Workshop 이수",
      ],
      initial: "GD",
      accent: "sage",
      photo: "images/trainer-ceo.jpg",
    },
  ],

  // 가격표 (모두 부가세 포함)
  pricing: [
    {
      badge: "입문 · 집중 케어",
      title: "1:1 통합 PT 10회",
      price: "750,000원",
      sub: "회당 75,000원 · 부가세(VAT) 포함",
      desc: "체형·기능 평가 기반 운동 기본기 습득 및 통증 완화 입문 코스",
      featured: false,
    },
    {
      badge: "가장 인기",
      title: "1:1 통합 PT 20회",
      price: "1,300,000원",
      sub: "회당 65,000원 · 부가세(VAT) 포함",
      desc: "체중 감량과 체형 교정의 확실한 변화를 만드는 가장 추천하는 패키지",
      featured: true,
    },
    {
      badge: "재활 · 장기 루틴 정착",
      title: "1:1 통합 PT 30회",
      price: "1,650,000원",
      sub: "회당 55,000원 · 부가세(VAT) 포함",
      desc: "재활 트레이닝 및 건강한 평생 운동 습관 정착을 위한 최고 혜택 구성",
      featured: false,
    },
  ],
};
