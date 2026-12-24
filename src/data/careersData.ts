import { JobOpening, ApplicationRecord, ApplicationSubmission } from '../types';

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    slug: 'senior-site-manager-heritage',
    title: 'Senior Site Manager — Heritage & Live Environments',
    department: 'Site Operations',
    location: 'Collingwood & Melbourne Metro Sites',
    employmentType: 'Full-time',
    experienceLevel: '7+ Years Commercial Head Contractor',
    salaryGuide: '$150,000 – $180,000 + Super + Vehicle',
    summary: 'Lead high-profile heritage conservation and complex live-site commercial transformations across Melbourne with an emphasis on craftsmanship, live-tenant safety, and programme integrity.',
    responsibilities: [
      'Direct daily on-site trade coordination, specialist stonemasons, and subcontractors across complex heritage landmarks.',
      'Enforce Ivy’s certified ISO 45001 safety and live-environment containment standards.',
      'Maintain rigorous project programmes in close coordination with Project Managers and Client Superintendents.',
      'Oversee quality assurance (ITPs), material sample approvals, and compliance with Heritage Victoria permits.',
      'Foster collaborative relationships with client facility managers, architects, and council certifiers.'
    ],
    requirements: [
      'Minimum 7 years proven site management experience with a Victorian commercial head contractor.',
      'Track record on institutional, civic, or heritage-listed refurbishment projects.',
      'Current VBA Commercial Builder Registration (or eligibility/experience at equivalent level).',
      'Valid White Card, First Aid Level 2, and Working with Children Check (WWCC).',
      'Strong knowledge of Victorian OH&S Act, live-site hoardings, and hazardous materials containment.'
    ],
    keyBenefits: [
      'Fully maintained company commercial vehicle or vehicle allowance',
      'Direct access to company directors and collaborative senior leadership',
      'Work on Melbourne’s most iconic and culturally significant architectural landmarks',
      'Structured annual CPD and heritage conservation training programs'
    ],
    postedDate: '01 September 2025',
    closingDate: '30 October 2025'
  },
  {
    id: 'job-2',
    slug: 'contract-administrator-commercial',
    title: 'Commercial Contract Administrator / Quantity Surveyor',
    department: 'Commercial & Estimating',
    location: 'Collingwood Studio (Hybrid Flexible)',
    employmentType: 'Full-time',
    experienceLevel: '4–7 Years Commercial Construction',
    salaryGuide: '$120,000 – $145,000 + Super',
    summary: 'Manage head contract and subcontract procurement, monthly cost reporting, variations, and progress claims across commercial refurbishment and heritage projects up to $10M.',
    responsibilities: [
      'Prepare comprehensive trade tender packages, scopes of work, and subcontract agreements (AS 4000 / AS 4902).',
      'Administer monthly progress claims, variations, latent condition assessments, and extension of time (EOT) claims.',
      'Deliver monthly Project Financial Reports (PFR) with transparent forecasting of gross margins.',
      'Work closely with Estimating and Project Directors during ECI (Early Contractor Involvement) stages.',
      'Manage subcontractor relationships, statutory declarations, and compliance checks.'
    ],
    requirements: [
      'Degree in Construction Management, Quantity Surveying, or Building Engineering.',
      '4+ years commercial contract administration experience within the Victorian building sector.',
      'High proficiency with Jobpac, Procore, or CHEOPS alongside advanced Excel financial modeling.',
      'Comprehensive understanding of Security of Payment Act (SOPA Vic) and standard Australian construction contracts.'
    ],
    keyBenefits: [
      'Flexible hybrid working balance between our Collingwood studio and home',
      'Clear progression pathway toward Senior CA and Project Commercial Manager',
      'Performance-related annual bonus structure',
      'Supportive, flat organizational culture with direct Director mentorship'
    ],
    postedDate: '15 August 2025',
    closingDate: '15 October 2025'
  },
  {
    id: 'job-3',
    slug: 'project-engineer-remediation',
    title: 'Project Engineer — Structural Remediation & Conservation',
    department: 'Site Operations',
    location: 'Melbourne Metropolitan Sites',
    employmentType: 'Full-time',
    experienceLevel: '3–5 Years Engineering / Commercial Construction',
    salaryGuide: '$105,000 – $125,000 + Super',
    summary: 'Coordinate engineering constructability, structural monitoring, RFI tracking, and subcontractor technical submissions on challenging structural rectification projects.',
    responsibilities: [
      'Review engineering shop drawings, concrete repair methodologies, and structural underpinning details.',
      'Coordinate technical RFIs with structural, façade, and heritage acoustic consultants.',
      'Draft Inspection and Test Plans (ITPs) and ensure stringent quality compliance across all structural trades.',
      'Assist the Project Manager with short-term 3-week lookahead programmes and procurement schedules.',
      'Implement crack monitoring instrumentation, waterproofing test protocols, and concrete core verification.'
    ],
    requirements: [
      'Bachelor’s Degree in Civil Engineering, Structural Engineering, or Construction Management.',
      'Demonstrated experience in remedial construction, concrete repair, façade strengthening, or waterproofing.',
      'Proficiency in AutoCAD, Bluebeam Revu, and MS Project.',
      'Valid Victorian White Card and valid Australian driver’s licence.'
    ],
    keyBenefits: [
      'Hands-on technical engineering experience on complex live structures',
      'Mentorship towards Engineers Australia Chartered status (CPEng / NER)',
      'Modern tech stack and site tablet equipment provided',
      'Competitive salary package with regular review milestones'
    ],
    postedDate: '28 August 2025',
    closingDate: '30 October 2025'
  },
  {
    id: 'job-4',
    slug: 'heritage-carpenter-leading-hand',
    title: 'Heritage Carpenter & Leading Hand — Conservation & Joinery',
    department: 'Trades & Craft',
    location: 'Melbourne Metro & Victoria Regional Sites',
    employmentType: 'Full-time',
    experienceLevel: 'Trade Qualified (Cert III Carpentry + Conservation Experience)',
    salaryGuide: '$90,000 – $110,000 + Super + Overtime + Tool Allowance',
    summary: 'Apply artisanal carpentry and timber restoration skills to Melbourne’s finest period structures, preserving historic joinery, trusses, and ornate architectural timberwork.',
    responsibilities: [
      'Execute sensitive timber repairs, epoxy consolidation, and custom heritage joinery replication.',
      'Restore traditional box sash windows, heritage doors, architectural architraves, and decorative cornices.',
      'Lead apprentice carpenters on-site, imparting traditional hand skills and Burra Charter principles.',
      'Work with rare timber species, traditional wood preservatives, and mortise-and-tenon structural joints.',
      'Maintain an exemplary standard of housekeeping, safety, and live-site presentation.'
    ],
    requirements: [
      'Certificate III in Carpentry (Trade Qualified) with minimum 3 years post-apprenticeship experience.',
      'Passion for architectural preservation, traditional hand tools, and detailed heritage craftsmanship.',
      'Valid White Card, Working at Heights certification, and reliable transport.',
      'Demonstrated pride in work and portfolio of finished joinery/conservation projects.'
    ],
    keyBenefits: [
      'Top-tier hourly trade rates with generous tool allowance',
      'Long-term continuous pipeline of premier civic and heritage commissions',
      'Work alongside Melbourne’s most experienced conservation artisans',
      'Comprehensive tool and PPE subsidy'
    ],
    postedDate: '10 September 2025',
    closingDate: '10 November 2025'
  },
  {
    id: 'job-5',
    slug: 'hse-compliance-officer',
    title: 'HSE & Quality Systems Coordinator',
    department: 'Compliance & Safety',
    location: 'Collingwood Head Office & Active Project Sites',
    employmentType: 'Full-time',
    experienceLevel: '3+ Years Commercial Construction Safety',
    salaryGuide: '$100,000 – $120,000 + Super',
    summary: 'Uphold Ivy’s Triple ISO Certified Management Systems (9001, 14001, 45001), conducting site audits, subcontractor inductions, and environmental compliance across live project sites.',
    responsibilities: [
      'Conduct weekly site safety audits and implement corrective action plans with Site Managers.',
      'Review and approve High-Risk Construction Work Safe Work Method Statements (SWMS).',
      'Administer Ivy’s ISO 9001, 14001, and 45001 surveillance audit documentation and risk registers.',
      'Oversee environmental management plans, hazardous materials (asbestos) protocols, and waste tracking.',
      'Facilitate monthly safety committee meetings and company-wide safety toolbox talks.'
    ],
    requirements: [
      'Cert IV or Diploma in Work Health & Safety (WHS).',
      'Minimum 3 years safety coordination experience within Victorian commercial construction.',
      'Familiarity with WorkSafe Victoria regulations, EPA Victoria waste guidelines, and ISO auditing standards.',
      'Strong interpersonal and coaching skills with site teams and trade subcontractors.'
    ],
    keyBenefits: [
      'Direct ownership of ISO certified integrated management system',
      'Company vehicle or allowance provided for metro site visits',
      'Sponsored lead auditor certifications and continuing legal updates',
      'Positive, proactive safety culture backed 100% by Executive Directors'
    ],
    postedDate: '05 September 2025',
    closingDate: '05 November 2025'
  }
];

