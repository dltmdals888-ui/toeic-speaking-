// 말문 — 토익스피킹 연습 문제 (모두 새로 쓴 연습용 문제. 실제 시험·다른 앱 문제 아님)
// type: read(1~2) · picture(3~4) · respond(5~7) · info(8~10) · opinion(11)
// prep/ans = 준비·답변 시간(초)

const PART_INFO = {
  1: { name: '파트 1 · 문장 읽기', en: 'Read a Text Aloud', qs: '1~2번', tip: '화면의 글을 소리 내어 읽어요. 준비 45초, 답변 45초.' },
  2: { name: '파트 2 · 사진 묘사', en: 'Describe a Picture', qs: '3~4번', tip: '사진을 최대한 자세히 설명해요. 준비 45초, 답변 30초.' },
  3: { name: '파트 3 · 듣고 질문에 답하기', en: 'Respond to Questions', qs: '5~7번', tip: '전화 설문에 답해요. 준비 3초, 답변 15·15·30초.' },
  4: { name: '파트 4 · 정보 보고 답하기', en: 'Respond Using Information', qs: '8~10번', tip: '표를 45초 읽고, 질문에 표 내용으로 답해요. 답변 15·15·30초.' },
  5: { name: '파트 5 · 의견 말하기', en: 'Express an Opinion', qs: '11번', tip: '내 의견과 이유·예시를 말해요. 준비 45초, 답변 60초.' }
};

function partOf(n) { return n <= 2 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : n <= 10 ? 4 : 5; }

