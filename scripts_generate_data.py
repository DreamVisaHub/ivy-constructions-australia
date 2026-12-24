import json
import re

# Load scraped files
with open("scraped_projects.json") as f:
    scraped_projects = json.load(f)

with open("team_photos.json") as f:
    team_photos = json.load(f)

with open("scraped_details.json") as f:
    scraped_details = json.load(f)

# Projects enrichment with correct categories, locations, clients, keyDetails
project_meta = {
    "elisabeth-murdoch": {
        "category": "Heritage Restoration",
        "client": "University of Melbourne",
        "location": "Parkville, VIC",
        "scope": "Roof replacement (750m²), timber strengthening, masonry works, siphonic drainage",
        "keyDetails": [
            {"label": "Client", "value": "University of Melbourne"},
            {"label": "Location", "value": "Parkville, Melbourne"},
            {"label": "Scope", "value": "750m² Roofing, Masonry & Structural Framing"},
            {"label": "Heritage Status", "value": "Heritage-Listed Educational Facility"},
            {"label": "Consultants", "value": "Heritage Architects & Hydraulic Specialists"}
        ]
    },
    "tower-crown": {
        "category": "Heritage Restoration",
        "client": "Mar Thoma Syrian Church / RBA Architects",
        "location": "Parkville, VIC",
        "scope": "Limestone crown replacement, structural steel, bespoke ring scaffolding",
        "keyDetails": [
            {"label": "Client", "value": "Mar Thoma Syrian Church"},
            {"label": "Location", "value": "Parkville, Melbourne"},
            {"label": "Consultant", "value": "RBA Architects"},
            {"label": "Material", "value": "International Limestone (Quarry-Inspected in NZ)"},
            {"label": "Access", "value": "Custom Ring System Scaffold & Material Hoist"}
        ]
    },
    "medley": {
        "category": "Heritage Restoration",
        "client": "University of Melbourne / Conservation Studio",
        "location": "Carlton, VIC",
        "scope": "Stages 2 & 3: Render mouldings, terrazzo mosaic entrance, cast iron, slate roofing",
        "keyDetails": [
            {"label": "Client", "value": "University of Melbourne"},
            {"label": "Location", "value": "Carlton, Melbourne (Built 1892)"},
            {"label": "Architects", "value": "Conservation Studio Architects"},
            {"label": "Craftsmanship", "value": "Pressed Cement Chimneys, Terrazzo Mosaic, Cast Iron"},
            {"label": "Environment", "value": "Live Student Residential College"}
        ]
    },
    "fitzroy-town-hall": {
        "category": "Heritage Restoration",
        "client": "Yarra City Council / International Conservation Studios",
        "location": "Fitzroy, VIC",
        "scope": "Conservation of 19th-century lathe and plaster ceilings across 24 chambers & rooms",
        "keyDetails": [
            {"label": "Client", "value": "Yarra City Council"},
            {"label": "Location", "value": "Napier Street, Fitzroy"},
            {"label": "Scope", "value": "24 Council & Public Chambers (Inc. Mayors Room)"},
            {"label": "System", "value": "Westox RAP Ceiling Stabilization & Hessian Lining"},
            {"label": "Conservators", "value": "International Conservation Studios (ICS)"}
        ]
    },
    "pentridge": {
        "category": "Heritage Restoration",
        "client": "Pentridge Village / Heritage Victoria",
        "location": "Coburg, VIC",
        "scope": "Bluestone façade restoration across D & F Divisions, South Gate, & historic prison perimeter",
        "keyDetails": [
            {"label": "Location", "value": "Coburg, Melbourne"},
            {"label": "Scope", "value": "D & F Divisions, South Gate & Kitchen Wing"},
            {"label": "Stonemasonry", "value": "8 On-Site Specialist Bluestone Masons"},
            {"label": "Repairs", "value": "Stone Indent Repairs, Repointing & Redundant Service Removal"},
            {"label": "Access Logistics", "value": "Mixed EWPs, Mobile Cranes & Pedestrian Wayfinding"}
        ]
    },
    "162-collins": {
        "category": "Refurbishment & Remediation",
        "client": "Commercial Asset Management",
        "location": "Collins Street CBD, VIC",
        "scope": "Historic Georges Department Store (1880) façade conservation and specialized protective coating",
        "keyDetails": [
            {"label": "Location", "value": "162 Collins Street, Melbourne CBD"},
            {"label": "Historic Site", "value": "Former Georges Department Store (est. 1880)"},
            {"label": "Engineers", "value": "Remedial Structural Engineering Consultants"},
            {"label": "Works", "value": "Traditional Render Repair, Façade Washing & Protective Coatings"},
            {"label": "Environment", "value": "Busy Pedestrian CBD Thoroughfare"}
        ]
    },
    "one-st-kilda-junction-display-suite": {
        "category": "Display Suites & Interiors",
        "client": "LAS Group & KPDO Architects",
        "location": "St Kilda Junction, VIC",
        "scope": "High-end conceptual display suite with full-height bookmatched marble slabs and interactive display wall",
        "keyDetails": [
            {"label": "Developer", "value": "LAS Group"},
            {"label": "Interior Design", "value": "KPDO Architects"},
            {"label": "Location", "value": "St Kilda Junction, Melbourne"},
            {"label": "Finishes", "value": "Full-Size Hung Marble Slabs, Mirror Clad Columns"},
            {"label": "Technology", "value": "Multi-Screen Interactive Media Wall & Joinery"}
        ]
    },
    "187-settlement-road": {
        "category": "Commercial Construction",
        "client": "Industrial Estate Asset Owners",
        "location": "Thomastown, VIC",
        "scope": "Commercial warehouse construction, structural steel & precast concrete, automated entry gates",
        "keyDetails": [
            {"label": "Category", "value": "Commercial & Industrial New Build"},
            {"label": "Structure", "value": "Structural Steel & Precast Concrete Panels"},
            {"label": "Civil Works", "value": "Internal Roads, Dedicated Car Parking & Automated Security"},
            {"label": "Compliance", "value": "Full BCA Fire Compliance & Live Tenancy Interfacing"},
            {"label": "Services", "value": "High-Voltage Electrical & Mechanical Plant Upgrades"}
        ]
    },
    "luminary": {
        "category": "Display Suites & Interiors",
        "client": "Luxury Residential Developer",
        "location": "Hawthorn, VIC",
        "scope": "Precision luxury prototype suite featuring hand-laid parquetry, bespoke joinery, and polished stucco",
        "keyDetails": [
            {"label": "Project", "value": "Luminary Apartments Marketing Suite"},
            {"label": "Location", "value": "Hawthorn, Melbourne"},
            {"label": "Joinery", "value": "Bespoke Architectural Millwork & Cabinetry"},
            {"label": "Finishes", "value": "Venetian Stucco Plaster & Parquetry Flooring"},
            {"label": "Purpose", "value": "Sales Gallery & Construction Benchmark Prototype"}
        ]
    },
    "government-house": {
        "category": "Heritage Restoration",
        "client": "Office of the Governor of Victoria",
        "location": "Kings Domain, Melbourne, VIC",
        "scope": "State Ballroom expansive ceiling and historic interior conservation works",
        "keyDetails": [
            {"label": "Client", "value": "State Government of Victoria"},
            {"label": "Location", "value": "Kings Domain, Melbourne"},
            {"label": "Zone", "value": "State Ballroom Ceiling & Historic Reception Areas"},
            {"label": "Techniques", "value": "Ornamental Plaster Restoration & Heritage Gilding"},
            {"label": "Environment", "value": "High-Security Vice-Regal Estate"}
        ]
    },
    "herald-and-weekly-times": {
        "category": "Heritage Restoration",
        "client": "CBRE / Lovell Chen Architects",
        "location": "Flinders & Exhibition St, Melbourne CBD, VIC",
        "scope": "1920s iconic skyscraper façade rebuild, concrete parapet bottle details, radio spires and custom rail abseil system",
        "keyDetails": [
            {"label": "Clients", "value": "CBRE & Lovell Chen Architects"},
            {"label": "Historic Building", "value": "HW & FB Tompkins (Built 1921–1928)"},
            {"label": "Location", "value": "Flinders & Exhibition Streets, Melbourne CBD"},
            {"label": "Access Engineering", "value": "Custom Static Rail System & Ring Scaffold"},
            {"label": "Craftsmanship", "value": "Concrete Bottle Parapet Rebuild, 3-Coat Render, Radio Spires"}
        ]
    },
    "botany": {
        "category": "Commercial Construction",
        "client": "National Trust of Australia / Tandem Design Studio",
        "location": "Rippon Lea Estate, Elsternwick, VIC",
        "scope": "Bespoke amenities block at historic estate with cypress glulam members, hardwood battening & 60m directional boring",
        "keyDetails": [
            {"label": "Client", "value": "National Trust of Australia"},
            {"label": "Architects", "value": "Tandem Design Studio"},
            {"label": "Location", "value": "Rippon Lea Estate, Elsternwick"},
            {"label": "Carpentry", "value": "Exposed Cypress Glulam & Hardwood Battening"},
            {"label": "Civil Challenge", "value": "60m Underground Micro-Bore Under Heritage Driveway"}
        ]
    },
    "chemistry": {
        "category": "Heritage Restoration",
        "client": "University of Melbourne / Lovell Chen Architects",
        "location": "Parkville Campus, Melbourne, VIC",
        "scope": "Stage 2 façade restoration using Dumond Smart Strip paint removal, traditional render, timber window rejuvenation",
        "keyDetails": [
            {"label": "Client", "value": "University of Melbourne"},
            {"label": "Architects", "value": "Lovell Chen Architects"},
            {"label": "Location", "value": "Parkville Campus"},
            {"label": "Methods", "value": "Dumond Smart Strip Non-Destructive Stripping"},
            {"label": "Works", "value": "Brick Repointing, Concrete Reveals & Rooftop Plant Remediation"}
        ]
    },
    "196-flinders-street": {
        "category": "Heritage Restoration",
        "client": "Asset Owners / Lovell Chen Architects",
        "location": "196 Flinders Street, Melbourne CBD, VIC",
        "scope": "1892 Gothic revivalist landmark façade, lead coping, copper rainwater goods, and fabricated galvanized pressed metal tower",
        "keyDetails": [
            {"label": "Historic Landmark", "value": "Metropolitan Gas Company Building (Built 1892)"},
            {"label": "Architects", "value": "Original: Reed, Smart & Tappin | Restoration: Lovell Chen"},
            {"label": "Location", "value": "Adjacent to St. Paul's Cathedral, Melbourne CBD"},
            {"label": "Artisanal Works", "value": "Ashlar Linework, Lead Coping & Copper Rainwater Goods"},
            {"label": "Tower Cladding", "value": "Painted Galvanized Pressed Metal & Torch-On Bitumen Roof"}
        ]
    },
    "university-house": {
        "category": "Heritage Restoration",
        "client": "University of Melbourne Staff & Alumni Club",
        "location": "Parkville Campus, Melbourne, VIC",
        "scope": "5-stage roof restoration (340m² slate & 850m² metal), 160m² temporary roof structure, asbestos remediation",
        "keyDetails": [
            {"label": "Facility", "value": "University House Private Members Club"},
            {"label": "Location", "value": "University of Melbourne, Parkville"},
            {"label": "Roofing Scope", "value": "340m² Slate & 850m² Metal Across 5 Stages"},
            {"label": "Latent Remediation", "value": "160m² Watertight Temporary Roof for Safe Asbestos Removal"},
            {"label": "Building Services", "value": "Electrical Upgrades, Chimney Bracing & Masonry Restoration"}
        ]
    }
}

