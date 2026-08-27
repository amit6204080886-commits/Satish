import {
  SchoolConfig,
  NoticeItem,
  LeadershipMessage,
  WhyChoosePillar,
  AcademicWing,
  SchoolFacility,
  HouseSystem,
  SchoolClub,
  SchoolEvent,
  GalleryItem,
  TestimonialItem,
  DisclosureSection,
  AdmissionStep
} from '../types';

export const initialSchoolConfig: SchoolConfig = {
  name: 'Sacred Heart School',
  shortName: 'SHS',
  motto: 'Inspiring Minds. Building Character. Shaping Futures.',
  subMotto: 'Virtus et Scientia (Virtue and Knowledge)',
  affiliationNo: '[Affiliation No: 330XXXX]',
  schoolCode: '[School Code: 65XXX]',
  board: 'Central Board of Secondary Education (CBSE), New Delhi',
  city: '[Add City]',
  state: '[State]',
  country: 'India',
  pinCode: '[Pin Code: 852201]',
  fullAddress: 'Sacred Heart Campus, Church Road, [Add City, State, India - 852201]',
  landmark: 'Near Sacred Heart Cathedral / Main Civil Lines',
  primaryPhone: '+91 [98765 43210]',
  secondaryPhone: '+91 [06478 223456]',
  tollFree: '1800 [XXX XXXX]',
  primaryEmail: 'info@sacredheartschool.edu.in',
  admissionsEmail: 'admissions@sacredheartschool.edu.in',
  principalEmail: 'principal@sacredheartschool.edu.in',
  principalName: 'Rev. Fr. Augustine D’Souza, M.A., M.Ed.',
  directorName: 'Dr. (Sr.) Mary Angela Thomas, Ph.D.',
  establishedYear: '1984',
  campusArea: '12.5 Acres of Lush Green Campus',
  studentTeacherRatio: '1:20 Personalized Mentorship',
  currentAcademicSession: '2026–2027',
  schoolTimingsSummer: '07:30 AM – 01:30 PM (Mon - Sat)',
  schoolTimingsWinter: '08:00 AM – 02:00 PM (Mon - Sat)',
  officeHours: '08:30 AM – 03:30 PM (Mon - Fri) | 08:30 AM – 01:00 PM (Sat)',
};

export const heroSlides = [
  {
    id: 1,
    tagline: 'ADMISSIONS OPEN FOR SESSION 2026–27',
    headline: 'Sacred Heart School',
    subheadline: 'Inspiring Minds. Building Character. Shaping Futures.',
    description: 'A benchmark of holistic Christian convent education providing world-class academic rigour, moral values, modern digital pedagogy, and vibrant sports infrastructure.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80',
    primaryBtn: 'Admission Enquiry',
    secondaryBtn: 'Explore Campus',
  },
  {
    id: 2,
    tagline: 'CBSE AFFILIATED SENIOR SECONDARY CO-ED INSTITUTION',
    headline: 'Excellence in Academics & Innovation',
    subheadline: 'Nurturing Global Thinkers & Responsible Citizens',
    description: 'Equipped with interactive Smart Classrooms, AI & Robotics Labs, advanced Science Labs, and 100% experiential STEAM curriculum from Kindergarten to Grade XII.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=80',
    primaryBtn: 'Academic Wings',
    secondaryBtn: 'View Facilities',
  },
  {
    id: 3,
    tagline: 'HOLISTIC ATHLETICS & PERFORMING ARTS',
    headline: 'Igniting Passion Beyond Textbooks',
    subheadline: 'State-of-the-Art Sports Complex & Creative Arenas',
    description: 'Fostering leadership, sportsmanship, and creative talents through inter-school championships, multi-sport courts, music conservatory, and performing arts academies.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=80',
    primaryBtn: 'Campus Life',
    secondaryBtn: 'Photo Gallery',
  }
];

export const quickStats = [
  { label: 'Glorious Years of Excellence', value: '40+', icon: 'Award' },
  { label: 'CBSE Board Pass Rate', value: '100%', icon: 'GraduationCap' },
  { label: 'Student to Teacher Ratio', value: '1:20', icon: 'Users' },
  { label: 'Campus Area & Sports Arena', value: '12+ Acres', icon: 'MapPin' },
  { label: 'Smart Tech-Enabled Classrooms', value: '60+', icon: 'MonitorPlay' },
  { label: 'Clubs & Co-curricular Arenas', value: '25+', icon: 'Sparkles' },
];

