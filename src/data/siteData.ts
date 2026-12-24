import { Project, TeamMember, Service, ApproachStage, WhyIvyPillar, CompanyInfo } from '../types';

export const COMPANY_INFO: CompanyInfo = {
  legalName: 'Ivy Constructions Australia Pty Ltd',
  tradingName: 'Ivy Constructions',
  foundedYear: '2010',
  builderLicense: 'VBA CCBL 63789',
  address: {
    street: '8–10 Dight Street',
    suburb: 'Collingwood',
    state: 'VIC',
    postcode: '3066',
    country: 'Australia'
  },
  phone: '03 9510 8717',
  phoneRaw: '+61395108717',
  email: 'contact@ivyconstructions.com.au',
  logo: 'https://ivyconstructions.com.au/wp-content/uploads/2022/10/Ivy-Constuctions-Logo-300dpi-Header-768x240.jpg',
  logoGreen: 'https://ivyconstructions.com.au/wp-content/uploads/2022/09/Ivy-Constuctions-Green-With-Boarder-Smallest.jpg',
  heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg',
  operatingHours: 'Monday – Friday, 07:00 – 18:00',
  certifications: [
    {
      name: 'ISO 9001:2015',
      code: 'Quality Management System',
      description: 'Certified framework for quality assurance across tender development, procurement, installation, and commissioning.'
    },
    {
      name: 'ISO 14001:2015',
      code: 'Environmental Management System',
      description: 'Certified environmental management incorporating waste minimization, resource efficiency, and local impact reduction.'
    },
    {
      name: 'ISO 45001',
      code: 'Occupational Health & Safety',
      description: 'Rigorous OH&S management plan prioritizing safety and wellbeing across staff, contractors, and live-site occupants.'
    }
  ],
  stats: [
    {
      value: '2010',
      label: 'Established',
      subtext: 'Delivering complex construction across Melbourne'
    },
    {
      value: '95%',
      label: 'Returning Clients',
      subtext: 'Proven client partnerships and long-term trust'
    },
    {
      value: '$10M',
      label: 'Project Capacity',
      subtext: 'Commercially licensed head contractor capability'
    },
    {
      value: 'CCBL 63789',
      label: 'VBA Registration',
      subtext: 'Victorian Building Authority commercial license'
    }
  ]
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'heritage',
    slug: 'heritage',
    title: 'Heritage Restoration & Conservation',
    tagline: 'Preserving architectural legacy with artisanal precision and conservation science.',
    description: [
      'Preferred contractor for the delivery of commercial heritage and conservation works across Melbourne and Victoria.',
      'We maintain close relationships with leading heritage architects, conservators, and specialist stonemasons to sympathetically restore Melbourne\'s most culturally significant landmarks while ensuring modern structural longevity.'
    ],
    capabilities: [
      'Internal & External Conservation Works',
      'Façade Restoration & Traditional Render Repairs',
      'Intricate Roofing Works (Slate, Metal & Copper)',
      'Sensitive & Heritage-Listed Environments',
      'Specialist Stonemasonry & Carved Limestone Indents',
      'Westox RAP Ceiling Stabilization & Lathe Plastering'
    ],
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg'
  },
  {
    id: 'refurbishment',
    slug: 'refurbishment',
    title: 'Refurbishment & Remediation',
    tagline: 'Executing high-risk structural repairs and transformations in active live environments.',
    description: [
      'Experts in the remediation of existing structures and execution within complex, occupied live-environment projects.',
      'We coordinate works with meticulous safety programming to allow universities, public offices, and commercial tenants to maintain uninterrupted operations while heavy building works occur around them.'
    ],
    capabilities: [
      'Commercial Remedial & Structural Strengthening',
      'Occupied Building & Live Site Specialists',
      'Bespoke Access Solutions & High-Risk Works',
      'Demolition, Latent Defects & Hazardous Materials (Asbestos Remediation)',
      'Waterproofing, Screeds & Building Envelope Sealing',
      'Façade Crack Repairs, Anchor Systems & Static Lines'
    ],
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg'
  },
  {
    id: 'construction',
    slug: 'construction',
    title: 'Commercial Construction',
    tagline: 'Modern commercial, institutional, and bespoke builds delivered to exacting standards.',
    description: [
      'Proven systems and expertise to deliver modern commercial construction, architectural additions, and industrial structures.',
      'From custom-designed amenities blocks in heritage grounds to large-scale structural steel and precast warehouse facilities, we manage full project lifecycles with absolute transparency.'
    ],
    capabilities: [
      'Commercial & Residential New Builds',
      'Architectural Joinery, Glulam Structures & Bespoke Finishes',
      'Civil Stormwater Infrastructure, Micro-Boring & Pavements',
      'Building Code Compliance (BCA) & Services Relocation',
      'Proven Multi-Stakeholder Coordination & Results',
      '95% Repeat Clientele Delivery'
    ],
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/Thomastown-5-1024x768.jpg'
  },
  {
    id: 'contractor',
    slug: 'contractor',
    title: 'Head Contractor & Early Contractor Involvement (ECI)',
    tagline: 'Partnering pre-design to de-risk delivery, maximize buildability, and provide cost certainty.',
    description: [
      'Commercially licensed and capable of delivering new build, restoration, and refurbishment works up to $10m under fixed price contracts.',
      'Ivy has a proven track record partnering with clients under Early Contractor Involvement (ECI) management agreements. Commencing pre-design accelerates timelines, reduces costs, and eliminates unforeseen site risks through proactive buildability input.'
    ],
    capabilities: [
      'Fixed Price Head Contractor Agreements',
      'Early Contractor Involvement (ECI) Advisory',
      'Value Management & Buildability Engineering',
      'Comprehensive Programme & Critical Path Management',
      'Subcontractor Procurement & Transparent Cost Breakdown',
      'ISO Certified Quality, Safety & Environmental Systems'
    ],
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg'
  }
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: '01',
    number: 'Stage 01',
    title: 'Consultation',
    subtitle: 'Alignment & ECI Advisory',
    description: 'During consultation, we prioritize collaborative partnerships and offer expert advice on value management and buildability. We align project goals with client briefs for success. This may be informal advice or an Early Contractor Involvement (ECI) formal management agreement.',
    keyAction: 'Value Management & Buildability Review'
  },
  {
    step: '02',
    number: 'Stage 02',
    title: 'Quotation',
    subtitle: 'Transparent Cost Modeling',
    description: 'With a strong estimating team, our quotations are detailed and transparent, providing project scope details and cost breakdowns. We offer comprehensive timelines and analyse potential impacts for informed, reliable decisions.',
    keyAction: 'Detailed Scope & Cost Breakdown'
  },
  {
    step: '03',
    number: 'Stage 03',
    title: 'Pre-Construction',
    subtitle: 'Procurement & Site Staging',
    description: 'Before starting onsite works, we manage permits, engage the project team, and procure long lead-time items. Our preparation ensures a smooth transition into construction. A formal handover is undertaken with our selected team to begin delivery.',
    keyAction: 'Permits, Subcontractors & Staging Handover'
  },
  {
    step: '04',
    number: 'Stage 04',
    title: 'Construction',
    subtitle: 'Live-Site Precision Execution',
    description: 'Leveraging industry expertise, we execute projects on time, within budget, and to high quality standards. Clear communication and rigorous collaboration ensure smooth delivery and minimize impacts on building occupants and public surroundings.',
    keyAction: 'ISO Certified Program & Quality Management'
  },
  {
    step: '05',
    number: 'Stage 05',
    title: 'Handover',
    subtitle: 'Verification & Commissioning',
    description: 'We facilitate thorough reviews, ensuring client and consultant satisfaction and providing all necessary warranties, certifications, and compliance documentation prior to practical completion.',
    keyAction: 'Comprehensive Certification & Defect Inspections'
  },
  {
    step: '06',
    number: 'Stage 06',
    title: 'Post-Construction',
    subtitle: 'Durable Stewardship',
    description: 'Our commitment extends beyond practical completion, providing dedicated ongoing support throughout the defects liability period and often returning to complete additional stages. Quality assurance ensures lasting outcomes.',
    keyAction: '12-Month Support & Ongoing Client Care'
  }
];

