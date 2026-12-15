// 말문 — 실전문제 전용 새 문제 (모의고사 15회 문제와 겹치지 않게 새로 쓴 연습용 문제)
// read: 파트1 지문 30개 · respond: 파트3 설문 20세트 · info: 파트4 표 15세트 · opinion: 파트5 의견 30개

const PRACTICE_DATA = {
  read: [
    "Good morning, guests of the Grandview Hotel. Breakfast is served daily from six thirty to ten in the Harbor Restaurant on the first floor. Today's buffet includes fresh pastries, fruit, and hot soup. Please have your room card ready at the entrance. If you need room service, dial extension 4 before nine thirty. Enjoy your stay in our city.",
    "Attention, book lovers! Paper Leaf Books is celebrating its tenth anniversary this Friday and Saturday. Everything in the store is twenty percent off, including novels, cookbooks, and children's picture books. Author Mina Torres will sign copies of her new mystery at two p.m. on Saturday. Free coffee and cookies will be available in the back corner. Come join us!",
    "Thank you for calling Fresh Fold Cleaners in Oakwood Plaza. Our pickup and delivery service is available on Mondays, Wednesdays, and Fridays. To schedule a pickup, press one. For questions about stains or special fabrics, press two. Our branch on Miller Avenue closes at seven p.m. on weekdays and four p.m. on Saturdays. Please leave a message after the tone.",
    "Welcome to Skyway Airport. The free terminal shuttle runs every ten minutes between Terminal A, Terminal B, and the long-term parking garage. The ride takes about six minutes. Passengers with heavy luggage should use the elevator near Gate Fourteen. Service ends at midnight, and the first shuttle leaves at five a.m. For more information, please ask any staff member at the blue counter.",
    "Thank you for calling Starlight Cinema. This week we are showing two new films: the science fiction adventure Beyond the Stars and the animated comedy Happy Dragons. Showtimes are at one, four, and eight p.m. daily. Students receive a discount on Tuesdays and Wednesdays. Please note that outside snacks are not allowed in the theater. Enjoy your movie!",
    "Attention, customers of Cedar Grocer. Starting next Monday, members of our loyalty program will earn double points on fresh produce, dairy products, and bakery items. You can also redeem points for discounts on your next purchase. To join for free, visit the service counter or sign up on our website. Thank you for shopping with us in Maplewood!",
    "Good afternoon, and welcome to Home and Garden Radio. Today, our guest is landscape designer Peter Novak. He will answer questions about growing tomatoes, choosing low-maintenance shrubs, and designing small backyard gardens. Listeners can send questions by email or call our studio line after three thirty. Later, we will share tips for keeping houseplants healthy through the winter.",
    "This is a recorded message for employees of Halton Insurance. Due to a severe snowstorm, the downtown office on Maple Street will close at two p.m. today. The afternoon staff meeting has been moved online, and the link has been sent to your work email. Please finish urgent claims, save your files, and take your laptops home. Stay safe on the roads.",
    "Hello, and thank you for calling Blue Olive Bistro. For reservations, press one. To place a takeout order, press two. We are open Tuesday through Sunday from eleven thirty a.m. to ten p.m. This weekend, our special menu features grilled salmon, mushroom risotto, and lemon cheesecake. Please have your table number ready when you arrive. Chef Marco Bell hopes to see you soon!",
    "Welcome to Riverstone Spa and Wellness Center. This Saturday only, we are offering discounts on Swedish massages, herbal facials, and hot stone treatments. Members receive an extra ten percent off. Please arrive twenty minutes before your appointment to enjoy our sauna and tea lounge. Bookings can be made online or by calling our Southside branch.",
    "Good morning, everyone. This is Professor Nakamura with an important reminder about Friday's field trip. We will meet at the Halloway Science Building at eight fifteen and travel by coach to the Riverbend Observatory. Please bring a notebook, comfortable shoes, and a packed lunch. The bus will return to campus by four thirty. Questions? Send me an email before Thursday.",
    "Attention, passengers waiting for the Bay Ferry. Because of strong winds, the nine a.m. crossing to Harbor Island has been canceled. The next ferry to Harbor Island will leave at eleven thirty and will stop at Pine Cove, Shell Beach, and Lighthouse Point. Tickets are available at the ticket booth near the south dock. We apologize for the delay.",
    "Thank you for calling Summit Appliances customer support. Our service technicians are available Monday to Saturday from eight a.m. to six p.m. To schedule a repair for a refrigerator, washing machine, or dishwasher, press one. For warranty questions, press two. Please have your model number and purchase date ready. Walk-in service is available at our Fairfax Avenue location.",
    "Hello, and welcome to Oakridge Community College. Registration for fall classes opens on Monday at eight a.m. Students can sign up for art history, business math, and introductory programming. Evening classes meet on Tuesdays and Thursdays at the College Center on Willow Road. Limited scholarships are available for new students. Visit the admissions office or our website for details.",
    "Are you looking for a new best friend? Visit Happy Paws Pet Shop in the Riverside Plaza this weekend for our adoption event. We have puppies, kittens, and friendly rabbits waiting for loving homes. Free pet food samples and training guides will be given to every new owner. Our store is open from nine to seven. Come meet your new companion today!",
    "Welcome to the Central Science Center. Our new exhibition, Space Exploration, opens this Saturday and includes interactive models of Mars, the Moon, and the International Space Station. Visitors can also watch a short film narrated by astronaut Lisa Chen. The exhibit is free for children under twelve and costs eight dollars for adults. The center is open daily from ten a.m. to six p.m.",
    "Ladies and gentlemen, welcome aboard Horizon Air flight 482 to Denver. Please place your smaller bags under the seat in front of you and your larger bags in the overhead bins. Our flight time today will be approximately two hours. We will not be serving a meal, but complimentary water, juice, and coffee are available. Please fasten your seat belt for takeoff.",
    "Thank you for calling Wellcare Pharmacy on Garden Street. Our pharmacist is available to answer questions about prescriptions, vitamins, and over-the-counter medicine from nine a.m. to seven p.m. To refill a prescription, press one and enter the number on your bottle. For store hours and flu shot appointments, press two. Please pick up your order at the counter near the back.",
    "In local news, the town of Fairmont will open its new footbridge over the creek this Friday. The bridge connects the town library with Cedar Park and includes bike lanes, benches, and a small garden. Mayor Patricia Gomez says the project took eight months to complete. A short opening ceremony will begin at five p.m., followed by a community walk.",
    "Good morning, travelers! This is the Travel Hour on Radio Seven. Today, we will explore three affordable destinations in Europe: Lisbon, Prague, and Budapest. Our correspondent Daniel Weiss will share tips on finding cheap hotels, using public buses, and tasting local food. We will also answer listener questions after the nine o'clock news. Please call or text the studio.",
    "Hello, and thank you for calling Sunny Rent-a-Car. Your reservation for an economy car at our Bayview Airport office is confirmed for July eighth. Please bring your driver's license, passport, and credit card to the pickup desk. You can add a child seat, GPS navigation, or additional insurance at check-in. Our office is open from six a.m. to eleven p.m. every day.",
    "Welcome to Harborview Marina. Our guided sunset boat tour departs every evening at six thirty from Dock Three. The ninety-minute cruise passes the old lighthouse, a seal colony, and the historic shipyard. Tickets include a free drink and light snacks. Please arrive fifteen minutes early and wear warm clothing, since it gets windy on the water. Book at the ticket office.",
    "Good afternoon, parents. This is Principal Deborah Walsh from Maplewood Elementary. Our annual science fair will be held next Thursday in the gymnasium. Students will present projects on plants, weather, and simple machines. Judges from the local high school will visit each table between nine and eleven a.m. Families are welcome to attend from one to three p.m. Thank you for supporting our young scientists.",
    "Hello, flower lovers! Bloom and Branch Florist is now open on Chestnut Street, right next to the post office. To celebrate, we are offering ten percent off bouquets, potted plants, and wedding flowers until Sunday. Our friendly designers can create custom arrangements for birthdays, anniversaries, and office events. Order online before noon for same-day delivery. We look forward to brightening your day!",
    "Thank you for calling Northstar Bank. Our Main Street branch will be closed this Saturday for system upgrades. During that weekend, mobile banking and ATMs will still be available. You can deposit checks, transfer money, and pay bills using our app. For urgent card issues, call our twenty-four-hour hotline at extension 9. Normal branch hours resume on Monday morning.",
    "Are you ready to learn an instrument? Melody Music School on Pinecrest Road is now accepting students for fall. We offer lessons in piano, guitar, and drums for children and adults. Our teachers, including concert pianist Anna Ruiz, prepare students for recitals twice a year. The first lesson is free, and instruments can be rented at the school. Call today to register.",
    "Attention, visitors of Greenfield Zoo. Starting this weekend, the zoo will be open until eight p.m. on Fridays and Saturdays for our Summer Nights program. Guests can see the elephant show, feed the giraffes, and watch a bird presentation in the outdoor theater. The last entry is at seven p.m. Members enter free, and children under three are free every day. Have a wild time!",
    "Drivers in downtown Westbrook can now pay for street parking with a smartphone. The new ParkEasy app lets you find open spaces, pay by card, and receive a warning when your time is almost up. Parking on Saturdays and Sundays remains free. For help with the app, visit the city website or call the parking office at 555-0142.",
    "Have you ever dreamed of performing on stage? The Northside Players will hold open auditions for their winter musical on Saturday from ten a.m. to two p.m. at the River Hall. We are looking for singers, dancers, and actors of all ages. No experience is required. Please prepare a short song or monologue and bring a recent photo. Sign up online.",
    "Attention, residents. The Westbrook Fire Department is offering free smoke alarms and home safety checks this month. Firefighters will visit neighborhoods on Cedar Lane, Oak Street, and Harbor Drive between ten a.m. and four p.m. on weekdays. To request a visit, call the fire station or sign up at City Hall. Working smoke alarms save lives. Please take a moment to check yours today!"
  ],
  respond: [
    {
      scenario: "Imagine that a community center is doing a survey in your city. You have agreed to participate in a telephone interview about board games.",
      qs: [
        "How often do you play board games, and who do you usually play with?",
        "Where do you usually play board games, and what is your favorite one?",
        "Do you think playing board games is better than playing video games with friends? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a market research company is doing a survey in your area. You have agreed to participate in a telephone interview about grocery shopping.",
      qs: [
        "How often do you go grocery shopping, and who usually goes with you?",
        "What time of day do you usually shop for groceries, and why?",
        "When choosing a grocery store, which is more important to you: low prices or a wide selection of fresh food? Why?"
      ]
    },
    {
      scenario: "Imagine that a radio station is preparing a program about everyday habits. You have agreed to participate in a telephone interview about music.",
      qs: [
        "How often do you listen to music, and what kind of music do you like?",
        "Where do you usually listen to music, and how do you listen to it?",
        "Do you think listening to music helps people focus while working or studying? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a transportation magazine is writing an article. You have agreed to participate in a telephone interview about traveling by train.",
      qs: [
        "How often do you travel by train, and where do you usually go?",
        "What do you usually do during a train ride?",
        "Would you rather travel by train or by airplane for a long trip? Why?"
      ]
    },
    {
      scenario: "Imagine that a city library is doing research about its services. You have agreed to participate in a telephone interview about public libraries.",
      qs: [
        "How often do you visit a public library, and what do you usually do there?",
        "What is your favorite part of the library, and why?",
        "Do you think libraries will still be important in the future? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a housing research group is doing a survey. You have agreed to participate in a telephone interview about moving to a new home.",
      qs: [
        "How many times have you moved to a new home?",
        "What is the most difficult part of moving, and why?",
        "When moving, would you rather ask friends for help or hire a moving company? Why?"
      ]
    },
    {
      scenario: "Imagine that a cultural research company is doing a survey in your country. You have agreed to participate in a telephone interview about holidays.",
      qs: [
        "How do you usually celebrate holidays with your family?",
        "What is your favorite holiday, and why?",
        "Do you think it is better to spend holidays at home or to travel somewhere new? Why?"
      ]
    },
    {
      scenario: "Imagine that a sports magazine is preparing a report. You have agreed to participate in a telephone interview about sports teams.",
      qs: [
        "How often do you watch or play sports, and which sports do you like?",
        "Who do you usually watch sports with, and where?",
        "Do you think children should join sports teams at school? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a pet care company is doing research. You have agreed to participate in a telephone interview about pets.",
      qs: [
        "Do you have a pet? If not, would you like to have one?",
        "What kind of pet is the most popular in your neighborhood, and why do you think so?",
        "What are the advantages of having a pet at home? Give a few examples."
      ]
    },
    {
      scenario: "Imagine that a photo equipment company is doing a survey. You have agreed to participate in a telephone interview about taking photos.",
      qs: [
        "How often do you take photos, and what do you usually photograph?",
        "Do you usually use a smartphone or a camera to take photos? Why?",
        "Do you think it is better to print photos or keep them on a phone? Why?"
      ]
    },
    {
      scenario: "Imagine that a media research firm is doing a study. You have agreed to participate in a telephone interview about online videos.",
      qs: [
        "How much time do you spend watching online videos each day?",
        "What kind of videos do you usually watch, and where do you watch them?",
        "What are the advantages and disadvantages of learning new things from online videos?"
      ]
    },
    {
      scenario: "Imagine that a clothing company is doing research in your country. You have agreed to participate in a telephone interview about shopping for clothes.",
      qs: [
        "How often do you buy new clothes, and where do you usually shop?",
        "Do you prefer to shop alone or with friends? Why?",
        "When buying clothes, what is more important to you: comfort or style? Why?"
      ]
    },
    {
      scenario: "Imagine that a career center is doing a survey. You have agreed to participate in a telephone interview about part-time jobs.",
      qs: [
        "Have you ever had a part-time job? What was it?",
        "Are part-time jobs common among students in your area?",
        "What are the benefits of working part-time while studying? Give specific examples."
      ]
    },
    {
      scenario: "Imagine that a nonprofit group is doing research about community service. You have agreed to participate in a telephone interview about volunteering.",
      qs: [
        "Have you ever done volunteer work? What did you do?",
        "Where do people usually volunteer in your community?",
        "Do you think companies should give employees time to volunteer? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a city parks office is doing a survey. You have agreed to participate in a telephone interview about neighborhood parks.",
      qs: [
        "How often do you go to a park near your home?",
        "What do people usually do at the park in your area?",
        "What new feature would make your neighborhood park better? Why?"
      ]
    },
    {
      scenario: "Imagine that a food show is preparing a program. You have agreed to participate in a telephone interview about cooking at home.",
      qs: [
        "How often do you cook at home, and what do you like to make?",
        "Who taught you how to cook, or how did you learn?",
        "Do you think cooking at home is better than buying prepared food? Why or why not?"
      ]
    },
    {
      scenario: "Imagine that a language school is doing research. You have agreed to participate in a telephone interview about learning languages.",
      qs: [
        "How many languages can you speak, and which one would you like to learn?",
        "What is the best way to practice a new language?",
        "Do you think it is better to learn a language in a classroom or by living abroad? Why?"
      ]
    },
    {
      scenario: "Imagine that an interior design magazine is doing a survey. You have agreed to participate in a telephone interview about home decoration.",
      qs: [
        "How would you describe the style of your home?",
        "What is your favorite room in your home, and why?",
        "If you had extra money, what would you change about your home? Why?"
      ]
    },
    {
      scenario: "Imagine that a weather website is doing research. You have agreed to participate in a telephone interview about the seasons.",
      qs: [
        "Which season do you like best, and why?",
        "What activities do you usually do in that season?",
        "Do you think bad weather changes people's plans a lot? Give an example."
      ]
    },
    {
      scenario: "Imagine that a workplace training company is doing a survey. You have agreed to participate in a telephone interview about working in teams.",
      qs: [
        "How often do you work in a team at school or work?",
        "What role do you usually take in a team?",
        "Do you think working in a team is more effective than working alone? Why or why not?"
      ]
    }
  ],
  info: [
    {
      title: 'Harborview Dental Clinic — Staff Training Day (Friday)',
      notes: ['Training Room, 3rd floor', 'Lunch provided at noon'],
      head: ['Time', 'Topic', 'Trainer'],
      rows: [
        ['8:30 a.m.', 'Welcome and schedule review', 'Dr. Emily Sato'],
        ['9:00 a.m.', 'Patient privacy rules', 'Nora Flynn'],
        ['10:30 a.m.', 'New appointment software', 'IT Team'],
        ['12:00 p.m.', 'Lunch break', ''],
        ['1:00 p.m.', 'Emergency procedures — CANCELED', '—'],
        ['2:00 p.m.', 'Customer service practice', 'Dr. Emily Sato']
      ],
      intro: "Hi, I'm a new dental assistant. I'm attending the staff training on Friday, and I have a few questions.",
      qs: [
        "What time does the training start, and where is the training room?",
        "The emergency procedures session is at one p.m., right?",
        "Could you tell me about both sessions led by Dr. Emily Sato?"
      ]
    },
    {
      title: 'Northstar Bank — Interview Schedule (Friday, March 14)',
      notes: ['Human Resources Office, 2nd floor', 'Please arrive 15 minutes early'],
      head: ['Time', 'Position', 'Interviewer'],
      rows: [
        ['9:00 a.m.', 'Teller', 'Grace Lee'],
        ['10:00 a.m.', 'Loan Assistant', 'Marcus Reed'],
        ['11:00 a.m.', 'Customer Service Representative (moved to 1:30 p.m.)', 'Grace Lee'],
        ['2:30 p.m.', 'Financial Analyst', 'Marcus Reed'],
        ['3:30 p.m.', 'Marketing Intern — CANCELED', '—']
      ],
      intro: "Hello, I applied for a job at Northstar Bank. Could you tell me about the interview schedule for Friday?",
      qs: [
        "What positions are being interviewed at nine and ten a.m., and who will interview them?",
        "My customer service interview is at eleven a.m., isn't it?",
        "I'm interested in the interviews with Marcus Reed. Can you tell me about all of them?"
      ]
    },
    {
      title: 'Westfield University — Annual Research Symposium',
      notes: ['Carter Hall Auditorium', 'Free for students'],
      head: ['Time', 'Presentation', 'Presenter'],
      rows: [
        ['9:00 a.m.', 'Opening Remarks', 'Dean Robert Hayes'],
        ['9:30 a.m.', 'Climate and City Life', 'Dr. Amara Okafor'],
        ['11:00 a.m.', 'Language Learning Online', 'Dr. Mei Lin'],
        ['1:00 p.m.', 'Mental Health in Schools (moved to Room 210)', 'Dr. Paul Rivera'],
        ['2:30 p.m.', 'Closing Panel — CANCELED', '—']
      ],
      intro: "Hi, I'm a student at Westfield University. I'd like to attend the research symposium. Can I ask you some questions?",
      qs: [
        "What time does the symposium begin, and where is it held?",
        "The mental health presentation is in Carter Hall Auditorium, right?",
        "I'm majoring in education. Could you tell me about the presentations related to learning and schools?"
      ]
    },
    {
      title: 'Pacific Coast Tour — Five-Day Itinerary',
      notes: ['Guide: Monica Alvarez', 'Meet in the hotel lobby at 8:30 a.m.'],
      head: ['Day', 'Activity', 'Location'],
      rows: [
        ['Monday', 'City walking tour', 'Old Town Square'],
        ['Tuesday', 'Boat trip to Seal Island', 'Harbor Pier'],
        ['Wednesday', 'Wine tasting and lunch', 'Sunny Valley Winery'],
        ['Thursday', 'Museum visit (moved to Friday)', 'Coast Art Museum'],
        ['Friday', 'Free afternoon — CANCELED', '—']
      ],
      intro: "Hi, I booked the five-day Pacific Coast Tour. I'd like to check the daily schedule.",
      qs: [
        "What are we doing on Monday and Tuesday?",
        "The museum visit is on Thursday, right?",
        "I really enjoy food and scenery. Which activities on the itinerary involve eating or the ocean?"
      ]
    },
    {
      title: 'Brookfield High School — Fall Evening Classes',
      notes: ['Room 105 (unless noted)', '$40 per course'],
      head: ['Day', 'Time', 'Class'],
      rows: [
        ['Mon & Wed', '7:00 – 8:30 p.m.', 'Basic Spanish'],
        ['Tue & Thu', '7:00 – 8:30 p.m.', 'Digital Photography'],
        ['Tue', '6:00 – 7:30 p.m.', 'Yoga for Beginners (Room 202)'],
        ['Thu', '7:00 – 8:30 p.m.', 'Creative Writing — CANCELED'],
        ['Sat', '10:00 a.m. – 12:00 p.m.', 'First Aid and Safety']
      ],
      intro: "Hello, I saw a flyer for evening classes at Brookfield High School. Can I ask some questions?",
      qs: [
        "How much does each course cost, and where are most classes held?",
        "The creative writing class is on Thursday evenings, right?",
        "I want to take a class on Tuesdays. Which classes are offered on that day?"
      ]
    },
    {
      title: 'Willow River Cleanup Day — Volunteer Schedule',
      notes: ['Gloves and bags provided', 'Meet at Riverside Park entrance'],
      head: ['Time', 'Activity', 'Team Leader'],
      rows: [
        ['8:30 a.m.', 'Check-in and safety talk', 'Karen Moss'],
        ['9:00 a.m.', 'Clean the north bank', 'Owen Tate'],
        ['10:30 a.m.', 'Collect trash near the bridge', 'Karen Moss'],
        ['12:00 p.m.', 'Free lunch', ''],
        ['1:00 p.m.', 'Sort recycling (moved to 2:00 p.m.)', 'Owen Tate'],
        ['2:30 p.m.', 'Planting new trees — CANCELED', '—']
      ],
      intro: "Hi, I signed up to volunteer for the Willow River Cleanup Day. Could you tell me about the schedule?",
      qs: [
        "What time is check-in, and where should volunteers meet?",
        "The tree planting is at two thirty tomorrow, right?",
        "I have to leave at two p.m. What activities can I do before then?"
      ]
    },
    {
      title: 'Clay Studio — Weekend Pottery Workshops',
      notes: ['Studio 4, Arts Building', '$30 per workshop (clay included)'],
      head: ['Date', 'Time', 'Workshop', 'Teacher'],
      rows: [
        ['Sat, Apr 5', '10:00 a.m.', 'Bowls for Beginners', 'Sophie Kang'],
        ['Sat, Apr 5', '2:00 p.m.', 'Hand-Built Mugs', 'Leo Martin'],
        ['Sun, Apr 6', '10:00 a.m.', 'Decorative Tiles — CANCELED', '—'],
        ['Sun, Apr 6', '2:00 p.m.', 'Glazing Techniques', 'Sophie Kang'],
        ['Sat, Apr 12', '11:00 a.m.', 'Vases and Planters (moved from Apr 13)', 'Leo Martin']
      ],
      intro: "Hello, I'm interested in the pottery workshops this weekend. I have a few questions.",
      qs: [
        "Where are the workshops held, and how much do they cost?",
        "The decorative tiles workshop is on Sunday at ten, isn't it?",
        "I'd like to learn from Sophie Kang. What workshops does she teach?"
      ]
    },
    {
      title: 'Community Health Fair — Free Screening Schedule',
      notes: ['Westgate Community Center', 'No appointment needed'],
      head: ['Time', 'Screening', 'Room'],
      rows: [
        ['9:00 a.m.', 'Blood pressure check', 'Room A'],
        ['10:00 a.m.', 'Eye test', 'Room B'],
        ['11:00 a.m.', 'Dental check', 'Room C'],
        ['1:00 p.m.', 'Nutrition advice — moved to Room A', 'Room A'],
        ['2:30 p.m.', 'Diabetes test', 'Room B'],
        ['3:30 p.m.', 'Stress management talk — CANCELED', '—']
      ],
      intro: "Hi, I heard about the free health fair at the Westgate Community Center. Can I ask you some questions?",
      qs: [
        "What can I get checked at ten a.m., and which room is it in?",
        "The nutrition advice session is in Room C, right?",
        "I can only come in the afternoon. What screenings can I get after one p.m.?"
      ]
    },
    {
      title: 'Greenwood College — Career Fair Booth Schedule',
      notes: ['Main Gym', 'Bring copies of your resume'],
      head: ['Time', 'Company', 'Booth'],
      rows: [
        ['10:00 a.m.', 'Northstar Bank', 'B12'],
        ['10:30 a.m.', 'Pixel Media', 'A05'],
        ['11:30 a.m.', 'Greenway Travel', 'C08'],
        ['1:00 p.m.', 'Solaris Energy (moved to 2:30 p.m.)', 'C10'],
        ['2:00 p.m.', 'Bluebird Airlines', 'B20'],
        ['3:00 p.m.', 'Startup Panel — CANCELED', '—']
      ],
      intro: "Hello, I'm a student at Greenwood College. I want to visit the career fair. Could you help me with the booth schedule?",
      qs: [
        "What time does Northstar Bank start, and which booth will they be in?",
        "The solar energy company is at Booth C08 at one p.m., right?",
        "I'm interested in travel and media. Which companies should I visit, and where are their booths?"
      ]
    },
    {
      title: 'Grandview Hotel — Conference Room Bookings (Saturday)',
      notes: ['Rooms are on the 2nd floor', 'Coffee service available for $5'],
      head: ['Time', 'Event', 'Room'],
      rows: [
        ['9:00 a.m.', 'Sales Workshop', 'Birch Room'],
        ['11:00 a.m.', 'Product Launch Meeting', 'Oak Room'],
        ['1:00 p.m.', 'Training for New Staff', 'Maple Room'],
        ['3:00 p.m.', 'Customer Feedback Session (moved to Oak Room)', 'Oak Room'],
        ['4:30 p.m.', 'Year-End Planning — CANCELED', '—']
      ],
      intro: "Hi, I'm organizing a small meeting at the Grandview Hotel this Saturday. Can I ask about the conference rooms?",
      qs: [
        "What event is in the Birch Room at nine a.m., and where are the rooms located?",
        "The customer feedback session is in the Maple Room, right?",
        "Could you tell me about all the events taking place in the Oak Room?"
      ]
    },
    {
      title: 'Riverview Theater — Spring Play Rehearsal Schedule',
      notes: ['Main Stage', 'Scripts are available at the office'],
      head: ['Day', 'Time', 'Activity', 'Who'],
      rows: [
        ['Mon', '4:00 p.m.', 'Read-Through', 'All cast'],
        ['Tue', '4:00 p.m.', 'Scene 1 Rehearsal', 'Alice, Ben'],
        ['Wed', '5:00 p.m.', 'Dance Practice (moved to 6:00 p.m.)', 'All cast'],
        ['Thu', '4:00 p.m.', 'Scene 2 Rehearsal — CANCELED', '—'],
        ['Fri', '4:30 p.m.', 'Costume Fitting', 'Alice, Clara']
      ],
      intro: "Hi, I'm in the spring play. I lost my rehearsal schedule. Could you tell me about it?",
      qs: [
        "What time is the read-through, and who attends it?",
        "The dance practice is on Wednesday at five p.m., right?",
        "I play Alice. Which rehearsals and fittings do I need to attend?"
      ]
    },
    {
      title: 'Harbor Sports Center — Badminton Tournament Schedule',
      notes: ['Courts 1–4', 'Players check in 20 minutes early'],
      head: ['Time', 'Match', 'Court'],
      rows: [
        ['9:00 a.m.', "Men's Singles Quarterfinals", 'Court 1'],
        ['10:00 a.m.', "Women's Singles Semifinals", 'Court 2'],
        ['11:00 a.m.', 'Mixed Doubles Semifinals', 'Court 3'],
        ['1:00 p.m.', "Men's Doubles Final (moved to Court 1)", 'Court 1'],
        ['2:00 p.m.', "Women's Singles Final", 'Court 2'],
        ['3:00 p.m.', 'Awards Ceremony — CANCELED', '—']
      ],
      intro: "Hello, I'm playing in the badminton tournament this Saturday. Can I ask a few questions about the schedule?",
      qs: [
        "What match is on Court 2 at ten a.m., and when should players check in?",
        "The men's doubles final is on Court 4, isn't it?",
        "I want to watch the finals in the afternoon. Which matches are on after one p.m.?"
      ]
    },
    {
      title: 'Blue Olive Bistro — Wine Tasting Evening',
      notes: ['Friday, May 9 · 7:00 p.m.', 'Tickets: $35 per person'],
      head: ['Time', 'Activity', 'Host'],
      rows: [
        ['7:00 p.m.', 'Welcome glass of sparkling wine', 'Elena Rossi'],
        ['7:30 p.m.', 'Tasting of Italian white wines', 'Marco Bell'],
        ['8:15 p.m.', 'Cheese and bread pairing', 'Elena Rossi'],
        ['9:00 p.m.', 'Dessert wine tasting (moved to 9:30 p.m.)', 'Marco Bell'],
        ['10:00 p.m.', 'Cooking demonstration — CANCELED', '—']
      ],
      intro: "Hi, I'd like to attend the wine tasting evening at Blue Olive Bistro. Could you tell me more about the program?",
      qs: [
        "How much are the tickets, and what happens at seven p.m.?",
        "The cheese and bread pairing is at nine p.m., right?",
        "I'm very interested in dessert wine. Which activities are hosted by Marco Bell?"
      ]
    },
    {
      title: 'Summit Appliances — Service Technician Training (Tuesday)',
      notes: ['Training Lab, Building C', 'Lunch is not provided'],
      head: ['Time', 'Session', 'Instructor'],
      rows: [
        ['8:30 a.m.', 'Safety Guidelines', 'Ray Coleman'],
        ['9:30 a.m.', 'Refrigerator Repair Basics', 'Nina Patel'],
        ['11:00 a.m.', 'Washing Machine Motors', 'Ray Coleman'],
        ['12:30 p.m.', 'Lunch Break', ''],
        ['1:30 p.m.', 'Smart Appliance Systems (moved to 2:00 p.m.)', 'Nina Patel'],
        ['3:00 p.m.', 'Customer Communication — CANCELED', '—']
      ],
      intro: "Hello, I'm a new technician at Summit Appliances. I'd like to ask about the training on Tuesday.",
      qs: [
        "Where is the training held, and who teaches the first session?",
        "The smart appliance lesson is at one thirty, right?",
        "Can you tell me about all the sessions taught by Nina Patel?"
      ]
    },
    {
      title: 'Greenfield Botanical Garden — Guided Tours This Weekend',
      notes: ['Meet at the Visitor Center', 'Tickets: $12, members free'],
      head: ['Time', 'Tour', 'Guide'],
      rows: [
        ['10:00 a.m.', 'Rose Garden Walk', 'Hannah Cruz'],
        ['11:30 a.m.', 'Tropical Greenhouse Tour', 'David Moss'],
        ['1:00 p.m.', 'Butterfly Garden for Families', 'Hannah Cruz'],
        ['2:30 p.m.', 'Medicinal Plants Tour (moved from 2:00 p.m.)', 'David Moss'],
        ['4:00 p.m.', 'Tea and Seed Swap — CANCELED', '—']
      ],
      intro: "Hi, I'm visiting the Greenfield Botanical Garden this weekend. Could you tell me about the guided tours?",
      qs: [
        "What time is the first tour, and where do visitors meet?",
        "I heard the tropical greenhouse tour is at one p.m. Is that right?",
        "I'm coming with young children. Which tours would be good for us, and when are they?"
      ]
    }
  ],
  opinion: [
    "Do you agree or disagree with the following statement? It is better to have a short lunch break and finish work earlier. Use specific reasons and examples to support your opinion.",
    "Some people prefer to work for a large company, while others prefer to work for a small company. Which would you prefer, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Employees should be allowed to wear casual clothes to the office. Use specific reasons and examples to support your opinion.",
    "What are the advantages of studying abroad for university? Use specific reasons and examples to support your answer.",
    "Do you agree or disagree with the following statement? All high school students should wear school uniforms. Use specific reasons and examples to support your opinion.",
    "Some teachers give students a lot of homework, while others give very little. Which do you think is better for learning? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Every university student should learn at least one foreign language. Use specific reasons and examples to support your opinion.",
    "What are the advantages of using tablets and laptops in classrooms? Use specific reasons and examples to support your answer.",
    "Some people believe that artificial intelligence will create more jobs than it removes, while others disagree. What do you think, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? People should spend less time on social media. Use specific reasons and examples to support your opinion.",
    "Some people prefer to carry cash, while others prefer to pay for everything with a credit card or phone. Which do you prefer, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Robots should be used to deliver food and packages in cities. Use specific reasons and examples to support your opinion.",
    "What are the advantages of online banking? Use specific reasons and examples to support your answer.",
    "Some people think children should have a limited amount of screen time, while others think screens are useful for learning. Which opinion do you agree with, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? People should learn how to cook before they move out of their parents' home. Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Workers should take at least one full week of vacation every year. Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Public libraries should offer free tutoring programs for children. Use specific reasons and examples to support your opinion.",
    "What are the advantages of doing regular volunteer work? Use specific reasons and examples to support your answer.",
    "Some people think it is better to save money for the future, while others think it is better to spend money on experiences now. Which do you prefer, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Companies should let employees bring their pets to the office. Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Streets in city centers should be closed to cars on weekends. Use specific reasons and examples to support your opinion.",
    "Some people think that older workers bring valuable experience to companies, while others think younger workers bring fresh ideas. Which do you think is more important? Use specific reasons and examples to support your opinion.",
    "What are the advantages of joining a study group? Use specific reasons and examples to support your answer.",
    "Do you agree or disagree with the following statement? People should eat dinner with their family as often as possible. Use specific reasons and examples to support your opinion.",
    "Some people prefer to read books on an e-reader, while others prefer paper books. Which do you prefer, and why? Use specific reasons and examples to support your opinion.",
    "Do you agree or disagree with the following statement? Schools should teach students how to manage their money. Use specific reasons and examples to support your opinion.",
    "Some people think it is better to buy high-quality products that last a long time, while others think it is better to buy cheaper products and replace them often. Which do you prefer, and why? Use specific reasons and examples to support your opinion.",
    "What are the advantages of taking short breaks during the workday? Use specific reasons and examples to support your answer.",
    "Do you agree or disagree with the following statement? People should learn to fix simple things at home instead of always paying for repairs. Use specific reasons and examples to support your opinion.",
    "Some people prefer to watch sports events at the stadium, while others prefer to watch them at home on TV. Which do you prefer, and why? Use specific reasons and examples to support your opinion."
  ]
};