# Generate project objects
ts_projects = []
for p in scraped_projects:
    slug = p["slug"]
    meta = project_meta.get(slug, {
        "category": "Heritage Restoration",
        "client": "Commercial / Institutional Client",
        "location": "Melbourne, VIC",
        "scope": "Comprehensive construction and restoration works",
        "keyDetails": []
    })
    
    # Clean title
    title = p["title"].strip()
    if slug == "botany":
        title = "Rippon Lea Amenities Block"
    
    # Filter paragraphs
    clean_ps = [pa.strip() for pa in p["paragraphs"] if len(pa.strip()) > 30 and "03 9510" not in pa]
    short_desc = clean_ps[0] if clean_ps else f"Specialist construction and restoration project delivered by Ivy Constructions in {meta['location']}."
    
    # Filter images
    hero_img = p["hero_image"]
    if not hero_img or "avatar" in hero_img or "loader" in hero_img:
        hero_img = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg"
    
    gallery = [img for img in p["images"] if img != hero_img and not any(x in img.lower() for x in ["logo", "icon", "150x"])]
    if not gallery:
        gallery = [hero_img]

    ts_projects.append({
        "id": slug,
        "slug": slug,
        "title": title,
        "category": meta["category"],
        "client": meta["client"],
        "location": meta["location"],
        "scope": meta["scope"],
        "heroImage": hero_img,
        "gallery": gallery[:6],
        "shortDescription": short_desc,
        "fullDescription": clean_ps if len(clean_ps) >= 2 else [short_desc, "Delivered under stringent quality and safety controls, managing stakeholder requirements, complex live interfaces, and architectural conservation mandates."],
        "keyDetails": meta["keyDetails"]
    })