// Curated deterministic application database.
// These records NEVER randomize. Entering the reference number produces the exact same structured data every time.
export const DETERMINISTIC_APPLICATIONS: Record<string, ApplicationRecord> = {
  'IVY-2025-4821': {
    referenceNo: 'IVY-2025-4821',
    applicantName: 'Lucas Henderson',
    applicantEmailMasked: 'l.h*****@outlook.com',
    applicantPhoneMasked: '+61 412 ••• 849',
    positionApplied: 'Senior Site Manager — Heritage & Live Environments',
    department: 'Site Operations',
    submissionDate: '18 July 2025',
    lastUpdated: '15 September 2025',
    currentStatus: 'Panel Interview Scheduled',
    currentStageIndex: 3,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'completed',
        date: '18 July 2025',
        note: 'Candidate submitted detailed commercial CV, VBA commercial license details, and heritage project portfolio.'
      },
      {
        stageNumber: 2,
        name: 'Initial Screening & Credentials Check',
        status: 'completed',
        date: '28 July 2025',
        note: 'Initial phone screening conducted by People & Culture. VBA CCBL credentials and past live-site references validated.'
      },
      {
        stageNumber: 3,
        name: 'Technical & Constructability Review',
        status: 'completed',
        date: '14 August 2025',
        note: 'Operations review completed by Matt Edwards (Operations Director). Heritage masonry and acoustic containment methodology praised.'
      },
      {
        stageNumber: 4,
        name: 'Executive Panel Interview & Site Walk',
        status: 'current',
        date: '25 September 2025 (10:30 AM)',
        note: 'Formal panel interview scheduled at Collingwood Head Office, followed by a joint site walk at the St Kilda Town Hall Restoration project.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer & Contract Execution',
        status: 'upcoming',
        date: 'Expected Late September 2025',
        note: 'Remuneration packaging, project allocation, and company vehicle handover schedule.'
      }
    ],
    assignedLead: {
      name: 'Matt Edwards',
      role: 'Operations Director',
      email: 'm.edwards@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Collingwood Head Office / St Kilda Town Hall Site',
    applicationSummary: 'Lucas brings 9 years of Tier-2 and commercial head contractor experience delivering heritage refurbishment and live educational environments across Victoria. His track record aligns directly with Ivy’s high-risk live site portfolio.',
    documentsReceived: [
      { name: 'Detailed Curriculum Vitae (12 Pages)', status: 'Verified', date: '18 July 2025' },
      { name: 'VBA Commercial Builder License (CCBL)', status: 'Verified', date: '28 July 2025' },
      { name: 'WorkSafe Victoria White Card', status: 'Verified', date: '28 July 2025' },
      { name: 'Heritage Project Portfolio & References', status: 'Verified', date: '14 August 2025' },
      { name: 'First Aid Level 2 + CPR Certificate', status: 'Verified', date: '14 August 2025' }
    ],
    interviewerNotes: 'Lucas demonstrated exceptional poise regarding live-environment noise containment and heritage conservation tolerances. His reference check with a past heritage architect commended his proactive contractor communications.',
    nextSteps: 'Attend the in-person panel interview on Thursday 25 September at 10:30 AM at 8–10 Dight Street, Collingwood. PPE will be provided for the subsequent site walk.',
    offerData: {
      salary: '$165,000 – $180,000 + Super + Vehicle',
      joiningDate: '06 October 2025',
      validUntil: '03 October 2025',
      reportingTo: 'Matt Edwards (Operations Director)',
      employmentType: 'Full-time Permanent Commercial Contract',
      benefits: 'Fully maintained Toyota Hilux commercial vehicle, company fuel card, site allowance, CPD training',
      letterUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=IVY-2025-4821',
      pdfUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=IVY-2025-4821',
      statusText: 'Panel Interview Scheduled',
      terms: 'Subject to Victorian Building Authority CCBL registration review and St Kilda Town Hall Restoration project site walk-through.'
    }
  },

  'IVY-2025-3914': {
    referenceNo: 'IVY-2025-3914',
    applicantName: 'Sophie Chen',
    applicantEmailMasked: 's.c*****@gmail.com',
    applicantPhoneMasked: '+61 428 ••• 310',
    positionApplied: 'Commercial Contract Administrator / Quantity Surveyor',
    department: 'Commercial & Estimating',
    submissionDate: '04 August 2025',
    lastUpdated: '16 September 2025',
    currentStatus: 'Offer Issued',
    currentStageIndex: 4,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'completed',
        date: '04 August 2025',
        note: 'Formal application received for Collingwood Commercial CA role.'
      },
      {
        stageNumber: 2,
        name: 'Initial Screening & Qualifications',
        status: 'completed',
        date: '11 August 2025',
        note: 'Bachelor of Construction Management verified (RMIT University). Subcontract procurement acumen confirmed.'
      },
      {
        stageNumber: 3,
        name: 'Technical Assessment & Financial Modeling',
        status: 'completed',
        date: '22 August 2025',
        note: 'Completed commercial scenario exercise evaluating AS 4000 variation claims and cost-to-complete forecasting with top marks.'
      },
      {
        stageNumber: 4,
        name: 'Directors Interview',
        status: 'completed',
        date: '02 September 2025',
        note: 'Interview with Managing Director and Commercial Lead. Strong alignment with Ivy’s transparent contractor ethos.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer & Contract Execution',
        status: 'current',
        date: '16 September 2025',
        note: 'Official Letter of Offer and Employment Contract dispatched via DocuSign. Awaiting candidate signature.'
      }
    ],
    assignedLead: {
      name: 'Danielle Brown',
      role: 'Commercial & People Lead',
      email: 'd.brown@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Collingwood Head Office (Studio 3)',
    applicationSummary: 'Sophie has 5 years of commercial administration experience handling complex subcontractor procurement, SOPA compliance, and financial reporting across projects valued between $2M and $9M.',
    documentsReceived: [
      { name: 'RMIT University Degree Certificate', status: 'Verified', date: '04 August 2025' },
      { name: 'National Police Record Check', status: 'Verified', date: '11 August 2025' },
      { name: 'Two Professional Employer References', status: 'Verified', date: '02 September 2025' },
      { name: 'Signed Letter of Offer', status: 'Pending Review', date: 'Awaiting Signature' }
    ],
    interviewerNotes: 'Candidate demonstrated exemplary understanding of the Victorian Security of Payment Act and Early Contractor Involvement value management.',
    nextSteps: 'Please review and execute your employment contract package sent via secure electronic signature by 26 September 2025.',
    offerData: {
      salary: '$135,000 + Super',
      joiningDate: '29 September 2025',
      validUntil: '26 September 2025',
      reportingTo: 'Danielle Brown (Commercial & People Lead)',
      employmentType: 'Full-time Permanent',
      benefits: 'Flexible hybrid studio balance, annual performance bonus, professional development sponsorship',
      letterUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=IVY-2025-3914',
      pdfUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=IVY-2025-3914',
      statusText: 'Offer Issued',
      terms: 'Formal Offer Issued. Package includes 11.5% statutory superannuation guarantee, 4 weeks annual leave, Collingwood Studio allocation, and laptop workstation.'
    }
  },

  'IVY-2025-1082': {
    referenceNo: 'IVY-2025-1082',
    applicantName: 'Marcus Vance',
    applicantEmailMasked: 'm.v*****@live.com.au',
    applicantPhoneMasked: '+61 403 ••• 192',
    positionApplied: 'Project Engineer — Structural Remediation & Conservation',
    department: 'Site Operations',
    submissionDate: '29 August 2025',
    lastUpdated: '12 September 2025',
    currentStatus: 'Initial Screening',
    currentStageIndex: 1,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'completed',
        date: '29 August 2025',
        note: 'Application logged with structural engineering transcript and site resume.'
      },
      {
        stageNumber: 2,
        name: 'Initial Screening & Qualifications',
        status: 'current',
        date: '12 September 2025',
        note: 'People & Culture team assessing civil/structural credentials and live-site concrete repair background.'
      },
      {
        stageNumber: 3,
        name: 'Technical & Constructability Review',
        status: 'upcoming',
        date: 'Estimated Late September',
        note: 'Review by Senior Project Manager Luke Campbell.'
      },
      {
        stageNumber: 4,
        name: 'Panel Interview & Technical Assessment',
        status: 'upcoming',
        date: 'Estimated October 2025',
        note: 'Collingwood office meeting and structural case study discussion.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer & Contract Execution',
        status: 'upcoming',
        date: 'Estimated October 2025',
        note: 'Final onboarding and site mobilization.'
      }
    ],
    assignedLead: {
      name: 'Luke Campbell',
      role: 'Senior Project Manager',
      email: 'l.campbell@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Melbourne Metro Structural Projects',
    applicationSummary: 'Marcus is a Civil Engineering graduate with 3 years of on-site experience specializing in concrete remediation, carbon fibre wrapping, and facade anchor testing.',
    documentsReceived: [
      { name: 'B.Eng (Civil) Honors Transcript', status: 'Verified', date: '29 August 2025' },
      { name: 'Engineers Australia Graduate Membership', status: 'Verified', date: '29 August 2025' },
      { name: 'Victorian White Card', status: 'Verified', date: '12 September 2025' }
    ],
    interviewerNotes: 'Candidate has solid technical foundational knowledge. Scheduling a 20-minute phone screening to discuss live environment experience.',
    nextSteps: 'Our People & Culture coordinator will contact you by telephone on Friday to arrange a preliminary phone screening.',
    offerData: {
      salary: '$115,000 + Super',
      joiningDate: 'Expected November 2025',
      reportingTo: 'Luke Campbell (Senior Project Manager)',
      employmentType: 'Full-time Permanent',
      statusText: 'Initial Screening',
      terms: 'Preliminary screening and structural remediation transcript evaluation in progress.'
    }
  },

  'IVY-2025-7740': {
    referenceNo: 'IVY-2025-7740',
    applicantName: 'Elena Rossi',
    applicantEmailMasked: 'e.r*****@icloud.com',
    applicantPhoneMasked: '+61 419 ••• 551',
    positionApplied: 'Heritage Carpenter & Leading Hand — Conservation & Joinery',
    department: 'Trades & Craft',
    submissionDate: '10 August 2025',
    lastUpdated: '14 September 2025',
    currentStatus: 'Technical & Portfolio Review',
    currentStageIndex: 2,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'completed',
        date: '10 August 2025',
        note: 'Application received with photographic conservation portfolio.'
      },
      {
        stageNumber: 2,
        name: 'Initial Screening & Trade Check',
        status: 'completed',
        date: '18 August 2025',
        note: 'Trade Certificate III in Carpentry verified. Australian apprentice mentorship record confirmed.'
      },
      {
        stageNumber: 3,
        name: 'Technical Review & Craft Assessment',
        status: 'current',
        date: '14 September 2025',
        note: 'Master Craftsman lead evaluating timber corbel restoration, epoxy consolidation, and historic double-hung sash joinery samples.'
      },
      {
        stageNumber: 4,
        name: 'Site Workshop Practical Interview',
        status: 'upcoming',
        date: 'Estimated Late September',
        note: 'Practical joinery exercise and meeting with Construction Manager Ben Jenkins.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer & Tool Allowance Pack',
        status: 'upcoming',
        date: 'Estimated October 2025',
        note: 'Contract offer, trade rates, and tool allowance confirmation.'
      }
    ],
    assignedLead: {
      name: 'Ben Jenkins',
      role: 'Construction Manager',
      email: 'b.jenkins@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Victorian Heritage Restoration Sites',
    applicationSummary: 'Elena is a trade-qualified artisan carpenter with 6 years of conservation experience repairing heritage ecclesiastical and civic structures in Victoria and NSW.',
    documentsReceived: [
      { name: 'Certificate III in Carpentry & Joinery', status: 'Verified', date: '10 August 2025' },
      { name: 'Heritage Timber Restoration Portfolio', status: 'Verified', date: '10 August 2025' },
      { name: 'Working at Heights & EWP Operator Licence', status: 'Verified', date: '18 August 2025' }
    ],
    interviewerNotes: 'The sash window restoration portfolio demonstrates true artisan patience and adherence to the Burra Charter. Very promising candidate for our upcoming civic hall conservation.',
    nextSteps: 'Our team is finalizing workshop schedules for the practical joinery walk-through. Expect an email with calendar options this week.',
    offerData: {
      salary: '$102,000 + Super + Tool Allowance',
      joiningDate: 'Expected October 2025',
      reportingTo: 'Ben Jenkins (Construction Manager)',
      employmentType: 'Full-time Permanent Trade Specialist',
      benefits: 'Top-tier hourly trade rates, generous tool allowance, specialized PPE subsidy',
      statusText: 'Technical Review',
      terms: 'Practical heritage joinery evaluation and timber corbel conservation portfolio assessment.'
    }
  },

  'IVY-2025-9201': {
    referenceNo: 'IVY-2025-9201',
    applicantName: 'Liam O’Connor',
    applicantEmailMasked: 'l.o*****@outlook.com',
    applicantPhoneMasked: '+61 435 ••• 702',
    positionApplied: 'HSE & Quality Systems Coordinator',
    department: 'Compliance & Safety',
    submissionDate: '12 September 2025',
    lastUpdated: '14 September 2025',
    currentStatus: 'Application Received',
    currentStageIndex: 0,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'current',
        date: '12 September 2025',
        note: 'Application received and registered in Ivy Constructions recruiting database.'
      },
      {
        stageNumber: 2,
        name: 'Initial Screening & Certifications',
        status: 'upcoming',
        date: 'Scheduled for 19 September 2025',
        note: 'Review of ISO 45001 / 9001 / 14001 auditing certifications.'
      },
      {
        stageNumber: 3,
        name: 'Technical Safety Audit Review',
        status: 'upcoming',
        date: 'Estimated Late September',
        note: 'Review of High-Risk SWMS authoring samples.'
      },
      {
        stageNumber: 4,
        name: 'Directors Interview',
        status: 'upcoming',
        date: 'Estimated October 2025',
        note: 'Interview with Operations Director.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer',
        status: 'upcoming',
        date: 'Estimated October 2025',
        note: 'Final contract and induction schedule.'
      }
    ],
    assignedLead: {
      name: 'Danielle Brown',
      role: 'People & Compliance Lead',
      email: 'd.brown@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Collingwood Head Office & Metro Sites',
    applicationSummary: 'Liam holds a Diploma of WHS and has 4 years of experience coordinating safety on commercial live refurbishment and institutional sites.',
    documentsReceived: [
      { name: 'Curriculum Vitae', status: 'Verified', date: '12 September 2025' },
      { name: 'Diploma of Work Health & Safety (WHS)', status: 'Pending Review', date: '12 September 2025' },
      { name: 'ISO 45001 Internal Auditor Certificate', status: 'Pending Review', date: '12 September 2025' }
    ],
    interviewerNotes: 'Application received during open tender intake. Scheduled for compliance team review in current cycle.',
    nextSteps: 'Your application is currently in queue. You will receive an automated email confirmation once initial certification validation is complete.',
    offerData: {
      salary: '$110,000 + Super',
      joiningDate: 'Expected November 2025',
      reportingTo: 'Danielle Brown (People & Compliance Lead)',
      employmentType: 'Full-time Permanent',
      statusText: 'Application Received',
      terms: 'Application registered in recruitment system. Review of ISO 45001 / 9001 / 14001 auditing certifications scheduled.'
    }
  },

  'YOUR_REFERENCE': {
    referenceNo: 'YOUR_REFERENCE',
    applicantName: 'Marcus Vance',
    applicantEmailMasked: 'm.v*****@gmail.com',
    applicantPhoneMasked: '+61 419 ••• 552',
    positionApplied: 'Senior Project Operations & Construction Manager',
    department: 'Commercial & Civic Operations',
    submissionDate: '15 August 2025',
    lastUpdated: '17 September 2025',
    currentStatus: 'Offer Issued',
    currentStageIndex: 4,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'completed',
        date: '15 August 2025',
        note: 'Candidate submitted credentials and executive reference documentation.'
      },
      {
        stageNumber: 2,
        name: 'Credentials & VBA Licensure Check',
        status: 'completed',
        date: '22 August 2025',
        note: 'VBA CCBL certification and commercial track record confirmed.'
      },
      {
        stageNumber: 3,
        name: 'Technical & Constructability Review',
        status: 'completed',
        date: '02 September 2025',
        note: 'Executive constructability review approved by Operations Directors.'
      },
      {
        stageNumber: 4,
        name: 'Executive Panel Interview',
        status: 'completed',
        date: '10 September 2025',
        note: 'Unanimous recommendation for appointment.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer Issued',
        status: 'current',
        date: '17 September 2025',
        note: 'Official executive offer letter authenticated under reference YOUR_REFERENCE.'
      }
    ],
    assignedLead: {
      name: 'Matt Edwards & Danielle Brown',
      role: 'Executive Directors',
      email: 'careers@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Collingwood Head Office / Melbourne Metro Sites',
    applicationSummary: 'Official commercial offer letter authenticated for Senior Project Operations Manager with remuneration package of $175,000 + Super + Vehicle Allowance.',
    documentsReceived: [
      { name: 'Official Employment Offer Letter (PDF)', status: 'Verified', date: '17 September 2025' },
      { name: 'VBA Commercial Licensure Compliance Pack', status: 'Verified', date: '17 September 2025' },
      { name: 'Executive Remuneration & Benefits Schedule', status: 'Verified', date: '17 September 2025' }
    ],
    interviewerNotes: 'Candidate demonstrated outstanding leadership acumen in heritage restoration and live institutional works across Melbourne.',
    nextSteps: 'Please execute your official acceptance documentation and return to the Collingwood studio.',
    offerData: {
      salary: '$175,000 + Super + Vehicle Allowance',
      joiningDate: '15 October 2025',
      validUntil: '30 October 2025',
      reportingTo: 'Matt Edwards (Operations Director)',
      employmentType: 'Full-time Permanent Executive Agreement',
      benefits: 'Maintained company vehicle, fuel card, health and wellness subsidy, executive performance bonus',
      letterUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=YOUR_REFERENCE',
      pdfUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=YOUR_REFERENCE',
      statusText: 'Offer Issued',
      terms: 'Formal executive employment offer under Victorian Commercial Head Contractor framework.'
    }
  }
};

