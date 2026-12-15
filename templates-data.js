// 템플릿 데이터 — 말문에서 새로 쓴 연습용 세트 198개 (90개 + 추가 108개; 파트 2는 사진 문제라 18개 그대로)
// 다른 앱·책의 문장을 옮기지 않았습니다.
const TEMPLATE_SETS = [
  /* ================= Part 1 · 지문 읽기 ================= */
  // ---------- IM ----------
  { id: 'IM-P1-01', level: 'IM', part: 1, no: 1, title_ko: '지하철 주말 운행 안내',
    question: '초록 노선 주말 운행 변경 안내방송',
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
  { id: 'IM-P2-01', level: 'IM', part: 2, no: 1, title_ko: '노트북을 함께 보는 동료 넷', img: 'img/p1.jpg',
    lines: [
      { en: 'This picture was taken in an office.', ko: '이 사진은 사무실에서 찍은 것입니다.' },
      { en: 'Four people are gathered around a wooden table.', ko: '네 사람이 나무 테이블 주위에 모여 있습니다.' },
      { en: 'In the center, a man with glasses is sitting and typing on a laptop.', ko: '가운데에는 안경 쓴 남성이 앉아서 노트북으로 타자를 치고 있습니다.' },
      { en: 'Behind him, a man in a dark shirt is pointing at the screen.', ko: '그 뒤에서는 어두운 셔츠를 입은 남성이 화면을 가리키고 있습니다.' },
      { en: 'On the left, another man is standing and smiling.', ko: '왼쪽에는 다른 남성이 서서 웃고 있습니다.' },
      { en: 'On the right, a woman in a denim jacket is looking at the screen.', ko: '오른쪽에는 청재킷을 입은 여성이 화면을 보고 있습니다.' },
      { en: 'There is a big, colorful painting on the wall behind them.', ko: '그들 뒤 벽에는 알록달록한 큰 그림이 걸려 있습니다.' },
      { en: 'They look happy working together.', ko: '함께 일하며 즐거워 보입니다.' }
    ],
    vocab: [
      { en: 'gathered', ko: '모인' },
      { en: 'typing', ko: '타자를 치는' },
      { en: 'pointing at', ko: '~을 가리키는' },
      { en: 'denim jacket', ko: '청재킷' },
      { en: 'colorful', ko: '알록달록한' }
    ] },
  { id: 'IM-P2-02', level: 'IM', part: 2, no: 2, title_ko: '거리 꽃 노점에서 꽃을 고르는 손님', img: 'img/p2.jpg',
    lines: [
      { en: 'This picture was taken at a flower stand on a city street.', ko: '이 사진은 도시 거리의 꽃 노점에서 찍은 것입니다.' },
      { en: 'There are many buckets of flowers on the shelves.', ko: '선반 위에 꽃이 담긴 양동이가 많이 있습니다.' },
      { en: 'Red umbrellas are covering the stand.', ko: '빨간 파라솔이 노점을 덮고 있습니다.' },
      { en: 'In the middle, a woman is crouching down to look at the flowers.', ko: '가운데에서는 한 여성이 쪼그려 앉아 꽃을 보고 있습니다.' },
      { en: 'Next to her, a man in a dark jacket is standing.', ko: '그 옆에는 어두운 재킷을 입은 남성이 서 있습니다.' },
      { en: 'In the background, a white car is parked on the street.', ko: '뒤쪽 길가에는 흰색 차가 주차되어 있습니다.' },
      { en: 'It looks like a sunny and peaceful day.', ko: '화창하고 평화로운 날 같습니다.' }
    ],
    vocab: [
      { en: 'flower stand', ko: '꽃 노점' },
      { en: 'bucket', ko: '양동이' },
      { en: 'umbrella', ko: '파라솔, 우산' },
      { en: 'crouching down', ko: '쪼그려 앉은' },
      { en: 'parked', ko: '주차된' }
    ] },
  { id: 'IM-P2-03', level: 'IM', part: 2, no: 3, title_ko: '나무 테이블에서 노트북으로 일하는 사람들', img: 'img/p3.jpg',
    lines: [
      { en: 'This picture was taken in a cafe.', ko: '이 사진은 카페에서 찍은 것입니다.' },
      { en: 'Several people are working on laptops at a long wooden table.', ko: '여러 사람이 긴 나무 테이블에서 노트북으로 일하고 있습니다.' },
      { en: 'In the front, a man with headphones is typing on his laptop.', ko: '앞쪽에는 헤드폰을 쓴 남성이 노트북으로 타자를 치고 있습니다.' },
      { en: 'On the right, a man in a gray T-shirt is looking at his screen.', ko: '오른쪽에는 회색 티셔츠를 입은 남성이 화면을 보고 있습니다.' },
      { en: 'At the back, another man is also using a laptop.', ko: '뒤쪽에는 또 다른 남성도 노트북을 쓰고 있습니다.' },
      { en: 'There are glasses of water and a small plant on the table.', ko: '테이블 위에는 물컵과 작은 화분이 있습니다.' },
      { en: 'Everyone looks busy and focused.', ko: '모두 바쁘고 집중한 모습입니다.' }
    ],
    vocab: [
      { en: 'wooden', ko: '나무로 된' },
      { en: 'headphones', ko: '헤드폰' },
      { en: 'gray', ko: '회색의' },
      { en: 'plant', ko: '화분, 식물' },
      { en: 'focused', ko: '집중한' }
    ] },
  { id: 'IM-P2-04', level: 'IM', part: 2, no: 4, title_ko: '길거리 노점에서 음식을 만드는 여성', img: 'img/p4.jpg',
    lines: [
      { en: 'This picture was taken at a street food stall.', ko: '이 사진은 길거리 음식 노점에서 찍은 것입니다.' },
      { en: 'The first thing I see is a woman cooking food.', ko: '가장 먼저 눈에 띄는 것은 음식을 만드는 여성입니다.' },
      { en: 'She is wearing a green sweater.', ko: '그녀는 초록색 스웨터를 입고 있습니다.' },
      { en: 'She is cooking food on a hot grill.', ko: '뜨거운 그릴 위에서 음식을 익히고 있습니다.' },
      { en: 'In front of her, there are many kinds of food on sticks.', ko: '그녀 앞에는 꼬치에 꽂힌 여러 음식이 있습니다.' },
      { en: 'A lot of steam is coming from the grill.', ko: '그릴에서 김이 많이 나고 있습니다.' },
      { en: 'The food looks delicious.', ko: '음식이 맛있어 보입니다.' }
    ],
    vocab: [
      { en: 'food stall', ko: '음식 노점' },
      { en: 'grill', ko: '그릴, 철판' },
      { en: 'on sticks', ko: '꼬치에 꽂힌' },
      { en: 'steam', ko: '김, 수증기' },
      { en: 'delicious', ko: '맛있는' }
    ] },
  { id: 'IM-P2-05', level: 'IM', part: 2, no: 5, title_ko: '카페에서 대화하는 나이 든 남녀', img: 'img/p5.jpg',
    lines: [
      { en: 'This picture was taken in a cafe.', ko: '이 사진은 카페에서 찍은 것입니다.' },
      { en: 'An older man and woman are sitting at a wooden table.', ko: '나이 든 남성과 여성이 나무 테이블에 앉아 있습니다.' },
      { en: 'The woman has short red hair, and she is smiling.', ko: '여성은 짧은 빨간 머리이고 웃고 있습니다.' },
      { en: 'The man is wearing a dark vest over a striped shirt.', ko: '남성은 줄무늬 셔츠 위에 어두운 조끼를 입고 있습니다.' },
      { en: 'There is a small vase with a flower on the table.', ko: '테이블 위에는 꽃이 꽂힌 작은 꽃병이 있습니다.' },
      { en: 'In the background, another woman is sitting by the window.', ko: '뒤쪽에는 다른 여성이 창가에 앉아 있습니다.' },
      { en: 'They seem to be having a pleasant conversation.', ko: '즐겁게 대화하는 것 같습니다.' }
    ],
    vocab: [
      { en: 'older', ko: '나이 든' },
      { en: 'vest', ko: '조끼' },
      { en: 'striped', ko: '줄무늬의' },
      { en: 'vase', ko: '꽃병' },
      { en: 'pleasant', ko: '즐거운' }
    ] },
  { id: 'IM-P2-06', level: 'IM', part: 2, no: 6, title_ko: '기찻길 옆 시장을 걷는 사람들', img: 'img/p6.jpg',
    lines: [
      { en: 'This picture was taken at a market next to train tracks.', ko: '이 사진은 기찻길 옆 시장에서 찍은 것입니다.' },
      { en: 'There are many shops on both sides of the tracks.', ko: '선로 양쪽에 가게가 많이 있습니다.' },
      { en: 'Many people are walking along the tracks.', ko: '많은 사람이 선로를 따라 걷고 있습니다.' },
      { en: 'On the left, fruits and vegetables are displayed close to the rail.', ko: '왼쪽에는 과일과 채소가 선로 가까이에 진열되어 있습니다.' },
      { en: 'On the right, an older man in a purple shirt is standing.', ko: '오른쪽에는 보라색 셔츠를 입은 나이 든 남성이 서 있습니다.' },
      { en: 'Above the shops, there are many power lines.', ko: '가게들 위로 전선이 많이 있습니다.' },
      { en: 'The market looks busy and interesting.', ko: '시장이 붐비고 흥미로워 보입니다.' }
    ],
    vocab: [
      { en: 'train tracks', ko: '기찻길' },
      { en: 'both sides', ko: '양쪽' },
      { en: 'displayed', ko: '진열된' },
      { en: 'power lines', ko: '전선' },
      { en: 'busy', ko: '붐비는' }
    ] },
  // ---------- IH (p7~p12) ----------
  { id: 'IH-P2-01', level: 'IH', part: 2, no: 1, title_ko: '조명이 많은 사무실에서 대화하는 세 남성', img: 'img/p7.jpg',
    lines: [
      { en: 'This picture was taken in a large open office.', ko: '이 사진은 넓게 트인 사무실에서 찍은 것입니다.' },
      { en: 'The first thing I notice is three men having a discussion near a desk.', ko: '가장 먼저 눈에 띄는 것은 책상 근처에서 이야기를 나누는 세 남성입니다.' },
      { en: 'One man in a blue shirt is sitting with his hands together and listening carefully.', ko: '파란 셔츠를 입은 남성은 두 손을 모으고 앉아 주의 깊게 듣고 있습니다.' },
      { en: 'Another man is sitting on a black office chair with his back to the camera.', ko: '다른 남성은 검은 사무용 의자에 앉아 카메라를 등지고 있습니다.' },
      { en: 'On the left side, there is a long wooden desk with a monitor, a laptop, and a keyboard.', ko: '왼쪽에는 모니터와 노트북, 키보드가 놓인 긴 나무 책상이 있습니다.' },
      { en: 'In the background, I can see more people working and lots of lights hanging from the ceiling.', ko: '뒤쪽에는 일하는 사람들이 더 보이고 천장에 조명이 많이 매달려 있습니다.' },
      { en: 'It seems like they are having a casual meeting in a relaxed atmosphere.', ko: '편안한 분위기에서 가볍게 회의를 하는 것 같습니다.' }
    ],
    vocab: [
      { en: 'open office', ko: '트인 사무실' },
      { en: 'discussion', ko: '논의' },
      { en: 'with his back to', ko: '~을 등진' },
      { en: 'hanging from the ceiling', ko: '천장에 매달린' },
      { en: 'casual', ko: '격식 없는' },
      { en: 'atmosphere', ko: '분위기' }
    ] },
  { id: 'IH-P2-02', level: 'IH', part: 2, no: 2, title_ko: '야외 장터 흰 천막을 구경하는 사람들', img: 'img/p8.jpg',
    lines: [
      { en: 'This picture was taken at an outdoor art market.', ko: '이 사진은 야외 예술 장터에서 찍은 것입니다.' },
      { en: 'There are two white tents with art and crafts on display.', ko: '미술품과 공예품이 진열된 흰 천막 두 개가 있습니다.' },
      { en: 'The tent on the left is selling paintings and photos.', ko: '왼쪽 천막에서는 그림과 사진을 팔고 있습니다.' },
      { en: 'The tent on the right is full of colorful decorations hanging on the walls.', ko: '오른쪽 천막은 벽에 걸린 알록달록한 장식품으로 가득합니다.' },
      { en: 'A woman with blond hair in a white jacket is looking closely at the items.', ko: '흰 재킷을 입은 금발 여성이 물건들을 자세히 보고 있습니다.' },
      { en: 'Next to her, another person in dark clothes is also browsing.', ko: '그 옆에서는 어두운 옷을 입은 다른 사람도 구경하고 있습니다.' },
      { en: 'Behind the tents, there are tall green trees, so it looks like a nice place to spend a weekend.', ko: '천막 뒤로는 키 큰 초록 나무들이 있어서 주말을 보내기 좋은 곳 같습니다.' }
    ],
    vocab: [
      { en: 'crafts', ko: '공예품' },
      { en: 'on display', ko: '진열된' },
      { en: 'decorations', ko: '장식품' },
      { en: 'browsing', ko: '둘러보는' },
      { en: 'blond', ko: '금발의' }
    ] },
  { id: 'IH-P2-03', level: 'IH', part: 2, no: 3, title_ko: '커피를 들고 이야기하는 여성 셋', img: 'img/p9.jpg',
    lines: [
      { en: 'This picture was taken at a cafe or a food court.', ko: '이 사진은 카페나 푸드코트에서 찍은 것입니다.' },
      { en: 'Three young women are sitting at a table and talking to each other.', ko: '젊은 여성 세 명이 테이블에 앉아 서로 이야기하고 있습니다.' },
      { en: 'The woman in the middle is wearing glasses and a pink jacket.', ko: '가운데 여성은 안경을 쓰고 분홍색 재킷을 입고 있습니다.' },
      { en: 'She is holding a paper coffee cup and smiling at her friend.', ko: '그녀는 종이 커피컵을 들고 친구를 보며 웃고 있습니다.' },
      { en: 'On the left, a woman with short dark hair is listening with a cup in her hands.', ko: '왼쪽에서는 짧은 검은 머리 여성이 컵을 손에 들고 듣고 있습니다.' },
      { en: 'On the right, a woman with long blond hair in a beige sweater is speaking.', ko: '오른쪽에서는 베이지색 스웨터를 입은 긴 금발 여성이 말하고 있습니다.' },
      { en: 'In the background, there are green chairs and empty tables, so it seems like a quiet time of day.', ko: '뒤쪽에는 초록 의자와 빈 테이블이 있어서 한가한 시간대 같습니다.' }
    ],
    vocab: [
      { en: 'food court', ko: '푸드코트' },
      { en: 'paper cup', ko: '종이컵' },
      { en: 'beige', ko: '베이지색의' },
      { en: 'blond', ko: '금발의' },
      { en: 'quiet', ko: '한가한, 조용한' }
    ] },
  { id: 'IH-P2-04', level: 'IH', part: 2, no: 4, title_ko: '조명이 매달린 붐비는 카페 계산대', img: 'img/p10.jpg',
    lines: [
      { en: 'This picture was taken inside a busy cafe.', ko: '이 사진은 붐비는 카페 안에서 찍은 것입니다.' },
      { en: 'What stands out most is the large lamps hanging from the ceiling.', ko: '가장 눈에 띄는 것은 천장에 매달린 커다란 조명들입니다.' },
      { en: 'Several customers are standing in line at the counter to order.', ko: '손님 여러 명이 주문하려고 계산대 앞에 줄 서 있습니다.' },
      { en: 'Behind the counter, staff members are busy preparing drinks.', ko: '계산대 뒤에서는 직원들이 음료를 만드느라 바쁩니다.' },
      { en: 'In the front, some people are sitting at wooden tables and chatting.', ko: '앞쪽에서는 몇몇 사람이 나무 테이블에 앉아 이야기하고 있습니다.' },
      { en: 'The walls are white, and there are shelves with bottles behind the counter.', ko: '벽은 하얗고 계산대 뒤에는 병이 놓인 선반이 있습니다.' },
      { en: 'The cafe seems very popular at this time of day.', ko: '이 시간대에 인기가 많은 카페 같습니다.' }
    ],
    vocab: [
      { en: 'stand out', ko: '눈에 띄다' },
      { en: 'standing in line', ko: '줄 서 있는' },
      { en: 'counter', ko: '계산대' },
      { en: 'staff members', ko: '직원들' },
      { en: 'popular', ko: '인기 있는' }
    ] },
  { id: 'IH-P2-05', level: 'IH', part: 2, no: 5, title_ko: '초록 조명과 높은 선반이 있는 북적이는 카페', img: 'img/p11.jpg',
    lines: [
      { en: 'This picture was taken at a crowded cafe.', ko: '이 사진은 북적이는 카페에서 찍은 것입니다.' },
      { en: 'The cafe has tall metal shelves and green lamps hanging from the ceiling.', ko: '카페에는 높은 철제 선반과 천장에 매달린 초록색 조명이 있습니다.' },
      { en: 'In the front, a woman with her back to the camera is sitting at a table.', ko: '앞쪽에는 카메라를 등진 여성이 테이블에 앉아 있습니다.' },
      { en: 'Near the middle, a man wearing a cap and a backpack is standing.', ko: '가운데쯤에는 모자를 쓰고 배낭을 멘 남성이 서 있습니다.' },
      { en: 'On the right, a few people are sitting close together and having a conversation.', ko: '오른쪽에는 몇 사람이 가까이 붙어 앉아 대화를 나누고 있습니다.' },
      { en: 'The shelves in the background are filled with plants and small items.', ko: '뒤쪽 선반은 식물과 작은 물건으로 채워져 있습니다.' },
      { en: 'Overall, the place looks lively and stylish.', ko: '전체적으로 활기차고 세련된 곳으로 보입니다.' }
    ],
    vocab: [
      { en: 'crowded', ko: '붐비는' },
      { en: 'metal shelves', ko: '철제 선반' },
      { en: 'backpack', ko: '배낭' },
      { en: 'lively', ko: '활기찬' },
      { en: 'stylish', ko: '세련된' }
    ] },
  { id: 'IH-P2-06', level: 'IH', part: 2, no: 6, title_ko: '넓은 잔디밭에서 피크닉하는 사람들', img: 'img/p12.jpg',
    lines: [
      { en: 'This picture was taken in a large park.', ko: '이 사진은 넓은 공원에서 찍은 것입니다.' },
      { en: 'Many people are relaxing on the grass in small groups.', ko: '많은 사람이 작은 무리를 지어 잔디 위에서 쉬고 있습니다.' },
      { en: 'Some of them are sitting on picnic blankets and talking.', ko: '몇몇은 돗자리에 앉아 이야기하고 있습니다.' },
      { en: 'In the front, a small group is sitting together on the grass.', ko: '앞쪽에는 몇 사람이 잔디 위에 모여 앉아 있습니다.' },
      { en: 'In the middle of the field, there is a bicycle on the grass.', ko: '잔디밭 가운데에는 자전거 한 대가 있습니다.' },
      { en: 'In the background, there are tall trees and a building, and the sky is cloudy.', ko: '뒤쪽에는 키 큰 나무들과 건물이 있고 하늘은 흐립니다.' },
      { en: 'Even though it is cloudy, people seem to be enjoying a peaceful afternoon.', ko: '흐리지만 사람들은 평화로운 오후를 즐기는 것 같습니다.' }
    ],
    vocab: [
      { en: 'relaxing', ko: '쉬는' },
      { en: 'picnic blanket', ko: '돗자리' },
      { en: 'field', ko: '잔디밭, 들판' },
      { en: 'cloudy', ko: '흐린' },
      { en: 'peaceful', ko: '평화로운' }
    ] },
  // ---------- AL (p13~p18) ----------
  { id: 'AL-P2-01', level: 'AL', part: 2, no: 1, title_ko: '숲속 잔디밭에서 공을 향해 뛰어오르는 아이들', img: 'img/p13.jpg',
    lines: [
      { en: 'This photograph captures a joyful moment in a misty forest.', ko: '이 사진은 안개 낀 숲속의 즐거운 순간을 담고 있습니다.' },
      { en: 'Four children are playing on a bright green lawn surrounded by tall trees.', ko: '키 큰 나무에 둘러싸인 밝은 초록 잔디에서 아이 넷이 놀고 있습니다.' },
      { en: 'The most eye-catching part is a ball flying high above them.', ko: '가장 눈길을 끄는 것은 아이들 위로 높이 날아오른 공입니다.' },
      { en: 'A boy in a green shirt is jumping with both arms stretched up, trying to reach it.', ko: '초록 셔츠를 입은 남자아이는 공에 닿으려고 두 팔을 쭉 뻗은 채 뛰어오르고 있습니다.' },
      { en: 'On the right, another boy in a blue shirt is leaping into the air as well.', ko: '오른쪽에서는 파란 셔츠를 입은 다른 남자아이도 공중으로 뛰어오르고 있습니다.' },
      { en: 'In the background, rows of trees fade into the fog, which creates a dreamy atmosphere.', ko: '뒤쪽에는 줄지어 선 나무들이 안개 속으로 흐려져 몽환적인 분위기를 만듭니다.' },
      { en: 'Overall, the scene is full of energy and reminds me of carefree childhood days.', ko: '전체적으로 활기가 넘치고 걱정 없던 어린 시절을 떠올리게 합니다.' }
    ],
    vocab: [
      { en: 'captures', ko: '담아내다' },
      { en: 'misty', ko: '안개 낀' },
      { en: 'stretched up', ko: '위로 뻗은' },
      { en: 'leaping', ko: '뛰어오르는' },
      { en: 'dreamy', ko: '몽환적인' },
      { en: 'carefree', ko: '걱정 없는' }
    ] },
  { id: 'AL-P2-02', level: 'AL', part: 2, no: 2, title_ko: '나무 그늘이 드리운 공원 산책로', img: 'img/p14.jpg',
    lines: [
      { en: 'This photograph was taken in a spacious park on a sunny day.', ko: '이 사진은 화창한 날 넓은 공원에서 찍은 것입니다.' },
      { en: 'Large, leafy trees cast deep shadows across the neatly trimmed lawn.', ko: '잎이 무성한 큰 나무들이 잘 다듬어진 잔디 위로 짙은 그늘을 드리우고 있습니다.' },
      { en: 'In the foreground, a person is sitting alone on the grass, enjoying the shade.', ko: '앞쪽에는 한 사람이 혼자 잔디에 앉아 그늘을 즐기고 있습니다.' },
      { en: 'A paved path curves through the middle of the park.', ko: '포장된 산책로가 공원 가운데를 굽이져 지나갑니다.' },
      { en: 'Along the path, several people are walking, some of them in pairs.', ko: '산책로를 따라 여러 사람이 걷고 있고, 일부는 둘씩 짝지어 걷고 있습니다.' },
      { en: 'Further back, more trees and a few flower beds fill the scene.', ko: '더 뒤쪽에는 나무들과 화단 몇 곳이 펼쳐져 있습니다.' },
      { en: 'The whole place feels calm and inviting, like a perfect spot for an afternoon walk.', ko: '전체적으로 차분하고 아늑해서 오후 산책에 딱 좋은 장소 같습니다.' }
    ],
    vocab: [
      { en: 'spacious', ko: '넓은' },
      { en: 'leafy', ko: '잎이 무성한' },
      { en: 'cast shadows', ko: '그늘을 드리우다' },
      { en: 'paved path', ko: '포장된 길' },
      { en: 'flower beds', ko: '화단' },
      { en: 'inviting', ko: '마음을 끄는' }
    ] },
  { id: 'AL-P2-03', level: 'AL', part: 2, no: 3, title_ko: '잔디에 둥글게 모여 앉은 젊은이들', img: 'img/p15.jpg',
    lines: [
      { en: 'This photograph was taken on a lawn in a city park.', ko: '이 사진은 도시 공원 잔디밭에서 찍은 것입니다.' },
      { en: 'About fifteen young people are sitting in a large circle on the grass.', ko: '열다섯 명쯤 되는 젊은이들이 잔디 위에 크게 둥글게 앉아 있습니다.' },
      { en: 'Most of them are facing the center of the circle.', ko: '대부분 원 가운데를 바라보고 있습니다.' },
      { en: 'They appear to be listening to someone, perhaps a group leader or a teacher.', ko: '누군가, 아마 모임 리더나 선생님의 말을 듣고 있는 것 같습니다.' },
      { en: 'A few bags have been placed on the grass next to them.', ko: '그들 옆 잔디에는 가방 몇 개가 놓여 있습니다.' },
      { en: 'Behind the group, there is a large tree, and people are walking along a path in the distance.', ko: '무리 뒤에는 큰 나무가 있고 멀리 산책로를 따라 사람들이 걷고 있습니다.' },
      { en: 'It looks like a class or a club meeting being held outdoors on a pleasant day.', ko: '날씨 좋은 날 야외에서 열린 수업이나 동아리 모임 같습니다.' }
    ],
    vocab: [
      { en: 'in a circle', ko: '둥글게' },
      { en: 'facing', ko: '~을 향한' },
      { en: 'perhaps', ko: '아마도' },
      { en: 'in the distance', ko: '멀리' },
      { en: 'held outdoors', ko: '야외에서 열린' }
    ] },
  { id: 'AL-P2-04', level: 'AL', part: 2, no: 4, title_ko: '햇살이 쏟아지는 공항 통로의 여행객들', img: 'img/p16.jpg',
    lines: [
      { en: 'This photograph was taken in a long corridor at an airport terminal.', ko: '이 사진은 공항 터미널의 긴 통로에서 찍은 것입니다.' },
      { en: 'The most striking feature is the bright sunlight streaming through the tall glass windows.', ko: '가장 인상적인 것은 높은 유리창으로 쏟아져 들어오는 밝은 햇빛입니다.' },
      { en: 'The light creates long shadows that stretch across the shiny floor.', ko: '빛이 반짝이는 바닥 위로 긴 그림자를 만들어 냅니다.' },
      { en: 'Several travelers are walking down the corridor with their suitcases.', ko: '여행객 여러 명이 여행 가방을 끌고 통로를 걸어가고 있습니다.' },
      { en: 'On the right, a man in dark clothes is walking with his luggage.', ko: '오른쪽에서는 어두운 옷을 입은 남성이 짐을 끌고 걷고 있습니다.' },
      { en: 'The corridor seems to go on and on, which gives the picture a strong sense of depth.', ko: '통로가 끝없이 이어지는 듯해 사진에 깊이감이 느껴집니다.' },
      { en: 'It feels like the start of a journey, both exciting and a little quiet.', ko: '설레면서도 조금은 고요한, 여행의 시작 같은 느낌입니다.' }
    ],
    vocab: [
      { en: 'corridor', ko: '통로' },
      { en: 'striking', ko: '인상적인' },
      { en: 'streaming', ko: '쏟아져 들어오는' },
      { en: 'stretch across', ko: '가로질러 뻗다' },
      { en: 'sense of depth', ko: '깊이감' }
    ] },
  { id: 'AL-P2-05', level: 'AL', part: 2, no: 5, title_ko: '공항 체크인 카운터 앞에 줄 선 승객들', img: 'img/p17.jpg',
    lines: [
      { en: 'This photograph was taken in the check-in area of a busy airport.', ko: '이 사진은 붐비는 공항의 체크인 구역에서 찍은 것입니다.' },
      { en: 'Dozens of passengers are lined up in front of the check-in counters.', ko: '수십 명의 승객이 체크인 카운터 앞에 줄 서 있습니다.' },
      { en: 'Many of them are standing next to luggage carts loaded with suitcases.', ko: '많은 사람이 여행 가방을 실은 카트 옆에 서 있습니다.' },
      { en: 'Above the counters, signs with yellow letters show directions to different areas.', ko: '카운터 위에는 노란 글씨 표지판이 여러 구역으로 가는 방향을 알려 줍니다.' },
      { en: 'The ceiling is covered with long wooden panels, which make the space look warm and modern.', ko: '천장은 긴 나무 패널로 덮여 있어 공간이 따뜻하고 현대적으로 보입니다.' },
      { en: 'The floor is so shiny that it reflects the lights and the people.', ko: '바닥이 반짝여서 조명과 사람들이 비칩니다.' },
      { en: 'It might be a busy travel season, so these passengers will probably have to wait a while.', ko: '여행 성수기인 것 같아서 이 승객들은 아마 한참 기다려야 할 것 같습니다.' }
    ],
    vocab: [
      { en: 'check-in area', ko: '체크인 구역' },
      { en: 'lined up', ko: '줄 선' },
      { en: 'luggage carts', ko: '수하물 카트' },
      { en: 'panels', ko: '패널' },
      { en: 'reflects', ko: '비추다' },
      { en: 'travel season', ko: '여행 성수기' }
    ] },
  { id: 'AL-P2-06', level: 'AL', part: 2, no: 6, title_ko: '공항 창밖 비행기 쪽으로 걷는 두 사람', img: 'img/p18.jpg',
    lines: [
      { en: 'This photograph was taken inside an airport terminal with huge glass windows.', ko: '이 사진은 커다란 유리창이 있는 공항 터미널 안에서 찍은 것입니다.' },
      { en: 'A man and a woman are walking side by side, away from the camera.', ko: '남성과 여성이 카메라 반대쪽으로 나란히 걸어가고 있습니다.' },
      { en: 'The man is wearing a cap and shorts, and he is carrying a backpack.', ko: '남성은 모자를 쓰고 반바지를 입었으며 배낭을 메고 있습니다.' },
      { en: 'The woman has long brown hair and a bag over her shoulder.', ko: '여성은 긴 갈색 머리에 가방을 어깨에 메고 있습니다.' },
      { en: 'Through the windows, several airplanes with blue tails can be seen outside.', ko: '창밖으로 꼬리가 파란 비행기 여러 대가 보입니다.' },
      { en: 'The floor is bright and clean, and it reflects the light coming through the glass.', ko: '바닥은 밝고 깨끗해서 유리로 들어오는 빛이 반사됩니다.' },
      { en: 'They might be a couple heading to their gate, about to start a long-awaited trip.', ko: '탑승구로 향하는, 오래 기다린 여행을 막 시작하려는 커플일지도 모릅니다.' }
    ],
    vocab: [
      { en: 'side by side', ko: '나란히' },
      { en: 'away from', ko: '~에서 멀어지는' },
      { en: 'shorts', ko: '반바지' },
      { en: 'heading to', ko: '~로 향하는' },
      { en: 'long-awaited', ko: '오래 기다린' }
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
    ] },

  /* ================= 추가 세트 108개 (Part 1·3·4·5 × IM·IH·AL × no 7~15) ================= */
  { id: "IM-P1-07", level: "IM", part: 1, no: 7, title_ko: "아파트 승강기 점검 안내",
    question: "아파트 승강기 정기 점검 안내방송",
    lines: [
      { en: "Good morning, residents of Harmony Apartments.", ko: "하모니 아파트 주민 여러분, 안녕하세요." },
      { en: "This Thursday, the elevators in Building A will be checked from nine to eleven in the morning.", ko: "이번 주 목요일 오전 9시부터 11시까지 A동 승강기를 점검합니다." },
      { en: "During the check, please use the stairs or the elevator in Building B.", ko: "점검 시간에는 계단이나 B동 승강기를 이용해 주세요." },
      { en: "The elevator will be back to normal after eleven.", ko: "11시가 지나면 승강기가 정상적으로 운행됩니다." },
      { en: "Thank you for your understanding.", ko: "이해해 주셔서 감사합니다." }
    ],
    vocab: [
      { en: "elevator", ko: "승강기" },
      { en: "check", ko: "점검하다" },
      { en: "stairs", ko: "계단" },
      { en: "normal", ko: "정상적인" },
      { en: "understanding", ko: "이해, 양해" }
    ] },
  { id: "IM-P1-08", level: "IM", part: 1, no: 8, title_ko: "골목 빵집 아침 세일",
    question: "골목 빵집 아침 빵 할인 광고",
    lines: [
      { en: "Good morning, bread lovers!", ko: "빵을 좋아하는 분들, 안녕하세요!" },
      { en: "Sunny Bakery is having an early morning sale this week.", ko: "써니 베이커리가 이번 주 아침 할인 행사를 합니다." },
      { en: "Between seven and nine, all bread is twenty percent off.", ko: "7시부터 9시까지 모든 빵을 20퍼센트 할인해요." },
      { en: "We also give you a free cup of coffee when you buy three breads.", ko: "빵 세 개를 사시면 커피 한 잔을 무료로 드려요." },
      { en: "Come early, because warm bread sells fast.", ko: "따뜻한 빵은 빨리 팔리니 일찍 와 주세요." },
      { en: "Sunny Bakery is next to the green park.", ko: "써니 베이커리는 녹지 공원 옆에 있어요." }
    ],
    vocab: [
      { en: "bakery", ko: "빵집" },
      { en: "early morning", ko: "이른 아침" },
      { en: "percent off", ko: "퍼센트 할인" },
      { en: "free", ko: "무료의" },
      { en: "sell fast", ko: "빨리 팔리다" }
    ] },
  { id: "IM-P1-09", level: "IM", part: 1, no: 9, title_ko: "어린이 동화 읽기 모임",
    question: "동화 읽어 주기 행사 안내방송",
    lines: [
      { en: "Hello, families!", ko: "가족 여러분, 안녕하세요!" },
      { en: "Every Saturday at ten, our community room has a story hour for children.", ko: "매주 토요일 10시에 우리 커뮤니티실에서 아이들을 위한 동화 읽기 시간이 있어요." },
      { en: "A teacher reads two short stories and shows pictures.", ko: "선생님이 짧은 이야기 두 개를 읽어 주고 그림도 보여 줘요." },
      { en: "After the stories, children can draw their favorite characters.", ko: "이야기가 끝나면 아이들이 좋아하는 주인공을 그려 볼 수 있어요." },
      { en: "Parents can wait outside with free tea.", ko: "부모님은 바깥에서 무료 차를 드시며 기다리실 수 있어요." },
      { en: "Please arrive ten minutes early.", ko: "10분 일찍 도착해 주세요." }
    ],
    vocab: [
      { en: "story hour", ko: "동화 읽기 시간" },
      { en: "community room", ko: "커뮤니티실, 주민 공간" },
      { en: "character", ko: "주인공, 등장인물" },
      { en: "draw", ko: "그리다" },
      { en: "arrive", ko: "도착하다" }
    ] },
  { id: "IM-P1-10", level: "IM", part: 1, no: 10, title_ko: "지하 주차장 청소 안내",
    question: "아파트 지하 주차장 청소 안내방송",
    lines: [
      { en: "Attention, drivers.", ko: "운전하시는 주민 여러분, 안내 말씀 드립니다." },
      { en: "Our underground parking lot will be cleaned on Tuesday.", ko: "지하 주차장은 화요일에 청소합니다." },
      { en: "All cars must be moved out by eight in the morning.", ko: "모든 차량은 오전 8시까지 밖으로 이동해 주세요." },
      { en: "You can park in the outdoor lot behind Building C for free.", ko: "C동 뒤 야외 주차장에 무료로 주차하실 수 있어요." },
      { en: "The garage opens again at five in the afternoon.", ko: "주차장은 오후 5시에 다시 문을 엽니다." },
      { en: "We are sorry for the trouble.", ko: "불편을 드려 죄송합니다." }
    ],
    vocab: [
      { en: "underground", ko: "지하의" },
      { en: "parking lot", ko: "주차장" },
      { en: "move out", ko: "밖으로 옮기다" },
      { en: "outdoor", ko: "야외의" },
      { en: "garage", ko: "차고, 주차장" }
    ] },
  { id: "IM-P1-11", level: "IM", part: 1, no: 11, title_ko: "공원 분수대 시설 점검",
    question: "시민 공원 분수대 점검 안내방송",
    lines: [
      { en: "Hello, park visitors.", ko: "공원을 찾아 주신 분들, 안녕하세요." },
      { en: "The big fountain near the main gate needs repair.", ko: "정문 근처 큰 분수대를 수리해야 합니다." },
      { en: "It will be turned off from Monday to Wednesday.", ko: "월요일부터 수요일까지 분수대를 끕니다." },
      { en: "The small fountain by the playground is still open.", ko: "놀이터 옆 작은 분수대는 계속 운영해요." },
      { en: "We plan to turn it on again next Thursday morning.", ko: "다음 주 목요일 아침에 다시 켤 예정이에요." },
      { en: "Please watch children near the water.", ko: "물가 근처에서는 아이들을 잘 봐 주세요." }
    ],
    vocab: [
      { en: "fountain", ko: "분수대" },
      { en: "repair", ko: "수리, 수리하다" },
      { en: "turn off", ko: "끄다" },
      { en: "playground", ko: "놀이터" },
      { en: "watch", ko: "지켜보다, 돌보다" }
    ] },
  { id: "IM-P1-12", level: "IM", part: 1, no: 12, title_ko: "휴대폰 수리점 신규 개점",
    question: "휴대폰 수리점 개점 할인 라디오 광고",
    lines: [
      { en: "Has your phone screen cracked?", ko: "휴대폰 화면이 깨지셨나요?" },
      { en: "Quick Fix Phone Shop is now open on Spring Street.", ko: "퀵픽스 휴대폰 가게가 스프링가에 새로 문을 열었어요." },
      { en: "This week, screen repairs are ten dollars cheaper.", ko: "이번 주에는 화면 수리비가 10달러 할인돼요." },
      { en: "We also replace batteries in thirty minutes.", ko: "배터리 교체도 30분 만에 해 드려요." },
      { en: "Bring your phone before Sunday and get a free case.", ko: "일요일 전에 오시면 케이스를 무료로 드려요." },
      { en: "Quick Fix is open every day from ten to seven.", ko: "퀵픽스는 매일 10시부터 7시까지 열어요." }
    ],
    vocab: [
      { en: "screen", ko: "화면, 스크린" },
      { en: "cracked", ko: "금이 간, 깨진" },
      { en: "repair", ko: "수리" },
      { en: "replace", ko: "교체하다" },
      { en: "battery", ko: "배터리" }
    ] },
  { id: "IM-P1-13", level: "IM", part: 1, no: 13, title_ko: "주말 어린이 축구 교실",
    question: "어린이 축구 교실 신청 안내방송",
    lines: [
      { en: "Hello, parents.", ko: "학부모님, 안녕하세요." },
      { en: "The city sports center is starting a soccer class for children.", ko: "시립 체육센터에서 어린이 축구 교실을 시작합니다." },
      { en: "It is every Sunday at nine in the morning.", ko: "매주 일요일 오전 9시에 열려요." },
      { en: "The class is for children from six to nine years old.", ko: "6살부터 9살까지 아이들이 참여할 수 있어요." },
      { en: "The fee is thirty dollars for one month.", ko: "한 달 수강료는 30달러예요." },
      { en: "Sign up at the front desk before Friday.", ko: "금요일 전까지 안내 데스크에서 신청해 주세요." }
    ],
    vocab: [
      { en: "sports center", ko: "체육센터" },
      { en: "soccer", ko: "축구" },
      { en: "fee", ko: "요금, 수강료" },
      { en: "sign up", ko: "신청하다, 등록하다" },
      { en: "front desk", ko: "안내 데스크" }
    ] },
  { id: "IM-P1-14", level: "IM", part: 1, no: 14, title_ko: "우체국 임시 운영 시간",
    question: "동네 우체국 임시 운영 시간 안내방송",
    lines: [
      { en: "Hello, this is Maple Post Office.", ko: "안녕하세요, 메이플 우체국입니다." },
      { en: "We are moving to a new building this weekend.", ko: "이번 주말에 새 건물로 이사를 갑니다." },
      { en: "On Friday, we will close at two in the afternoon.", ko: "금요일에는 오후 2시에 문을 닫아요." },
      { en: "On Monday, the new office opens at nine.", ko: "월요일에는 새 사무실이 9시에 문을 열어요." },
      { en: "The new office is across from the police station.", ko: "새 사무실은 경찰서 맞은편에 있어요." },
      { en: "Mail delivery will work as usual.", ko: "우편 배달은 평소와 같이 이뤄집니다." }
    ],
    vocab: [
      { en: "post office", ko: "우체국" },
      { en: "move", ko: "이사하다, 옮기다" },
      { en: "close", ko: "문을 닫다" },
      { en: "across from", ko: "~맞은편에" },
      { en: "as usual", ko: "평소와 같이" }
    ] },
  { id: "IM-P1-15", level: "IM", part: 1, no: 15, title_ko: "정수기 필터 교체 안내",
    question: "아파트 정수기 필터 교체 안내방송",
    lines: [
      { en: "Good evening, residents.", ko: "주민 여러분, 좋은 저녁입니다." },
      { en: "Our building will replace water purifier filters next week.", ko: "우리 건물은 다음 주에 정수기 필터를 교체합니다." },
      { en: "Workers will visit each home on Wednesday from ten to four.", ko: "수리 기사님이 수요일 10시부터 4시까지 각 집을 방문해요." },
      { en: "Please let them in or leave the old filter by the door.", ko: "문을 열어 주시거나 문 앞에 헌 필터를 놓아 주세요." },
      { en: "The water will be safe to drink right after the change.", ko: "교체 후에는 바로 마셔도 안전해요." },
      { en: "Call the office if you have questions.", ko: "궁금한 점은 관리사무소로 전화해 주세요." }
    ],
    vocab: [
      { en: "replace", ko: "교체하다" },
      { en: "water purifier", ko: "정수기" },
      { en: "filter", ko: "필터" },
      { en: "safe", ko: "안전한" },
      { en: "by the door", ko: "문 앞에" }
    ] },
  { id: "IH-P1-07", level: "IH", part: 1, no: 7, title_ko: "도심 목공 공방 안전 안내",
    question: "도심 목공 공방 이용자 안전 안내방송",
    lines: [
      { en: "Good afternoon, everyone, and welcome to the Oak Street Woodshop.", ko: "오크 가 공방을 찾아 주신 여러분, 안녕하세요." },
      { en: "Before you start working today, please listen to a few important safety rules.", ko: "오늘 작업을 시작하기 전에 중요한 안전 수칙 몇 가지를 꼭 들어 주세요." },
      { en: "You must wear safety glasses and closed shoes at all times in the work area.", ko: "작업 공간에서는 항상 안전 안경과 발을 가리는 신발을 착용해야 합니다." },
      { en: "If you are using the large cutting machine, ask a staff member for help first.", ko: "큰 절단기를 사용하실 때는 먼저 직원에게 도움을 요청해 주세요." },
      { en: "When you finish, clean your table and put all tools back in the blue cabinet.", ko: "작업을 마치면 작업대를 정리하고 모든 공구를 파란 수납장에 돌려놓아 주세요." },
      { en: "Our staff are happy to answer any questions during your visit.", ko: "방문 중 궁금한 점은 직원들이 친절하게 안내해 드립니다." }
    ],
    vocab: [
      { en: "woodshop", ko: "목공 공방" },
      { en: "safety glasses", ko: "안전 안경" },
      { en: "closed shoes", ko: "발을 가리는 신발" },
      { en: "cutting machine", ko: "절단기" },
      { en: "cabinet", ko: "수납장" }
    ] },
  { id: "IH-P1-08", level: "IH", part: 1, no: 8, title_ko: "겨울 방학 과학 캠프 모집",
    question: "겨울 방학 과학 캠프 참가자 모집 라디오 광고",
    lines: [
      { en: "Are you looking for something fun and educational for your children this winter?", ko: "이번 겨울 방학에 아이들에게 재미있고 교육적인 활동을 찾고 계신가요?" },
      { en: "The Riverbend Science Museum is now accepting students for its three-day winter science camp.", ko: "리버벤드 과학관에서 3일간 진행하는 겨울 과학 캠프 참가 학생을 모집합니다." },
      { en: "Children will build small robots, test water samples, and learn how weather is studied.", ko: "아이들은 작은 로봇을 만들고 물 샘플을 시험하며 날씨를 어떻게 연구하는지 배워요." },
      { en: "The camp runs from December twenty-third to Christmas Eve, from ten to four each day.", ko: "캠프는 12월 23일부터 크리스마스 이브까지 매일 10시부터 4시까지 진행됩니다." },
      { en: "The cost is sixty dollars, which includes lunch and all materials.", ko: "참가비는 60달러이며 점심과 모든 재료가 포함돼 있어요." },
      { en: "Please register on our website by Friday, because only thirty seats are available.", ko: "자리가 30개뿐이니 금요일까지 홈페이지에서 꼭 신청해 주세요." }
    ],
    vocab: [
      { en: "educational", ko: "교육적인" },
      { en: "accept", ko: "받다, 모집하다" },
      { en: "sample", ko: "표본, 샘플" },
      { en: "include", ko: "포함하다" },
      { en: "register", ko: "등록하다, 신청하다" }
    ] },
  { id: "IH-P1-09", level: "IH", part: 1, no: 9, title_ko: "시장 주차 요금 변경 안내",
    question: "중앙 시장 고객 주차 요금 변경 안내방송",
    lines: [
      { en: "Attention, shoppers at Central Market.", ko: "중앙 시장을 찾아 주신 고객 여러분, 안내 말씀 드립니다." },
      { en: "Starting next Monday, our customer parking lot will change its fee policy.", ko: "다음 주 월요일부터 고객 주차장 요금 정책이 바뀝니다." },
      { en: "The first hour will still be free for anyone who spends ten dollars in the market.", ko: "시장에서 10달러 이상 구매하시면 첫 한 시간은 지금처럼 무료입니다." },
      { en: "After that, each extra hour will cost two dollars instead of one.", ko: "그 이후 추가 한 시간은 1달러에서 2달러로 오릅니다." },
      { en: "Please keep your receipt and show it to the parking attendant when you leave.", ko: "영수증을 잘 보관하셨다가 나가실 때 주차 요금원에게 보여 주세요." },
      { en: "We appreciate your continued support of our local shops.", ko: "우리 지역 상점을 계속 이용해 주셔서 감사합니다." }
    ],
    vocab: [
      { en: "policy", ko: "정책, 규정" },
      { en: "spend", ko: "쓰다, 지출하다" },
      { en: "extra", ko: "추가의" },
      { en: "instead of", ko: "~대신에" },
      { en: "receipt", ko: "영수증" }
    ] },
  { id: "IH-P1-10", level: "IH", part: 1, no: 10, title_ko: "레스토랑 예약 정책 변경",
    question: "리버 테라스 레스토랑 예약 규정 안내방송",
    lines: [
      { en: "Thank you for calling River Terrace Restaurant.", ko: "리버 테라스 레스토랑에 전화해 주셔서 감사합니다." },
      { en: "We are changing our reservation policy beginning on the first of next month.", ko: "다음 달 1일부터 예약 규정이 변경됩니다." },
      { en: "Guests who book a table for more than six people must pay a small deposit in advance.", ko: "6명 이상 예약하시는 손님은 소액의 예약금을 미리 내셔야 합니다." },
      { en: "The deposit will be returned when you arrive and enjoy your meal.", ko: "예약금은 도착하셔서 식사를 즐기시면 돌려드립니다." },
      { en: "If you need to cancel, please let us know at least twenty-four hours before your visit.", ko: "취소하실 경우 방문 최소 24시간 전까지 알려 주세요." },
      { en: "We are making this change to serve every guest more smoothly.", ko: "모든 손님을 더 원활하게 모시기 위해 이렇게 변경하게 되었습니다." }
    ],
    vocab: [
      { en: "reservation", ko: "예약" },
      { en: "policy", ko: "규정, 정책" },
      { en: "deposit", ko: "보증금, 예약금" },
      { en: "in advance", ko: "미리" },
      { en: "cancel", ko: "취소하다" }
    ] },
  { id: "IH-P1-11", level: "IH", part: 1, no: 11, title_ko: "병원 진료 예약 앱 안내",
    question: "그린 클리닉 모바일 예약 서비스 안내방송",
    lines: [
      { en: "Hello, and thank you for calling Green Clinic.", ko: "안녕하세요, 그린 클리닉에 전화해 주셔서 감사합니다." },
      { en: "We have just introduced a mobile app that makes booking a doctor's visit much easier.", ko: "이제 휴대폰 앱으로 진료 예약을 훨씬 쉽게 하실 수 있게 되었습니다." },
      { en: "With the app, you can choose a doctor, pick a time, and receive reminders by text message.", ko: "앱에서 의사를 고르고 시간을 선택하면 문자로 알림도 받을 수 있어요." },
      { en: "You can also check your test results and request a repeat prescription in seconds.", ko: "검사 결과를 확인하고 같은 처방전을 다시 요청하는 것도 몇 초면 됩니다." },
      { en: "Patients who book through the app receive a small discount on their visit fee this month.", ko: "이번 달에 앱으로 예약하시는 분께는 진료비를 조금 할인해 드립니다." },
      { en: "Please visit our front desk if you have trouble setting up the app.", ko: "앱 설치가 어려우시면 안내 데스크로 와 주세요." }
    ],
    vocab: [
      { en: "introduce", ko: "도입하다, 소개하다" },
      { en: "book", ko: "예약하다" },
      { en: "reminder", ko: "알림" },
      { en: "prescription", ko: "처방전" },
      { en: "discount", ko: "할인" }
    ] },
  { id: "IH-P1-12", level: "IH", part: 1, no: 12, title_ko: "전기차 충전소 이용 안내",
    question: "시청 주차장 전기차 충전소 이용 안내방송",
    lines: [
      { en: "Good morning, drivers using the city hall parking garage.", ko: "시청 주차장을 이용하시는 운전자 여러분, 안녕하세요." },
      { en: "We have added six new electric car charging stations on the third floor.", ko: "3층에 전기차 충전기를 여섯 대 새로 설치했습니다." },
      { en: "Charging is free for the first two hours while your car is parked.", ko: "주차하신 후 첫 두 시간 동안은 충전이 무료입니다." },
      { en: "After two hours, the regular parking fee will apply for every additional hour.", ko: "두 시간이 지나면 추가 시간마다 일반 주차 요금이 부과됩니다." },
      { en: "When your battery is full, please move your car to a normal parking space.", ko: "배터리가 다 차면 일반 주차 자리로 차를 옮겨 주세요." },
      { en: "This helps other drivers use the chargers without waiting.", ko: "그래야 다른 운전자들이 기다리지 않고 충전기를 이용할 수 있습니다." }
    ],
    vocab: [
      { en: "charging station", ko: "충전소, 충전기" },
      { en: "electric car", ko: "전기차" },
      { en: "additional", ko: "추가의" },
      { en: "apply", ko: "적용되다" },
      { en: "move", ko: "옮기다" }
    ] },
  { id: "IH-P1-13", level: "IH", part: 1, no: 13, title_ko: "겨울 눈길 운전 주의 방송",
    question: "지역 교통 방송 겨울 눈길 운전 안내",
    lines: [
      { en: "Good morning, and here is an important traffic update for drivers.", ko: "안녕하세요, 운전자 여러분께 중요한 교통 정보를 알려 드립니다." },
      { en: "Heavy snow fell overnight, and many side streets have not been cleared yet.", ko: "밤사이 많은 눈이 내려 아직 치우지 않은 골목길이 많습니다." },
      { en: "Please drive slowly and leave twice as much space between your car and the car ahead.", ko: "천천히 운전하시고 앞차와의 거리를 평소의 두 배로 넓혀 주세요." },
      { en: "Bridges and hills are especially dangerous this morning, so avoid sudden braking.", ko: "오늘 아침에는 다리와 언덕길이 특히 위험하니 급제동을 피하세요." },
      { en: "Main roads are open, but the number seven bus is delayed by about fifteen minutes.", ko: "대로는 통행할 수 있지만 7번 버스는 15분 정도 늦어지고 있습니다." },
      { en: "Stay safe and allow extra time for your morning trip.", ko: "안전하게 운전하시고 아침 이동 시간에 여유를 두세요." }
    ],
    vocab: [
      { en: "heavy snow", ko: "많은 눈, 폭설" },
      { en: "overnight", ko: "밤사이에" },
      { en: "clear", ko: "치우다, 제거하다" },
      { en: "sudden braking", ko: "급제동" },
      { en: "delayed", ko: "지연된" }
    ] },
  { id: "IH-P1-14", level: "IH", part: 1, no: 14, title_ko: "가죽 공예 공방 주말 클래스",
    question: "브라운 스튜디오 가죽 공예 주말 클래스 광고",
    lines: [
      { en: "Have you ever wanted to make your own wallet or card holder by hand?", ko: "손으로 직접 지갑이나 카드지갑을 만들어 보고 싶으셨나요?" },
      { en: "Brown Studio on Willow Road is offering beginner leather craft classes every weekend.", ko: "윌로우 가의 브라운 스튜디오에서 매주 주말 초보자 가죽 공예 수업을 진행합니다." },
      { en: "In each two-hour class, you will cut, sew, and finish a small leather item.", ko: "두 시간 수업에서 가죽을 자르고 바느질하며 작은 제품을 완성하게 됩니다." },
      { en: "All tools and materials are provided, so you only need to bring yourself.", ko: "공구와 재료는 모두 준비되어 있으니 편한 마음으로 오시면 됩니다." },
      { en: "Saturday classes start at two, while Sunday classes start at eleven in the morning.", ko: "토요일 수업은 오후 2시, 일요일 수업은 오전 11시에 시작해요." },
      { en: "Book your seat on our website, because each class is limited to eight people.", ko: "한 수업에 8명만 받으니 홈페이지에서 미리 자리를 예약해 주세요." }
    ],
    vocab: [
      { en: "leather craft", ko: "가죽 공예" },
      { en: "beginner", ko: "초보자" },
      { en: "sew", ko: "바느질하다, 꿰매다" },
      { en: "material", ko: "재료" },
      { en: "limited to", ko: "~로 제한된" }
    ] },
  { id: "IH-P1-15", level: "IH", part: 1, no: 15, title_ko: "지역 농장 체험 프로그램",
    question: "힐사이드 농장 가을 체험 프로그램 안내방송",
    lines: [
      { en: "Hello, everyone, and welcome to Hillside Farm.", ko: "여러분 안녕하세요, 힐사이드 농장에 오신 것을 환영합니다." },
      { en: "On weekends this fall, we are offering a family program where visitors pick apples and make jam.", ko: "이번 가을 주말마다 방문객이 사과를 따고 잼을 만드는 가족 체험 프로그램을 운영합니다." },
      { en: "The tour begins at ten in the morning and lasts about two and a half hours.", ko: "체험은 오전 10시에 시작하며 두 시간 반 정도 걸립니다." },
      { en: "Each family receives a basket, and you can take home up to three kilograms of fruit.", ko: "가족마다 바구니를 드리며 과일을 최대 3킬로그램까지 가져가실 수 있어요." },
      { en: "Wear comfortable shoes and bring a warm jacket, because it can be windy on the hill.", ko: "언덕 위는 바람이 불 수 있으니 편한 신발과 따뜻한 겉옷을 챙겨 오세요." },
      { en: "Tickets are sold at the farm shop, and children under five enter free.", ko: "입장권은 농장 상점에서 판매하며 5살 미만 어린이는 무료입니다." }
    ],
    vocab: [
      { en: "offer", ko: "제공하다, 운영하다" },
      { en: "pick", ko: "따다, 수확하다" },
      { en: "last", ko: "지속되다, 걸리다" },
      { en: "basket", ko: "바구니" },
      { en: "windy", ko: "바람이 부는" }
    ] },
  { id: "AL-P1-07", level: "AL", part: 1, no: 7, title_ko: "도시 교통 개선 공청회",
    question: "도심 대중교통 개선 계획 공청회 안내",
    lines: [
      { en: "Good evening, residents of Northport.", ko: "노스포트 주민 여러분, 안녕하세요." },
      { en: "The city council will hold a public hearing on our new transportation improvement plan this Wednesday at seven p.m.", ko: "시의회는 이번 주 수요일 오후 7시에 새로운 교통 개선 계획에 대한 공청회를 개최합니다." },
      { en: "The plan proposes dedicated bus lanes, safer intersections, and extended evening service on three major routes.", ko: "이 계획에는 전용 버스 차로, 안전한 교차로, 그리고 세 개 주요 노선의 저녁 운행 연장이 포함되어 있습니다." },
      { en: "Residents are encouraged to review the full report, which is available on the city website and at the central library.", ko: "주민 여러분은 시 홈페이지와 중앙도서관에서 전체 보고서를 확인하실 수 있습니다." },
      { en: "During the hearing, speakers will have up to three minutes to share their comments and suggestions.", ko: "공청회에서는 발언자마다 최대 3분 동안 의견과 제안을 말씀하실 수 있습니다." },
      { en: "If you cannot attend in person, you may submit written feedback through Friday.", ko: "직접 참석이 어려우신 분은 금요일까지 서면 의견을 제출하시면 됩니다." },
      { en: "Your input will directly influence the final design scheduled for next spring.", ko: "여러분의 의견은 내년 봄에 예정된 최종 설계에 직접 반영됩니다." }
    ],
    vocab: [
      { en: "public hearing", ko: "공청회" },
      { en: "propose", ko: "제안하다" },
      { en: "dedicated", ko: "전용의" },
      { en: "submit", ko: "제출하다" },
      { en: "influence", ko: "영향을 미치다" }
    ] },
  { id: "AL-P1-08", level: "AL", part: 1, no: 8, title_ko: "해양 보호구역 규정 안내",
    question: "블루베이 해양 보호구역 여름 규정 안내방송",
    lines: [
      { en: "Welcome to Blue Bay Marine Reserve.", ko: "블루베이 해양 보호구역에 오신 것을 환영합니다." },
      { en: "To protect local wildlife during the breeding season, several new rules take effect on June first.", ko: "번식기 동안 지역 야생생물을 보호하기 위해 6월 1일부터 여러 가지 새 규정이 시행됩니다." },
      { en: "Boats must travel at low speed within the marked zone, and anchoring on coral reefs is strictly prohibited.", ko: "배는 표시된 구역 안에서 저속으로 운항해야 하며 산호초에 정박하는 것은 엄격히 금지됩니다." },
      { en: "Visitors may swim only in the eastern beach area, where lifeguards are on duty until sunset.", ko: "방문객은 해 질 무렵까지 안전요원이 근무하는 동쪽 해변에서만 수영할 수 있습니다." },
      { en: "Fishing is limited to catch-and-release, and all plastic containers must be taken off the island.", ko: "낚시는 잡았다가 놓아주는 방식만 허용되며 모든 플라스틱 용기는 섬 밖으로 가져가야 합니다." },
      { en: "Park rangers patrol the reserve daily and can issue fines for breaking these regulations.", ko: "공원 관리원이 매일 보호구역을 순찰하며 규정 위반 시 과태료를 부과할 수 있습니다." },
      { en: "Thank you for helping us preserve this fragile environment for future generations.", ko: "취약한 이 환경을 미래 세대를 위해 지켜 주셔서 감사합니다." }
    ],
    vocab: [
      { en: "marine reserve", ko: "해양 보호구역" },
      { en: "breeding season", ko: "번식기" },
      { en: "prohibit", ko: "금지하다" },
      { en: "catch-and-release", ko: "잡았다 놓아주기" },
      { en: "fragile", ko: "취약한, 깨지기 쉬운" }
    ] },
  { id: "AL-P1-09", level: "AL", part: 1, no: 9, title_ko: "시립 극장 시즌 공연 변경",
    question: "시립 극장 가을 시즌 공연 일정 변경 안내",
    lines: [
      { en: "Thank you for subscribing to the Riverside Playhouse autumn season.", ko: "리버사이드 플레이하우스 가을 시즌을 예매해 주셔서 감사합니다." },
      { en: "Please note that two productions have been rescheduled because of ongoing stage renovations.", ko: "현재 진행 중인 무대 보수 공사로 두 편의 공연 일정이 변경되었음을 알려 드립니다." },
      { en: "The opening musical, Midnight Express, will now begin on October eighteenth instead of October eleventh.", ko: "개막 뮤지컬인 미드나이트 익스프레스는 10월 11일 대신 10월 18일에 시작됩니다." },
      { en: "The Saturday matinee has been moved to Sunday afternoon at three o'clock for the first two weeks.", ko: "첫 2주 동안 토요일 낮 공연은 일요일 오후 3시로 옮겨집니다." },
      { en: "All existing tickets remain valid for the new dates, or you may request a full refund at the box office.", ko: "기존 티켓은 새 날짜에도 그대로 유효하며 매표소에서 전액 환불을 요청하실 수도 있습니다." },
      { en: "The theater's new lobby cafe will open thirty minutes before every performance.", ko: "극장의 새 로비 카페는 모든 공연 30분 전에 문을 엽니다." },
      { en: "We sincerely apologize for the inconvenience and appreciate your patience.", ko: "불편을 드려 진심으로 사과드리며 양해해 주셔서 감사합니다." }
    ],
    vocab: [
      { en: "reschedule", ko: "일정을 변경하다" },
      { en: "renovation", ko: "보수, 개조" },
      { en: "matinee", ko: "낮 공연" },
      { en: "refund", ko: "환불" },
      { en: "valid", ko: "유효한" }
    ] },
  { id: "AL-P1-10", level: "AL", part: 1, no: 10, title_ko: "지역 창업가 네트워킹 행사",
    question: "포트사이드 창업가 네트워킹 모임 안내",
    lines: [
      { en: "Hello, and welcome to the Portside Founders Network announcements.", ko: "안녕하세요, 포트사이드 창업가 네트워크 안내입니다." },
      { en: "Our monthly networking evening will take place this Thursday at the Old Warehouse on Dock Street.", ko: "이번 달 네트워킹 모임은 이번 주 목요일 도크 가의 올드 웨어하우스에서 열립니다." },
      { en: "The event brings together early-stage entrepreneurs, local investors, and experienced business mentors.", ko: "이 행사에는 초기 창업가, 지역 투자자, 경험 많은 사업 멘토가 함께합니다." },
      { en: "At six thirty, a panel of three founders will discuss how they secured their first customers with almost no budget.", ko: "6시 30분에는 창업가 세 명이 거의 예산 없이 첫 고객을 확보한 방법을 이야기합니다." },
      { en: "After the discussion, guests can join small group talks and enjoy light refreshments.", ko: "토론이 끝나면 참석자들은 소규모 대화에 참여하고 간단한 다과를 즐길 수 있습니다." },
      { en: "Advance registration is required, and a five-dollar fee helps cover the cost of the venue.", ko: "사전 등록이 필요하며 5달러 참가비는 장소 대여 비용에 쓰입니다." },
      { en: "Bring your business cards and a short description of your project to share.", ko: "명함과 프로젝트를 간단히 소개할 내용을 준비해 오세요." }
    ],
    vocab: [
      { en: "entrepreneur", ko: "창업가, 기업가" },
      { en: "investor", ko: "투자자" },
      { en: "mentor", ko: "멘토, 조언자" },
      { en: "secure", ko: "확보하다" },
      { en: "refreshments", ko: "간단한 음식, 다과" }
    ] },
  { id: "AL-P1-11", level: "AL", part: 1, no: 11, title_ko: "지역 병원 응급실 확장",
    question: "세인트 메리 지역 병원 응급실 확장 개방 안내",
    lines: [
      { en: "Good morning, and thank you for listening to Valley Health Radio.", ko: "안녕하세요, 밸리 헬스 라디오를 들어 주셔서 감사합니다." },
      { en: "Saint Mary Regional Hospital has completed a major expansion of its emergency department after eight months of construction.", ko: "세인트 메리 지역 병원이 8개월 공사 끝에 응급실 대규모 확장을 마쳤습니다." },
      { en: "The new wing includes twelve additional treatment rooms and a separate entrance for children.", ko: "새 건물에는 치료실 12개가 추가되었고 어린이를 위한 별도 출입구도 마련되었습니다." },
      { en: "A faster digital check-in system is expected to reduce waiting times by nearly twenty percent.", ko: "더 빠른 디지털 접수 시스템으로 대기 시간이 20퍼센트 가까이 줄어들 것으로 기대됩니다." },
      { en: "The hospital is also adding four doctors and ten nurses to its overnight team.", ko: "병원은 야간 근무팀에 의사 4명과 간호사 10명도 새로 충원합니다." },
      { en: "Patients with minor injuries are asked to use the walk-in clinic on the second floor.", ko: "가벼운 부상을 입은 환자분들은 2층 외래 진료소를 이용해 주세요." },
      { en: "The hospital will hold a free community open house this Saturday from ten to two.", ko: "병원은 이번 주 토요일 10시부터 2시까지 무료 지역 개방 행사를 엽니다." }
    ],
    vocab: [
      { en: "expansion", ko: "확장" },
      { en: "emergency department", ko: "응급실" },
      { en: "treatment room", ko: "치료실" },
      { en: "waiting time", ko: "대기 시간" },
      { en: "minor injury", ko: "가벼운 부상" }
    ] },
  { id: "AL-P1-12", level: "AL", part: 1, no: 12, title_ko: "구시가지 보존 계획 설명회",
    question: "올드타운 역사 지구 보존 계획 주민 설명회 안내",
    lines: [
      { en: "Attention, property owners and residents of Old Town.", ko: "올드타운 건물주 및 주민 여러분, 안내 말씀 드립니다." },
      { en: "The heritage preservation committee has released a draft plan to protect our historic district for the next decade.", ko: "유산 보존 위원회가 향후 10년간 역사 지구를 보호하기 위한 초안을 발표했습니다." },
      { en: "The proposal sets stricter design rules for building facades and limits large signs on Main Street.", ko: "이 제안은 건물 외관에 더 엄격한 디자인 기준을 정하고 메인 스트리트의 대형 간판을 제한합니다." },
      { en: "Owners who restore original brickwork or wooden windows may qualify for a matching city grant.", ko: "원래의 벽돌이나 나무 창을 복원하는 건물주는 시의 지원금을 받을 수 있습니다." },
      { en: "However, the plan also requires permits for changing storefront colors and adding rooftop structures.", ko: "다만 이 계획은 상점 외관 색을 바꾸거나 옥상 구조물을 추가할 때에도 허가를 요구합니다." },
      { en: "A public information session will be held on Thursday evening in the old courthouse on Elm Street.", ko: "주민 설명회는 목요일 저녁 엘름 가의 옛 법원에서 열립니다." },
      { en: "Written comments must reach the committee office by the end of this month.", ko: "서면 의견은 이번 달 말까지 위원회 사무실에 보내 주세요." }
    ],
    vocab: [
      { en: "heritage", ko: "유산, 문화유산" },
      { en: "draft plan", ko: "초안, 계획안" },
      { en: "facade", ko: "건물 정면, 외관" },
      { en: "grant", ko: "보조금, 지원금" },
      { en: "storefront", ko: "상점 외관" }
    ] },
  { id: "AL-P1-13", level: "AL", part: 1, no: 13, title_ko: "대학 연구 윤리 지침 변경",
    question: "웨스트브룩 대학 연구 윤리 지침 개정 안내",
    lines: [
      { en: "This is an announcement from the Office of Research at Westbrook University.", ko: "웨스트브룩 대학 연구처의 안내 말씀입니다." },
      { en: "Starting with the spring semester, all research involving human participants must follow updated ethics guidelines.", ko: "봄 학기부터 사람을 대상으로 하는 모든 연구는 개정된 윤리 지침을 따라야 합니다." },
      { en: "Researchers will need to complete an online training module and submit their proposal at least two weeks before data collection begins.", ko: "연구자는 온라인 교육을 이수하고 자료 수집 시작 최소 2주 전에 계획서를 제출해야 합니다." },
      { en: "The new rules also require clear explanations of how personal information will be stored and later destroyed.", ko: "새 규정은 개인정보를 어떻게 보관하고 나중에 폐기할지 명확히 설명하도록 요구합니다." },
      { en: "Studies that include surveys with minors will receive an additional review by the school of education.", ko: "미성년자를 대상으로 설문하는 연구는 교육대학의 추가 심사를 받게 됩니다." },
      { en: "The ethics office will host two question-and-answer sessions next week for faculty and graduate students.", ko: "윤리 사무실은 다음 주 교수진과 대학원생을 대상으로 질의응답 시간을 두 번 마련합니다." },
      { en: "Please check the research portal for the full document and the training schedule.", ko: "전체 문서와 교육 일정은 연구 포털에서 확인해 주세요." }
    ],
    vocab: [
      { en: "guideline", ko: "지침, 가이드라인" },
      { en: "participant", ko: "참가자, 연구 대상자" },
      { en: "proposal", ko: "계획서, 제안서" },
      { en: "collect", ko: "수집하다" },
      { en: "minor", ko: "미성년자" }
    ] },
  { id: "AL-P1-14", level: "AL", part: 1, no: 14, title_ko: "지역 신문 온라인 전환",
    question: "이스트데일 가제트 온라인 전환 및 지면 변경 안내",
    lines: [
      { en: "Dear readers of the Eastdale Gazette, this is an important message about the future of our newspaper.", ko: "이스트데일 가제트 독자 여러분, 우리 신문의 앞날에 관한 중요한 소식을 전합니다." },
      { en: "After ninety years of daily printing, we will move to a digital-first format beginning in July.", ko: "90년간 매일 인쇄해 오던 신문을 7월부터 디지털 중심 형태로 전환합니다." },
      { en: "The weekday edition will be available online each morning at five, while a weekend print edition will still be delivered on Saturdays.", ko: "평일 판은 매일 아침 5시에 온라인으로 제공되고, 주말 인쇄판은 토요일에 계속 배달됩니다." },
      { en: "Subscribers will receive full access to the website, mobile app, and an archive dating back to nineteen fifty.", ko: "구독자는 웹사이트, 모바일 앱, 그리고 1950년까지 거슬러 올라가는 자료까지 모두 이용할 수 있습니다." },
      { en: "Our reporters will also produce short daily audio briefings for listeners who prefer to get news on the go.", ko: "기자들은 이동 중에 뉴스를 듣고 싶어 하는 독자를 위해 짧은 일일 음성 브리핑도 제작합니다." },
      { en: "Current home delivery subscribers will automatically receive the new digital service at no extra cost through the end of the year.", ko: "현재 가정 배달 구독자는 연말까지 추가 비용 없이 새 디지털 서비스를 자동으로 이용하실 수 있습니다." },
      { en: "We will host a public meeting next Tuesday to answer questions about subscriptions and delivery.", ko: "구독과 배달에 관한 질문에 답하기 위해 다음 주 화요일 공개 설명회를 엽니다." }
    ],
    vocab: [
      { en: "digital-first", ko: "디지털 우선의" },
      { en: "edition", ko: "판, 호" },
      { en: "subscriber", ko: "구독자" },
      { en: "archive", ko: "기록 보관소, 자료실" },
      { en: "briefing", ko: "요약 보고, 브리핑" }
    ] },
  { id: "AL-P1-15", level: "AL", part: 1, no: 15, title_ko: "시립 박물관 소장품 복원 전시",
    question: "시립 박물관 소장품 복원 특별전 개막 안내",
    lines: [
      { en: "The Harbour City Museum is proud to announce a special exhibition titled Restoring History.", ko: "하버 시티 박물관은 ‘역사를 되살리다’라는 특별전을 개최하게 되어 기쁩니다." },
      { en: "For the past three years, our conservation team has carefully restored more than forty objects from the museum's storage.", ko: "지난 3년 동안 우리 보존팀은 박물관 수장고에 있던 유물 40여 점을 정성껏 복원했습니다." },
      { en: "Visitors will see a seventeenth-century wooden chest, a silver tea service, and fragments of a painted ceramic vase recovered from the harbor.", ko: "방문객은 17세기 나무 궤, 은제 차 세트, 그리고 항구에서 발견된 그림 무늬 도자기 조각을 보실 수 있습니다." },
      { en: "Interactive screens explain how scientists removed rust, repaired cracks, and identified the original materials.", ko: "전시장의 인터랙티브 화면은 과학자들이 어떻게 녹을 제거하고 균열을 보수했으며 원래 재료를 밝혀냈는지 설명합니다." },
      { en: "The exhibition opens this Friday at ten in the morning in the east gallery on the second floor.", ko: "전시는 이번 주 금요일 오전 10시 2층 동쪽 전시실에서 문을 엽니다." },
      { en: "Admission is included with the regular museum ticket, and guided tours are offered at two every afternoon.", ko: "입장은 일반 박물관 입장권에 포함되며 매일 오후 2시에 해설 투어가 진행됩니다." },
      { en: "Members are invited to a preview reception on Thursday evening at six thirty.", ko: "회원분들은 목요일 저녁 6시 30분에 열리는 사전 개막 행사에 초대됩니다." }
    ],
    vocab: [
      { en: "conservation", ko: "보존, 보존 작업" },
      { en: "restore", ko: "복원하다" },
      { en: "fragment", ko: "조각, 파편" },
      { en: "rust", ko: "녹" },
      { en: "preview", ko: "사전 공개, 미리 보기" }
    ] },
  { id: "IM-P3-07", level: "IM", part: 3, no: 7, title_ko: "휴대폰 사용 습관 설문",
    question: "You are answering a phone survey about mobile phone habits. Answer the three questions.",
    lines: [
      { en: "How many hours a day do you use your phone?", ko: "하루에 휴대폰을 몇 시간 정도 사용하시나요?", role: "Q" },
      { en: "I use it about three hours a day. I mostly check messages and watch short videos.", ko: "하루에 3시간 정도 써요. 주로 메시지를 확인하고 짧은 영상을 봐요.", role: "A" },
      { en: "What do you usually do with your phone in the morning?", ko: "아침에 휴대폰으로 보통 무엇을 하시나요?", role: "Q" },
      { en: "I check the weather and read news for ten minutes. Then I put my phone away and get ready.", ko: "날씨를 확인하고 10분 정도 뉴스를 읽어요. 그다음엔 휴대폰을 내려놓고 준비해요.", role: "A" },
      { en: "Do you think people use their phones too much? Why?", ko: "사람들이 휴대폰을 너무 많이 쓴다고 생각하시나요? 왜 그런가요?", role: "Q" },
      { en: "Yes, I think so. Many people look at their phones when they walk or eat. It is bad for our eyes and our time with family.", ko: "네, 그런 것 같아요. 많은 사람이 걸을 때나 식사할 때도 휴대폰을 봐요. 눈에도 나쁘고 가족과 보내는 시간도 줄어들어요.", role: "A" }
    ],
    vocab: [
      { en: "mostly", ko: "주로" },
      { en: "check", ko: "확인하다" },
      { en: "put away", ko: "치우다, 넣어 두다" },
      { en: "get ready", ko: "준비하다" },
      { en: "too much", ko: "너무 많이" }
    ] },
  { id: "IM-P3-08", level: "IM", part: 3, no: 8, title_ko: "아침 식사 습관 설문",
    question: "A food company is asking people about breakfast habits. Answer the questions.",
    lines: [
      { en: "Do you usually eat breakfast?", ko: "보통 아침 식사를 하시나요?", role: "Q" },
      { en: "Yes, I eat breakfast every day. I usually have bread, an egg, and milk.", ko: "네, 매일 아침을 먹어요. 보통 빵과 달걀, 우유를 먹어요.", role: "A" },
      { en: "What time do you eat breakfast on weekdays?", ko: "평일에는 몇 시에 아침을 드시나요?", role: "Q" },
      { en: "I eat at seven thirty, before I leave for work. I need about fifteen minutes.", ko: "출근하기 전인 7시 30분에 먹어요. 15분 정도 필요해요.", role: "A" },
      { en: "Why do you think many people skip breakfast?", ko: "많은 사람이 아침을 거르는 이유는 무엇이라고 생각하시나요?", role: "Q" },
      { en: "I think they are too busy in the morning. Some people also want to sleep longer. But a small breakfast gives us energy.", ko: "아침에 너무 바쁘기 때문이라고 생각해요. 조금 더 자고 싶은 사람도 있고요. 그래도 간단히 먹으면 힘이 나요.", role: "A" }
    ],
    vocab: [
      { en: "skip", ko: "거르다, 건너뛰다" },
      { en: "weekday", ko: "평일" },
      { en: "leave for", ko: "~하러 떠나다, ~에 가다" },
      { en: "energy", ko: "에너지, 기운" },
      { en: "habit", ko: "습관" }
    ] },
  { id: "IM-P3-09", level: "IM", part: 3, no: 9, title_ko: "집안일 분담 설문",
    question: "A city magazine is doing a survey about household chores. Answer the questions.",
    lines: [
      { en: "Who usually does the housework in your home?", ko: "집에서 집안일은 보통 누가 하나요?", role: "Q" },
      { en: "My family shares the work. I clean my room, and my brother washes the dishes.", ko: "우리 가족은 일을 나눠 해요. 저는 제 방을 청소하고 동생은 설거지를 해요.", role: "A" },
      { en: "Which household chore do you dislike the most?", ko: "어떤 집안일을 가장 싫어하시나요?", role: "Q" },
      { en: "I dislike folding clothes. It is boring and takes a long time.", ko: "빨래를 개는 일이 제일 싫어요. 지루하고 시간도 오래 걸려요.", role: "A" },
      { en: "Do you think children should help with housework? Why?", ko: "아이들도 집안일을 도와야 한다고 생각하시나요? 왜 그런가요?", role: "Q" },
      { en: "Yes, I do. Children learn to take care of themselves. Working together also makes the family closer.", ko: "네, 그렇게 생각해요. 아이들이 스스로를 돌보는 법을 배우게 돼요. 함께 일하면 가족 사이도 더 가까워져요.", role: "A" }
    ],
    vocab: [
      { en: "housework", ko: "집안일, 가사" },
      { en: "share", ko: "나누다" },
      { en: "dishes", ko: "설거지, 접시" },
      { en: "fold", ko: "개다, 접다" },
      { en: "take care of", ko: "돌보다" }
    ] },
  { id: "IM-P3-10", level: "IM", part: 3, no: 10, title_ko: "노래 부르기 설문",
    question: "A local radio show is asking people about singing. Answer the questions.",
    lines: [
      { en: "How often do you sing?", ko: "노래는 얼마나 자주 부르시나요?", role: "Q" },
      { en: "I sing in the shower almost every day. I also go to a singing room with friends once a month.", ko: "거의 매일 샤워하면서 노래해요. 한 달에 한 번은 친구들과 노래방에도 가요.", role: "A" },
      { en: "Where do you feel most comfortable singing?", ko: "어디서 노래할 때 가장 편안하신가요?", role: "Q" },
      { en: "I feel best at home. I can sing loudly with my headphones on.", ko: "집이 가장 편해요. 헤드폰을 끼고 크게 노래할 수 있거든요.", role: "A" },
      { en: "Why do you think music makes people happy?", ko: "음악이 사람들을 행복하게 만드는 이유는 무엇이라고 생각하시나요?", role: "Q" },
      { en: "I think songs express our feelings. When we sing a happy song, we feel happier. It is also fun to sing together.", ko: "노래가 우리 감정을 표현해 주기 때문이라고 생각해요. 신나는 노래를 부르면 기분도 좋아져요. 같이 부르면 더 즐겁고요.", role: "A" }
    ],
    vocab: [
      { en: "shower", ko: "샤워" },
      { en: "singing room", ko: "노래방" },
      { en: "loudly", ko: "크게, 소리 높여" },
      { en: "headphones", ko: "헤드폰" },
      { en: "express", ko: "표현하다" }
    ] },
  { id: "IM-P3-11", level: "IM", part: 3, no: 11, title_ko: "가방 속 소지품 설문",
    question: "A lifestyle program is asking people what they carry every day. Answer the questions.",
    lines: [
      { en: "What do you always carry in your bag?", ko: "가방에 항상 무엇을 넣고 다니시나요?", role: "Q" },
      { en: "I always carry my wallet, keys, and a small umbrella. I also keep a bottle of water.", ko: "지갑과 열쇠, 작은 우산을 항상 챙겨요. 물병도 하나 들고 다녀요.", role: "A" },
      { en: "Do you prefer a small bag or a big bag? Why?", ko: "작은 가방과 큰 가방 중 어느 쪽을 더 좋아하시나요? 왜 그런가요?", role: "Q" },
      { en: "I prefer a small bag. It is light and easy to carry on the bus.", ko: "작은 가방이 더 좋아요. 가볍고 버스에서 들고 다니기 편해요.", role: "A" },
      { en: "What is one thing you often forget to bring?", ko: "자주 챙기는 것을 잊는 물건 한 가지는 무엇인가요?", role: "Q" },
      { en: "I often forget my charger. Sometimes my phone battery dies before I get home.", ko: "충전기를 자주 잊어요. 가끔 집에 오기 전에 휴대폰 배터리가 다 닳기도 해요.", role: "A" }
    ],
    vocab: [
      { en: "carry", ko: "가지고 다니다" },
      { en: "wallet", ko: "지갑" },
      { en: "umbrella", ko: "우산" },
      { en: "prefer", ko: "더 좋아하다" },
      { en: "charger", ko: "충전기" }
    ] },
  { id: "IM-P3-12", level: "IM", part: 3, no: 12, title_ko: "아침형·저녁형 생활 설문",
    question: "A sleep clinic is doing a survey about morning and evening habits. Answer the questions.",
    lines: [
      { en: "Are you a morning person or a night person?", ko: "아침형인가요, 저녁형인가요?", role: "Q" },
      { en: "I am a morning person. I wake up at six and feel fresh right away.", ko: "저는 아침형이에요. 6시에 일어나고 바로 개운해요.", role: "A" },
      { en: "What do you usually do in the evening?", ko: "저녁에는 보통 무엇을 하시나요?", role: "Q" },
      { en: "I eat dinner with my family, then read or listen to music. I go to bed around ten.", ko: "가족과 저녁을 먹고 책을 읽거나 음악을 들어요. 10시쯤 잠자리에 들어요.", role: "A" },
      { en: "Do you think it is healthy to sleep late on weekends?", ko: "주말에 늦게 자는 것이 건강에 좋다고 생각하시나요?", role: "Q" },
      { en: "I do not think so. Sleeping too late makes Monday harder. I try to get up at a similar time every day.", ko: "그렇지 않은 것 같아요. 늦게 자면 월요일이 더 힘들어요. 매일 비슷한 시간에 일어나려고 해요.", role: "A" }
    ],
    vocab: [
      { en: "fresh", ko: "개운한, 상쾌한" },
      { en: "wake up", ko: "일어나다, 깨다" },
      { en: "right away", ko: "바로" },
      { en: "similar", ko: "비슷한" },
      { en: "sleep late", ko: "늦잠 자다, 늦게 자다" }
    ] },
  { id: "IM-P3-13", level: "IM", part: 3, no: 13, title_ko: "택배 이용 설문",
    question: "A delivery service is surveying customers about package delivery. Answer the questions.",
    lines: [
      { en: "How often do you order packages online?", ko: "온라인으로 택배를 얼마나 자주 주문하시나요?", role: "Q" },
      { en: "I order about once a week. I usually buy books, clothes, or small things for my room.", ko: "일주일에 한 번 정도 주문해요. 보통 책이나 옷, 방에 둘 작은 물건을 사요.", role: "A" },
      { en: "Where do you prefer to receive your packages?", ko: "택배를 어디서 받는 것을 더 좋아하시나요?", role: "Q" },
      { en: "I prefer the parcel box near my apartment. I am often at work when the delivery arrives.", ko: "아파트 근처 택배함에서 받는 걸 더 좋아해요. 택배가 올 때 보통 일하고 있거든요.", role: "A" },
      { en: "What do you do with the boxes after you open them?", ko: "택배 상자를 뜯은 뒤에는 어떻게 하시나요?", role: "Q" },
      { en: "I take out the tape and recycle the boxes. Sometimes I keep a strong box to store things.", ko: "테이프를 떼고 상자는 재활용해요. 가끔 튼튼한 상자는 물건을 보관하려고 남겨 둬요.", role: "A" }
    ],
    vocab: [
      { en: "order", ko: "주문하다" },
      { en: "package", ko: "택배, 소포" },
      { en: "receive", ko: "받다" },
      { en: "parcel box", ko: "택배함" },
      { en: "recycle", ko: "재활용하다" }
    ] },
  { id: "IM-P3-14", level: "IM", part: 3, no: 14, title_ko: "일기 쓰기 설문",
    question: "A school newspaper is asking people about keeping a diary. Answer the questions.",
    lines: [
      { en: "Do you write a diary or notes about your day?", ko: "하루에 대한 일기나 메모를 쓰시나요?", role: "Q" },
      { en: "Yes, I write a short diary before bed. I write about three or four lines every night.", ko: "네, 자기 전에 짧게 일기를 써요. 매일 밤 서너 줄 정도 써요.", role: "A" },
      { en: "What do you usually write about?", ko: "보통 어떤 내용을 쓰시나요?", role: "Q" },
      { en: "I write about what I ate, what I studied, and how I felt. I also write one good thing from the day.", ko: "무엇을 먹었는지, 무엇을 공부했는지, 기분이 어땠는지 써요. 그날 좋았던 일 한 가지도 적어요.", role: "A" },
      { en: "Why do you think writing a diary is useful?", ko: "일기 쓰기가 왜 유용하다고 생각하시나요?", role: "Q" },
      { en: "It helps me remember special days. It also makes my thoughts clear when I am worried.", ko: "특별한 날을 기억하는 데 도움이 돼요. 걱정될 때 생각을 정리하는 데도 좋아요.", role: "A" }
    ],
    vocab: [
      { en: "diary", ko: "일기" },
      { en: "line", ko: "줄, 행" },
      { en: "felt", ko: "느꼈다 (feel의 과거형)" },
      { en: "useful", ko: "유용한" },
      { en: "thought", ko: "생각" }
    ] },
  { id: "IM-P3-15", level: "IM", part: 3, no: 15, title_ko: "간식과 디저트 설문",
    question: "A snack brand is asking people about their favorite snacks. Answer the questions.",
    lines: [
      { en: "What is your favorite snack after school or work?", ko: "학교나 회사가 끝난 뒤 가장 좋아하는 간식은 무엇인가요?", role: "Q" },
      { en: "I like fruit and yogurt. Sometimes I eat a small piece of chocolate.", ko: "과일과 요거트를 좋아해요. 가끔 초콜릿을 조금 먹기도 해요.", role: "A" },
      { en: "When do you usually eat snacks?", ko: "간식은 보통 언제 드시나요?", role: "Q" },
      { en: "I usually eat a snack at four in the afternoon. It helps me stay awake until dinner.", ko: "보통 오후 4시에 간식을 먹어요. 저녁까지 졸리지 않게 도와줘요.", role: "A" },
      { en: "Do you prefer sweet snacks or salty snacks? Why?", ko: "단 간식과 짠 간식 중 어느 쪽을 더 좋아하시나요? 왜 그런가요?", role: "Q" },
      { en: "I prefer sweet snacks. A little chocolate makes me feel happy when I am tired. But I try not to eat too much sugar.", ko: "단 간식을 더 좋아해요. 피곤할 때 초콜릿을 조금 먹으면 기분이 좋아져요. 그래도 설탕을 너무 많이 먹지 않으려고 해요.", role: "A" }
    ],
    vocab: [
      { en: "snack", ko: "간식" },
      { en: "yogurt", ko: "요거트" },
      { en: "awake", ko: "깨어 있는" },
      { en: "salty", ko: "짠" },
      { en: "tired", ko: "피곤한" }
    ] },
  { id: "IH-P3-07", level: "IH", part: 3, no: 7, title_ko: "웨어러블 기기 설문",
    question: "A technology company is surveying consumers about wearable devices. Answer the three questions.",
    lines: [
      { en: "Do you use a smartwatch or another wearable device?", ko: "스마트워치나 다른 웨어러블 기기를 사용하시나요?", role: "Q" },
      { en: "Yes, I wear a fitness band every day. I bought it last year because I wanted to check my heart rate while running.", ko: "네, 매일 운동용 밴드를 차고 있어요. 달릴 때 심박수를 확인하고 싶어서 작년에 샀어요.", role: "A" },
      { en: "What features do you find most useful?", ko: "어떤 기능이 가장 유용하다고 생각하시나요?", role: "Q" },
      { en: "The step counter and sleep tracker are the most useful for me. They show me clearly when I need to move more or go to bed earlier. I also like getting message alerts on my wrist.", ko: "걸음 수 측정과 수면 기록 기능이 가장 유용해요. 더 움직여야 할지 일찍 자야 할지 분명히 보여 주거든요. 손목에서 메시지 알림을 받는 것도 좋아요.", role: "A" },
      { en: "Do you think wearable devices will become more popular in the future? Why or why not?", ko: "웨어러블 기기가 앞으로 더 널리 쓰일까요? 그 이유는 무엇인가요?", role: "Q" },
      { en: "I believe they will become more popular, especially among older adults. Because the devices can warn people about health problems early, families feel safer. However, prices need to drop and the data must be kept private.", ko: "특히 고령층에서 더 많이 쓰일 것 같아요. 기기가 건강 문제를 일찍 알려 주면 가족들도 더 안심하니까요. 다만 가격이 내려가야 하고 개인 정보는 안전하게 보호되어야 해요.", role: "A" }
    ],
    vocab: [
      { en: "wearable device", ko: "웨어러블 기기, 착용형 기기" },
      { en: "fitness band", ko: "운동 밴드" },
      { en: "heart rate", ko: "심박수" },
      { en: "feature", ko: "기능" },
      { en: "alert", ko: "알림, 경고" }
    ] },
  { id: "IH-P3-08", level: "IH", part: 3, no: 8, title_ko: "카 셰어링 설문",
    question: "A city planning office is conducting a survey about car sharing. Answer the questions.",
    lines: [
      { en: "Have you ever used a car-sharing service?", ko: "카 셰어링 서비스를 이용해 본 적이 있으신가요?", role: "Q" },
      { en: "Yes, I have used one several times. I do not own a car, so it is convenient when I need to move heavy things or visit my parents.", ko: "네, 몇 번 이용해 봤어요. 차가 없어서 무거운 물건을 옮길 때나 부모님 댁에 갈 때 편리해요.", role: "A" },
      { en: "What are the advantages of sharing a car instead of buying one?", ko: "차를 사는 대신 공유하는 것의 장점은 무엇인가요?", role: "Q" },
      { en: "First, it saves a lot of money. You do not pay for insurance, parking, or regular repairs. In addition, you do not have to worry about finding a parking space in busy areas.", ko: "첫째, 돈을 많이 아낄 수 있어요. 보험료나 주차비, 정기 수리비를 내지 않아도 되거든요. 게다가 번화가에서 주차 자리를 찾을 걱정도 없어요.", role: "A" },
      { en: "What problems can car sharing cause in cities?", ko: "도시에서 카 셰어링이 어떤 문제를 일으킬 수 있을까요?", role: "Q" },
      { en: "One problem is that users sometimes leave the cars in inconvenient places, blocking sidewalks or parking spots. Another issue is that many cars may stay parked for a long time. Cities should set clear rules and provide special parking areas to solve these problems.", ko: "이용자가 차를 불편한 곳에 두고 가 보도나 주차 자리를 막는 경우가 문제예요. 차가 오래 주차되어 있는 경우도 많고요. 도시가 분명한 규칙을 정하고 전용 주차 구역을 마련하면 해결될 수 있어요.", role: "A" }
    ],
    vocab: [
      { en: "car-sharing", ko: "차량 공유, 카 셰어링" },
      { en: "own", ko: "소유하다" },
      { en: "insurance", ko: "보험" },
      { en: "parking space", ko: "주차 공간" },
      { en: "sidewalk", ko: "보도, 인도" }
    ] },
  { id: "IH-P3-09", level: "IH", part: 3, no: 9, title_ko: "팟캐스트 듣기 설문",
    question: "A podcast network is surveying listeners about audio programs. Answer the questions.",
    lines: [
      { en: "How often do you listen to podcasts?", ko: "팟캐스트는 얼마나 자주 들으시나요?", role: "Q" },
      { en: "I listen almost every morning on my way to work. I usually play one short episode about news or business.", ko: "출근길에 거의 매일 아침 들어요. 보통 뉴스나 경제에 관한 짧은 에피소드 하나를 들어요.", role: "A" },
      { en: "What kind of podcasts do you enjoy?", ko: "어떤 종류의 팟캐스트를 즐기시나요?", role: "Q" },
      { en: "I enjoy interviews with writers and scientists. They explain complicated ideas in a simple way, and I often learn useful expressions for my English study.", ko: "작가나 과학자와의 인터뷰를 즐겨 들어요. 어려운 내용을 쉽게 설명해 주고 영어 공부에 도움이 되는 표현도 자주 배우거든요.", role: "A" },
      { en: "Why do you think audio content is becoming more popular?", ko: "오디오 콘텐츠가 더 인기를 얻는 이유는 무엇이라고 생각하시나요?", role: "Q" },
      { en: "I think people like audio because they can listen while doing other things, such as driving, cooking, or exercising. It is also easier on the eyes than reading on a small screen. For many people, it feels like a friend talking to them.", ko: "운전이나 요리, 운동처럼 다른 일을 하면서 들을 수 있어서 인기가 많다고 생각해요. 작은 화면으로 읽는 것보다 눈이 덜 피곤하고요. 많은 사람에게 친구가 말을 걸어 주는 것처럼 느껴지거든요.", role: "A" }
    ],
    vocab: [
      { en: "episode", ko: "에피소드, 한 회" },
      { en: "interview", ko: "인터뷰" },
      { en: "complicated", ko: "복잡한" },
      { en: "expression", ko: "표현" },
      { en: "content", ko: "콘텐츠, 내용" }
    ] },
  { id: "IH-P3-10", level: "IH", part: 3, no: 10, title_ko: "온라인 강의 설문",
    question: "An online learning platform is surveying users about online courses. Answer the questions.",
    lines: [
      { en: "Have you taken any online courses recently?", ko: "최근에 온라인 강의를 수강한 적이 있으신가요?", role: "Q" },
      { en: "Yes, I took a six-week photography course last month. It was helpful because I could study at my own pace after work.", ko: "네, 지난달에 6주짜리 사진 강의를 들었어요. 퇴근 후에 제 속도대로 공부할 수 있어서 도움이 됐어요.", role: "A" },
      { en: "What do you like most about online learning?", ko: "온라인 학습에서 가장 마음에 드는 점은 무엇인가요?", role: "Q" },
      { en: "I like being able to pause and replay difficult parts. Also, I do not have to spend time traveling to a classroom. Some courses even offer a certificate at the end.", ko: "어려운 부분을 멈추고 다시 돌려 볼 수 있는 점이 좋아요. 교실까지 이동하는 시간을 아낄 수 있고요. 어떤 강의는 마지막에 수료증도 주더라고요.", role: "A" },
      { en: "What is the biggest challenge of online courses?", ko: "온라인 강의의 가장 큰 어려움은 무엇인가요?", role: "Q" },
      { en: "The biggest challenge is staying motivated without a teacher watching. It is easy to put off lessons when I am tired. To solve this, I set a fixed time each evening and join a small online study group.", ko: "선생님이 지켜보지 않으면 의욕을 유지하기가 가장 어려워요. 피곤하면 강의를 미루기 쉽거든요. 그래서 매일 저녁 정해진 시간을 정하고 작은 온라인 스터디 모임에 참여하고 있어요.", role: "A" }
    ],
    vocab: [
      { en: "pace", ko: "속도, 페이스" },
      { en: "pause", ko: "멈추다, 일시 정지하다" },
      { en: "replay", ko: "다시 재생하다" },
      { en: "certificate", ko: "수료증, 자격증" },
      { en: "motivated", ko: "의욕이 있는" }
    ] },
  { id: "IH-P3-11", level: "IH", part: 3, no: 11, title_ko: "반려식물 키우기 설문",
    question: "A gardening shop is doing a survey about houseplants. Answer the questions.",
    lines: [
      { en: "Do you have any plants at home?", ko: "집에서 식물을 키우시나요?", role: "Q" },
      { en: "Yes, I have three plants on my windowsill. There is a small cactus and two leafy plants that my mother gave me.", ko: "네, 창턱에 식물 세 개를 키워요. 작은 선인장 하나와 어머니가 주신 잎이 많은 식물 두 개가 있어요.", role: "A" },
      { en: "How do you take care of your plants?", ko: "식물을 어떻게 돌보시나요?", role: "Q" },
      { en: "I water them twice a week and put them near the window so they get enough sunlight. In summer, I also add a little plant food once a month.", ko: "일주일에 두 번 물을 주고 햇빛을 충분히 받도록 창가에 둬요. 여름에는 한 달에 한 번 영양제를 조금 넣어 주기도 해요.", role: "A" },
      { en: "Why do you think many young people enjoy growing plants?", ko: "요즘 많은 젊은 사람이 식물 키우기를 좋아하는 이유는 무엇이라고 생각하시나요?", role: "Q" },
      { en: "I think plants make a room warmer and more peaceful. Taking care of something green helps people relax after a stressful day. Many people also share photos of their plants online, so it has become a popular hobby.", ko: "식물이 방을 더 따뜻하고 평화롭게 만들어 주기 때문이라고 생각해요. 초록빛 식물을 돌보면 스트레스 많은 하루 끝에 마음이 편해져요. 식물 사진을 온라인에 공유하는 사람이 많아지면서 인기 있는 취미가 된 것도 있어요.", role: "A" }
    ],
    vocab: [
      { en: "houseplant", ko: "실내 식물, 반려식물" },
      { en: "windowsill", ko: "창턱" },
      { en: "leafy", ko: "잎이 많은" },
      { en: "sunlight", ko: "햇빛" },
      { en: "peaceful", ko: "평화로운, 조용한" }
    ] },
  { id: "IH-P3-12", level: "IH", part: 3, no: 12, title_ko: "온라인 리뷰 설문",
    question: "A consumer research group is surveying shoppers about online reviews. Answer the questions.",
    lines: [
      { en: "Do you read reviews before you buy something online?", ko: "온라인으로 물건을 사기 전에 리뷰를 읽으시나요?", role: "Q" },
      { en: "Yes, I always read several reviews first. I look for comments about quality and delivery time, not just the star rating.", ko: "네, 항상 몇 개의 리뷰를 먼저 읽어요. 별점만 보지 않고 품질과 배송 시간에 대한 의견을 찾아봐요.", role: "A" },
      { en: "Do you trust reviews with many photos more than short text reviews?", ko: "사진이 많은 리뷰를 짧은 글 리뷰보다 더 믿으시나요?", role: "Q" },
      { en: "I trust reviews with photos more because I can see the real product. However, I still read the text to check the size and material. If many people mention the same problem, I avoid that product.", ko: "실제 제품을 볼 수 있어서 사진이 있는 리뷰를 더 믿어요. 그래도 사이즈와 재질을 확인하려고 글도 읽어요. 여러 사람이 같은 문제를 언급하면 그 제품은 피해요.", role: "A" },
      { en: "What should online stores do to make reviews more helpful?", ko: "온라인 상점이 리뷰를 더 유용하게 만들려면 어떻게 해야 할까요?", role: "Q" },
      { en: "First, they should show clearly whether a reviewer actually bought the item. Second, they should remove fake or repeated reviews quickly. It would also help to ask buyers specific questions, such as how the item fit or how long delivery took.", ko: "첫째, 작성자가 실제로 그 물건을 샀는지 분명히 보여 줘야 해요. 둘째, 가짜 리뷰나 반복된 리뷰는 빨리 지워야 하고요. 사이즈가 어땠는지, 배송이 얼마나 걸렸는지 같은 구체적인 질문을 하는 것도 도움이 될 거예요.", role: "A" }
    ],
    vocab: [
      { en: "review", ko: "리뷰, 후기" },
      { en: "quality", ko: "품질, 품질" },
      { en: "star rating", ko: "별점" },
      { en: "fake", ko: "가짜의" },
      { en: "specific", ko: "구체적인" }
    ] },
  { id: "IH-P3-13", level: "IH", part: 3, no: 13, title_ko: "미술관 관람 설문",
    question: "A cultural foundation is surveying people about visiting museums and galleries. Answer the questions.",
    lines: [
      { en: "How often do you visit museums or art galleries?", ko: "미술관이나 박물관에 얼마나 자주 가시나요?", role: "Q" },
      { en: "I visit about once every two months. I usually go with a friend on a quiet weekday afternoon.", ko: "두 달에 한 번 정도 가요. 보통 조용한 평일 오후에 친구와 함께 가요.", role: "A" },
      { en: "What kind of exhibitions do you enjoy most?", ko: "어떤 전시를 가장 즐겨 보시나요?", role: "Q" },
      { en: "I enjoy exhibitions of modern painting and design. I also like small history displays because they tell interesting stories about ordinary people.", ko: "현대 회화와 디자인 전시를 즐겨 봐요. 평범한 사람들의 흥미로운 이야기를 들려주는 작은 역사 전시도 좋아해요.", role: "A" },
      { en: "How can museums attract more young visitors?", ko: "미술관이 더 많은 젊은 방문객을 끌어들이려면 어떻게 해야 할까요?", role: "Q" },
      { en: "Museums could stay open later in the evening and offer discounted student tickets. They should also use social media and short videos to show the exhibitions in an exciting way. Interactive activities, like drawing or listening to audio guides, would make visits more fun as well.", ko: "미술관이 저녁에 더 늦게까지 열고 학생 할인권을 제공하면 좋을 거예요. 소셜 미디어와 짧은 영상으로 전시를 흥미롭게 보여 주는 것도 필요해요. 그림 그리기나 음성 해설 듣기 같은 체험 활동이 있으면 더 즐거울 거고요.", role: "A" }
    ],
    vocab: [
      { en: "gallery", ko: "미술관, 갤러리" },
      { en: "exhibition", ko: "전시, 전시회" },
      { en: "display", ko: "전시, 진열" },
      { en: "attract", ko: "끌어들이다" },
      { en: "discounted", ko: "할인된" }
    ] },
  { id: "IH-P3-14", level: "IH", part: 3, no: 14, title_ko: "캠핑 경험 설문",
    question: "An outdoor travel magazine is conducting a survey about camping. Answer the questions.",
    lines: [
      { en: "Have you ever been camping?", ko: "캠핑을 가 본 적이 있으신가요?", role: "Q" },
      { en: "Yes, I went camping with my cousins two summers ago. We stayed at a quiet site near a lake for two nights.", ko: "네, 2년 전 여름에 사촌들과 캠핑을 갔어요. 호수 근처 조용한 캠핑장에서 이틀 밤을 보냈어요.", role: "A" },
      { en: "What do you need to prepare for a camping trip?", ko: "캠핑 여행을 가려면 무엇을 준비해야 하나요?", role: "Q" },
      { en: "You need a tent, sleeping bags, and warm clothes for the night. It is also important to bring enough water, food, and a first-aid kit. Since phones may not work well in the mountains, a paper map is useful too.", ko: "텐트와 침낭, 밤에 입을 따뜻한 옷이 필요해요. 물과 음식, 구급약품도 충분히 챙기는 게 중요해요. 산에서는 휴대폰이 잘 안 터질 수 있으니 종이 지도도 있으면 좋아요.", role: "A" },
      { en: "Why do you think camping is popular these days?", ko: "요즘 캠핑이 인기 있는 이유는 무엇이라고 생각하시나요?", role: "Q" },
      { en: "Many people want to escape busy city life and spend time in nature. Camping is also a good way to relax and talk with family without screens. In addition, social media has made it easy to share beautiful camping photos, so more people want to try it.", ko: "많은 사람이 바쁜 도시 생활에서 벗어나 자연 속에서 시간을 보내고 싶어 하거든요. 화면 없이 가족과 편하게 이야기하기에도 좋고요. 소셜 미디어 덕분에 멋진 캠핑 사진을 쉽게 공유하게 되어 더 많은 사람이 도전해 보고 싶어 하는 것도 있어요.", role: "A" }
    ],
    vocab: [
      { en: "camping site", ko: "캠핑장" },
      { en: "tent", ko: "텐트" },
      { en: "sleeping bag", ko: "침낭" },
      { en: "first-aid kit", ko: "구급약품 상자" },
      { en: "escape", ko: "벗어나다, 탈출하다" }
    ] },
  { id: "IH-P3-15", level: "IH", part: 3, no: 15, title_ko: "시간 관리 설문",
    question: "A career center is surveying workers about time management. Answer the questions.",
    lines: [
      { en: "How do you plan your day?", ko: "하루 일정은 어떻게 계획하시나요?", role: "Q" },
      { en: "Every morning, I write down three important tasks in a small notebook. I do the hardest one first, while my mind is still fresh.", ko: "매일 아침 작은 공책에 중요한 일 세 가지를 적어요. 머리가 맑을 때 가장 어려운 일부터 해요.", role: "A" },
      { en: "What makes it difficult to manage your time?", ko: "시간 관리가 어려워지는 이유는 무엇인가요?", role: "Q" },
      { en: "Unexpected messages and meetings often interrupt me. Also, I sometimes spend too long on small tasks that are not urgent. When that happens, it is hard to finish my main work before dinner.", ko: "예상하지 못한 메시지와 회의 때문에 자주 방해받아요. 급하지 않은 작은 일에 너무 오래 시간을 쓰기도 해요. 그러면 저녁 전에 중요한 일을 끝내기 어렵더라고요.", role: "A" },
      { en: "What advice would you give to someone who is always busy?", ko: "항상 바쁜 사람에게 어떤 조언을 해 주고 싶으신가요?", role: "Q" },
      { en: "I would suggest turning off phone notifications for an hour and working without breaks during that time. It is also helpful to say no to tasks that are not really yours. Finally, you should leave some empty time in your schedule for unexpected problems.", ko: "한 시간 동안 휴대폰 알림을 끄고 그 시간에는 쉬지 않고 집중하라고 말해 주고 싶어요. 정말 자신의 일이 아닌 부탁은 거절하는 것도 도움이 돼요. 마지막으로 예상치 못한 문제를 위해 일정에 여유 시간을 남겨 둬야 해요.", role: "A" }
    ],
    vocab: [
      { en: "task", ko: "과제, 업무" },
      { en: "unexpected", ko: "예상치 못한" },
      { en: "interrupt", ko: "방해하다, 중단시키다" },
      { en: "urgent", ko: "급한, 긴급한" },
      { en: "notification", ko: "알림" }
    ] },
  { id: "AL-P3-07", level: "AL", part: 3, no: 7, title_ko: "알고리즘 추천과 소비 설문",
    question: "A consumer policy institute is conducting a survey about algorithm recommendations. Answer the questions.",
    lines: [
      { en: "How do you think recommendation algorithms affect the way you shop or watch videos?", ko: "추천 알고리즘이 물건을 사거나 영상을 볼 때 어떤 영향을 준다고 생각하시나요?", role: "Q" },
      { en: "They have a significant influence on my choices. Algorithms show me products and videos based on my past searches, which is convenient, but they also tempt me to buy things I did not plan to purchase.", ko: "제 선택에 상당한 영향을 미칩니다. 알고리즘은 이전 검색 기록을 바탕으로 상품과 영상을 보여 주어 편리하지만, 계획에 없던 물건까지 사고 싶게 만들기도 합니다.", role: "A" },
      { en: "What are the main risks of relying on personalized recommendations?", ko: "개인화 추천에 지나치게 의존할 때 생기는 주요 위험은 무엇인가요?", role: "Q" },
      { en: "The biggest risk is losing exposure to diverse viewpoints and products. Users may end up in narrow information bubbles and become less open-minded. In addition, companies collect vast amounts of personal data to sharpen these recommendations, raising serious privacy concerns.", ko: "가장 큰 위험은 다양한 관점과 상품을 접할 기회를 잃는 것입니다. 이용자가 좁은 정보 거품에 갇혀 사고가 덜 유연해질 수 있습니다. 게다가 기업이 추천을 정교하게 만들기 위해 방대한 개인 데이터를 수집하므로 심각한 개인정보 문제도 생깁니다.", role: "A" },
      { en: "How should governments and technology companies respond to these concerns?", ko: "정부와 기술 기업은 이런 우려에 어떻게 대응해야 할까요?", role: "Q" },
      { en: "Governments should require companies to explain clearly how recommendations are generated and give users an option to turn them off. Companies themselves should provide more transparent controls and avoid targeting minors with manipulative ads. Combined with digital literacy education, these measures would help people make more independent decisions.", ko: "정부는 기업이 추천이 어떻게 생성되는지 명확히 설명하고 이용자가 추천 기능을 끌 수 있도록 요구해야 합니다. 기업도 더 투명한 설정을 제공하고 미성년자에게 교묘한 광고를 노출하지 않아야 합니다. 디지털 리터러시 교육과 함께 이루어지면 사람들이 더 주체적으로 선택하는 데 도움이 될 것입니다.", role: "A" }
    ],
    vocab: [
      { en: "recommendation algorithm", ko: "추천 알고리즘" },
      { en: "significant", ko: "상당한, 중요한" },
      { en: "perspective", ko: "관점, 시각" },
      { en: "manipulative", ko: "교묘하게 조종하는" },
      { en: "transparent", ko: "투명한" }
    ] },
  { id: "AL-P3-08", level: "AL", part: 3, no: 8, title_ko: "직장 내 멘토링 설문",
    question: "A business research center is surveying professionals about workplace mentoring. Answer the questions.",
    lines: [
      { en: "Have you ever had a mentor at work?", ko: "직장에서 멘토가 있으셨나요?", role: "Q" },
      { en: "Yes, I was paired with a senior manager when I joined my company. She reviewed my project plans and gave me honest feedback during my first year, which helped me adjust much faster.", ko: "네, 입사했을 때 선배 관리자와 연결되었습니다. 그분은 첫해 동안 제 사업 계획서를 검토하고 솔직한 피드백을 주었는데, 훨씬 빨리 적응하는 데 큰 도움이 되었습니다.", role: "A" },
      { en: "What qualities make a good mentor?", ko: "좋은 멘토는 어떤 자질을 갖춰야 할까요?", role: "Q" },
      { en: "A good mentor listens carefully without judging and gives practical advice rather than vague encouragement. It is also important to be patient and willing to share failures as well as successes. Ideally, a mentor should help the mentee discover solutions independently instead of simply providing answers.", ko: "좋은 멘토는 판단하지 않고 잘 경청하며 막연한 격려보다 실질적인 조언을 줍니다. 인내심이 있고 성공뿐 아니라 실패도 기꺼이 나누어야 합니다. 이상적으로는 답을 바로 주기보다 멘티가 스스로 해결 방법을 찾도록 도와야 합니다.", role: "A" },
      { en: "Should companies formalize mentoring programs for all new employees? Why or why not?", ko: "기업은 모든 신입 직원을 위한 멘토링 프로그램을 공식화해야 할까요? 그 이유는 무엇인가요?", role: "Q" },
      { en: "I strongly support formal programs, provided they are voluntary and well matched. Structured mentoring reduces confusion for newcomers and strengthens communication between generations. However, forcing busy managers to participate can make the relationship superficial, so companies should train mentors and allow flexible schedules.", ko: "자발적이고 적절히 연결된다는 조건에서 공식 프로그램을 적극 지지합니다. 체계적인 멘토링은 신입 직원의 혼란을 줄이고 세대 간 소통을 강화합니다. 다만 바쁜 관리자에게 강제로 맡기면 관계가 형식적으로 변할 수 있으므로 기업은 멘토를 교육하고 유연한 일정을 허용해야 합니다.", role: "A" }
    ],
    vocab: [
      { en: "mentor", ko: "멘토, 조언자" },
      { en: "honest feedback", ko: "솔직한 피드백" },
      { en: "vague", ko: "막연한, 모호한" },
      { en: "voluntary", ko: "자발적인" },
      { en: "superficial", ko: "피상적인, 겉치레의" }
    ] },
  { id: "AL-P3-09", level: "AL", part: 3, no: 9, title_ko: "탄소 중립 생활 설문",
    question: "An environmental research group is surveying citizens about low-carbon lifestyles. Answer the questions.",
    lines: [
      { en: "What do you personally do to reduce your carbon footprint?", ko: "탄소 발자국을 줄이기 위해 개인적으로 어떤 노력을 하시나요?", role: "Q" },
      { en: "I try to use public transportation whenever possible and avoid ordering small items online separately. I also reduced my meat consumption to about twice a week and use reusable containers for takeout.", ko: "가능하면 대중교통을 이용하고 작은 물건을 따로따로 주문하지 않으려고 합니다. 육류 섭취도 주 두 번 정도로 줄였고 포장 음식을 살 때는 다회용 용기를 씁니다.", role: "A" },
      { en: "Which individual actions make the biggest difference, and which are mainly symbolic?", ko: "어떤 개인 행동이 가장 큰 차이를 만들고, 어떤 것은 주로 상징적인가요?", role: "Q" },
      { en: "Changing how we travel and what we eat probably has the greatest personal impact, because transport and food systems produce huge emissions. In contrast, small gestures like skipping one plastic straw may feel meaningful but make only a tiny numerical difference. Still, symbolic actions can encourage others and support wider habit changes.", ko: "이동 방식과 식습관을 바꾸는 것이 개인적으로 가장 큰 영향을 줄 것입니다. 교통과 식품 시스템이 막대한 배출을 일으키기 때문입니다. 반면 플라스틱 빨대 하나 덜 쓰는 작은 실천은 의미 있게 느껴질 수 있지만 실제 수치는 미미합니다. 그래도 상징적인 행동은 주변에 영향을 주고 더 큰 습관 변화를 이끌 수 있습니다.", role: "A" },
      { en: "What role should governments and businesses play beyond individual effort?", ko: "개인의 노력을 넘어 정부와 기업은 어떤 역할을 해야 할까요?", role: "Q" },
      { en: "Governments must create infrastructure and incentives, such as reliable buses, renewable energy grids, and clear carbon labeling. Businesses should redesign packaging and supply chains rather than placing all responsibility on consumers. Without systemic change, individual efforts will eventually reach a limit.", ko: "정부는 안정적인 버스, 재생에너지 전력망, 명확한 탄소 표시제 같은 기반 시설과 인센티브를 만들어야 합니다. 기업은 책임을 소비자에게만 떠넘기지 말고 포장과 공급망을 재설계해야 합니다. 체계적인 변화 없이는 개인의 노력도 결국 한계에 부딪힐 것입니다.", role: "A" }
    ],
    vocab: [
      { en: "carbon footprint", ko: "탄소 발자국" },
      { en: "consumption", ko: "소비, 섭취" },
      { en: "reusable", ko: "재사용 가능한" },
      { en: "emission", ko: "배출, 배출량" },
      { en: "incentive", ko: "장려책, 인센티브" }
    ] },
  { id: "AL-P3-10", level: "AL", part: 3, no: 10, title_ko: "문화 예술 지원 설문",
    question: "A cultural policy foundation is surveying citizens about public support for the arts. Answer the questions.",
    lines: [
      { en: "How important is public funding for arts and culture in your opinion?", ko: "예술과 문화에 대한 공적 지원이 얼마나 중요하다고 생각하시나요?", role: "Q" },
      { en: "I consider it very important, especially for small organizations and emerging artists. Public funding allows museums, theaters, and community programs to remain accessible to people who cannot afford high ticket prices.", ko: "특히 소규모 단체와 신진 예술가에게 매우 중요하다고 생각합니다. 공적 지원이 있어야 박물관, 극장, 지역 프로그램이 비싼 입장료를 내기 어려운 사람들에게도 열려 있을 수 있습니다.", role: "A" },
      { en: "Should governments support popular commercial art or focus on experimental work?", ko: "정부는 인기 있는 상업 예술을 지원해야 할까요, 아니면 실험적인 작품에 집중해야 할까요?", role: "Q" },
      { en: "Public money should mainly support work that the market would otherwise overlook, such as experimental performances, local history projects, and art education. Popular commercial productions can usually fund themselves. Nevertheless, some support for widely loved cultural events is reasonable because they strengthen community identity.", ko: "공적 자금은 시장이 외면하기 쉬운 실험적 공연, 지역사 프로젝트, 예술 교육 등에 주로 쓰여야 합니다. 인기 있는 상업 작품은 대개 스스로 자금을 조달할 수 있습니다. 그래도 널리 사랑받는 문화 행사에 일부 지원하는 것은 지역 공동체의 정체성을 높이므로 합리적입니다.", role: "A" },
      { en: "How can supporters measure whether arts funding is effective?", ko: "예술 지원이 효과가 있는지 어떻게 평가할 수 있을까요?", role: "Q" },
      { en: "They should not rely only on ticket sales. Useful indicators include audience diversity, educational outreach, and long-term career development of funded artists. Surveys of local residents can also reveal whether programs are reaching neighborhoods that are usually excluded from cultural activities.", ko: "티켓 판매량만으로 평가해서는 안 됩니다. 관객의 다양성, 교육 프로그램의 확산, 지원받은 예술가의 장기적 성장 같은 지표가 유용합니다. 지역 주민 설문을 통해 평소 문화 활동에서 소외된 동네까지 프로그램이 닿는지도 확인할 수 있습니다.", role: "A" }
    ],
    vocab: [
      { en: "public funding", ko: "공적 지원, 공공 자금" },
      { en: "emerging", ko: "신진의, 떠오르는" },
      { en: "accessible", ko: "접근 가능한, 이용하기 쉬운" },
      { en: "outreach", ko: "지역 사회 활동, 홍보·지원" },
      { en: "indicator", ko: "지표" }
    ] },
  { id: "AL-P3-11", level: "AL", part: 3, no: 11, title_ko: "고령화와 돌봄 기술 설문",
    question: "A healthcare think tank is surveying people about technology for older adults. Answer the questions.",
    lines: [
      { en: "Have you seen technology used to care for older family members?", ko: "가족 중 어르신을 돌보는 데 기술이 쓰이는 것을 본 적이 있으신가요?", role: "Q" },
      { en: "Yes, my grandmother wears a fall-detection pendant and uses a pill reminder app. When she missed a dose, the app sent a notification to my aunt, which gave everyone peace of mind.", ko: "네, 할머니는 넘어짐 감지 목걸이를 착용하고 약 복용 알림 앱을 쓰십니다. 약을 거르면 앱이 이모에게 알림을 보내서 가족 모두가 안심할 수 있었습니다.", role: "A" },
      { en: "What benefits and drawbacks do care robots and monitoring systems have?", ko: "돌봄 로봇과 모니터링 시스템에는 어떤 장점과 단점이 있나요?", role: "Q" },
      { en: "They can reduce the burden on family caregivers and alert staff quickly in emergencies. However, constant monitoring may make older adults feel controlled or embarrassed. Machines also cannot replace warm human conversation, so technology should support caregivers rather than isolate the elderly.", ko: "가족 돌봄자의 부담을 줄이고 응급 상황을 직원에게 빠르게 알릴 수 있습니다. 하지만 끊임없는 모니터링은 어르신이 통제받는다거나 창피하게 느끼게 할 수 있습니다. 기계가 따뜻한 대화를 대신할 수 없으므로 기술은 고령자를 고립시키기보다 돌봄자를 보조하는 방향이어야 합니다.", role: "A" },
      { en: "How should societies prepare for an aging population in the long term?", ko: "사회는 고령화에 장기적으로 어떻게 대비해야 할까요?", role: "Q" },
      { en: "Governments should invest in home-care services, accessible housing, and training for care workers. Employers also need flexible policies so people can look after parents without losing their jobs. Finally, older adults should be involved in designing these systems, because they understand their own needs best.", ko: "정부는 재가 돌봄 서비스, 접근성이 좋은 주택, 돌봄 인력 양성에 투자해야 합니다. 기업도 직장을 잃지 않고 부모를 돌볼 수 있도록 유연한 제도를 마련해야 하고요. 마지막으로 어르신 본인이 자신의 필요를 가장 잘 알기 때문에 제도 설계에 함께 참여해야 합니다.", role: "A" }
    ],
    vocab: [
      { en: "fall detection", ko: "낙상 감지, 넘어짐 감지" },
      { en: "caregiver", ko: "돌봄 제공자, 간병인" },
      { en: "monitoring", ko: "모니터링, 감시" },
      { en: "isolate", ko: "고립시키다" },
      { en: "accessible", ko: "접근하기 쉬운" }
    ] },
  { id: "AL-P3-12", level: "AL", part: 3, no: 12, title_ko: "사회적 기업 설문",
    question: "A social innovation network is surveying people about social enterprises. Answer the questions.",
    lines: [
      { en: "Have you ever bought from or worked with a social enterprise?", ko: "사회적 기업의 제품을 사 본 적이 있거나 함께 일해 본 적이 있으신가요?", role: "Q" },
      { en: "Yes, I regularly buy coffee from a cafe that trains and employs young people who left school early. The drinks are slightly more expensive, but I am happy to support a business with a clear social purpose.", ko: "네, 학교를 일찍 그만둔 청년을 교육하고 고용하는 카페에서 정기적으로 커피를 사 마십니다. 음료 가격은 조금 비싸지만 분명한 사회적 목적을 가진 사업을 돕게 되어 기쁩니다.", role: "A" },
      { en: "What makes a social enterprise different from a charity?", ko: "사회적 기업은 자선 단체와 어떻게 다른가요?", role: "Q" },
      { en: "A charity mainly relies on donations and provides services, whereas a social enterprise earns most of its income by selling goods or services. That makes it more financially sustainable and allows it to create stable jobs. However, it must still balance social impact with profitability.", ko: "자선 단체는 주로 기부금에 의존해 서비스를 제공하지만, 사회적 기업은 대부분 상품이나 서비스 판매로 수입을 얻습니다. 그래서 재정적으로 더 지속 가능하고 안정적인 일자리를 만들 수 있습니다. 다만 사회적 성과와 수익성 사이의 균형은 여전히 중요합니다.", role: "A" },
      { en: "How can governments and consumers better support social enterprises?", ko: "정부와 소비자는 사회적 기업을 어떻게 더 잘 지원할 수 있을까요?", role: "Q" },
      { en: "Governments can simplify certification, offer tax reductions, and prefer social enterprises in public procurement. Consumers can look for clear labels and share honest reviews. Businesses also benefit from partnerships with larger companies that provide mentoring and stable contracts.", ko: "정부는 인증 절차를 간소화하고 세제 혜택을 주며 공공 조달에서 사회적 기업을 우대할 수 있습니다. 소비자는 분명한 표시를 확인하고 솔직한 후기를 남기면 됩니다. 대기업의 멘토링과 안정적인 계약을 통해 협력하는 것도 큰 도움이 됩니다.", role: "A" }
    ],
    vocab: [
      { en: "social enterprise", ko: "사회적 기업" },
      { en: "charity", ko: "자선 단체" },
      { en: "donation", ko: "기부금" },
      { en: "sustainable", ko: "지속 가능한" },
      { en: "procurement", ko: "조달, 구매" }
    ] },
  { id: "AL-P3-13", level: "AL", part: 3, no: 13, title_ko: "미디어 리터러시 설문",
    question: "A media education institute is conducting a survey about news literacy. Answer the questions.",
    lines: [
      { en: "How do you check whether online news is reliable?", ko: "온라인 뉴스가 믿을 만한지 어떻게 확인하시나요?", role: "Q" },
      { en: "I first check the author and publication date, then see whether other trusted outlets report the same facts. If a headline makes me angry, I pause and read the whole article before sharing, because strong emotions are often a warning sign.", ko: "먼저 작성자와 게시 날짜를 확인하고 다른 신뢰할 만한 매체가 같은 사실을 보도하는지 살펴봅니다. 제목을 보고 화가 나면 공유하기 전에 잠시 멈추고 기사를 끝까지 읽어요. 강한 감정은 흔히 위험 신호이거든요.", role: "A" },
      { en: "Why do false stories spread so quickly on social media?", ko: "거짓 이야기가 소셜 미디어에서 왜 이렇게 빨리 퍼질까요?", role: "Q" },
      { en: "False stories are often designed to trigger shock or outrage, so people react before thinking critically. Algorithms reward high engagement, which pushes sensational posts to more users. In addition, people tend to trust information that confirms their existing beliefs, making them less likely to verify it.", ko: "거짓 이야기는 흔히 충격이나 분노를 유발하도록 만들어져 사람들이 비판적으로 생각하기 전에 반응합니다. 알고리즘이 높은 반응을 우대하므로 자극적인 게시물이 더 많은 사람에게 노출됩니다. 또한 사람들은 자신의 기존 신념을 뒷받침하는 정보를 믿는 경향이 있어 사실 확인을 덜 하게 됩니다.", role: "A" },
      { en: "What should schools teach students about media?", ko: "학교는 미디어에 대해 학생들에게 무엇을 가르쳐야 할까요?", role: "Q" },
      { en: "Schools should teach students to verify sources, recognize emotional manipulation, and understand how advertising works. Practical exercises, such as comparing two articles about the same event, are more effective than lectures alone. Students also need to learn how to express disagreement responsibly online.", ko: "학교는 출처 확인, 감정적 조작 알아보기, 광고의 작동 방식 이해를 가르쳐야 합니다. 같은 사건을 다룬 두 기사를 비교하는 실습이 강의만 하는 것보다 효과적입니다. 온라인에서 책임 있게 의견 차이를 표현하는 방법도 배워야 합니다.", role: "A" }
    ],
    vocab: [
      { en: "reliable", ko: "믿을 만한, 신뢰할 수 있는" },
      { en: "headline", ko: "제목, 헤드라인" },
      { en: "outrage", ko: "분노, 격분" },
      { en: "engagement", ko: "참여, 반응" },
      { en: "verify", ko: "확인하다, 검증하다" }
    ] },
  { id: "AL-P3-14", level: "AL", part: 3, no: 14, title_ko: "주거비와 청년 주거 설문",
    question: "An urban policy institute is surveying residents about housing costs. Answer the questions.",
    lines: [
      { en: "How has the cost of housing affected people in your area?", ko: "주거비 상승이 우리 지역 사람들에게 어떤 영향을 주고 있나요?", role: "Q" },
      { en: "Rents have risen sharply over the past five years, forcing many young workers to live far from the city center. Some have moved back in with their parents, while others share small apartments with several roommates.", ko: "지난 5년간 집세가 크게 올라 많은 청년 노동자가 도심에서 멀리 나가 살고 있습니다. 부모 집으로 돌아간 사람도 있고 여러 명이 작은 아파트를 함께 쓰기도 합니다.", role: "A" },
      { en: "What are the consequences of high housing costs for a city?", ko: "높은 주거비가 도시에 어떤 결과를 낳나요?", role: "Q" },
      { en: "When essential workers cannot afford to live near their jobs, commuting becomes longer and companies struggle to hire staff. The city also becomes less diverse as lower-income residents are pushed out. Over time, this weakens the social fabric that makes urban life vibrant.", ko: "필수 인력이 일터 근처에 살 수 없게 되면 통근 시간이 길어지고 기업도 인력 구하기가 어려워집니다. 저소득 주민이 밀려나면서 도시의 구성도 덜 다양해집니다. 시간이 지나면 도시 생활을 활기차게 만드는 사회적 바탕이 약해집니다.", role: "A" },
      { en: "Which policies would you recommend to make housing more affordable?", ko: "주거비 부담을 낮추기 위해 어떤 정책을 권하고 싶으신가요?", role: "Q" },
      { en: "Cities should build more public rental housing and reform zoning rules to allow smaller, denser apartments near transit. Short-term rentals should be regulated more strictly so homes stay available for residents. Governments can also offer rent support for low-income households while expanding construction of affordable units.", ko: "도시는 공공 임대주택을 더 지어야 하고 교통 거점 근처에 더 작고 밀도 높은 아파트를 지을 수 있도록 용도 규제를 개선해야 합니다. 단기 임대를 더 엄격히 규제해 주거용 집이 주민에게 남도록 해야 하고요. 정부는 저소득 가구에 임대료 지원을 제공하면서 저렴한 주택 공급을 늘릴 수 있습니다.", role: "A" }
    ],
    vocab: [
      { en: "housing cost", ko: "주거비" },
      { en: "sharply", ko: "급격히" },
      { en: "commute", ko: "통근" },
      { en: "zoning", ko: "용도 지역 규제, 구역 지정" },
      { en: "affordable", ko: "감당할 수 있는, 저렴한" }
    ] },
  { id: "AL-P3-15", level: "AL", part: 3, no: 15, title_ko: "인공지능과 창작 활동 설문",
    question: "A creative industry forum is surveying people about artificial intelligence and art. Answer the questions.",
    lines: [
      { en: "How do you feel about artificial intelligence creating music, stories, or images?", ko: "인공지능이 음악, 이야기, 그림을 만드는 것에 대해 어떻게 생각하시나요?", role: "Q" },
      { en: "I feel both curious and concerned. These tools can help artists explore ideas quickly and reduce repetitive work, but I worry that companies may replace human creators simply to save money.", ko: "호기심과 우려가 함께 듭니다. 이런 도구는 예술가가 아이디어를 빠르게 탐색하고 반복 작업을 줄이는 데 도움이 될 수 있지만, 기업이 비용을 줄이려고 창작자를 대체할까 봐 걱정됩니다.", role: "A" },
      { en: "What should be considered when deciding whether AI-generated work can be protected by copyright?", ko: "인공지능이 만든 작품에 저작권을 인정할지 결정할 때 무엇을 고려해야 할까요?", role: "Q" },
      { en: "The key question is how much meaningful human contribution was involved. If a person gave detailed instructions, selected, and edited the output, some protection may be justified. However, models are trained on existing works, so creators must be fairly compensated and their consent should be respected.", ko: "핵심은 사람이 얼마나 의미 있게 기여했는지입니다. 사람이 구체적으로 지시하고 결과물을 고르고 편집했다면 어느 정도 보호가 정당할 수 있습니다. 하지만 모델은 기존 작품으로 학습되므로 창작자에게 정당한 보상이 주어지고 동의가 존중되어야 합니다.", role: "A" },
      { en: "How can young people prepare for careers in a world where AI tools are common?", ko: "인공지능 도구가 흔해진 세상에서 젊은이들은 어떻게 직업을 준비해야 할까요?", role: "Q" },
      { en: "They should learn to use these tools critically instead of depending on them. Skills like asking good questions, judging quality, and combining ideas from different fields will become more valuable. Above all, they should develop their own voice and taste, because those qualities distinguish human creators from machines.", ko: "이런 도구에 의존하기보다 비판적으로 활용하는 법을 배워야 합니다. 좋은 질문을 던지고 품질을 판단하며 여러 분야의 아이디어를 결합하는 능력이 더 중요해질 것입니다. 무엇보다 자신만의 목소리와 안목을 키워야 합니다. 그것이 사람과 기계를 구분해 주기 때문입니다.", role: "A" }
    ],
    vocab: [
      { en: "creator", ko: "창작자" },
      { en: "contribution", ko: "기여, 기여분" },
      { en: "justified", ko: "정당화되는" },
      { en: "compensate", ko: "보상하다" },
      { en: "distinguish", ko: "구별하다, 구분하다" }
    ] },
  { id: "IM-P4-07", level: "IM", part: 4, no: 7, title_ko: "겨울 아이스링크 운영 시간",
    question: "Harbor Ice Rink — Saturday: 10:00 A.M.–8:00 P.M.; Sunday: 12:00–6:00 P.M.; Skates: $5 (children $3); Location: Harbor Park (changed from North Plaza); Closed on Mondays.",
    lines: [
      { en: "What time does the ice rink open on Saturday?", ko: "토요일 아이스링크는 몇 시에 여나요?", role: "Q" },
      { en: "It opens at ten in the morning.", ko: "오전 10시에 열어요.", role: "A" },
      { en: "Is the ice rink at North Plaza?", ko: "아이스링크가 노스 플라자에 있나요?", role: "Q" },
      { en: "Actually, it is at Harbor Park this year. The location has changed from North Plaza.", ko: "사실은 올해 하버 공원에 있어요. 장소가 노스 플라자에서 바뀌었어요.", role: "A" },
      { en: "What are the Saturday and Sunday hours, and how much are skates?", ko: "토요일과 일요일 운영 시간은 각각 언제이고 스케이트 대여비는 얼마인가요?", role: "Q" },
      { en: "Saturday is open from 10 A.M. to 8 P.M., and Sunday is from noon to 6 P.M. Skates are five dollars for adults and three dollars for children.", ko: "토요일은 오전 10시부터 오후 8시까지, 일요일은 낮 12시부터 오후 6시까지예요. 스케이트는 어른 5달러, 어린이 3달러예요.", role: "A" }
    ],
    vocab: [
      { en: "ice rink", ko: "아이스링크, 빙상장" },
      { en: "skates", ko: "스케이트" },
      { en: "location", ko: "장소, 위치" },
      { en: "adult", ko: "성인, 어른" },
      { en: "noon", ko: "정오, 낮 12시" }
    ] },
  { id: "IM-P4-08", level: "IM", part: 4, no: 8, title_ko: "커뮤니티 합창단 연습",
    question: "Riverside Community Choir — Monday: 7:00 P.M., Room 3; Wednesday: 7:30 P.M., Room 5 (changed from Room 3); Concert: Saturday, 6:00 P.M., City Hall; Free to join.",
    lines: [
      { en: "When is the choir practice on Monday?", ko: "월요일 합창단 연습은 몇 시인가요?", role: "Q" },
      { en: "It is at seven in the evening.", ko: "저녁 7시예요.", role: "A" },
      { en: "Is Wednesday practice in Room 3?", ko: "수요일 연습은 3호실에서 하나요?", role: "Q" },
      { en: "Actually, it is in Room 5 now. The room has changed from Room 3.", ko: "사실은 이제 5호실에서 해요. 3호실에서 바뀌었어요.", role: "A" },
      { en: "What time are the Monday and Wednesday practices, and where is the concert?", ko: "월요일과 수요일 연습은 각각 몇 시이고, 연주회는 어디서 하나요?", role: "Q" },
      { en: "Monday practice is at 7 P.M. and Wednesday is at 7:30 P.M. The concert is on Saturday at 6 P.M. at City Hall.", ko: "월요일 연습은 오후 7시, 수요일은 오후 7시 30분이에요. 연주회는 토요일 오후 6시 시청에서 해요.", role: "A" }
    ],
    vocab: [
      { en: "choir", ko: "합창단" },
      { en: "practice", ko: "연습" },
      { en: "concert", ko: "연주회, 공연" },
      { en: "join", ko: "가입하다, 참여하다" },
      { en: "room", ko: "방, 호실" }
    ] },
  { id: "IM-P4-09", level: "IM", part: 4, no: 9, title_ko: "어린이 체스 교실",
    question: "Kids Chess Club — Saturday: 10:00 A.M., Pine Room; Sunday: 11:00 A.M., Pine Room (changed from Oak Room); Fee: $20 for 4 classes; Ages: 7–12.",
    lines: [
      { en: "Where is the children's chess class on Saturday?", ko: "토요일 어린이 체스 교실은 어디에서 하나요?", role: "Q" },
      { en: "It is in the Pine Room at ten in the morning.", ko: "오전 10시에 파인 룸에서 해요.", role: "A" },
      { en: "Is the Sunday class in the Oak Room?", ko: "일요일 수업은 오크 룸에서 하나요?", role: "Q" },
      { en: "Actually, it is in the Pine Room. The room was changed from the Oak Room.", ko: "사실은 파인 룸에서 해요. 오크 룸에서 파인 룸으로 바뀌었어요.", role: "A" },
      { en: "What do the Saturday and Sunday classes cost, and who can join?", ko: "토요일과 일요일 수업 비용은 얼마이고 누가 참여할 수 있나요?", role: "Q" },
      { en: "Both classes cost twenty dollars for four lessons. Children from seven to twelve years old can join.", ko: "두 수업 모두 네 번에 20달러예요. 7살부터 12살까지 아이들이 참여할 수 있어요.", role: "A" }
    ],
    vocab: [
      { en: "chess", ko: "체스" },
      { en: "class", ko: "수업" },
      { en: "ages", ko: "연령대" },
      { en: "lesson", ko: "수업, 레슨" },
      { en: "join", ko: "참여하다" }
    ] },
  { id: "IM-P4-10", level: "IM", part: 4, no: 10, title_ko: "손편지 쓰기 교실",
    question: "Letter Writing Workshop — Saturday: 2:00 P.M., Room 201; Sunday: 11:00 A.M., Room 204 (moved from Room 201); Fee: $12; Materials included.",
    lines: [
      { en: "When does the letter writing workshop start on Saturday?", ko: "토요일 손편지 쓰기 교실은 몇 시에 시작하나요?", role: "Q" },
      { en: "It starts at two in the afternoon.", ko: "오후 2시에 시작해요.", role: "A" },
      { en: "Is the Sunday workshop in Room 201?", ko: "일요일 교실은 201호에서 하나요?", role: "Q" },
      { en: "Actually, it moved to Room 204. The room changed from 201 to 204.", ko: "사실은 204호로 옮겼어요. 201호에서 204호로 바뀌었어요.", role: "A" },
      { en: "What are the times of both classes, and do we need to bring anything?", ko: "두 수업 시간은 각각 언제이고, 무엇을 가져와야 하나요?", role: "Q" },
      { en: "Saturday is at 2 P.M. and Sunday is at 11 A.M. You do not need to bring anything, because materials are included for twelve dollars.", ko: "토요일은 오후 2시, 일요일은 오전 11시예요. 12달러에 재료가 포함되어 있으니 따로 가져올 것은 없어요.", role: "A" }
    ],
    vocab: [
      { en: "workshop", ko: "교실, 워크숍" },
      { en: "moved", ko: "옮겨진" },
      { en: "materials", ko: "재료" },
      { en: "included", ko: "포함된" },
      { en: "bring", ko: "가져오다" }
    ] },
  { id: "IM-P4-11", level: "IM", part: 4, no: 11, title_ko: "무료 세차 봉사 행사",
    question: "Community Car Wash — Sunday: 9:00 A.M.–1:00 P.M., School Parking Lot (changed from Town Square); Free for teachers and seniors; Other cars: $8.",
    lines: [
      { en: "Where is the car wash on Sunday?", ko: "일요일 세차 행사는 어디에서 하나요?", role: "Q" },
      { en: "It is at the school parking lot from nine to one.", ko: "오전 9시부터 오후 1시까지 학교 주차장에서 해요.", role: "A" },
      { en: "Is the car wash at Town Square?", ko: "세차 행사가 타운 스퀘어에서 하나요?", role: "Q" },
      { en: "Actually, it is at the school parking lot. The place changed from Town Square.", ko: "사실은 학교 주차장에서 해요. 장소가 타운 스퀘어에서 바뀌었어요.", role: "A" },
      { en: "How much is the car wash, and who gets it for free?", ko: "세차 비용은 얼마이고 누가 무료로 받나요?", role: "Q" },
      { en: "It is eight dollars for most cars. Teachers and people over sixty-five can get it for free.", ko: "대부분의 차는 8달러예요. 선생님과 65세 이상 어르신은 무료로 받을 수 있어요.", role: "A" }
    ],
    vocab: [
      { en: "car wash", ko: "세차" },
      { en: "parking lot", ko: "주차장" },
      { en: "square", ko: "광장" },
      { en: "senior", ko: "어르신, 노인" },
      { en: "free", ko: "무료의" }
    ] },
  { id: "IM-P4-12", level: "IM", part: 4, no: 12, title_ko: "아침 등산 모임",
    question: "Morning Hiking Group — Sunday: 6:00 A.M., East Gate; Distance: 5 km; Meeting Point: East Gate (changed from West Gate); Free; Bring water.",
    lines: [
      { en: "What time does the hiking group meet on Sunday?", ko: "일요일 등산 모임은 몇 시에 만나나요?", role: "Q" },
      { en: "We meet at six in the morning.", ko: "아침 6시에 만나요.", role: "A" },
      { en: "Do we meet at the West Gate?", ko: "웨스트 게이트에서 만나나요?", role: "Q" },
      { en: "Actually, we meet at the East Gate now. The meeting point changed from the West Gate.", ko: "사실은 이제 이스트 게이트에서 만나요. 만나는 곳이 웨스트 게이트에서 바뀌었어요.", role: "A" },
      { en: "How long is the hike, and what should I bring?", ko: "등산 코스는 얼마나 길고 무엇을 가져와야 하나요?", role: "Q" },
      { en: "It is about five kilometers and takes two hours. It is free, but please bring water and wear good shoes.", ko: "5킬로미터 정도이고 두 시간 걸려요. 무료지만 물을 챙겨 오시고 편한 신발을 신어 주세요.", role: "A" }
    ],
    vocab: [
      { en: "hiking", ko: "등산, 하이킹" },
      { en: "meet", ko: "만나다" },
      { en: "gate", ko: "문, 출입구" },
      { en: "distance", ko: "거리" },
      { en: "kilometer", ko: "킬로미터" }
    ] },
  { id: "IM-P4-13", level: "IM", part: 4, no: 13, title_ko: "주말 플리마켓 이용 안내",
    question: "Riverside Flea Market — Saturday: 9:00 A.M.–3:00 P.M.; Booth Fee: $15 (changed from $10); Location: Riverside Park; Setup at 8:00 A.M.",
    lines: [
      { en: "When does the flea market open on Saturday?", ko: "토요일 플리마켓은 몇 시에 여나요?", role: "Q" },
      { en: "It opens at nine in the morning and closes at three.", ko: "오전 9시에 열고 오후 3시에 닫아요.", role: "A" },
      { en: "Is the booth fee ten dollars?", ko: "부스 이용료가 10달러인가요?", role: "Q" },
      { en: "Actually, it is fifteen dollars this year. The fee changed from ten dollars.", ko: "사실은 올해 15달러예요. 이용료가 10달러에서 바뀌었어요.", role: "A" },
      { en: "Where is the market, and when can sellers set up?", ko: "시장은 어디서 열리고 판매자는 언제 준비할 수 있나요?", role: "Q" },
      { en: "It is at Riverside Park. Sellers can set up their tables at eight in the morning.", ko: "리버사이드 공원에서 열어요. 판매자는 아침 8시에 테이블을 준비할 수 있어요.", role: "A" }
    ],
    vocab: [
      { en: "flea market", ko: "벼룩시장, 플리마켓" },
      { en: "booth", ko: "부스, 판매대" },
      { en: "fee", ko: "요금, 이용료" },
      { en: "seller", ko: "판매자" },
      { en: "set up", ko: "설치하다, 준비하다" }
    ] },
  { id: "IM-P4-14", level: "IM", part: 4, no: 14, title_ko: "세탁소 주말 픽업 안내",
    question: "Bright Clean Laundry — Saturday: 9:00 A.M.–5:00 P.M.; Sunday: 10:00 A.M.–2:00 P.M. (changed from closed); Pickup Fee: $2; Location: Oak Street.",
    lines: [
      { en: "What are the Saturday hours at Bright Clean Laundry?", ko: "브라이트 클린 세탁소의 토요일 운영 시간은 어떻게 되나요?", role: "Q" },
      { en: "We are open from nine in the morning to five in the afternoon.", ko: "오전 9시부터 오후 5시까지 열어요.", role: "A" },
      { en: "Is the laundry closed on Sunday?", ko: "일요일에는 문을 닫나요?", role: "Q" },
      { en: "Actually, we are open on Sunday now. We changed from closed to ten to two.", ko: "사실은 이제 일요일에도 열어요. 휴무에서 오전 10시부터 오후 2시까지로 바뀌었어요.", role: "A" },
      { en: "How much is pickup, and where is the shop?", ko: "픽업 서비스는 얼마이고 가게는 어디에 있나요?", role: "Q" },
      { en: "Pickup is two dollars. The shop is on Oak Street, next to the flower shop.", ko: "픽업은 2달러예요. 가게는 꽃집 옆 오크 가에 있어요.", role: "A" }
    ],
    vocab: [
      { en: "laundry", ko: "세탁소, 빨래" },
      { en: "closed", ko: "문을 닫은, 휴무인" },
      { en: "pickup", ko: "찾아가는 서비스, 픽업" },
      { en: "shop", ko: "가게" },
      { en: "next to", ko: "~옆에" }
    ] },
  { id: "IM-P4-15", level: "IM", part: 4, no: 15, title_ko: "주말 테니스 코트 예약",
    question: "Valley Tennis Courts — Saturday: $8 per hour; Sunday: $10 per hour (changed from $12); Hours: 7:00 A.M.–9:00 P.M.; Book online or at the office.",
    lines: [
      { en: "How much does a tennis court cost on Saturday?", ko: "토요일 테니스 코트는 한 시간에 얼마인가요?", role: "Q" },
      { en: "It is eight dollars per hour.", ko: "한 시간에 8달러예요.", role: "A" },
      { en: "Is Sunday twelve dollars per hour?", ko: "일요일은 한 시간에 12달러인가요?", role: "Q" },
      { en: "Actually, Sunday is ten dollars now. The price changed from twelve dollars.", ko: "사실은 이제 일요일이 10달러예요. 가격이 12달러에서 바뀌었어요.", role: "A" },
      { en: "What are the court hours, and how can I book one?", ko: "코트 운영 시간은 언제이고 어떻게 예약하나요?", role: "Q" },
      { en: "The courts are open from seven in the morning to nine at night. You can book online or at the office.", ko: "코트는 아침 7시부터 밤 9시까지 열어요. 온라인이나 사무실에서 예약할 수 있어요.", role: "A" }
    ],
    vocab: [
      { en: "tennis court", ko: "테니스 코트" },
      { en: "per hour", ko: "한 시간당" },
      { en: "price", ko: "가격" },
      { en: "book", ko: "예약하다" },
      { en: "office", ko: "사무실" }
    ] },
  { id: "IH-P4-07", level: "IH", part: 4, no: 7, title_ko: "시립 동물원 야간 개장",
    question: "City Zoo Summer Nights — Friday: 6:00 P.M.–9:30 P.M.; Saturday: 5:30 P.M.–9:30 P.M. (changed from 7:00 P.M.); Last entry: 8:30 P.M.; Members free, others $9; Lion talk at 7:00 P.M. in the outdoor theater.",
    lines: [
      { en: "What time does the zoo open on Friday evening?", ko: "금요일 저녁 동물원은 몇 시에 문을 여나요?", role: "Q" },
      { en: "It opens at six p.m. and closes at nine thirty.", ko: "오후 6시에 열고 오후 9시 30분에 닫아요.", role: "A" },
      { en: "Does the zoo open at seven p.m. on Saturday?", ko: "토요일에는 오후 7시에 여나요?", role: "Q" },
      { en: "Actually, it opens at five thirty now. The opening time changed from seven to five thirty.", ko: "사실은 이제 오후 5시 30분에 열어요. 개장 시간이 7시에서 5시 30분으로 바뀌었어요.", role: "A" },
      { en: "What time is the lion talk, and where is it held?", ko: "사자 이야기 행사는 몇 시에 어디서 하나요?", role: "Q" },
      { en: "The lion talk is at seven p.m. in the outdoor theater. Please remember that the last entry is at eight thirty.", ko: "사자 이야기는 오후 7시 야외 극장에서 해요. 마지막 입장은 오후 8시 30분이라는 점도 기억해 주세요.", role: "A" }
    ],
    vocab: [
      { en: "summer nights", ko: "여름 야간 개장" },
      { en: "last entry", ko: "마지막 입장" },
      { en: "outdoor theater", ko: "야외 극장" },
      { en: "opening time", ko: "개장 시간" },
      { en: "changed", ko: "바뀐, 변경된" }
    ] },
  { id: "IH-P4-08", level: "IH", part: 4, no: 8, title_ko: "시민 오케스트라 오디션",
    question: "Northside Civic Orchestra — Auditions: Saturday, 1:00 P.M., Music Hall; Sunday callbacks: 3:00 P.M., Room 12 (changed from Room 8); Prepare: one short piece; Results by email.",
    lines: [
      { en: "When and where are the orchestra auditions?", ko: "오케스트라 오디션은 언제 어디서 하나요?", role: "Q" },
      { en: "The first auditions are on Saturday at one p.m. in the Music Hall.", ko: "첫 오디션은 토요일 오후 1시 뮤직 홀에서 해요.", role: "A" },
      { en: "Are Sunday callbacks in Room 8?", ko: "일요일 2차 오디션은 8호실에서 하나요?", role: "Q" },
      { en: "Actually, the callbacks are in Room 12. The room changed from Room 8.", ko: "사실은 2차 오디션이 12호실에서 진행돼요. 8호실에서 바뀌었어요.", role: "A" },
      { en: "What should musicians prepare for the audition?", ko: "연주자들은 오디션을 위해 무엇을 준비해야 하나요?", role: "Q" },
      { en: "You need to prepare one short piece of your choice and bring two copies of the music. The result will be sent by email.", ko: "원하는 짧은 곡 한 개를 준비하고 악보 두 부를 가져오세요. 결과는 이메일로 보내 드려요.", role: "A" }
    ],
    vocab: [
      { en: "civic orchestra", ko: "시민 오케스트라" },
      { en: "audition", ko: "오디션" },
      { en: "callback", ko: "2차 오디션, 재시험" },
      { en: "piece", ko: "곡, 작품" },
      { en: "result", ko: "결과" }
    ] },
  { id: "IH-P4-09", level: "IH", part: 4, no: 9, title_ko: "겨울 스키 강습 일정",
    question: "Pine Ridge Ski School — Saturday: Beginner class 9:00 A.M., Intermediate 11:00 A.M.; Sunday: Kids class 10:00 A.M. (changed from 9:00 A.M.); Meet at the Ski Shop; Rental: $20.",
    lines: [
      { en: "What time is the beginner ski class on Saturday?", ko: "토요일 초급 스키 강습은 몇 시인가요?", role: "Q" },
      { en: "The beginner class starts at nine in the morning at the Ski Shop.", ko: "초급 강습은 아침 9시 스키 숍에서 시작해요.", role: "A" },
      { en: "Does the kids class start at nine a.m. on Sunday?", ko: "일요일 어린이 강습은 오전 9시에 시작하나요?", role: "Q" },
      { en: "Actually, it starts at ten a.m. on Sunday. The time changed from nine to ten.", ko: "사실은 일요일에 오전 10시에 시작해요. 시간이 9시에서 10시로 바뀌었어요.", role: "A" },
      { en: "How much is ski rental, and where do students meet?", ko: "스키 대여는 얼마이고 학생들은 어디서 만나나요?", role: "Q" },
      { en: "Rental is twenty dollars, and all classes meet in front of the Ski Shop fifteen minutes early.", ko: "대여비는 20달러이고 모든 강습은 15분 전 스키 숍 앞에서 모여요.", role: "A" }
    ],
    vocab: [
      { en: "ski", ko: "스키, 스키를 타다" },
      { en: "beginner", ko: "초급자, 초보" },
      { en: "intermediate", ko: "중급의" },
      { en: "rental", ko: "대여, 임대" },
      { en: "meet", ko: "모이다, 만나다" }
    ] },
  { id: "IH-P4-10", level: "IH", part: 4, no: 10, title_ko: "대학 입학 설명회",
    question: "Greenwood College Open House — Saturday: Welcome 9:30 A.M., Main Hall; Campus tours 11:00 A.M.; Financial Aid talk 1:00 P.M. (moved from 2:00 P.M.); Parking: Lot C.",
    lines: [
      { en: "What time does the college open house begin?", ko: "대학 입학 설명회는 몇 시에 시작하나요?", role: "Q" },
      { en: "It begins at nine thirty a.m. with a welcome talk in the Main Hall.", ko: "오전 9시 30분 메인 홀 환영사로 시작해요.", role: "A" },
      { en: "Is the financial aid talk at two p.m.?", ko: "학비 지원 설명회는 오후 2시인가요?", role: "Q" },
      { en: "Actually, it moved to the afternoon at one. The time changed from two to one.", ko: "사실은 오후 1시로 옮겨졌어요. 시간이 2시에서 1시로 바뀌었어요.", role: "A" },
      { en: "When are the campus tours, and where should visitors park?", ko: "캠퍼스 투어는 언제이고 방문객은 어디에 주차해야 하나요?", role: "Q" },
      { en: "Campus tours start at eleven a.m., and visitors should park in Lot C behind the library.", ko: "캠퍼스 투어는 오전 11시에 시작하고 방문객은 도서관 뒤 C 주차장에 주차해 주세요.", role: "A" }
    ],
    vocab: [
      { en: "open house", ko: "설명회, 개방 행사" },
      { en: "campus tour", ko: "캠퍼스 투어" },
      { en: "financial aid", ko: "학비 지원, 장학금" },
      { en: "welcome", ko: "환영사, 환영" },
      { en: "park", ko: "주차하다" }
    ] },
  { id: "IH-P4-11", level: "IH", part: 4, no: 11, title_ko: "미술 공예 박람회",
    question: "Spring Craft Fair — Saturday: 10:00 A.M.–6:00 P.M., Convention Hall; Sunday: 10:00 A.M.–5:00 P.M.; Woodworking demo 2:00 P.M. (changed from 1:00 P.M.); Free entry.",
    lines: [
      { en: "Where is the Spring Craft Fair held?", ko: "봄 공예 박람회는 어디에서 열리나요?", role: "Q" },
      { en: "It is held at the Convention Hall on Saturday and Sunday.", ko: "토요일과 일요일 컨벤션 홀에서 열려요.", role: "A" },
      { en: "Is the woodworking demonstration at one p.m.?", ko: "목공 시연은 오후 1시인가요?", role: "Q" },
      { en: "Actually, it is at two p.m. on Saturday. The time changed from one to two.", ko: "사실은 토요일 오후 2시예요. 시간이 1시에서 2시로 바뀌었어요.", role: "A" },
      { en: "What are the fair hours on both days, and is there an entry fee?", ko: "이틀 행사 시간은 각각 어떻게 되고 입장료가 있나요?", role: "Q" },
      { en: "Saturday is open from ten to six, and Sunday from ten to five. Entry is free for everyone.", ko: "토요일은 10시부터 6시까지, 일요일은 10시부터 5시까지예요. 입장은 모두 무료예요.", role: "A" }
    ],
    vocab: [
      { en: "craft fair", ko: "공예 박람회" },
      { en: "convention hall", ko: "컨벤션 홀, 전시장" },
      { en: "demonstration", ko: "시연, 시범" },
      { en: "entry", ko: "입장" },
      { en: "free", ko: "무료의" }
    ] },
  { id: "IH-P4-12", level: "IH", part: 4, no: 12, title_ko: "지역 수영 대회 자원봉사 일정",
    question: "Bay Swim Meet Volunteers — Saturday: 7:00 A.M. check-in, Pool Entrance; Sunday: 8:00 A.M. (changed from 7:00 A.M.); Briefing 30 minutes before; Shifts 4 hours.",
    lines: [
      { en: "What time should volunteers check in on Saturday?", ko: "토요일 자원봉사자는 몇 시에 도착해야 하나요?", role: "Q" },
      { en: "Please check in at seven a.m. at the pool entrance.", ko: "오전 7시 수영장 입구에서 도착 확인을 해 주세요.", role: "A" },
      { en: "Is Sunday check-in also at seven a.m.?", ko: "일요일 도착 시간도 오전 7시인가요?", role: "Q" },
      { en: "Actually, Sunday check-in is at eight a.m. The time changed from seven to eight.", ko: "사실은 일요일 도착 시간이 오전 8시예요. 7시에서 8시로 바뀌었어요.", role: "A" },
      { en: "How long is each shift, and when is the briefing?", ko: "근무 시간은 얼마나 되고 사전 교육은 언제 하나요?", role: "Q" },
      { en: "Each shift lasts four hours, and the briefing is thirty minutes before your shift starts.", ko: "근무는 한 조당 4시간이고 사전 교육은 근무 시작 30분 전에 해요.", role: "A" }
    ],
    vocab: [
      { en: "volunteer", ko: "자원봉사자" },
      { en: "check in", ko: "도착 확인하다, 등록하다" },
      { en: "briefing", ko: "사전 설명, 브리핑" },
      { en: "shift", ko: "근무 조, 교대 시간" },
      { en: "pool", ko: "수영장" }
    ] },
  { id: "IH-P4-13", level: "IH", part: 4, no: 13, title_ko: "사진 동호회 전시 준비 일정",
    question: "Photo Club Exhibition — Print drop-off: Wednesday 5:00–8:00 P.M., Art Room; Frame night: Thursday 6:30 P.M., Art Room (changed from Studio 2); Opening: Saturday 4:00 P.M.",
    lines: [
      { en: "When can members drop off their photos for the exhibition?", ko: "회원들은 전시 사진을 언제 제출할 수 있나요?", role: "Q" },
      { en: "Members can bring prints on Wednesday between five and eight p.m. at the Art Room.", ko: "회원은 수요일 오후 5시부터 8시까지 아트 룸에 인화 사진을 가져오면 돼요.", role: "A" },
      { en: "Is frame night in Studio 2?", ko: "액자 작업의 밤은 스튜디오 2에서 하나요?", role: "Q" },
      { en: "Actually, it is in the Art Room this time. The place changed from Studio 2.", ko: "사실은 이번에는 아트 룸에서 해요. 장소가 스튜디오 2에서 바뀌었어요.", role: "A" },
      { en: "What time does frame night start, and when is the exhibition opening?", ko: "액자 작업은 몇 시에 시작하고 전시 개막은 언제인가요?", role: "Q" },
      { en: "Frame night starts at six thirty p.m. on Thursday, and the opening is on Saturday at four p.m.", ko: "액자 작업은 목요일 오후 6시 30분에 시작하고 개막은 토요일 오후 4시예요.", role: "A" }
    ],
    vocab: [
      { en: "drop off", ko: "맡기다, 제출하다" },
      { en: "print", ko: "인화 사진, 인쇄물" },
      { en: "frame", ko: "액자, 틀" },
      { en: "exhibition", ko: "전시회" },
      { en: "opening", ko: "개막" }
    ] },
  { id: "IH-P4-14", level: "IH", part: 4, no: 14, title_ko: "주말 건축 모형 교실",
    question: "Mini City Model Workshop — Saturday: 10:00 A.M., Design Lab; Sunday: 1:00 P.M., Design Lab (changed from Room 4); Fee: $18; Ages 10 and up; Register by Thursday.",
    lines: [
      { en: "When does the model building workshop start on Saturday?", ko: "토요일 모형 만들기 교실은 몇 시에 시작하나요?", role: "Q" },
      { en: "It starts at ten in the morning in the Design Lab.", ko: "오전 10시 디자인 랩에서 시작해요.", role: "A" },
      { en: "Is Sunday's workshop in Room 4?", ko: "일요일 교실은 4호실에서 하나요?", role: "Q" },
      { en: "Actually, Sunday's workshop is in the Design Lab too. The room changed from Room 4.", ko: "사실은 일요일 교실도 디자인 랩에서 해요. 4호실에서 바뀌었어요.", role: "A" },
      { en: "How much is the fee, and who can take the class?", ko: "수강료는 얼마이고 누가 들을 수 있나요?", role: "Q" },
      { en: "The fee is eighteen dollars, and children ten years old and older can join. Please register by Thursday.", ko: "수강료는 18달러이고 10살 이상이면 참여할 수 있어요. 목요일까지 등록해 주세요.", role: "A" }
    ],
    vocab: [
      { en: "model", ko: "모형, 모델" },
      { en: "design lab", ko: "디자인 랩, 설계실" },
      { en: "fee", ko: "수강료, 요금" },
      { en: "register", ko: "등록하다" },
      { en: "and up", ko: "~이상" }
    ] },
  { id: "IH-P4-15", level: "IH", part: 4, no: 15, title_ko: "시민 정원 가꾸기 워크숍",
    question: "Community Garden Workshop — Saturday: 9:30 A.M., Greenhouse; Sunday: 10:30 A.M., Greenhouse (changed from 9:30 A.M.); Tools provided; Bring gloves; Free for residents.",
    lines: [
      { en: "Where is the community garden workshop held on Saturday?", ko: "토요일 정원 가꾸기 워크숍은 어디에서 하나요?", role: "Q" },
      { en: "It is at the Greenhouse at nine thirty a.m.", ko: "오전 9시 30분 그린하우스에서 해요.", role: "A" },
      { en: "Does the Sunday workshop start at nine thirty?", ko: "일요일 워크숍도 9시 30분에 시작하나요?", role: "Q" },
      { en: "Actually, Sunday starts at ten thirty a.m. The time changed from nine thirty to ten thirty.", ko: "사실은 일요일은 오전 10시 30분에 시작해요. 9시 30분에서 10시 30분으로 바뀌었어요.", role: "A" },
      { en: "Do we need to bring tools, and is there a cost?", ko: "도구를 가져가야 하나요, 그리고 비용이 있나요?", role: "Q" },
      { en: "Tools are provided, but please bring your own gloves. The workshop is free for local residents.", ko: "도구는 제공되지만 장갑은 직접 챙겨 주세요. 지역 주민에게는 무료예요.", role: "A" }
    ],
    vocab: [
      { en: "greenhouse", ko: "온실, 그린하우스" },
      { en: "tool", ko: "도구, 공구" },
      { en: "provide", ko: "제공하다" },
      { en: "gloves", ko: "장갑" },
      { en: "local resident", ko: "지역 주민" }
    ] },
  { id: "AL-P4-07", level: "AL", part: 4, no: 7, title_ko: "미래 교통 박람회",
    question: "Future Mobility Expo — Thursday: Opening 10:00 A.M., Hall B (changed from Hall A); Autonomous Bus Demo 1:30 P.M.; Friday: Policy Panel 11:00 A.M., Room 301; Registration free for students; Public day Saturday 9:00 A.M.–5:00 P.M.",
    lines: [
      { en: "When and where does the Future Mobility Expo open on Thursday?", ko: "목요일 미래 교통 박람회는 언제 어디서 개막하나요?", role: "Q" },
      { en: "The opening ceremony begins at ten a.m. in Hall B.", ko: "개막식은 오전 10시 B홀에서 시작합니다.", role: "A" },
      { en: "I understood the opening ceremony would be in Hall A.", ko: "개막식이 A홀에서 열린다고 알고 있었는데요.", role: "Q" },
      { en: "Actually, it has been moved to Hall B because more exhibitors are expected. The venue changed from Hall A to Hall B.", ko: "사실은 더 많은 전시 업체가 참가할 예정이라 B홀로 옮겨졌습니다. 장소가 A홀에서 B홀로 변경되었습니다.", role: "A" },
      { en: "Could you tell me about the autonomous bus demonstration and the Friday policy panel?", ko: "자율주행 버스 시연과 금요일 정책 토론에 대해 알려 주시겠어요?", role: "Q" },
      { en: "Certainly. The autonomous bus demonstration is at one thirty p.m. on Thursday, and the policy panel is at eleven a.m. on Friday in Room 301. Registration is free for students.", ko: "물론입니다. 자율주행 버스 시연은 목요일 오후 1시 30분에, 정책 토론은 금요일 오전 11시 301호에서 열립니다. 학생은 무료로 등록할 수 있습니다.", role: "A" }
    ],
    vocab: [
      { en: "expo", ko: "박람회" },
      { en: "exhibitor", ko: "참가 업체, 전시자" },
      { en: "venue", ko: "장소, 행사장" },
      { en: "autonomous", ko: "자율주행의, 자율적인" },
      { en: "demonstration", ko: "시연" }
    ] },
  { id: "AL-P4-08", level: "AL", part: 4, no: 8, title_ko: "시민 참여 예산 설명회",
    question: "Participatory Budgeting Forum — Wednesday: 7:00 P.M., Civic Center; Neighborhood Grants Q&A 8:00 P.M.; Saturday Workshop 10:00 A.M. (changed from 11:00 A.M.), Room 105; Voting opens Monday.",
    lines: [
      { en: "When is the participatory budgeting forum this week?", ko: "이번 주 시민 참여 예산 설명회는 언제인가요?", role: "Q" },
      { en: "It is on Wednesday at seven p.m. at the Civic Center.", ko: "수요일 오후 7시 시민회관에서 열립니다.", role: "A" },
      { en: "Is the Saturday workshop at eleven in the morning?", ko: "토요일 워크숍은 오전 11시인가요?", role: "Q" },
      { en: "Actually, it now starts at ten a.m. The time was changed from eleven to ten.", ko: "사실은 이제 오전 10시에 시작합니다. 시간이 11시에서 10시로 변경되었습니다.", role: "A" },
      { en: "What happens after the main forum, and when can residents vote?", ko: "본 설명회 이후에는 어떤 일이 있고 주민들은 언제 투표할 수 있나요?", role: "Q" },
      { en: "A neighborhood grants question-and-answer session follows at eight p.m., and the Saturday workshop is in Room 105. Online voting opens next Monday and runs for two weeks.", ko: "오후 8시에는 지역 보조금 질의응답이 이어지고 토요일 워크숍은 105호에서 열립니다. 온라인 투표는 다음 주 월요일에 시작해 2주간 진행됩니다.", role: "A" }
    ],
    vocab: [
      { en: "participatory", ko: "참여형의, 시민 참여의" },
      { en: "budgeting", ko: "예산 편성" },
      { en: "civic center", ko: "시민회관" },
      { en: "grant", ko: "보조금, 지원금" },
      { en: "voting", ko: "투표" }
    ] },
  { id: "AL-P4-09", level: "AL", part: 4, no: 9, title_ko: "지역 예술 기금 심사 일정",
    question: "Regional Arts Fund Review — Tuesday: Panel Session 1:00 P.M., Gallery Annex (changed from Conference Room); Thursday: Final Decisions 3:00 P.M.; Public presentations Friday 9:30 A.M.; Applicants notified by November 20.",
    lines: [
      { en: "Where is the first Arts Fund panel session on Tuesday?", ko: "화요일 첫 예술 기금 심사는 어디에서 열리나요?", role: "Q" },
      { en: "It takes place at one p.m. in the Gallery Annex.", ko: "오후 1시 갤러리 별관에서 열립니다.", role: "A" },
      { en: "Wasn't the panel session scheduled in the Conference Room?", ko: "심사가 회의실에서 예정되어 있지 않았나요?", role: "Q" },
      { en: "Actually, it was moved to the Gallery Annex to accommodate the public. The location changed from the Conference Room.", ko: "사실은 주민 공개를 위해 갤러리 별관으로 옮겨졌습니다. 장소가 회의실에서 변경되었습니다.", role: "A" },
      { en: "What are the dates for the final decisions, public presentations, and applicant notifications?", ko: "최종 결정, 공개 발표, 신청자 통보 날짜는 각각 언제인가요?", role: "Q" },
      { en: "The final decisions are on Thursday at three p.m., public presentations are Friday at nine thirty a.m., and applicants will be notified by November twentieth.", ko: "최종 결정은 목요일 오후 3시, 공개 발표는 금요일 오전 9시 30분이며 신청자에게는 11월 20일까지 통보됩니다.", role: "A" }
    ],
    vocab: [
      { en: "panel", ko: "심사위원단, 패널" },
      { en: "annex", ko: "별관, 부속 건물" },
      { en: "accommodate", ko: "수용하다, 편의를 도모하다" },
      { en: "notification", ko: "통보, 알림" },
      { en: "applicant", ko: "신청자" }
    ] },
  { id: "AL-P4-10", level: "AL", part: 4, no: 10, title_ko: "재생 에너지 투자 포럼",
    question: "Renewable Energy Investment Forum — Friday: Registration 8:30 A.M., Riverfront Hotel; Keynote 9:15 A.M., Grand Ballroom (changed from East Hall); Solar Panel 2:00 P.M.; Investor Meetings 4:30 P.M.; Fee $75.",
    lines: [
      { en: "What time does registration open for the renewable energy forum?", ko: "재생 에너지 포럼 등록은 몇 시에 시작하나요?", role: "Q" },
      { en: "Registration opens at eight thirty a.m. at the Riverfront Hotel.", ko: "오전 8시 30분 리버프런트 호텔에서 등록을 시작합니다.", role: "A" },
      { en: "Is the keynote speech in the East Hall?", ko: "기조연설은 이스트 홀에서 하나요?", role: "Q" },
      { en: "Actually, it is in the Grand Ballroom this year. The venue changed from the East Hall.", ko: "사실은 올해 그랜드 볼룸에서 진행됩니다. 장소가 이스트 홀에서 변경되었습니다.", role: "A" },
      { en: "Could you confirm the afternoon schedule and the registration fee?", ko: "오후 일정과 등록비를 확인해 주시겠어요?", role: "Q" },
      { en: "The solar panel begins at two p.m., followed by investor meetings at four thirty p.m. The registration fee is seventy-five dollars, including lunch and all materials.", ko: "태양광 패널은 오후 2시에 시작하고 오후 4시 30분에 투자자 미팅이 이어집니다. 등록비는 점심과 모든 자료를 포함해 75달러입니다.", role: "A" }
    ],
    vocab: [
      { en: "renewable energy", ko: "재생 에너지" },
      { en: "keynote", ko: "기조연설" },
      { en: "panel", ko: "토론회, 패널" },
      { en: "registration fee", ko: "등록비" },
      { en: "confirm", ko: "확인하다" }
    ] },
  { id: "AL-P4-11", level: "AL", part: 4, no: 11, title_ko: "디지털 인문학 워크숍",
    question: "Digital Humanities Workshop — Monday: Introduction 10:00 A.M., Library Lab 2; Tuesday: Text Analysis 1:30 P.M. (changed from 10:00 A.M.); Wednesday: Project Showcase 3:00 P.M.; Free; Laptop required.",
    lines: [
      { en: "When does the Digital Humanities Workshop begin on Monday?", ko: "월요일 디지털 인문학 워크숍은 몇 시에 시작하나요?", role: "Q" },
      { en: "It begins at ten a.m. in Library Lab 2.", ko: "오전 10시 도서관 2호 실습실에서 시작합니다.", role: "A" },
      { en: "Is Tuesday's text analysis session at ten in the morning?", ko: "화요일 텍스트 분석 수업은 오전 10시인가요?", role: "Q" },
      { en: "Actually, it has been moved to one thirty p.m. The time changed from ten to one thirty.", ko: "사실은 오후 1시 30분으로 옮겨졌습니다. 시간이 10시에서 1시 30분으로 변경되었습니다.", role: "A" },
      { en: "What is scheduled for Wednesday, and do participants need to bring anything?", ko: "수요일에는 무엇이 예정되어 있고 참가자는 무엇을 준비해야 하나요?", role: "Q" },
      { en: "Wednesday is the project showcase at three p.m. The workshop is free, but you must bring your own laptop.", ko: "수요일 오후 3시에는 프로젝트 발표회가 있습니다. 워크숍은 무료이지만 개인 노트북은 꼭 가져와야 합니다.", role: "A" }
    ],
    vocab: [
      { en: "humanities", ko: "인문학" },
      { en: "text analysis", ko: "텍스트 분석" },
      { en: "showcase", ko: "발표회, 전시" },
      { en: "participant", ko: "참가자" },
      { en: "laptop", ko: "노트북" }
    ] },
  { id: "AL-P4-12", level: "AL", part: 4, no: 12, title_ko: "도시 물 순환 심포지엄",
    question: "Urban Water Symposium — Thursday: 9:00 A.M.–4:30 P.M., Conference Center; Flood Modeling Talk 10:30 A.M., Hall 2 (changed from Hall 1); Field Visit Friday 9:00 A.M.; Advance registration required.",
    lines: [
      { en: "Where and when is the Urban Water Symposium held?", ko: "도시 물 순환 심포지엄은 언제 어디서 열리나요?", role: "Q" },
      { en: "It is on Thursday from nine a.m. to four thirty p.m. at the Conference Center.", ko: "목요일 오전 9시부터 오후 4시 30분까지 컨퍼런스 센터에서 열립니다.", role: "A" },
      { en: "Is the flood modeling talk in Hall 1?", ko: "홍수 모델링 강연은 1홀에서 하나요?", role: "Q" },
      { en: "Actually, it is in Hall 2 because of the larger audience. The room changed from Hall 1.", ko: "사실은 청중이 많아 2홀에서 진행합니다. 장소가 1홀에서 변경되었습니다.", role: "A" },
      { en: "What time does the flood modeling talk start, and what is planned for Friday?", ko: "홍수 모델링 강연은 몇 시에 시작하고 금요일에는 무엇이 예정되어 있나요?", role: "Q" },
      { en: "The talk starts at ten thirty a.m., and a field visit to the water treatment plant is on Friday at nine a.m. Advance registration is required for both.", ko: "강연은 오전 10시 30분에 시작하고 정수장 현장 견학은 금요일 오전 9시에 있습니다. 두 행사 모두 사전 등록이 필요합니다.", role: "A" }
    ],
    vocab: [
      { en: "symposium", ko: "심포지엄, 학술 토론회" },
      { en: "flood modeling", ko: "홍수 모델링" },
      { en: "field visit", ko: "현장 견학" },
      { en: "water treatment plant", ko: "정수장, 하수 처리장" },
      { en: "advance registration", ko: "사전 등록" }
    ] },
  { id: "AL-P4-13", level: "AL", part: 4, no: 13, title_ko: "중소기업 수출 상담회",
    question: "Small Business Export Fair — Wednesday: 10:00 A.M.–5:00 P.M., Trade Center; Buyer Meetings 1:00 P.M., Room 205 (changed from Room 202); Thursday: Logistics Seminar 11:00 A.M.; Free for registered companies.",
    lines: [
      { en: "When does the Small Business Export Fair open?", ko: "중소기업 수출 상담회는 언제 시작하나요?", role: "Q" },
      { en: "It opens at ten a.m. on Wednesday at the Trade Center and runs until five p.m.", ko: "수요일 오전 10시 트레이드 센터에서 시작해 오후 5시까지 열립니다.", role: "A" },
      { en: "Are the buyer meetings in Room 202?", ko: "구매자 상담은 202호에서 하나요?", role: "Q" },
      { en: "Actually, they are in Room 205 this year. The room changed from 202 to 205.", ko: "사실은 올해 205호에서 진행합니다. 장소가 202호에서 205호로 변경되었습니다.", role: "A" },
      { en: "When are the buyer meetings and the logistics seminar?", ko: "구매자 상담과 물류 세미나는 각각 언제인가요?", role: "Q" },
      { en: "Buyer meetings begin at one p.m. on Wednesday, and the logistics seminar is on Thursday at eleven a.m. Registration is free for registered companies.", ko: "구매자 상담은 수요일 오후 1시에 시작하고 물류 세미나는 목요일 오전 11시에 있습니다. 등록된 기업은 무료로 참가할 수 있습니다.", role: "A" }
    ],
    vocab: [
      { en: "export", ko: "수출" },
      { en: "buyer", ko: "구매자, 바이어" },
      { en: "logistics", ko: "물류" },
      { en: "seminar", ko: "세미나" },
      { en: "registered", ko: "등록된" }
    ] },
  { id: "AL-P4-14", level: "AL", part: 4, no: 14, title_ko: "박물관 기증 유물 전시 개막",
    question: "Harbor Museum Donation Exhibition — Friday: Press Preview 4:00 P.M., East Gallery; Public Opening Saturday 10:00 A.M.; Curator Talk 2:00 P.M. (moved from 1:00 P.M.); Free with museum ticket.",
    lines: [
      { en: "When is the press preview for the donation exhibition?", ko: "기증 유물 전시 언론 공개는 언제인가요?", role: "Q" },
      { en: "The press preview is on Friday at four p.m. in the East Gallery.", ko: "언론 공개는 금요일 오후 4시 동쪽 갤러리에서 있습니다.", role: "A" },
      { en: "Did the curator talk move from one p.m. to two p.m.?", ko: "큐레이터 해설이 오후 1시에서 2시로 옮겨졌나요?", role: "Q" },
      { en: "Yes, exactly. The talk was moved from one p.m. to two p.m. on Saturday.", ko: "네, 맞습니다. 해설은 토요일 오후 1시에서 오후 2시로 옮겨졌습니다.", role: "A" },
      { en: "What time does the exhibition open to the public, and is there an extra fee?", ko: "전시는 몇 시에 일반에 공개되고 추가 요금이 있나요?", role: "Q" },
      { en: "It opens to the public on Saturday at ten a.m. Admission is free with a regular museum ticket.", ko: "토요일 오전 10시에 일반에 공개됩니다. 일반 박물관 입장권이 있으면 추가 요금 없이 관람할 수 있습니다.", role: "A" }
    ],
    vocab: [
      { en: "donation", ko: "기증, 기부" },
      { en: "press preview", ko: "언론 공개, 사전 공개" },
      { en: "curator", ko: "큐레이터, 학예사" },
      { en: "public", ko: "일반 대중" },
      { en: "admission", ko: "입장료, 입장" }
    ] },
  { id: "AL-P4-15", level: "AL", part: 4, no: 15, title_ko: "시민 과학 프로젝트 설명회",
    question: "Citizen Science Project Briefing — Saturday: Orientation 10:00 A.M., Science Center; Bird Count Training 1:00 P.M., Lab 3 (changed from Lab 1); Kit pickup Sunday 2:00 P.M.; Free.",
    lines: [
      { en: "Where is the citizen science orientation on Saturday?", ko: "토요일 시민 과학 오리엔테이션은 어디에서 하나요?", role: "Q" },
      { en: "The orientation is at ten a.m. at the Science Center.", ko: "오리엔테이션은 오전 10시 사이언스 센터에서 합니다.", role: "A" },
      { en: "Is the bird count training in Lab 1?", ko: "조류 관찰 교육은 실험실 1에서 하나요?", role: "Q" },
      { en: "Actually, it is in Lab 3 because the group is larger than expected. The room changed from Lab 1.", ko: "사실은 예상보다 인원이 많아 실험실 3에서 합니다. 장소가 실험실 1에서 변경되었습니다.", role: "A" },
      { en: "When is the bird count training, and when can participants pick up their kits?", ko: "조류 관찰 교육은 언제이고 참가자는 언제 키트를 받을 수 있나요?", role: "Q" },
      { en: "Bird count training starts at one p.m. on Saturday, and kits can be picked up on Sunday at two p.m. The program is free for all participants.", ko: "조류 관찰 교육은 토요일 오후 1시에 시작하고 키트는 일요일 오후 2시에 받을 수 있습니다. 프로그램은 모든 참가자에게 무료입니다.", role: "A" }
    ],
    vocab: [
      { en: "citizen science", ko: "시민 과학" },
      { en: "orientation", ko: "오리엔테이션, 안내 교육" },
      { en: "bird count", ko: "조류 개체 수 조사" },
      { en: "kit", ko: "키트, 준비물 세트" },
      { en: "participant", ko: "참가자" }
    ] },
  { id: "IM-P5-07", level: "IM", part: 5, no: 7, title_ko: "학교에서 휴대폰을 허용해야 할까요?",
    question: "Should students be allowed to use mobile phones at school?",
    lines: [
      { en: "I think students should use phones only during breaks at school.", ko: "학교에서는 쉬는 시간에만 휴대폰을 쓰도록 허용해야 한다고 생각해요." },
      { en: "First, phones are useful for safety.", ko: "첫째, 휴대폰은 안전에 유용해요." },
      { en: "For example, students can call their parents if they need help after school.", ko: "예를 들어 방과 후에 도움이 필요하면 부모님께 전화할 수 있어요." },
      { en: "Second, however, phones can interrupt classes.", ko: "둘째, 하지만 휴대폰은 수업을 방해할 수 있어요." },
      { en: "Some students play games or send messages during lessons.", ko: "수업 시간에 게임을 하거나 메시지를 보내는 학생도 있어요." },
      { en: "So, schools should make clear rules and collect phones during class.", ko: "그래서 학교는 분명한 규칙을 만들고 수업 중에는 휴대폰을 걷어야 해요." },
      { en: "This way, students can use phones safely and still focus on learning.", ko: "이렇게 하면 학생들이 안전하게 휴대폰을 쓰면서도 공부에 집중할 수 있어요." }
    ],
    vocab: [
      { en: "allow", ko: "허용하다" },
      { en: "break", ko: "쉬는 시간" },
      { en: "interrupt", ko: "방해하다" },
      { en: "rule", ko: "규칙" },
      { en: "focus on", ko: "~에 집중하다" }
    ] },
  { id: "IM-P5-08", level: "IM", part: 5, no: 8, title_ko: "아이들이 TV를 많이 봐도 될까요?",
    question: "Is it bad for children to watch a lot of television?",
    lines: [
      { en: "I think watching too much TV is bad for children.", ko: "아이들이 TV를 너무 많이 보는 것은 좋지 않다고 생각해요." },
      { en: "First, it is not good for their eyes and health.", ko: "첫째, 눈과 건강에 좋지 않아요." },
      { en: "For example, children may sit for hours and forget to exercise.", ko: "예를 들어 아이들이 몇 시간씩 앉아 있다가 운동하는 것을 잊을 수 있어요." },
      { en: "Second, some TV shows are not good for young children.", ko: "둘째, 어떤 TV 프로그램은 어린아이들에게 좋지 않아요." },
      { en: "They can see violence or hear words they should not use.", ko: "폭력 장면을 보거나 써서는 안 되는 말을 들을 수 있어요." },
      { en: "So, parents should limit TV time and watch together with their children.", ko: "그래서 부모님이 TV 보는 시간을 제한하고 아이들과 함께 봐야 해요." },
      { en: "Good programs can be fun, but children also need to play outside.", ko: "좋은 프로그램은 재미있을 수 있지만 아이들은 밖에서 노는 것도 필요해요." }
    ],
    vocab: [
      { en: "health", ko: "건강" },
      { en: "limit", ko: "제한하다" },
      { en: "violence", ko: "폭력" },
      { en: "program", ko: "프로그램" },
      { en: "play outside", ko: "밖에서 놀다" }
    ] },
  { id: "IM-P5-09", level: "IM", part: 5, no: 9, title_ko: "대중교통에서 음식을 먹어도 될까요?",
    question: "Should people be allowed to eat food on public transportation?",
    lines: [
      { en: "I think people should not eat strong-smelling food on buses and trains.", ko: "버스와 지하철에서 냄새가 강한 음식은 먹지 말아야 한다고 생각해요." },
      { en: "First, food smells can bother other passengers.", ko: "첫째, 음식 냄새가 다른 승객에게 불편을 줄 수 있어요." },
      { en: "For example, when someone eats fried chicken on a bus, the smell stays for a long time.", ko: "예를 들어 누군가 버스에서 치킨을 먹으면 냄새가 오래 남아요." },
      { en: "Second, people can spill drinks or leave trash on the seats.", ko: "둘째, 음료를 쏟거나 좌석에 쓰레기를 남길 수 있어요." },
      { en: "This makes the bus dirty and harder to clean.", ko: "그러면 버스가 더러워지고 청소하기도 힘들어져요." },
      { en: "However, drinking water or eating a small snack should be fine.", ko: "하지만 물을 마시거나 작은 간식을 먹는 것은 괜찮아요." },
      { en: "So, public transport should have simple rules about food.", ko: "그래서 대중교통에는 음식에 관한 간단한 규칙이 있어야 해요." }
    ],
    vocab: [
      { en: "public transportation", ko: "대중교통" },
      { en: "bother", ko: "불편을 주다, 괴롭히다" },
      { en: "passenger", ko: "승객" },
      { en: "spill", ko: "쏟다, 흘리다" },
      { en: "trash", ko: "쓰레기" }
    ] },
  { id: "IM-P5-10", level: "IM", part: 5, no: 10, title_ko: "가족이 매일 저녁을 함께 먹어야 할까요?",
    question: "Should families eat dinner together every day?",
    lines: [
      { en: "I think families should try to eat dinner together most days.", ko: "가족은 가능한 한 거의 매일 저녁을 함께 먹어야 한다고 생각해요." },
      { en: "First, dinner time is a good chance to talk.", ko: "첫째, 저녁 시간은 대화할 좋은 기회예요." },
      { en: "For example, children can tell their parents about school and their friends.", ko: "예를 들어 아이들이 부모님께 학교와 친구들 이야기를 할 수 있어요." },
      { en: "Second, eating together helps families eat better food.", ko: "둘째, 함께 식사하면 더 좋은 음식을 먹게 돼요." },
      { en: "Homemade meals are often healthier than fast food.", ko: "집에서 만든 식사가 패스트푸드보다 건강한 경우가 많아요." },
      { en: "Of course, busy families may not always have time every single day.", ko: "물론 바쁜 가족은 매일 시간을 내기 어려울 수 있어요." },
      { en: "Still, sharing dinner even three or four times a week makes a family closer.", ko: "그래도 일주일에 서너 번이라도 저녁을 함께 먹으면 가족이 더 가까워져요." }
    ],
    vocab: [
      { en: "bring closer", ko: "더 가깝게 만들다" },
      { en: "chance", ko: "기회" },
      { en: "homemade", ko: "집에서 만든" },
      { en: "healthy", ko: "건강한" },
      { en: "busy", ko: "바쁜" }
    ] },
  { id: "IM-P5-11", level: "IM", part: 5, no: 11, title_ko: "작은 가방으로 여행해도 될까요?",
    question: "Is it a good idea to travel with only a small bag?",
    lines: [
      { en: "I think traveling with only a small bag is a good idea for short trips.", ko: "짧은 여행이라면 작은 가방 하나만 들고 떠나는 것이 좋다고 생각해요." },
      { en: "First, a small bag is easy to carry.", ko: "첫째, 작은 가방은 들고 다니기 편해요." },
      { en: "For example, you can walk up stairs or take a bus without waiting for a suitcase.", ko: "예를 들어 큰 캐리어를 기다리지 않고 계단을 오르거나 버스를 탈 수 있어요." },
      { en: "Second, you spend less time packing and unpacking.", ko: "둘째, 짐을 싸고 푸는 시간이 줄어들어요." },
      { en: "You can also save money on airline baggage fees.", ko: "항공사 수하물 요금도 아낄 수 있어요." },
      { en: "However, you must check the weather carefully and take only useful things.", ko: "하지만 날씨를 잘 확인하고 꼭 필요한 것만 챙겨야 해요." },
      { en: "So, for a weekend trip, a small bag is simple and smart.", ko: "그래서 주말여행에는 작은 가방이 간단하고 좋은 선택이에요." }
    ],
    vocab: [
      { en: "short trip", ko: "짧은 여행" },
      { en: "suitcase", ko: "여행 가방, 캐리어" },
      { en: "pack", ko: "짐을 싸다" },
      { en: "baggage fee", ko: "수하물 요금" },
      { en: "useful", ko: "유용한, 쓸모 있는" }
    ] },
  { id: "IM-P5-12", level: "IM", part: 5, no: 12, title_ko: "공공장소에 무료 와이파이를 늘려야 할까요?",
    question: "Should cities provide more free public Wi-Fi?",
    lines: [
      { en: "I think cities should provide free Wi-Fi in more public places.", ko: "도시는 더 많은 공공장소에 무료 와이파이를 제공해야 한다고 생각해요." },
      { en: "First, it helps students and workers who need the internet.", ko: "첫째, 인터넷이 필요한 학생과 직장인에게 도움이 돼요." },
      { en: "For example, a student can finish homework at a park or a library.", ko: "예를 들어 학생이 공원이나 도서관에서 숙제를 끝낼 수 있어요." },
      { en: "Second, visitors can find maps and bus times easily.", ko: "둘째, 방문객이 지도와 버스 시간을 쉽게 찾을 수 있어요." },
      { en: "This is good for tourism and local shops.", ko: "관광과 지역 상점에도 좋아요." },
      { en: "However, the city must keep the network safe and protect personal information.", ko: "하지만 도시는 네트워크를 안전하게 관리하고 개인정보를 보호해야 해요." },
      { en: "So, free Wi-Fi is useful if it is safe and well managed.", ko: "그래서 무료 와이파이는 안전하고 잘 관리된다면 유용해요." }
    ],
    vocab: [
      { en: "public place", ko: "공공장소" },
      { en: "provide", ko: "제공하다" },
      { en: "find", ko: "찾다" },
      { en: "network", ko: "네트워크, 망" },
      { en: "manage", ko: "관리하다" }
    ] },
  { id: "IM-P5-13", level: "IM", part: 5, no: 13, title_ko: "온라인으로 친구를 사귀는 것은 좋을까요?",
    question: "Is it a good way to make friends online?",
    lines: [
      { en: "I think making friends online can be good, but people must be careful.", ko: "온라인으로 친구를 사귀는 것은 좋을 수 있지만 조심해야 한다고 생각해요." },
      { en: "First, it is easy to meet people with the same hobbies.", ko: "첫째, 같은 취미를 가진 사람을 만나기 쉬워요." },
      { en: "For example, I joined an English study group online and met kind friends.", ko: "예를 들어 저는 온라인 영어 스터디에 들어가 착한 친구들을 만났어요." },
      { en: "Second, online friends can live in other cities or countries.", ko: "둘째, 온라인 친구는 다른 도시나 나라에 살 수도 있어요." },
      { en: "So, we can learn about different cultures.", ko: "그래서 다른 문화도 배울 수 있어요." },
      { en: "However, some people online may tell lies, so we should not share private information.", ko: "하지만 온라인에서는 거짓말하는 사람도 있을 수 있으니 개인정보를 공유하면 안 돼요." },
      { en: "Therefore, online friendship is fine when we use safe apps and meet in public places.", ko: "따라서 안전한 앱을 쓰고 공공장소에서 만난다면 온라인 친구 사귀기는 괜찮아요." }
    ],
    vocab: [
      { en: "make friends", ko: "친구를 사귀다" },
      { en: "hobby", ko: "취미" },
      { en: "culture", ko: "문화" },
      { en: "tell lies", ko: "거짓말하다" },
      { en: "private information", ko: "개인정보" }
    ] },
  { id: "IM-P5-14", level: "IM", part: 5, no: 14, title_ko: "도시에서 길거리 공연을 허용해야 할까요?",
    question: "Should street performances be allowed in cities?",
    lines: [
      { en: "I think street performances should be allowed in cities with some rules.", ko: "도시에서 몇 가지 규칙을 정한다면 길거리 공연을 허용해야 한다고 생각해요." },
      { en: "First, street shows make the city fun and lively.", ko: "첫째, 길거리 공연은 도시를 즐겁고 활기차게 만들어요." },
      { en: "For example, people can stop and listen to music while they shop.", ko: "예를 들어 사람들이 쇼핑하다가 잠시 멈춰 음악을 들을 수 있어요." },
      { en: "Second, young artists can share their talent and earn some money.", ko: "둘째, 젊은 예술가들이 재능을 나누고 용돈을 벌 수도 있어요." },
      { en: "However, loud music can bother nearby shops and residents.", ko: "하지만 큰 음악 소리는 근처 상점과 주민에게 불편을 줄 수 있어요." },
      { en: "So, performers should need a simple permit and follow a time limit.", ko: "그래서 공연자는 간단한 허가를 받고 시간 제한을 지켜야 해요." },
      { en: "Then, everyone can enjoy street performances without trouble.", ko: "그러면 모두가 불편 없이 길거리 공연을 즐길 수 있어요." }
    ],
    vocab: [
      { en: "street performance", ko: "길거리 공연" },
      { en: "lively", ko: "활기찬" },
      { en: "talent", ko: "재능" },
      { en: "permit", ko: "허가, 허가증" },
      { en: "time limit", ko: "시간 제한" }
    ] },
  { id: "IM-P5-15", level: "IM", part: 5, no: 15, title_ko: "스마트폰 없이 하루를 보내는 것은 좋을까요?",
    question: "Is it good to spend one day a week without a smartphone?",
    lines: [
      { en: "I think spending one day a week without a smartphone is a good idea.", ko: "일주일에 하루는 스마트폰 없이 보내는 것이 좋다고 생각해요." },
      { en: "First, it gives our eyes and mind a rest.", ko: "첫째, 눈과 마음에 휴식을 줄 수 있어요." },
      { en: "For example, we can read a book, take a walk, or talk with family.", ko: "예를 들어 책을 읽거나 산책을 하거나 가족과 이야기할 수 있어요." },
      { en: "Second, we can notice things around us more clearly.", ko: "둘째, 주변을 더 잘 알게 돼요." },
      { en: "Many people look at their phones even when they eat or walk.", ko: "많은 사람이 먹을 때나 걸을 때도 휴대폰을 봐요." },
      { en: "However, we should tell family and friends in advance so they do not worry.", ko: "하지만 가족과 친구가 걱정하지 않도록 미리 알려야 해요." },
      { en: "So, a phone-free day can make our life calmer and happier.", ko: "그래서 스마트폰 없는 하루는 우리 생활을 더 차분하고 행복하게 만들 수 있어요." }
    ],
    vocab: [
      { en: "rest", ko: "휴식" },
      { en: "take a walk", ko: "산책하다" },
      { en: "notice", ko: "알아차리다, 알아보다" },
      { en: "in advance", ko: "미리" },
      { en: "calm", ko: "차분한, 조용한" }
    ] },
  { id: "IH-P5-07", level: "IH", part: 5, no: 7, title_ko: "도시에서 자전거를 더 장려해야 할까요?",
    question: "Should cities encourage more people to ride bicycles?",
    lines: [
      { en: "I strongly believe cities should encourage more people to ride bicycles.", ko: "도시는 더 많은 사람이 자전거를 타도록 장려해야 한다고 생각해요." },
      { en: "First, cycling is good for both personal health and the environment.", ko: "첫째, 자전거 타기는 개인의 건강과 환경 모두에 좋아요." },
      { en: "For example, riding to work instead of driving gives people daily exercise and reduces air pollution.", ko: "예를 들어 운전 대신 자전거로 출근하면 매일 운동이 되고 대기 오염도 줄어들어요." },
      { en: "Second, bicycles can reduce traffic problems during busy hours.", ko: "둘째, 자전거는 혼잡한 시간대의 교통 문제를 줄일 수 있어요." },
      { en: "Many short car trips can easily be replaced by a bike ride.", ko: "짧은 자동차 이동은 대부분 자전거로 쉽게 바꿀 수 있거든요." },
      { en: "However, cities must build safe bike lanes and enough parking areas first.", ko: "하지만 도시는 먼저 안전한 자전거 도로와 충분한 주차 공간을 만들어야 해요." },
      { en: "They should also offer bike-sharing programs and free safety classes.", ko: "자전거 공유 프로그램과 무료 안전 교육을 제공하는 것도 필요해요." },
      { en: "For these reasons, supporting cycling is a simple way to build a healthier city.", ko: "이런 이유로 자전거 이용을 지원하는 것은 더 건강한 도시를 만드는 간단한 방법이에요." }
    ],
    vocab: [
      { en: "encourage", ko: "장려하다" },
      { en: "air pollution", ko: "대기 오염" },
      { en: "replace", ko: "대체하다" },
      { en: "bike lane", ko: "자전거 도로" },
      { en: "bike-sharing", ko: "자전거 공유" }
    ] },
  { id: "IH-P5-08", level: "IH", part: 5, no: 8, title_ko: "미술관을 무료로 개방해야 할까요?",
    question: "Should museums and art galleries be free for everyone?",
    lines: [
      { en: "I think public museums should be free for everyone, or at least for students and seniors.", ko: "공립 미술관은 모두에게 무료이거나 최소한 학생과 어르신에게는 무료여야 한다고 생각해요." },
      { en: "First, art should not be limited to people with enough money.", ko: "첫째, 예술은 돈이 충분한 사람만 즐기는 것이어서는 안 돼요." },
      { en: "For example, many families cannot afford to visit a museum if tickets cost twenty dollars each.", ko: "예를 들어 입장권이 한 장에 20달러라면 많은 가족이 미술관을 찾기 어려워요." },
      { en: "Second, free entry helps children and young people develop an interest in culture.", ko: "둘째, 무료 입장은 아이들과 젊은 사람들이 문화에 관심을 갖도록 도와줘요." },
      { en: "When visits are easy, art becomes a normal part of daily life.", ko: "방문이 쉬워지면 예술이 일상의 자연스러운 일부가 돼요." },
      { en: "Of course, museums need money to pay staff and protect their collections.", ko: "물론 미술관도 직원 월급을 주고 소장품을 보호하려면 돈이 필요해요." },
      { en: "Therefore, governments should provide stable funding so museums can stay open without charging admission.", ko: "따라서 정부가 안정적으로 지원해 미술관이 입장료 없이도 문을 열 수 있게 해야 해요." },
      { en: "This is an investment in education and public happiness.", ko: "이것은 교육과 시민의 행복을 위한 투자예요." }
    ],
    vocab: [
      { en: "free of charge", ko: "무료의" },
      { en: "afford", ko: "감당하다, 여유가 있다" },
      { en: "collection", ko: "소장품" },
      { en: "stable funding", ko: "안정적인 지원금" },
      { en: "admission", ko: "입장료" }
    ] },
  { id: "IH-P5-09", level: "IH", part: 5, no: 9, title_ko: "유급 휴가를 늘려야 할까요?",
    question: "Should companies offer more paid vacation days to employees?",
    lines: [
      { en: "I think companies should offer more paid vacation days to their employees.", ko: "기업은 직원들에게 더 많은 유급 휴가를 주어야 한다고 생각해요." },
      { en: "First, rest is necessary for good work and good health.", ko: "첫째, 좋은 일과 건강을 위해서는 휴식이 꼭 필요해요." },
      { en: "For example, employees who take regular breaks return with more energy and better ideas.", ko: "예를 들어 정기적으로 휴식을 취하는 직원은 더 많은 에너지와 좋은 아이디어를 가지고 돌아와요." },
      { en: "Second, generous vacation policies help companies keep good workers.", ko: "둘째, 넉넉한 휴가 제도는 회사가 좋은 인재를 붙잡는 데 도움이 돼요." },
      { en: "Many workers now care about work-life balance when choosing a job.", ko: "요즘 많은 직장인이 일자리를 고를 때 일과 생활의 균형을 중요하게 생각해요." },
      { en: "However, small companies may struggle if too many workers are away at the same time.", ko: "하지만 작은 회사는 직원들이 동시에 많이 쉬면 어려울 수 있어요." },
      { en: "So, companies should plan schedules carefully and allow workers to choose their days.", ko: "그래서 회사는 일정을 잘 계획하고 직원이 휴가 날짜를 고를 수 있게 해야 해요." },
      { en: "In the long run, more vacation days can make a company stronger.", ko: "장기적으로 보면 더 많은 휴가는 회사를 더 강하게 만들 수 있어요." }
    ],
    vocab: [
      { en: "paid vacation", ko: "유급 휴가" },
      { en: "employee", ko: "직원" },
      { en: "generous", ko: "넉넉한, 후한" },
      { en: "work-life balance", ko: "일과 생활의 균형" },
      { en: "in the long run", ko: "장기적으로" }
    ] },
  { id: "IH-P5-10", level: "IH", part: 5, no: 10, title_ko: "중고 물건 거래는 좋은가요?",
    question: "Is buying and selling used items a good practice?",
    lines: [
      { en: "I believe buying and selling used items is a very good practice for several reasons.", ko: "중고 물건을 사고파는 것은 여러 이유에서 아주 좋은 일이라고 생각해요." },
      { en: "First, it saves money for buyers and earns extra money for sellers.", ko: "첫째, 사는 사람은 돈을 아끼고 파는 사람은 용돈을 벌 수 있어요." },
      { en: "For example, a student can buy a used textbook for half the original price.", ko: "예를 들어 학생이 정가의 절반으로 중고 교재를 살 수 있어요." },
      { en: "Second, reuse is good for the environment.", ko: "둘째, 재사용은 환경에 좋아요." },
      { en: "When one person uses a product again, we produce less waste and use fewer resources.", ko: "한 사람이 물건을 다시 쓰면 쓰레기와 자원 사용이 줄어들어요." },
      { en: "However, there are some risks, such as broken products or dishonest sellers.", ko: "하지만 고장 난 물건이나 정직하지 않은 판매자 같은 위험도 있어요." },
      { en: "So, people should meet in safe public places and check items carefully before paying.", ko: "그래서 사람들은 안전한 공공장소에서 만나고 돈을 내기 전에 물건을 꼼꼼히 확인해야 해요." },
      { en: "With a little care, second-hand shopping is practical and environmentally friendly.", ko: "조금만 조심하면 중고 거래는 실용적이고 환경에도 좋아요." }
    ],
    vocab: [
      { en: "used item", ko: "중고 물건" },
      { en: "earn", ko: "벌다" },
      { en: "reuse", ko: "재사용" },
      { en: "dishonest", ko: "부정직한, 믿지 못할" },
      { en: "second-hand", ko: "중고의" }
    ] },
  { id: "IH-P5-11", level: "IH", part: 5, no: 11, title_ko: "학교에서 예술 수업을 늘려야 할까요?",
    question: "Should schools spend more time on art and music classes?",
    lines: [
      { en: "I think schools should give more time to art and music classes.", ko: "학교는 미술과 음악 수업에 시간을 더 늘려야 한다고 생각해요." },
      { en: "First, art and music help students express their feelings and reduce stress.", ko: "첫째, 미술과 음악은 학생들이 감정을 표현하고 스트레스를 줄이는 데 도움이 돼요." },
      { en: "For example, after a long math test, drawing or playing music can help students relax.", ko: "예를 들어 긴 수학 시험을 본 뒤 그림을 그리거나 음악을 연주하면 마음을 가라앉힐 수 있어요." },
      { en: "Second, creative subjects teach teamwork and patience.", ko: "둘째, 창의적인 과목은 협동심과 인내심을 가르쳐 줘요." },
      { en: "In a school band or a group art project, students must listen to each other.", ko: "학교 밴드나 모둠 미술 작업에서는 서로의 말을 잘 들어야 하거든요." },
      { en: "Some people worry that extra art classes take time away from core subjects.", ko: "어떤 사람들은 예술 수업을 늘리면 주요 과목 시간이 줄어든다고 걱정해요." },
      { en: "However, creative activities can actually improve concentration and problem-solving skills.", ko: "하지만 창의적인 활동은 오히려 집중력과 문제 해결 능력을 키워 줄 수 있어요." },
      { en: "For these reasons, a balanced school day should include more art and music.", ko: "이런 이유로 균형 잡힌 학교 생활에는 미술과 음악이 더 많이 포함되어야 해요." }
    ],
    vocab: [
      { en: "express", ko: "표현하다" },
      { en: "reduce stress", ko: "스트레스를 줄이다" },
      { en: "patience", ko: "인내심" },
      { en: "core subject", ko: "주요 과목" },
      { en: "concentration", ko: "집중력" }
    ] },
  { id: "IH-P5-12", level: "IH", part: 5, no: 12, title_ko: "동물원을 없애야 할까요?",
    question: "Should zoos be closed because they keep animals in cages?",
    lines: [
      { en: "I do not think all zoos should be closed, but they must change the way they care for animals.", ko: "모든 동물원을 없애야 한다고는 생각하지 않지만 동물을 돌보는 방식을 바꿔야 한다고 생각해요." },
      { en: "First, good zoos can protect rare animals and help them have babies safely.", ko: "첫째, 좋은 동물원은 희귀 동물을 보호하고 안전하게 새끼를 낳도록 도울 수 있어요." },
      { en: "For example, some endangered species exist today mainly because zoos raised them.", ko: "예를 들어 어떤 멸종 위기 동물은 동물원이 키워 냈기 때문에 오늘날까지 남아 있어요." },
      { en: "Second, zoos teach children to love and respect nature.", ko: "둘째, 동물원은 아이들에게 자연을 사랑하고 존중하는 마음을 가르쳐 줘요." },
      { en: "Many children see wild animals for the first time at a zoo.", ko: "많은 아이들이 동물원에서 처음으로 야생동물을 보거든요." },
      { en: "However, animals in small cages often feel stressed and lonely.", ko: "하지만 좁은 우리에 갇힌 동물은 스트레스와 외로움을 느끼기 쉬워요." },
      { en: "Therefore, zoos should provide large natural habitats and stop showing animals that are not suited to captivity.", ko: "따라서 동물원은 넓고 자연에 가까운 서식지를 제공하고 사육에 맞지 않는 동물은 전시하지 말아야 해요." },
      { en: "This way, zoos can be places of care and education, not just entertainment.", ko: "이렇게 하면 동물원은 단순한 오락이 아니라 돌봄과 교육의 장소가 될 수 있어요." }
    ],
    vocab: [
      { en: "endangered species", ko: "멸종 위기 종" },
      { en: "raise", ko: "기르다, 키우다" },
      { en: "respect", ko: "존중하다" },
      { en: "habitat", ko: "서식지" },
      { en: "captivity", ko: "사육, 포로 상태" }
    ] },
  { id: "IH-P5-13", level: "IH", part: 5, no: 13, title_ko: "명절에 선물을 주는 문화는 좋은가요?",
    question: "Is the tradition of giving gifts during holidays a good thing?",
    lines: [
      { en: "I think giving gifts during holidays is meaningful, as long as people do not feel pressured.", ko: "사람들이 부담을 느끼지 않는 선이라면 명절에 선물을 주는 문화는 의미 있다고 생각해요." },
      { en: "First, gifts show care and gratitude to family and friends.", ko: "첫째, 선물은 가족과 친구에게 마음과 고마움을 표현하는 방법이에요." },
      { en: "For example, a small handwritten card or a box of fruit can make a relative very happy.", ko: "예를 들어 작은 손편지나 과일 한 상자만으로도 가족이 매우 기뻐할 수 있어요." },
      { en: "Second, holiday gift exchanges keep family traditions alive.", ko: "둘째, 명절 선물 교환은 가족 전통을 이어 가는 데 도움이 돼요." },
      { en: "Children learn to think about what others need and like.", ko: "아이들은 다른 사람이 무엇을 필요로 하고 좋아하는지 생각하는 법을 배워요." },
      { en: "However, expensive gifts can create stress and unfair comparisons.", ko: "하지만 비싼 선물은 부담과 불필요한 비교를 만들 수 있어요." },
      { en: "Some people give gifts only because they feel they have to.", ko: "어떤 사람들은 꼭 해야 한다는 생각에 억지로 선물을 하기도 해요." },
      { en: "So, I believe simple gifts and shared time are better than costly presents.", ko: "그래서 비싼 선물보다 작고 정성스러운 선물과 함께 보내는 시간이 더 좋다고 생각해요." }
    ],
    vocab: [
      { en: "meaningful", ko: "의미 있는" },
      { en: "pressured", ko: "부담을 느끼는" },
      { en: "gratitude", ko: "감사, 고마움" },
      { en: "tradition", ko: "전통" },
      { en: "costly", ko: "값비싼, 비용이 많이 드는" }
    ] },
  { id: "IH-P5-14", level: "IH", part: 5, no: 14, title_ko: "종이책이 전자책보다 좋을까요?",
    question: "Is reading paper books better than reading e-books?",
    lines: [
      { en: "I think paper books and e-books each have strengths, but paper books are better for deep reading.", ko: "종이책과 전자책은 각각 장점이 있지만 깊이 읽기에는 종이책이 더 낫다고 생각해요." },
      { en: "First, paper books do not tire our eyes as much as screens.", ko: "첫째, 종이책은 화면만큼 눈이 피로하지 않아요." },
      { en: "For example, many people can read a novel for an hour on paper but get a headache after thirty minutes on a phone.", ko: "예를 들어 많은 사람이 종이책으로는 한 시간 소설을 읽어도 휴대폰으로는 30분 후에 머리가 아파지곤 해요." },
      { en: "Second, paper books have fewer distractions.", ko: "둘째, 종이책은 방해 요소가 적어요." },
      { en: "On a tablet, a message or video notification can stop the reader every few minutes.", ko: "태블릿에서는 메시지나 영상 알림이 몇 분마다 독서를 끊을 수 있거든요." },
      { en: "However, e-books are lighter and let readers carry hundreds of books anywhere.", ko: "하지만 전자책은 가볍고 어디든 책 수백 권을 들고 다닐 수 있어요." },
      { en: "They are also cheaper and easier to find in a hurry.", ko: "가격도 더 저렴하고 급할 때 찾기도 쉬워요." },
      { en: "Still, I prefer paper for serious reading and use e-books when I travel.", ko: "그래도 진지하게 읽을 때는 종이책을 선호하고 여행할 때는 전자책을 이용해요." }
    ],
    vocab: [
      { en: "strength", ko: "장점" },
      { en: "deep reading", ko: "깊이 읽기, 정독" },
      { en: "tire", ko: "피로하게 하다" },
      { en: "distraction", ko: "방해 요소" },
      { en: "in a hurry", ko: "급할 때, 서둘러" }
    ] },
  { id: "IH-P5-15", level: "IH", part: 5, no: 15, title_ko: "패스트푸드 광고를 규제해야 할까요?",
    question: "Should governments limit advertising for fast food?",
    lines: [
      { en: "I believe governments should limit fast food advertising, especially the ads aimed at children.", ko: "정부는 특히 아이들을 겨냥한 패스트푸드 광고를 제한해야 한다고 생각해요." },
      { en: "First, such ads make children want unhealthy food.", ko: "첫째, 그런 광고는 아이들이 건강에 나쁜 음식을 먹고 싶게 만들어요." },
      { en: "For example, colorful toys and cartoon characters make meal sets look more attractive than healthy snacks.", ko: "예를 들어 알록달록한 장난감과 만화 캐릭터는 세트 메뉴를 건강한 간식보다 더 매력적으로 보이게 해요." },
      { en: "Second, reducing ads can help lower childhood obesity.", ko: "둘째, 광고를 줄이면 어린이 비만을 낮추는 데 도움이 될 수 있어요." },
      { en: "Children often cannot tell the difference between an advertisement and useful information.", ko: "아이들은 광고와 유용한 정보를 구별하지 못할 때가 많아요." },
      { en: "Of course, some people say that parents, not the government, should control what children eat.", ko: "물론 정부가 아니라 부모가 아이들 먹는 것을 관리해야 한다는 사람도 있어요." },
      { en: "While parents are responsible, it is unfair to expect them to fight powerful advertising alone.", ko: "부모에게 책임이 있지만 강력한 광고에 맞서라고 부모에게만 떠넘기는 것은 공정하지 않아요." },
      { en: "Therefore, clear rules on children's fast food ads are a reasonable public health measure.", ko: "따라서 어린이 대상 패스트푸드 광고에 분명한 규제를 두는 것은 합리적인 공중보건 조치예요." }
    ],
    vocab: [
      { en: "aim at", ko: "~을 겨냥하다" },
      { en: "attractive", ko: "매력적인" },
      { en: "obesity", ko: "비만" },
      { en: "regulate", ko: "규제하다" },
      { en: "reasonable", ko: "합리적인" }
    ] },
  { id: "AL-P5-07", level: "AL", part: 5, no: 7, title_ko: "기본 소득을 도입해야 할까요?",
    question: "Should governments provide a universal basic income?",
    lines: [
      { en: "I believe a universal basic income deserves serious consideration, although it is not a simple solution.", ko: "기본 소득은 간단한 해결책은 아니지만 진지하게 검토할 가치가 있다고 생각합니다." },
      { en: "First, it would provide a secure foundation for people facing unstable work.", ko: "첫째, 불안정한 일자리에 놓인 사람들에게 안정적인 바탕을 마련해 줄 것입니다." },
      { en: "For example, freelancers and workers in the gig economy often earn unpredictable incomes, and a modest monthly payment could help them cover essentials without fear.", ko: "예를 들어 프리랜서나 플랫폼 노동자는 수입이 불규칙한 경우가 많은데, 소액의 월 지급금은 그들이 두려움 없이 기본 생활비를 충당하는 데 도움이 될 수 있습니다." },
      { en: "Second, it can simplify welfare systems and reduce the stigma of receiving benefits.", ko: "둘째, 복지 제도를 단순화하고 지원금을 받는 데 따르는 낙인을 줄일 수 있습니다." },
      { en: "When support is automatic, people do not need to prove poverty to receive help.", ko: "지원이 자동으로 이루어지면 가난을 증명하지 않고도 도움을 받을 수 있습니다." },
      { en: "However, critics rightly point out that a large basic income would be extremely expensive.", ko: "하지만 비판론자들이 지적하듯 거액의 기본 소득은 재정 부담이 매우 큽니다." },
      { en: "Governments would need to raise taxes or cut existing programs, which could harm important public services.", ko: "정부가 세금을 올리거나 기존 사업을 줄여야 하고, 그러면 중요한 공공 서비스가 약해질 수 있습니다." },
      { en: "Moreover, some people worry that unconditional payments might discourage work.", ko: "또한 조건 없는 지급이 일할 의욕을 떨어뜨릴 수 있다는 우려도 있습니다." },
      { en: "For these reasons, a carefully tested pilot program combined with strong public services is wiser than introducing a full system immediately.", ko: "이런 이유로 강력한 공공 서비스와 함께 신중히 검증한 시범 사업이 곧바로 전면 도입하는 것보다 현명합니다." }
    ],
    vocab: [
      { en: "universal basic income", ko: "보편적 기본 소득" },
      { en: "unstable", ko: "불안정한" },
      { en: "unpredictable", ko: "예측할 수 없는" },
      { en: "stigma", ko: "낙인, 수치" },
      { en: "pilot program", ko: "시범 사업" }
    ] },
  { id: "AL-P5-08", level: "AL", part: 5, no: 8, title_ko: "고령화 사회에 이민을 늘려야 할까요?",
    question: "Should countries accept more immigrants to address aging populations?",
    lines: [
      { en: "I think well-managed immigration can be an important part of the response to an aging population, but it is not a complete answer.", ko: "잘 관리된 이민은 고령화 대응의 중요한 부분이 될 수 있지만 완전한 해답은 아니라고 생각합니다." },
      { en: "First, many countries face serious labor shortages in healthcare, construction, and technology.", ko: "첫째, 많은 나라가 의료, 건설, 기술 분야에서 심각한 인력 부족을 겪고 있습니다." },
      { en: "For example, hospitals and eldercare centers often cannot find enough local workers, even though demand keeps growing.", ko: "예를 들어 병원과 요양 시설은 수요가 계속 늘어나는데도 충분한 국내 인력을 구하지 못하는 경우가 많습니다." },
      { en: "Second, immigrants tend to be younger and can support pension systems through taxes and spending.", ko: "둘째, 이민자는 상대적으로 젊은 경우가 많아 세금과 소비를 통해 연금 제도를 지탱할 수 있습니다." },
      { en: "However, rapid immigration can strain housing, schools, and social services if planning is poor.", ko: "하지만 계획이 부실하면 급격한 이민이 주택, 학교, 사회 서비스에 부담을 줄 수 있습니다." },
      { en: "Countries must also invest in language training and recognize foreign qualifications so newcomers can contribute fully.", ko: "또한 나라들은 언어 교육에 투자하고 해외 자격을 인정해 새로 온 사람들이 온전히 기여할 수 있도록 해야 합니다." },
      { en: "At the same time, governments should raise birth rates and extend working lives through better childcare and flexible retirement.", ko: "동시에 정부는 더 나은 보육과 유연한 퇴직 제도로 출산율을 높이고 근로 기간을 늘려야 합니다." },
      { en: "Therefore, immigration is valuable when paired with integration policies and long-term planning.", ko: "따라서 이민은 통합 정책 및 장기 계획과 함께할 때 가치가 있습니다." }
    ],
    vocab: [
      { en: "aging population", ko: "고령화 인구, 고령화 사회" },
      { en: "labor shortage", ko: "인력 부족" },
      { en: "pension", ko: "연금" },
      { en: "strain", ko: "부담을 주다, 압박하다" },
      { en: "qualification", ko: "자격, 자격증" }
    ] },
  { id: "AL-P5-09", level: "AL", part: 5, no: 9, title_ko: "유전자 편집 기술을 허용해야 할까요?",
    question: "Should gene editing be allowed to prevent serious diseases?",
    lines: [
      { en: "I support allowing gene editing for serious medical purposes, but only under strict ethical oversight.", ko: "심각한 의료 목적의 유전자 편집은 엄격한 윤리 감독 아래에서만 허용해야 한다고 생각합니다." },
      { en: "First, it could prevent devastating inherited diseases before a child is born.", ko: "첫째, 아이가 태어나기 전에 치명적인 유전질환을 예방할 수 있습니다." },
      { en: "For example, scientists may be able to correct a faulty gene that causes a life-threatening heart condition.", ko: "예를 들어 과학자들이 생명을 위협하는 심장 질환을 일으키는 결함 유전자를 교정할 수 있게 될지도 모릅니다." },
      { en: "Second, such treatments could reduce long-term suffering for families and lower healthcare costs.", ko: "둘째, 이런 치료는 가족의 장기적인 고통을 줄이고 의료비 부담도 낮출 수 있습니다." },
      { en: "However, the same technology could be misused to select physical traits or enhance abilities.", ko: "하지만 같은 기술이 외모 특성을 고르거나 능력을 강화하는 데 악용될 수도 있습니다." },
      { en: "This raises serious concerns about inequality, because only wealthy families might afford such enhancements.", ko: "이런 강화를 부유한 가정만 감당할 수 있다면 불평등에 대한 심각한 우려가 생깁니다." },
      { en: "In addition, unintended changes to human genes could affect future generations in ways we do not yet understand.", ko: "또한 의도하지 않은 유전자 변화가 아직 이해하지 못하는 방식으로 미래 세대에 영향을 줄 수도 있습니다." },
      { en: "Therefore, research should continue carefully with public transparency, international agreements, and clear limits on non-medical use.", ko: "따라서 연구는 대중에 투명하게 공개하고 국제적 합의와 비의료적 사용에 대한 분명한 한도를 두며 신중히 계속되어야 합니다." }
    ],
    vocab: [
      { en: "gene editing", ko: "유전자 편집" },
      { en: "oversight", ko: "감독, 감시" },
      { en: "inherited", ko: "유전된" },
      { en: "trait", ko: "특성, 형질" },
      { en: "transparency", ko: "투명성" }
    ] },
  { id: "AL-P5-10", level: "AL", part: 5, no: 10, title_ko: "회사가 직원 기기를 감시해도 될까요?",
    question: "Should employers be allowed to monitor employees' personal devices?",
    lines: [
      { en: "I believe employers should not monitor personal devices, except in very limited circumstances where safety or security is directly at risk.", ko: "안전이나 보안이 직접 위험에 처한 매우 제한적인 상황을 제외하면 기업은 직원의 개인 기기를 감시해서는 안 된다고 생각합니다." },
      { en: "First, personal phones contain private messages, photos, and health information unrelated to work.", ko: "첫째, 개인 휴대폰에는 업무와 무관한 사적인 메시지, 사진, 건강 정보가 들어 있습니다." },
      { en: "For example, reading an employee's messages after work hours violates basic privacy and damages trust.", ko: "예를 들어 퇴근 후 직원의 메시지를 읽는 것은 기본적인 사생활을 침해하고 신뢰를 훼손합니다." },
      { en: "Second, constant surveillance can make workers anxious and less creative.", ko: "둘째, 끊임없는 감시는 직원을 불안하게 하고 창의성을 떨어뜨릴 수 있습니다." },
      { en: "Companies that treat employees like suspects often struggle to keep talented people.", ko: "직원을 의심 대상으로 대하는 기업은 유능한 인재를 붙잡기 어려운 경우가 많습니다." },
      { en: "Of course, employers have a legitimate need to protect confidential data and company systems.", ko: "물론 기업은 기밀 정보와 회사 시스템을 보호할 정당한 필요가 있습니다." },
      { en: "They can meet this need by providing separate work devices with clear usage policies, rather than watching personal phones.", ko: "기업은 개인 휴대폰을 감시하기보다 명확한 사용 규정이 있는 별도의 업무 기기를 제공하여 이 필요를 충족할 수 있습니다." },
      { en: "Any monitoring should be transparent, limited to work accounts, and explained before employees agree to it.", ko: "어떤 감시든 투명해야 하고 업무 계정으로 제한되어야 하며 직원이 동의하기 전에 설명되어야 합니다." }
    ],
    vocab: [
      { en: "circumstance", ko: "상황, 경우" },
      { en: "violate", ko: "침해하다, 위반하다" },
      { en: "surveillance", ko: "감시, 감찰" },
      { en: "legitimate", ko: "정당한" },
      { en: "confidential", ko: "기밀의, 비밀의" }
    ] },
  { id: "AL-P5-11", level: "AL", part: 5, no: 11, title_ko: "도심에서 자동차를 금지해야 할까요?",
    question: "Should cities ban private cars from city centers?",
    lines: [
      { en: "I believe cities should greatly restrict private cars in central areas, although a complete ban may not suit every city.", ko: "도시는 중심 지역에서 개인 차량을 크게 제한해야 하지만 완전한 금지가 모든 도시에 맞지는 않을 수 있다고 생각합니다." },
      { en: "First, fewer cars would improve air quality and public health.", ko: "첫째, 차가 줄어들면 대기 질과 시민 건강이 좋아질 것입니다." },
      { en: "For example, streets filled with cars produce exhaust and noise that harm residents, especially children and older people.", ko: "예를 들어 차로 가득 찬 거리는 배기가스와 소음을 만들어 어린이와 노인 등 주민의 건강을 해칩니다." },
      { en: "Second, car-free centers can become safer and more pleasant for walking and local business.", ko: "둘째, 차 없는 도심은 걷기 더 안전하고 쾌적해지며 지역 상점에도 도움이 됩니다." },
      { en: "Cafes and shops often gain more customers when people can walk freely.", ko: "사람들이 자유롭게 걸을 수 있으면 카페와 상점에 손님이 더 많아지는 경우가 많습니다." },
      { en: "However, restrictions must not punish people with disabilities or those who live far from public transport.", ko: "하지만 규제가 장애인이나 대중교통에서 먼 곳에 사는 사람들에게 불이익을 주어서는 안 됩니다." },
      { en: "Cities should first provide frequent buses, safe bike paths, and accessible parking near the center.", ko: "도시는 먼저 자주 다니는 버스, 안전한 자전거 도로, 중심가 근처의 접근성 좋은 주차 공간을 마련해야 합니다." },
      { en: "Exceptions should also be made for delivery vehicles, emergency services, and residents with special needs.", ko: "배달 차량, 응급 차량, 특별한 도움이 필요한 주민에게는 예외를 두어야 합니다." },
      { en: "With such support, limiting cars in city centers is a practical step toward sustainable urban life.", ko: "이런 지원이 함께라면 도심 차량 제한은 지속 가능한 도시 생활로 가는 실용적인 걸음입니다." }
    ],
    vocab: [
      { en: "restrict", ko: "제한하다" },
      { en: "exhaust", ko: "배기가스" },
      { en: "pleasant", ko: "쾌적한, 즐거운" },
      { en: "disability", ko: "장애" },
      { en: "sustainable", ko: "지속 가능한" }
    ] },
  { id: "AL-P5-12", level: "AL", part: 5, no: 12, title_ko: "해외 원조를 늘려야 할까요?",
    question: "Should wealthy countries give more foreign aid to developing countries?",
    lines: [
      { en: "I think wealthy countries should increase well-designed foreign aid, while also paying attention to how it is used.", ko: "부유한 국가는 원조가 어떻게 쓰이는지에도 주의하면서 잘 설계된 해외 원조를 늘려야 한다고 생각합니다." },
      { en: "First, aid can save lives in urgent crises such as famine, disease, and natural disasters.", ko: "첫째, 원조는 기근, 질병, 자연재해 같은 긴급 위기에서 생명을 구할 수 있습니다." },
      { en: "For example, vaccines, clean water systems, and emergency food supplies have produced enormous improvements in child survival.", ko: "예를 들어 백신, 깨끗한 물 공급 시설, 긴급 식량 지원은 아동 생존율을 크게 높였습니다." },
      { en: "Second, investing in education and healthcare helps poorer countries grow and eventually trade with richer ones.", ko: "둘째, 교육과 의료에 투자하면 가난한 국가가 성장해 결국 부유한 국가와 교역할 수 있게 됩니다." },
      { en: "This creates long-term benefits for everyone, not only the recipients.", ko: "이는 수혜국만이 아니라 모두에게 장기적인 이익을 줍니다." },
      { en: "However, aid can be wasted through corruption or tied to the interests of donor countries rather than real local needs.", ko: "하지만 원조는 부패로 낭비되거나 현지의 실제 필요보다 공여국의 이익에 묶일 수 있습니다." },
      { en: "Therefore, donors should work with local communities, publish clear results, and coordinate with each other to avoid duplication.", ko: "따라서 공여국은 지역 공동체와 협력하고 결과를 투명하게 공개하며 중복을 피하기 위해 서로 조율해야 합니다." },
      { en: "Support for agriculture and small businesses is often more effective than short-term donations alone.", ko: "농업과 소규모 사업 지원은 단기 기부만 하는 것보다 더 효과적인 경우가 많습니다." },
      { en: "For these reasons, increasing responsible, transparent aid is both morally right and globally beneficial.", ko: "이런 이유로 책임 있고 투명한 원조를 늘리는 것은 도덕적으로 옳고 세계적으로도 이롭습니다." }
    ],
    vocab: [
      { en: "foreign aid", ko: "해외 원조" },
      { en: "famine", ko: "기근" },
      { en: "recipient", ko: "수혜자, 수령국" },
      { en: "corruption", ko: "부패" },
      { en: "duplication", ko: "중복" }
    ] },
  { id: "AL-P5-13", level: "AL", part: 5, no: 13, title_ko: "대학 입학 표준시험을 없애야 할까요?",
    question: "Should universities stop using standardized entrance exams in admissions?",
    lines: [
      { en: "I think universities should reduce the weight of standardized entrance exams, but removing them completely requires other fair measures.", ko: "대학은 표준시험 입학시험의 비중을 줄여야 하지만 완전히 없애려면 다른 공정한 장치가 필요하다고 생각합니다." },
      { en: "First, a single exam cannot show a student's creativity, effort, or potential to grow.", ko: "첫째, 시험 한 번으로 학생의 창의성, 노력, 성장 가능성을 모두 보여 줄 수 없습니다." },
      { en: "For example, a student who started a small community project may have stronger leadership than someone who only memorized test answers.", ko: "예를 들어 작은 지역 프로젝트를 시작한 학생이 시험 답만 외운 학생보다 뛰어난 리더십을 가질 수 있습니다." },
      { en: "Second, expensive private tutoring gives wealthy students an unfair advantage on standardized tests.", ko: "둘째, 비싼 사교육이 표준시험에서 부유한 학생에게 불공정한 우위를 줍니다." },
      { en: "However, without a common measure, admission officers may rely on subjective impressions or favor students from famous schools.", ko: "하지만 공통 기준이 없으면 입학 담당자가 주관적 인상에 의존하거나 유명 학교 출신 학생을 우대할 수 있습니다." },
      { en: "A fair system should therefore combine grades, essays, interviews, and evidence of long-term activities.", ko: "따라서 공정한 제도는 성적, 에세이, 면접, 장기 활동 증빙을 함께 활용해야 합니다." },
      { en: "Universities should also provide training for reviewers and collect data to check for bias.", ko: "대학은 심사위원 교육을 제공하고 편향이 없는지 확인하는 자료를 수집해야 합니다." },
      { en: "In conclusion, moving beyond exam-centered admissions is desirable if universities also ensure transparency and equal opportunity.", ko: "결론적으로 대학이 투명성과 기회의 평등을 함께 보장한다면 시험 중심 입시에서 벗어나는 것은 바람직합니다." }
    ],
    vocab: [
      { en: "standardized exam", ko: "표준화 시험" },
      { en: "admission", ko: "입학, 입시" },
      { en: "potential", ko: "잠재력" },
      { en: "subjective", ko: "주관적인" },
      { en: "bias", ko: "편향, 편견" }
    ] },
  { id: "AL-P5-14", level: "AL", part: 5, no: 14, title_ko: "의료 데이터를 연구에 공유해도 될까요?",
    question: "Should hospitals share anonymized patient data for medical research?",
    lines: [
      { en: "I support sharing anonymized patient data for research, provided that privacy and strict oversight are guaranteed.", ko: "개인정보 보호와 엄격한 감독이 보장된다는 조건에서 연구를 위한 익명화된 환자 데이터 공유를 지지합니다." },
      { en: "First, large datasets help doctors identify patterns that are impossible to see in a single hospital.", ko: "첫째, 대규모 데이터는 의사들이 한 병원에서는 발견할 수 없는 패턴을 찾도록 도와줍니다." },
      { en: "For example, analyzing thousands of cases can reveal which treatment works best for rare diseases or specific age groups.", ko: "예를 들어 수천 건의 사례를 분석하면 희귀질환이나 특정 연령대에 어떤 치료가 가장 효과적인지 밝혀낼 수 있습니다." },
      { en: "Second, data sharing can speed up the development of new medicines and reduce unnecessary repeated tests.", ko: "둘째, 데이터 공유는 신약 개발을 앞당기고 불필요한 반복 검사를 줄일 수 있습니다." },
      { en: "However, anonymized data is not always completely anonymous, because experts can sometimes re-identify individuals by combining details.", ko: "하지만 익명화된 데이터도 항상 완전히 익명인 것은 아닙니다. 전문가가 세부 정보를 조합해 개인을 다시 식별할 수 있는 경우가 있기 때문입니다." },
      { en: "Patients should also know clearly how their information will be used, and they should be able to refuse.", ko: "또한 환자는 자신의 정보가 어떻게 쓰이는지 분명히 알고 거부할 수 있어야 합니다." },
      { en: "Therefore, hospitals need strong security systems, independent ethics review, and penalties for misuse.", ko: "따라서 병원은 강력한 보안 체계, 독립적인 윤리 심의, 오용에 대한 처벌을 마련해야 합니다." },
      { en: "With these safeguards, sharing medical data can save lives while respecting patients' rights.", ko: "이런 안전장치가 있다면 의료 데이터 공유는 환자의 권리를 존중하면서 생명을 구할 수 있습니다." }
    ],
    vocab: [
      { en: "anonymized", ko: "익명화된" },
      { en: "guarantee", ko: "보장하다" },
      { en: "reveal", ko: "밝히다, 드러내다" },
      { en: "re-identify", ko: "다시 식별하다" },
      { en: "safeguard", ko: "안전장치, 보호 조치" }
    ] },
  { id: "AL-P5-15", level: "AL", part: 5, no: 15, title_ko: "AI 번역 시대에도 외국어를 배워야 할까요?",
    question: "Should people still learn foreign languages in the age of AI translation?",
    lines: [
      { en: "I firmly believe people should continue learning foreign languages even though AI translation is improving rapidly.", ko: "인공지능 번역이 빠르게 발전하더라도 사람들은 계속 외국어를 배워야 한다고 굳게 믿습니다." },
      { en: "First, language is deeply connected to culture, humor, and relationships in ways machines still miss.", ko: "첫째, 언어는 문화, 유머, 인간관계와 깊이 연결되어 있는데 기계는 아직 이런 부분을 놓칩니다." },
      { en: "For example, a joke or a polite expression often depends on tone and shared context that a translation app cannot fully capture.", ko: "예를 들어 농담이나 정중한 표현은 말투와 공유된 맥락에 달려 있어 번역 앱이 온전히 담아내지 못하는 경우가 많습니다." },
      { en: "Second, speaking another language builds trust and confidence in business and travel.", ko: "둘째, 다른 언어를 말할 수 있으면 비즈니스와 여행에서 신뢰와 자신감을 쌓을 수 있습니다." },
      { en: "When you make the effort to speak someone's language, the other person feels respected.", ko: "상대의 언어로 말하려고 노력하면 상대방은 존중받는다고 느낍니다." },
      { en: "However, AI translation is extremely useful for quick tasks, such as reading menus, signs, or basic emails.", ko: "하지만 인공지능 번역은 메뉴, 표지판, 간단한 이메일을 읽는 것처럼 빠른 작업에 매우 유용합니다." },
      { en: "It can also help learners practice and access information they could not read otherwise.", ko: "학습자가 연습하고 평소에는 읽지 못했던 정보를 접하는 데도 도움을 줍니다." },
      { en: "Still, relying only on translation makes people passive and limits their ability to form real connections.", ko: "그래도 번역에만 의존하면 사람들은 수동적으로 변하고 진짜 관계를 맺는 능력이 제한됩니다." },
      { en: "Therefore, we should use AI as a helpful tool while continuing to value the human skill of learning languages.", ko: "따라서 우리는 AI를 유용한 도구로 활용하면서 언어를 배우는 인간의 능력을 계속 소중히 여겨야 합니다." }
    ],
    vocab: [
      { en: "rapidly", ko: "빠르게" },
      { en: "capture", ko: "담아내다, 포착하다" },
      { en: "context", ko: "맥락, 상황" },
      { en: "rely on", ko: "의존하다" },
      { en: "passive", ko: "수동적인" }
    ] }
];