const RAW_TESTS = [
  {
    title: '실전 모의고사 1',
    read: [
      "Attention, shoppers. Thank you for visiting Greenway Market. This weekend only, we are offering special discounts on fresh fruit, baked goods, and household cleaning supplies. If you spend more than fifty dollars, you will receive a free reusable shopping bag. Please visit our customer service desk near the main entrance for more details. Have a pleasant day!",
      "Good evening, and welcome to Business Today. On tonight's program, we will talk with the owner of a small bakery that recently opened its third location downtown. She will share how she hired staff, managed costs, and built a loyal customer base. Later in the show, we'll take a look at this week's weather and traffic updates. Stay tuned."
    ],
    pictures: ['img/p1.jpg', 'img/p2.jpg'],
    respond: {
      scenario: "Imagine that a marketing firm is doing research in your country. You have agreed to participate in a telephone interview about coffee shops.",
      qs: [
        "How often do you go to a coffee shop, and who do you usually go with?",
        "What time of day do you usually visit a coffee shop, and why?",
        "When choosing a coffee shop, which is more important to you: the price of the drinks or the atmosphere? Why?"
      ]
    },
    info: {
      title: 'Riverside Community Center — Weekend Cooking Classes (May)',
      notes: ['Location: Room 204, 2nd floor', 'Fee: $25 per class (members $20)'],
      head: ['Date', 'Time', 'Class', 'Instructor'],
      rows: [
        ['Sat, May 4', '10:00 a.m. – 12:00 p.m.', 'Easy Italian Pasta', 'Maria Lopez'],
        ['Sat, May 11', '10:00 a.m. – 12:00 p.m.', 'Korean Home Cooking', 'Jiwoo Park'],
        ['Sun, May 12', '2:00 – 4:00 p.m.', 'Healthy Breakfast Ideas — CANCELED', '—'],
        ['Sat, May 18', '1:00 – 3:00 p.m.', 'Baking Bread at Home', 'Tom Becker'],
        ['Sat, May 25', '1:00 – 3:00 p.m.', 'Baking Desserts', 'Tom Becker']
      ],
      intro: "Hi, I'm interested in taking a cooking class at the community center this month. I have a few questions.",
      qs: [
        "Where will the classes be held, and how much does each class cost?",
        "I heard there is a breakfast class on Sunday, May twelfth. Is that right?",
        "I really like baking. Could you tell me about all the classes related to baking?"
      ]
    },
    opinion: "Do you agree or disagree with the following statement? It is better for employees to work from home than in an office. Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 2',
    read: [
      "Welcome aboard the City Express Bus. This bus makes stops at Central Station, the public library, and Lakeside Park. Please keep your bags off the seats so that other passengers can sit down. Remember that food and drinks are not allowed on board. Our final stop, Harbor Terminal, will be in approximately forty minutes. Thank you for riding with us.",
      "Are you looking for a comfortable place to work out? Come to Peak Fitness, the newest gym in town! We offer yoga, swimming, and weight training classes for all ages. Our friendly trainers will create a personal exercise plan just for you. Sign up before the end of the month, and your first week is completely free."
    ],
    pictures: ['img/p3.jpg', 'img/p4.jpg'],
    respond: {
      scenario: "Imagine that a Canadian research firm is doing research about smartphones. You have agreed to participate in a telephone interview about mobile apps.",
      qs: [
        "How many hours a day do you use your smartphone, and what do you mostly use it for?",
        "Have you ever paid for a mobile app? Why or why not?",
        "Would you be interested in using an app that helps you manage your daily schedule? Why or why not?"
      ]
    },
    info: {
      title: 'Business Trip Itinerary — Daniel Kim, Sales Manager',
      notes: ['Seoul → Singapore'],
      head: ['Date', 'Time', 'Schedule'],
      rows: [
        ['Mon, June 9', '9:15 a.m.', 'Depart Incheon (Flight SG 612) → Arrive Singapore 2:40 p.m.'],
        ['Mon, June 9', '6:00 p.m.', 'Dinner with regional sales team (Marina Hotel restaurant)'],
        ['Tue, June 10', '10:00 a.m.', 'Meeting with ABC Electronics (client office)'],
        ['Tue, June 10', '3:00 p.m.', 'Factory tour — CANCELED'],
        ['Wed, June 11', '9:00 a.m.', 'Presentation: New Product Line (Conference Room B)'],
        ['Wed, June 11', '4:30 p.m.', 'Depart Singapore (Flight SG 615)']
      ],
      intro: "Hi, this is Daniel. I've lost my copy of the itinerary for my business trip. Could you answer some questions for me?",
      qs: [
        "What time does my flight leave on Monday, and when do I arrive in Singapore?",
        "I'm going on the factory tour on Tuesday afternoon, right?",
        "Can you tell me everything I'm scheduled to do on Wednesday?"
      ]
    },
    opinion: "Some people prefer to spend their free time with friends, while others prefer to spend it alone. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 3',
    read: [
      "Thank you for calling Bright Smile Dental Clinic. Our office is open from nine a.m. to six p.m., Monday through Friday, and from ten a.m. to two p.m. on Saturdays. To make or change an appointment, please press one. For questions about insurance and payments, please press two. To speak with a receptionist, please stay on the line.",
      "In local news, the city of Westfield will open a new public park next Saturday. The park includes walking trails, a children's playground, and a large outdoor stage for concerts. City officials say the project was completed two months ahead of schedule. Residents are invited to the opening ceremony, which begins at eleven o'clock in the morning."
    ],
    pictures: ['img/p5.jpg', 'img/p6.jpg'],
    respond: {
      scenario: "Imagine that a travel magazine is preparing an article. You have agreed to participate in a telephone interview about vacations.",
      qs: [
        "When was the last time you went on a trip, and where did you go?",
        "Do you usually plan your trips in advance? Why or why not?",
        "If you had one week of vacation, would you rather travel abroad or relax at home? Why?"
      ]
    },
    info: {
      title: 'Hartwell Marketing — New Employee Orientation',
      notes: ['Monday, March 3', 'Training Room A'],
      head: ['Time', 'Session', 'Leader'],
      rows: [
        ['9:00 – 9:30', 'Welcome and Introduction', 'Susan Clark, HR Director'],
        ['9:30 – 10:30', 'Company History and Values', 'Brian Lee, CEO'],
        ['10:30 – 10:45', 'Coffee Break', ''],
        ['10:45 – 12:00', 'Computer Systems Training', 'IT Team'],
        ['12:00 – 1:00', 'Lunch (provided in the cafeteria)', ''],
        ['1:00 – 2:30', 'Team Meetings by Department', 'Department Managers'],
        ['2:30 – 3:00', 'Q&A Session', 'Susan Clark, HR Director']
      ],
      intro: "Hello, I'm a new employee starting on Monday. I'd like to ask a few questions about the orientation.",
      qs: [
        "What time does the orientation start, and where should I go?",
        "Do I need to bring my own lunch?",
        "Could you tell me about the sessions led by Susan Clark?"
      ]
    },
    opinion: "Do you agree or disagree with the following statement? College students should have a part-time job while they are in school. Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 4',
    read: [
      "Attention, all passengers. Flight three-oh-seven to Tokyo has been delayed due to bad weather. The new departure time is four fifteen p.m. Passengers on this flight may receive a free meal coupon at the information desk near Gate Twelve. We apologize for the inconvenience and thank you for your patience. Further updates will be announced shortly.",
      "Are you tired of cooking dinner after a long day at work? Try Fresh Box, the meal kit delivery service that brings fresh ingredients and simple recipes right to your door. You can choose from Korean, Italian, and vegetarian menus. Order today, and get twenty percent off your first three boxes."
    ],
    pictures: ['img/p7.jpg', 'img/p8.jpg'],
    respond: {
      scenario: "Imagine that a research company is doing a survey in your area. You have agreed to participate in a telephone interview about exercise.",
      qs: [
        "How often do you exercise, and what kind of exercise do you do?",
        "Where do you usually exercise, and why do you like that place?",
        "Do you think it is better to exercise alone or with a group of people? Why?"
      ]
    },
    info: {
      title: 'Lakeview Public Library — Free Events in October',
      notes: ['All events are free'],
      head: ['Date', 'Time', 'Event', 'Place'],
      rows: [
        ['Thu, Oct 3', '7:00 p.m.', 'Book Talk: Writing Mystery Novels (Author Karen Wells)', 'Main Hall'],
        ['Thu, Oct 10', '7:00 p.m.', 'Smartphone Photography Tips (Photographer Leo Grant)', 'Room 3'],
        ['Sat, Oct 12', '11:00 a.m.', "Storytime for Kids (ages 4–7)", "Children's Room"],
        ['Sat, Oct 19', '2:00 p.m.', 'Job Interview Workshop (Career Coach Amy Choi) — registration required', 'Room 3'],
        ['Sat, Oct 26', '2:00 p.m.', 'Resume Writing Workshop (Career Coach Amy Choi) — registration required', 'Room 3']
      ],
      intro: "Hi, I saw a notice about free events at the library this month. Can I ask you some questions?",
      qs: [
        "What is the first event this month, and what time does it start?",
        "I'd like to go to the photography event. It's on a Saturday, isn't it?",
        "I'm looking for a new job. Could you tell me about the events that might help me?"
      ]
    },
    opinion: "When choosing a job, which is more important to you: a high salary or good relationships with coworkers? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 5',
    read: [
      "Good morning, everyone, and welcome to the Harbor City Museum. Today's guided tour will last about one hour. We will begin in the modern art gallery, then move to the history section on the second floor. Please do not touch the paintings, and remember that flash photography is not permitted. At the end of the tour, feel free to visit our gift shop and café.",
      "Here is your weekend weather forecast. Saturday will be sunny and warm, with temperatures reaching twenty-five degrees. However, on Sunday, strong winds and heavy rain are expected in the afternoon. If you are planning outdoor activities, Saturday will be the better choice. Don't forget to bring an umbrella on Sunday."
    ],
    pictures: ['img/p9.jpg', 'img/p10.jpg'],
    respond: {
      scenario: "Imagine that a British marketing firm is doing research in your country. You have agreed to participate in a telephone interview about online shopping.",
      qs: [
        "When was the last time you bought something online, and what did you buy?",
        "What kinds of products do you prefer to buy in a store instead of online?",
        "What are the advantages of reading customer reviews before buying a product online?"
      ]
    },
    info: {
      title: 'Global Tech Conference — Day 1 Program',
      notes: ['Sunrise Convention Center'],
      head: ['Time', 'Session', 'Speaker', 'Place'],
      rows: [
        ['9:00 – 9:30', 'Registration & Breakfast', '', 'Main Lobby'],
        ['9:30 – 10:30', 'Keynote: The Future of AI in Business', 'Dr. Rachel Moore', 'Grand Hall'],
        ['10:45 – 11:45', 'Workshop: Cloud Security Basics', 'Kevin Park', 'Room 201'],
        ['12:00 – 1:00', 'Lunch', '', 'Garden Terrace'],
        ['1:15 – 2:15', 'Panel: Startups in Asia', 'Various speakers', 'Grand Hall'],
        ['2:30 – 3:30', 'Workshop: Data Analysis for Beginners', 'Kevin Park', 'Room 201 → moved to Room 305']
      ],
      intro: "Hi, I'm attending the tech conference tomorrow, but I don't have the program with me. Can you help me?",
      qs: [
        "What time does registration begin, and where is it?",
        "I heard the keynote speech is in Room 201. Is that correct?",
        "I'm interested in Kevin Park's sessions. Can you give me all the details?"
      ]
    },
    opinion: "Do you agree or disagree with the following statement? Children should learn to use computers at an early age. Use specific reasons and examples to support your opinion."
  }
];

