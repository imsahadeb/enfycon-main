const US_STAFFING_PHOTOS = [
  "/images/us-staffing/it-staffing.jpg",
  "/images/us-staffing/it-proffessional.jpg",
  "/images/us-staffing/non-it.jpg",
  "/images/us-staffing/blue-coller.jpg",
  "/images/us-staffing/blue-coller-2.jpg",
];

const getStaffingFaqImage = (...excludedImages) =>
  US_STAFFING_PHOTOS.find((image) => !excludedImages.includes(image)) || "/images/us-staffing/about-us.jpg";

const buildService = (id, title, desc, focus, content) => ({
  id,
  title,
  desc,
  metaTitle: `${title} | Alcalix U.S. Staffing`,
  metaDescription: desc,
  overviewTitle: content.overviewTitle,
  overview: content.overview,
  overviewImage: content.overviewImage,
  overviewImageAlt: content.overviewImageAlt,
  img4: content.heroImage || content.overviewImage,
  imageAlt: content.heroImageAlt || content.overviewImageAlt,
  faqImage: content.faqImage || getStaffingFaqImage(content.heroImage || content.overviewImage, content.overviewImage),
  focus,
  roleDetails: content.roleDetails,
  approachTitle: content.approachTitle || "A focused hiring approach",
  approachDesc: content.approachDesc,
  approachItems: content.approachItems,
  whyUsIntro: content.whyUsIntro || `${title} recruiting shaped around the roles, experience, and hiring context your team needs.`,
  whyUsItems: [
    ...focus.map((point, index) => ({
      title: point,
      desc: content.roleDetails[index],
      icon: ["fa-regular fa-user-tie", "fa-regular fa-list-check", "fa-regular fa-magnifying-glass", "fa-regular fa-people-arrows-left-right"][index % 4],
    })),
    {
      title: content.overviewTitle,
      desc: content.overview.split("\n\n")[0],
      icon: "fa-regular fa-compass",
    },
    {
      title: content.approachTitle || `A focused ${title} search`,
      desc: content.approachDesc,
      icon: "fa-regular fa-handshake",
    },
  ],
  faqIntro: content.faqIntro,
  faqs: [
    ...content.faqs,
    {
      title: `What experience should candidates bring for ${focus[0].toLowerCase()}?`,
      desc: `${content.roleDetails[0]} We align candidate screening to the experience and responsibilities your team prioritizes.`,
    },
    {
      title: `How does ${title.toLowerCase()} recruiting reflect our team needs?`,
      desc: content.approachDesc,
    },
    {
      title: `What happens after candidates are identified for ${title.toLowerCase()}?`,
      desc: content.approachItems[2].desc,
    },
  ],
});

const sharedApproach = [
  { title: "Define the need", desc: "We align on responsibilities, required experience, location, and timing before the search begins.", icon: "tji-check" },
  { title: "Connect with talent", desc: "We source and screen candidates against the role criteria agreed with your team.", icon: "tji-user" },
  { title: "Support selection", desc: "We coordinate interviews and communication as your team evaluates candidates.", icon: "tji-arrow-right" },
];