export const leadershipMessages: LeadershipMessage[] = [
  {
    role: 'Principal',
    name: 'Rev. Fr. Augustine D’Souza',
    designation: 'Principal, Sacred Heart School',
    qualifications: 'M.A. (English), M.Ed., PG Dipl. in Educational Leadership',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    quote: '“Education is not the learning of facts, but the training of the mind to think, the heart to love, and the hands to serve.”',
    shortExcerpt: 'At Sacred Heart School, we provide an ecosystem where intellectual curiosity thrives harmoniously with ethical grounding.',
    fullMessage: [
      'Welcome to Sacred Heart School, a sanctuary of learning where every child is celebrated as a unique gift of God. For over four decades, our institution has stood tall as a lighthouse of academic brilliance, moral integrity, and social commitment.',
      'Our dedicated faculty does not merely teach subjects; we sculpt characters. We believe that true education awakens a lifelong quest for truth, instills resilience in the face of adversity, and inspires empathy for fellow human beings.',
      'With state-of-the-art STEM laboratories, smart classrooms, expansive sporting grounds, and personalized mentoring, we ensure our students step into the wider world as confident, compassionate, and visionary leaders.',
      'I invite every parent and aspiring student to embark on this transformative journey with us.'
    ],
    signatureText: 'Rev. Fr. Augustine D’Souza\nPrincipal'
  },
  {
    role: 'Director',
    name: 'Dr. (Sr.) Mary Angela Thomas',
    designation: 'Director & Managing Trustee',
    qualifications: 'Ph.D. in Child Psychology, M.Sc., B.Ed.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    quote: '“When you educate a child with love, discipline, and wisdom, you lay the foundation of an enlightened nation.”',
    shortExcerpt: 'Our visionary roadmap focuses on future-ready skills, emotional wellbeing, and continuous pedagogical enrichment.',
    fullMessage: [
      'It gives me immense pride to witness Sacred Heart School continually scaling new heights of educational distinction. In an era of rapid technological disruption, our mission is to blend traditional Indian cultural values with 21st-century global competencies.',
      'Our campus architecture is intentionally designed to foster collaborative learning, environmental mindfulness, and artistic expression. We invest heavily in ongoing faculty development, experiential pedagogical tools, and child-safe physical and digital infrastructure.',
      'We partner closely with parents, recognizing that a child’s fullest potential unfolds when home and school walk in synchronous harmony.',
      'May God bless our beloved students, dedicated teachers, and supportive parents as we forge ahead into another glorious academic year.'
    ],
    signatureText: 'Dr. (Sr.) Mary Angela Thomas\nDirector'
  }
];

export const whyChoosePillars: WhyChoosePillar[] = [
  {
    id: 'quality-education',
    title: 'Quality Education',
    badge: 'Academic Rigour',
    description: 'A comprehensive, CBSE-aligned curriculum integrated with NEP 2020 experiential learning modules, analytical thinking, and robust foundation programs.',
    icon: 'BookOpen',
    bulletPoints: [
      '100% Board examination distinction track record',
      'Integrated NTSE, Olympiad, and foundational competitive coaching',
      'Differentiated learning for both gifted and developing learners',
      'Continuous formative assessments with digital parent feedback'
    ],
    statNumber: '100%',
    statLabel: 'Board Distinction'
  },
  {
    id: 'experienced-faculty',
    title: 'Experienced Faculty',
    badge: 'Mentorship',
    description: 'A dedicated team of highly qualified, certified educators passionate about child psychology, interactive methodologies, and individual guidance.',
    icon: 'GraduationCap',
    bulletPoints: [
      'Over 90% postgraduate and B.Ed./M.Ed. certified teaching staff',
      'Annual 100+ hours of pedagogical training & CBSE workshops',
      'Warm, approachable student-teacher mentoring framework',
      'Subject matter experts across all academic disciplines'
    ],
    statNumber: '15+ Yrs',
    statLabel: 'Avg. Experience'
  },
  {
    id: 'holistic-development',
    title: 'Holistic Development',
    badge: 'All-Round Growth',
    description: 'Equal emphasis on cognitive prowess, physical fitness, emotional intelligence, public speaking, and fine arts.',
    icon: 'Compass',
    bulletPoints: [
      'Compulsory multi-sport physical education curriculum',
      'Performing arts, vocal & instrumental music studios',
      'Model United Nations, debating clubs, and drama societies',
      'Personality development and soft-skills workshops'
    ],
    statNumber: '30+',
    statLabel: 'Active Clubs'
  },
  {
    id: 'character-values',
    title: 'Character & Values',
    badge: 'Moral Foundation',
    description: 'Deeply rooted convent moral science ethos emphasizing honesty, humility, environmental stewardship, empathy, and social responsibility.',
    icon: 'ShieldCheck',
    bulletPoints: [
      'Daily morning reflection and value-education assemblies',
      'Social outreach, community service, and village adoption drives',
      'Zero-tolerance anti-bullying and inclusive campus policy',
      'Environment clubs promoting plastic-free, green campus habits'
    ],
    statNumber: '100%',
    statLabel: 'Value Centered'
  },
  {
    id: 'modern-learning',
    title: 'Modern Learning & Tech',
    badge: 'Future Ready',
    description: 'Next-generation digital infrastructure including interactive touch-panels, AI & Coding labs, 3D STEM visualizers, and online learning management systems.',
    icon: 'Cpu',
    bulletPoints: [
      'Fully digitized Smart Classrooms with interactive flat panels',
      'Robotics, IoT, and AI coding lab powered by leading STEAM kits',
      'Cloud-based School Management ERP with parent mobile app',
      'Digital library with access to over 20,000 international e-books'
    ],
    statNumber: '1:1',
    statLabel: 'Tech Integration'
  },
  {
    id: 'co-curricular',
    title: 'Co-Curricular & Sports',
    badge: 'Thriving Talents',
    description: 'State-of-the-art athletic grounds, indoor sports complex, swimming pool, martial arts dojo, and international standard training facilities.',
    icon: 'Trophy',
    bulletPoints: [
      'Olympic-standard synthetic basketball & volleyball courts',
      'Full-size football turf, cricket pitch with automated bowling machine',
      'Professional coaches for Taekwondo, Skating, Archery, and Table Tennis',
      'Annual Inter-School Cultural & Athletic Fiesta “Tarang”'
    ],
    statNumber: '12+',
    statLabel: 'Sports Disciplines'
  }
];

