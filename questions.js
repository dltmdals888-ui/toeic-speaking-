// 말문 — 토익스피킹 연습 문제 15회 (모두 새로 쓴 연습용 문제. 실제 시험·다른 앱 문제 아님)
// 1~5회 클로드, 6~15회 딥시크 초안 → 클로드 검수·수정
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
  },
  // ---- 6~10회: 딥시크가 쓰고 클로드가 검수·수정 (12/16) ----
  {
    title: '실전 모의고사 6',
    read: [
      "This is an announcement for all employees of Larkfield Logistics. Tomorrow's budget meeting has been moved from the Birch Room to Cedar Hall, so please arrive by nine forty-five. Please bring your expense reports, a laptop, and your updated project timelines. Coffee and light snacks will be served at the entrance. Thank you.",
      "Attention shoppers! Delmar Office Supply now offers same-day delivery for orders placed before noon. Our downtown branch on Harbor Street also holds free printing workshops every Saturday, covering business cards, flyers, and labels. Sign up online or ask any team member at the service counter."
    ],
    pictures: ['img/p24.jpg', 'img/p12.jpg'],
    respond: {
      scenario: "Imagine that a business consulting firm is doing research on workplace meetings. You have agreed to participate in a telephone interview about meetings at work.",
      qs: [
        "How often do you attend meetings, and who usually organizes them?",
        "What kind of meetings do you find most useful?",
        "Do you think routine meetings should be held in person or by video call? Why?"
      ]
    },
    info: {
      title: 'Larkfield Logistics — Quarterly Budget Meeting',
      notes: ['Location: Cedar Hall, 2nd floor', 'Free for all employees'],
      head: ['Time', 'Session', 'Speaker'],
      rows: [
        ['9:45 a.m.', 'Registration and coffee', 'Dana Reyes'],
        ['10:00 a.m.', 'Department budget review', 'Lena Park'],
        ['10:45 a.m.', 'Project timeline update', 'Marcus Bell'],
        ['11:15 a.m.', 'Vendor cost report — CANCELED', '—'],
        ['11:45 a.m.', 'Q&A and next steps', 'Dana Reyes'],
        ['12:15 p.m.', 'Lunch (moved to the Cedar Hall patio)', '']
      ],
      intro: "Hi, I'm attending tomorrow's budget meeting, but I lost the schedule. Can I ask you a few questions?",
      qs: [
        "What time does the project timeline update start, and who is giving the department budget review?",
        "The vendor cost report is at eleven fifteen, right?",
        "Could you tell me what happens after eleven forty-five?"
      ]
    },
    opinion: "Some companies let employees choose their own working hours, while others set fixed hours for everyone. Which do you think works better for a team? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 7',
    read: [
      "Welcome to Northbrook Fitness Club. Our renovated gym on Pine Avenue now opens at five thirty a.m. on weekdays, and the new swimming pool is free for members on Tuesdays and Thursdays. Please remember to bring a towel, your membership card, and indoor shoes. Personal training can be booked at the front desk.",
      "Here is a traffic update. Due to road work on Mill Road, buses fourteen, twenty-two, and thirty-one are running ten minutes late this morning. Riders heading to the stadium should take the express shuttle from Central Station instead. Normal service is expected to return by one p.m."
    ],
    pictures: ['img/p15.jpg', 'img/p13.jpg'],
    respond: {
      scenario: "Imagine that a city health office is doing research on exercise habits. You have agreed to participate in a telephone interview about how you stay active.",
      qs: [
        "How often do you exercise, and where do you usually work out?",
        "What kind of exercise do you enjoy the most?",
        "If a new gym opened near your home, what would make you want to join it? Why?"
      ]
    },
    info: {
      title: 'Northbrook Fitness Club — Saturday Class Schedule',
      notes: ['Studio B (unless noted)', '$8 per class for members'],
      head: ['Time', 'Class', 'Instructor'],
      rows: [
        ['6:00 a.m.', 'Morning Stretch', 'Nina Cole'],
        ['7:00 a.m.', 'Cycling Basics', 'Sam Ortiz'],
        ['9:00 a.m.', 'Strength Training (moved to Studio A)', 'Ray Turner'],
        ['5:30 p.m.', 'Yoga Flow', 'Nina Cole'],
        ['6:30 p.m.', 'Pilates Core — CANCELED', '—'],
        ['7:30 p.m.', 'Evening Cardio', 'Sam Ortiz']
      ],
      intro: "Hi, I'm thinking about taking some classes at your club this Saturday. Could you help me with the schedule?",
      qs: [
        "What time does Cycling Basics start, and who teaches Yoga Flow?",
        "I'd like to take the Pilates class at six thirty. That's still on, right?",
        "I can only come in the morning. Which classes can I take before ten a.m.?"
      ]
    },
    opinion: "Some people prefer exercising at a large gym with many machines, while others prefer working out at home. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 8',
    read: [
      "Thank you for calling Harbor Home Goods. Orders placed before two p.m. are shipped the same day, and delivery is free on purchases over sixty dollars. Our online store also offers gift wrapping, a thirty-day return policy, and a monthly coupon for members. To check an order, please press one.",
      "Attention customers. Riverside Mall will hold a weekend sale from Friday to Sunday. Discounts of up to forty percent apply to clothing, kitchen items, and bedding. Please note that the electronics section on the second floor will be closed for renovation until next Monday."
    ],
    pictures: ['img/p20.jpg', 'img/p22.jpg'],
    respond: {
      scenario: "Imagine that a retail research company is doing a study on online shopping. You have agreed to participate in a telephone interview about ordering products online.",
      qs: [
        "How often do you shop online, and what do you usually buy?",
        "What is the most important thing when you choose an online store?",
        "Do you prefer to buy clothes online or in a store? Why?"
      ]
    },
    info: {
      title: 'Harbor Home Goods — Friday Order Pickup Times',
      notes: ['Pickup counter, first floor', 'No charge for pickup'],
      head: ['Time', 'Order Type', 'Staff'],
      rows: [
        ['10:00 a.m.', 'Home decor pickup', 'Ellie Grant'],
        ['11:00 a.m.', 'Kitchenware pickup', 'Owen Shaw'],
        ['2:00 p.m.', 'Bedding pickup (moved from 1:00 p.m.)', 'Ellie Grant'],
        ['3:00 p.m.', 'Gift order pickup — CANCELED', '—'],
        ['4:00 p.m.', 'Returns and exchanges', 'Owen Shaw']
      ],
      intro: "Hello, I ordered a few things from your online store, and I'd like to pick them up on Friday. Can I ask some questions?",
      qs: [
        "When can I pick up home decor orders, and where is the pickup counter?",
        "My bedding order is ready at one p.m., right?",
        "I can only come in the afternoon. What can I do at the store after two p.m.?"
      ]
    },
    opinion: "Some shoppers choose the cheapest product even if delivery takes longer, while others pay more for fast delivery. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 9',
    read: [
      "Good morning, students. This is a reminder from the Clearview Language Center about our online writing course, which begins next Monday. Live classes meet on Tuesdays and Thursdays from seven to eight thirty p.m., and every session is recorded. Please complete the placement test, upload a short introduction, and check your email for the class link.",
      "Attention, library visitors. The second-floor study rooms are open until midnight during exam week. Group rooms can be reserved online for up to three hours a day. Please make phone calls in the lobby, and return borrowed chargers to the front desk."
    ],
    pictures: ['img/p25.jpg', 'img/p26.jpg'],
    respond: {
      scenario: "Imagine that an education research group is doing a study on online courses. You have agreed to participate in a telephone interview about online learning.",
      qs: [
        "Have you ever taken an online course? What subject was it?",
        "What do you like most about online classes?",
        "Do you think online courses are as effective as classes in a classroom? Why or why not?"
      ]
    },
    info: {
      title: 'Clearview Language Center — Online Writing Course (Week 1)',
      notes: ['Platform: Clearview student portal', 'Fee: $45 per month'],
      head: ['Day & Time', 'Session', 'Instructor'],
      rows: [
        ['Mon 7:00 p.m.', 'Orientation and course tour', 'Ms. Halden'],
        ['Tue 7:00 p.m.', 'Paragraph Structure', 'Ms. Halden'],
        ['Thu 7:00 p.m.', 'Grammar Clinic', 'Mr. Ito'],
        ['Sat 10:00 a.m.', 'Peer Review Workshop (moved from Friday)', 'Mr. Ito'],
        ['Sun 5:00 p.m.', 'Essay Feedback Session — CANCELED', '—']
      ],
      intro: "Hi, I just signed up for the online writing course. Could you tell me about the schedule for the first week?",
      qs: [
        "How much does the course cost, and what time is the orientation?",
        "There's an essay feedback session on Sunday at five, right?",
        "Can you tell me about the sessions taught by Mr. Ito?"
      ]
    },
    opinion: "Some students prefer to study one subject at a time until they master it, while others prefer to study several subjects each day. Which do you think is better, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 10',
    read: [
      "Attention, commuters. Starting next month, the Green Line will run every eight minutes during the morning rush hour. The city has also added two new express stops, Oakfield and West Pier, and a discounted monthly pass for students and seniors. For route maps, visit the transit office or download the city transit app.",
      "This is a message from the Metro Transit customer service desk. The downtown shuttle will not operate on Saturday because of a street festival. Buses five and twelve will replace the shuttle, and extra staff will be at Central Station to help passengers plan their trips."
    ],
    pictures: ['img/p16.jpg', 'img/p17.jpg'],
    respond: {
      scenario: "Imagine that a transportation research institute is doing a study on commuting. You have agreed to participate in a telephone interview about your daily commute.",
      qs: [
        "How do you usually get to work or school, and how long does it take?",
        "What is the biggest problem with your commute?",
        "Do you think cities should spend more money on public transportation or on roads for cars? Why?"
      ]
    },
    info: {
      title: 'Green Line Express — Weekday Morning Trains',
      notes: ['Central Station, Platform 3 (unless noted)', '$2.50 per ride'],
      head: ['Time', 'Route', 'Train'],
      rows: [
        ['7:00 a.m.', 'Central → Oakfield', 'G-102'],
        ['7:20 a.m.', 'Central → West Pier', 'G-104'],
        ['7:40 a.m.', 'Central → Oakfield (Platform 5)', 'G-106'],
        ['8:00 a.m.', 'Central → Harbor Park', 'G-108'],
        ['8:20 a.m.', 'Central → West Pier — CANCELED', 'G-110'],
        ['8:40 a.m.', 'Central → Oakfield', 'G-112']
      ],
      intro: "Hi, I'm going to take the Green Line tomorrow morning. Can I ask you some questions about the trains?",
      qs: [
        "How much is one ride, and which platform do the trains leave from?",
        "I'm planning to take the eight twenty train to West Pier. Is that OK?",
        "I need to go to Oakfield. Which trains can I take, and when do they leave?"
      ]
    },
    opinion: "Some people listen to music or podcasts while commuting, while others prefer to read or rest. Which is a better way to spend commuting time? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 11',
    read: [
      "Good evening, shoppers. Harborview Market's annual Harvest Festival is this Saturday from ten a.m. to six p.m. in the main parking lot. We will have fresh bread, local honey, apple cider, and grilled corn from three family farms. Chef Lena Marchetti will give a cooking demonstration at noon. Please note that the east entrance will be closed all day.",
      "Attention, passengers on the four fifteen express to Calloway. Because of signal repairs near Millbrook Station, this train will make extra stops at Riverton, Dover Park, and Gable Hill. We expect to arrive about fifteen minutes late. For more information, please speak with a staff member at the ticket counter."
    ],
    pictures: ['img/p11.jpg', 'img/p14.jpg'],
    respond: {
      scenario: "Imagine that a market research company is doing research about food culture. You have agreed to participate in a telephone interview about eating out.",
      qs: [
        "How often do you eat at restaurants in a typical week?",
        "Who do you usually eat out with, and where do you go?",
        "Do you think cooking at home is better than eating at restaurants? Why or why not?"
      ]
    },
    info: {
      title: 'Brookfield Community Kitchen — Saturday Cooking Classes',
      notes: ['Room 2', '$25 per class (ingredients included)'],
      head: ['Time', 'Class', 'Instructor'],
      rows: [
        ['10:00 a.m.', 'Knife Skills Basics', 'Daniel Okafor'],
        ['11:30 a.m.', 'Homemade Pasta', 'Lena Marchetti'],
        ['1:00 p.m.', 'Sourdough Bread', 'Priya Raman'],
        ['2:30 p.m.', 'Thai Street Food — CANCELED', '—'],
        ['4:00 p.m.', 'Quick Weeknight Dinners', 'Tom Walsh'],
        ['5:30 p.m.', 'Chocolate Desserts', 'Hannah Lind']
      ],
      intro: "Hi, I'm interested in your cooking classes on Saturday. I'm planning to sign up for two of them.",
      qs: [
        "What time does the Homemade Pasta class start, and who teaches it?",
        "I really want to take the Thai Street Food class at two thirty. Is there still space?",
        "I'm only free after lunch. Which classes can I take in the afternoon?"
      ]
    },
    opinion: "Some people like to try new restaurants, while others prefer to go back to the same familiar places. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 12',
    read: [
      "Welcome to the Northgate Arts Center. Tonight's performance of The Glass Orchard begins at seven thirty in the Grand Hall. Please turn off your mobile phones and cameras during the show. There will be one twenty-minute intermission. Coffee, tea, and light snacks can be purchased in the lobby. Enjoy the show!",
      "Thank you for calling the Riverside Museum. Our new photography exhibition, Streets of Winter, opens this Friday and runs through March thirtieth. Admission is free for members and twelve dollars for other visitors. Guided tours are offered at eleven a.m. and three p.m. every day. The east wing is closed on Mondays."
    ],
    pictures: ['img/p18.jpg', 'img/p19.jpg'],
    respond: {
      scenario: "Imagine that a city cultural office is doing research about leisure activities. You have agreed to participate in a telephone interview about concerts and exhibitions.",
      qs: [
        "How often do you go to concerts or exhibitions?",
        "Who do you usually go to cultural events with?",
        "Do you think free cultural events are better than paid ones? Why or why not?"
      ]
    },
    info: {
      title: 'Lakeside Summer Concert Series',
      notes: ['Lakeside Park Amphitheater · 7:00 p.m.', 'Tickets: $15, children under 12 free'],
      head: ['Date', 'Performance', 'Artist'],
      rows: [
        ['June 7', 'Jazz Night', 'The Ellison Quartet'],
        ['June 14', 'Classical Strings', 'Sofia Bergman'],
        ['June 21', 'Folk Evening', 'Cedar & Pine'],
        ['July 5', 'Rock Retro (moved from June 28)', 'The Holloways'],
        ['July 12', 'Piano Recital', 'Kenji Morita']
      ],
      intro: "Hello, I'm calling about the Lakeside Summer Concert Series. I want to take my family to a few shows.",
      qs: [
        "When is the Folk Evening, and how much are the tickets?",
        "The Rock Retro concert is on June twenty-eighth, isn't it?",
        "We're only free in June. Which concerts can we see in June?"
      ]
    },
    opinion: "Some people prefer spending their free time outdoors, while others prefer indoor activities such as museums and movies. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 13',
    read: [
      "Hello, this is Pinecrest Movers. Your moving date is confirmed for Saturday, April twelfth. Our team will arrive between eight and eight thirty in the morning. Please pack fragile items in boxes marked fragile, and keep your valuables with you. If you need extra boxes, tape, or bubble wrap, please call us by Wednesday.",
      "Attention, residents of Maple Court Apartments. The water will be shut off on Tuesday from nine a.m. to three p.m. for pipe repairs. Please store enough water for drinking and cooking. The laundry room will also be closed during this time. We apologize for the inconvenience."
    ],
    pictures: ['img/p21.jpg', 'img/p23.jpg'],
    respond: {
      scenario: "Imagine that a housing magazine is doing research in your area. You have agreed to participate in a telephone interview about where you live.",
      qs: [
        "How long have you lived in your current home?",
        "What do you like most about your neighborhood?",
        "Would you rather live in a small apartment in the city or a large house in the suburbs? Why?"
      ]
    },
    info: {
      title: 'Moving Day Schedule — Saturday, April 12',
      notes: ['Moving company: Pinecrest Movers'],
      head: ['Time', 'Task', 'Person in Charge'],
      rows: [
        ['7:00 a.m.', 'Pack fragile kitchen items', 'Nora'],
        ['8:30 a.m.', 'Load boxes into the truck', 'Pinecrest team'],
        ['10:00 a.m.', 'Disconnect internet and gas', 'Sam'],
        ['11:30 a.m.', 'Clean the old apartment', 'Nora and Sam'],
        ['2:30 p.m.', 'Unload at the new house (moved from 1:00 p.m.)', 'Pinecrest team'],
        ['4:00 p.m.', 'Return keys to the landlord', 'Sam']
      ],
      intro: "Hi, I'm helping Nora and Sam move on Saturday, but I don't have the schedule. Can you help me?",
      qs: [
        "What time will the boxes be loaded into the truck, and who is cleaning the old apartment?",
        "The boxes will be unloaded at the new house at one p.m., right?",
        "Could you tell me about all the tasks Sam is doing that day?"
      ]
    },
    opinion: "Some people like to decorate their homes with many personal items, while others prefer a simple and clean look. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 14',
    read: [
      "Good morning, students. This is Principal Alvarez. Our school is starting a new recycling program next Monday. Blue bins are for paper, green bins are for plastic bottles, and gray bins are for food waste. Please rinse bottles before you put them in the green bins. Thank you for helping keep our school clean.",
      "This is a message from the City Recycling Center. Because of the holiday, the center will be closed on Sunday and Monday. Curbside collection will be one day later all week. Glass, batteries, and old electronics must be brought to the center in person. For more information, please visit the city website."
    ],
    pictures: ['img/p27.jpg', 'img/p30.jpg'],
    respond: {
      scenario: "Imagine that an environmental group is doing research about recycling. You have agreed to participate in a telephone interview about recycling at home.",
      qs: [
        "How often do you take out the recycling at your home?",
        "What kinds of items do you recycle most often?",
        "Do you think schools should teach students about protecting the environment? Why or why not?"
      ]
    },
    info: {
      title: 'Riverton Recycling — Weekly Collection Guide',
      notes: ['Recycling Center: 44 Canal Road', 'Center hours: 8 a.m. – 5 p.m.'],
      head: ['Day', 'Material', 'How'],
      rows: [
        ['Monday', 'Paper and cardboard', 'Curbside pickup'],
        ['Tuesday', 'Plastic bottles', 'Curbside pickup (rinse first)'],
        ['Wednesday', 'Food waste', 'Curbside pickup (green bins only)'],
        ['Thursday', 'Glass jars', 'Drop off at the center only'],
        ['Friday', 'Metal cans', 'Curbside pickup'],
        ['Saturday', 'Old electronics', 'Drop off at the center, 10 a.m. – 2 p.m.']
      ],
      intro: "Hi, I just moved to Riverton, and I have some questions about recycling.",
      qs: [
        "Where is the recycling center, and what are its hours?",
        "So glass jars are picked up at the curb on Thursday, right?",
        "Which items do I have to bring to the recycling center myself?"
      ]
    },
    opinion: "Some people think individual actions like recycling make a big difference, while others think only governments and large companies can protect the environment. Which do you agree with, and why? Use specific reasons and examples to support your opinion."
  },
  {
    title: '실전 모의고사 15',
    read: [
      "Thank you for calling TechPoint Electronics. Our summer sale ends this Sunday. Smart watches are twenty percent off, and wireless headphones are buy one, get one half price. The first fifty customers will receive a free charging cable. Our store on Harbor Avenue is open from nine a.m. to nine p.m. every day.",
      "Attention, BrightNote users. A new update will be released on Friday. The update adds voice notes, dark mode, and a faster search tool. Your saved notes will not be affected. However, the app will be unavailable from six to eight a.m. on Friday morning, so please save your work before then."
    ],
    pictures: ['img/p28.jpg', 'img/p29.jpg'],
    respond: {
      scenario: "Imagine that a technology company is doing research in your country. You have agreed to participate in a telephone interview about smart devices.",
      qs: [
        "How many hours a day do you use your smartphone?",
        "Which device do you use most for work or study, and why?",
        "Do you think people depend too much on their smartphones? Why or why not?"
      ]
    },
    info: {
      title: 'TechPoint Summer Sale — In-Store Events (Saturday)',
      notes: ['Harbor Avenue store', 'Sale ends Sunday at 9 p.m.'],
      head: ['Time', 'Event', 'Staff'],
      rows: [
        ['10:00 a.m.', 'Smart watch demo', 'Ryan Choi'],
        ['11:30 a.m.', 'Headphone test zone', 'Mia Tanaka'],
        ['1:00 p.m.', 'Laptop setup help', 'Omar Haddad'],
        ['2:30 p.m.', 'Phone repair workshop — CANCELED', '—'],
        ['4:00 p.m.', 'Smart home Q&A', 'Elena Petrova'],
        ['5:30 p.m.', 'Free charging cable giveaway', 'Ryan Choi']
      ],
      intro: "Hi, I saw an ad for your summer sale. I'd like to know about the events at the store on Saturday.",
      qs: [
        "What time is the smart watch demo, and who runs the headphone test zone?",
        "I'd like to join the phone repair workshop at two thirty. That's still happening, right?",
        "Could you tell me about the events led by Ryan Choi?"
      ]
    },
    opinion: "Some people think smart devices make our lives easier, while others think they create more stress and distraction. Which opinion do you agree with, and why? Use specific reasons and examples to support your opinion."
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

// 실전문제 전용 묶음 (practice-data.js의 PRACTICE_DATA가 있으면 그것을 쓰고, 없으면 모의고사에서 가져옴)
let _practiceAllCache = null;
function pad2no(n) { return String(n).padStart(2, '0'); }
function buildPracticeSetsAll() {
  if (_practiceAllCache) return _practiceAllCache;
  const out = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  const hasPD = (typeof PRACTICE_DATA !== 'undefined' && PRACTICE_DATA);
  if (hasPD) {
    const read = Array.isArray(PRACTICE_DATA.read) ? PRACTICE_DATA.read : [];
    read.forEach((text, i) => {
      const no = pad2no(i + 1);
      const it = { n: 1, type: 'read', prep: 45, ans: 45, text: text, part: 1, testId: 'P', key: 'P1-' + no };
      out[1].push({ label: '실전문제 · 파트1 SET ' + no, items: [it] });
    });
    const respond = Array.isArray(PRACTICE_DATA.respond) ? PRACTICE_DATA.respond : [];
    respond.forEach((rs, i) => {
      const no = pad2no(i + 1), g = 'P3-' + no;
      const items = rs.qs.map((q, j) => ({
        n: j + 5, type: 'respond', prep: 3, ans: j === 2 ? 30 : 15,
        scenario: rs.scenario, question: q, part: 3, testId: 'P', key: g + '-Q' + (j + 5), group: g
      }));
      out[3].push({ label: '실전문제 · 파트3 SET ' + no, items: items });
    });
    const info = Array.isArray(PRACTICE_DATA.info) ? PRACTICE_DATA.info : [];
    info.forEach((inf, i) => {
      const no = pad2no(i + 1), g = 'P4-' + no;
      const items = inf.qs.map((q, j) => ({
        n: j + 8, type: 'info', prep: 3, ans: j === 2 ? 30 : 15, readTime: 45,
        info: inf, question: q, repeat: j === 2, part: 4, testId: 'P', key: g + '-Q' + (j + 8), group: g
      }));
      out[4].push({ label: '실전문제 · 파트4 SET ' + no, items: items });
    });
    const opinion = Array.isArray(PRACTICE_DATA.opinion) ? PRACTICE_DATA.opinion : [];
    opinion.forEach((q, i) => {
      const no = pad2no(i + 1);
      const it = { n: 11, type: 'opinion', prep: 45, ans: 60, question: q, part: 5, testId: 'P', key: 'P5-' + no };
      out[5].push({ label: '실전문제 · 파트5 SET ' + no, items: [it] });
    });
    // 파트 2는 새 사진이 없으니 모의고사 사진을 p30부터 거꾸로 씀
    const imgs = [];
    TESTS.forEach(t => t.items.forEach(it => { if (it.type === 'picture' && it.img && imgs.indexOf(it.img) < 0) imgs.push(it.img); }));
    imgs.sort((a, b) => {
      const na = Number((/(\d+)/.exec(a) || [0, 0])[1]);
      const nb = Number((/(\d+)/.exec(b) || [0, 0])[1]);
      return nb - na;
    });
    imgs.forEach((img, i) => {
      const no = pad2no(i + 1);
      const it = { n: 3, type: 'picture', prep: 45, ans: 30, img: img, part: 2, testId: 'P', key: 'P2-' + no };
      out[2].push({ label: '실전문제 · 파트2 SET ' + no, items: [it] });
    });
  } else {
    [1, 2, 3, 4, 5].forEach(part => {
      TESTS.forEach(t => {
        const its = t.items.filter(it => it.part === part);
        if (part === 1 || part === 2) its.forEach(it => out[part].push({ label: t.title + ' · ' + it.n + '번', items: [it] }));
        else out[part].push({ label: t.title + ' · ' + PART_INFO[part].qs, items: its });
      });
    });
  }
  _practiceAllCache = out;
  return out;
}

// 파트별 연습용 묶음 (파트 3·4는 3문항 한 세트)
function practiceSets(part) {
  const all = buildPracticeSetsAll();
  return all[Number(part)] || [];
}

// 실전문제 문항을 key로 찾기 (app.js itemByKey·그룹 찾기용)
let _practiceItemMap = null;
function practiceItemByKey(key) {
  if (!_practiceItemMap) {
    _practiceItemMap = {};
    const all = buildPracticeSetsAll();
    [1, 2, 3, 4, 5].forEach(p => all[p].forEach(s => s.items.forEach(it => { _practiceItemMap[it.key] = it; })));
  }
  return _practiceItemMap[key] || null;
}
function groupItemsOf(it) {
  if (!it || !it.group) return [it];
  const all = buildPracticeSetsAll();
  for (const p of [1, 2, 3, 4, 5]) {
    for (const s of all[p]) {
      const g = s.items.filter(x => x.group === it.group);
      if (g.length) return g;
    }
  }
  const t = TESTS.find(x => x.id === it.testId);
  if (t) {
    const g = t.items.filter(x => x.group === it.group);
    if (g.length) return g;
  }
  return [it];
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