const rawUSStaffingCategories = [
  {
    id: "us-it-staffing",
    name: "U.S. IT Staffing",
    title: "U.S. IT Staffing",
    metaTitle: "U.S. IT Staffing | Alcalix",
    metaDescription: "Find technology professionals for contract, contract-to-hire, and permanent roles across the United States.",
    desc: "Connect with technology professionals for the roles that keep your teams moving—from software engineering and cloud infrastructure to data, cybersecurity, and IT support.",
    image: "/images/us-staffing/it-staffing.jpg",
    overviewTitle: "Technology talent for the work ahead.",
    overview: "Technology hiring needs vary by team, platform, and delivery stage. We work with U.S. employers to define the experience a role requires and connect them with professionals across software, infrastructure, data, security, and user support.\n\nWhether you are adding to an established team or addressing a specific skills gap, our recruiting conversations start with the responsibilities, location, and working arrangement that matter to your organization.",
    overviewImage: "/images/us-staffing/it-proffessional.jpg",
    overviewImageAlt: "Technology professionals collaborating around a shared project",
    approachTitle: "A clear process for technology hiring.",
    approachDesc: "We keep the search grounded in the work your team needs done and the skills candidates bring.",
    approachItems: sharedApproach,
    faqIntro: "Learn how our U.S. technology recruiting support works.",
    faqs: [
      { title: "What technology roles can Alcalix recruit for?", desc: "We recruit across software development, cloud and infrastructure, data and AI, cybersecurity, and IT support. The specific search is shaped around your role requirements." },
      { title: "Can I hire for contract or permanent roles?", desc: "Yes. We support contract, contract-to-hire, and direct hire needs based on the role and your hiring plan." },
    ],
    services: [
      buildService("software-application-development", "Software & Application Development", "Recruit software engineers and application developers to build, improve, and maintain the systems your business relies on.", ["Software engineers", "Frontend and backend developers", "Mobile application developers", "QA and test engineers"], {
        overviewTitle: "Build the software team your roadmap needs.",
        overview: "Software initiatives rely on people who can work across product requirements, architecture, implementation, and quality. We help hiring teams define the experience needed for their environment, from a focused skill set to a broader engineering role.\n\nWhether you are developing a new application, modernizing an existing platform, or expanding delivery capacity, we focus candidate conversations on the tools, collaboration style, and responsibilities that are important to your team.",
        overviewImage: "/images/us-staffing/it-proffessional.jpg", overviewImageAlt: "Technology professionals collaborating in a U.S. workplace",
        heroImage: "/images/us-staffing/it-staffing.jpg", heroImageAlt: "IT professional working at a computer",
        roleDetails: ["Build and maintain web applications and services.", "Develop accessible, responsive user interfaces.", "Create mobile experiences across platforms.", "Test application quality and support reliable releases."],
        approachDesc: "We clarify the role context before introducing candidates, so your team can assess relevant experience and working fit.",
        approachItems: [
          { title: "Map the role", desc: "Align on product context, stack, seniority, and what the person will own.", icon: "tji-list" },
          { title: "Review experience", desc: "Discuss relevant engineering work, collaboration, and delivery experience.", icon: "tji-user" },
          { title: "Coordinate interviews", desc: "Keep interview steps and candidate communication moving clearly.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about software recruiting.",
        faqs: [
          { title: "What development roles can you help us fill?", desc: "We can recruit software engineers, frontend and backend developers, mobile developers, QA engineers, and other roles based on your needs." },
          { title: "Can you recruit for our specific technology stack?", desc: "Yes. Share the tools, platforms, and experience required for the role so we can align the search with your technical environment." },
        ],
      }),
      buildService("cloud-devops-infrastructure", "Cloud, DevOps & Infrastructure", "Find professionals who support cloud platforms, reliable delivery pipelines, and the infrastructure behind your technology operations.", ["Cloud engineers and architects", "DevOps and site reliability engineers", "Systems and network administrators", "Infrastructure support specialists"], {
        overviewTitle: "People who keep platforms dependable.",
        overview: "Cloud and infrastructure teams balance availability, performance, security, and cost while supporting the needs of application teams. We help employers describe the environments and responsibilities a candidate will work with, including cloud platforms, deployment practices, and operations coverage.\n\nFrom platform engineering to systems administration, the search can focus on hands-on experience with the systems and workflows already in place at your organization.",
        overviewImage: "/images/us-staffing/it-staffing.jpg", overviewImageAlt: "IT professional working at a computer",
        heroImage: "/images/us-staffing/it-proffessional.jpg", heroImageAlt: "Technology professionals working together",
        roleDetails: ["Design and maintain cloud environments.", "Automate build, deployment, and operations workflows.", "Support reliability, monitoring, and incident response.", "Administer systems, networks, and end-user infrastructure."],
        approachDesc: "We focus on the platform context, operating model, and practical experience needed for your infrastructure roles.",
        approachItems: [
          { title: "Understand the environment", desc: "Identify platforms, scale, team structure, and operational responsibilities.", icon: "tji-list" },
          { title: "Screen for hands-on fit", desc: "Explore relevant cloud, automation, reliability, or systems experience.", icon: "tji-user" },
          { title: "Align on coverage", desc: "Confirm location, schedule, and how the role works with adjacent teams.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about cloud and infrastructure hiring.",
        faqs: [
          { title: "Can you recruit for a specific cloud platform?", desc: "We can align a search to the cloud platforms, tools, and operating environment specified by your team." },
          { title: "Do you support contract and permanent infrastructure roles?", desc: "Yes. We can discuss contract, contract-to-hire, and permanent hiring needs for infrastructure positions." },
        ],
      }),
      buildService("data-ai-talent", "Data & AI Talent", "Build data and AI teams with professionals who turn information into useful products, analysis, and operational insight.", ["Data analysts and BI developers", "Data engineers", "Machine learning specialists", "AI and automation professionals"], {
        overviewTitle: "Strengthen the people behind your data work.",
        overview: "Data teams connect business questions with reliable information, useful analysis, and technology that can operate at scale. We work with hiring teams to clarify the data sources, platforms, methods, and stakeholder relationships that shape each role.\n\nFrom analytics and business intelligence to data engineering and machine learning, we help define the experience needed for the work rather than relying on broad job titles alone.",
        overviewImage: "/images/service/data-engineering.jpg", overviewImageAlt: "Data visualization and analytics workspace",
        heroImage: "/images/service/advanced-analytics.jpg", heroImageAlt: "Analytics and data engineering visual",
        roleDetails: ["Translate business questions into analysis and reporting.", "Build and maintain data pipelines and models.", "Develop and evaluate machine learning applications.", "Create dashboards and business intelligence solutions."],
        approachDesc: "We align the search to your data ecosystem, the problems the role will address, and the people it will work with.",
        approachItems: [
          { title: "Clarify the data work", desc: "Define whether the focus is analytics, platforms, engineering, or applied AI.", icon: "tji-list" },
          { title: "Match the environment", desc: "Discuss tools, data sources, governance needs, and collaboration expectations.", icon: "tji-user" },
          { title: "Review practical examples", desc: "Help your team explore relevant projects and applied experience.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about data and AI recruiting.",
        faqs: [
          { title: "Which data and AI roles can you source?", desc: "Searches can include analysts, BI developers, data engineers, machine learning specialists, and other roles aligned with your requirements." },
          { title: "Can you tailor a search to our data stack?", desc: "Yes. We use the platforms, tools, and experience you specify to shape the candidate profile and screening conversations." },
        ],
      }),
      buildService("cybersecurity-it-support", "Cybersecurity & IT Support", "Strengthen day-to-day technology operations with security professionals and responsive end-user support talent.", ["Security analysts", "GRC and compliance specialists", "Help desk and desktop support", "IT operations support"], {
        overviewTitle: "Support security and everyday IT operations.",
        overview: "Security and user support teams help organizations manage risk while keeping employees productive. We help clarify whether a role focuses on monitoring, governance, end-user support, or a combination of operational responsibilities.\n\nRecruiting criteria can reflect your tools, service model, escalation practices, and the communication skills needed to support your environment.",
        overviewImage: "/images/service/security-assessment.jpg", overviewImageAlt: "Cybersecurity operations and security review",
        heroImage: "/images/hero/cyber.jpg", heroImageAlt: "Cybersecurity operations visual",
        roleDetails: ["Monitor alerts and support security investigations.", "Coordinate governance, risk, and compliance activities.", "Resolve help desk and desktop support requests.", "Assist with IT operations and service continuity."],
        approachDesc: "We distinguish the security and support responsibilities so candidates are evaluated against the work they will actually do.",
        approachItems: [
          { title: "Separate responsibilities", desc: "Clarify security, compliance, service desk, or operations priorities.", icon: "tji-list" },
          { title: "Align on tools and process", desc: "Identify relevant systems, ticket workflows, and escalation expectations.", icon: "tji-user" },
          { title: "Assess communication", desc: "Consider how the role works with employees, technical peers, and leadership.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about security and IT support roles.",
        faqs: [
          { title: "Can you recruit both security and support professionals?", desc: "Yes. We can support separate searches for security, governance, help desk, desktop support, and IT operations roles." },
          { title: "What should we include in a support role brief?", desc: "Share the user groups, tools, service expectations, schedule, and escalation responsibilities for the position." },
        ],
      }),
    ],
  },
  {
    id: "us-non-it-staffing",
    name: "U.S. Non-IT Staffing",
    title: "U.S. Non-IT Staffing",
    metaTitle: "U.S. Non-IT Staffing | Alcalix",
    metaDescription: "Recruit administrative, human resources, finance, customer service, and operations professionals across the United States.",
    desc: "Hire dependable non-IT professionals for the essential business functions that support your people, customers, and operations.",
    image: "/images/us-staffing/non-it.jpg",
    overviewTitle: "People for the essential work behind your business.",
    overview: "Business teams depend on capable professionals across office administration, human resources, finance, customer service, and operations. We help employers define responsibilities, required experience, work location, and schedule so the search reflects the position and its place in the organization.\n\nOur recruiting support can be shaped for individual vacancies, team growth, or defined periods of additional coverage across the United States.",
    overviewImage: "/images/us-staffing/it-proffessional.jpg",
    overviewImageAlt: "Business professionals collaborating in an office",
    approachTitle: "Recruiting that starts with the role.",
    approachDesc: "We learn how the position supports your team and use that context to guide the search.",
    approachItems: sharedApproach,
    faqIntro: "Questions about non-IT staffing.",
    faqs: [
      { title: "What non-IT roles can Alcalix help recruit?", desc: "We support administrative, HR, accounting and finance, customer service, and operations hiring based on your requirements." },
      { title: "Can I request temporary or permanent candidates?", desc: "Yes. We can discuss temporary, contract, contract-to-hire, and direct hire needs for business roles." },
    ],
    services: [
      buildService("administrative-office-support", "Administrative & Office Support", "Find organized professionals who keep offices, teams, and everyday business processes running smoothly.", ["Administrative assistants", "Executive assistants", "Office coordinators", "Reception and clerical support"], {
        overviewTitle: "Keep the details of work moving.",
        overview: "Administrative professionals coordinate information, schedules, documents, and day-to-day requests that help teams stay organized. We help hiring managers define the level of ownership, tools, communication, and support the position will involve.\n\nFrom reception and clerical support to executive assistance, a clear role brief helps focus the search on candidates whose experience matches the pace and structure of your workplace.",
        overviewImage: "/images/us-staffing/it-staffing.jpg", overviewImageAlt: "Professional working at a computer in a bright office",
        heroImage: "/images/us-staffing/it-proffessional.jpg", heroImageAlt: "Colleagues reviewing work together",
        roleDetails: ["Coordinate calendars, meetings, and travel arrangements.", "Prepare documents, records, and routine correspondence.", "Welcome visitors and route incoming questions.", "Support office logistics and team coordination."],
        approachDesc: "We focus on the work rhythm, communication, and tools used by your office or leadership team.",
        approachItems: [
          { title: "Map the workload", desc: "Clarify daily priorities, stakeholders, and expected level of discretion.", icon: "tji-list" },
          { title: "Align on tools", desc: "Discuss scheduling, document, and office systems used in the role.", icon: "tji-user" },
          { title: "Consider working style", desc: "Explore organization, communication, and service experience.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about administrative recruiting.",
        faqs: [
          { title: "Can you recruit executive assistants and office coordinators?", desc: "Yes. We can recruit executive assistants, administrative assistants, office coordinators, receptionists, and clerical support roles." },
          { title: "What information helps define the search?", desc: "Share the daily responsibilities, key stakeholders, required tools, schedule, and location for the role." },
        ],
      }),
      buildService("hr-recruiting", "HR & Recruiting", "Add people-focused talent to support hiring, onboarding, employee services, and core human resources operations.", ["Recruiters and talent coordinators", "HR generalists", "Onboarding specialists", "Benefits and HR operations support"], {
        overviewTitle: "Support the teams that support your people.",
        overview: "Human resources and talent teams handle important moments across the employee lifecycle, from recruiting and onboarding to employee services and benefits administration. We help define the experience, systems, and internal partnerships a role will require.\n\nA focused search can account for your organization’s structure, hiring volume, and the balance between employee-facing work and HR operations.",
        overviewImage: "/images/us-staffing/it-proffessional.jpg", overviewImageAlt: "Colleagues discussing work in an office",
        heroImage: "/images/us-staffing/it-staffing.jpg", heroImageAlt: "Professional working at a computer",
        roleDetails: ["Coordinate sourcing, interviews, and candidate communication.", "Support employee relations and HR programs.", "Guide onboarding steps and new hire coordination.", "Maintain benefits, records, and HR operations processes."],
        approachDesc: "We align on the audience, systems, confidentiality needs, and service expectations for the HR role.",
        approachItems: [
          { title: "Define the HR scope", desc: "Separate recruiting, employee support, onboarding, and operations needs.", icon: "tji-list" },
          { title: "Review relevant experience", desc: "Discuss systems, policies, hiring volume, and employee populations.", icon: "tji-user" },
          { title: "Align on partnership", desc: "Clarify who the role supports and how work is coordinated internally.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about HR and recruiting roles.",
        faqs: [
          { title: "Can you recruit for both HR and talent acquisition roles?", desc: "Yes. We can support searches for recruiters, talent coordinators, HR generalists, onboarding specialists, and HR operations positions." },
          { title: "Can a search account for our HR systems?", desc: "Yes. Include your HR platforms, processes, and required experience when describing the role." },
        ],
      }),
      buildService("accounting-finance", "Accounting & Finance", "Source accounting and finance professionals for accurate reporting, transaction processing, and financial planning support.", ["Accounts payable and receivable", "Staff and senior accountants", "Payroll specialists", "Financial analysts"], {
        overviewTitle: "Add capacity across finance operations.",
        overview: "Accounting and finance positions support accurate records, timely reporting, payroll, and informed business decisions. We work with employers to define the responsibilities, systems, reporting cadence, and qualifications for each opening.\n\nWhether the need is transaction processing, close support, payroll, or financial analysis, a role-specific search helps candidates understand the work and the expectations of your team.",
        overviewImage: "/images/us-staffing/it-proffessional.jpg", overviewImageAlt: "Colleagues reviewing information in an office",
        heroImage: "/images/us-staffing/it-staffing.jpg", heroImageAlt: "Professional working at a computer",
        roleDetails: ["Process vendor invoices and customer receipts.", "Maintain ledgers and support month-end close.", "Prepare payroll and related documentation.", "Analyze budgets, forecasts, and financial reports."],
        approachDesc: "We clarify the accounting cycle, systems, transaction volume, and controls that shape the role.",
        approachItems: [
          { title: "Define the finance work", desc: "Identify transaction processing, close, payroll, reporting, or analysis priorities.", icon: "tji-list" },
          { title: "Align on systems", desc: "Discuss accounting platforms, spreadsheets, and reporting tools.", icon: "tji-user" },
          { title: "Review role requirements", desc: "Confirm experience, education, schedule, and any relevant credentials.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about accounting and finance searches.",
        faqs: [
          { title: "Which accounting and finance positions can you recruit?", desc: "Searches can include AP/AR professionals, accountants, payroll specialists, and financial analysts, among other business roles." },
          { title: "Can you account for our software and reporting cycle?", desc: "Yes. Share your accounting platform, close schedule, reporting responsibilities, and other role-specific requirements." },
        ],
      }),
      buildService("customer-service-operations", "Customer Service & Operations", "Staff customer-facing and operational roles with people who help deliver consistent service and execution.", ["Customer service representatives", "Contact center support", "Operations coordinators", "Order and fulfillment support"], {
        overviewTitle: "Support the customer and the operation.",
        overview: "Customer service and operations professionals help resolve questions, coordinate orders, and keep routine workflows moving. We help employers define the customer groups, service channels, systems, and performance expectations connected to each role.\n\nThe search can also account for shift coverage, transaction volume, escalation paths, and the way the position partners with other departments.",
        overviewImage: "/images/us-staffing/it-proffessional.jpg", overviewImageAlt: "Colleagues discussing service work in an office",
        heroImage: "/images/us-staffing/it-staffing.jpg", heroImageAlt: "Professional working at a computer",
        roleDetails: ["Respond to customer inquiries across service channels.", "Record requests and coordinate issue resolution.", "Track orders, schedules, and operating information.", "Support fulfillment and cross-team coordination."],
        approachDesc: "We look at the service environment and operating rhythm so candidates can be considered against realistic expectations.",
        approachItems: [
          { title: "Understand the service model", desc: "Clarify channels, customer groups, schedules, and escalation paths.", icon: "tji-list" },
          { title: "Screen for service skills", desc: "Explore communication, systems use, and relevant customer experience.", icon: "tji-user" },
          { title: "Coordinate coverage", desc: "Confirm location, shifts, team handoffs, and start timing.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about customer service and operations hiring.",
        faqs: [
          { title: "Can you recruit for contact center positions?", desc: "Yes. We can recruit customer service and contact center talent based on the channels, schedule, and experience your team needs." },
          { title: "Can you help with operations support roles too?", desc: "Yes. Searches may include operations coordinators and order or fulfillment support roles, depending on the responsibilities." },
        ],
      }),
    ],
  },
  {
    id: "contract-temporary-staffing",
    name: "Contract & Temporary Staffing",
    title: "Contract & Temporary Staffing",
    metaTitle: "Contract & Temporary Staffing | Alcalix",
    metaDescription: "Flexible U.S. contract and temporary staffing for short-term needs, projects, and seasonal demand.",
    desc: "Add skilled capacity when workload changes, a project needs focused support, or your team needs coverage for a defined period.",
    image: "/images/us-staffing/it-staffing.jpg",
    overviewTitle: "Flexible staffing for changing workloads.",
    overview: "Workloads can shift with projects, leave coverage, seasonal peaks, and changing business priorities. Contract and temporary recruiting gives teams a way to consider additional talent for a defined period or scope.\n\nWe work with employers to clarify the assignment, expected duration, schedule, location, and skills required so candidates understand the opportunity before they are presented.",
    overviewImage: "/images/us-staffing/it-proffessional.jpg",
    overviewImageAlt: "Team planning work across a defined project",
    approachTitle: "Plan the assignment before sourcing.",
    approachDesc: "A clear scope helps align candidates and teams around the work, schedule, and expected duration.",
    approachItems: [
      { title: "Set scope and timing", desc: "Agree on responsibilities, expected duration, location, and schedule.", icon: "tji-list" },
      { title: "Source to the assignment", desc: "Review candidates for relevant experience and availability.", icon: "tji-user" },
      { title: "Coordinate the start", desc: "Align on interview steps, selection, and onboarding requirements.", icon: "tji-arrow-right" },
    ],
    faqIntro: "Questions about contract and temporary staffing.",
    faqs: [
      { title: "What kinds of temporary needs can you support?", desc: "We can discuss short-term coverage, project assignments, and seasonal or peak-period support across IT and non-IT roles." },
      { title: "What should we provide to start a search?", desc: "Share the role, expected duration, location, schedule, responsibilities, and any required experience or qualifications." },
    ],
    services: [
      buildService("short-term-staffing", "Short-Term Staffing", "Cover temporary absences, urgent workload, and time-bound needs with qualified professionals for short assignments.", ["Temporary coverage", "Interim team support", "Backlog reduction", "Short assignment staffing"], {
        overviewTitle: "Cover immediate work with a defined assignment.",
        overview: "Short-term staffing can help teams maintain coverage during an absence, respond to a temporary increase in work, or address a focused backlog. We help define the expected responsibilities and duration so the assignment is clear to both the hiring team and candidates.\n\nShare the schedule, location, experience requirements, and key handoffs to guide a practical search for temporary support.",
        overviewImage: "/images/us-staffing/it-staffing.jpg", overviewImageAlt: "IT professional working at a computer",
        heroImage: "/images/us-staffing/it-proffessional.jpg", heroImageAlt: "Colleagues collaborating on a time-sensitive assignment",
        roleDetails: ["Provide coverage for planned or unplanned absences.", "Help address a temporary increase in work volume.", "Support defined administrative or operational tasks.", "Contribute to a focused backlog or service need."],
        approachTitle: "Make a short assignment clear.",
        approachDesc: "Well-defined responsibilities and timing help everyone understand the temporary role.",
        approachItems: [
          { title: "Set the assignment", desc: "Describe the tasks, schedule, location, and anticipated end date.", icon: "tji-list" },
          { title: "Confirm readiness", desc: "Review availability and experience relevant to the short-term work.", icon: "tji-user" },
          { title: "Coordinate handoff", desc: "Plan onboarding and the transition back to the regular team.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about short-term hiring.",
        faqs: [
          { title: "How do we define a short-term staffing request?", desc: "Provide the tasks, schedule, location, expected duration, and the reason the team needs temporary coverage." },
          { title: "Can short-term staffing cover both IT and non-IT work?", desc: "Yes. The search can address technology or business operations roles based on the experience and timing required." },
        ],
      }),
      buildService("project-based-staffing", "Project-Based Staffing", "Build a team around a defined project scope, bringing in the skills needed for specific phases and deliverables.", ["Project coordinators", "Technical project talent", "Business operations support", "Milestone-based team planning"], {
        overviewTitle: "Bring the right skills to a defined project.",
        overview: "Project-based staffing can add skills for a defined initiative, phase, or delivery milestone. We help hiring teams describe the project context, responsibilities, collaboration model, and expected assignment period.\n\nThe search may focus on project coordination, technical delivery, business operations, or other capabilities needed for the work. The intended scope is agreed with your team before candidates are considered.",
        overviewImage: "/images/us-staffing/non-it.jpg", overviewImageAlt: "Operations professionals coordinating work",
        heroImage: "/images/us-staffing/blue-coller.jpg", heroImageAlt: "Skilled workers coordinating on a job site",
        roleDetails: ["Coordinate schedules, actions, and project documentation.", "Contribute specialized technical delivery capacity.", "Support business process or implementation work.", "Help teams prepare for project milestones and handoffs."],
        approachTitle: "Staff around the project scope.",
        approachDesc: "We align candidate experience with the stage, deliverables, and team structure you describe.",
        approachItems: [
          { title: "Describe the project", desc: "Share objectives, phase, timeline, and expected deliverables.", icon: "tji-list" },
          { title: "Identify capability gaps", desc: "Clarify skills and experience needed by the project team.", icon: "tji-user" },
          { title: "Align on milestones", desc: "Set expectations for schedule, collaboration, and handoffs.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about project-based staffing.",
        faqs: [
          { title: "Can project staffing support a specific phase only?", desc: "Yes. Share the phase, timeline, and responsibilities to shape the assignment around the work you need covered." },
          { title: "Which project roles can you recruit?", desc: "Depending on scope, searches may include coordinators, technical talent, and business operations professionals." },
        ],
      }),
      buildService("seasonal-peak-support", "Seasonal & Peak Support", "Prepare for seasonal demand and volume spikes with additional talent across customer, administrative, and operations roles.", ["Peak-period workforce planning", "Customer support coverage", "Order and operations support", "Seasonal administrative staffing"], {
        overviewTitle: "Prepare teams for periods of higher demand.",
        overview: "Seasonal activity and peak periods can put added pressure on customer service, administration, and operations teams. We help employers plan for the roles, schedules, locations, and approximate timing of additional coverage.\n\nEarly alignment on work volume, training, shift patterns, and team handoffs helps candidates understand the environment and helps managers prepare for a busy period.",
        overviewImage: "/images/us-staffing/blue-coller.jpg", overviewImageAlt: "Industrial workers working with equipment",
        heroImage: "/images/us-staffing/blue-coller-2.jpg", heroImageAlt: "Skilled workers coordinating on a job site",
        roleDetails: ["Respond to increased customer inquiry volumes.", "Support order processing and fulfillment workflows.", "Provide administrative help during busy cycles.", "Assist operations teams with schedule-based coverage."],
        approachTitle: "Plan coverage around the peak.",
        approachDesc: "We use timing, volume, and shift needs to frame the seasonal staffing request.",
        approachItems: [
          { title: "Forecast the period", desc: "Identify expected dates, locations, shifts, and work volume.", icon: "tji-list" },
          { title: "Define role readiness", desc: "Clarify experience, training, and systems candidates will need.", icon: "tji-user" },
          { title: "Prepare team handoffs", desc: "Align on onboarding, supervision, and coverage coordination.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about seasonal recruiting.",
        faqs: [
          { title: "When should we plan seasonal staffing?", desc: "Start with your expected peak dates and allow time to define roles, schedules, training, and selection steps." },
          { title: "Can seasonal roles include customer and operations support?", desc: "Yes. Searches can cover customer service, order and operations support, and administrative work based on your peak needs." },
        ],
      }),
    ],
  },
  {
    id: "direct-hire-permanent-placement",
    name: "Direct Hire & Permanent Placement",
    title: "Direct Hire & Permanent Placement",
    metaTitle: "Direct Hire & Permanent Placement | Alcalix",
    metaDescription: "Find and hire qualified professionals for permanent roles across U.S. technology and business teams.",
    desc: "Build lasting teams with recruiting support for full-time roles, leadership positions, and specialized searches across IT and non-IT functions.",
    image: "/images/us-staffing/it-proffessional.jpg",
    overviewTitle: "Recruit for the long-term needs of your team.",
    overview: "Permanent hiring is an opportunity to add skills, experience, and perspective that support your organization over time. We work with hiring teams to define the role, reporting relationships, required capabilities, location, and selection process.\n\nOur direct hire support can be tailored for full-time vacancies, leadership searches, and specialized positions where focused outreach and role clarity matter.",
    overviewImage: "/images/us-staffing/it-staffing.jpg",
    overviewImageAlt: "Hiring team discussing a permanent role",
    approachTitle: "A deliberate search from role brief to selection.",
    approachDesc: "We align on what the role requires and coordinate communication through the hiring process.",
    approachItems: [
      { title: "Align on success", desc: "Clarify responsibilities, experience, location, and decision criteria.", icon: "tji-list" },
      { title: "Reach qualified talent", desc: "Source and screen candidates against agreed role requirements.", icon: "tji-user" },
      { title: "Support the decision", desc: "Coordinate interviews and feedback as your team evaluates fit.", icon: "tji-arrow-right" },
    ],
    faqIntro: "Questions about direct hire recruiting.",
    faqs: [
      { title: "What is included in direct hire recruiting?", desc: "We discuss the position and help with candidate sourcing, screening, and interview coordination based on the agreed hiring process." },
      { title: "Can you recruit for both technical and business positions?", desc: "Yes. Direct hire searches can cover IT and non-IT roles, including leadership and specialized positions." },
    ],
    services: [
      buildService("full-time-hiring", "Full-Time Hiring", "Recruit qualified professionals for permanent positions that strengthen your teams and support long-term business needs.", ["Role definition and alignment", "Candidate sourcing and screening", "Interview coordination", "Offer and placement support"], {
        overviewTitle: "Add a full-time colleague for the long term.",
        overview: "Full-time hiring helps organizations add lasting capability across technology and business functions. We work with hiring managers to define the responsibilities, experience level, team context, and criteria that will guide the search.\n\nFrom role briefing and candidate outreach through screening and interview coordination, our support is shaped around your internal decision process and communication needs.",
        overviewImage: "/images/us-staffing/it-proffessional.jpg", overviewImageAlt: "Colleagues discussing a full-time role",
        heroImage: "/images/us-staffing/it-staffing.jpg", heroImageAlt: "IT professional working at a computer",
        roleDetails: ["Clarify responsibilities and the required experience.", "Source and screen potential candidates.", "Coordinate interviews and feedback steps.", "Support communication through selection and offer stages."],
        approachDesc: "We help keep the role definition, candidate criteria, and interview steps aligned through the search.",
        approachItems: [
          { title: "Set role criteria", desc: "Agree on must-have skills, relevant experience, and team expectations.", icon: "tji-list" },
          { title: "Build the candidate pool", desc: "Source and review talent against the profile your team approved.", icon: "tji-user" },
          { title: "Coordinate selection", desc: "Keep interviews, feedback, and next steps organized.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about full-time hiring.",
        faqs: [
          { title: "Can full-time hiring cover IT and non-IT roles?", desc: "Yes. The search can cover technology or business positions based on your role criteria." },
          { title: "How do you align candidates with our team?", desc: "We discuss the responsibilities, experience, work location, and hiring priorities with your team before screening candidates." },
        ],
      }),
      buildService("executive-leadership-search", "Executive & Leadership Search", "Conduct focused searches for leaders who can guide teams, shape priorities, and contribute to organizational growth.", ["Leadership role alignment", "Targeted candidate outreach", "Experience and values assessment", "Confidential search support"], {
        overviewTitle: "Find leaders for pivotal roles.",
        overview: "Leadership searches often involve broader responsibilities, a wider set of stakeholders, and a more deliberate evaluation process. We work with organizations to clarify the mandate, reporting relationships, experience, and leadership qualities important to the role.\n\nSearch details and communication can be handled with care where the position or candidate process requires discretion.",
        overviewImage: "/images/us-staffing/non-it.jpg", overviewImageAlt: "Professionals coordinating work at an industrial site",
        heroImage: "/images/us-staffing/it-proffessional.jpg", heroImageAlt: "Colleagues reviewing a plan together",
        roleDetails: ["Technology and engineering leadership.", "Operations and functional management.", "Business unit and department leadership.", "Senior specialist roles with organization-wide influence."],
        approachTitle: "A considered leadership search.",
        approachDesc: "We align with stakeholders on the role mandate and candidate evaluation before outreach begins.",
        approachItems: [
          { title: "Define the mandate", desc: "Clarify priorities, reporting relationships, and organizational context.", icon: "tji-list" },
          { title: "Conduct focused outreach", desc: "Approach candidates whose experience aligns with the agreed profile.", icon: "tji-user" },
          { title: "Coordinate evaluation", desc: "Support structured conversations and timely stakeholder feedback.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Questions about leadership searches.",
        faqs: [
          { title: "Can a leadership search be handled confidentially?", desc: "We can align communication and outreach steps with the discretion required for your search." },
          { title: "What information helps define the leadership role?", desc: "Share the mandate, reporting structure, key priorities, required experience, location, and stakeholders involved in selection." },
        ],
      }),
      buildService("specialized-hard-to-fill-roles", "Specialized & Hard-to-Fill Roles", "Reach experienced professionals for specialized positions that call for focused sourcing and careful qualification.", ["Niche skill identification", "Targeted market outreach", "Candidate qualification", "Hiring team coordination"], {
        overviewTitle: "Focus the search on a specific skill set.",
        overview: "Some positions require a combination of technical knowledge, industry context, certifications, or experience that is not captured by a broad job title. We work with hiring managers to unpack the work, essential skills, and acceptable adjacent experience.\n\nThat detail helps shape focused outreach and screening conversations, while keeping the candidate criteria grounded in what the role truly needs.",
        overviewImage: "/images/us-staffing/it-staffing.jpg", overviewImageAlt: "IT professional working at a computer",
        heroImage: "/images/us-staffing/it-proffessional.jpg", heroImageAlt: "Technology professionals reviewing technical work",
        roleDetails: ["Roles requiring a combination of uncommon skills.", "Positions with specific platform or domain experience.", "Jobs requiring relevant credentials or clearances, where applicable.", "Hard-to-fill specialist positions across IT and business teams."],
        approachTitle: "Make specialized requirements searchable.",
        approachDesc: "We help translate a complex role brief into clear must-haves and useful adjacent experience.",
        approachItems: [
          { title: "Separate essential skills", desc: "Identify which qualifications are required and which can be learned.", icon: "tji-list" },
          { title: "Target the right experience", desc: "Use role context to guide sourcing beyond a narrow job title.", icon: "tji-user" },
          { title: "Qualify with context", desc: "Review relevant projects, credentials, and work environments.", icon: "tji-arrow-right" },
        ],
        faqIntro: "Common questions about specialized searches.",
        faqs: [
          { title: "How should we define a hard-to-fill position?", desc: "Describe the work, essential qualifications, tools, industry context, location, and any flexibility in the profile." },
          { title: "Can you consider adjacent experience?", desc: "Yes. If your team is open to equivalent or transferable experience, include that in the agreed candidate criteria." },
        ],
      }),
    ],
  },
];

let staffingPageOrder = 0;
export const usStaffingCategories = rawUSStaffingCategories.map((category) => {
  const heroStyle = staffingPageOrder++ % 2 === 0 ? "service-editorial-clean" : "service-split";
  const whyUsItems = [0, 1].flatMap((itemIndex) =>
    category.services
      .map((service) => service.whyUsItems[itemIndex])
      .filter(Boolean)
  ).slice(0, 6);
  const faqs = [
    ...category.faqs,
    {
      title: `Which services are included in ${category.title}?`,
      desc: `This category includes ${category.services.map((service) => service.title).join(", ")}. We can help you focus on the role or combination of roles your team needs.`,
    },
    {
      title: `What details help define a ${category.title} search?`,
      desc: `Share the responsibilities, experience, location, and timeline for the positions. ${category.approachDesc}`,
    },
    {
      title: `How are candidates reviewed for ${category.title}?`,
      desc: `We align candidate conversations with the positions in this category and coordinate next steps with your team. ${category.approachDesc}`,
    },
  ];
  return {
    ...category,
    faqImage: category.faqImage || getStaffingFaqImage(category.image, category.overviewImage),
    heroStyle,
    whyUsItems,
    faqs,
    services: category.services.map((service) => ({
      ...service,
      heroStyle: staffingPageOrder++ % 2 === 0 ? "service-editorial-clean" : "service-split",
    })),
  };
});