# Team members mapping
team_bios = {
    "martin-beuth": [
        "Martin, Ivy Constructions' Managing Director & founder, has been instrumental in shaping the company into a specialist in commercial & live-site projects across Melbourne.",
        "With established expertise in estimating & project management, Martin ensures a seamless process from project inception to completion.",
        "His passion lies in heritage restoration, a field that offers the opportunity to engage with historically significant spaces and collaborate with highly skilled contractors while navigating through unique challenges. He fosters a culture of professionalism and meticulousness, anchored in transparency, honesty, and trust."
    ],
    "hugo-beresford": [
        "Hugo joined Ivy in 2015 and specialises in project delivery. He is a highly qualified asset to our team, contributing his expertise to a diverse portfolio of projects spanning from small-scale works to complex large-scale heritage restoration.",
        "With extensive experience in site management, contract administration, and estimation, Hugo adeptly utilizes Ivy’s systems to drive efficient project delivery.",
        "His mastery in overseeing our most prominent projects has developed a reputation of ensuring their successful completion, overcoming delivery challenges & assisting our site teams to navigate towards an end goal."
    ],
    "skye-hartcher": [
        "Skye joined Ivy Constructions and has quickly become an integral part of the delivery team across complex commercial projects.",
        "With a strong foundation in tendering, contract administration, and onsite execution, Skye drives projects from inception through to handover with a focus on quality, safety, and cost efficiency.",
        "Her proactive approach to buildability, risk, and stakeholder management ensures momentum is maintained through delivery challenges. Known for meticulous attention to detail and a high standard of compliance, Skye has earned the trust of clients and subcontractors alike."
    ],
    "jeremy-birthisel": [
        "Jeremy joined Ivy in 2021 and has progressed to Senior Project Coordinator. He works alongside Project Managers, subcontractors, and client representatives daily, driving project administration, scope tracking, programme coordination, and contract management.",
        "Jeremy’s strengths sit in the operational detail of delivery: managing financial reporting, subcontractor coordination, safety documentation, contract administration, and Ivy’s project management systems.",
        "His role keeps projects on programme and ensures information flows cleanly between site, subcontractors, and clients."
    ],
    "timothy-jurcic": [
        "Tim joined Ivy in 2026 as a Junior Project Coordinator, supporting project delivery across a range of heritage and remedial works.",
        "Working closely with site teams and the Construction Director, Tim assists with coordination, communication, and day to day project administration to keep works moving efficiently on site."
    ],
    "stefan-paklovic": [
        "Stefan plays a critical role as Estimator within Ivy Constructions' commercial tendering team.",
        "He delivers precise cost planning, trade package quantification, and transparent buildability analysis, ensuring every quote reflects comprehensive project scoping and risk management."
    ],
    "lexie-sun": [
        "Lexie contributes to Ivy Constructions as Graduate Project Coordinator, applying modern construction management methodology to live project environments.",
        "Her focus on quality assurance records, procurement tracking, and stakeholder communication supports seamless project coordination."
    ],
    "shane-kercheval": [
        "Shane is a Site Manager at Ivy Constructions with over a decade of construction experience, specialising in heritage restoration and live site delivery.",
        "He plays a key role in coordinating complex works across sensitive environments, supporting clear communication between trades, clients, and consultants while maintaining safety and quality standards.",
        "With a background in carpentry and site supervision, Shane brings practical on-site insight to project delivery, helping teams anticipate challenges and deliver efficient, well-managed outcomes."
    ]
}