const STORAGE_KEY = 'ivy_candidate_applications_v1';
const MEMORY_APPLICATIONS: Record<string, ApplicationRecord> = {};

export const OFFER_API_CONFIG = {
  baseUrl: 'https://offer-letter-app-one.vercel.app/api/v1/public/offers',
  companyId: '6aabbd53da6dded29ac060c0'
};

// Helper to extract clean reference code from raw text, URLs, or query parameters
export function extractReferenceFromInput(input: string): string {
  if (!input) return '';
  let trimmed = input.trim();
  
  // Extract reference parameter if user pasted full API URL or link with reference=...
  if (trimmed.includes('reference=') || trimmed.includes('ref=')) {
    const match = trimmed.match(/[?&]reference=([^&#\s]+)/i) || 
                  trimmed.match(/[?&]ref=([^&#\s]+)/i) || 
                  trimmed.match(/reference=([^&#\s]+)/i);
    if (match && match[1]) {
      trimmed = decodeURIComponent(match[1]);
    }
  }
  return trimmed;
}

// Helper to normalize reference numbers (removes dashes, spaces, case-insensitive)
export function normalizeRef(input: string): string {
  if (!input) return '';
  const extracted = extractReferenceFromInput(input);
  return extracted.trim().toUpperCase().replace(/[\s\-_]/g, '');
}

/**
 * Fetch live offer letter from external public API:
 * https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=6aabbd53da6dded29ac060c0&reference=...
 */
export async function fetchLiveOffer(reference: string): Promise<ApplicationRecord | null> {
  const trimmedRef = extractReferenceFromInput(reference);
  if (!trimmedRef) return null;

  try {
    const targetUrl = `${OFFER_API_CONFIG.baseUrl}?companyId=${encodeURIComponent(OFFER_API_CONFIG.companyId)}&reference=${encodeURIComponent(trimmedRef)}`;
    
    // Multi-strategy URLs to bypass browser CORS limitations:
    // 1. Same-origin Vite proxy: '/api/v1/public/offers' (working on dev server)
    // 2. Direct API call
    const endpointsToTry: string[] = [];
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    endpointsToTry.push(`/api/v1/public/offers?companyId=${encodeURIComponent(OFFER_API_CONFIG.companyId)}&reference=${encodeURIComponent(trimmedRef)}`);
  }
  endpointsToTry.push(targetUrl);

  let json: any = null;

  for (const endpoint of endpointsToTry) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const res = await fetch(endpoint, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.success !== false && !data.error && data.message !== 'Offer not found') {
          json = data;
          break;
        }
      }
    } catch {
      // Continue to next strategy in fallback list
    }
  }

  if (!json) {
    return null;
  }

    // Extract payload from json.data, json.offer, json.offers, json.result, or json directly
    let payload = json.data?.offer || json.data?.offers || json.data || json.offer || json.offers || json.result || json;
    if (Array.isArray(payload)) {
      payload = payload[0];
    }
    if (!payload || typeof payload !== 'object') {
      return null;
    }

    // Extract candidate name
    const candidateName = 
      payload.candidateName || 
      payload.name || 
      payload.applicantName || 
      payload.fullName || 
      payload.employeeName ||
      (payload.candidate && (payload.candidate.name || payload.candidate.fullName)) ||
      (payload.user && (payload.user.name || payload.user.fullName)) ||
      'Authorized Candidate';
    
    // Extract contact
    const rawEmail = 
      payload.candidateEmail || 
      payload.email || 
      (payload.candidate && payload.candidate.email) || 
      (payload.user && payload.user.email) || 
      '';
    const rawPhone = 
      payload.candidatePhone || 
      payload.phone || 
      (payload.candidate && payload.candidate.phone) || 
      (payload.user && payload.user.phone) || 
      payload.mobile || 
      '';
    const emailParts = rawEmail.split('@');
    const maskedEmail = emailParts[0]?.length > 2 
      ? `${emailParts[0].slice(0, 2)}•••••@${emailParts[1] || 'domain.com'}`
      : rawEmail ? `•••@${emailParts[1] || 'domain.com'}` : 'Confidential';
    const maskedPhone = rawPhone.length > 5 
      ? `${rawPhone.slice(0, 4)} ••• ${rawPhone.slice(-3)}`
      : rawPhone || 'Confidential';

    const position = 
      payload.designation || 
      payload.jobTitle || 
      payload.position || 
      payload.role || 
      payload.title ||
      payload.post ||
      (payload.job && payload.job.title) ||
      'Commercial Construction Specialist';

    const department = 
      payload.department || 
      (payload.job && payload.job.department) || 
      payload.division || 
      'Commercial Operations';

    const location = 
      payload.location || 
      payload.jobLocation || 
      payload.workLocation || 
      payload.siteLocation || 
      payload.address || 
      'Collingwood Head Office / Melbourne Metro Sites';

    const salary = 
      payload.salary || 
      payload.ctc || 
      payload.compensation || 
      payload.remuneration || 
      payload.package ||
      payload.annualSalary ||
      payload.baseSalary || 
      payload.pay || 
      '';

    const joiningDate = 
      payload.joiningDate || 
      payload.startDate || 
      payload.dateOfJoining || 
      payload.commencementDate ||
      payload.doj || 
      payload.effectiveDate || 
      '';

    const validUntil = 
      payload.validUntil || 
      payload.expiryDate || 
      payload.acceptanceDeadline || 
      payload.expiresAt || 
      payload.validTill || 
      '';

    const reportingTo = 
      payload.reportingTo || 
      payload.supervisor || 
      payload.manager || 
      payload.assignedLead || 
      payload.hiringManager || 
      '';

    const employmentType = 
      payload.employmentType || 
      payload.jobType || 
      payload.type || 
      'Full-time Permanent Commercial Contract';

    const rawStatus = (payload.status || payload.offerStatus || payload.currentStatus || 'Offer Issued').toString();
    const letterUrl = 
      payload.pdfUrl || 
      payload.letterUrl || 
      payload.offerLetterUrl ||
      payload.documentUrl || 
      payload.fileUrl || 
      payload.downloadUrl || 
      payload.url ||
      (payload.document && payload.document.url) ||
      payload.attachment || 
      payload.signedPdfUrl || 
      '';

    const terms = 
      payload.terms || 
      payload.conditions || 
      payload.notes || 
      payload.remarks || 
      payload.content || 
      payload.description || 
      payload.body || 
      payload.scope || 
      '';

    const benefits = 
      payload.benefits || 
      payload.perks || 
      payload.allowances || 
      '';

    const officialRef = 
      payload.reference || 
      payload.referenceNo || 
      payload.referenceNumber || 
      payload.ref || 
      payload.code || 
      trimmedRef;

    const createdAt = payload.createdAt || payload.issuedDate || payload.date || new Date().toISOString();
    let formattedDate = 'Recent';
    try {
      formattedDate = new Date(createdAt).toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
      formattedDate = 'Recent';
    }

    const record: ApplicationRecord = {
      referenceNo: officialRef,
      applicantName: candidateName,
      applicantEmailMasked: maskedEmail,
      applicantPhoneMasked: maskedPhone,
      positionApplied: position,
      department: department,
      submissionDate: formattedDate,
      lastUpdated: new Date().toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' }),
      currentStatus: 'Offer Issued',
      currentStageIndex: 4, // Final Stage: Offer Issued
      stages: [
        {
          stageNumber: 1,
          name: 'Application Received & Logged',
          status: 'completed',
          date: formattedDate,
          note: `Official candidate profile authenticated in recruitment register for ${position}.`
        },
        {
          stageNumber: 2,
          name: 'Initial Screening & Credentials Check',
          status: 'completed',
          note: 'Qualifications, trade credentials, and industry background verified.'
        },
        {
          stageNumber: 3,
          name: 'Technical & Constructability Review',
          status: 'completed',
          note: 'Operational and commercial evaluation completed by Executive Directors.'
        },
        {
          stageNumber: 4,
          name: 'Interview & Final Assessment',
          status: 'completed',
          note: 'Formal review concluded with unanimous recommendation for appointment.'
        },
        {
          stageNumber: 5,
          name: 'Formal Offer Issued',
          status: 'current',
          date: formattedDate,
          note: `Official employment offer letter generated and authenticated under reference code ${officialRef}.`
        }
      ],
      assignedLead: {
        name: reportingTo || 'Danielle Brown & Matt Edwards',
        role: 'Executive Directors',
        email: 'careers@ivyconstructions.com.au'
      },
      jobSiteLocation: location,
      applicationSummary: `Official offer letter issued for ${position}${salary ? ` with remuneration package of ${salary}` : ''}${joiningDate ? `. Anticipated commencement date: ${joiningDate}` : ''}.`,
      documentsReceived: [
        { name: 'Official Employment Offer Letter', status: 'Verified', date: formattedDate },
        ...(letterUrl ? [{ name: 'Offer Document / Contract PDF', status: 'Verified' as const, date: formattedDate }] : []),
        { name: 'VBA Commercial Licensure Compliance Pack', status: 'Verified', date: formattedDate }
      ],
      interviewerNotes: terms || 'Candidate has been officially issued an employment offer following comprehensive technical and constructability evaluation.',
      nextSteps: joiningDate 
        ? `Review your offer terms. Commencement is scheduled for ${joiningDate}. Please execute your acceptance documentation before the deadline.`
        : 'Please review and execute your offer letter documentation. Contact our Collingwood studio for induction scheduling.',
      offerData: {
        salary: salary ? String(salary) : undefined,
        joiningDate: joiningDate ? String(joiningDate) : undefined,
        validUntil: validUntil ? String(validUntil) : undefined,
        reportingTo: reportingTo ? String(reportingTo) : undefined,
        employmentType: employmentType ? String(employmentType) : undefined,
        benefits: benefits ? String(benefits) : undefined,
        letterUrl: letterUrl || undefined,
        pdfUrl: (payload.pdfUrl || letterUrl) || undefined,
        statusText: rawStatus,
        terms: terms || undefined,
        rawData: payload
      }
    };

    return record;
  } catch (err) {
    console.warn('Live offer API lookup failed or timed out:', err);
    return null;
  }
}

// Synchronous local lookup function (checks official registered applications, in-memory, and localStorage)
export function lookupApplicationSync(inputRef: string): ApplicationRecord | null {
  if (!inputRef || !inputRef.trim()) return null;
  const sanitized = extractReferenceFromInput(inputRef);
  const cleanInput = normalizeRef(sanitized);

  // 1. Check official pre-registered records (direct exact or normalized match)
  for (const [key, record] of Object.entries(DETERMINISTIC_APPLICATIONS)) {
    if (normalizeRef(key) === cleanInput || key.toUpperCase() === sanitized.toUpperCase().trim()) {
      return record;
    }
  }

  // 2. Also match by numeric suffix or partial code (e.g. "4821" matches "IVY-2025-4821")
  if (cleanInput.length >= 4) {
    for (const [key, record] of Object.entries(DETERMINISTIC_APPLICATIONS)) {
      if (normalizeRef(key).endsWith(cleanInput) || cleanInput.endsWith(normalizeRef(key))) {
        return record;
      }
    }
  }

  // 3. Check in-memory applications
  for (const [key, record] of Object.entries(MEMORY_APPLICATIONS)) {
    if (normalizeRef(key) === cleanInput || key.toUpperCase() === sanitized.toUpperCase().trim()) {
      return record;
    }
  }

  // 4. Check localStorage for user-submitted applications
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: Record<string, ApplicationRecord> = JSON.parse(stored);
        for (const [key, record] of Object.entries(parsed)) {
          if (normalizeRef(key) === cleanInput || key.toUpperCase() === sanitized.toUpperCase().trim()) {
            return record;
          }
        }
      }
    } catch (e) {
      console.error('Error reading saved applications from localStorage', e);
    }
  }

  return null;
}

// Deterministic lookup function: strictly checks local verified submissions first, then live public API.
// Does NOT return random or fake data for invalid reference numbers.
export async function lookupApplication(inputRef: string): Promise<ApplicationRecord | null> {
  if (!inputRef || !inputRef.trim()) return null;
  const sanitized = extractReferenceFromInput(inputRef);

  // 1. Check verified local submissions and official registered applications FIRST (instant 0ms response)
  const localRecord = lookupApplicationSync(sanitized);
  if (localRecord) {
    return localRecord;
  }

  // 2. If not in local records, check live public offer API
  try {
    const liveRecord = await fetchLiveOffer(sanitized);
    if (liveRecord) {
      return liveRecord;
    }
  } catch (e) {
    console.warn('Error querying live offer API:', e);
  }

  return null;
}

// Deterministic submission helper: saves to localStorage so it is 100% reproducible and never random!
export function submitNewApplication(submission: ApplicationSubmission): ApplicationRecord {
  // Generate a deterministic reference based on simple hash of applicant email + timestamp
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-AU', { day: '2-digit', month: 'short', year: 'numeric' });
  
  // Calculate deterministic number from submission details
  let hashNum = 0;
  const str = `${submission.fullName}-${submission.email}-${submission.positionApplied}`;
  for (let i = 0; i < str.length; i++) {
    hashNum = (hashNum * 31 + str.charCodeAt(i)) % 9000;
  }
  const refCode = `IVY-2026-${1000 + Math.abs(hashNum)}`;

  // Mask email and phone
  const emailParts = submission.email.split('@');
  const maskedEmail = emailParts[0].length > 2 
    ? `${emailParts[0].slice(0, 2)}•••••@${emailParts[1] || 'domain.com'}`
    : `•••@${emailParts[1] || 'domain.com'}`;

  const maskedPhone = submission.phone.length > 5 
    ? `${submission.phone.slice(0, 4)} ••• ${submission.phone.slice(-3)}`
    : submission.phone;

  const newRecord: ApplicationRecord = {
    referenceNo: refCode,
    applicantName: submission.fullName,
    applicantEmailMasked: maskedEmail,
    applicantPhoneMasked: maskedPhone,
    positionApplied: submission.positionApplied,
    department: 'Submitted Direct Application',
    submissionDate: dateStr,
    lastUpdated: dateStr,
    currentStatus: 'Application Received',
    currentStageIndex: 0,
    stages: [
      {
        stageNumber: 1,
        name: 'Application Received & Logged',
        status: 'current',
        date: dateStr,
        note: `Application for ${submission.positionApplied} successfully registered in Ivy candidate database.`
      },
      {
        stageNumber: 2,
        name: 'Credentials & VBA Licensure Check',
        status: 'upcoming',
        note: submission.vbaRegistration 
          ? `Submitted VBA Registration (${submission.vbaRegistration}) queued for verification.`
          : 'Trade and qualification credentials verification scheduled.'
      },
      {
        stageNumber: 3,
        name: 'Technical & Constructability Review',
        status: 'upcoming',
        note: 'Project leadership and commercial alignment review.'
      },
      {
        stageNumber: 4,
        name: 'Interview & Assessment',
        status: 'upcoming',
        note: 'Panel interview with Operations Director & People Lead.'
      },
      {
        stageNumber: 5,
        name: 'Formal Offer',
        status: 'upcoming',
        note: 'Remuneration packaging and contract issuance.'
      }
    ],
    assignedLead: {
      name: 'Danielle Brown',
      role: 'People & Compliance Lead',
      email: 'careers@ivyconstructions.com.au'
    },
    jobSiteLocation: 'Melbourne Metro / Collingwood Head Office',
    applicationSummary: `${submission.fullName} submitted an application for ${submission.positionApplied} with ${submission.yearsExperience} experience.${submission.vbaRegistration ? ` VBA Ref: ${submission.vbaRegistration}.` : ''}`,
    documentsReceived: [
      { name: 'Direct Web Application Form', status: 'Verified', date: dateStr },
      ...(submission.portfolioUrl ? [{ name: 'Digital Project Portfolio', status: 'Verified' as const, date: dateStr }] : []),
      { name: 'Cover Letter & Expression of Interest', status: 'Pending Review', date: dateStr }
    ],
    interviewerNotes: submission.coverLetter || 'Direct candidate submission through official careers portal.',
    nextSteps: 'Our People & Culture team will review your qualifications against active project requirements within 3 business days.',
    offerData: {
      statusText: 'Under Active Review',
      employmentType: 'Full-time Commercial Agreement',
      terms: 'Application logged. Review of Victorian Building Authority licensure and project portfolio in progress.'
    }
  };

  // Save to in-memory cache
  MEMORY_APPLICATIONS[refCode] = newRecord;

  // Persist to localStorage
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const data: Record<string, ApplicationRecord> = stored ? JSON.parse(stored) : {};
      data[refCode] = newRecord;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }

  return newRecord;
}

// Sample reference pills for user convenience and instant testing
export const SAMPLE_REFERENCES = [
  { ref: 'IVY-2025-4821', label: 'Lucas H. — Senior Site Manager', status: 'Panel Interview' },
  { ref: 'IVY-2025-3914', label: 'Sophie C. — Contract Administrator', status: 'Offer Issued' },
  { ref: 'YOUR_REFERENCE', label: 'Marcus V. — Project Director (API Ref)', status: 'Offer Issued' },
  { ref: 'IVY-2025-1082', label: 'Marcus V. — Project Engineer', status: 'Initial Screening' },
  { ref: 'IVY-2025-7740', label: 'Elena R. — Heritage Carpenter', status: 'Technical Review' },
  { ref: 'IVY-2025-9201', label: 'Liam O. — HSE Coordinator', status: 'Received' }
];