export const academicWings: AcademicWing[] = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary Wing (Kindergarten)',
    subtitle: 'Nursery, LKG & UKG',
    grades: 'Nursery – UKG',
    ageGroup: 'Ages 3 to 5 Years',
    description: 'A vibrant, cheerful world of joy where foundational literacy, numeracy, sensory motor skills, and creative curiosity are nurtured through play-based Montessori methodologies.',
    curriculumFocus: [
      'Phonics-based English language development',
      'Montessori sensorial and kinesthetic activities',
      'Foundational numeracy and pattern recognition',
      'Storytelling, puppetry, and rhythmic expressions'
    ],
    keyHighlights: [
      'Air-conditioned, child-safe ergonomic classrooms',
      'Dedicated play zone with rubberized safety flooring',
      'Trained, maternal caregiving teachers and attendants',
      'Special focus on hygiene, social bonding, and manners'
    ],
    timings: '08:30 AM – 12:30 PM',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'primary',
    title: 'Primary Wing (Grades I to V)',
    subtitle: 'Foundation of Core Competencies',
    grades: 'Grades I to V',
    ageGroup: 'Ages 6 to 10 Years',
    description: 'Building strong conceptual foundations in languages, mathematics, environmental studies, and computer literacy through experiential group projects and digital learning.',
    curriculumFocus: [
      'English, Hindi, Sanskrit (introductory), Mathematics, EVS',
      'Computer Science & Visual Block Coding',
      'General Knowledge, Moral Science, and Creative Arts',
      'Health & Physical Education'
    ],
    keyHighlights: [
      'Thematic, activity-oriented classroom teaching',
      'No rote learning — focus on concept clarity and application',
      'Classroom libraries and daily guided reading sessions',
      'Weekly co-curricular clubs and stage presentations'
    ],
    timings: '07:30 AM – 01:30 PM',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'middle',
    title: 'Middle School (Grades VI to VIII)',
    subtitle: 'Exploration & Analytical Thinking',
    grades: 'Grades VI to VIII',
    ageGroup: 'Ages 11 to 13 Years',
    description: 'Transitioning from foundational knowledge to specialized disciplines. Fosters scientific inquiry, mathematical logic, linguistic mastery, and digital coding skills.',
    curriculumFocus: [
      'Physics, Chemistry, Biology, Mathematics',
      'English Literature & Language, Hindi, Third Language',
      'History, Civics, Geography, Economics basics',
      'Artificial Intelligence, Coding, and Robotics'
    ],
    keyHighlights: [
      'Hands-on laboratory sessions in Physics, Chemistry, and Biology',
      'Inter-house debates, quizzes, and Model United Nations',
      'Field trips, ecological nature trails, and science workshops',
      'Personalized remedial and enrichment support sessions'
    ],
    timings: '07:30 AM – 01:30 PM',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'secondary',
    title: 'Secondary Wing (Grades IX & X)',
    subtitle: 'CBSE Board Excellence',
    grades: 'Grades IX & X',
    ageGroup: 'Ages 14 to 15 Years',
    description: 'Rigorous preparation for CBSE All India Secondary School Examination (AISSE). Focuses on concept mastery, test-taking strategies, and career orientation.',
    curriculumFocus: [
      'English Language & Literature, Hindi Course-A / Sanskrit',
      'Mathematics (Standard / Basic)',
      'Science (Physics, Chemistry, Biology integrated)',
      'Social Science (History, DP, Geography, Economics)',
      'Skill Subject: Information Technology / AI'
    ],
    keyHighlights: [
      'Regular board pattern mock examinations and paper discussions',
      'Subject-wise individual doubt clearing clinics',
      'Comprehensive career counselling and aptitude assessments',
      'Leadership roles in Student Council and House appointments'
    ],
    timings: '07:30 AM – 01:30 PM',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'senior-secondary',
    title: 'Senior Secondary Wing (Grades XI & XII)',
    subtitle: 'Science, Commerce & Humanities Streams',
    grades: 'Grades XI & XII',
    ageGroup: 'Ages 16 to 18 Years',
    description: 'Pre-university academic distinction preparing students for CBSE AISSCE and top national entrance exams (JEE, NEET, CUET, CLAT, CA Foundation, NDA).',
    curriculumFocus: [
      'Science Stream: Physics, Chemistry, Maths/Bio, CS/P.Ed/IP, English',
      'Commerce Stream: Accountancy, Business Studies, Economics, Applied Maths/P.Ed, English',
      'Humanities Stream: History, Political Science, Psychology/Sociology, Economics/Geography, English'
    ],
    keyHighlights: [
      'State-of-the-art research-grade specialized science laboratories',
      'Integrated competitive entrance preparation guidance',
      'University application counseling and profile building',
      'Annual internship shadowing, alumni mentorship network'
    ],
    timings: '07:30 AM – 01:30 PM',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80'
  }
];