team_photos_map = {
    "martin-beuth": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/MB1.jpg",
    "hugo-beresford": "https://ivyconstructions.com.au/wp-content/uploads/2024/08/HB1-scaled.jpg",
    "skye-hartcher": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SH1-scaled.jpg",
    "jeremy-birthisel": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/JB1-scaled.jpg",
    "timothy-jurcic": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/TJ1-scaled.jpg",
    "stefan-paklovic": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SP1-scaled.jpg",
    "lexie-sun": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/LS1-scaled.jpg",
    "shane-kercheval": "https://ivyconstructions.com.au/wp-content/uploads/2026/04/SKe1-scaled.jpg"
}

ts_team = [
    {
        "id": "martin-beuth",
        "slug": "martin-beuth",
        "name": "Martin Beuth",
        "role": "Managing Director & Founder",
        "image": team_photos_map["martin-beuth"],
        "bio": team_bios["martin-beuth"],
        "credentials": "Founder (2010) • Commercial Builder Unlimited"
    },
    {
        "id": "hugo-beresford",
        "slug": "hugo-beresford",
        "name": "Hugo Beresford",
        "role": "Construction Director",
        "image": team_photos_map["hugo-beresford"],
        "bio": team_bios["hugo-beresford"],
        "credentials": "With Ivy Since 2015 • Project Delivery Specialist"
    },
    {
        "id": "skye-hartcher",
        "slug": "skye-hartcher",
        "name": "Skye Hartcher",
        "role": "Project Manager",
        "image": team_photos_map["skye-hartcher"],
        "bio": team_bios["skye-hartcher"],
        "credentials": "Commercial Delivery & Compliance Specialist"
    },
    {
        "id": "jeremy-birthisel",
        "slug": "jeremy-birthisel",
        "name": "Jeremy Birthisel",
        "role": "Senior Project Coordinator",
        "image": team_photos_map["jeremy-birthisel"],
        "bio": team_bios["jeremy-birthisel"],
        "credentials": "With Ivy Since 2021 • Programme & Contract Administration"
    },
    {
        "id": "timothy-jurcic",
        "slug": "timothy-jurcic",
        "name": "Timothy Jurcic",
        "role": "Junior Project Coordinator",
        "image": team_photos_map["timothy-jurcic"],
        "bio": team_bios["timothy-jurcic"],
        "credentials": "Heritage & Remedial Works Delivery Support"
    },
    {
        "id": "stefan-paklovic",
        "slug": "stefan-paklovic",
        "name": "Stefan Paklovic",
        "role": "Estimator",
        "image": team_photos_map["stefan-paklovic"],
        "bio": team_bios["stefan-paklovic"],
        "credentials": "Cost Planning & Buildability Analysis"
    },
    {
        "id": "lexie-sun",
        "slug": "lexie-sun",
        "name": "Lexie Sun",
        "role": "Graduate Project Coordinator",
        "image": team_photos_map["lexie-sun"],
        "bio": team_bios["lexie-sun"],
        "credentials": "Procurement & Quality Assurance Coordination"
    },
    {
        "id": "shane-kercheval",
        "slug": "shane-kercheval",
        "name": "Shane Kercheval",
        "role": "Site Manager",
        "image": team_photos_map["shane-kercheval"],
        "bio": team_bios["shane-kercheval"],
        "credentials": "10+ Years Experience • Live Site Supervision & Heritage Carpentry"
    }
]