export const WHY_IVY_PILLARS: WhyIvyPillar[] = [
  {
    title: 'Specialist Knowledge & Expertise',
    description: 'With a strong focus on heritage restoration, refurbishment, and remedial works, we have developed deep institutional knowledge within the commercial construction space. Our track record of delivering exceptional outcomes demonstrates our proven ability to navigate complex structural challenges.',
    metric: '100%',
    metricLabel: 'In-House Delivery Precision'
  },
  {
    title: 'Innovation & Technical Problem-Solving',
    description: 'We are passionate and enthusiastic about our work. This drives us to utilize modern construction technology and seek innovative engineering solutions that elevate outcomes, especially in sensitive historical environments where conventional methods fail.',
    metric: 'ISO',
    metricLabel: 'Triple Certified (45001, 14001, 9001)'
  },
  {
    title: 'Relationship Building & Trust',
    description: 'With an impressive 95% of projects coming from returning clients, we have demonstrated a rare ability to build and maintain enduring partnerships. This extends to close collaboration with heritage consultants, councils, and client representatives.',
    metric: '95%',
    metricLabel: 'Repeat Clientele'
  },
  {
    title: 'Structured Methodology',
    description: 'A disciplined methodology ensures every aspect of a project is carefully considered and executed from initial tender to handover. Dedicated senior members leverage specialized construction expertise alongside hand-picked site teams.',
    metric: '$10M',
    metricLabel: 'Commercial Project Licensing'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    "id": "elisabeth-murdoch",
    "slug": "elisabeth-murdoch",
    "title": "Elisabeth Murdoch Building",
    "category": "Heritage Restoration",
    "client": "University of Melbourne",
    "location": "Parkville, VIC",
    "scope": "Roof replacement (750m\u00b2), timber strengthening, masonry works, siphonic drainage",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00666-1024x700.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00545-1024x837.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00614-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00908-1024x826.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00698-1024x708.jpg"
    ],
    "shortDescription": "Ivy successfully completed 2 stages of roofing works at the University of Melbourne\u2019s Elisabeth Murdoch Building, which included replacing over 750m2 of roofing.",
    "fullDescription": [
      "Ivy successfully completed 2 stages of roofing works at the University of Melbourne\u2019s Elisabeth Murdoch Building, which included replacing over 750m2 of roofing.",
      "This project involved replacing the metal roofing around the internal courtyard, installing new siphonic downpipes, and upgrading the plumbing with the help of heritage architects and hydraulic consultants. The coordination between multiple parties was crucial to ensure the successful completion of the project.",
      "In addition to the roof replacement, Ivy also carried out timber strengthening to existing roof frames, stone replacement and masonry works, mechanical relocation works, access system upgrades, civil stormwater installation, and painting of existing elements.",
      "The attention to detail and thoroughness allowed Ivy to deliver high-quality results while meeting the specific requirements of the University of Melbourne."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "University of Melbourne"
      },
      {
        "label": "Location",
        "value": "Parkville, Melbourne"
      },
      {
        "label": "Scope",
        "value": "750m\u00b2 Roofing, Masonry & Structural Framing"
      },
      {
        "label": "Heritage Status",
        "value": "Heritage-Listed Educational Facility"
      },
      {
        "label": "Consultants",
        "value": "Heritage Architects & Hydraulic Specialists"
      }
    ]
  },
  {
    "id": "tower-crown",
    "slug": "tower-crown",
    "title": "Tower Crown",
    "category": "Heritage Restoration",
    "client": "Mar Thoma Syrian Church / RBA Architects",
    "location": "Parkville, VIC",
    "scope": "Limestone crown replacement, structural steel, bespoke ring scaffolding",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2019/08/DSC01976-1024x683.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2019/08/EditDSC02031-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2019/08/EditDSC01882-1024x889.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2019/08/EditDJI_0719-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2019/08/DSC01807-1024x519.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2019/08/Ivy-4.jpg"
    ],
    "shortDescription": "Ivy collaborated with heritage consultants RBA Architects and our stone subcontractor to successfully replace the intricate \u2018crown\u2019 stonework of the Mar Thoma Syrian Church in Parkville.",
    "fullDescription": [
      "Ivy collaborated with heritage consultants RBA Architects and our stone subcontractor to successfully replace the intricate \u2018crown\u2019 stonework of the Mar Thoma Syrian Church in Parkville.",
      "International limestone was carefully sourced and site measurements were meticulously taken before the project began to ensure seamless coordination of materials. Ivy personally conducted quality inspections at the quarry in New Zealand and approved the delivery of the stone to the site.",
      "Our team of experienced stonemasons worked diligently to install new stone elements that matched the original design, as well as to repair and strengthen existing elements. Utilizing a ring system scaffold and a material hoist, Ivy designed an efficient scaffold system that allowed for safe completion of stone and structural steel work at the top of the tower. This was accomplished while also maintaining a secure site in a public location."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "Mar Thoma Syrian Church"
      },
      {
        "label": "Location",
        "value": "Parkville, Melbourne"
      },
      {
        "label": "Consultant",
        "value": "RBA Architects"
      },
      {
        "label": "Material",
        "value": "International Limestone (Quarry-Inspected in NZ)"
      },
      {
        "label": "Access",
        "value": "Custom Ring System Scaffold & Material Hoist"
      }
    ]
  },
  {
    "id": "medley",
    "slug": "medley",
    "title": "Medley Hall",
    "category": "Heritage Restoration",
    "client": "University of Melbourne / Conservation Studio",
    "location": "Carlton, VIC",
    "scope": "Stages 2 & 3: Render mouldings, terrazzo mosaic entrance, cast iron, slate roofing",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01023-Copy-683x1024.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01054-Copy-844x1024.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01049-Copy-1230x1536.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DJI_0780-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01034-Copy-2-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01436-1024x683.jpg"
    ],
    "shortDescription": "Ivy was tasked with completing both Stage 2 and Stage 3 of the restoration project for Medley Hall, a historic residential college at the University of Melbourne. The main building, which dates back to 1892, is known for its intricate ornate details on the facade that required careful attention during the restoration process.",
    "fullDescription": [
      "Ivy was tasked with completing both Stage 2 and Stage 3 of the restoration project for Medley Hall, a historic residential college at the University of Melbourne. The main building, which dates back to 1892, is known for its intricate ornate details on the facade that required careful attention during the restoration process.",
      "The restoration scope included a variety of tasks such as repairing traditional render mouldings, fixing windows, restoring tiling and stonework, refurbishing cast iron elements, applying specialized paint, and replacing slate roofing. Ivy worked closely with Conservation Studio architects to address existing building conditions and develop new construction details to ensure the project\u2019s success.",
      "Key challenges faced by the team were the removal of paint from the sensitive ornamental facade, strengthening existing balconies, and sourcing and installing terrazzo tiles for the mosaic entrance. Additionally, the task of integrating custom pressed cement mouldings into the intricate chimney details required meticulous planning and execution. Throughout the project, scaffolding was strategically staged to allow access to all areas of work, including delicate operations on the slate rooftops and coordination with the University and local council to ensure a safe and secure work environment for both occupants and the public."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "University of Melbourne"
      },
      {
        "label": "Location",
        "value": "Carlton, Melbourne (Built 1892)"
      },
      {
        "label": "Architects",
        "value": "Conservation Studio Architects"
      },
      {
        "label": "Craftsmanship",
        "value": "Pressed Cement Chimneys, Terrazzo Mosaic, Cast Iron"
      },
      {
        "label": "Environment",
        "value": "Live Student Residential College"
      }
    ]
  },
  {
    "id": "fitzroy-town-hall",
    "slug": "fitzroy-town-hall",
    "title": "Fitzroy Town Hall",
    "category": "Heritage Restoration",
    "client": "Yarra City Council / International Conservation Studios",
    "location": "Fitzroy, VIC",
    "scope": "Conservation of 19th-century lathe and plaster ceilings across 24 chambers & rooms",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Fitzroy-Town-Hall-2-768x1024.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02767-1-796x1024.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DJI_0938-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02897-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02690-1024x683.jpg"
    ],
    "shortDescription": "Ivy successfully completed extensive conservation and repair works on one of the three town halls belonging to the Yarra City Council. The project involved restoring and repairing the ceilings in various rooms, including the Council Chambers, Mayors Meeting Room, and 22 other rooms utilized by the council and the public.",
    "fullDescription": [
      "Ivy successfully completed extensive conservation and repair works on one of the three town halls belonging to the Yarra City Council. The project involved restoring and repairing the ceilings in various rooms, including the Council Chambers, Mayors Meeting Room, and 22 other rooms utilized by the council and the public.",
      "To carry out the necessary repairs, Ivy collaborated with solid plasterers, skilled painters, and International Conservation Studios (ICS). The goal was to conduct thorough repairs to each room and reinstate the original 19th century ceilings. The process included stabilizing the ceilings with a Westox RAP system, repairing the damaged traditional lathe and plaster ceilings, and repainting the ceilings to match their original colors.",
      "The team of skilled professionals involved in the project included solid plasterers who installed the Westox RAP system, repaired the original plaster ceilings, and installed hessian lining and ceiling paper. Decorative painters were tasked with color matching and filling in gaps caused by water damage and deterioration. International Conservators were responsible for restoring and blending the new and old sections of the ceilings seamlessly."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "Yarra City Council"
      },
      {
        "label": "Location",
        "value": "Napier Street, Fitzroy"
      },
      {
        "label": "Scope",
        "value": "24 Council & Public Chambers (Inc. Mayors Room)"
      },
      {
        "label": "System",
        "value": "Westox RAP Ceiling Stabilization & Hessian Lining"
      },
      {
        "label": "Conservators",
        "value": "International Conservation Studios (ICS)"
      }
    ]
  },
  {
    "id": "pentridge",
    "slug": "pentridge",
    "title": "Pentridge Prison Priority Works",
    "category": "Heritage Restoration",
    "client": "Pentridge Village / Heritage Victoria",
    "location": "Coburg, VIC",
    "scope": "Bluestone fa\u00e7ade restoration across D & F Divisions, South Gate, & historic prison perimeter",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DJI_0817-1024x579.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DSC02366-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DSC02262-1024x742.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DJI_0819-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DJI_0881-2048x1364.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/DSC02386-1024x807.jpg"
    ],
    "shortDescription": "Ivy Constructions has recently completed a comprehensive restoration project at the historic Pentridge Prison site in Coburg. The project included extensive works on the roof, membrane, and bluestone fa\u00e7ades of D Division and F Division, as well as the South Gate Building, kitchen wing, former female receiving prison, and prison walls.",
    "fullDescription": [
      "Ivy Constructions has recently completed a comprehensive restoration project at the historic Pentridge Prison site in Coburg. The project included extensive works on the roof, membrane, and bluestone fa\u00e7ades of D Division and F Division, as well as the South Gate Building, kitchen wing, former female receiving prison, and prison walls.",
      "Collaborating with the skilled stonemasons, Ivy undertook significant repairs to the southern \u2018Pentridge Village\u2019 bluestone fa\u00e7ades and walls. The scope of work included stone indent repairs, mortar repairs, repointing, render and brickwork repairs, fa\u00e7ade washing, and removal of redundant and embedded services. A team of eight masons worked on-site throughout the duration of the project, supported by skilled tradesmen.",
      "High level planning and coordination alongside our client, residents and architects were required in undertaking these works. Ivy\u2019s approach involved a mixed use of scaffolding, EWPs and mobile cranes to access all areas, alongside pedestrian management, footpath closures and service isolations across three key stages of work."
    ],
    "keyDetails": [
      {
        "label": "Location",
        "value": "Coburg, Melbourne"
      },
      {
        "label": "Scope",
        "value": "D & F Divisions, South Gate & Kitchen Wing"
      },
      {
        "label": "Stonemasonry",
        "value": "8 On-Site Specialist Bluestone Masons"
      },
      {
        "label": "Repairs",
        "value": "Stone Indent Repairs, Repointing & Redundant Service Removal"
      },
      {
        "label": "Access Logistics",
        "value": "Mixed EWPs, Mobile Cranes & Pedestrian Wayfinding"
      }
    ]
  },
  {
    "id": "162-collins",
    "slug": "162-collins",
    "title": "162 Collins Street",
    "category": "Refurbishment & Remediation",
    "client": "Commercial Asset Management",
    "location": "Collins Street CBD, VIC",
    "scope": "Historic Georges Department Store (1880) fa\u00e7ade conservation and specialized protective coating",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02097-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02130-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-3-2.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02143-984x1024.jpg"
    ],
    "shortDescription": "A premiere address on Collins Street, Ivy undertook fa\u00e7ade conservation works to the once George\u2019s Department Store which operated in the building from 1880 to 1995.",
    "fullDescription": [
      "A premiere address on Collins Street, Ivy undertook fa\u00e7ade conservation works to the once George\u2019s Department Store which operated in the building from 1880 to 1995.",
      "To ensure the successful completion of the project, Ivy collaborated closely with remedial engineers. The initial phase of the restoration process involved repairing the traditional render on the facade and thoroughly cleaning the exterior of the building. Following this, a new coating system was carefully installed to protect the structure and enhance its appearance.",
      "Throughout the project, stringent quality control measures were in place to guarantee the high standard of workmanship.",
      "Works were delivered in one of Melbourne\u2019s busiest CBD precincts, with Ivy utilising our experience by carefully coordinating permits, public protection measures and communication with occupants & neighbouring tenancies."
    ],
    "keyDetails": [
      {
        "label": "Location",
        "value": "162 Collins Street, Melbourne CBD"
      },
      {
        "label": "Historic Site",
        "value": "Former Georges Department Store (est. 1880)"
      },
      {
        "label": "Engineers",
        "value": "Remedial Structural Engineering Consultants"
      },
      {
        "label": "Works",
        "value": "Traditional Render Repair, Fa\u00e7ade Washing & Protective Coatings"
      },
      {
        "label": "Environment",
        "value": "Busy Pedestrian CBD Thoroughfare"
      }
    ]
  },
  {
    "id": "one-st-kilda-junction-display-suite",
    "slug": "one-st-kilda-junction-display-suite",
    "title": "One St Kilda Junction \u2013 Display Suite",
    "category": "Display Suites & Interiors",
    "client": "LAS Group & KPDO Architects",
    "location": "St Kilda Junction, VIC",
    "scope": "High-end conceptual display suite with full-height bookmatched marble slabs and interactive display wall",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2022/10/20181204_IvyConstructions-226-1024x684.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/202D621-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/2003811-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/20D6531-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/20C9031-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/2018122-1024x684.jpg"
    ],
    "shortDescription": "Working closely alongside LAS Group and KPDO Architects, Ivy transformed an existing space into the large-scale bespoke display suite for the soon to be One Wellington Towers at this key St Kilda junction location.",
    "fullDescription": [
      "Working closely alongside LAS Group and KPDO Architects, Ivy transformed an existing space into the large-scale bespoke display suite for the soon to be One Wellington Towers at this key St Kilda junction location.",
      "High-level attention to detail and quality control was essential in creating a space that demonstrated the interiors and design intent for the development.",
      "Key elements included a huge display wall of linked TV screens, full size hung marble slabs adorning the entrance wall, high end joinery throughout including marble topped kitchens and display cabinets, sheet metal mirror clad columns & extensive alteration of the existing building including structurally altering walls, lighting, essential fire services, ceilings and flooring finishes to ensure it was useable, accessible and reflective of the high quality of the development."
    ],
    "keyDetails": [
      {
        "label": "Developer",
        "value": "LAS Group"
      },
      {
        "label": "Interior Design",
        "value": "KPDO Architects"
      },
      {
        "label": "Location",
        "value": "St Kilda Junction, Melbourne"
      },
      {
        "label": "Finishes",
        "value": "Full-Size Hung Marble Slabs, Mirror Clad Columns"
      },
      {
        "label": "Technology",
        "value": "Multi-Screen Interactive Media Wall & Joinery"
      }
    ]
  },
  {
    "id": "187-settlement-road",
    "slug": "187-settlement-road",
    "title": "187 Settlement Road",
    "category": "Commercial Construction",
    "client": "Industrial Estate Asset Owners",
    "location": "Thomastown, VIC",
    "scope": "Commercial warehouse construction, structural steel & precast concrete, automated entry gates",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Thomastown-5-1024x768.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Thomastown-2-1024x768.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Thomastown-4-1024x768.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/20981E1-768x513.jpg"
    ],
    "shortDescription": "Working with repeat client LAS Group, Ivy completed a 900m2 factory extension between two existing retail/warehouse spaces in Thomastown",
    "fullDescription": [
      "Working with repeat client LAS Group, Ivy completed a 900m2 factory extension between two existing retail/warehouse spaces in Thomastown",
      "The extension matched the design of the existing buildings with new roofing, structural steel and precast concrete. Ivy worked closely with our clients to ensure the new structure was compliant with all current codes and regulations and the new structure met the operational needs of the tenants. Key challenges included re-purposing of the existing building interfaces with occupied spaces, fire compliance requirements and undertaking the works in close communication with other building works occurring next door. Ivy worked closely with all stakeholders to ensure a flow of communication throughout.",
      "Upgrades were also completed to the existing warehouse buildings and open space around including electrical & mechanical works, installing new roads & car parks, footpaths and security fencing with automated gates."
    ],
    "keyDetails": [
      {
        "label": "Category",
        "value": "Commercial & Industrial New Build"
      },
      {
        "label": "Structure",
        "value": "Structural Steel & Precast Concrete Panels"
      },
      {
        "label": "Civil Works",
        "value": "Internal Roads, Dedicated Car Parking & Automated Security"
      },
      {
        "label": "Compliance",
        "value": "Full BCA Fire Compliance & Live Tenancy Interfacing"
      },
      {
        "label": "Services",
        "value": "High-Voltage Electrical & Mechanical Plant Upgrades"
      }
    ]
  },
  {
    "id": "luminary",
    "slug": "luminary",
    "title": "Luminary Display Suite",
    "category": "Display Suites & Interiors",
    "client": "Luxury Residential Developer",
    "location": "Hawthorn, VIC",
    "scope": "Precision luxury prototype suite featuring hand-laid parquetry, bespoke joinery, and polished stucco",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IVYCON1-1-1024x683.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IVYCON4-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IV71851-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IVYCON2-1.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IV488B1-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IV92181-1024x683.jpg"
    ],
    "shortDescription": "This project involved a complete fit out of an existing office building, utilising a breadth of experience and a high level of ingenuity to create a conceptual display suite to be not only the sales office for the apartments but also the prototype for the best method to constructing and finishing these apartments.",
    "fullDescription": [
      "This project involved a complete fit out of an existing office building, utilising a breadth of experience and a high level of ingenuity to create a conceptual display suite to be not only the sales office for the apartments but also the prototype for the best method to constructing and finishing these apartments.",
      "Key works included intricate stone work, precision joinery, parquetry flooring and sophisticated plastering including stucco finishes.",
      "The Luminary Apartments Display Suite commanded high-quality finishes that can only be achieved by the attention to detail and high standards in quality and operation that Ivy Constructions prides itself on."
    ],
    "keyDetails": [
      {
        "label": "Project",
        "value": "Luminary Apartments Marketing Suite"
      },
      {
        "label": "Location",
        "value": "Hawthorn, Melbourne"
      },
      {
        "label": "Joinery",
        "value": "Bespoke Architectural Millwork & Cabinetry"
      },
      {
        "label": "Finishes",
        "value": "Venetian Stucco Plaster & Parquetry Flooring"
      },
      {
        "label": "Purpose",
        "value": "Sales Gallery & Construction Benchmark Prototype"
      }
    ]
  },
  {
    "id": "government-house",
    "slug": "government-house",
    "title": "Government House",
    "category": "Heritage Restoration",
    "client": "Office of the Governor of Victoria",
    "location": "Kings Domain, Melbourne, VIC",
    "scope": "State Ballroom expansive ceiling and historic interior conservation works",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IMG_9117-1-1024x675.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IMG_9217-1024x767.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/IMG_9140-768x512.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/20981E1-768x513.jpg"
    ],
    "shortDescription": "Ivy completed internal restoration works to Government House including the expansive ceiling of the State Ballroom.",
    "fullDescription": [
      "Ivy completed internal restoration works to Government House including the expansive ceiling of the State Ballroom.",
      "Delivered under stringent quality and safety controls, managing stakeholder requirements, complex live interfaces, and architectural conservation mandates."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "State Government of Victoria"
      },
      {
        "label": "Location",
        "value": "Kings Domain, Melbourne"
      },
      {
        "label": "Zone",
        "value": "State Ballroom Ceiling & Historic Reception Areas"
      },
      {
        "label": "Techniques",
        "value": "Ornamental Plaster Restoration & Heritage Gilding"
      },
      {
        "label": "Environment",
        "value": "High-Security Vice-Regal Estate"
      }
    ]
  },
  {
    "id": "herald-and-weekly-times",
    "slug": "herald-and-weekly-times",
    "title": "Herald and Weekly Times Building",
    "category": "Heritage Restoration",
    "client": "CBRE / Lovell Chen Architects",
    "location": "Flinders & Exhibition St, Melbourne CBD, VIC",
    "scope": "1920s iconic skyscraper fa\u00e7ade rebuild, concrete parapet bottle details, radio spires and custom rail abseil system",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-7-1024x684.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-4-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-13-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-16-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-11-1024x684.jpg"
    ],
    "shortDescription": "Working with CBRE, Lovell Chen Architects and specialist trades, Ivy completed restoration works to the former Herald & Weekly times building on the intersection of Flinders Street and Exhibition Street. Designed by HW & FB Tompkins and completed between 1921-1928, the fa\u00e7ade dominates the Flinders Street skyline. the 70-year-old, six-story building previously located on the site.",
    "fullDescription": [
      "Working with CBRE, Lovell Chen Architects and specialist trades, Ivy completed restoration works to the former Herald & Weekly times building on the intersection of Flinders Street and Exhibition Street. Designed by HW & FB Tompkins and completed between 1921-1928, the fa\u00e7ade dominates the Flinders Street skyline. the 70-year-old, six-story building previously located on the site.",
      "In one of the busiest CBD precincts, Ivy coordinated the restoration works with extensive programming to minimise construction impact on pedestrians, commercial tenants, residential building occupants and associated operations. Whilst maintaining full occupancy, works were completed using a combination of engineered ring system scaffold, travel towers, spider boom lifts and scissor lifts.",
      "Key works included a major rebuild of the concrete parapet including resetting the existing bottle details, structural crack repairs, flat and moulded traditional 3 coat render repairs and painting works to the fa\u00e7ade, steel windows, radio spires and sky signage. Platinum and WELL Building Standards and \u2013 once operational \u2013 160 Front will embrace Cadillac Fairview\u2019s award-winning \u201cGreen at Work\u201d program that harnesses leading global practices to integrate sustainability into property management and operations.",
      "A custom safety access system consisting of abseiling anchors, static lines and a continuous custom rail system was installed, engineered for the underside of the gutter cornice allowing for ease of access for all future maintenance. In addition, Ivy undertook minor steel window repairs and glazing replacement, waterproofing to the gutter cornice and stone remediations works consisting of indents and repointing repairs."
    ],
    "keyDetails": [
      {
        "label": "Clients",
        "value": "CBRE & Lovell Chen Architects"
      },
      {
        "label": "Historic Building",
        "value": "HW & FB Tompkins (Built 1921\u20131928)"
      },
      {
        "label": "Location",
        "value": "Flinders & Exhibition Streets, Melbourne CBD"
      },
      {
        "label": "Access Engineering",
        "value": "Custom Static Rail System & Ring Scaffold"
      },
      {
        "label": "Craftsmanship",
        "value": "Concrete Bottle Parapet Rebuild, 3-Coat Render, Radio Spires"
      }
    ]
  },
  {
    "id": "botany",
    "slug": "botany",
    "title": "Rippon Lea Amenities Block",
    "category": "Commercial Construction",
    "client": "National Trust of Australia / Tandem Design Studio",
    "location": "Rippon Lea Estate, Elsternwick, VIC",
    "scope": "Bespoke amenities block at historic estate with cypress glulam members, hardwood battening & 60m directional boring",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-490-1024x684.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-469-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-68-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-2-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-35-684x1024.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20181001-IvyConstructions-42-684x1024.jpg"
    ],
    "shortDescription": "Continuing our strong relationships working alongside Tandem Design Studio and the National Trust of Australia, Ivy delivered a much-needed upgrade to the grounds of Rippon Lea Estate with the construction of a new amenities block. The design, which draws on the pitched roofs of the nearby stables building and timber screening of the historic fernery, includes new toilet facilities and storage area.",
    "fullDescription": [
      "Continuing our strong relationships working alongside Tandem Design Studio and the National Trust of Australia, Ivy delivered a much-needed upgrade to the grounds of Rippon Lea Estate with the construction of a new amenities block. The design, which draws on the pitched roofs of the nearby stables building and timber screening of the historic fernery, includes new toilet facilities and storage area.",
      "The project involved coordination of numerous new build trades with the key being the bespoke carpentry. The build included exposed cypress glulam structural members, custom steel brackets, stained fibre cement sheet cladding and hardwood battening.",
      "Key challenges included connecting the sewerage to an existing pit by boring 60m under the existing driveway and working alongside the client to value manage the project from early stages."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "National Trust of Australia"
      },
      {
        "label": "Architects",
        "value": "Tandem Design Studio"
      },
      {
        "label": "Location",
        "value": "Rippon Lea Estate, Elsternwick"
      },
      {
        "label": "Carpentry",
        "value": "Exposed Cypress Glulam & Hardwood Battening"
      },
      {
        "label": "Civil Challenge",
        "value": "60m Underground Micro-Bore Under Heritage Driveway"
      }
    ]
  },
  {
    "id": "chemistry",
    "slug": "chemistry",
    "title": "Chemistry Building",
    "category": "Heritage Restoration",
    "client": "University of Melbourne / Lovell Chen Architects",
    "location": "Parkville Campus, Melbourne, VIC",
    "scope": "Stage 2 fa\u00e7ade restoration using Dumond Smart Strip paint removal, traditional render, timber window rejuvenation",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-Edit-1024x686.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/2.-Ivy-Construction-1024x590.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/4.-Ivy-Construction-1024x684.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/6.-Ivy-onstruction-684x1024.jpg"
    ],
    "shortDescription": "Another project completed alongside the University of Melbourne and Lovell Chen Architects. Ivy and our specialist trade subcontractors undertook the second stage of fa\u00e7ade restoration works to the Chemistry building at the University\u2019s Parkville Campus.",
    "fullDescription": [
      "Another project completed alongside the University of Melbourne and Lovell Chen Architects. Ivy and our specialist trade subcontractors undertook the second stage of fa\u00e7ade restoration works to the Chemistry building at the University\u2019s Parkville Campus.",
      "Key works included; use of the Dumond Smart Strip system to remove the paint from the damaged window reveals, concrete repairs and sympathetic traditional render to these, painting works the reveals and timber windows, glazing repairs, brick repairs and re-pointing, low pressure washing of the entire fa\u00e7ade and removal of structural steel support beams from the rooftop plant area.",
      "Works were coordinated to allow the building to remain fully operational throughout while operating in the busy university environment. Consideration had to be taken that we could conduct our restoration operations whilst ensuring the safety and minimal disruption of university staff, students and the public."
    ],
    "keyDetails": [
      {
        "label": "Client",
        "value": "University of Melbourne"
      },
      {
        "label": "Architects",
        "value": "Lovell Chen Architects"
      },
      {
        "label": "Location",
        "value": "Parkville Campus"
      },
      {
        "label": "Methods",
        "value": "Dumond Smart Strip Non-Destructive Stripping"
      },
      {
        "label": "Works",
        "value": "Brick Repointing, Concrete Reveals & Rooftop Plant Remediation"
      }
    ]
  },
  {
    "id": "196-flinders-street",
    "slug": "196-flinders-street",
    "title": "196 Flinders Street",
    "category": "Heritage Restoration",
    "client": "Asset Owners / Lovell Chen Architects",
    "location": "196 Flinders Street, Melbourne CBD, VIC",
    "scope": "1892 Gothic revivalist landmark fa\u00e7ade, lead coping, copper rainwater goods, and fabricated galvanized pressed metal tower",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-St__DSC9972.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-St__DSC9972-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-St__DSC9958-684x1024.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-Street_DSC0781.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-Street_DSC0772-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2024/08/Ivy-Constructions-196-Flinders-St__DSC9963-683x1024.jpg"
    ],
    "shortDescription": "Adjacent to St. Pauls Cathedral, the gothic revivalist 196 Flinders St. is one of the Melbourne\u2019s most iconic heritage addresses. Completed in 1892 by Reed, Smart and Tappin this building was occupied by the Metropolitan Gas Company until 1967.",
    "fullDescription": [
      "Adjacent to St. Pauls Cathedral, the gothic revivalist 196 Flinders St. is one of the Melbourne\u2019s most iconic heritage addresses. Completed in 1892 by Reed, Smart and Tappin this building was occupied by the Metropolitan Gas Company until 1967.",
      "Ivy co-ordinated extensive restoration to the fa\u00e7ade, roof and tower while maintaining occupancy of the building and working within one of the busiest precincts in the CBD.",
      "Working with Lovell Chen Architects and renowned artisanal trades from across Australia Ivy completed a full render restoration to the fa\u00e7ade including ashlar line work and conservational of the original limestone details.",
      "Other works included intricate Lead coping details, copper rainwater goods replacement and restoration, slate roof repairs, demolition of existing screed membrane and replacement with a new lightweight polymer screed and torch on bitumen membrane roof system to all flat areas of the roof (including all associated decommissioning and reconnection of plant). Also, three coat traditional rendering, pressed cement casting, timber window repair, glazing replacement and painting works.",
      "The cladding to the tower was newly fabricated with painted galvanized pressed metal incorporating stainless steel rainwater goods."
    ],
    "keyDetails": [
      {
        "label": "Historic Landmark",
        "value": "Metropolitan Gas Company Building (Built 1892)"
      },
      {
        "label": "Architects",
        "value": "Original: Reed, Smart & Tappin | Restoration: Lovell Chen"
      },
      {
        "label": "Location",
        "value": "Adjacent to St. Paul's Cathedral, Melbourne CBD"
      },
      {
        "label": "Artisanal Works",
        "value": "Ashlar Linework, Lead Coping & Copper Rainwater Goods"
      },
      {
        "label": "Tower Cladding",
        "value": "Painted Galvanized Pressed Metal & Torch-On Bitumen Roof"
      }
    ]
  },
  {
    "id": "university-house",
    "slug": "university-house",
    "title": "University House Roof Restoration",
    "category": "Heritage Restoration",
    "client": "University of Melbourne Staff & Alumni Club",
    "location": "Parkville Campus, Melbourne, VIC",
    "scope": "5-stage roof restoration (340m\u00b2 slate & 850m\u00b2 metal), 160m\u00b2 temporary roof structure, asbestos remediation",
    "heroImage": "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1703-1024x683.jpg",
    "gallery": [
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1707-768x508.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1815-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1878-scaled.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1853-1024x683.jpg",
      "https://ivyconstructions.com.au/wp-content/uploads/2022/10/IMG_1880-1024x683.jpg"
    ],
    "shortDescription": "University House operates as the private members club for the University of Melbourne Staff and Alumni. This large-scale roof restoration project included 340m2 of slate and 850m2 of metal roofing undertaken over 5 stages.",
    "fullDescription": [
      "University House operates as the private members club for the University of Melbourne Staff and Alumni. This large-scale roof restoration project included 340m2 of slate and 850m2 of metal roofing undertaken over 5 stages.",
      "The restoration works were undertaken with a high-level of care and coordination to allow the club to keep operating and minimize impact on the business functions as well as the historic event spaces within the building. Ivy\u2019s experience in projects such as this along with constant communication with the University departments and building tenants allowed this project to run smoothly with the club & kitchen operating inside as well as the operational requirements of conducting this work within the busy university environment.",
      "In addition to the roofing works, Ivy undertook extensive electrical and mechanical system upgrades, coordinated new roof access systems for ongoing maintenance as well as structural chimney bracing, carpentry and ceiling space upgrades, masonry repairs and heritage painting works. A key challenge was overcome with the discovery of latent asbestos sheeting underneath the existing roofing. Ivy was able to safely remove this with minimal staging or program impacts including the rapid design and construction of a 160m2 temporary roof structure to ensure the area remained watertight and isolated during the removal process."
    ],
    "keyDetails": [
      {
        "label": "Facility",
        "value": "University House Private Members Club"
      },
      {
        "label": "Location",
        "value": "University of Melbourne, Parkville"
      },
      {
        "label": "Roofing Scope",
        "value": "340m\u00b2 Slate & 850m\u00b2 Metal Across 5 Stages"
      },
      {
        "label": "Latent Remediation",
        "value": "160m\u00b2 Watertight Temporary Roof for Safe Asbestos Removal"
      },
      {
        "label": "Building Services",
        "value": "Electrical Upgrades, Chimney Bracing & Masonry Restoration"
      }
    ]
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    "id": "martin-beuth",
    "slug": "martin-beuth",
    "name": "Martin Beuth",
    "role": "Managing Director & Founder",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/MB1.jpg",
    "bio": [
      "Martin, Ivy Constructions' Managing Director & founder, has been instrumental in shaping the company into a specialist in commercial & live-site projects across Melbourne.",
      "With established expertise in estimating & project management, Martin ensures a seamless process from project inception to completion.",
      "His passion lies in heritage restoration, a field that offers the opportunity to engage with historically significant spaces and collaborate with highly skilled contractors while navigating through unique challenges. He fosters a culture of professionalism and meticulousness, anchored in transparency, honesty, and trust."
    ],
    "credentials": "Founder (2010) \u2022 Commercial Builder Unlimited"
  },
  {
    "id": "hugo-beresford",
    "slug": "hugo-beresford",
    "name": "Hugo Beresford",
    "role": "Construction Director",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/HB1-scaled.jpg",
    "bio": [
      "Hugo joined Ivy in 2015 and specialises in project delivery. He is a highly qualified asset to our team, contributing his expertise to a diverse portfolio of projects spanning from small-scale works to complex large-scale heritage restoration.",
      "With extensive experience in site management, contract administration, and estimation, Hugo adeptly utilizes Ivy\u2019s systems to drive efficient project delivery.",
      "His mastery in overseeing our most prominent projects has developed a reputation of ensuring their successful completion, overcoming delivery challenges & assisting our site teams to navigate towards an end goal."
    ],
    "credentials": "With Ivy Since 2015 \u2022 Project Delivery Specialist"
  },
  {
    "id": "skye-hartcher",
    "slug": "skye-hartcher",
    "name": "Skye Hartcher",
    "role": "Project Manager",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SH1-scaled.jpg",
    "bio": [
      "Skye joined Ivy Constructions and has quickly become an integral part of the delivery team across complex commercial projects.",
      "With a strong foundation in tendering, contract administration, and onsite execution, Skye drives projects from inception through to handover with a focus on quality, safety, and cost efficiency.",
      "Her proactive approach to buildability, risk, and stakeholder management ensures momentum is maintained through delivery challenges. Known for meticulous attention to detail and a high standard of compliance, Skye has earned the trust of clients and subcontractors alike."
    ],
    "credentials": "Commercial Delivery & Compliance Specialist"
  },
  {
    "id": "jeremy-birthisel",
    "slug": "jeremy-birthisel",
    "name": "Jeremy Birthisel",
    "role": "Senior Project Coordinator",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/JB1-scaled.jpg",
    "bio": [
      "Jeremy joined Ivy in 2021 and has progressed to Senior Project Coordinator. He works alongside Project Managers, subcontractors, and client representatives daily, driving project administration, scope tracking, programme coordination, and contract management.",
      "Jeremy\u2019s strengths sit in the operational detail of delivery: managing financial reporting, subcontractor coordination, safety documentation, contract administration, and Ivy\u2019s project management systems.",
      "His role keeps projects on programme and ensures information flows cleanly between site, subcontractors, and clients."
    ],
    "credentials": "With Ivy Since 2021 \u2022 Programme & Contract Administration"
  },
  {
    "id": "timothy-jurcic",
    "slug": "timothy-jurcic",
    "name": "Timothy Jurcic",
    "role": "Junior Project Coordinator",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/TJ1-scaled.jpg",
    "bio": [
      "Tim joined Ivy in 2026 as a Junior Project Coordinator, supporting project delivery across a range of heritage and remedial works.",
      "Working closely with site teams and the Construction Director, Tim assists with coordination, communication, and day to day project administration to keep works moving efficiently on site."
    ],
    "credentials": "Heritage & Remedial Works Delivery Support"
  },
  {
    "id": "stefan-paklovic",
    "slug": "stefan-paklovic",
    "name": "Stefan Paklovic",
    "role": "Estimator",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SP1-scaled.jpg",
    "bio": [
      "Stefan plays a critical role as Estimator within Ivy Constructions' commercial tendering team.",
      "He delivers precise cost planning, trade package quantification, and transparent buildability analysis, ensuring every quote reflects comprehensive project scoping and risk management."
    ],
    "credentials": "Cost Planning & Buildability Analysis"
  },
  {
    "id": "lexie-sun",
    "slug": "lexie-sun",
    "name": "Lexie Sun",
    "role": "Graduate Project Coordinator",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/LS1-scaled.jpg",
    "bio": [
      "Lexie contributes to Ivy Constructions as Graduate Project Coordinator, applying modern construction management methodology to live project environments.",
      "Her focus on quality assurance records, procurement tracking, and stakeholder communication supports seamless project coordination."
    ],
    "credentials": "Procurement & Quality Assurance Coordination"
  },
  {
    "id": "shane-kercheval",
    "slug": "shane-kercheval",
    "name": "Shane Kercheval",
    "role": "Site Manager",
    "image": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SKe1-scaled.jpg",
    "bio": [
      "Shane is a Site Manager at Ivy Constructions with over a decade of construction experience, specialising in heritage restoration and live site delivery.",
      "He plays a key role in coordinating complex works across sensitive environments, supporting clear communication between trades, clients, and consultants while maintaining safety and quality standards.",
      "With a background in carpentry and site supervision, Shane brings practical on-site insight to project delivery, helping teams anticipate challenges and deliver efficient, well-managed outcomes."
    ],
    "credentials": "10+ Years Experience \u2022 Live Site Supervision & Heritage Carpentry"
  }
];