export const schoolFacilities: SchoolFacility[] = [
  {
    id: 'smart-classrooms',
    name: 'Smart Digital Classrooms',
    tagline: 'Interactive & Multimedia Pedagogical Spaces',
    category: 'academic',
    description: 'Every classroom is equipped with high-resolution 4K interactive flat panels, high-speed Wi-Fi, audio systems, and ergonomic dual-desk furniture designed to facilitate interactive group discussions.',
    features: [
      '75-inch 4K Ultra HD Interactive Flat Panels with touch stylus',
      'Curated 2D/3D multimedia educational animations and software',
      'Acoustically treated, naturally ventilated, and sunlit rooms',
      'Digital attendance and real-time parent notification logging'
    ],
    specifications: '65+ Smart Rooms | Fully Climate Controlled',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    icon: 'Monitor'
  },
  {
    id: 'central-library',
    name: 'St. Thomas Central Library',
    tagline: 'A Treasure House of 25,000+ Books & Digital Journals',
    category: 'academic',
    description: 'A serene sanctuary of literature and research spanning over 4,000 sq. ft. Features a vast collection of classical literature, encyclopedias, reference texts, magazines, and a 30-workstation e-library section.',
    features: [
      '25,000+ Physical books, 50+ national & international periodicals',
      'Digital repository with subscription to JSTOR, Britannica & EBSCO',
      'Dedicated silent study carrels and group discussion cubicles',
      'Junior reading corner with pictorial books and cozy story pods'
    ],
    specifications: '4,000 Sq. Ft. Area | 150 Seating Capacity',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    icon: 'BookMarked'
  },
  {
    id: 'science-labs',
    name: 'Advanced Science Laboratories',
    tagline: 'Physics, Chemistry & Biology Research Labs',
    category: 'academic',
    description: 'Three distinct, spacious, and safety-certified laboratories equipped with modern apparatus, digital microscopes, fume hoods, specimen banks, and safety showers adhering strictly to CBSE standards.',
    features: [
      'Independent Physics, Chemistry, and Biology lab complexes',
      'Emergency eyewash stations, fire suppressors, and first-aid kits',
      'Individual workstation utility connections for every student',
      'High-precision optical spectrometers, sensors, and chemical kits'
    ],
    specifications: '3 Independent Labs | 45 Workstations Each',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    icon: 'FlaskConical'
  },
  {
    id: 'computer-robotics',
    name: 'Computer & AI Robotics Lab',
    tagline: 'Coding, Artificial Intelligence & STEAM Innovation',
    category: 'technology',
    description: 'High-performance computing laboratory with latest Intel Core processors, dedicated GPU workstations, Arduino/Raspberry Pi robotics kits, 3D printers, and gigabit fiber-optic connectivity.',
    features: [
      '120+ High-speed workstations with licensed developer suites',
      'Lego Mindstorms, Arduino, IoT sensors, and robotics arenas',
      '3D Printing and rapid prototyping workstations',
      'High-speed dedicated 1 Gbps redundant fiber-optic internet'
    ],
    specifications: '120 Terminals | Gigabit Network | AI/IoT Kits',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    icon: 'Bot'
  },
  {
    id: 'sports-complex',
    name: 'Athletics & Sports Complex',
    tagline: 'Olympic Sized Track, Turf & Multi-Court Complex',
    category: 'sports',
    description: 'A sprawling 5-acre sports complex featuring a 400m running track, FIFA-standard natural football turf, international standard synthetic basketball and tennis courts, cricket nets, and indoor badminton arena.',
    features: [
      'Synthetic all-weather basketball and lawn tennis courts',
      'Cricket practice nets with programmable bowling machine',
      '400-Meter 8-lane athletic running track with pavilion seating',
      'Indoor sports hall for Table Tennis, Chess, and Taekwondo'
    ],
    specifications: '5 Acres Multi-Sport Arena | Floodlit Stadium',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    icon: 'Trophy'
  },
  {
    id: 'activity-rooms',
    name: 'Performing Arts & Activity Studio',
    tagline: 'Music, Dance, Fine Arts & 1000-Seater Auditorium',
    category: 'arts',
    description: 'Acoustically designed studios for Western & Indian classical music, dance, theatre, painting, and pottery. The campus also features a centrally air-conditioned 1,000-seat multi-purpose auditorium.',
    features: [
      'Acoustic music rooms with Grand Piano, drums, guitars & tablas',
      'Mirrored wooden floor dance studio for classical and modern dance',
      'Fine arts studio with pottery wheels, easels, and exhibition bays',
      '1,000-Seater auditorium with computerized stage lighting & sound'
    ],
    specifications: '1000-Seater Auditorium | 4 Creative Studios',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    icon: 'Music'
  },
  {
    id: 'transport-fleet',
    name: 'Safe Transport Fleet with GPS',
    tagline: 'Air-conditioned GPS & CCTV Monitored Bus Fleet',
    category: 'wellness',
    description: 'A fleet of 30+ well-maintained buses covering all major routes across the district. Equipped with real-time GPS tracking, speed governors, female conductors, and first-aid kits.',
    features: [
      'Live parent tracking mobile app with estimated arrival alerts',
      'Dual CCTV surveillance cameras inside all transport vehicles',
      'Trained drivers with verified background records and speed limiters',
      'Female attendants present on all student routes'
    ],
    specifications: '30+ GPS Fleet | Comprehensive Route Network',
    image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=1200&q=80',
    icon: 'Bus'
  },
  {
    id: 'infirmary-care',
    name: 'Health Care Centre & Infirmary',
    tagline: 'Full-Time Doctor & Registered Pediatric Nurses',
    category: 'wellness',
    description: 'A dedicated 8-bed medical infirmary equipped for immediate emergency care, oxygen support, routine health screenings, and annual medical checkups conducted in partnership with premier hospitals.',
    features: [
      'Full-time MBBS doctor on call and 2 registered nurses on duty',
      '8-Bed medical ward with oxygen support and emergency triage',
      'Annual comprehensive dental, eye, and pediatric health checkups',
      '24x7 Ambulance on campus for immediate medical transit'
    ],
    specifications: '8-Bed Infirmary | 24/7 Dedicated Medical Care',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    icon: 'HeartPulse'
  }
];

