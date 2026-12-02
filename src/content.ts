// Public-facing copy and asset references live here for easy updates.
export const profile = {
  name: 'Rhodas Demissew',
  fullName: 'Rhodas Demissew Tadesse',
  role: 'Full-Stack Developer · AI Enthusiast',
  location: 'Addis Ababa, Ethiopia',
  email: 'rhodasdemissew@gmail.com',
  phone: '+251993802012',
  github: 'https://github.com/RhodasDemissew',
  linkedin: 'https://www.linkedin.com/in/rhodas-demissew-b75915242/',
  cv: '/Rhodas_Demissew_CV_Impact.pdf',
  portrait: '/images/portrait-cutout.png',
  headline: 'Practical software for your business, built around the people who use it.',
  introduction: "I'm Rhodas, a full-stack developer based in Addis Ababa. I turn manual processes into practical web applications, from pension and utility billing systems to connected student information platforms.",
  aboutHeadline: "Software that connects people, processes, and learning.",
  about: [
  "I'm especially interested in accessible education and useful AI. My work includes Moodle platforms with text-to-speech and Systems - First AI, which creates lessons from uploaded materials and supports AI grading while keeping teachers in control."
]
};

export const projects = [
  {
    "number": "01",
    "title": "Student Information System - Moodle Integration",
    "category": "Education technology",
    "role": "Full-Stack Developer",
    "description": "A focused bridge between Moodle learning data and the people who need to use it: administrators, teachers, and students.",
    "problem": "Academic information is difficult to act on when student records and course grades require users to navigate separate administrative and learning workflows. Staff need an overview across students and courses, while learners need a clear view of their own results. Repeatedly retrieving and assembling this information adds work to routine academic reporting.",
    "solution": "Built a React interface backed by Laravel APIs that connects to Moodle web services. The system supports student admission records, retrieves course and grade information, and provides role-controlled views for administrators, teachers, and students. Performance summaries and exports make results easier to interpret and share. The integration also uses cached Moodle data and pooled requests to avoid unnecessarily repeating expensive course and enrollment lookups.",
    "improvement": "Brings student administration and learning results into one focused interface. Staff can review records and academic performance with fewer separate lookups, while students can access the information relevant to them. Exports support reporting without requiring users to assemble every result by hand. Caching limits repeated requests to the Moodle server.",
    "stack": [
      "React",
      "Laravel",
      "PHP",
      "Moodle REST APIs"
    ],
    "repository": "https://github.com/RhodasDemissew/SIS",
    "image": "/images/sis.png",
    "imageAlt": "Student Information System dashboard showing academic information",
    "note": "Implementation available on GitHub.",
    "challenge": "Staff and learners needed a clear view of student records and Moodle grades without repeatedly navigating separate administrative and course workflows.",
    "approach": [
      "Built a React interface with Laravel APIs for student admission records and role-controlled views for administrators, teachers, and students.",
      "Connected Moodle web services to retrieve course and grade information, with performance summaries and exports for reporting.",
      "Used cached Moodle data and pooled requests to avoid repeating expensive course and enrollment lookups."
    ],
    "benefits": [
      "Student administration and learning results are accessible through one focused interface.",
      "Staff can review and export academic information with fewer separate lookups and less manual collection.",
      "Students can access the results relevant to them."
    ]
  },
  {
    "number": "02",
    "title": "Utility Billing & Customer Management - UNICEF Project",
    "category": "Enterprise application",
    "role": "Full-Stack Developer | DAFTech Social ICT Solutions",
    "description": "Digital billing workflows supporting utility administration in rural areas of Ethiopia.",
    "problem": "Utility staff need to turn customer and consumption information into bills, apply the appropriate charging rules, and manage overdue charges alongside everyday operational records. When these steps depend on repeated manual calculation and separate records, maintaining a consistent billing process becomes harder. This project addressed those operational needs in a rural Ethiopian service context.",
    "solution": "Contributed full-stack features using .NET 8, Angular, Entity Framework Core, and SQL Server. Implemented a billing engine supporting fixed, percentage-based, and consumption-based charges, with automated penalties. Developed REST APIs and application features across customer management, finance, HR, budget, and technical modules. Supported production configuration and deployment on IIS, including SSL setup and troubleshooting.",
    "improvement": "Moves recurring billing rules into software so staff can apply a consistent process instead of repeatedly calculating charges and penalties by hand. Connects billing with customer and organizational information, helping utility teams maintain more structured records and manage their work through shared digital tools. My role was as a developer within DAFTech's project team.",
    "stack": [
      ".NET 8",
      "Angular",
      "TypeScript",
      "EF Core",
      "SQL Server",
      "IIS"
    ],
    "repository": null,
    "image": "/images/billing.jpg",
    "imageAlt": "DAFTech utility billing interface showing consumption tariffs",
    "note": "UNICEF project delivered through DAFTech; source code is confidential.",
    "challenge": "Rural utility teams needed consistent billing calculations and a structured way to manage customer, financial, and operational information within a UNICEF project.",
    "approach": [
      "Implemented fixed, percentage-based, and consumption-based billing rules with automated penalties as part of the DAFTech project team.",
      "Contributed .NET 8 and Angular features and REST APIs across customer management, finance, HR, budget, and technical modules.",
      "Supported IIS deployment, SSL configuration, and production troubleshooting."
    ],
    "benefits": [
      "Recurring charges and penalties follow rules applied in software instead of repeated manual calculation.",
      "Customer and operational information can be maintained through shared digital workflows.",
      "Utility staff have a more structured process for day-to-day billing administration."
    ]
  },
  {
    "number": "03",
    "title": "Inclusive Learning Management Platform",
    "category": "Inclusive education",
    "role": "LMS Developer & Administrator | DNEC",
    "description": "An evolving Moodle learning environment with text-to-speech support, clearer learning workflows, and AI-assisted teaching tools.",
    "problem": "Providing online materials alone does not make a learning platform inclusive. Learners may benefit from hearing written content, and confusing navigation can make it difficult to find activities or understand the next step. Teachers also need manageable ways to organize content and support students without adding unnecessary administrative work.",
    "solution": "Customize and administer Moodle courses, navigation, roles, permissions, and learning workflows. Work includes text-to-speech support and Systems - First AI for lesson generation and AI grading, with teachers retaining review, publishing, and final approval. Connect academic reporting through the SIS and support the underlying platform through scheduled tasks, backups, database operations, and troubleshooting.",
    "improvement": "Offers an additional audio route into written learning materials and supports a more organized experience for learners and teachers. AI-assisted preparation addresses repetitive content-development work, while connected academic information helps staff follow progress.",
    "stack": [
      "Moodle",
      "PHP",
      "JavaScript",
      "MySQL",
      "Text-to-speech",
      "AI integration"
    ],
    "repository": null,
    "image": "/images/lms-platform.png",
    "imageAlt": "Ecamel Education Center Moodle homepage with course navigation and learning platform introduction",
    "note": "Ongoing development and administration at Dr. Nega Education Center.",
    "challenge": "Online materials need to be accessible and easy to navigate, while teachers need practical ways to prepare content, follow progress, and manage course administration.",
    "approach": [
      "Customize Moodle courses, navigation, roles, and permissions, with text-to-speech support for written learning materials.",
      "Integrate Systems - First AI for lesson generation and AI grading, with teachers retaining publishing and final assessment approval.",
      "Connect academic reporting through the SIS and support scheduled tasks, backups, database operations, and troubleshooting."
    ],
    "benefits": [
      "Learners have an audio route into written course content.",
      "Teachers can organize learning and access academic information through connected tools.",
      "AI-assisted preparation and marking address repetitive work while keeping educators in control."
    ]
  },
  {
    "number": "04",
    "title": "Systems - First AI",
    "category": "Agentic AI for teaching",
    "role": "Developer",
    "description": "Upload course material. Agentic AI creates a subject-tailored lesson and grades learner work, with teachers retaining final approval.",
    "problem": "Teachers spend substantial preparation time turning course material into learning objectives, explanations, examples, practice, and assessments. They then need to mark learner work and provide feedback. Doing each step manually creates a repeated workload for every topic and class, leaving less time for teaching and individual support.",
    "solution": "Built a native Moodle activity where teachers upload source files and choose the subject, grade level, and learner level. Agentic AI uses that material to create a structured, subject-tailored lesson with explanations, examples, practice, audio, quizzes, and assessments. AI evaluates learner submissions against assessment rubrics, provides feedback, and produces grades. Teachers review and edit generated lessons before publishing, then review, adjust, and give final approval to assessment results. Lesson delivery, submissions, and gradebook integration remain within Moodle.",
    "improvement": "Replaces much of the repetitive work of drafting lessons and initially marking learner submissions with a connected AI-assisted workflow. Teachers can start from their own materials, review a prepared lesson, and focus on teaching and the decisions that need their expertise. Learners receive activities tailored to the subject material and feedback on their work. The teacher retains final control over published content and grades.",
    "stack": [
      "Moodle",
      "PHP",
      "JavaScript",
      "Gemini API",
      "Text-to-speech",
      "Docker"
    ],
    "repository": "https://github.com/RhodasDemissew/AI-Agentic-English-Tutor",
    "image": "/images/systems-first-ai.png",
    "imageAlt": "Systems - First AI biology lesson showing research ethics vocabulary and interactive learning cards",
    "note": "Active development. Teachers review generated lessons and retain final approval of assessment results.",
    "challenge": "Creating a lesson from course material means drafting objectives, explanations, examples, activities, and assessments, then marking learner work and providing feedback. Repeating these steps manually takes time from teaching and individual support.",
    "approach": [
      "Teachers upload source files and choose the subject, grade, and learner level; agentic AI creates a tailored lesson with explanations, examples, practice, audio, quizzes, and assessments.",
      "AI grades learner submissions against assessment rubrics and provides feedback within the Moodle workflow.",
      "Teachers review and edit lessons before publishing, then review, adjust, and give final approval to assessment results."
    ],
    "benefits": [
      "Teachers start with their own material and review a prepared lesson instead of drafting every element manually.",
      "AI handles initial marking and feedback, leaving teachers more room to focus on teaching and final decisions.",
      "Lesson content, submissions, feedback, and grades remain connected in Moodle."
    ]
  },
  {
    "number": "05",
    "title": "HiLCoE Research Management System",
    "category": "Capstone project",
    "role": "Backend Contributor | HiLCoE",
    "description": "A shared workflow for research submissions, revisions, milestones, and coordination between students and academic staff.",
    "problem": "A research project involves several people and successive stages, from synopsis and proposal to progress reports and thesis submission. Managing documents, revisions, feedback, and approvals through separate exchanges makes it difficult to identify the current version, see what is waiting for review, or confirm that a student is ready for the next milestone.",
    "solution": "Contributed to backend services for researcher management and submission tracking using Node.js, Express, MongoDB, and REST APIs, alongside requirements analysis and team-based system design. The repository implements numbered submission versions, milestone prerequisites, advisor notifications, and role-based workflows. It also includes review, reporting, and defense-scheduling services, showing how the wider team system connects research stages and participants.",
    "improvement": "Creates a traceable submission history and makes research progress visible through explicit stages. Versioned submissions help distinguish revisions, milestone checks prevent moving forward before prerequisites are complete, and notifications support follow-up. My contribution is described separately from the capabilities of the wider team project.",
    "stack": [
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "React"
    ],
    "repository": "https://github.com/RhodasDemissew/HiLCoE-RMS",
    "image": "/images/rms.png",
    "imageAlt": "HiLCoE Research Management System showing research submissions and history",
    "note": "Team capstone project; backend contributor.",
    "challenge": "Research students and academic staff need to track successive submissions, revisions, and approvals without losing the current document version or visibility of pending milestones.",
    "approach": [
      "Contributed backend services for researcher management and submission tracking using Node.js, Express, MongoDB, and REST APIs.",
      "Participated in requirements analysis, system design, and collaborative development as a backend contributor.",
      "The wider team system connects versioned submissions, milestone prerequisites, advisor notifications, review workflows, and defense scheduling."
    ],
    "benefits": [
      "Versioned submissions make document revisions easier to distinguish.",
      "Explicit milestones and prerequisite checks make research progress and pending steps more visible.",
      "Notifications and shared workflows support coordination between students and academic staff."
    ]
  }
];