// 시험 문항으로 펼치기
function buildTest(raw, idx) {
  const id = 'T' + (idx + 1);
  const items = [];
  raw.read.forEach((text, i) => items.push({ n: i + 1, type: 'read', prep: 45, ans: 45, text }));
  raw.pictures.forEach((img, i) => items.push({ n: i + 3, type: 'picture', prep: 45, ans: 30, img }));
  raw.respond.qs.forEach((q, i) => items.push({
    n: i + 5, type: 'respond', prep: 3, ans: i === 2 ? 30 : 15,
    scenario: raw.respond.scenario, question: q, group: id + '-R'
  }));
  raw.info.qs.forEach((q, i) => items.push({
    n: i + 8, type: 'info', prep: 3, ans: i === 2 ? 30 : 15, readTime: 45,
    info: raw.info, question: q, repeat: i === 2, group: id + '-I'
  }));
  items.push({ n: 11, type: 'opinion', prep: 45, ans: 60, question: raw.opinion });
  items.forEach(it => { it.testId = id; it.key = id + '-Q' + it.n; it.part = partOf(it.n); });
  return { id, title: raw.title, items };
}

const TESTS = RAW_TESTS.map(buildTest);

// 파트별 연습용 묶음 (파트 3·4는 3문항 한 세트)
function practiceSets(part) {
  const out = [];
  TESTS.forEach(t => {
    const its = t.items.filter(it => it.part === part);
    if (part === 1 || part === 2) its.forEach(it => out.push({ label: t.title + ' · ' + it.n + '번', items: [it] }));
    else out.push({ label: t.title + ' · ' + PART_INFO[part].qs, items: its });
  });
  return out;
}