export const houseSystems: HouseSystem[] = [
  {
    id: 'st-francis',
    name: 'St. Francis House',
    colorName: 'Royal Red',
    accentBg: 'bg-red-700',
    textColor: 'text-red-700',
    motto: 'Courage & Compassion',
    virtue: 'Valor',
    emblemSymbol: 'Lion',
    description: 'Named after St. Francis, representing steadfast courage, boundless empathy, and fearless leadership in the face of all challenges.'
  },
  {
    id: 'st-teresa',
    name: 'St. Teresa House',
    colorName: 'Sapphire Blue',
    accentBg: 'bg-blue-800',
    textColor: 'text-blue-800',
    motto: 'Service & Sincerity',
    virtue: 'Love',
    emblemSymbol: 'Dove',
    description: 'Inspired by Mother Teresa, upholding selfless dedication, inner calm, kindness, and devotion to the welfare of society.'
  },
  {
    id: 'st-joseph',
    name: 'St. Joseph House',
    colorName: 'Emerald Green',
    accentBg: 'bg-emerald-700',
    textColor: 'text-emerald-700',
    motto: 'Integrity & Industry',
    virtue: 'Hard Work',
    emblemSymbol: 'Oak',
    description: 'Honoring St. Joseph, this house is a bastion of quiet diligence, unshakeable integrity, craftsmanship, and perseverance.'
  },
  {
    id: 'st-thomas',
    name: 'St. Thomas House',
    colorName: 'Golden Amber',
    accentBg: 'bg-amber-600',
    textColor: 'text-amber-600',
    motto: 'Wisdom & Wonder',
    virtue: 'Truth',
    emblemSymbol: 'Sunburst',
    description: 'Named after St. Thomas, championing scientific enquiry, philosophical depth, intellectual curiosity, and moral rectitude.'
  }
];

export const schoolClubs: SchoolClub[] = [
  {
    id: 'robotics-ai',
    name: 'Robotics & AI Guild',
    category: 'STEM & Innovation',
    description: 'Students build autonomous rovers, drone prototypes, and AI vision systems to participate in national innovation challenges.',
    activities: ['Lego Robotics League', 'Drone Programming', 'Arduino Sensor Workshops', 'National Hackathons'],
    icon: 'Cpu'
  },
  {
    id: 'literary-debating',
    name: 'Literary & Debating Society',
    category: 'Language & Oratory',
    description: 'Hones parliamentary debate, Model UN diplomacy, creative writing, poetry recitations, and extempore speaking.',
    activities: ['Model United Nations (MUN)', 'Annual Oxford Debate', 'Creative Writing Anthologies', 'School Magazine Editorial'],
    icon: 'Feather'
  },
  {
    id: 'eco-club',
    name: 'Prakriti Eco Club',
    category: 'Environment',
    description: 'Leading green campus initiatives, tree plantation drives, organic composting, and solar awareness workshops.',
    activities: ['Campus Herbal Garden', 'Paper Recycling Drives', 'Energy Audit Surveys', 'Bird Nesting Projects'],
    icon: 'Leaf'
  },
  {
    id: 'music-dramatics',
    name: 'Symphony & Theatre Guild',
    category: 'Performing Arts',
    description: 'Nurtures vocalists, instrumentalists, classical dancers, and dramatic actors for national theatre fests.',
    activities: ['School Western & Indian Choir', 'Annual Shakespearean Play', 'Inter-School Rock Band Fest', 'Classical Dance Rhythms'],
    icon: 'Music'
  }
];

export const upcomingEvents: SchoolEvent[] = [
  {
    id: 'ev-1',
    title: 'Tarang 2026 – Annual Cultural & Fine Arts Fiesta',
    category: 'cultural',
    dateStr: 'November 14-15, 2026',
    day: '14',
    month: 'NOV',
    year: '2026',
    time: '04:30 PM Onwards',
    venue: 'St. Jude Grand Auditorium & Open Grounds',
    description: 'A 2-day grand extravaganza featuring theatrical performances, classical symphony, rock bands, folk dances, and fine art exhibitions with over 3,000 guests.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    status: 'upcoming'
  },
  {
    id: 'ev-2',
    title: '40th Annual Inter-House Athletic & Sports Meet',
    category: 'sports',
    dateStr: 'December 05-06, 2026',
    day: '05',
    month: 'DEC',
    year: '2026',
    time: '08:00 AM – 03:00 PM',
    venue: 'Sacred Heart Main Athletics Stadium',
    description: 'Track and field championships, march-past by all four houses, martial arts displays, yoga drills, and trophy presentations by eminent sports personalities.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
    status: 'upcoming'
  },
  {
    id: 'ev-3',
    title: 'Vigyanika 2026 – Regional Science & Robotics Expo',
    category: 'academic',
    dateStr: 'October 10, 2026',
    day: '10',
    month: 'OCT',
    year: '2026',
    time: '09:00 AM – 02:00 PM',
    venue: 'STEM Innovation Block & Science Labs',
    description: 'Showcasing working models in renewable energy, AI machine learning, biotechnology, and live chemistry magic by students of Grades VI to XII.',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=1000&q=80',
    status: 'upcoming'
  }
];