# Generate siteData.ts
output_code = f"""import {{ Project, TeamMember, Service, ApproachStage, WhyIvyPillar, CompanyInfo }} from '../types';

export const COMPANY_INFO: CompanyInfo = {{
  legalName: 'Ivy Constructions Australia Pty Ltd',
  tradingName: 'Ivy Constructions',
  foundedYear: '2010',
  builderLicense: 'VBA CCBL 63789',
  address: {{
    street: '8–10 Dight Street',
    suburb: 'Collingwood',
    state: 'VIC',
    postcode: '3066',
    country: 'Australia'
  }},
  phone: '03 9510 8717',
  phoneRaw: '+61395108717',
  email: 'contact@ivyconstructions.com.au',
  logo: 'https://ivyconstructions.com.au/wp-content/uploads/2022/10/Ivy-Constuctions-Logo-300dpi-Header-768x240.jpg',
  logoGreen: 'https://ivyconstructions.com.au/wp-content/uploads/2022/09/Ivy-Constuctions-Green-With-Boarder-Smallest.jpg',
  heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg',
  operatingHours: 'Monday – Friday, 07:00 – 18:00',
  certifications: [
    {{
      name: 'ISO 9001:2015',
      code: 'Quality Management System',
      description: 'Certified framework for quality assurance across tender development, procurement, installation, and commissioning.'
    }},
    {{
      name: 'ISO 14001:2015',
      code: 'Environmental Management System',
      description: 'Certified environmental management incorporating waste minimization, resource efficiency, and local impact reduction.'
    }},
    {{
      name: 'ISO 45001',
      code: 'Occupational Health & Safety',
      description: 'Rigorous OH&S management plan prioritizing safety and wellbeing across staff, contractors, and live-site occupants.'
    }}
  ],
  stats: [
    {{
      value: '2010',
      label: 'Established',
      subtext: 'Delivering complex construction across Melbourne'
    }},
    {{
      value: '95%',
      label: 'Returning Clients',
      subtext: 'Proven client partnerships and long-term trust'
    }},
    {{
      value: '$10M',
      label: 'Project Capacity',
      subtext: 'Commercially licensed head contractor capability'
    }},
    {{
      value: 'CCBL 63789',
      label: 'VBA Registration',
      subtext: 'Victorian Building Authority commercial license'
    }}
  ]
}};

export const SERVICES_DATA: Service[] = [
  {{
    id: 'heritage',
    slug: 'heritage',
    title: 'Heritage Restoration & Conservation',
    tagline: 'Preserving architectural legacy with artisanal precision and conservation science.',
    description: [
      'Preferred contractor for the delivery of commercial heritage and conservation works across Melbourne and Victoria.',
      'We maintain close relationships with leading heritage architects, conservators, and specialist stonemasons to sympathetically restore Melbourne\\'s most culturally significant landmarks while ensuring modern structural longevity.'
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
  }},
  {{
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
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01047-scaled.jpg'
  }},
  {{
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
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/20240409_163836-scaled.jpg'
  }},
  {{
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
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00858-scaled.jpg'
  }}
];

export const APPROACH_STAGES: ApproachStage[] = [
  {{
    step: '01',
    number: 'Stage 01',
    title: 'Consultation',
    subtitle: 'Alignment & ECI Advisory',
    description: 'During consultation, we prioritize collaborative partnerships and offer expert advice on value management and buildability. We align project goals with client briefs for success. This may be informal advice or an Early Contractor Involvement (ECI) formal management agreement.',
    keyAction: 'Value Management & Buildability Review'
  }},
  {{
    step: '02',
    number: 'Stage 02',
    title: 'Quotation',
    subtitle: 'Transparent Cost Modeling',
    description: 'With a strong estimating team, our quotations are detailed and transparent, providing project scope details and cost breakdowns. We offer comprehensive timelines and analyse potential impacts for informed, reliable decisions.',
    keyAction: 'Detailed Scope & Cost Breakdown'
  }},
  {{
    step: '03',
    number: 'Stage 03',
    title: 'Pre-Construction',
    subtitle: 'Procurement & Site Staging',
    description: 'Before starting onsite works, we manage permits, engage the project team, and procure long lead-time items. Our preparation ensures a smooth transition into construction. A formal handover is undertaken with our selected team to begin delivery.',
    keyAction: 'Permits, Subcontractors & Staging Handover'
  }},
  {{
    step: '04',
    number: 'Stage 04',
    title: 'Construction',
    subtitle: 'Live-Site Precision Execution',
    description: 'Leveraging industry expertise, we execute projects on time, within budget, and to high quality standards. Clear communication and rigorous collaboration ensure smooth delivery and minimize impacts on building occupants and public surroundings.',
    keyAction: 'ISO Certified Program & Quality Management'
  }},
  {{
    step: '05',
    number: 'Stage 05',
    title: 'Handover',
    subtitle: 'Verification & Commissioning',
    description: 'We facilitate thorough reviews, ensuring client and consultant satisfaction and providing all necessary warranties, certifications, and compliance documentation prior to practical completion.',
    keyAction: 'Comprehensive Certification & Defect Inspections'
  }},
  {{
    step: '06',
    number: 'Stage 06',
    title: 'Post-Construction',
    subtitle: 'Durable Stewardship',
    description: 'Our commitment extends beyond practical completion, providing dedicated ongoing support throughout the defects liability period and often returning to complete additional stages. Quality assurance ensures lasting outcomes.',
    keyAction: '12-Month Support & Ongoing Client Care'
  }}
];

export const WHY_IVY_PILLARS: WhyIvyPillar[] = [
  {{
    title: 'Specialist Knowledge & Expertise',
    description: 'With a strong focus on heritage restoration, refurbishment, and remedial works, we have developed deep institutional knowledge within the commercial construction space. Our track record of delivering exceptional outcomes demonstrates our proven ability to navigate complex structural challenges.',
    metric: '100%',
    metricLabel: 'In-House Delivery Precision'
  }},
  {{
    title: 'Innovation & Technical Problem-Solving',
    description: 'We are passionate and enthusiastic about our work. This drives us to utilize modern construction technology and seek innovative engineering solutions that elevate outcomes, especially in sensitive historical environments where conventional methods fail.',
    metric: 'ISO',
    metricLabel: 'Triple Certified (45001, 14001, 9001)'
  }},
  {{
    title: 'Relationship Building & Trust',
    description: 'With an impressive 95% of projects coming from returning clients, we have demonstrated a rare ability to build and maintain enduring partnerships. This extends to close collaboration with heritage consultants, councils, and client representatives.',
    metric: '95%',
    metricLabel: 'Repeat Clientele'
  }},
  {{
    title: 'Structured Methodology',
    description: 'A disciplined methodology ensures every aspect of a project is carefully considered and executed from initial tender to handover. Dedicated senior members leverage specialized construction expertise alongside hand-picked site teams.',
    metric: '$10M',
    metricLabel: 'Commercial Project Licensing'
  }}
];

export const PROJECTS_DATA: Project[] = {json.dumps(ts_projects, indent=2)};

export const TEAM_DATA: TeamMember[] = {json.dumps(ts_team, indent=2)};
"""

with open("src/data/siteData.ts", "w") as f:
    f.write(output_code)

print("Generated src/data/siteData.ts successfully!")
