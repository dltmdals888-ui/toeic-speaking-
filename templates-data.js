// 템플릿 데이터 — 말문에서 새로 쓴 연습용 세트 90개 (IM/IH/AL × Part 1~5 × 6세트)
// 다른 앱·책의 문장을 옮기지 않았습니다.
const TEMPLATE_SETS = [
  /* ================= Part 1 · 지문 읽기 ================= */
  // ---------- IM ----------
  { id: 'IM-P1-01', level: 'IM', part: 1, no: 1, title_ko: '지하철 주말 운행 안내',
    question: '지하철 3호선 주말 운행 변경 안내방송',
    lines: [
      { en: 'Attention, passengers on the Green Line.', ko: '초록색 노선을 이용하시는 승객 여러분, 안내 말씀 드립니다.' },
      { en: 'This Saturday, trains will not stop at Central Station because of track repairs.', ko: '이번 토요일에는 선로 보수 공사로 인해 열차가 센트럴역에 서지 않습니다.' },
      { en: 'Please use the shuttle bus from Park Avenue Station instead.', ko: '대신 파크 애비뉴역에서 운행하는 셔틀버스를 이용해 주세요.' },
      { en: 'The shuttle leaves every ten minutes from seven in the morning.', ko: '셔틀버스는 아침 7시부터 10분 간격으로 출발합니다.' },
      { en: 'We apologize for the inconvenience and thank you for your patience.', ko: '불편을 드려 죄송하며, 양해해 주셔서 감사합니다.' }
    ],
    vocab: [
      { en: 'passengers', ko: '승객들' },
      { en: 'repairs', ko: '수리, 보수' },
      { en: 'shuttle', ko: '셔틀버스' },
      { en: 'instead', ko: '대신에' },
      { en: 'inconvenience', ko: '불편' },
      { en: 'patience', ko: '인내, 참을성' }
    ] },
  { id: 'IM-P1-02', level: 'IM', part: 1, no: 2, title_ko: '서점 여름 세일 광고',
    question: '페이지 원 서점 여름 세일 라디오 광고',
    lines: [
      { en: 'Hello, book lovers! Page One Bookstore is closing its summer sale this Sunday.', ko: '안녕하세요, 책을 사랑하는 분들! 페이지 원 서점이 이번 일요일에 여름 세일을 마감합니다.' },
      { en: "Every paperback is half price, and children's picture books are buy one, get one free.", ko: '모든 문고판 도서는 반값이고, 어린이 그림책은 하나 사면 하나를 더 드립니다.' },
      { en: 'Members also get an extra ten percent off at the register.', ko: '회원님께는 계산대에서 10퍼센트를 추가로 할인해 드립니다.' },
      { en: 'Come early, because the most popular titles sell out quickly.', ko: '인기 있는 책들은 금방 팔리니 일찍 와 주세요.' },
      { en: 'The store opens at nine.', ko: '매장은 9시에 문을 엽니다.' }
    ],
    vocab: [
      { en: 'bookstore', ko: '서점' },
      { en: 'paperback', ko: '문고판 책' },
      { en: 'picture books', ko: '그림책' },
      { en: 'register', ko: '계산대' },
      { en: 'titles', ko: '책 제목, 출간물' }
    ] },
  { id: 'IM-P1-03', level: 'IM', part: 1, no: 3, title_ko: '도서관 연장 운영 안내',
    question: '시립도서관 평일 연장 운영 안내방송',
    lines: [
      { en: "Good morning, visitors. Starting next Monday, the City Library will stay open until ten o'clock on weekdays.", ko: '방문객 여러분, 안녕하세요. 다음 주 월요일부터 시립도서관은 평일에 밤 10시까지 문을 엽니다.' },
      { en: 'The reading room on the second floor will have new study lights and more power outlets.', ko: '2층 열람실에는 새 조명과 더 많은 콘센트가 설치됩니다.' },
      { en: 'During exam week, group study rooms can be reserved online for two hours at a time.', ko: '시험 기간에는 그룹 스터디룸을 온라인으로 한 번에 2시간씩 예약할 수 있습니다.' },
      { en: 'Please keep your phone on silent.', ko: '휴대전화는 꼭 무음으로 해 주세요.' }
    ],
    vocab: [
      { en: 'visitors', ko: '방문객' },
      { en: 'weekdays', ko: '평일' },
      { en: 'outlets', ko: '콘센트' },
      { en: 'reserved', ko: '예약하다' },
      { en: 'silent', ko: '무음의' }
    ] },
  { id: 'IM-P1-04', level: 'IM', part: 1, no: 4, title_ko: '무료 아침 요가 교실',
    question: '웨스트사이드 커뮤니티 센터 무료 요가 안내',
    lines: [
      { en: 'Hello, neighbors. The Westside Community Center is offering free morning yoga classes every Tuesday and Thursday.', ko: '이웃 여러분, 안녕하세요. 웨스트사이드 커뮤니티 센터에서 매주 화요일과 목요일 아침에 무료 요가 교실을 운영합니다.' },
      { en: 'Classes begin at seven thirty and last forty-five minutes.', ko: '수업은 7시 30분에 시작하며 45분 동안 진행됩니다.' },
      { en: 'Mats and water are provided, so just wear comfortable clothes and bring a small towel.', ko: '매트와 물은 제공되니 편한 옷을 입고 작은 수건만 가져오세요.' },
      { en: 'No experience is needed.', ko: '경험은 필요 없습니다.' },
      { en: 'To join, sign up at the front desk before Monday.', ko: '참여하시려면 월요일 전까지 안내 데스크에서 신청해 주세요.' }
    ],
    vocab: [
      { en: 'neighbors', ko: '이웃 사람들' },
      { en: 'community', ko: '지역 사회, 커뮤니티' },
      { en: 'comfortable', ko: '편안한' },
      { en: 'towel', ko: '수건' },
      { en: 'experience', ko: '경험' }
    ] },
  { id: 'IM-P1-05', level: 'IM', part: 1, no: 5, title_ko: '강변 농산물 시장 개장',
    question: '리버사이드 농산물 직거래 시장 개장 안내',
    lines: [
      { en: 'Hello, shoppers! The Riverside Farmers Market opens for the season this Saturday at eight in the morning.', ko: '쇼핑객 여러분, 안녕하세요! 리버사이드 농산물 시장이 이번 토요일 아침 8시에 새 시즌을 엽니다.' },
      { en: 'Local farmers will bring fresh strawberries, honey, and homemade cheese.', ko: '지역 농부들이 신선한 딸기, 꿀, 직접 만든 치즈를 가져옵니다.' },
      { en: 'The first fifty customers receive a free cloth shopping bag.', ko: '먼저 오신 50명에게는 천 쇼핑백을 무료로 드립니다.' },
      { en: 'There will also be live music near the river at noon.', ko: '정오에는 강가 근처에서 라이브 음악 공연도 있습니다.' },
      { en: 'Bring the whole family!', ko: '온 가족이 함께 오세요!' }
    ],
    vocab: [
      { en: 'shoppers', ko: '쇼핑객들' },
      { en: 'farmers', ko: '농부들' },
      { en: 'strawberries', ko: '딸기' },
      { en: 'homemade', ko: '집에서 만든' },
      { en: 'cloth', ko: '천, 헝겊' }
    ] },
  { id: 'IM-P1-06', level: 'IM', part: 1, no: 6, title_ko: '사무실 화재 대피 훈련',
    question: '빌딩 화재 대피 훈련 안내방송',
    lines: [
      { en: "May I have your attention, please. We will hold a fire drill in the building today at three o'clock.", ko: '잠시 안내 말씀 드립니다. 오늘 오후 3시에 건물 전체 화재 대피 훈련을 실시합니다.' },
      { en: 'When the alarm sounds, leave your desk immediately and use the stairs.', ko: '경보가 울리면 즉시 자리에서 일어나 계단을 이용해 주세요.' },
      { en: 'Do not use the elevators.', ko: '엘리베이터는 사용하지 마세요.' },
      { en: 'Walk outside to the parking lot and wait near the flagpole.', ko: '밖으로 나와 주차장으로 이동한 뒤 깃대 근처에서 기다려 주세요.' },
      { en: 'The whole drill should take about fifteen minutes.', ko: '훈련은 전체 15분 정도 걸릴 예정입니다.' }
    ],
    vocab: [
      { en: 'attention', ko: '주의, 관심' },
      { en: 'drill', ko: '훈련' },
      { en: 'alarm', ko: '경보' },
      { en: 'immediately', ko: '즉시' },
      { en: 'elevators', ko: '엘리베이터' },
      { en: 'flagpole', ko: '깃대' }
    ] },
  // ---------- IH ----------
  { id: 'IH-P1-01', level: 'IH', part: 1, no: 1, title_ko: '공항 셔틀 승차 장소 변경',
    question: '호텔 셔틀 승차 위치 및 운행 시간 안내',
    lines: [
      { en: 'Good afternoon, travelers. Due to road construction near Terminal Two, the hotel shuttle will pick up guests at Exit Four instead of Exit Three.', ko: '여행객 여러분, 안녕하세요. 2터미널 근처 도로 공사로 인해 호텔 셔틀이 3번 출구가 아닌 4번 출구에서 손님을 태웁니다.' },
      { en: 'Shuttles run every twenty minutes between six in the morning and eleven at night.', ko: '셔틀은 아침 6시부터 밤 11시까지 20분 간격으로 운행합니다.' },
      { en: 'The ride takes about fifteen minutes, depending on traffic.', ko: '교통 상황에 따라 다르지만 이동 시간은 약 15분입니다.' },
      { en: 'Please allow extra time before your flight.', ko: '항공편에 여유 있게 도착할 수 있도록 시간을 더 잡아 주세요.' }
    ],
    vocab: [
      { en: 'travelers', ko: '여행객들' },
      { en: 'construction', ko: '공사' },
      { en: 'terminal', ko: '터미널' },
      { en: 'guests', ko: '손님들' },
      { en: 'depending on', ko: '~에 따라' }
    ] },
  { id: 'IH-P1-02', level: 'IH', part: 1, no: 2, title_ko: '전자제품 수리점 할인',
    question: '테크픽스 수리점 화면 수리 할인 광고',
    lines: [
      { en: 'Are your headphones broken or your laptop running slowly? TechFix on Oak Street can help.', ko: '헤드폰이 고장 났거나 노트북이 느려졌나요? 오크가의 테크픽스가 도와드립니다.' },
      { en: 'This month only, we are offering fifteen percent off all screen repairs.', ko: '이번 달만 모든 화면 수리비를 15퍼센트 할인해 드립니다.' },
      { en: 'We also recycle old batteries safely for free.', ko: '오래된 배터리도 안전하게 무료로 수거해 드립니다.' },
      { en: 'Drop by before Saturday and mention our radio ad to receive a free cleaning kit.', ko: '토요일 전에 들러 저희 라디오 광고를 언급하시면 무료 세척 키트를 드립니다.' }
    ],
    vocab: [
      { en: 'headphones', ko: '헤드폰' },
      { en: 'laptop', ko: '노트북' },
      { en: 'repairs', ko: '수리' },
      { en: 'batteries', ko: '배터리' },
      { en: 'mention', ko: '언급하다' },
      { en: 'receive', ko: '받다' }
    ] },
  { id: 'IH-P1-03', level: 'IH', part: 1, no: 3, title_ko: '분리수거 변경 안내',
    question: '주민 대상 재활용 수거일 변경 안내',
    lines: [
      { en: 'Reminder for residents: Starting in April, paper and plastic recycling will be collected every Wednesday morning.', ko: '주민 여러분께 알려 드립니다. 4월부터 종이와 플라스틱 재활용품은 매주 수요일 아침에 수거합니다.' },
      { en: "Please place your bins on the sidewalk by seven o'clock.", ko: '수거함은 7시까지 인도에 내놓아 주세요.' },
      { en: 'Glass bottles should go in the special blue container behind the community office.', ko: '유리병은 주민센터 뒤편의 전용 파란 용기에 넣어 주세요.' },
      { en: 'Wrapping paper with shiny tape cannot be recycled.', ko: '반짝이는 테이프가 붙은 포장지는 재활용할 수 없습니다.' },
      { en: 'Call the city office if you have questions.', ko: '궁금한 점이 있으면 시청에 전화해 주세요.' }
    ],
    vocab: [
      { en: 'residents', ko: '주민들' },
      { en: 'recycling', ko: '재활용' },
      { en: 'collected', ko: '수거되다' },
      { en: 'sidewalk', ko: '인도, 보도' },
      { en: 'container', ko: '용기' },
      { en: 'wrapping paper', ko: '포장지' }
    ] },
  { id: 'IH-P1-04', level: 'IH', part: 1, no: 4, title_ko: '야외 재즈 공연 우천 안내',
    question: '하버 공원 야외 재즈 공연 시간 변경 안내',
    lines: [
      { en: "Attention, concert fans. Tonight's outdoor jazz concert at Harbor Park will begin thirty minutes later than planned because of rain.", ko: '공연을 기다리시는 팬 여러분, 안내 드립니다. 비 때문에 오늘 하버 공원 야외 재즈 공연은 예정보다 30분 늦게 시작합니다.' },
      { en: 'Gates open at seven thirty, and the music starts at eight fifteen.', ko: '입장은 7시 30분에 시작하고 음악은 8시 15분에 시작합니다.' },
      { en: 'Please bring a waterproof jacket or a small umbrella.', ko: '방수 재킷이나 작은 우산을 챙겨 오세요.' },
      { en: 'Food trucks will stay open until ten.', ko: '푸드트럭은 10시까지 운영합니다.' },
      { en: 'We will update the website if the weather gets worse.', ko: '날씨가 더 나빠지면 홈페이지에 안내를 올리겠습니다.' }
    ],
    vocab: [
      { en: 'concert', ko: '공연, 콘서트' },
      { en: 'planned', ko: '계획된' },
      { en: 'waterproof', ko: '방수의' },
      { en: 'umbrella', ko: '우산' },
      { en: 'weather', ko: '날씨' }
    ] },
  { id: 'IH-P1-05', level: 'IH', part: 1, no: 5, title_ko: '약국 독감 예방접종 안내',
    question: '리버 약국 독감 예방접종 안내방송',
    lines: [
      { en: 'Good morning. River Pharmacy now offers flu shots without an appointment every weekday from nine to five.', ko: '안녕하세요. 리버 약국에서 이제 평일 오전 9시부터 오후 5시까지 예약 없이 독감 예방접종을 해 드립니다.' },
      { en: 'The nurse is available until noon on Saturdays.', ko: '간호사는 토요일 정오까지 근무합니다.' },
      { en: 'Please bring your health card and wear a short-sleeved shirt.', ko: '건강보험증을 가져오시고 반소매 셔츠를 입고 오세요.' },
      { en: 'The process takes less than ten minutes.', ko: '접종 과정은 10분도 걸리지 않습니다.' },
      { en: "This year's vaccine is free for seniors and five dollars for adults under sixty.", ko: '올해 백신은 어르신은 무료이고, 60세 미만 성인은 5달러입니다.' }
    ],
    vocab: [
      { en: 'pharmacy', ko: '약국' },
      { en: 'appointment', ko: '예약' },
      { en: 'flu shots', ko: '독감 예방주사' },
      { en: 'vaccine', ko: '백신' },
      { en: 'seniors', ko: '어르신, 고령자' },
      { en: 'short-sleeved', ko: '반소매의' }
    ] },
  { id: 'IH-P1-06', level: 'IH', part: 1, no: 6, title_ko: '여름 온라인 강좌 등록',
    question: '대학 여름 온라인 강좌 등록 마감 안내',
    lines: [
      { en: 'Hello, students. Registration for the summer online courses closes this Friday at midnight.', ko: '학생 여러분, 안녕하세요. 여름 온라인 강좌 등록이 이번 금요일 자정에 마감됩니다.' },
      { en: 'The university is adding two new classes: Business Writing and Basic Coding.', ko: '대학교는 비즈니스 글쓰기와 기초 코딩, 두 과목을 새로 개설합니다.' },
      { en: 'Each class meets live twice a week, and recordings are posted the same day.', ko: '각 수업은 일주일에 두 번 실시간으로 진행되며, 녹화 영상은 당일에 올라옵니다.' },
      { en: 'Students who finish all assignments receive a certificate.', ko: '모든 과제를 마친 학생에게는 수료증을 드립니다.' },
      { en: 'Visit the course website to sign up.', ko: '수강 신청은 강좌 홈페이지에서 해 주세요.' }
    ],
    vocab: [
      { en: 'registration', ko: '등록, 신청' },
      { en: 'courses', ko: '강좌' },
      { en: 'midnight', ko: '자정' },
      { en: 'assignments', ko: '과제' },
      { en: 'certificate', ko: '수료증' }
    ] },
  // ---------- AL ----------
  { id: 'AL-P1-01', level: 'AL', part: 1, no: 1, title_ko: '디자인 컨퍼런스 기조연설 장소 변경',
    question: '연례 디자인 컨퍼런스 기조연설 안내',
    lines: [
      { en: 'Welcome to the annual Design Innovators Conference.', ko: '연례 디자인 이노베이터 컨퍼런스에 오신 것을 환영합니다.' },
      { en: "Tomorrow's keynote speech by Dr. Hannah Lee has been moved to the Grand Ballroom because of higher attendance than expected.", ko: '예상보다 많은 참석 인원 때문에 한나 리 박사의 내일 기조연설은 그랜드 볼룸으로 장소가 변경되었습니다.' },
      { en: 'It will still begin at nine thirty.', ko: '시작 시간은 그대로 9시 30분입니다.' },
      { en: 'Badge pickup opens at eight in the lobby.', ko: '참가증 수령은 8시부터 로비에서 가능합니다.' },
      { en: 'Please wear your badge at all times, and remember that sessions are recorded for online participants.', ko: '참가증은 항상 착용해 주시고, 모든 세션이 온라인 참가자를 위해 녹화된다는 점을 기억해 주세요.' }
    ],
    vocab: [
      { en: 'annual', ko: '연례의' },
      { en: 'keynote speech', ko: '기조연설' },
      { en: 'attendance', ko: '참석 인원' },
      { en: 'ballroom', ko: '대연회장' },
      { en: 'badge', ko: '참가증' },
      { en: 'participants', ko: '참가자들' }
    ] },
  { id: 'AL-P1-02', level: 'AL', part: 1, no: 2, title_ko: '신규 해산물 비스트로 리뷰',
    question: '하버가 신규 해산물 식당 평론 소개',
    lines: [
      { en: 'Our restaurant critic recently visited the new seafood bistro on Harbor Street.', ko: '저희 음식 평론가가 최근 하버가에 새로 문을 연 해산물 비스트로를 다녀왔습니다.' },
      { en: 'The grilled octopus was tender and smoky, and the lemon risotto was rich without being heavy.', ko: '구운 문어는 부드럽고 은은한 향이 났으며, 레몬 리조또는 느끼하지 않으면서도 풍미가 깊었습니다.' },
      { en: 'Prices are higher than average, but the friendly service makes up for it.', ko: '가격은 평균보다 높지만 친절한 서비스가 그만큼의 값을 합니다.' },
      { en: 'The only downside is the noise level on weekends.', ko: '유일한 단점은 주말의 소음 수준입니다.' },
      { en: 'Reservations are strongly recommended.', ko: '예약을 적극 추천합니다.' }
    ],
    vocab: [
      { en: 'critic', ko: '평론가' },
      { en: 'octopus', ko: '문어' },
      { en: 'tender', ko: '부드러운' },
      { en: 'risotto', ko: '리조또' },
      { en: 'downside', ko: '단점' },
      { en: 'reservations', ko: '예약' }
    ] },
  { id: 'AL-P1-03', level: 'AL', part: 1, no: 3, title_ko: '해변 정화활동 자원봉사 모집',
    question: '연례 해변 정화의 날 자원봉사자 모집',
    lines: [
      { en: 'Volunteers are needed for the annual Beach Cleanup Day this Sunday.', ko: '이번 일요일 열리는 연례 해변 정화의 날에 자원봉사자를 모집합니다.' },
      { en: 'We will meet at the north parking lot at eight in the morning and divide into small teams.', ko: '아침 8시에 북쪽 주차장에 모여 소그룹으로 나눌 예정입니다.' },
      { en: 'Gloves and trash bags will be provided, but please bring your own reusable water bottle.', ko: '장갑과 쓰레기 봉투는 제공되지만, 개인 물병은 직접 챙겨 오세요.' },
      { en: 'The city will offer free pizza at noon.', ko: '시에서는 정오에 무료 피자를 제공합니다.' },
      { en: 'Sign up at the community website by Friday.', ko: '금요일까지 지역 커뮤니티 웹사이트에서 신청해 주세요.' }
    ],
    vocab: [
      { en: 'volunteers', ko: '자원봉사자들' },
      { en: 'cleanup', ko: '정화, 청소' },
      { en: 'divide', ko: '나누다' },
      { en: 'reusable', ko: '재사용 가능한' },
      { en: 'gloves', ko: '장갑' }
    ] },
  { id: 'AL-P1-04', level: 'AL', part: 1, no: 4, title_ko: '소상공인 사이버 보안 워크숍',
    question: '무료 사이버 보안 워크숍 참가자 모집',
    lines: [
      { en: 'Small business owners are invited to a free cybersecurity workshop on Thursday evening.', ko: '소상공인 여러분을 목요일 저녁 무료 사이버 보안 워크숍에 초대합니다.' },
      { en: 'Experts from the national police agency will explain how to recognize fake emails and protect customer information.', ko: '경찰청 전문가들이 가짜 이메일을 알아보는 방법과 고객 정보를 보호하는 방법을 설명합니다.' },
      { en: 'The session includes practical exercises using laptops, so bring your own device.', ko: '워크숍에는 노트북을 이용한 실습이 포함되니 개인 기기를 가져오세요.' },
      { en: 'Space is limited to forty participants.', ko: '정원은 40명으로 제한됩니다.' },
      { en: 'Register by noon on Wednesday to receive the meeting link.', ko: '수요일 정오까지 등록하시면 참석 링크를 보내 드립니다.' }
    ],
    vocab: [
      { en: 'cybersecurity', ko: '사이버 보안' },
      { en: 'recognize', ko: '알아보다, 인식하다' },
      { en: 'agency', ko: '기관, 청' },
      { en: 'practical', ko: '실제적인, 실습의' },
      { en: 'limited', ko: '제한된' }
    ] },
  { id: 'AL-P1-05', level: 'AL', part: 1, no: 5, title_ko: '웨스트 브리지 주말 통제',
    question: '웨스트 브리지 도로 포장 공사 교통 안내',
    lines: [
      { en: 'Drivers should expect delays on the West Bridge this weekend.', ko: '운전자 여러분은 이번 주말 웨스트 브리지에서 지체를 예상하셔야 합니다.' },
      { en: 'The bridge will close in both directions from midnight Friday until five Monday morning while crews replace the road surface.', ko: '작업팀이 노면을 교체하는 동안 다리는 금요일 자정부터 월요일 새벽 5시까지 양방향 통행이 통제됩니다.' },
      { en: 'Detours will be clearly marked through Riverside Drive.', ko: '우회 도로는 리버사이드 드라이브를 통해 명확히 표시됩니다.' },
      { en: 'Public buses will run on their normal schedules but may take longer.', ko: '시내버스는 정상 운행하지만 시간이 더 걸릴 수 있습니다.' },
      { en: 'Check the traffic website before you leave home.', ko: '집을 나서기 전에 교통 정보 홈페이지를 확인해 주세요.' }
    ],
    vocab: [
      { en: 'delays', ko: '지연, 지체' },
      { en: 'directions', ko: '방향' },
      { en: 'surface', ko: '표면, 노면' },
      { en: 'detours', ko: '우회로' },
      { en: 'schedules', ko: '시간표, 일정' }
    ] },
  { id: 'AL-P1-06', level: 'AL', part: 1, no: 6, title_ko: '사진전 〈빛과 그림자〉',
    question: '시립미술관 청년 사진가 전시회 안내',
    lines: [
      { en: 'The City Museum is proud to present "Light and Shadow," a photography exhibition featuring thirty young artists.', ko: '시립미술관은 젊은 작가 30명이 참여하는 사진전 〈빛과 그림자〉를 선보입니다.' },
      { en: 'The show opens this Friday and continues through the end of June.', ko: '전시는 이번 금요일에 시작해 6월 말까지 이어집니다.' },
      { en: "Visitors can join guided tours every afternoon at two o'clock.", ko: '관람객은 매일 오후 2시에 해설 투어에 참여할 수 있습니다.' },
      { en: 'On Saturday mornings, children can try simple camera techniques in a hands-on workshop.', ko: '토요일 오전에는 어린이들이 체험 워크숍에서 간단한 카메라 기법을 배워 볼 수 있습니다.' },
      { en: 'Tickets are free for students.', ko: '학생은 무료로 입장할 수 있습니다.' }
    ],
    vocab: [
      { en: 'exhibition', ko: '전시회' },
      { en: 'featuring', ko: '~을 선보이는' },
      { en: 'guided tours', ko: '해설 투어' },
      { en: 'techniques', ko: '기법, 기술' },
      { en: 'hands-on', ko: '직접 체험하는' }
    ] },
  /* ================= Part 2 · 사진 묘사 ================= */
  // ---------- IM (p1~p6) ----------
  { id: 'IM-P2-01', level: 'IM', part: 2, no: 1, title_ko: '노트북을 보며 웃는 동료들', img: 'img/p1.jpg',
    lines: [
      { en: 'This picture shows a bright office with four coworkers gathered around a desk.', ko: '이 사진은 네 명의 동료가 책상 주위에 모여 있는 밝은 사무실을 보여 줍니다.' },
      { en: 'They are looking at two laptops and laughing together.', ko: '그들은 노트북 두 대를 보면서 함께 웃고 있습니다.' },
      { en: 'On the left, a man in a blue shirt is pointing at the screen.', ko: '왼쪽에는 파란 셔츠를 입은 남성이 화면을 가리키고 있습니다.' },
      { en: 'In the center, two women are leaning forward to see better.', ko: '가운데에는 여성 두 명이 더 잘 보려고 몸을 앞으로 기울이고 있습니다.' },
      { en: 'On the right, another man is holding a coffee cup and smiling.', ko: '오른쪽에는 또 다른 남성이 커피잔을 들고 미소 짓고 있습니다.' },
      { en: 'In the background, there are more desks, chairs, and a large window.', ko: '뒤쪽에는 책상과 의자, 큰 창문이 더 있습니다.' },
      { en: 'The people seem relaxed and happy working as a team.', ko: '사람들은 팀으로 일하며 편안하고 즐거워 보입니다.' }
    ],
    vocab: [
      { en: 'coworkers', ko: '동료들' },
      { en: 'gathered', ko: '모인' },
      { en: 'leaning', ko: '기대는' },
      { en: 'screen', ko: '화면' },
      { en: 'background', ko: '배경' },
      { en: 'relaxed', ko: '편안한' }
    ] },
  { id: 'IM-P2-02', level: 'IM', part: 2, no: 2, title_ko: '야외 꽃시장에서 꽃을 고르는 손님들', img: 'img/p2.jpg',
    lines: [
      { en: 'This is an outdoor flower market with a small flower shop in the middle.', ko: '이 사진은 가운데에 작은 꽃가게가 있는 야외 꽃시장입니다.' },
      { en: 'Several customers are standing in front of the shop and looking at the flowers.', ko: '몇몇 손님이 가게 앞에 서서 꽃을 구경하고 있습니다.' },
      { en: 'On the left, a woman is holding a bunch of pink flowers.', ko: '왼쪽에는 한 여성이 분홍색 꽃다발을 들고 있습니다.' },
      { en: 'In the center, the shop owner is wrapping flowers for a customer.', ko: '가운데에는 가게 주인이 손님을 위해 꽃을 포장하고 있습니다.' },
      { en: 'On the right, buckets of colorful flowers line the street.', ko: '오른쪽에는 형형색색의 꽃이 담긴 양동이들이 길가에 늘어서 있습니다.' },
      { en: 'In the background, there are more shops and people walking by.', ko: '뒤쪽에는 다른 가게들과 지나가는 사람들이 있습니다.' },
      { en: 'The market looks busy and cheerful on a sunny day.', ko: '화창한 날씨에 시장은 분주하고 활기차 보입니다.' }
    ],
    vocab: [
      { en: 'outdoor', ko: '야외의' },
      { en: 'bunch', ko: '다발, 송이' },
      { en: 'owner', ko: '주인' },
      { en: 'wrapping', ko: '포장하는' },
      { en: 'buckets', ko: '양동이들' },
      { en: 'cheerful', ko: '활기찬, 즐거운' }
    ] },
  { id: 'IM-P2-03', level: 'IM', part: 2, no: 3, title_ko: '공유 테이블에서 노트북으로 일하는 사람들', img: 'img/p3.jpg',
    lines: [
      { en: 'This picture shows a large shared table where several people are working on laptops.', ko: '이 사진은 여러 사람이 긴 공용 테이블에서 노트북으로 작업하는 모습을 보여 줍니다.' },
      { en: 'A young woman in the center is the most noticeable person.', ko: '가운데에 있는 젊은 여성이 가장 눈에 띕니다.' },
      { en: 'She is wearing headphones and typing carefully.', ko: '그녀는 헤드폰을 쓰고 신중하게 타이핑하고 있습니다.' },
      { en: 'On the left, a man is reading something on his computer.', ko: '왼쪽에는 남성이 컴퓨터로 무언가를 읽고 있습니다.' },
      { en: 'On the right, two people are talking quietly with notebooks open.', ko: '오른쪽에는 두 사람이 노트를 펼쳐 두고 조용히 이야기하고 있습니다.' },
      { en: 'Behind them, there are big windows and more empty chairs.', ko: '뒤쪽에는 큰 창문과 빈 의자들이 더 있습니다.' },
      { en: 'The place looks quiet and comfortable for studying or working.', ko: '공부하거나 일하기에 조용하고 편안해 보이는 공간입니다.' }
    ],
    vocab: [
      { en: 'shared', ko: '공용의, 함께 쓰는' },
      { en: 'headphones', ko: '헤드폰' },
      { en: 'typing', ko: '타이핑하는' },
      { en: 'notebooks', ko: '공책들' },
      { en: 'noticeable', ko: '눈에 띄는' },
      { en: 'comfortable', ko: '편안한' }
    ] },
  { id: 'IM-P2-04', level: 'IM', part: 2, no: 4, title_ko: '노점에서 음식을 조리하는 여성', img: 'img/p4.jpg',
    lines: [
      { en: 'This picture shows a small food stall on a busy street.', ko: '이 사진은 번화가에 있는 작은 음식 노점을 보여 줍니다.' },
      { en: 'The most noticeable person is a woman cooking at the stall.', ko: '가장 눈에 띄는 사람은 노점에서 요리하는 여성입니다.' },
      { en: 'She is standing behind a large pan and stirring the food.', ko: '그녀는 큰 팬 뒤에 서서 음식을 젓고 있습니다.' },
      { en: 'On the left, a few customers are waiting for their order.', ko: '왼쪽에는 몇몇 손님이 주문한 음식을 기다리고 있습니다.' },
      { en: 'On the right, there are bottles of sauce and plates of fresh ingredients.', ko: '오른쪽에는 소스병과 신선한 재료가 담긴 접시들이 있습니다.' },
      { en: 'In the background, other shops and people are visible.', ko: '뒤쪽으로는 다른 가게들과 사람들이 보입니다.' },
      { en: 'The scene looks lively and full of delicious smells.', ko: '현장은 활기차고 맛있는 냄새가 가득할 것 같습니다.' }
    ],
    vocab: [
      { en: 'stall', ko: '노점, 좌판' },
      { en: 'pan', ko: '프라이팬, 냄비' },
      { en: 'stirring', ko: '젓는' },
      { en: 'ingredients', ko: '재료들' },
      { en: 'visible', ko: '보이는' },
      { en: 'lively', ko: '활기찬' }
    ] },
  { id: 'IM-P2-05', level: 'IM', part: 2, no: 5, title_ko: '카페 창가에서 대화하는 노년 셋', img: 'img/p5.jpg',
    lines: [
      { en: 'This picture shows a cozy cafe with a table next to a large window.', ko: '이 사진은 큰 창문 옆에 테이블이 있는 아늑한 카페를 보여 줍니다.' },
      { en: 'Three older people are sitting together and having a conversation.', ko: '세 명의 어르신이 함께 앉아 대화를 나누고 있습니다.' },
      { en: 'On the left, an elderly man is holding a cup and smiling.', ko: '왼쪽에는 어르신 남성이 잔을 들고 미소 짓고 있습니다.' },
      { en: 'In the center, a woman in glasses is listening to him.', ko: '가운데에는 안경을 쓴 여성이 그의 말을 듣고 있습니다.' },
      { en: 'On the right, another woman is laughing with her hand on the table.', ko: '오른쪽에는 또 다른 여성이 테이블에 손을 얹고 웃고 있습니다.' },
      { en: 'On the table, there are cups of tea and a small plate of cake.', ko: '테이블 위에는 찻잔들과 작은 케이크 접시가 있습니다.' },
      { en: 'Outside the window, you can see trees and a quiet street.', ko: '창문 밖으로는 나무들과 조용한 거리가 보입니다.' },
      { en: 'The mood is warm and friendly.', ko: '분위기는 따뜻하고 다정합니다.' }
    ],
    vocab: [
      { en: 'cozy', ko: '아늑한' },
      { en: 'elderly', ko: '연세 드신' },
      { en: 'conversation', ko: '대화' },
      { en: 'glasses', ko: '안경' },
      { en: 'laughing', ko: '웃고 있는' },
      { en: 'mood', ko: '분위기' }
    ] },
  { id: 'IM-P2-06', level: 'IM', part: 2, no: 6, title_ko: '기찻길 옆 시장에서 장보는 사람들', img: 'img/p6.jpg',
    lines: [
      { en: 'This picture shows a busy outdoor market next to train tracks.', ko: '이 사진은 기찻길 옆에 있는 분주한 야외 시장을 보여 줍니다.' },
      { en: 'Many shoppers are walking between small shops along the tracks.', ko: '많은 쇼핑객이 기찻길을 따라 늘어선 작은 가게들 사이를 걷고 있습니다.' },
      { en: 'On the left, a man is carrying a bag of vegetables.', ko: '왼쪽에는 남성이 채소가 든 가방을 들고 있습니다.' },
      { en: 'In the center, two women are looking at fresh fruit at a stand.', ko: '가운데에는 두 여성이 노점의 신선한 과일을 살펴보고 있습니다.' },
      { en: 'On the right, a shop owner is placing boxes near the track.', ko: '오른쪽에는 가게 주인이 기찻길 근처에 상자를 내려놓고 있습니다.' },
      { en: 'In the background, the train tracks stretch far away.', ko: '뒤쪽으로는 기찻길이 멀리 뻗어 있습니다.' },
      { en: 'The market seems crowded and active.', ko: '시장은 붐비고 활기차 보입니다.' }
    ],
    vocab: [
      { en: 'tracks', ko: '기찻길, 선로' },
      { en: 'shoppers', ko: '쇼핑객들' },
      { en: 'vegetables', ko: '채소들' },
      { en: 'stand', ko: '노점, 가판대' },
      { en: 'stretch', ko: '뻗다' },
      { en: 'crowded', ko: '붐비는' }
    ] },
  // ---------- IH (p7~p12) ----------
  { id: 'IH-P2-01', level: 'IH', part: 2, no: 1, title_ko: '책상과 모니터가 있는 사무실 회의 공간', img: 'img/p7.jpg',
    lines: [
      { en: 'This picture shows a modern office meeting area with several desks and computer monitors.', ko: '이 사진은 여러 책상과 컴퓨터 모니터가 있는 현대적인 사무실 회의 공간을 보여 줍니다.' },
      { en: 'The most eye-catching feature is a large monitor in the center where a presentation is on display.', ko: '가장 눈에 띄는 것은 가운데에 놓인 큰 모니터로, 화면에 발표 자료가 띄워져 있습니다.' },
      { en: 'On the left, a man in a dark suit is sitting at a desk and typing on a keyboard.', ko: '왼쪽에는 어두운 정장을 입은 남성이 책상에 앉아 키보드를 두드리고 있습니다.' },
      { en: 'In the middle, two colleagues are standing near the screen and discussing something.', ko: '가운데에는 두 동료가 화면 근처에 서서 무언가를 논의하고 있습니다.' },
      { en: 'On the right, there are empty chairs and a small shelf filled with folders.', ko: '오른쪽에는 빈 의자들과 서류철이 가득한 작은 선반이 있습니다.' },
      { en: 'In the background, glass walls separate the meeting space from another room.', ko: '뒤쪽에는 유리벽이 회의 공간과 다른 방을 구분하고 있습니다.' },
      { en: 'Overall, the office looks clean, organized, and ready for a meeting.', ko: '전체적으로 사무실은 깔끔하고 정돈되어 있으며 회의 준비가 되어 있어 보입니다.' }
    ],
    vocab: [
      { en: 'monitors', ko: '모니터들' },
      { en: 'eye-catching', ko: '눈에 띄는' },
      { en: 'presentation', ko: '발표, 프레젠테이션' },
      { en: 'colleagues', ko: '동료들' },
      { en: 'folders', ko: '서류철들' },
      { en: 'organized', ko: '정돈된' }
    ] },
  { id: 'IH-P2-02', level: 'IH', part: 2, no: 2, title_ko: '야외 공예 장터 천막에서 구경하는 여성들', img: 'img/p8.jpg',
    lines: [
      { en: 'The photo shows an outdoor craft market with several tents set up in a row.', ko: '이 사진은 천막 여러 개가 줄지어 설치된 야외 공예 장터를 보여 줍니다.' },
      { en: 'In the front, two women are browsing a table of handmade jewelry.', ko: '앞쪽에는 두 여성이 수제 장신구가 놓인 테이블을 구경하고 있습니다.' },
      { en: 'On the left, one woman in a red jacket is holding a necklace.', ko: '왼쪽에는 빨간 재킷을 입은 여성이 목걸이를 들고 있습니다.' },
      { en: 'On the right, her friend is looking at a wooden box with interest.', ko: '오른쪽에는 그녀의 친구가 나무 상자를 흥미롭게 바라보고 있습니다.' },
      { en: 'Behind the table, the seller is talking with another customer.', ko: '테이블 뒤에서는 판매자가 다른 손님과 이야기하고 있습니다.' },
      { en: 'Further back, visitors are walking slowly between the tents under the trees.', ko: '더 뒤쪽으로는 방문객들이 나무 아래 천막 사이를 천천히 걷고 있습니다.' },
      { en: 'The atmosphere looks relaxed and creative.', ko: '분위기는 여유롭고 창의적으로 보입니다.' }
    ],
    vocab: [
      { en: 'craft', ko: '공예' },
      { en: 'tents', ko: '천막들' },
      { en: 'browsing', ko: '둘러보는' },
      { en: 'jewelry', ko: '장신구' },
      { en: 'necklace', ko: '목걸이' },
      { en: 'atmosphere', ko: '분위기' }
    ] },
  { id: 'IH-P2-03', level: 'IH', part: 2, no: 3, title_ko: '카페에서 커피 마시며 웃는 여성 셋', img: 'img/p9.jpg',
    lines: [
      { en: 'This photo was taken inside a bright cafe where three women are sitting at a small table.', ko: '이 사진은 세 여성이 작은 테이블에 앉아 있는 밝은 카페 안에서 찍은 것입니다.' },
      { en: 'The most noticeable person is the woman in the middle, who is laughing loudly.', ko: '가장 눈에 띄는 사람은 가운데에서 크게 웃고 있는 여성입니다.' },
      { en: 'On the left, a woman with long hair is holding a coffee cup and smiling.', ko: '왼쪽에는 긴 머리의 여성이 커피잔을 들고 미소 짓고 있습니다.' },
      { en: 'On the right, their friend is leaning on the table and looking at a phone.', ko: '오른쪽에는 친구가 테이블에 기대어 휴대전화를 보고 있습니다.' },
      { en: 'On the table, there are three cups of coffee and a slice of cake.', ko: '테이블 위에는 커피 세 잔과 케이크 한 조각이 있습니다.' },
      { en: 'In the background, the counter and hanging lights are visible.', ko: '뒤쪽으로는 계산대와 매달린 조명이 보입니다.' },
      { en: 'The scene feels cheerful and friendly.', ko: '현장은 밝고 다정한 느낌입니다.' }
    ],
    vocab: [
      { en: 'bright', ko: '밝은' },
      { en: 'laughing', ko: '웃고 있는' },
      { en: 'leaning', ko: '기대는' },
      { en: 'slice', ko: '한 조각' },
      { en: 'counter', ko: '계산대, 카운터' },
      { en: 'cheerful', ko: '명랑한' }
    ] },
  { id: 'IH-P2-04', level: 'IH', part: 2, no: 4, title_ko: '카페 계산대 앞 손님들과 매달린 조명', img: 'img/p10.jpg',
    lines: [
      { en: 'This picture shows the inside of a cafe with customers standing in front of the counter.', ko: '이 사진은 손님들이 계산대 앞에 서 있는 카페 내부를 보여 줍니다.' },
      { en: 'In the center, a woman is ordering a drink from the staff.', ko: '가운데에는 한 여성이 직원에게 음료를 주문하고 있습니다.' },
      { en: 'On the left, two customers are waiting in line and looking at the menu.', ko: '왼쪽에는 두 손님이 줄을 서서 메뉴를 보고 있습니다.' },
      { en: 'On the right, a worker is preparing coffee behind the counter.', ko: '오른쪽에는 직원이 계산대 뒤에서 커피를 만들고 있습니다.' },
      { en: 'Above the counter, several round lights hang from the ceiling.', ko: '계산대 위로는 둥근 조명 여러 개가 천장에 매달려 있습니다.' },
      { en: 'In the background, there are shelves with cups and bags of coffee beans.', ko: '뒤쪽에는 컵과 원두 봉지가 놓인 선반들이 있습니다.' },
      { en: 'The cafe seems busy but well organized.', ko: '카페는 분주하지만 잘 정돈되어 보입니다.' }
    ],
    vocab: [
      { en: 'counter', ko: '계산대' },
      { en: 'staff', ko: '직원들' },
      { en: 'menu', ko: '메뉴판' },
      { en: 'ceiling', ko: '천장' },
      { en: 'shelves', ko: '선반들' },
      { en: 'beans', ko: '원두, 콩' }
    ] },
  { id: 'IH-P2-05', level: 'IH', part: 2, no: 5, title_ko: '붐비는 현대식 카페·식당', img: 'img/p11.jpg',
    lines: [
      { en: 'This picture shows a large, modern cafe and restaurant filled with customers.', ko: '이 사진은 손님들로 가득 찬 크고 현대적인 카페 겸 식당을 보여 줍니다.' },
      { en: 'What stands out most is the long line of people near the entrance.', ko: '가장 눈에 띄는 것은 입구 근처에 길게 늘어선 사람들입니다.' },
      { en: 'On the left, a group is sitting at a high table and talking.', ko: '왼쪽에는 한 무리가 높은 테이블에 앉아 이야기하고 있습니다.' },
      { en: 'In the center, servers are carrying plates between the tables.', ko: '가운데에는 서버들이 테이블 사이로 접시를 나르고 있습니다.' },
      { en: 'On the right, several people are waiting for their drinks at the bar.', ko: '오른쪽에는 여러 사람이 바에서 음료를 기다리고 있습니다.' },
      { en: 'In the background, big windows let in a lot of natural light.', ko: '뒤쪽의 큰 창문으로 자연광이 많이 들어옵니다.' },
      { en: 'Overall, the place looks lively and popular, especially during lunch.', ko: '전체적으로 특히 점심시간에 활기차고 인기 있어 보입니다.' }
    ],
    vocab: [
      { en: 'filled with', ko: '~로 가득 찬' },
      { en: 'stands out', ko: '눈에 띄다' },
      { en: 'entrance', ko: '입구' },
      { en: 'servers', ko: '서버, 종업원' },
      { en: 'natural light', ko: '자연광' },
      { en: 'popular', ko: '인기 있는' }
    ] },
  { id: 'IH-P2-06', level: 'IH', part: 2, no: 6, title_ko: '공원 잔디밭 피크닉 인파', img: 'img/p12.jpg',
    lines: [
      { en: 'This picture shows a sunny park where many people are having picnics on the grass.', ko: '이 사진은 많은 사람이 잔디밭에서 피크닉을 즐기는 화창한 공원을 보여 줍니다.' },
      { en: 'The most noticeable group is a family sitting in the center with a large blanket.', ko: '가장 눈에 띄는 무리는 가운데에서 큰 돗자리를 펴고 앉아 있는 가족입니다.' },
      { en: 'On the left, a couple is sharing sandwiches from a basket.', ko: '왼쪽에는 한 커플이 바구니에서 샌드위치를 나눠 먹고 있습니다.' },
      { en: 'On the right, children are playing with a small ball.', ko: '오른쪽에는 아이들이 작은 공을 가지고 놀고 있습니다.' },
      { en: 'Behind them, other groups are sitting under trees and chatting.', ko: '그들 뒤로는 다른 무리들이 나무 그늘 아래 앉아 수다를 떨고 있습니다.' },
      { en: 'In the background, a path and several benches line the edge of the lawn.', ko: '뒤쪽으로는 산책로와 벤치 여러 개가 잔디밭 가장자리를 따라 있습니다.' },
      { en: 'The park has a warm and peaceful atmosphere.', ko: '공원은 따뜻하고 평화로운 분위기입니다.' }
    ],
    vocab: [
      { en: 'picnics', ko: '피크닉, 소풍' },
      { en: 'blanket', ko: '돗자리, 담요' },
      { en: 'basket', ko: '바구니' },
      { en: 'sandwiches', ko: '샌드위치' },
      { en: 'edge', ko: '가장자리' },
      { en: 'peaceful', ko: '평화로운' }
    ] },
  // ---------- AL (p13~p18) ----------
  { id: 'AL-P2-01', level: 'AL', part: 2, no: 1, title_ko: '숲속 잔디에서 공놀이하는 아이들', img: 'img/p13.jpg',
    lines: [
      { en: 'This photograph captures a group of children playing ball on a grassy clearing surrounded by tall forest trees.', ko: '이 사진은 키 큰 숲 나무들에 둘러싸인 풀밭 공터에서 아이들이 공놀이를 하는 모습을 담았습니다.' },
      { en: 'The most striking figure is a boy in a bright yellow shirt running toward the ball in the center.', ko: '가장 인상적인 인물은 가운데에서 공을 향해 달려가는 노란 셔츠의 소년입니다.' },
      { en: 'On the left, two girls are standing near a fallen log, watching and laughing.', ko: '왼쪽에는 두 여자아이가 쓰러진 통나무 근처에 서서 구경하며 웃고 있습니다.' },
      { en: 'On the right, another child is reaching out to catch the ball.', ko: '오른쪽에는 또 다른 아이가 공을 잡으려 손을 뻗고 있습니다.' },
      { en: 'In the background, sunlight filters through the dense leaves and creates soft shadows.', ko: '뒤쪽으로는 햇살이 빽빽한 나뭇잎 사이로 스며들어 부드러운 그림자를 만듭니다.' },
      { en: 'A few adults are seated on a picnic mat near the edge of the clearing.', ko: '몇몇 어른은 공터 가장자리 근처의 돗자리에 앉아 있습니다.' },
      { en: 'Overall, the scene conveys a sense of carefree energy and joyful play.', ko: '전체적으로 걱정 없는 활기와 즐거운 놀이의 느낌이 전해집니다.' }
    ],
    vocab: [
      { en: 'captures', ko: '담다, 포착하다' },
      { en: 'clearing', ko: '숲속 공터' },
      { en: 'striking', ko: '인상적인' },
      { en: 'log', ko: '통나무' },
      { en: 'filters', ko: '스며들다, 걸러지다' },
      { en: 'dense', ko: '빽빽한' },
      { en: 'carefree', ko: '걱정 없는' }
    ] },
  { id: 'AL-P2-02', level: 'AL', part: 2, no: 2, title_ko: '공원 산책로를 걷는 사람들', img: 'img/p14.jpg',
    lines: [
      { en: 'This photograph shows a wide park walkway bordered by neatly trimmed trees and flower beds.', ko: '이 사진은 잘 다듬어진 나무와 꽃밭이 양옆을 장식한 넓은 공원 산책로를 보여 줍니다.' },
      { en: 'Several pedestrians are strolling along the path at a relaxed pace.', ko: '여러 보행자가 여유로운 걸음으로 산책로를 거닐고 있습니다.' },
      { en: 'On the left, an elderly couple walks arm in arm, while a cyclist passes carefully behind them.', ko: '왼쪽에는 한 어르신 부부가 팔짱을 끼고 걷고, 그들 뒤로 자전거 운전자가 조심스레 지나갑니다.' },
      { en: 'In the center, a woman pushes a stroller and talks to a friend beside her.', ko: '가운데에는 한 여성이 유모차를 밀며 옆 친구와 이야기를 나눕니다.' },
      { en: 'On the right, a man jogs past a bench where someone is reading a newspaper.', ko: '오른쪽에는 한 남성이 신문을 읽는 사람이 앉은 벤치 옆을 조깅으로 지나갑니다.' },
      { en: 'In the background, the path curves toward a small pond reflecting the sky.', ko: '뒤쪽으로는 산책로가 하늘을 비추는 작은 연못 쪽으로 굽어 있습니다.' },
      { en: 'The scene feels calm and pleasant, as if people are enjoying an unhurried afternoon.', ko: '사람들이 여유로운 오후를 즐기는 듯 고요하고 기분 좋은 장면입니다.' }
    ],
    vocab: [
      { en: 'bordered', ko: '경계 지어진, 둘러싸인' },
      { en: 'trimmed', ko: '다듬어진' },
      { en: 'pedestrians', ko: '보행자들' },
      { en: 'strolling', ko: '거니는' },
      { en: 'stroller', ko: '유모차' },
      { en: 'curves', ko: '굽다, 굽어지다' },
      { en: 'unhurried', ko: '서두르지 않는' }
    ] },
  { id: 'AL-P2-03', level: 'AL', part: 2, no: 3, title_ko: '잔디에 둥글게 앉은 사람들', img: 'img/p15.jpg',
    lines: [
      { en: 'This photograph depicts a group of friends sitting in a circle on a spacious lawn.', ko: '이 사진은 넓은 잔디밭에 원을 그리며 앉아 있는 친구들의 모습을 담고 있습니다.' },
      { en: 'The most prominent person is a young man in the foreground who appears to be speaking animatedly.', ko: '가장 두드러지는 인물은 앞쪽에서 생기 있게 말하고 있는 듯한 젊은 남성입니다.' },
      { en: 'On the left, two women lean toward him, listening with interest.', ko: '왼쪽에는 두 여성이 그에게 몸을 기울여 흥미롭게 듣고 있습니다.' },
      { en: 'On the right, a couple sits close together with notebooks and water bottles beside them.', ko: '오른쪽에는 한 커플이 공책과 물병을 옆에 두고 다정하게 앉아 있습니다.' },
      { en: 'A few bags and jackets are scattered on the grass around the circle.', ko: '원 주위 잔디 위에는 가방과 재킷 몇 개가 흩어져 있습니다.' },
      { en: 'In the background, tall trees cast long shadows across the park.', ko: '뒤쪽으로는 키 큰 나무들이 공원 위로 긴 그림자를 드리웁니다.' },
      { en: 'The group seems engaged in a collaborative discussion, giving the image a sense of community.', ko: '한 무리가 함께하는 토론에 몰입한 듯해 공동체의 느낌을 줍니다.' }
    ],
    vocab: [
      { en: 'depicts', ko: '그리다, 묘사하다' },
      { en: 'spacious', ko: '넓은' },
      { en: 'prominent', ko: '두드러지는' },
      { en: 'foreground', ko: '앞쪽, 전경' },
      { en: 'scattered', ko: '흩어진' },
      { en: 'cast', ko: '드리우다' },
      { en: 'collaborative', ko: '협력적인' }
    ] },
  { id: 'AL-P2-04', level: 'AL', part: 2, no: 4, title_ko: '공항 통로에서 짐을 끄는 여행객', img: 'img/p16.jpg',
    lines: [
      { en: 'This photograph shows a long, brightly lit airport corridor with passengers walking in both directions.', ko: '이 사진은 양방향으로 승객들이 걸어 다니는 길고 밝은 공항 통로를 보여 줍니다.' },
      { en: 'The most eye-catching traveler is a woman in the center pulling a large silver suitcase.', ko: '가장 눈에 띄는 여행객은 가운데에서 큰 은색 여행 가방을 끄는 여성입니다.' },
      { en: 'On the left, a businessman checks his watch while holding a boarding pass.', ko: '왼쪽에는 한 사업가가 탑승권을 들고 시계를 확인하고 있습니다.' },
      { en: 'On the right, a family with two children walks past a row of duty-free shops.', ko: '오른쪽에는 두 아이를 둔 가족이 면세점 진열을 지나 걷고 있습니다.' },
      { en: 'In the background, departure boards glow above the moving walkway.', ko: '뒤쪽으로는 무빙 워크 위로 출발 안내판이 빛나고 있습니다.' },
      { en: 'The polished floor reflects the overhead lights, adding to the sense of motion.', ko: '광택 나는 바닥에 천장 조명이 반사되어 움직임의 느낌을 더합니다.' },
      { en: 'Overall, the scene conveys the busy but orderly rhythm of international travel.', ko: '전체적으로 국제선 여행의 분주하지만 질서 있는 리듬이 전해집니다.' }
    ],
    vocab: [
      { en: 'corridor', ko: '통로, 복도' },
      { en: 'boarding pass', ko: '탑승권' },
      { en: 'duty-free', ko: '면세의' },
      { en: 'departure boards', ko: '출발 안내판' },
      { en: 'polished', ko: '광택이 나는' },
      { en: 'reflects', ko: '반사하다' },
      { en: 'orderly', ko: '질서 있는' }
    ] },
  { id: 'AL-P2-05', level: 'AL', part: 2, no: 5, title_ko: '공항 체크인 구역 인파', img: 'img/p17.jpg',
    lines: [
      { en: 'This photograph captures the crowded check-in area of a modern airport.', ko: '이 사진은 현대적인 공항의 붐비는 체크인 구역을 담았습니다.' },
      { en: 'The focal point is a long queue of travelers forming in front of several service desks.', ko: '시선을 끄는 곳은 여러 카운터 앞에 길게 늘어선 여행객들의 줄입니다.' },
      { en: 'On the left, an airline employee is weighing a suitcase and explaining a rule to a customer.', ko: '왼쪽에는 항공사 직원이 여행 가방의 무게를 재며 손님에게 규정을 설명하고 있습니다.' },
      { en: 'In the center, passengers with oversized luggage wait patiently while looking at their phones.', ko: '가운데에는 큰 짐을 든 승객들이 휴대전화를 보며 참을성 있게 기다리고 있습니다.' },
      { en: 'On the right, an elderly couple stands near a self-service kiosk with confused expressions.', ko: '오른쪽에는 한 어르신 부부가 당황한 표정으로 셀프 발권기 근처에 서 있습니다.' },
      { en: 'In the background, vast glass windows reveal planes parked on the tarmac.', ko: '뒤쪽으로는 거대한 유리창 너머로 활주로에 세워진 비행기들이 보입니다.' },
      { en: 'The image conveys both excitement and slight tension before a long journey.', ko: '긴 여행을 앞둔 설렘과 약간의 긴장감이 함께 느껴집니다.' }
    ],
    vocab: [
      { en: 'focal point', ko: '시선을 끄는 곳' },
      { en: 'queue', ko: '줄, 대기 행렬' },
      { en: 'oversized', ko: '너무 큰, 특대형의' },
      { en: 'kiosk', ko: '무인 기기, 발권기' },
      { en: 'tarmac', ko: '활주로, 계류장' },
      { en: 'conveys', ko: '전달하다' },
      { en: 'tension', ko: '긴장' }
    ] },
  { id: 'AL-P2-06', level: 'AL', part: 2, no: 6, title_ko: '공항 창밖 비행기와 걸어가는 남녀', img: 'img/p18.jpg',
    lines: [
      { en: 'This photograph shows two travelers walking past a huge airport window overlooking parked airplanes.', ko: '이 사진은 활주로에 세워진 비행기가 내려다보이는 거대한 공항 창가를 지나 걷는 두 여행자를 보여 줍니다.' },
      { en: 'The man on the left, dressed in a gray coat, is gesturing toward the aircraft on the tarmac.', ko: '왼쪽에서 회색 코트를 입은 남성이 활주로의 비행기를 향해 손짓하고 있습니다.' },
      { en: 'Beside him, a woman in a navy blazer listens attentively while holding a small bag.', ko: '그 옆에서 남색 블레이저를 입은 여성이 작은 가방을 들고 주의 깊게 듣고 있습니다.' },
      { en: 'In the foreground, their reflections appear faintly on the glass.', ko: '앞쪽 유리에는 두 사람의 희미한 모습이 비칩니다.' },
      { en: 'Outside, rows of white planes wait at the gates, and a ground crew works near one of them.', ko: '창밖에는 흰 비행기들이 탑승구에 줄지어 대기 중이고, 지상 근무팀이 한 대 옆에서 작업하고 있습니다.' },
      { en: 'The soft daylight from the window gives the entire scene a calm, almost cinematic quality.', ko: '창문으로 들어오는 부드러운 햇살이 장면 전체에 차분하고 영화 같은 분위기를 더합니다.' },
      { en: 'The mood is quiet and reflective, suggesting the beginning of a new adventure.', ko: '새로운 여행의 시작을 알리는 듯 조용하고 생각에 잠긴 분위기입니다.' }
    ],
    vocab: [
      { en: 'overlooking', ko: '내려다보는' },
      { en: 'aircraft', ko: '항공기' },
      { en: 'gesturing', ko: '손짓하는' },
      { en: 'blazer', ko: '블레이저, 재킷' },
      { en: 'attentively', ko: '주의 깊게' },
      { en: 'reflections', ko: '반영, 비침' },
      { en: 'ground crew', ko: '지상 근무팀' }
    ] },
  /* ================= Part 3 · 질문에 답하기 ================= */
  // ---------- IM ----------
  { id: 'IM-P3-01', level: 'IM', part: 3, no: 1, title_ko: '출퇴근 방법 설문',
    question: 'You are taking a phone survey about daily commuting. Answer the three questions.',
    lines: [
      { en: 'How do you usually get to work or school?', ko: '직장이나 학교에는 보통 어떻게 가시나요?', role: 'Q' },
      { en: 'I usually take the subway. It is fast and I can read a book on the train.', ko: '보통 지하철을 타요. 빠르고 기차에서 책을 읽을 수 있거든요.', role: 'A' },
      { en: 'About how long does your commute take?', ko: '출퇴근 시간은 대략 얼마나 걸리나요?', role: 'Q' },
      { en: 'It takes about thirty minutes. Sometimes it takes longer when it rains.', ko: '30분 정도 걸려요. 비가 오면 더 오래 걸릴 때도 있어요.', role: 'A' },
      { en: 'Do you think public transportation in your city is good? Why?', ko: '사는 도시의 대중교통이 좋다고 생각하시나요? 왜 그런가요?', role: 'Q' },
      { en: 'Yes, I think it is pretty good. The buses and trains come often, and the price is not too high. It is also better for the environment.', ko: '네, 꽤 좋다고 생각해요. 버스와 기차가 자주 오고 가격도 너무 비싸지 않아요. 환경에도 더 좋고요.', role: 'A' }
    ],
    vocab: [
      { en: 'commute', ko: '통근, 통학' },
      { en: 'subway', ko: '지하철' },
      { en: 'public transportation', ko: '대중교통' },
      { en: 'environment', ko: '환경' }
    ] },
  { id: 'IM-P3-02', level: 'IM', part: 3, no: 2, title_ko: '주말 취미 설문',
    question: 'A local radio station is doing a survey about weekend activities. Answer the questions.',
    lines: [
      { en: 'What do you usually do on weekends?', ko: '주말에 보통 무엇을 하시나요?', role: 'Q' },
      { en: 'I usually meet my friends or watch movies at home.', ko: '보통 친구들을 만나거나 집에서 영화를 봐요.', role: 'A' },
      { en: 'Do you have a hobby you enjoy doing alone?', ko: '혼자서 즐기는 취미가 있으신가요?', role: 'Q' },
      { en: 'Yes, I like drawing. I draw simple pictures in my notebook.', ko: '네, 그림 그리기를 좋아해요. 공책에 간단한 그림을 그려요.', role: 'A' },
      { en: 'Why is it important to have free time on weekends?', ko: '주말에 자유 시간을 갖는 것이 왜 중요할까요?', role: 'Q' },
      { en: 'Free time helps us rest. When we relax, we feel happier on Monday. It is also good for our health.', ko: '자유 시간은 쉬게 해 줘요. 푹 쉬면 월요일에 기분이 더 좋아지고 건강에도 좋아요.', role: 'A' }
    ],
    vocab: [
      { en: 'weekends', ko: '주말' },
      { en: 'hobby', ko: '취미' },
      { en: 'alone', ko: '혼자서' },
      { en: 'relax', ko: '쉬다, 긴장을 풀다' }
    ] },
  { id: 'IM-P3-03', level: 'IM', part: 3, no: 3, title_ko: '커피숍 이용 설문',
    question: 'You are answering a survey about coffee shop habits. Answer the questions.',
    lines: [
      { en: 'How often do you go to coffee shops?', ko: '카페에 얼마나 자주 가시나요?', role: 'Q' },
      { en: 'I go about twice a week. I usually go after lunch.', ko: '일주일에 두 번 정도 가요. 보통 점심 후에 가요.', role: 'A' },
      { en: 'What is your favorite drink at a coffee shop?', ko: '카페에서 가장 좋아하는 음료는 무엇인가요?', role: 'Q' },
      { en: 'I like iced Americano. I also sometimes order a vanilla latte.', ko: '아이스 아메리카노를 좋아해요. 가끔 바닐라 라떼를 주문하기도 해요.', role: 'A' },
      { en: 'Why do you think coffee shops are so popular?', ko: '카페가 왜 이렇게 인기 있다고 생각하시나요?', role: 'Q' },
      { en: 'They are comfortable places to meet friends or study. The smell of coffee is nice, too. People can enjoy a small break there.', ko: '친구를 만나거나 공부하기에 편한 곳이에요. 커피 향도 좋고요. 잠깐 쉬어 가기 좋아요.', role: 'A' }
    ],
    vocab: [
      { en: 'how often', ko: '얼마나 자주' },
      { en: 'iced', ko: '아이스의, 차가운' },
      { en: 'order', ko: '주문하다' },
      { en: 'comfortable', ko: '편안한' }
    ] },
  { id: 'IM-P3-04', level: 'IM', part: 3, no: 4, title_ko: '집밥 생활 설문',
    question: 'A cooking website is asking people about cooking at home. Answer the questions.',
    lines: [
      { en: 'Do you like cooking at home?', ko: '집에서 요리하는 것을 좋아하시나요?', role: 'Q' },
      { en: 'Yes, I like it. I cook simple meals like pasta and soup.', ko: '네, 좋아해요. 파스타나 수프 같은 간단한 음식을 해요.', role: 'A' },
      { en: 'What is your favorite dish to make?', ko: '가장 좋아하는 요리는 무엇인가요?', role: 'Q' },
      { en: 'My favorite dish is kimchi fried rice. It is easy to make and very tasty.', ko: '제일 좋아하는 음식은 김치볶음밥이에요. 만들기 쉽고 맛있어요.', role: 'A' },
      { en: 'What are the good things about cooking at home?', ko: '집에서 요리하는 것의 좋은 점은 무엇인가요?', role: 'Q' },
      { en: 'Cooking at home is cheaper than eating out. It is also healthier because you know what goes into the food. And it can be fun to share with family.', ko: '외식보다 돈이 덜 들고, 재료를 알 수 있어서 더 건강해요. 가족과 함께하면 즐겁기도 하고요.', role: 'A' }
    ],
    vocab: [
      { en: 'simple meals', ko: '간단한 식사' },
      { en: 'dish', ko: '요리, 음식' },
      { en: 'tasty', ko: '맛있는' },
      { en: 'eat out', ko: '외식하다' }
    ] },
  { id: 'IM-P3-05', level: 'IM', part: 3, no: 5, title_ko: '온라인 쇼핑 설문',
    question: 'A shopping mall is conducting a survey about online shopping. Answer the questions.',
    lines: [
      { en: 'How often do you shop online?', ko: '온라인 쇼핑을 얼마나 자주 하시나요?', role: 'Q' },
      { en: 'I shop online maybe once or twice a month.', ko: '한 달에 한두 번 정도 온라인으로 쇼핑해요.', role: 'A' },
      { en: 'What do you usually buy online?', ko: '온라인에서 주로 무엇을 사시나요?', role: 'Q' },
      { en: 'I usually buy clothes and small things for my room. I also buy gifts sometimes.', ko: '보통 옷이나 방에 필요한 작은 물건을 사요. 가끔 선물도 사요.', role: 'A' },
      { en: 'What is one problem with online shopping?', ko: '온라인 쇼핑의 문제점 하나는 무엇인가요?', role: 'Q' },
      { en: 'The size is sometimes wrong, so I have to return things. Also, waiting for delivery can take a few days. I think checking reviews helps.', ko: '사이즈가 안 맞을 때가 있어서 반품해야 해요. 배송을 며칠 기다려야 할 때도 있고요. 후기를 확인하면 도움이 돼요.', role: 'A' }
    ],
    vocab: [
      { en: 'online', ko: '온라인의' },
      { en: 'return', ko: '반품하다, 돌려주다' },
      { en: 'delivery', ko: '배송' },
      { en: 'reviews', ko: '후기, 리뷰' }
    ] },
  { id: 'IM-P3-06', level: 'IM', part: 3, no: 6, title_ko: '운동 습관 설문',
    question: 'A health program is surveying people about exercise habits. Answer the questions.',
    lines: [
      { en: 'What kind of exercise do you do?', ko: '어떤 운동을 하시나요?', role: 'Q' },
      { en: 'I usually walk or jog in the park. Sometimes I do yoga at home.', ko: '보통 공원에서 걷거나 조깅을 해요. 가끔 집에서 요가도 해요.', role: 'A' },
      { en: 'When do you usually exercise?', ko: '보통 언제 운동하시나요?', role: 'Q' },
      { en: 'I exercise in the evening after work. It helps me relax after a long day.', ko: '일이 끝난 저녁에 운동해요. 긴 하루 뒤에 긴장을 푸는 데 도움이 돼요.', role: 'A' },
      { en: 'Why is regular exercise important?', ko: '규칙적인 운동이 왜 중요할까요?', role: 'Q' },
      { en: 'Exercise keeps our body strong and healthy. It also helps us sleep better and feel less stressed. I feel more energetic when I exercise.', ko: '운동은 몸을 튼튼하고 건강하게 해 줘요. 잠을 잘 자게 하고 스트레스도 줄여 줘요. 운동하면 기운이 더 나요.', role: 'A' }
    ],
    vocab: [
      { en: 'jog', ko: '조깅하다' },
      { en: 'regular', ko: '규칙적인' },
      { en: 'stressed', ko: '스트레스를 받은' },
      { en: 'energetic', ko: '활기찬, 기운 넘치는' }
    ] },
  // ---------- IH ----------
  { id: 'IH-P3-01', level: 'IH', part: 3, no: 1, title_ko: '재택근무 설문',
    question: 'You are answering a survey about working and studying from home. Answer the questions.',
    lines: [
      { en: 'Have you ever worked or studied from home?', ko: '집에서 일하거나 공부해 본 적이 있으신가요?', role: 'Q' },
      { en: 'Yes, I have. I studied from home for a few months last year, and I found it convenient.', ko: '네, 있어요. 작년에 몇 달 동안 집에서 공부했는데 편리하다고 느꼈어요.', role: 'A' },
      { en: 'What is the biggest challenge of working from home?', ko: '재택근무의 가장 큰 어려움은 무엇인가요?', role: 'Q' },
      { en: 'For me, the biggest challenge is staying focused. There are many distractions at home, such as TV and family. So I need a quiet room and a fixed schedule.', ko: '저는 집중을 유지하는 게 가장 어려워요. 집에는 TV나 가족처럼 방해 요소가 많아서 조용한 방과 정해진 일정이 필요해요.', role: 'A' },
      { en: 'Do you think remote work will become more common? Why or why not?', ko: '원격 근무가 더 흔해질까요? 그 이유는 무엇인가요?', role: 'Q' },
      { en: 'I think it will become more common, especially for office jobs. Many companies save money on office space, and workers save commuting time. However, I believe people still need to meet in person sometimes to build strong relationships.', ko: '특히 사무직에서 더 흔해질 것 같아요. 많은 회사가 사무실 비용을 아낄 수 있고 직원들은 출퇴근 시간을 절약하니까요. 다만 좋은 관계를 쌓으려면 가끔은 직접 만나야 한다고 생각해요.', role: 'A' }
    ],
    vocab: [
      { en: 'convenient', ko: '편리한' },
      { en: 'focused', ko: '집중한' },
      { en: 'distractions', ko: '방해 요소' },
      { en: 'remote work', ko: '원격 근무' },
      { en: 'in person', ko: '직접, 대면으로' }
    ] },
  { id: 'IH-P3-02', level: 'IH', part: 3, no: 2, title_ko: '여행 스타일 설문',
    question: 'A travel agency is conducting a survey about travel habits. Answer the questions.',
    lines: [
      { en: 'What is your favorite travel destination?', ko: '가장 좋아하는 여행지는 어디인가요?', role: 'Q' },
      { en: 'My favorite place is Jeju Island. I went there with my family two years ago and enjoyed the beaches.', ko: '제주도가 가장 좋아요. 2년 전 가족과 갔는데 해변이 정말 좋았어요.', role: 'A' },
      { en: 'When you travel, do you prefer planning everything or being spontaneous?', ko: '여행할 때 모든 것을 계획하는 편인가요, 즉흥적으로 움직이는 편인가요?', role: 'Q' },
      { en: 'I usually like to plan the main things like hotels and flights. However, I leave some free time so I can explore local places and try food I discover on the way.', ko: '보통 호텔이나 항공편 같은 중요한 것은 계획해요. 하지만 자유 시간을 남겨 두어 현지 곳곳을 둘러보고 가면서 발견한 음식을 먹어요.', role: 'A' },
      { en: 'Why do you think more people are interested in traveling these days?', ko: '요즘 왜 더 많은 사람이 여행에 관심을 가진다고 생각하시나요?', role: 'Q' },
      { en: 'I think social media plays a big role. People see beautiful photos of other places and want to experience them too. Traveling also helps people relax and learn about different cultures, so it is seen as a good way to spend time and money.', ko: '소셜 미디어의 영향이 크다고 생각해요. 다른 곳의 예쁜 사진을 보고 직접 경험하고 싶어지거든요. 여행은 휴식이 되고 다른 문화도 배울 수 있어서 시간과 돈을 쓰기 좋은 방법으로 여겨져요.', role: 'A' }
    ],
    vocab: [
      { en: 'destination', ko: '목적지, 여행지' },
      { en: 'spontaneous', ko: '즉흥적인' },
      { en: 'explore', ko: '탐험하다, 둘러보다' },
      { en: 'social media', ko: '소셜 미디어' },
      { en: 'culture', ko: '문화' }
    ] },
  { id: 'IH-P3-03', level: 'IH', part: 3, no: 3, title_ko: '음악 듣기 설문',
    question: 'A music streaming service is surveying listeners about music habits. Answer the questions.',
    lines: [
      { en: 'What kind of music do you usually listen to?', ko: '보통 어떤 음악을 들으시나요?', role: 'Q' },
      { en: 'I usually listen to pop and acoustic music. I like songs with soft melodies and simple lyrics.', ko: '보통 팝과 어쿠스틱 음악을 들어요. 부드러운 멜로디와 단순한 가사가 좋아요.', role: 'A' },
      { en: 'When do you listen to music during the day?', ko: '하루 중 언제 음악을 들으시나요?', role: 'Q' },
      { en: 'I listen to music on my way to work and while I am cleaning. Sometimes I also play quiet music when I am studying.', ko: '출근길에, 그리고 청소할 때 음악을 들어요. 공부할 때 조용한 음악을 틀기도 해요.', role: 'A' },
      { en: 'How important is music in your life? Why?', ko: '음악은 삶에서 얼마나 중요한가요? 왜 그런가요?', role: 'Q' },
      { en: 'Music is quite important to me because it changes my mood. When I feel tired, happy songs give me energy, and when I am stressed, calm music helps me relax. I also enjoy sharing songs with my friends and talking about our favorite singers.', ko: '음악은 기분을 바꿔 주어서 저에게 꽤 중요해요. 피곤할 때 신나는 노래가 기운을 주고, 스트레스받을 때 잔잔한 음악이 마음을 가라앉혀 줘요. 친구들과 노래를 나누고 좋아하는 가수 이야기를 하는 것도 좋아요.', role: 'A' }
    ],
    vocab: [
      { en: 'acoustic', ko: '어쿠스틱의, 원음의' },
      { en: 'melodies', ko: '멜로디' },
      { en: 'lyrics', ko: '가사' },
      { en: 'mood', ko: '기분, 분위기' },
      { en: 'calm', ko: '차분한' }
    ] },
  { id: 'IH-P3-04', level: 'IH', part: 3, no: 4, title_ko: '독서 습관 설문',
    question: 'A library is surveying people about their reading habits. Answer the questions.',
    lines: [
      { en: 'Do you read books or articles in your free time?', ko: '여가 시간에 책이나 기사를 읽으시나요?', role: 'Q' },
      { en: 'Yes, I try to read every evening before bed. I mostly read short articles and sometimes novels.', ko: '네, 자기 전에 매일 저녁 읽으려고 해요. 주로 짧은 기사를 읽고 가끔 소설도 읽어요.', role: 'A' },
      { en: 'Do you prefer paper books or e-books?', ko: '종이책과 전자책 중 어느 쪽을 선호하시나요?', role: 'Q' },
      { en: 'I prefer paper books because I like the feeling of holding a book. However, e-books are convenient for traveling because they are light. I read both, depending on the situation.', ko: '책을 들고 있는 느낌이 좋아서 종이책을 선호해요. 하지만 전자책은 가벼워서 여행할 때 편리해요. 상황에 따라 둘 다 읽어요.', role: 'A' },
      { en: 'How has technology changed the way people read?', ko: '기술은 사람들의 독서 방식을 어떻게 바꾸었나요?', role: 'Q' },
      { en: 'Technology has made reading much easier because people can find articles and books on their phones. However, it has also made people read shorter pieces and check their phones instead of focusing on a long book. I think we should balance digital reading with focused offline reading.', ko: '기술 덕분에 휴대전화로 기사와 책을 쉽게 찾을 수 있어서 독서가 훨씬 쉬워졌어요. 하지만 긴 책에 집중하기보다 짧은 글을 읽거나 휴대전화를 확인하게 되기도 해요. 디지털 독서와 집중해서 하는 오프라인 독서를 균형 있게 해야 한다고 생각해요.', role: 'A' }
    ],
    vocab: [
      { en: 'articles', ko: '기사' },
      { en: 'novels', ko: '소설' },
      { en: 'e-books', ko: '전자책' },
      { en: 'offline', ko: '오프라인의' },
      { en: 'balance', ko: '균형을 맞추다' }
    ] },
  { id: 'IH-P3-05', level: 'IH', part: 3, no: 5, title_ko: '건강한 식습관 설문',
    question: 'A nutrition center is asking people about their eating habits. Answer the questions.',
    lines: [
      { en: 'How would you describe your eating habits?', ko: '본인의 식습관을 어떻게 설명하시겠어요?', role: 'Q' },
      { en: 'My eating habits are fairly healthy, but not perfect. I try to eat vegetables every day, though I sometimes order fast food when I am busy.', ko: '식습관은 꽤 건강한 편이지만 완벽하지는 않아요. 매일 채소를 먹으려고 노력하지만 바쁠 때는 가끔 패스트푸드를 시켜 먹어요.', role: 'A' },
      { en: 'What is one change you want to make in your diet?', ko: '식습관에서 바꾸고 싶은 한 가지는 무엇인가요?', role: 'Q' },
      { en: 'I want to eat less sugar. I drink sweet drinks almost every day, so I plan to replace them with water or unsweetened tea.', ko: '당을 덜 먹고 싶어요. 거의 매일 단 음료를 마셔서 물이나 무가당 차로 바꿀 계획이에요.', role: 'A' },
      { en: 'What advice would you give to someone who wants to eat more healthily?', ko: '더 건강하게 먹고 싶은 사람에게 어떤 조언을 해 주시겠어요?', role: 'Q' },
      { en: 'I would suggest starting with small changes instead of a strict diet. For example, adding one vegetable to every meal and preparing snacks at home can help. It is also important not to skip breakfast, because people often overeat later when they are very hungry. Healthy eating should be a habit, not a punishment.', ko: '엄격한 다이어트보다 작은 변화부터 시작해 보라고 말하고 싶어요. 예를 들어 매 끼니에 채소 한 가지를 더하거나 집에서 간식을 준비하는 게 도움이 돼요. 아침을 거르지 않는 것도 중요한데, 너무 배고플 때 뒤에 많이 먹게 되기 때문이에요. 건강한 식사는 벌칙이 아니라 습관이어야 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'eating habits', ko: '식습관' },
      { en: 'diet', ko: '식단, 식습관' },
      { en: 'replace', ko: '대체하다, 바꾸다' },
      { en: 'skip', ko: '거르다' },
      { en: 'overeat', ko: '과식하다' }
    ] },
  { id: 'IH-P3-06', level: 'IH', part: 3, no: 6, title_ko: '공원 이용 설문',
    question: 'The city parks office is surveying residents about public parks. Answer the questions.',
    lines: [
      { en: 'How often do you go to parks?', ko: '공원에 얼마나 자주 가시나요?', role: 'Q' },
      { en: 'I go to the park near my home about once a week. I usually walk there in the evening.', ko: '집 근처 공원에 일주일에 한 번 정도 가요. 보통 저녁에 걸어 가요.', role: 'A' },
      { en: 'What do people usually do in parks in your area?', ko: '동네 공원에서 사람들은 보통 무엇을 하나요?', role: 'Q' },
      { en: 'People walk, jog, and play with their children. On weekends, I often see families having picnics and friends riding bikes.', ko: '사람들은 걷고 조깅하고 아이들과 놀아요. 주말에는 가족이 피크닉을 즐기고 친구들이 자전거를 타는 모습을 자주 봐요.', role: 'A' },
      { en: 'Why are parks important in cities?', ko: '도시에서 공원은 왜 중요할까요?', role: 'Q' },
      { en: 'Parks are important because they give people a place to relax and exercise in nature. Cities are often crowded and noisy, so parks help us breathe fresh air and reduce stress. They also bring neighbors together, especially when there are events or playgrounds for children. I think every neighborhood should have a green space.', ko: '공원은 자연 속에서 쉬고 운동할 공간을 주기 때문에 중요해요. 도시는 붐비고 시끄러운 경우가 많아서 공원에서 맑은 공기를 마시고 스트레스를 줄일 수 있어요. 행사나 아이들을 위한 놀이터가 있을 때 이웃이 어울리는 계기도 되고요. 모든 동네에 녹지 공간이 있어야 한다고 생각해요.', role: 'A' }
    ],
    vocab: [
      { en: 'residents', ko: '주민들' },
      { en: 'picnics', ko: '피크닉, 소풍' },
      { en: 'crowded', ko: '붐비는' },
      { en: 'reduce stress', ko: '스트레스를 줄이다' },
      { en: 'green space', ko: '녹지 공간' }
    ] },
  // ---------- AL ----------
  { id: 'AL-P3-01', level: 'AL', part: 3, no: 1, title_ko: '평생 학습 설문',
    question: 'An education foundation is conducting a survey about lifelong learning. Answer the questions.',
    lines: [
      { en: 'Have you taken a class or learned a new skill recently?', ko: '최근에 수업을 듣거나 새로운 기술을 배운 적이 있으신가요?', role: 'Q' },
      { en: 'Yes, I recently completed an online course in basic graphic design. It was challenging at first, but I enjoyed learning how to create posters and simple logos.', ko: '네, 최근에 기초 그래픽 디자인 온라인 강좌를 수료했어요. 처음에는 어려웠지만 포스터와 간단한 로고를 만드는 법을 배우는 게 즐거웠어요.', role: 'A' },
      { en: 'What is the most effective way for adults to learn new things?', ko: '성인이 새로운 것을 배우는 가장 효과적인 방법은 무엇일까요?', role: 'Q' },
      { en: 'I believe adults learn best through practical application combined with regular feedback. For instance, setting a small weekly project and discussing it with a mentor helps learners stay motivated and remember the material more effectively than passive lectures.', ko: '성인은 실무에 적용해 보고 정기적인 피드백을 받을 때 가장 잘 배운다고 생각해요. 예를 들어 매주 작은 프로젝트를 정해 멘토와 논의하면 동기를 유지하고 수동적인 강의보다 내용을 더 효과적으로 기억할 수 있어요.', role: 'A' },
      { en: 'Why is lifelong learning important in today\'s workplace?', ko: '오늘날 직장에서 평생 학습이 왜 중요할까요?', role: 'Q' },
      { en: 'Lifelong learning is essential because industries and technologies are changing rapidly. Jobs that exist today may require completely different skills in a few years. By continuing to learn, workers can adapt to new tools, remain competitive, and feel more confident when facing unfamiliar challenges. Moreover, learning new subjects often keeps people curious and mentally active, which improves both their professional and personal lives.', ko: '산업과 기술이 빠르게 변하기 때문에 평생 학습은 필수적이에요. 오늘의 직업도 몇 년 뒤에는 완전히 다른 기술을 요구할 수 있어요. 계속 배우면 새로운 도구에 적응하고 경쟁력을 유지하며 낯선 도전 앞에서 자신감을 가질 수 있어요. 게다가 새로운 분야를 배우면 호기심과 사고력이 유지되어 직업 생활과 개인 생활 모두에 도움이 돼요.', role: 'A' }
    ],
    vocab: [
      { en: 'lifelong learning', ko: '평생 학습' },
      { en: 'practical application', ko: '실제 적용' },
      { en: 'feedback', ko: '피드백, 조언' },
      { en: 'mentor', ko: '멘토, 지도자' },
      { en: 'adapt', ko: '적응하다' },
      { en: 'competitive', ko: '경쟁력 있는' }
    ] },
  { id: 'AL-P3-02', level: 'AL', part: 3, no: 2, title_ko: '지속 가능한 패션 설문',
    question: 'A fashion magazine is surveying readers about sustainable clothing. Answer the questions.',
    lines: [
      { en: 'How do you usually decide what clothes to buy?', ko: '옷을 살 때 보통 어떤 기준으로 결정하시나요?', role: 'Q' },
      { en: 'I usually consider quality and price first, but recently I have started checking whether the brand uses eco-friendly materials. I try to choose pieces that I can wear for several years rather than trend pieces.', ko: '보통 품질과 가격을 먼저 따지지만, 최근에는 브랜드가 친환경 소재를 쓰는지 확인하기 시작했어요. 유행하는 옷보다 몇 년 동안 입을 수 있는 옷을 고르려고 해요.', role: 'A' },
      { en: 'Would you buy secondhand clothing? Why or why not?', ko: '중고 의류를 구매하시겠어요? 그 이유는 무엇인가요?', role: 'Q' },
      { en: 'Yes, I would and I actually already do. Buying secondhand is much cheaper and reduces waste, and many vintage items have unique designs that you cannot find in regular stores. Of course, I inspect the condition carefully and prefer stores that clean and verify their products.', ko: '네, 이미 사고 있어요. 중고 옷은 훨씬 저렴하고 쓰레기를 줄여 주며, 빈티지 제품은 일반 매장에서 찾기 힘든 독특한 디자인이 많아요. 물론 상태를 꼼꼼히 확인하고, 세탁과 검수를 거친 상품을 취급하는 가게를 선호해요.', role: 'A' },
      { en: 'Do you think fashion companies should be responsible for reducing waste?', ko: '패션 기업이 쓰레기를 줄이는 데 책임을 져야 한다고 생각하시나요?', role: 'Q' },
      { en: 'Absolutely. Fashion companies produce a huge amount of clothing, so they have a great deal of influence over the environment. They should design durable products, use recyclable packaging, and offer repair or take-back programs for old clothes. At the same time, consumers also need to make thoughtful choices, but companies must take the lead because their decisions affect the entire production chain.', ko: '당연하다고 생각해요. 패션 기업은 엄청난 양의 옷을 생산하기 때문에 환경에 큰 영향을 미쳐요. 오래 입을 수 있는 제품을 설계하고 재활용 가능한 포장을 사용하며, 헌옷 수거나 수선 프로그램을 제공해야 해요. 소비자도 신중하게 선택해야 하지만, 기업의 결정이 전체 생산 과정에 영향을 주니 기업이 앞장서야 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'sustainable', ko: '지속 가능한' },
      { en: 'eco-friendly', ko: '친환경적인' },
      { en: 'secondhand', ko: '중고의' },
      { en: 'vintage', ko: '빈티지의, 오래된 명품' },
      { en: 'durable', ko: '내구성 있는' },
      { en: 'production chain', ko: '생산 과정' }
    ] },
  { id: 'AL-P3-03', level: 'AL', part: 3, no: 3, title_ko: '직장 내 소통 방식 설문',
    question: 'A business research group is surveying office workers about communication. Answer the questions.',
    lines: [
      { en: 'How do you prefer to communicate with coworkers?', ko: '동료들과 어떻게 소통하는 것을 선호하시나요?', role: 'Q' },
      { en: 'I prefer email for detailed tasks and quick messaging apps for short questions. It depends on the situation, because some matters need a clear written record while others are easier to solve in a quick chat.', ko: '세부 업무는 이메일을, 짧은 질문은 메신저를 선호해요. 어떤 일은 기록이 남아야 하고 어떤 일은 빠른 대화로 해결하는 게 쉬워서 상황에 따라 달라요.', role: 'A' },
      { en: 'What are the advantages of face-to-face meetings?', ko: '대면 회의의 장점은 무엇인가요?', role: 'Q' },
      { en: 'Face-to-face meetings allow people to read body language and tone, which reduces misunderstandings. They also make brainstorming faster and help teams build trust. However, they are less efficient when the topic is simple or when members work in different locations.', ko: '대면 회의에서는 몸짓과 말투를 읽을 수 있어 오해가 줄어요. 아이디어 회의도 빨라지고 팀의 신뢰를 쌓는 데 도움이 돼요. 다만 안건이 단순하거나 구성원이 다른 지역에서 일할 때는 효율이 떨어져요.', role: 'A' },
      { en: 'How can teams communicate effectively when working remotely?', ko: '원격 근무를 할 때 팀은 어떻게 효과적으로 소통할 수 있을까요?', role: 'Q' },
      { en: 'Remote teams should establish clear communication rules, such as which tools to use and how quickly people should respond. Regular short video meetings can keep everyone aligned, while shared documents help track progress. Most importantly, managers should encourage open discussion so quieter members feel comfortable sharing ideas, and teams should avoid unnecessary meetings that interrupt focused work.', ko: '원격 팀은 어떤 도구를 쓰고 얼마나 빠르게 답할지 같은 소통 규칙을 분명히 정해야 해요. 짧은 정기 화상회의로 방향을 맞추고 공유 문서로 진행 상황을 관리할 수 있어요. 가장 중요한 것은 관리자가 열린 논의를 장려해 조용한 구성원도 편하게 의견을 내도록 하고, 집중 업무를 방해하는 불필요한 회의를 줄이는 거예요.', role: 'A' }
    ],
    vocab: [
      { en: 'coworkers', ko: '동료들' },
      { en: 'misunderstandings', ko: '오해' },
      { en: 'brainstorming', ko: '브레인스토밍, 아이디어 회의' },
      { en: 'aligned', ko: '방향이 맞는' },
      { en: 'interrupt', ko: '방해하다' }
    ] },
  { id: 'AL-P3-04', level: 'AL', part: 3, no: 4, title_ko: '자원봉사 경험 설문',
    question: 'A community center is surveying people about volunteering. Answer the questions.',
    lines: [
      { en: 'Have you ever done volunteer work?', ko: '자원봉사를 해 본 적이 있으신가요?', role: 'Q' },
      { en: 'Yes, I volunteered at a local food bank last winter. I sorted donations and helped prepare meal packages for families.', ko: '네, 지난겨울 지역 푸드뱅크에서 봉사했어요. 기부 물품을 정리하고 가정에 보낼 식사 꾸러미를 만드는 일을 도왔어요.', role: 'A' },
      { en: 'What kind of volunteering would you like to try in the future?', ko: '앞으로 어떤 자원봉사를 해 보고 싶으신가요?', role: 'Q' },
      { en: 'I would like to help teach English or basic computer skills to older people in my community. I think it would be a rewarding way to use what I know and support people who want to become more independent with technology.', ko: '지역 어르신께 영어나 기초 컴퓨터 사용법을 가르치는 봉사를 해 보고 싶어요. 제가 아는 것을 활용하면서 기술을 더 능숙하게 쓰고 싶어 하시는 분들을 도울 수 있는 보람 찬 일이라고 생각해요.', role: 'A' },
      { en: 'What are the benefits of volunteering for society and individuals?', ko: '자원봉사는 사회와 개인에게 어떤 이점이 있나요?', role: 'Q' },
      { en: 'Volunteering strengthens communities by addressing needs that governments and businesses may not reach quickly. For individuals, it provides a sense of purpose, develops communication and teamwork skills, and introduces people to others from different backgrounds. Research also suggests that helping others can reduce stress and improve well-being, so the benefits go in both directions.', ko: '자원봉사는 정부나 기업이 빠르게 해결하기 어려운 필요를 채워 공동체를 튼튼하게 해요. 개인에게는 목적의식을 주고 소통과 협동 능력을 키우며 다양한 배경의 사람들을 만나게 해 줘요. 남을 돕는 일이 스트레스를 줄이고 삶의 만족도를 높인다는 연구도 있어서 혜택은 양쪽 모두에 돌아가요.', role: 'A' }
    ],
    vocab: [
      { en: 'volunteer', ko: '자원봉사하다, 자원봉사자' },
      { en: 'donations', ko: '기부 물품, 기부금' },
      { en: 'rewarding', ko: '보람 있는' },
      { en: 'independent', ko: '독립적인, 자립적인' },
      { en: 'purpose', ko: '목적, 목표의식' },
      { en: 'well-being', ko: '복지, 행복감' }
    ] },
  { id: 'AL-P3-05', level: 'AL', part: 3, no: 5, title_ko: '스마트홈 기술 설문',
    question: 'A technology panel is surveying consumers about smart home devices. Answer the questions.',
    lines: [
      { en: 'Do you use any smart home devices?', ko: '스마트홈 기기를 사용하시나요?', role: 'Q' },
      { en: 'Yes, I use a smart speaker and a smart plug at home. I mainly use them to play music, check the weather, and turn off appliances automatically.', ko: '네, 집에서 스마트 스피커와 스마트 플러그를 써요. 주로 음악을 듣거나 날씨를 확인하고 가전제품을 자동으로 끄는 데 사용해요.', role: 'A' },
      { en: 'What is the most useful smart home feature for you?', ko: '가장 유용한 스마트홈 기능은 무엇인가요?', role: 'Q' },
      { en: 'The most useful feature is being able to control devices with my voice or phone even when I am not at home. For example, I can turn off the air conditioner if I forgot to do it before leaving, which saves energy and gives me peace of mind.', ko: '가장 유용한 기능은 집에 없을 때도 목소리나 휴대전화로 기기를 제어하는 거예요. 예를 들어 나가기 전에 에어컨을 못 끄고 나왔어도 끌 수 있어서 에너지를 아끼고 마음이 놓여요.', role: 'A' },
      { en: 'What concerns do people have about smart home technology?', ko: '사람들은 스마트홈 기술에 대해 어떤 우려를 하나요?', role: 'Q' },
      { en: 'Many people worry about privacy because smart devices collect information about daily routines and conversations. There are also concerns about security, since poorly protected devices could be hacked. In addition, some older users find the technology complicated and expensive. Companies should improve security and explain data practices clearly so consumers can feel safe.', ko: '스마트 기기가 일상 패턴과 대화 정보를 수집하기 때문에 사생활 침해를 걱정하는 사람이 많아요. 보안이 허술한 기기는 해킹될 수 있어 안전 우려도 있고요. 일부 고령 사용자는 기술이 복잡하고 비싸다고 느끼기도 해요. 기업은 보안을 강화하고 데이터 활용 방식을 투명하게 설명해 소비자가 안심할 수 있게 해야 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'appliances', ko: '가전제품' },
      { en: 'peace of mind', ko: '안심, 마음의 평화' },
      { en: 'privacy', ko: '사생활, 개인정보' },
      { en: 'hacked', ko: '해킹된' },
      { en: 'complicated', ko: '복잡한' },
      { en: 'transparent', ko: '투명한' }
    ] },
  { id: 'AL-P3-06', level: 'AL', part: 3, no: 6, title_ko: '길거리 음식 문화 설문',
    question: 'A tourism board is surveying visitors about street food. Answer the questions.',
    lines: [
      { en: 'Do you enjoy street food?', ko: '길거리 음식을 즐기시나요?', role: 'Q' },
      { en: 'Yes, I really enjoy street food because it is fresh, inexpensive, and full of local flavor. I often try it when I visit new places.', ko: '네, 정말 좋아해요. 신선하고 값이 싸며 지역의 맛이 가득하거든요. 새로운 곳에 가면 자주 먹어 봐요.', role: 'A' },
      { en: 'What is a popular street food in your country?', ko: '우리나라에서 인기 있는 길거리 음식은 무엇인가요?', role: 'Q' },
      { en: 'One popular example is tteokbokki, which is spicy rice cake sold at many street stalls. Another is hotteok, a sweet pancake that is especially popular in the colder months. Vendors often customize the food based on what customers ask for.', ko: '떡볶이가 대표적인데, 많은 노점에서 파는 매콤한 떡 요리예요. 추운 계절에 특히 인기 있는 단팥 호떡도 있죠. 상인들은 손님 요청에 맞춰 음식을 만들어 주는 경우가 많아요.', role: 'A' },
      { en: 'How can street food support tourism?', ko: '길거리 음식은 관광을 어떻게 도울 수 있을까요?', role: 'Q' },
      { en: 'Street food gives visitors an authentic taste of local culture without spending a lot. Tourists often share photos and videos of food stalls online, which attracts more visitors to the area. However, cities should make sure stalls meet hygiene standards and are organized in safe, accessible spaces so that tourists can enjoy the experience with confidence.', ko: '길거리 음식은 큰돈을 들이지 않고도 현지 문화를 진짜처럼 맛보게 해 줘요. 관광객들이 노점 사진과 영상을 온라인에 많이 올려 더 많은 방문객을 끌어들이기도 해요. 다만 도시는 노점이 위생 기준을 지키고 안전하고 접근하기 쉬운 곳에 자리 잡도록 관리해 관광객이 안심하고 즐길 수 있게 해야 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'inexpensive', ko: '값이 싼' },
      { en: 'local flavor', ko: '현지의 맛, 향토미' },
      { en: 'customize', ko: '맞춤 제작하다' },
      { en: 'authentic', ko: '진정한, 정통의' },
      { en: 'hygiene standards', ko: '위생 기준' },
      { en: 'accessible', ko: '접근하기 쉬운' }
    ] },
  /* ================= Part 4 · 정보 보고 답하기 ================= */
  // ---------- IM ----------
  { id: 'IM-P4-01', level: 'IM', part: 4, no: 1, title_ko: '동네 피크닉 일정',
    question: 'Neighborhood Picnic — Saturday: 11:00 A.M., Maple Park (changed from Oak Park); Sunday: 1:00 P.M., Maple Park; Rain date: next Saturday, 11:00 A.M.',
    lines: [
      { en: 'What time does the picnic start on Saturday?', ko: '토요일 피크닉은 몇 시에 시작하나요?', role: 'Q' },
      { en: 'It starts at eleven in the morning.', ko: '오전 11시에 시작해요.', role: 'A' },
      { en: 'Is the picnic on Saturday at Oak Park?', ko: '토요일 피크닉이 오크 공원에서 열리나요?', role: 'Q' },
      { en: 'Actually, it is at Maple Park this year. The location has changed.', ko: '사실은 올해 메이플 공원에서 열려요. 장소가 바뀌었어요.', role: 'A' },
      { en: 'When are the Saturday and Sunday picnics held?', ko: '토요일과 일요일 피크닉은 각각 언제 열리나요?', role: 'Q' },
      { en: 'Saturday\'s picnic is at 11 A.M., and Sunday\'s is at 1 P.M. Both are at Maple Park.', ko: '토요일은 오전 11시, 일요일은 오후 1시예요. 둘 다 메이플 공원에서 열려요.', role: 'A' }
    ],
    vocab: [
      { en: 'picnic', ko: '소풍, 피크닉' },
      { en: 'rain date', ko: '우천 시 대체 날짜' },
      { en: 'location', ko: '장소' },
      { en: 'actually', ko: '사실은' }
    ] },
  { id: 'IM-P4-02', level: 'IM', part: 4, no: 2, title_ko: '시내 버스 투어 운행표',
    question: 'City Bus Tour — Monday: 9:00 A.M. and 2:00 P.M., Main Station; Tuesday: 10:00 A.M., Main Station (changed from 9:00 A.M.); Ticket: $15 (students $10).',
    lines: [
      { en: 'What time is the Tuesday tour?', ko: '화요일 투어는 몇 시인가요?', role: 'Q' },
      { en: 'It is at 10 A.M.', ko: '오전 10시예요.', role: 'A' },
      { en: 'Are tickets ten dollars for all passengers?', ko: '모든 승객의 티켓이 10달러인가요?', role: 'Q' },
      { en: 'Actually, tickets are fifteen dollars for adults. Students pay ten dollars.', ko: '사실 일반 티켓은 15달러예요. 학생은 10달러를 내요.', role: 'A' },
      { en: 'Where do the Monday and Tuesday tours leave from?', ko: '월요일과 화요일 투어는 어디서 출발하나요?', role: 'Q' },
      { en: 'Both tours leave from Main Station. Monday tours are at 9 A.M. and 2 P.M., and Tuesday\'s is at 10 A.M.', ko: '두 투어 모두 메인역에서 출발해요. 월요일은 오전 9시와 오후 2시, 화요일은 오전 10시예요.', role: 'A' }
    ],
    vocab: [
      { en: 'tour', ko: '관광, 투어' },
      { en: 'passengers', ko: '승객들' },
      { en: 'leave from', ko: '~에서 출발하다' },
      { en: 'adults', ko: '성인들' }
    ] },
  { id: 'IM-P4-03', level: 'IM', part: 4, no: 3, title_ko: '요리 교실 일정',
    question: 'Cooking Class — Friday: Pasta Night, 6:30 P.M., Kitchen 2; Saturday: Baking Basics, 4:00 P.M., Kitchen 4 (changed from Kitchen 2); Fee: $25 including ingredients.',
    lines: [
      { en: 'When is Pasta Night?', ko: '파스타의 밤은 언제인가요?', role: 'Q' },
      { en: 'It is on Friday at 6:30 P.M.', ko: '금요일 오후 6시 30분이에요.', role: 'A' },
      { en: 'Is Saturday\'s baking class in Kitchen 2?', ko: '토요일 베이킹 수업은 2번 주방에서 하나요?', role: 'Q' },
      { en: 'Actually, it is in Kitchen 4.', ko: '사실 4번 주방에서 해요.', role: 'A' },
      { en: 'What do the Friday and Saturday classes cost?', ko: '금요일과 토요일 수업 비용은 각각 얼마인가요?', role: 'Q' },
      { en: 'Both classes cost 25 dollars, and ingredients are included.', ko: '두 수업 모두 25달러이고 재료가 포함돼 있어요.', role: 'A' }
    ],
    vocab: [
      { en: 'fee', ko: '요금, 수강료' },
      { en: 'including', ko: '~을 포함한' },
      { en: 'ingredients', ko: '재료들' },
      { en: 'baking', ko: '베이킹, 굽기' }
    ] },
  { id: 'IM-P4-04', level: 'IM', part: 4, no: 4, title_ko: '도서관 헌책 판매전',
    question: 'Friends of the Library Book Sale — Friday: Members only, 5:00–8:00 P.M.; Saturday: Everyone, 10:00 A.M.–4:00 P.M. (changed from 9:00 A.M.); Location: Second Floor Reading Room.',
    lines: [
      { en: 'What time does the public sale start on Saturday?', ko: '토요일 일반 판매는 몇 시에 시작하나요?', role: 'Q' },
      { en: 'It starts at 10 A.M.', ko: '오전 10시에 시작해요.', role: 'A' },
      { en: 'Can anyone shop on Friday evening?', ko: '금요일 저녁에는 누구나 살 수 있나요?', role: 'Q' },
      { en: 'Actually, Friday evening is only for members.', ko: '사실 금요일 저녁은 회원만 이용할 수 있어요.', role: 'A' },
      { en: 'Where is the sale, and when can non-members go?', ko: '판매전은 어디에서 열리고 비회원은 언제 갈 수 있나요?', role: 'Q' },
      { en: 'It is in the second floor reading room, and non-members can go on Saturday from 10 A.M. to 4 P.M.', ko: '2층 열람실에서 열리고, 비회원은 토요일 오전 10시부터 오후 4시까지 갈 수 있어요.', role: 'A' }
    ],
    vocab: [
      { en: 'members only', ko: '회원 전용' },
      { en: 'public', ko: '일반인, 공개의' },
      { en: 'non-members', ko: '비회원' },
      { en: 'reading room', ko: '열람실' }
    ] },
  { id: 'IM-P4-05', level: 'IM', part: 4, no: 5, title_ko: '수채화 교실 일정 변경',
    question: 'Watercolor Workshop — Thursday: 7:00 P.M., Studio B; Friday: 7:00 P.M., Studio B (changed to 8:00 P.M.); Saturday: 2:00 P.M., Studio A; Materials provided.',
    lines: [
      { en: 'What time does the Friday workshop start?', ko: '금요일 수업은 몇 시에 시작하나요?', role: 'Q' },
      { en: 'It starts at 8 P.M.', ko: '오후 8시에 시작해요.', role: 'A' },
      { en: 'Is the Thursday workshop at 8 P.M.?', ko: '목요일 수업도 오후 8시인가요?', role: 'Q' },
      { en: 'Actually, Thursday is at 7 P.M. Only Friday changed to 8 P.M.', ko: '사실 목요일은 오후 7시예요. 금요일만 8시로 바뀌었어요.', role: 'A' },
      { en: 'What is provided, and where is the Saturday class?', ko: '무엇이 제공되고 토요일 수업은 어디에서 하나요?', role: 'Q' },
      { en: 'All materials are provided, and the Saturday class is in Studio A at 2 P.M.', ko: '모든 재료가 제공되고, 토요일 수업은 오후 2시 스튜디오 A에서 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'workshop', ko: '워크숍, 교실' },
      { en: 'studio', ko: '작업실, 스튜디오' },
      { en: 'provided', ko: '제공되는' },
      { en: 'materials', ko: '재료, 자료' }
    ] },
  { id: 'IM-P4-06', level: 'IM', part: 4, no: 6, title_ko: '무료 자전거 수리 행사',
    question: 'Free Bike Repair Day — Sunday: 10:00 A.M.–3:00 P.M., Riverside Park; Location changed from City Hall; Free for all; Bring your own bike.',
    lines: [
      { en: 'Where is the bike repair day?', ko: '자전거 수리 행사는 어디에서 하나요?', role: 'Q' },
      { en: 'It is at Riverside Park.', ko: '리버사이드 공원이에요.', role: 'A' },
      { en: 'Is the event at City Hall?', ko: '행사가 시청에서 열리나요?', role: 'Q' },
      { en: 'Actually, it has been moved to Riverside Park.', ko: '사실 리버사이드 공원으로 장소가 바뀌었어요.', role: 'A' },
      { en: 'How long does the event last, and who can join?', ko: '행사는 얼마나 오래 하고 누가 참여할 수 있나요?', role: 'Q' },
      { en: 'It runs from 10 A.M. to 3 P.M., and anyone can join for free.', ko: '오전 10시부터 오후 3시까지 진행하고 누구나 무료로 참여할 수 있어요.', role: 'A' }
    ],
    vocab: [
      { en: 'repair', ko: '수리' },
      { en: 'moved', ko: '옮겨진' },
      { en: 'last', ko: '지속되다' },
      { en: 'for free', ko: '무료로' }
    ] },
  // ---------- IH ----------
  { id: 'IH-P4-01', level: 'IH', part: 4, no: 1, title_ko: '호텔 컨퍼런스 일정',
    question: 'Harbor Hotel Conference — Friday: Registration 8:00 A.M., Lobby; Opening Talk 9:30 A.M., Coral Hall (changed from 9:00 A.M.); Saturday: Workshops 10:00 A.M., Room 302.',
    lines: [
      { en: 'When does the opening talk begin?', ko: '개회 발표는 언제 시작하나요?', role: 'Q' },
      { en: 'It begins at 9:30 A.M. on Friday.', ko: '금요일 오전 9시 30분에 시작합니다.', role: 'A' },
      { en: 'Is registration in Coral Hall?', ko: '등록은 코럴 홀에서 하나요?', role: 'Q' },
      { en: 'Actually, registration is in the lobby. Coral Hall is for the opening talk.', ko: '사실 등록은 로비에서 합니다. 코럴 홀은 개회 발표 장소예요.', role: 'A' },
      { en: 'Where and when are the Friday and Saturday sessions?', ko: '금요일과 토요일 일정은 각각 어디서 언제 하나요?', role: 'Q' },
      { en: 'On Friday, registration is in the lobby at 8 and the opening talk is in Coral Hall at 9:30. Saturday\'s workshops are in Room 302 at 10 A.M.', ko: '금요일에는 8시 로비에서 등록하고 9시 30분 코럴 홀에서 개회 발표를 합니다. 토요일 워크숍은 오전 10시 302호에서 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'registration', ko: '등록' },
      { en: 'lobby', ko: '로비' },
      { en: 'opening talk', ko: '개회 발표' },
      { en: 'workshops', ko: '워크숍' }
    ] },
  { id: 'IH-P4-02', level: 'IH', part: 4, no: 2, title_ko: '미술관 해설 투어 안내',
    question: 'Modern Art Museum — Guided Tours: Wednesday 2:00 P.M. (English); Thursday 2:00 P.M. (Korean, changed from 3:00 P.M.); Friday 4:00 P.M. (English); Tour meets at the front desk.',
    lines: [
      { en: 'What time is the Korean tour on Thursday?', ko: '목요일 한국어 투어는 몇 시인가요?', role: 'Q' },
      { en: 'It is at 2 P.M.', ko: '오후 2시입니다.', role: 'A' },
      { en: 'Is the Thursday tour in English at 3 P.M.?', ko: '목요일 투어가 오후 3시에 영어로 진행되나요?', role: 'Q' },
      { en: 'Actually, the Thursday tour is in Korean and starts at 2 P.M.', ko: '사실 목요일 투어는 한국어로 진행되고 오후 2시에 시작합니다.', role: 'A' },
      { en: 'Which days have English tours, and where do the tours meet?', ko: '영어 투어는 어느 요일에 있고 어디에서 모이나요?', role: 'Q' },
      { en: 'English tours are on Wednesday at 2 and Friday at 4, and all tours meet at the front desk.', ko: '영어 투어는 수요일 2시와 금요일 4시에 있고, 모든 투어는 안내 데스크에서 모입니다.', role: 'A' }
    ],
    vocab: [
      { en: 'guided tours', ko: '해설 투어' },
      { en: 'front desk', ko: '안내 데스크' },
      { en: 'meet', ko: '모이다' },
      { en: 'starts', ko: '시작하다' }
    ] },
  { id: 'IH-P4-03', level: 'IH', part: 4, no: 3, title_ko: '피트니스 센터 오리엔테이션',
    question: 'FitLife Gym — New Member Orientation: Monday 6:00 P.M., Studio 1; Wednesday 7:00 P.M., Studio 1 (changed from Studio 2); Saturday 11:00 A.M., Online; Free for new members.',
    lines: [
      { en: 'Where is Wednesday\'s orientation?', ko: '수요일 오리엔테이션은 어디에서 하나요?', role: 'Q' },
      { en: 'It is in Studio 1.', ko: '스튜디오 1에서 합니다.', role: 'A' },
      { en: 'Is Saturday\'s orientation in Studio 1?', ko: '토요일 오리엔테이션도 스튜디오 1에서 하나요?', role: 'Q' },
      { en: 'Actually, Saturday\'s orientation is online at 11 A.M.', ko: '사실 토요일 오리엔테이션은 오전 11시에 온라인으로 진행돼요.', role: 'A' },
      { en: 'When are the Monday and Wednesday orientations?', ko: '월요일과 수요일 오리엔테이션은 각각 언제인가요?', role: 'Q' },
      { en: 'Monday is at 6 P.M. and Wednesday is at 7 P.M., and both are in Studio 1.', ko: '월요일은 오후 6시, 수요일은 오후 7시이고 둘 다 스튜디오 1에서 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'orientation', ko: '오리엔테이션, 안내 교육' },
      { en: 'new members', ko: '신규 회원' },
      { en: 'online', ko: '온라인으로' },
      { en: 'free', ko: '무료의' }
    ] },
  { id: 'IH-P4-04', level: 'IH', part: 4, no: 4, title_ko: '강변 음식 축제 일정',
    question: 'River Food Festival — Saturday: 11:00 A.M.–9:00 P.M., Riverfront Plaza; Sunday: 12:00 P.M.–8:00 P.M. (changed from 10:00 A.M.); Cooking Demo: Saturday 3:00 P.M.',
    lines: [
      { en: 'What time does the festival open on Sunday?', ko: '일요일 축제는 몇 시에 문을 여나요?', role: 'Q' },
      { en: 'It opens at noon, 12 P.M.', ko: '정오 12시에 문을 엽니다.', role: 'A' },
      { en: 'Is the cooking demo on Sunday at 3 P.M.?', ko: '요리 시연은 일요일 오후 3시인가요?', role: 'Q' },
      { en: 'Actually, the cooking demo is on Saturday at 3 P.M.', ko: '사실 요리 시연은 토요일 오후 3시예요.', role: 'A' },
      { en: 'Where is the festival and what are the Saturday and Sunday hours?', ko: '축제는 어디에서 열리고 토요일과 일요일 운영 시간은 각각 어떻게 되나요?', role: 'Q' },
      { en: 'It is at Riverfront Plaza. Saturday runs from 11 to 9, and Sunday runs from 12 to 8.', ko: '리버프런트 광장에서 열려요. 토요일은 11시부터 9시까지, 일요일은 12시부터 8시까지예요.', role: 'A' }
    ],
    vocab: [
      { en: 'festival', ko: '축제' },
      { en: 'plaza', ko: '광장' },
      { en: 'cooking demo', ko: '요리 시연' },
      { en: 'runs from', ko: '~부터 진행되다' }
    ] },
  { id: 'IH-P4-05', level: 'IH', part: 4, no: 5, title_ko: '취업 박람회 안내',
    question: 'City Job Fair — Tuesday: 9:00 A.M.–4:00 P.M., Convention Center Hall A; Resume Workshop: 1:00 P.M., Room 105 (changed from Room 102); Free entry with registration.',
    lines: [
      { en: 'Where is the resume workshop?', ko: '이력서 워크숍은 어디에서 하나요?', role: 'Q' },
      { en: 'It is in Room 105.', ko: '105호에서 합니다.', role: 'A' },
      { en: 'Is the job fair in Hall B?', ko: '취업 박람회는 B홀에서 하나요?', role: 'Q' },
      { en: 'Actually, it is in Hall A at the Convention Center.', ko: '사실 컨벤션 센터 A홀에서 해요.', role: 'A' },
      { en: 'What are the job fair hours and where is the resume workshop?', ko: '박람회 운영 시간은 어떻게 되고 이력서 워크숍은 어디에서 하나요?', role: 'Q' },
      { en: 'The fair runs Tuesday from 9 to 4 in Hall A, and the resume workshop is at 1 P.M. in Room 105.', ko: '박람회는 화요일 9시부터 4시까지 A홀에서 열리고, 이력서 워크숍은 오후 1시 105호에서 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'job fair', ko: '취업 박람회' },
      { en: 'resume', ko: '이력서' },
      { en: 'convention center', ko: '컨벤션 센터' },
      { en: 'entry', ko: '입장' }
    ] },
  { id: 'IH-P4-06', level: 'IH', part: 4, no: 6, title_ko: '공항 셔틀 운행 정보',
    question: 'Skyline Airport Shuttle — To Downtown: 6:00 A.M., 8:00 A.M., 10:00 A.M. (changed from 9:00 A.M.); Pickup: Gate 12; Fare: $12 one way; No service on Sundays.',
    lines: [
      { en: 'What time is the shuttle that replaced the 9 A.M. bus?', ko: '오전 9시 버스를 대신하는 셔틀은 몇 시인가요?', role: 'Q' },
      { en: 'It leaves at 10 A.M.', ko: '오전 10시에 출발해요.', role: 'A' },
      { en: 'Is there a Sunday shuttle?', ko: '일요일에도 셔틀 운행이 있나요?', role: 'Q' },
      { en: 'Actually, there is no shuttle service on Sundays.', ko: '사실 일요일에는 셔틀 운행이 없어요.', role: 'A' },
      { en: 'Where do passengers wait, and how much is a one-way ticket?', ko: '승객들은 어디에서 기다리고 편도 티켓은 얼마인가요?', role: 'Q' },
      { en: 'Passengers wait at Gate 12, and a one-way ticket costs 12 dollars.', ko: '승객들은 12번 게이트에서 기다리고 편도 요금은 12달러예요.', role: 'A' }
    ],
    vocab: [
      { en: 'shuttle', ko: '셔틀' },
      { en: 'pickup', ko: '승차 지점' },
      { en: 'fare', ko: '요금' },
      { en: 'one way', ko: '편도' },
      { en: 'service', ko: '운행' }
    ] },
  // ---------- AL ----------
  { id: 'AL-P4-01', level: 'AL', part: 4, no: 1, title_ko: '퓨처 테크 서밋 일정',
    question: 'Future Tech Summit — Day 1 (Thu): Keynote 9:00 A.M., Hall A (changed from 10:00 A.M.); AI Panel 1:30 P.M., Hall B; Day 2 (Fri): Startup Showcase 10:30 A.M., Expo Hall; Registration required for all sessions.',
    lines: [
      { en: 'What time is the keynote on Thursday?', ko: '목요일 기조연설은 몇 시인가요?', role: 'Q' },
      { en: 'It starts at 9 A.M., one hour earlier than originally planned.', ko: '예정보다 한 시간 앞당겨 오전 9시에 시작합니다.', role: 'A' },
      { en: 'Is the AI panel in Hall A?', ko: 'AI 패널은 A홀에서 하나요?', role: 'Q' },
      { en: 'Actually, the AI panel is in Hall B at 1:30 P.M. The keynote is in Hall A.', ko: '사실 AI 패널은 오후 1시 30분 B홀에서 해요. 기조연설이 A홀에서 진행됩니다.', role: 'A' },
      { en: 'What is on Friday, and what do attendees need for the sessions?', ko: '금요일에는 무엇이 있고 참가자들은 세션에 무엇이 필요한가요?', role: 'Q' },
      { en: 'Friday\'s Startup Showcase begins at 10:30 A.M. in the Expo Hall, and attendees must register for all sessions.', ko: '금요일 스타트업 쇼케이스는 오전 10시 30분 엑스포 홀에서 시작하고, 참가자는 모든 세션에 등록해야 합니다.', role: 'A' }
    ],
    vocab: [
      { en: 'summit', ko: '정상회담, 서밋' },
      { en: 'keynote', ko: '기조연설' },
      { en: 'panel', ko: '패널 토론' },
      { en: 'showcase', ko: '발표회, 전시' },
      { en: 'attendees', ko: '참석자들' }
    ] },
  { id: 'AL-P4-02', level: 'AL', part: 4, no: 2, title_ko: '공원 자원봉사자 교육',
    question: 'Park Volunteer Training — Session 1: Saturday 9:00 A.M., Visitor Center; Session 2: Saturday 1:00 P.M., Grove Room (changed from Visitor Center); CPR Training: Sunday 10:00 A.M., first aid room; Wear comfortable shoes.',
    lines: [
      { en: 'Where is Session 2 held?', ko: '2부 교육은 어디에서 하나요?', role: 'Q' },
      { en: 'It is held in the Grove Room.', ko: '그로브 룸에서 진행됩니다.', role: 'A' },
      { en: 'Is the CPR training at the Visitor Center?', ko: '심폐소생술 교육은 방문자 센터에서 하나요?', role: 'Q' },
      { en: 'Actually, the CPR training is in the first aid room on Sunday at 10 A.M.', ko: '사실 심폐소생술 교육은 일요일 오전 10시 응급실에서 해요.', role: 'A' },
      { en: 'When are the two Saturday sessions, and what should volunteers wear?', ko: '토요일 두 교육은 각각 언제이고 자원봉사자는 무엇을 신어야 하나요?', role: 'Q' },
      { en: 'Session 1 is at 9 A.M. and Session 2 is at 1 P.M. on Saturday, and volunteers should wear comfortable shoes.', ko: '토요일 1부는 오전 9시, 2부는 오후 1시이고, 자원봉사자는 편한 신발을 신어야 합니다.', role: 'A' }
    ],
    vocab: [
      { en: 'volunteer', ko: '자원봉사자' },
      { en: 'session', ko: '회차, 세션' },
      { en: 'CPR', ko: '심폐소생술' },
      { en: 'first aid', ko: '응급처치' }
    ] },
  { id: 'AL-P4-03', level: 'AL', part: 4, no: 3, title_ko: '자선 만찬 행사 안내',
    question: 'Harvest Charity Dinner — Friday: Reception 6:00 P.M., Silent Auction 6:30 P.M., Grand Hall; Dinner 7:30 P.M. (changed from 8:00 P.M.); Tickets: $80, proceeds to local schools.',
    lines: [
      { en: 'What time is dinner served?', ko: '저녁 식사는 몇 시에 나오나요?', role: 'Q' },
      { en: 'Dinner is served at 7:30 P.M., half an hour earlier than planned.', ko: '예정보다 30분 앞당겨 오후 7시 30분에 식사가 나옵니다.', role: 'A' },
      { en: 'Is the silent auction after dinner?', ko: '조용한 경매는 저녁 식사 후에 하나요?', role: 'Q' },
      { en: 'Actually, the silent auction starts at 6:30 P.M., before dinner.', ko: '사실 조용한 경매는 저녁 식사 전인 오후 6시 30분에 시작합니다.', role: 'A' },
      { en: 'Where is the event, and how are ticket sales used?', ko: '행사는 어디에서 열리고 티켓 판매 수익은 어떻게 쓰이나요?', role: 'Q' },
      { en: 'It is in the Grand Hall, and the proceeds from ticket sales go to local schools.', ko: '그랜드 홀에서 열리고 티켓 판매 수익금은 지역 학교에 기부됩니다.', role: 'A' }
    ],
    vocab: [
      { en: 'charity', ko: '자선' },
      { en: 'reception', ko: '환영회, 리셉션' },
      { en: 'silent auction', ko: '조용한 경매' },
      { en: 'proceeds', ko: '수익금' }
    ] },
  { id: 'AL-P4-04', level: 'AL', part: 4, no: 4, title_ko: '중앙도서관 임시 운영 안내',
    question: 'Central Library — Temporary Hours: Monday–Thursday 9:00 A.M.–6:00 P.M.; Friday 9:00 A.M.–4:00 P.M. (changed from 5:00 P.M.); Quiet Study Room moves to Basement Level 1; Book drop at side entrance.',
    lines: [
      { en: 'What time does the library close on Friday?', ko: '금요일 도서관은 몇 시에 닫나요?', role: 'Q' },
      { en: 'It closes at 4 P.M., one hour earlier than before.', ko: '이전보다 한 시간 이른 오후 4시에 닫습니다.', role: 'A' },
      { en: 'Is the quiet study room still on the second floor?', ko: '조용한 열람실은 아직 2층에 있나요?', role: 'Q' },
      { en: 'Actually, it has moved to Basement Level 1 during the renovation.', ko: '사실 공사 기간 동안 지하 1층으로 옮겨졌어요.', role: 'A' },
      { en: 'Where is the book drop, and what are the Monday–Thursday hours?', ko: '반납함은 어디에 있고 월요일부터 목요일까지 운영 시간은 어떻게 되나요?', role: 'Q' },
      { en: 'The book drop is at the side entrance, and from Monday through Thursday the library is open from 9 A.M. to 6 P.M.', ko: '반납함은 옆 출입구에 있고, 월요일부터 목요일까지는 오전 9시부터 오후 6시까지 문을 엽니다.', role: 'A' }
    ],
    vocab: [
      { en: 'temporary', ko: '임시의' },
      { en: 'basement', ko: '지하' },
      { en: 'book drop', ko: '반납함' },
      { en: 'renovation', ko: '보수 공사, 리모델링' },
      { en: 'entrance', ko: '입구' }
    ] },
  { id: 'AL-P4-05', level: 'AL', part: 4, no: 5, title_ko: '야외 영화의 밤 장소 변경',
    question: 'Outdoor Film Night — Friday: Gates 7:00 P.M., Film 8:00 P.M., Rose Park (moved from Cedar Field); Saturday: Rain date, 7:30 P.M.; Free admission; Bring a blanket.',
    lines: [
      { en: 'Where is the outdoor film night held?', ko: '야외 영화의 밤은 어디에서 열리나요?', role: 'Q' },
      { en: 'It is held at Rose Park.', ko: '로즈 공원에서 열립니다.', role: 'A' },
      { en: 'Is the film at Cedar Field at 8 P.M.?', ko: '영화가 오후 8시에 시더 필드에서 상영되나요?', role: 'Q' },
      { en: 'Actually, it has been moved to Rose Park. The gates still open at 7 and the film starts at 8.', ko: '사실 로즈 공원으로 옮겨졌어요. 입장은 7시에 시작하고 영화는 8시에 상영됩니다.', role: 'A' },
      { en: 'When is the rain date, and what should people bring?', ko: '우천 시 대체 날짜는 언제이고 사람들은 무엇을 가져와야 하나요?', role: 'Q' },
      { en: 'The rain date is Saturday at 7:30 P.M., and people should bring a blanket.', ko: '우천 시 대체 날짜는 토요일 오후 7시 30분이고, 사람들은 담요나 돗자리를 가져와야 해요.', role: 'A' }
    ],
    vocab: [
      { en: 'outdoor', ko: '야외의' },
      { en: 'gates', ko: '입장문' },
      { en: 'admission', ko: '입장료, 입장' },
      { en: 'blanket', ko: '담요, 돗자리' }
    ] },
  { id: 'AL-P4-06', level: 'AL', part: 4, no: 6, title_ko: '소상공인 세금 워크숍',
    question: 'Small Business Tax Workshop — Thursday: 10:00 A.M., Room 201; Thursday afternoon Q&A: 2:30 P.M., Room 203 (changed from Room 201); Friday: Online session 9:00 A.M.; Registration closes Wednesday.',
    lines: [
      { en: 'Where is the Thursday afternoon Q&A?', ko: '목요일 오후 질의응답은 어디에서 하나요?', role: 'Q' },
      { en: 'It is in Room 203.', ko: '203호에서 합니다.', role: 'A' },
      { en: 'Is the Friday session in person?', ko: '금요일 세션은 대면으로 진행되나요?', role: 'Q' },
      { en: 'Actually, the Friday session is online at 9 A.M.', ko: '사실 금요일 세션은 오전 9시에 온라인으로 진행돼요.', role: 'A' },
      { en: 'What is on Thursday, and when does registration close?', ko: '목요일에는 무엇이 있고 등록은 언제 마감되나요?', role: 'Q' },
      { en: 'Thursday has the main workshop at 10 A.M. in Room 201 and the Q&A at 2:30 P.M. in Room 203, and registration closes on Wednesday.', ko: '목요일 오전 10시 201호에서 본 워크숍이 있고 오후 2시 30분 203호에서 질의응답이 진행되며, 등록은 수요일에 마감됩니다.', role: 'A' }
    ],
    vocab: [
      { en: 'tax', ko: '세금' },
      { en: 'Q&A', ko: '질의응답' },
      { en: 'in person', ko: '대면으로' },
      { en: 'registration', ko: '등록' }
    ] },
  /* ================= Part 5 · 의견 말하기 ================= */
  // ---------- IM ----------
  { id: 'IM-P5-01', level: 'IM', part: 5, no: 1, title_ko: '학교에서 요리를 가르쳐야 할까요?',
    question: 'Do you think students should learn to cook at school?',
    lines: [
      { en: 'I think schools should teach students how to cook.', ko: '학교에서 학생들에게 요리하는 법을 가르쳐야 한다고 생각해요.' },
      { en: 'First, cooking is a basic life skill.', ko: '첫째, 요리는 기본적인 생활 기술이에요.' },
      { en: 'For example, many students eat takeout food because they cannot make simple meals.', ko: '예를 들어 많은 학생이 간단한 음식도 만들지 못해 배달 음식을 먹어요.' },
      { en: 'Second, cooking classes can teach students about healthy eating.', ko: '둘째, 요리 수업으로 학생들이 건강한 식습관을 배울 수 있어요.' },
      { en: 'They learn to use fresh vegetables and less sugar and salt.', ko: '신선한 채소를 쓰고 설탕과 소금을 줄이는 법을 배우게 돼요.' },
      { en: 'Cooking is also a fun activity that helps students work together.', ko: '요리는 학생들이 함께 협동하게 해 주는 즐거운 활동이기도 해요.' },
      { en: 'So, I believe every school should offer at least one cooking class.', ko: '그래서 모든 학교에 요리 수업이 최소 한 개는 있어야 한다고 생각해요.' }
    ],
    vocab: [
      { en: 'basic life skill', ko: '기본 생활 기술' },
      { en: 'takeout food', ko: '포장·배달 음식' },
      { en: 'fresh vegetables', ko: '신선한 채소' },
      { en: 'work together', ko: '함께 협력하다' }
    ] },
  { id: 'IM-P5-02', level: 'IM', part: 5, no: 2, title_ko: '도시와 시골, 어디에 살까요?',
    question: 'Is it better to live in a city or in the countryside?',
    lines: [
      { en: 'I think living in a city is better for most people.', ko: '대부분의 사람에게는 도시 생활이 더 낫다고 생각해요.' },
      { en: 'First, there are more jobs in the city.', ko: '첫째, 도시에는 일자리가 더 많아요.' },
      { en: 'For example, people can easily find work in offices, shops, and restaurants.', ko: '예를 들어 사무실, 가게, 식당에서 일자리를 쉽게 찾을 수 있어요.' },
      { en: 'Second, public transportation is convenient, so you do not need a car.', ko: '둘째, 대중교통이 편리해서 차가 필요 없어요.' },
      { en: 'Also, there are many hospitals, schools, and places to enjoy free time.', ko: '또한 병원, 학교, 여가를 즐길 곳도 많고요.' },
      { en: 'The city can be noisy, but the benefits are bigger.', ko: '도시가 시끄러울 수는 있지만 장점이 더 커요.' },
      { en: 'That is why I prefer to live in a city.', ko: '그래서 저는 도시에 사는 것을 선호해요.' }
    ],
    vocab: [
      { en: 'countryside', ko: '시골, 지방' },
      { en: 'jobs', ko: '일자리' },
      { en: 'convenient', ko: '편리한' },
      { en: 'benefits', ko: '장점, 이점' }
    ] },
  { id: 'IM-P5-03', level: 'IM', part: 5, no: 3, title_ko: '재택근무를 허용해야 할까요?',
    question: 'Should companies let employees work from home?',
    lines: [
      { en: 'Yes, I think companies should allow employees to work from home.', ko: '네, 회사가 직원들의 재택근무를 허용해야 한다고 생각해요.' },
      { en: 'First, workers can save time and money on commuting.', ko: '첫째, 직원들이 출퇴근에 드는 시간과 돈을 아낄 수 있어요.' },
      { en: 'For example, they do not have to pay for buses or spend an hour on the road.', ko: '예를 들어 버스비를 내거나 길에서 한 시간을 보낼 필요가 없어요.' },
      { en: 'Second, people can work in a quiet place and focus better.', ko: '둘째, 조용한 곳에서 일해 더 집중할 수 있어요.' },
      { en: 'They can also spend more time with their families.', ko: '가족과 보내는 시간도 늘어나고요.' },
      { en: 'Of course, teams need to meet sometimes, so a mix of home and office is good.', ko: '물론 가끔은 팀이 만나야 하니 재택과 출근을 섞는 게 좋아요.' },
      { en: 'For these reasons, working from home is a good choice for many jobs.', ko: '이런 이유로 많은 직무에서 재택근무는 좋은 선택이에요.' }
    ],
    vocab: [
      { en: 'employees', ko: '직원들' },
      { en: 'allow', ko: '허용하다' },
      { en: 'commuting', ko: '출퇴근' },
      { en: 'focus', ko: '집중하다' },
      { en: 'a mix of', ko: '~를 섞은 것' }
    ] },
  { id: 'IM-P5-04', level: 'IM', part: 5, no: 4, title_ko: '온라인 쇼핑과 매장 쇼핑',
    question: 'Is online shopping better than going to stores?',
    lines: [
      { en: 'I think online shopping is better in some ways, but not always.', ko: '온라인 쇼핑이 어떤 면에서는 더 낫지만 항상 그런 것은 아니라고 생각해요.' },
      { en: 'Online shopping is fast and convenient.', ko: '온라인 쇼핑은 빠르고 편리해요.' },
      { en: 'For example, I can buy a book at midnight and it arrives in two days.', ko: '예를 들어 자정에 책을 사도 이틀 뒤에 도착해요.' },
      { en: 'Also, I can compare prices easily.', ko: '가격도 쉽게 비교할 수 있고요.' },
      { en: 'However, going to a store lets me try clothes and check the quality.', ko: '하지만 매장에 가면 옷을 입어 보고 품질을 확인할 수 있어요.' },
      { en: 'In addition, I can meet friendly shop workers and walk around.', ko: '게다가 친절한 점원을 만나고 돌아다닐 수도 있어요.' },
      { en: 'So, I use both, but I prefer stores for things I need to touch.', ko: '그래서 둘 다 이용하지만 직접 만져 봐야 하는 물건은 매장을 더 선호해요.' }
    ],
    vocab: [
      { en: 'convenient', ko: '편리한' },
      { en: 'arrives', ko: '도착하다' },
      { en: 'compare prices', ko: '가격을 비교하다' },
      { en: 'quality', ko: '품질' }
    ] },
  { id: 'IM-P5-05', level: 'IM', part: 5, no: 5, title_ko: '매일 운동해야 할까요?',
    question: 'Should people exercise every day?',
    lines: [
      { en: 'I think people should try to exercise every day, even a little.', ko: '사람들은 매일 조금씩이라도 운동하려고 해야 한다고 생각해요.' },
      { en: 'First, regular exercise keeps our body healthy and strong.', ko: '첫째, 규칙적인 운동은 몸을 건강하고 튼튼하게 해 줘요.' },
      { en: 'For example, a short walk after dinner helps digestion and sleep.', ko: '예를 들어 저녁 식사 후 짧은 산책은 소화와 수면에 도움이 돼요.' },
      { en: 'Second, exercise reduces stress and makes us feel happier.', ko: '둘째, 운동은 스트레스를 줄이고 기분을 좋게 해 줘요.' },
      { en: 'It does not need to be hard. Stretching or walking is enough.', ko: '힘든 운동일 필요는 없어요. 스트레칭이나 걷기만으로도 충분해요.' },
      { en: 'Of course, we should rest if we are sick or very tired.', ko: '물론 아프거나 너무 피곤하면 쉬어야 해요.' },
      { en: 'Overall, daily exercise is a simple and good habit.', ko: '전체적으로 매일 운동은 간단하고 좋은 습관이에요.' }
    ],
    vocab: [
      { en: 'regular', ko: '규칙적인' },
      { en: 'digestion', ko: '소화' },
      { en: 'reduces stress', ko: '스트레스를 줄이다' },
      { en: 'stretching', ko: '스트레칭' }
    ] },
  { id: 'IM-P5-06', level: 'IM', part: 5, no: 6, title_ko: '혼자 여행하는 것은 좋은가요?',
    question: 'Do you think traveling alone is a good idea?',
    lines: [
      { en: 'I think traveling alone can be a great experience.', ko: '혼자 여행하는 것은 멋진 경험이 될 수 있다고 생각해요.' },
      { en: 'First, you can decide your schedule freely.', ko: '첫째, 일정을 자유롭게 정할 수 있어요.' },
      { en: 'For example, you can stay longer at a museum if you love it.', ko: '예를 들어 마음에 드는 박물관이라면 더 오래 머물 수 있어요.' },
      { en: 'Second, traveling alone makes you more independent.', ko: '둘째, 혼자 여행하면 더 독립적으로 변해요.' },
      { en: 'You have to find your way and solve problems by yourself.', ko: '길도 직접 찾고 문제도 스스로 해결해야 하니까요.' },
      { en: 'However, it can be lonely, so you should be careful about safety.', ko: '하지만 외로울 수 있으니 안전에 조심해야 해요.' },
      { en: 'Overall, I recommend trying a short solo trip at least once.', ko: '전체적으로 짧은 혼자 여행을 한 번쯤 해 보길 추천해요.' }
    ],
    vocab: [
      { en: 'schedule', ko: '일정' },
      { en: 'freely', ko: '자유롭게' },
      { en: 'independent', ko: '독립적인' },
      { en: 'solo trip', ko: '혼자 하는 여행' }
    ] },
  // ---------- IH ----------
  { id: 'IH-P5-01', level: 'IH', part: 5, no: 1, title_ko: '비닐봉지를 금지해야 할까요?',
    question: 'Should supermarkets stop giving out plastic bags?',
    lines: [
      { en: 'I strongly believe supermarkets should stop giving out free plastic bags.', ko: '마트는 무료 비닐봉지 제공을 중단해야 한다고 생각해요.' },
      { en: 'First, plastic bags cause serious environmental problems.', ko: '첫째, 비닐봉지는 심각한 환경 문제를 일으켜요.' },
      { en: 'For instance, they take hundreds of years to break down and often end up in the ocean.', ko: '예를 들어 분해되는 데 수백 년이 걸리고 바다에 버려지는 경우가 많아요.' },
      { en: 'Second, reusable bags are easy and convenient to use.', ko: '둘째, 재사용 가방은 쓰기 쉽고 편리해요.' },
      { en: 'Shoppers can keep cloth bags in their car or backpack.', ko: '소비자는 천 가방을 차나 배낭에 넣어 둘 수 있어요.' },
      { en: 'Some people may forget their bags at first, but they will get used to the habit quickly.', ko: '처음에는 가방을 깜빡하는 사람도 있겠지만 금방 습관이 될 거예요.' },
      { en: 'In addition, stores can offer small discounts to customers who bring their own bags.', ko: '또한 마트는 자기 가방을 가져온 손님에게 작은 할인을 해 줄 수 있어요.' },
      { en: 'For these reasons, banning free plastic bags is a simple but meaningful step for the environment.', ko: '이런 이유로 무료 비닐봉지 금지는 환경을 위한 간단하지만 의미 있는 걸음이에요.' }
    ],
    vocab: [
      { en: 'plastic bags', ko: '비닐봉지' },
      { en: 'break down', ko: '분해되다' },
      { en: 'reusable', ko: '재사용 가능한' },
      { en: 'get used to', ko: '~에 익숙해지다' },
      { en: 'meaningful', ko: '의미 있는' }
    ] },
  { id: 'IH-P5-02', level: 'IH', part: 5, no: 2, title_ko: '청소년에게 소셜 미디어는 좋은가요?',
    question: 'Is social media good for young people?',
    lines: [
      { en: 'I think social media has both good and bad sides for young people.', ko: '소셜 미디어는 청소년에게 좋은 면과 나쁜 면이 모두 있다고 생각해요.' },
      { en: 'On the positive side, it helps them stay connected with friends and learn new ideas.', ko: '긍정적인 면은 친구들과 연결을 유지하고 새로운 생각을 배우는 데 도움이 된다는 거예요.' },
      { en: 'For example, many students follow educational accounts and share study tips.', ko: '예를 들어 많은 학생이 교육 관련 계정을 팔로우하고 공부 팁을 나눠요.' },
      { en: 'However, it can also create stress and waste a lot of time.', ko: '하지만 스트레스를 만들고 많은 시간을 낭비하게 할 수도 있어요.' },
      { en: 'Young people may compare their lives with others and feel unhappy.', ko: '청소년은 다른 사람과 자신의 삶을 비교하며 불행을 느낄 수 있어요.' },
      { en: 'In addition, spending too long on screens can hurt sleep and concentration.', ko: '또한 화면을 오래 보면 수면과 집중력에 나쁜 영향을 줄 수 있어요.' },
      { en: 'Therefore, I think young people should use social media with clear limits and guidance from adults.', ko: '따라서 청소년은 분명한 시간 제한을 두고 어른의 지도 아래 소셜 미디어를 써야 한다고 생각해요.' }
    ],
    vocab: [
      { en: 'stay connected', ko: '연결을 유지하다' },
      { en: 'educational', ko: '교육적인' },
      { en: 'compare', ko: '비교하다' },
      { en: 'concentration', ko: '집중력' },
      { en: 'guidance', ko: '지도, 안내' }
    ] },
  { id: 'IH-P5-03', level: 'IH', part: 5, no: 3, title_ko: '주 4일 근무제를 도입해야 할까요?',
    question: 'Should companies give employees a four-day work week?',
    lines: [
      { en: 'Yes, I believe more companies should try a four-day work week.', ko: '네, 더 많은 회사가 주 4일 근무제를 시도해 봐야 한다고 생각해요.' },
      { en: 'First, workers can rest more and feel less stressed.', ko: '첫째, 직원들이 더 쉬고 스트레스를 덜 받을 수 있어요.' },
      { en: 'For example, they can spend an extra day with family or on personal health.', ko: '예를 들어 하루를 더 가족과 보내거나 건강을 돌볼 수 있어요.' },
      { en: 'As a result, they often come back to work with more energy and focus.', ko: '그 결과 더 많은 기운과 집중력을 가지고 복귀하는 경우가 많아요.' },
      { en: 'Second, a shorter week can attract talented workers and reduce turnover.', ko: '둘째, 짧은 근무 주간은 우수 인재를 끌어들이고 이직을 줄일 수 있어요.' },
      { en: 'However, companies in some industries must plan carefully so customers are still served.', ko: '하지만 일부 업종의 회사는 고객 서비스가 유지되도록 신중하게 계획해야 해요.' },
      { en: 'In conclusion, a four-day week is not perfect for every job, but it is worth testing.', ko: '결론적으로 주 4일 근무제가 모든 직무에 완벽하지는 않지만 시도해 볼 가치가 있어요.' }
    ],
    vocab: [
      { en: 'four-day work week', ko: '주 4일 근무제' },
      { en: 'stressed', ko: '스트레스를 받은' },
      { en: 'attract', ko: '끌어들이다' },
      { en: 'turnover', ko: '이직률' },
      { en: 'worth testing', ko: '시험해 볼 가치가 있는' }
    ] },
  { id: 'IH-P5-04', level: 'IH', part: 5, no: 4, title_ko: '대중교통과 자가용',
    question: 'Is it better to use public transportation than to drive?',
    lines: [
      { en: 'In my opinion, public transportation is better than driving for most city residents.', ko: '제 생각에는 대부분의 도시 거주자에게 자가용보다 대중교통이 더 좋아요.' },
      { en: 'First, it is much cheaper than owning a car.', ko: '첫째, 차를 소유하는 것보다 훨씬 저렴해요.' },
      { en: 'For instance, monthly subway and bus passes cost far less than insurance, fuel, and parking.', ko: '예를 들어 지하철과 버스 정기권은 보험료, 기름값, 주차비보다 훨씬 적게 들어요.' },
      { en: 'Second, using buses and trains reduces traffic and air pollution.', ko: '둘째, 버스와 기차를 이용하면 교통 혼잡과 대기 오염이 줄어요.' },
      { en: 'When more people share the same vehicle, the city becomes cleaner and quieter.', ko: '더 많은 사람이 같은 차량을 함께 이용하면 도시가 더 깨끗하고 조용해져요.' },
      { en: 'Of course, driving is more convenient for shopping or traveling with children.', ko: '물론 쇼핑하거나 아이들과 이동할 때는 운전이 더 편리해요.' },
      { en: 'Still, I think public transportation should be the first choice for daily commutes.', ko: '그래도 매일 출퇴근할 때는 대중교통이 첫 번째 선택이 되어야 한다고 생각해요.' }
    ],
    vocab: [
      { en: 'residents', ko: '거주자, 주민' },
      { en: 'fuel', ko: '연료' },
      { en: 'air pollution', ko: '대기 오염' },
      { en: 'daily commutes', ko: '매일 출퇴근' }
    ] },
  { id: 'IH-P5-05', level: 'IH', part: 5, no: 5, title_ko: '학교에서 돈 관리법을 가르쳐야 할까요?',
    question: 'Should schools teach students practical money skills?',
    lines: [
      { en: 'I definitely think schools should teach practical money skills.', ko: '학교가 실용적인 돈 관리법을 가르쳐야 한다고 확실히 생각해요.' },
      { en: 'First, many young people graduate without knowing how to manage a budget.', ko: '첫째, 많은 젊은이가 예산 관리법을 모른 채 졸업해요.' },
      { en: 'For example, they may rely on credit cards and struggle with debt later.', ko: '예를 들어 신용카드에 의존하다 나중에 빚 때문에 어려움을 겪을 수 있어요.' },
      { en: 'Second, financial knowledge is useful in everyday life.', ko: '둘째, 금융 지식은 일상생활에서 유용해요.' },
      { en: 'Students can learn about saving, bank accounts, taxes, and comparing prices.', ko: '학생들은 저축, 은행 계좌, 세금, 가격 비교 등을 배울 수 있어요.' },
      { en: 'Teachers can also use simple projects, such as planning a monthly budget.', ko: '선생님들은 한 달 예산을 짜는 것 같은 간단한 과제를 활용할 수 있어요.' },
      { en: 'In short, money skills are as important as math or language, so schools should include them.', ko: '요컨대 돈 관리 기술은 수학이나 언어만큼 중요하니 학교에서 꼭 가르쳐야 해요.' }
    ],
    vocab: [
      { en: 'practical', ko: '실용적인' },
      { en: 'budget', ko: '예산' },
      { en: 'rely on', ko: '~에 의존하다' },
      { en: 'debt', ko: '빚, 부채' },
      { en: 'financial', ko: '금융의, 재정의' }
    ] },
  { id: 'IH-P5-06', level: 'IH', part: 5, no: 6, title_ko: '배달 앱은 음식점에 도움이 될까요?',
    question: 'Are food delivery apps good for restaurants?',
    lines: [
      { en: 'I think food delivery apps are helpful but also risky for restaurants.', ko: '음식 배달 앱은 음식점에 도움이 되지만 위험 요소도 있다고 생각해요.' },
      { en: 'On one hand, apps bring in more customers, especially during busy evenings.', ko: '한편으로 앱은 특히 바쁜 저녁 시간에 더 많은 손님을 데려와요.' },
      { en: 'For example, a small restaurant can reach people who do not live nearby.', ko: '예를 들어 작은 음식점도 멀리 사는 사람들에게 다가갈 수 있어요.' },
      { en: 'This can increase sales and help new businesses grow.', ko: '매출이 늘고 새 사업이 성장하는 데 도움이 될 수 있어요.' },
      { en: 'On the other hand, apps charge high fees and take a share of each order.', ko: '다른 한편으로 앱은 높은 수수료를 받고 주문마다 일정 비율을 가져가요.' },
      { en: 'As a result, restaurants often earn less profit and find it harder to pay staff.', ko: '그 결과 음식점은 수익이 줄고 직원 급여를 주기가 더 어려워지기도 해요.' },
      { en: 'Therefore, I think apps are useful, but restaurants should also build their own direct ordering system.', ko: '따라서 앱은 유용하지만 음식점도 자체 직접 주문 시스템을 만들어야 한다고 생각해요.' }
    ],
    vocab: [
      { en: 'risky', ko: '위험한' },
      { en: 'reach', ko: '다가가다, 닿다' },
      { en: 'charge fees', ko: '수수료를 받다' },
      { en: 'profit', ko: '수익, 이익' },
      { en: 'direct ordering', ko: '직접 주문' }
    ] },
  // ---------- AL ----------
  { id: 'AL-P5-01', level: 'AL', part: 5, no: 1, title_ko: '도시는 녹지를 더 늘려야 할까요?',
    question: 'Should cities invest more money in public green spaces?',
    lines: [
      { en: 'I firmly believe that cities should invest more in public green spaces, even when the budget is tight.', ko: '예산이 빠듯하더라도 도시는 공공 녹지에 더 투자해야 한다고 굳게 믿어요.' },
      { en: 'First, green spaces play a vital role in public health.', ko: '첫째, 녹지는 시민 건강에 매우 중요한 역할을 해요.' },
      { en: 'For example, parks give residents a free place to walk, exercise, and relax away from traffic.', ko: '예를 들어 공원은 주민에게 교통에서 벗어나 산책하고 운동하고 쉴 수 있는 무료 공간을 줍니다.' },
      { en: 'Studies have shown that spending time near trees can lower stress and improve concentration.', ko: '나무 근처에서 시간을 보내면 스트레스가 줄고 집중력이 높아진다는 연구 결과도 있어요.' },
      { en: 'Second, green areas make cities more sustainable and socially connected.', ko: '둘째, 녹지는 도시를 더 지속 가능하고 사회적으로 연결되게 해요.' },
      { en: 'Trees cool neighborhoods in summer, absorb rainwater, and support local wildlife.', ko: '나무는 여름에 동네를 시원하게 하고 빗물을 흡수하며 지역 야생동물의 터전이 돼요.' },
      { en: 'In addition, parks host markets, classes, and festivals that bring neighbors together.', ko: '또한 공원은 이웃을 모으는 장터, 수업, 축제의 장이 되기도 해요.' },
      { en: 'Opponents argue that land is better used for housing or commercial buildings.', ko: '반대하는 사람들은 땅을 주택이나 상업용 건물로 쓰는 게 낫다고 주장해요.' },
      { en: 'However, well-planned green spaces can increase nearby property values and attract visitors.', ko: '하지만 잘 계획된 녹지는 주변 집값을 높이고 방문객을 끌어들일 수 있어요.' },
      { en: 'Therefore, investing in parks is not a luxury but a long-term benefit for the whole city.', ko: '따라서 공원 투자는 사치가 아니라 도시 전체를 위한 장기적 이득이에요.' }
    ],
    vocab: [
      { en: 'firmly', ko: '굳게, 확고히' },
      { en: 'vital role', ko: '중요한 역할' },
      { en: 'sustainable', ko: '지속 가능한' },
      { en: 'absorb', ko: '흡수하다' },
      { en: 'wildlife', ko: '야생동물' },
      { en: 'opponents', ko: '반대하는 사람들' },
      { en: 'luxury', ko: '사치' }
    ] },
  { id: 'AL-P5-02', level: 'AL', part: 5, no: 2, title_ko: 'AI로 지원자를 심사해도 될까요?',
    question: 'Should companies use artificial intelligence to screen job applications?',
    lines: [
      { en: 'In my view, companies may use artificial intelligence to screen applications, but only with strict oversight.', ko: '제 생각에 기업은 AI로 지원서를 심사할 수 있지만 철저한 감독 아래에서만 가능해요.' },
      { en: 'On the positive side, AI can save time when a company receives thousands of resumes.', ko: '긍정적인 면은 회사가 수천 장의 이력서를 받았을 때 AI가 시간을 절약해 준다는 거예요.' },
      { en: 'For instance, it can quickly check whether applicants have required skills or qualifications.', ko: '예를 들어 지원자가 필요한 기술이나 자격을 갖췄는지 빠르게 확인할 수 있어요.' },
      { en: 'This allows human recruiters to focus on interviews and deeper conversations.', ko: '그러면 채용 담당자는 면접과 더 깊은 대화에 집중할 수 있어요.' },
      { en: 'However, there is a serious risk of unfair bias.', ko: '하지만 불공정한 편향이라는 심각한 위험이 있어요.' },
      { en: 'If AI learns from past hiring data that favored one group, it may unfairly reject qualified candidates.', ko: 'AI가 특정 집단을 선호했던 과거 채용 데이터로 학습했다면 자격 있는 지원자를 부당하게 탈락시킬 수 있어요.' },
      { en: 'Moreover, automated systems can miss unusual experiences that do not match keywords.', ko: '게다가 자동 시스템은 키워드와 맞지 않는 특별한 경험을 놓칠 수 있어요.' },
      { en: 'Companies should therefore test the technology regularly and keep a human reviewer for final decisions.', ko: '따라서 기업은 기술을 정기적으로 점검하고 최종 결정에는 사람이 검토해야 해요.' },
      { en: 'In short, AI screening is a useful tool, but responsibility must remain with people.', ko: '요컨대 AI 심사는 유용한 도구지만 책임은 여전히 사람에게 있어야 해요.' }
    ],
    vocab: [
      { en: 'screen', ko: '심사하다, 걸러내다' },
      { en: 'oversight', ko: '감독, 관리' },
      { en: 'qualifications', ko: '자격 요건' },
      { en: 'recruiters', ko: '채용 담당자' },
      { en: 'bias', ko: '편향, 편견' },
      { en: 'qualified', ko: '자격을 갖춘' }
    ] },
  { id: 'AL-P5-03', level: 'AL', part: 5, no: 3, title_ko: '재택근무가 더 생산적인가요?',
    question: 'Is remote work better for productivity than working in an office?',
    lines: [
      { en: 'I believe remote work can improve productivity, but it depends heavily on the type of job and how teams are managed.', ko: '재택근무가 생산성을 높일 수 있지만 직무 종류와 팀 관리 방식에 크게 좌우된다고 생각해요.' },
      { en: 'Remote workers often benefit from fewer interruptions and more control over their schedules.', ko: '재택근무자는 방해가 적고 일정을 더 스스로 조절할 수 있다는 장점이 있어요.' },
      { en: 'For example, they can complete deep, focused tasks in the morning without a long commute or noisy office.', ko: '예를 들어 긴 출퇴근이나 시끄러운 사무실 없이 아침에 깊이 집중하는 업무를 끝낼 수 있어요.' },
      { en: 'Many employees also report feeling less stressed and more willing to stay with their company.', ko: '많은 직원은 스트레스가 줄고 회사에 더 오래 남고 싶다고 답하기도 해요.' },
      { en: 'On the other hand, certain tasks are harder from a distance.', ko: '반면 어떤 업무는 떨어져서 하기 더 어려워요.' },
      { en: 'Creative brainstorming, quick problem-solving, and training new staff are often smoother in person.', ko: '창의적인 아이디어 회의, 빠른 문제 해결, 신입 교육은 대면이 더 매끄러운 경우가 많아요.' },
      { en: 'In addition, remote workers may feel isolated if managers do not communicate regularly.', ko: '또한 관리자가 정기적으로 소통하지 않으면 재택근무자가 고립감을 느낄 수 있어요.' },
      { en: 'Therefore, the most effective approach is usually a hybrid model that combines flexible home days with planned office meetings.', ko: '따라서 가장 효과적인 방식은 유연한 재택 근무일과 계획된 대면 회의를 결합한 하이브리드 모델이에요.' },
      { en: 'In conclusion, remote work is not automatically more productive; success comes from clear goals and thoughtful management.', ko: '결론적으로 재택근무가 저절로 더 생산적인 것은 아니며, 분명한 목표와 세심한 관리에서 성과가 나와요.' }
    ],
    vocab: [
      { en: 'productivity', ko: '생산성' },
      { en: 'interruptions', ko: '방해, 중단' },
      { en: 'deep, focused tasks', ko: '깊은 집중이 필요한 업무' },
      { en: 'isolated', ko: '고립된' },
      { en: 'hybrid', ko: '혼합형의' },
      { en: 'thoughtful', ko: '세심한' }
    ] },
  { id: 'AL-P5-04', level: 'AL', part: 5, no: 4, title_ko: '단 음료에 세금을 매겨야 할까요?',
    question: 'Should governments place a tax on sugary drinks?',
    lines: [
      { en: 'I support a moderate tax on sugary drinks because it protects public health while still giving people a choice.', ko: '선택의 자유를 남겨 두면서도 국민 건강을 지킬 수 있어서 단 음료에 적정한 세금을 매기는 데 찬성해요.' },
      { en: 'First, excessive sugar consumption is closely linked to obesity and diabetes.', ko: '첫째, 과도한 당 섭취는 비만과 당뇨병과 밀접하게 관련돼 있어요.' },
      { en: 'For example, one soft drink can contain more than ten teaspoons of sugar, yet many consumers do not realize it.', ko: '예를 들어 탄산음료 한 캔에 설탕이 열 스푼 넘게 들기도 하지만 모르는 소비자가 많아요.' },
      { en: 'A higher price encourages people to choose water or less sweet options, and some may cut back over time.', ko: '가격이 높아지면 물이나 덜 단 음료를 고르게 되고 시간이 지나며 섭취를 줄이는 사람도 생겨요.' },
      { en: 'Second, the money from the tax can be used to fund nutrition education and sports programs.', ko: '둘째, 세금 수입은 영양 교육과 체육 프로그램을 지원하는 데 쓸 수 있어요.' },
      { en: 'Some critics argue that such taxes unfairly affect low-income families.', ko: '일부 비판론자는 이런 세금이 저소득 가정에 불공정하게 작용한다고 주장해요.' },
      { en: 'However, governments can use the revenue to support affordable healthy food and offer exemptions for basic drinks.', ko: '하지만 정부는 수입을 활용해 저렴한 건강식을 지원하고 기본 음료에는 예외를 둘 수 있어요.' },
      { en: 'In addition, clear labeling and public awareness campaigns should accompany the tax.', ko: '또한 세금과 함께 명확한 표시제와 대중 인식 개선 캠페인이 이루어져야 해요.' },
      { en: 'For these reasons, a carefully designed sugar tax is a reasonable measure that benefits society in the long term.', ko: '이런 이유로 신중하게 설계된 당세는 장기적으로 사회에 이익이 되는 합리적인 정책이에요.' }
    ],
    vocab: [
      { en: 'moderate', ko: '적정한, 온건한' },
      { en: 'excessive', ko: '과도한' },
      { en: 'obesity', ko: '비만' },
      { en: 'diabetes', ko: '당뇨병' },
      { en: 'cut back', ko: '줄이다' },
      { en: 'exemptions', ko: '예외, 면제' },
      { en: 'awareness campaigns', ko: '인식 개선 캠페인' }
    ] },
  { id: 'AL-P5-05', level: 'AL', part: 5, no: 5, title_ko: '관광은 지역 사회에 항상 좋은가요?',
    question: 'Is tourism always beneficial for local communities?',
    lines: [
      { en: 'I do not think tourism is always beneficial; its impact depends on how carefully it is managed.', ko: '관광이 항상 이로운 것은 아니며, 어떻게 신중하게 관리하느냐에 따라 영향이 달라진다고 생각해요.' },
      { en: 'On the positive side, tourism creates jobs in hotels, restaurants, and transportation.', ko: '긍정적인 면은 관광이 호텔, 식당, 교통 분야의 일자리를 만든다는 거예요.' },
      { en: 'For example, a coastal town can earn income from visitors who stay in family-run guesthouses and buy local crafts.', ko: '예를 들어 해안 마을은 가족이 운영하는 민박에 묵고 지역 공예품을 사는 방문객 덕분에 소득을 얻을 수 있어요.' },
      { en: 'This money can help small businesses and preserve traditional skills.', ko: '이 소득은 소규모 사업에 도움이 되고 전통 기술을 보존하는 데도 쓰여요.' },
      { en: 'However, too much tourism can damage communities.', ko: '하지만 관광객이 너무 많아지면 지역 사회가 훼손될 수 있어요.' },
      { en: 'Popular neighborhoods may suffer from rising rent, crowded streets, and noise, forcing long-time residents to move away.', ko: '인기 동네는 집세 상승, 붐비는 거리, 소음으로 고통받고 오래 살던 주민이 떠나야 할 수도 있어요.' },
      { en: 'Natural attractions can also be harmed if too many visitors ignore environmental rules.', ko: '많은 방문객이 환경 규칙을 무시하면 자연 명소도 훼손될 수 있어요.' },
      { en: 'To balance the benefits, cities should set visitor limits, invest in public transport, and involve local residents in planning.', ko: '혜택의 균형을 맞추려면 도시는 방문객 수를 제한하고 대중교통에 투자하며 지역 주민을 계획에 참여시켜야 해요.' },
      { en: 'In conclusion, tourism is a valuable opportunity, but it must be developed responsibly rather than without limits.', ko: '결론적으로 관광은 소중한 기회지만 한없이 늘리는 것이 아니라 책임 있게 발전시켜야 해요.' }
    ],
    vocab: [
      { en: 'beneficial', ko: '이로운, 유익한' },
      { en: 'guesthouses', ko: '민박, 게스트하우스' },
      { en: 'preserve', ko: '보존하다' },
      { en: 'residents', ko: '주민들' },
      { en: 'attractions', ko: '명소, 볼거리' },
      { en: 'responsibly', ko: '책임 있게' }
    ] },
  { id: 'AL-P5-06', level: 'AL', part: 5, no: 6, title_ko: '대학 교육은 무료여야 할까요?',
    question: 'Should university education be free for everyone?',
    lines: [
      { en: 'I believe university education should be free or heavily subsidized, but it should also be carefully planned.', ko: '대학 교육은 무료이거나 대폭 지원되어야 하지만 신중하게 계획되어야 한다고 생각해요.' },
      { en: 'First, education creates equal opportunities regardless of family income.', ko: '첫째, 교육은 가정 소득과 관계없이 평등한 기회를 만들어 줘요.' },
      { en: 'For example, talented students from low-income families often give up on college because of high tuition and living costs.', ko: '예를 들어 저소득 가정의 우수한 학생이 높은 등록금과 생활비 때문에 대학을 포기하는 경우가 많아요.' },
      { en: 'Making education affordable would allow them to develop their skills and contribute more to society.', ko: '교육비 부담을 낮추면 그들이 능력을 키워 사회에 더 많이 기여할 수 있어요.' },
      { en: 'Second, countries with well-educated workers tend to have stronger economies and more innovation.', ko: '둘째, 교육 수준이 높은 인재를 가진 나라는 경제가 더 강하고 혁신도 더 활발한 경향이 있어요.' },
      { en: 'However, free university costs taxpayers a large amount of money, so governments must decide which programs and fields to prioritize.', ko: '하지만 무상 대학은 납세자에게 큰 비용이 들기 때문에 정부는 어떤 과정과 분야를 우선할지 정해야 해요.' },
      { en: 'In addition, students should be encouraged to finish their studies and use their training productively.', ko: '또한 학생들이 학업을 마치고 배운 것을 생산적으로 활용하도록 장려해야 해요.' },
      { en: 'A reasonable approach could be free tuition for the first degree, combined with scholarships and part-time work options.', ko: '합리적인 방법은 첫 학위 등록금 무료에 장학금과 아르바이트 기회를 함께 제공하는 거예요.' },
      { en: 'For these reasons, I support public funding for higher education because its long-term social benefits outweigh the cost.', ko: '이런 이유로 장기적인 사회적 이익이 비용보다 크기 때문에 고등교육에 대한 공적 지원을 지지해요.' }
    ],
    vocab: [
      { en: 'subsidized', ko: '보조금이 지급되는' },
      { en: 'equal opportunities', ko: '평등한 기회' },
      { en: 'tuition', ko: '등록금' },
      { en: 'affordable', ko: '감당할 수 있는' },
      { en: 'prioritize', ko: '우선순위를 두다' },
      { en: 'outweigh', ko: '~보다 크다, 능가하다' }
    ] }
];