export const latestNotices: NoticeItem[] = [
  {
    id: 'not-1',
    title: 'Commencement of Online Registrations for Nursery to Grade IX (Session 2026–27)',
    category: 'admission',
    date: 'August 25, 2026',
    isNew: true,
    isPinned: true,
    summary: 'Online registration portal for the upcoming Academic Session 2026-27 is now active. Parents are requested to fill the form before October 30, 2026.',
    content: 'Sacred Heart School invites applications for fresh admissions for classes Nursery, LKG, UKG, and Grades I through IX for the Academic Session 2026–27. Prospectus along with admission forms can be submitted online through the school portal or collected from the School Administrative Office between 09:00 AM and 02:00 PM on all working days. Early bird interaction dates will be intimated via registered SMS/Email.',
    pdfTitle: 'Admission_Notice_Session_2026_27.pdf',
    fileSize: '480 KB',
    targetAudience: 'Prospective Parents & Guardians'
  },
  {
    id: 'not-2',
    title: 'Schedule for Mid-Term Examination (Half Yearly) 2026–27 for Grades VI to XII',
    category: 'examination',
    date: 'August 20, 2026',
    isNew: true,
    isPinned: true,
    summary: 'The date-sheet and syllabus guidelines for the upcoming Half Yearly Examinations have been released. Exams commence from September 15, 2026.',
    content: 'Students and parents are hereby notified that the Half Yearly / Mid-Term Examinations for classes VI to XII will be held from September 15 to September 28, 2026. Practical examinations and viva-voce for Senior Secondary streams will precede written tests from September 08, 2026. Detailed subject-wise syllabus and hall ticket instructions are available for download.',
    pdfTitle: 'Mid_Term_Datesheet_2026_Grades_VI_XII.pdf',
    fileSize: '1.2 MB',
    targetAudience: 'Students & Parents (Grades VI-XII)'
  },
  {
    id: 'not-3',
    title: 'Parent-Teacher Meeting (PTM) for Term 1 Periodic Assessments',
    category: 'academic',
    date: 'August 18, 2026',
    isNew: false,
    isPinned: false,
    summary: 'Periodic Test performance review and individualized teacher interaction scheduled for Saturday, September 05, 2026.',
    content: 'To foster cohesive dialogue regarding student academic progress and behavioral development, a Parent-Teacher Meeting will be conducted on Saturday, September 05, 2026, from 08:30 AM to 12:30 PM. Parents are requested to adhere to the allocated roll number time slots to ensure smooth one-on-one deliberations.',
    pdfTitle: 'PTM_Circular_Sept_2026.pdf',
    fileSize: '320 KB',
    targetAudience: 'All Parents (Pre-Primary to Grade XII)'
  },
  {
    id: 'not-4',
    title: 'Implementation of Winter Uniform & Revised School Timings Notice',
    category: 'circular',
    date: 'August 12, 2026',
    isNew: false,
    isPinned: false,
    summary: 'Information regarding seasonal timetable shift and approved vendor specifications for winter blazers and sweaters.',
    content: 'Please take note of the upcoming change in school timings starting October 01, 2026. School hours will be revised to 08:00 AM – 02:00 PM for Grades I–XII and 09:00 AM – 01:00 PM for Kindergarten. Complete guidelines on official Sacred Heart blazer, navy cardigan, and tie specifications are detailed in the attached circular.',
    pdfTitle: 'Winter_Timings_Uniform_Circular.pdf',
    fileSize: '510 KB',
    targetAudience: 'All Students & Staff'
  },
  {
    id: 'not-5',
    title: 'Notice regarding National Science Olympiad (NSO) & IMO 2026 Registrations',
    category: 'academic',
    date: 'August 08, 2026',
    isNew: false,
    isPinned: false,
    summary: 'Interested students from Grades III to XII can submit registration for SOF Olympiads with their respective class teachers.',
    content: 'Sacred Heart School is proud to host the Science Olympiad Foundation (SOF) examinations for the current year. Registrations for NSO (Science), IMO (Maths), IEO (English), and NCO (Cyber) are open till September 10, 2026. Exam fee is Rs. 150 per subject.',
    pdfTitle: 'SOF_Olympiad_Registration_Form_2026.pdf',
    fileSize: '750 KB',
    targetAudience: 'Grades III to XII'
  },
  {
    id: 'not-6',
    title: 'Gazetted Holiday Notice: Janmashtami & Independence Day Celebrations',
    category: 'holiday',
    date: 'August 04, 2026',
    isNew: false,
    isPinned: false,
    summary: 'Campus schedule for National Independence Day flag hoisting ceremony and subsequent holiday declaration.',
    content: 'The school will celebrate the 80th Independence Day of our motherland on 15th August 2026 with patriotic fervour. Flag hoisting will take place at 08:00 AM sharp in the main courtyard. Attendance is compulsory for all student council members, NCC cadets, and staff.',
    pdfTitle: 'Independence_Day_Order_2026.pdf',
    fileSize: '290 KB',
    targetAudience: 'Entire School Community'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Academic Block & Lush Campus Grounds',
    category: 'campus',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    caption: 'The majestic architecture of Sacred Heart School surrounded by lush green lawns and serene botanical gardens.',
    date: '2026'
  },
  {
    id: 'gal-2',
    title: 'Interactive Smart Classroom in Action',
    category: 'academics',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    caption: 'Students engaged in interactive digital learning with touch-enabled 4K digital smart panels.',
    date: '2026'
  },
  {
    id: 'gal-3',
    title: 'Physics & Chemistry Laboratory Practical',
    category: 'labs',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    caption: 'Senior Secondary scholars conducting titration experiments under expert faculty guidance.',
    date: '2026'
  },
  {
    id: 'gal-4',
    title: 'Annual Inter-House Basketball Championship',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    caption: 'A thrilling final match on the floodlit synthetic basketball court between St. Francis and St. Teresa houses.',
    date: '2026'
  },
  {
    id: 'gal-5',
    title: '“Tarang” Annual Day Cultural Dance Symphony',
    category: 'cultural',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    caption: 'Spectacular classical fusion performance presented by the performing arts academy during the annual day celebration.',
    date: '2026'
  },
  {
    id: 'gal-6',
    title: 'AI, Robotics & Drone Coding Arena',
    category: 'labs',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    caption: 'Middle school coders assembling autonomous IoT obstacle-avoiding rovers in the STEAM lab.',
    date: '2026'
  },
  {
    id: 'gal-7',
    title: 'St. Thomas Central Digital Library Reading Hall',
    category: 'campus',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
    caption: 'Spacious reading hall offering peaceful reference materials and access to digital research portals.',
    date: '2026'
  },
  {
    id: 'gal-8',
    title: 'Kindergarten Montessori Sensory Play Zone',
    category: 'academics',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
    caption: 'Pre-primary toddlers learning shapes, phonetics, and motor coordination through playful activities.',
    date: '2026'
  },
  {
    id: 'gal-9',
    title: 'Annual March-Past & Athletic Field Drill',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    caption: 'House captains leading their contingents with pride during the opening ceremony of Sports Day.',
    date: '2026'
  }
];