// 미니테스트: 파트마다 1문항씩 (5문항, 약 6분)
function miniTest(seed) {
  const pick = (arr) => arr[(seed + arr.length) % arr.length];
  const t = (k) => TESTS[(seed + k) % TESTS.length];
  const items = [
    t(0).items.find(it => it.n === 1),
    t(1).items.find(it => it.n === 3),
    t(2).items.find(it => it.n === 7),
    t(3).items.find(it => it.n === 10),
    t(4).items.find(it => it.n === 11)
  ];
  void pick;
  return { id: 'MINI', title: '미니테스트 (5문항)', items };
}

// 만능 템플릿 (직접 쓴 연습용 문장)
const TEMPLATES = [
  {
    part: 1, title: '파트 1 — 읽기 요령',
    tips: [
      '쉼표(,)와 마침표(.)에서 살짝 끊어 읽어요.',
      '나열(A, B, and C)은 A↗ B↗ and C↘ 처럼 마지막만 내려요.',
      '고유명사·숫자는 또박또박, 조금 천천히.',
      '모르는 단어도 멈추지 말고 자신 있게 읽어요.'
    ],
    lines: [
      "We offer yoga, swimming, and weight training classes.",
      "Please visit our customer service desk near the main entrance.",
      "The new departure time is four fifteen p.m."
    ]
  },
  {
    part: 2, title: '파트 2 — 사진 묘사 틀',
    tips: ['장소 → 가장 눈에 띄는 사람 → 왼쪽·가운데·오른쪽 → 뒤쪽 → 느낌 순서로.', '동사는 현재진행형(is ~ing)으로.'],
    lines: [
      "This picture was taken at an outdoor market.",
      "The first thing I notice is a woman who is choosing some flowers.",
      "On the left side of the picture, a man is holding a shopping bag.",
      "In the middle, there are several tables with colorful products.",
      "In the background, I can see some tall buildings and trees.",
      "Overall, it looks like a busy but pleasant day."
    ]
  },
  {
    part: 3, title: '파트 3 — 전화 설문 답하기 틀',
    tips: ['첫 문장에서 질문의 단어를 그대로 받아 바로 답해요.', '15초 문항은 답 + 이유 1개, 30초 문항은 답 + 이유 2개(예시).'],
    lines: [
      "I usually go to a coffee shop about twice a week, mostly with my coworkers.",
      "That's because it's a good place to relax and talk.",
      "Personally, I think the atmosphere is more important than the price.",
      "For example, when I study, I need a quiet and comfortable place.",
      "So, I'm willing to pay a little more for a nice atmosphere."
    ]
  },
  {
    part: 4, title: '파트 4 — 표 보고 답하기 틀',
    tips: ['표의 단어를 그대로 읽어 정확하게 답해요.', '틀린 정보 확인 질문(9번)은 "Actually"로 바로잡아요.', '10번은 "There are two ~. First, ~ Second, ~"로 묶어요.'],
    lines: [
      "Sure, let me check the schedule for you.",
      "The classes will be held in Room 204 on the second floor, and each class costs twenty-five dollars.",
      "I'm sorry, but that class has been canceled.",
      "Actually, the keynote speech will be in the Grand Hall, not in Room 201.",
      "There are two sessions you might be interested in. First, ... Second, ..."
    ]
  },
  {
    part: 5, title: '파트 5 — 의견 말하기 틀',
    tips: ['첫 문장에 입장 → 이유 2개 → 내 경험 예시 → 마무리.', '60초를 다 채우려면 예시를 구체적으로(언제·어디서·무엇을).'],
    lines: [
      "I agree with the statement that employees should be able to work from home.",
      "I have two reasons to support my opinion.",
      "First, working from home saves a lot of commuting time.",
      "For example, when I worked from home last year, I had two more hours every day.",
      "Second, people can focus better in a quiet environment.",
      "For these reasons, I believe working from home is a better choice."
    ]
  }
];