export const recommendations = [
  { source: 'Dr. Nega Education Center', context: 'Learning platform & student information system', url: 'https://docs.google.com/document/d/1t1ugo-3tvpsZou5OU5dEmfMFBLVoyYLR2PzbQ33T71k/edit?usp=sharing' },
  { source: 'HiLCoE School of Computer Science & Technology', context: 'Academic work & collaboration', url: 'https://docs.google.com/document/d/1FivAUeYTPAD18G26OgZaW7dH-U5th6VQHlpbSSxYCaE/edit?usp=sharing' }
] as const;

export const services = [
  { number: '01', title: 'Web applications & business systems', description: 'Purpose-built tools for the workflows your team uses every day.' },
  { number: '02', title: 'APIs & integrations', description: 'Backend services that connect data, people, and existing systems.' },
  { number: '03', title: 'Moodle & learning platforms', description: 'Course workflows, customization, administration, and ongoing support.' },
  { number: '04', title: 'Maintenance & deployment', description: 'Improvements, troubleshooting, and support for systems already in use.' }
] as const;

export const experience = [
  {
    "period": "Feb 2026 - Present",
    "role": "Full-Stack Developer",
    "organization": "Systems Edge Solutions",
    "location": "Addis Ababa, Ethiopia | Full-Time",
    "description": "Pension processing relied on manual calculations and workflows without a dedicated system for the processes we are digitizing. This made staff responsible for repeatedly applying calculation rules and assembling information needed to process cases. I contribute to social security pension applications for private and government institutions in Ethiopia, translating these workflows into application features, calculation services, and APIs using ASP.NET Core, C#, and React. The aim is to make calculations repeatable, bring processing steps into a shared digital workflow, and make cases easier for staff to manage. My contribution includes backend services and frontend integration within a microservice-based architecture, helping turn operational requirements into software that staff can use in their daily work.",
    "bullets": [
      "Contribute to digitizing pension workflows previously handled through manual calculations, building application features for private and government institutions in Ethiopia.",
      "Translate pension-processing requirements into ASP.NET Core/C# services and APIs, enabling calculation rules to be applied through a repeatable digital process.",
      "Develop React interfaces and backend integrations within a microservice-based architecture, bringing processing tasks into shared applications and reducing reliance on repeated manual handling."
    ],
    "overview": "Digitizing social security pension workflows for private and government institutions in Ethiopia.",
    "problem": "Staff relied on manual pension calculations and separate processing steps, repeatedly applying rules and gathering information without a dedicated system for these workflows.",
    "contributions": [
      "Build ASP.NET Core and C# services that translate pension-processing requirements into application features and calculation logic.",
      "Develop React interfaces and connect them to backend APIs within a microservice-based architecture.",
      "Bring calculation and case-processing tasks into shared digital workflows with the development team."
    ],
    "improvements": [
      "Calculation rules can be applied through a repeatable digital process.",
      "Staff can manage processing tasks with less reliance on repeated manual handling."
    ],
    "stack": [
      "ASP.NET Core",
      "C#",
      "React",
      "REST APIs",
      "Microservices"
    ]
  },
  {
    "period": "Aug 2025 - Feb 2026",
    "role": "Full-Stack Developer",
    "organization": "DAFTech Social ICT Solutions",
    "location": "Addis Ababa, Ethiopia | Full-Time",
    "description": "Worked on a UNICEF project supporting utility billing and customer management in rural areas of Ethiopia. The practical challenge was to bring customer information, consumption-based charges, penalties, and organizational records into a consistent digital process that utility staff could manage. I developed application features and REST APIs with .NET 8, Angular, Entity Framework Core, and SQL Server, including flexible billing rules and automated penalties. I also contributed across customer, finance, HR, budget, and technical modules and supported IIS deployment and SSL configuration. These capabilities give participating organizations a structured way to calculate bills and maintain operational information, with less dependence on staff manually applying charging rules or collecting records from separate workflows.",
    "bullets": [
      "Developed utility billing and customer-management features for a UNICEF project serving rural areas of Ethiopia, giving staff structured digital workflows for billing and operational records.",
      "Implemented fixed, percentage-based, and consumption-based billing rules with automated penalties, reducing the need to calculate recurring charges and late fees manually.",
      "Built .NET 8/Angular features and APIs across customer, finance, HR, budget, and technical modules; supported IIS deployment, SSL configuration, and production troubleshooting."
    ],
    "overview": "Utility billing and customer management for a UNICEF project serving rural areas of Ethiopia.",
    "problem": "Utility teams needed a consistent way to calculate bills and penalties while managing customer, financial, and operational information across separate workflows.",
    "contributions": [
      "Implement fixed, percentage-based, and consumption-based billing rules with automated penalties.",
      "Develop .NET 8 and Angular features and APIs across customer, finance, HR, budget, and technical modules.",
      "Support IIS deployment, SSL configuration, and production troubleshooting."
    ],
    "improvements": [
      "Recurring charges and late fees are calculated in software rather than repeatedly by hand.",
      "Related customer and operational records follow structured digital workflows."
    ],
    "stack": [
      ".NET 8",
      "Angular",
      "EF Core",
      "SQL Server",
      "IIS"
    ]
  },
  {
    "period": "Jul 2025 - Present",
    "role": "LMS Developer & Administrator",
    "organization": "Dr. Nega Education Center (DNEC)",
    "location": "Part-Time, Remote | Employer in Ohio, USA",
    "description": "Building a more inclusive Moodle-based learning environment that addresses both access to learning materials and the administrative work behind teaching. Text-heavy content can create barriers for learners who benefit from listening, while teachers need practical ways to prepare activities and follow student progress. My work includes text-to-speech support and Systems - First AI, which creates subject-tailored lessons from uploaded files and provides AI grading under teacher oversight, alongside course organization, navigation, roles, permissions, and platform administration. I also developed a connected Student Information System so staff and learners can access Moodle grade information through focused interfaces. The goal is to offer more ways to engage with course content, make academic information easier to understand, and reduce repetitive preparation and reporting work. Ongoing maintenance includes scheduled tasks, backups, database support, and troubleshooting.",
    "bullets": [
      "Build and administer an inclusive Moodle-based learning platform, incorporating text-to-speech support so learners can engage with written content through audio as well as reading.",
      "Develop Systems - First AI to generate subject-tailored lessons from uploaded course materials and provide AI grading and feedback, with teachers retaining final approval.",
      "Developed a Moodle-connected SIS to simplify access to student records and grades; maintain courses, roles, permissions, backups, scheduled tasks, and platform support."
    ],
    "overview": "Inclusive learning tools and connected academic administration for students, teachers, and staff.",
    "problem": "Learners need more ways to access written content, while teachers face repeated lesson preparation, marking, and fragmented academic reporting.",
    "contributions": [
      "Customize Moodle courses, navigation, roles, and text-to-speech support for a more inclusive learning experience.",
      "Develop Systems - First AI: uploaded materials become subject-tailored lessons, with AI grading and final teacher approval.",
      "Connect Moodle grades to the Student Information System for clearer access to academic information.",
      "Maintain scheduled tasks, backups, database operations, and platform support."
    ],
    "improvements": [
      "Learners can engage with written content through audio as well as reading.",
      "AI reduces repetitive preparation and initial marking while teachers retain control.",
      "Students and staff can access grades through focused reporting views."
    ],
    "stack": [
      "Moodle",
      "PHP",
      "JavaScript",
      "MySQL",
      "Text-to-speech",
      "AI integration"
    ]
  }
];

export const certifications = [
  { title: 'AI Career Essentials · ALX Ethiopia, 2024', url: 'https://savanna.alxafrica.com/certificates/c7mBs6eCEP' },
  { title: 'CCNA: Enterprise Networking, Security & Automation · Cisco, 2023', url: 'https://www.credly.com/badges/def64ce4-c54b-4d23-a143-0b8f9136eab4/linked_in_profile' },
  { title: 'CCNA: Switching, Routing & Wireless Essentials · Cisco, 2023', url: 'https://www.credly.com/badges/623d7898-3259-47e2-a64c-191903b6be46/linked_in_profile' }
] as const;