export const testimonials: TestimonialItem[] = [
  {
    id: 'test-1',
    authorName: 'Dr. Rajesh & Mrs. Anupama Sharma',
    role: 'Parent',
    detail: 'Parents of Aarav (Grade VIII) & Ananya (Grade IV)',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    quote: '“Sacred Heart School is not just a school; it is a family that nurtures values, character, and intellect equally.”',
    story: 'We enrolled both our children in Sacred Heart five years ago. The individual attention given by teachers, the warmth of the administration, and the incredible balance between academic rigor and co-curricular pursuits have transformed our children into articulate, confident, and empathetic young individuals.'
  },
  {
    id: 'test-2',
    authorName: 'Vikramaditya Roy, IAS',
    role: 'Alumni',
    detail: 'Batch of 2012 | Civil Servant',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    quote: '“The moral compass and discipline I imbibed at Sacred Heart laid the rock-solid foundation for my life’s journey.”',
    story: 'Walking through the corridors of Sacred Heart taught me that perseverance and integrity conquer all obstacles. The debates, the science exhibitions, and the wise counsel of our reverend fathers and sisters inspired me to aim for civil services.'
  },
  {
    id: 'test-3',
    authorName: 'Sunita & Arvind Khemka',
    role: 'Parent',
    detail: 'Parents of Rohan Khemka (CBSE Board City Topper, 98.4%)',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    quote: '“Exceptional faculty who go out of their way to solve doubts and build exam confidence without undue stress.”',
    story: 'The teachers at Senior Secondary level are truly world-class. During Rohan’s board preparation, the specialized doubt sessions, regular assessment feedback, and emotional encouragement from the Principal made all the difference.'
  }
];

export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: 'Online Enquiry & Registration',
    subtitle: 'Submit Details',
    description: 'Fill out the online admission form or collect the prospectus packet from the school administrative office.',
    icon: 'FileText',
    documentsNeeded: ['Student Birth Certificate', 'Passport size photos (4 copies)', 'Previous 2 years report cards']
  },
  {
    step: 2,
    title: 'Document Verification & Interaction',
    subtitle: 'Campus Visit',
    description: 'Attend a friendly, non-evaluative interaction for Kindergarten or an aptitude readiness session for Grades I–XI.',
    icon: 'UserCheck',
    documentsNeeded: ['Transfer Certificate (TC)', 'Aadhar card copy of student & parents', 'Address proof']
  },
  {
    step: 3,
    title: 'Provisional Offer of Admission',
    subtitle: 'Offer Letter',
    description: 'Successful candidates receive an admission offer via email/SMS detailing grade placement and fee schedule.',
    icon: 'MailCheck',
    documentsNeeded: ['Medical fitness certificate by MBBS doctor', 'Caste/Category certificate (if applicable)']
  },
  {
    step: 4,
    title: 'Fee Payment & Welcome Orientation',
    subtitle: 'Welcome to SHS',
    description: 'Complete registration fee formalities, receive the uniform & book guide, and attend the Parent Induction Day.',
    icon: 'School',
    documentsNeeded: ['Admission fee receipt', 'Transport enrolment form (optional)']
  }
];

export const mandatoryDisclosureData: DisclosureSection[] = [
  {
    id: 'general-info',
    title: 'A. General Information',
    icon: 'Building',
    entries: [
      { sNo: 1, title: 'Name of the School', details: 'SACRED HEART SCHOOL' },
      { sNo: 2, title: 'Affiliation No. (CBSE)', details: '[Affiliation No: 330XXXX (CBSE Affiliation Portal)]' },
      { sNo: 3, title: 'School Code', details: '[School Code: 65XXX]' },
      { sNo: 4, title: 'Complete Address with Pin Code', details: 'Sacred Heart Campus, Church Road, [Add City, State, India - 852201]' },
      { sNo: 5, title: 'Principal Name & Qualification', details: 'Rev. Fr. Augustine D’Souza, M.A. (English), M.Ed.' },
      { sNo: 6, title: 'School Email ID', details: 'info@sacredheartschool.edu.in' },
      { sNo: 7, title: 'Contact Details (Landline/Mobile)', details: '+91 [98765 43210] / +91 [06478 223456]' }
    ]
  },
  {
    id: 'docs-info',
    title: 'B. Documents and Information (CBSE Compliance)',
    icon: 'FileCheck',
    entries: [
      { sNo: 1, title: 'Copies of Affiliation / Upgradation Letter and Recent Extension', details: 'Available for Public Verification (PDF)', isDocLink: true, docCode: 'CBSE-AFF-2026' },
      { sNo: 2, title: 'Societies / Trust / Company Registration Certificate', details: 'Sacred Heart Educational & Charitable Society (Reg. No. 412/1984)', isDocLink: true, docCode: 'SOC-REG-1984' },
      { sNo: 3, title: 'Copy of No Objection Certificate (NOC) Issued by State Govt.', details: 'NOC Issued by Department of Education, Govt. of [State]', isDocLink: true, docCode: 'STATE-NOC-DOC' },
      { sNo: 4, title: 'Copies of Recognition Certificate under RTE Act, 2009', details: 'Recognized under RTE Act, 2009 & State Education Board', isDocLink: true, docCode: 'RTE-RECOG-CERT' },
      { sNo: 5, title: 'Valid Building Safety Certificate as per National Building Code', details: 'Certified by Executive Engineer, PWD Building Division', isDocLink: true, docCode: 'PWD-BLDG-SAFETY' },
      { sNo: 6, title: 'Valid Fire Safety Certificate Issued by Competent Authority', details: 'Certified by State Fire & Emergency Services Wing', isDocLink: true, docCode: 'FIRE-NOC-SAFETY' },
      { sNo: 7, title: 'Valid Water, Health & Sanitation Certificates', details: 'Certified by Public Health Engineering Dept. (PHED)', isDocLink: true, docCode: 'PHED-WATER-HEALTH' },
      { sNo: 8, title: 'Fee Structure of the School for Session 2026–27', details: 'Transparent, regulatory compliant annual fee breakdown', isDocLink: true, docCode: 'FEE-STRUCT-2026' },
      { sNo: 9, title: 'Annual Academic Calendar & Activity Schedule', details: 'Full academic term planner, examinations, and gazetted holidays', isDocLink: true, docCode: 'ACAD-CAL-2026' },
      { sNo: 10, title: 'School Management Committee (SMC) List', details: 'Constituted as per CBSE affiliation bye-laws norms', isDocLink: true, docCode: 'SMC-MEMBERS-LIST' },
      { sNo: 11, title: 'Parents-Teachers Association (PTA) Members List', details: 'Elected PTA body for session 2026–27', isDocLink: true, docCode: 'PTA-COMMITTEE-2026' }
    ]
  },
  {
    id: 'staff-info',
    title: 'C. Staff (Teaching) Details',
    icon: 'Users',
    entries: [
      { sNo: 1, title: 'Principal', details: '01' },
      { sNo: 2, title: 'Total Number of Teachers (PGT / TGT / PRT / NTT)', details: '85 Teachers (PGT: 18, TGT: 32, PRT: 25, NTT: 10)' },
      { sNo: 3, title: 'Teachers Section Ratio', details: '1 : 1.5' },
      { sNo: 4, title: 'Details of Special Educator', details: '01 (M.Ed. in Special Education - Child Rehabilitation)' },
      { sNo: 5, title: 'Details of Counsellor and Wellness Teacher', details: '02 (M.A. Clinical Psychology, Certified Child Counselor)' }
    ]
  },
  {
    id: 'infra-info',
    title: 'D. School Physical & Digital Infrastructure',
    icon: 'Landmark',
    entries: [
      { sNo: 1, title: 'Total Campus Area (in Square Metres / Acres)', details: '50,585 Sq. Metres (12.5 Acres)' },
      { sNo: 2, title: 'Built-up Area (in Sq. Metres)', details: '18,200 Sq. Metres' },
      { sNo: 3, title: 'Area of Playground (in Sq. Metres)', details: '24,500 Sq. Metres' },
      { sNo: 4, title: 'Number and Size of Classrooms (in Sq. Mtrs)', details: '70 Classrooms (52 Sq. Metres each as per CBSE norms)' },
      { sNo: 5, title: 'Number and Size of Laboratories (in Sq. Mtrs)', details: '06 Labs (Physics, Chemistry, Bio, Computer, Robotics, Maths - 95 Sq. Mtrs each)' },
      { sNo: 6, title: 'Internet Facility & Bandwidth', details: 'YES (Dedicated 1 Gbps Fiber-Optic Leased Line with Wi-Fi)' },
      { sNo: 7, title: 'Number of Girls & Boys Toilets / CWSN Toilets', details: 'Girls: 40, Boys: 40, Specially-abled (CWSN): 06' }
    ]
  }
];

export const feeStructureOverview = [
  { gradeGroup: 'Pre-Primary (Nursery, LKG, UKG)', admissionFee: '₹ 15,000 [Placeholder]', quarterlyTuition: '₹ 8,500 [Placeholder]', annualCharges: '₹ 6,000 [Placeholder]' },
  { gradeGroup: 'Primary (Grades I to V)', admissionFee: '₹ 18,000 [Placeholder]', quarterlyTuition: '₹ 10,200 [Placeholder]', annualCharges: '₹ 7,500 [Placeholder]' },
  { gradeGroup: 'Middle School (Grades VI to VIII)', admissionFee: '₹ 20,000 [Placeholder]', quarterlyTuition: '₹ 12,000 [Placeholder]', annualCharges: '₹ 8,500 [Placeholder]' },
  { gradeGroup: 'Secondary (Grades IX & X)', admissionFee: '₹ 22,000 [Placeholder]', quarterlyTuition: '₹ 14,500 [Placeholder]', annualCharges: '₹ 9,500 [Placeholder]' },
  { gradeGroup: 'Senior Secondary (Grades XI & XII)', admissionFee: '₹ 25,000 [Placeholder]', quarterlyTuition: '₹ 17,500 [Placeholder]', annualCharges: '₹ 11,000 [Placeholder]' }
];
