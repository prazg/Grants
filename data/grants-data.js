// Auto-generated from data/grants.json by scripts/sync_and_validate.py
// Edit data/grants.json directly and run `python scripts/sync_and_validate.py`.
window.NAAMII_PORTAL_DATA = {
  "metadata": {
    "portalName": "NAAMII Grant & Funding Radar",
    "organization": "Nepal Applied Mathematics and Informatics Institute for Research (NAAMII)",
    "countryContext": "Nepal (LMIC / ODA-Eligible South Asia / UNESCO-TWAS STLC)",
    "lastUpdated": "2026-12-21",
    "nextScheduledUpdate": "2026-12-28",
    "updateIntervalDays": 7,
    "version": "2026.11",
    "lastSyncStats": {
      "syncedAtUtc": "2026-12-21T09:54:57Z",
      "newGrantsAdded": 1,
      "deadlinesRolledOver": 2,
      "callsPromotedOpen": 0,
      "sources": {
        "nih_guide_rss": "ok (0 matches)",
        "ukri_rss": "ok (0 matches)",
        "grants_gov_api": "ok (1 matches)",
        "apnic_foundation_rss": "ok (2 matches)"
      }
    }
  },
  "externalPortals": [
    {
      "name": "ScientifyResearch",
      "url": "https://www.scientifyresearch.org/",
      "category": "Global Curated Database",
      "tip": "Filter by Subject: 'Artificial Intelligence' or 'Global Health' + Applicant Location: 'Unrestricted / Developing Countries / Asia'."
    },
    {
      "name": "IDRC Funding Calls (Canada)",
      "url": "https://idrc-crdi.ca/en/funding",
      "category": "Global South AI & Health",
      "tip": "Primary hub for AI4GH (AI for Global Health) and AI4D calls where Southern research institutes lead directly."
    },
    {
      "name": "EU Funding & Tenders Portal (Horizon Europe)",
      "url": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/",
      "category": "Consortium Grants",
      "tip": "Nepal is automatically eligible for EC grant funding as an LMIC. Search Cluster 1 (Health) & Cluster 4 (Digital/AI) and use the Partner Search tab."
    },
    {
      "name": "NIH Fogarty International Center",
      "url": "https://www.fic.nih.gov/Funding/",
      "category": "Biomedical & Global Health",
      "tip": "Check 'Non-US / Foreign Institutions Eligible' notices, K43 Career Awards, and Mobile Health / Data Science FOAs."
    },
    {
      "name": "Wellcome Trust Funding Schemes",
      "url": "https://wellcome.org/grant-funding/schemes",
      "category": "Health & Climate",
      "tip": "Discovery schemes run on rolling deadlines; targeted Digital Health, Climate-Health, and EVAH calls allow direct LMIC leads."
    },
    {
      "name": "UK NIHR Global Health Research",
      "url": "https://www.nihr.ac.uk/research-funding/global-health",
      "category": "Health Systems (South Asia)",
      "tip": "NIHR focuses on South Asia and Sub-Saharan Africa. Requires joint UK + Nepal Co-Leads under ODA compliance."
    },
    {
      "name": "Global Grand Challenges Network",
      "url": "https://gcgh.grandchallenges.org/",
      "category": "Health & Equitable AI",
      "tip": "Tracks Gates Foundation, Grand Challenges Canada, and regional South Asia RFPs for AI in primary healthcare."
    },
    {
      "name": "Lacuna Fund & APNIC Foundation",
      "url": "https://lacunafund.org/",
      "category": "Datasets & Infrastructure",
      "tip": "Monitor Lacuna Fund for LMIC dataset curation RFPs and APNIC/ISIF Asia for regional digital infrastructure grants."
    }
  ],
  "grants": [
    {
      "id": "evah-ai-health-2026",
      "title": "Evidence for AI in Health (EVAH) Initiative",
      "funder": "Gates Foundation, Wellcome & Novo Nordisk Foundation",
      "funderType": "Philanthropic Consortium",
      "category": "Healthcare AI",
      "subcategories": [
        "Clinical Evaluation",
        "Primary Care",
        "Diagnostics & Triage"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Direct Lead",
      "status": "Open Now",
      "deadline": "2027-01-31",
      "deadlineDisplay": "Periodic Waves (2026–2027 Active Cohort)",
      "amountMin": 250000,
      "amountMax": 1500000,
      "amountDisplay": "$250,000 – $1,500,000 USD (from $60M pool)",
      "nepalEligibility": "Directly eligible. Specifically prioritizes locally led research institutions in South Asia, Southeast Asia, and Sub-Saharan Africa.",
      "summary": "Flagship $60M joint global health fund supporting locally led real-world evaluations of mature or deployment-ready AI health tools (clinical decision support, frontline triage, diagnostic imaging) in LMIC primary and community care.",
      "naamiiStrategy": "High-priority target for TOGAI & TrAI Labs. Leverage NAAMII's WHO SEARO Project Collaboration Agreement and Nepali hospital partnerships to propose rigorous clinical safety, equity, and cost-effectiveness evaluations.",
      "fitScore": 99,
      "url": "https://www.gatesfoundation.org/ideas/media-center/press-releases"
    },
    {
      "id": "mozilla-human-scale-ai-2027",
      "title": "Mozilla Human-Scale AI Incubator (2026–2027)",
      "funder": "Mozilla Foundation",
      "funderType": "Tech Philanthropy",
      "category": "AI Infrastructure",
      "subcategories": [
        "Open-Source Models",
        "Small/Edge AI",
        "Community Infrastructure"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Direct Lead",
      "status": "Open Now",
      "deadline": "2027-01-15",
      "deadlineDisplay": "Early 2027 (Cohort kicks off April 2027)",
      "amountMin": 300000,
      "amountMax": 500000,
      "amountDisplay": "$300,000 – $500,000 USD (Non-dilutive)",
      "nepalEligibility": "Open globally to non-profit labs, researchers, and builders; strong emphasis on Global South and community-owned alternatives.",
      "summary": "Supports builders creating smaller, specialized, open-source, and resource-efficient AI technologies tailored to local communities rather than monolithic frontier models.",
      "naamiiStrategy": "Pitch compact, offline-capable medical triage models for rural Nepal health posts or open-weights Nepali/regional low-resource language infrastructure.",
      "fitScore": 98,
      "url": "https://foundation.mozilla.org/"
    },
    {
      "id": "idrc-ai4gh-global-health",
      "title": "Artificial Intelligence for Global Health (AI4GH) & AI4D",
      "funder": "IDRC (International Development Research Centre, Canada)",
      "funderType": "Bilateral Development Agency",
      "category": "Healthcare AI",
      "subcategories": [
        "Health Systems",
        "Maternal & Child Health",
        "Epidemic Preparedness",
        "Responsible AI"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-04-30",
      "deadlineDisplay": "Periodic Calls (Watch Q1/Q2 2027 Windows)",
      "amountMin": 250000,
      "amountMax": 1000000,
      "amountDisplay": "CAD $350,000 – $1,250,000",
      "nepalEligibility": "Directly eligible as Lead Institution. IDRC mandates leadership by Global South / LMIC institutions.",
      "summary": "Funds Southern-led research networks and implementation hubs developing responsible, ethical, and gender-responsive AI solutions for public health surveillance, sexual/reproductive/maternal health, and clinical workflows in Asia and Africa.",
      "naamiiStrategy": "Position NAAMII as a South Asia regional research hub alongside partners in Bangladesh, Sri Lanka, or Vietnam; emphasize data sovereignty, gender equity, and NHRC ethical integration.",
      "fitScore": 98,
      "url": "https://idrc-crdi.ca/en/funding"
    },
    {
      "id": "snsf-spirit-bilateral",
      "title": "SNSF SPIRIT — Swiss Programme for International Research Teams",
      "funder": "Swiss National Science Foundation (SNSF)",
      "funderType": "Public Research Council",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Medical Imaging",
        "Machine Learning",
        "Bioinformatics",
        "Cryosphere & Climate"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Fundamental ML, NLP & Vision",
        "Climate & Remote Sensing",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-12-01",
      "deadlineDisplay": "Est. Dec 2027 (Last cycle closed 2026-12-01)",
      "amountMin": 55000,
      "amountMax": 560000,
      "amountDisplay": "CHF 50,000 – CHF 500,000 (2–4 years)",
      "nepalEligibility": "Nepal is on the OECD DAC ODA list and explicitly eligible as an equal Co-PI partner alongside a Swiss university/institute.",
      "summary": "Supports equitable cross-border scientific investigation teams across all disciplines. Unlike many Northern grants, SPIRIT allows substantial direct budget allocation, salaries, equipment, and institutional project costs in Nepal.",
      "naamiiStrategy": "Partner with Swiss AI/medical imaging labs (ETH Zurich, EPFL, Univ. of Bern, Idiap, Univ. of Zurich). Ideal for 3–4 year PhD/Postdoc co-supervision and hardware support at NAAMII.",
      "fitScore": 98,
      "url": "https://www.snf.ch/en/W9443d75efa79e8d/funding/programmes/spirit"
    },
    {
      "id": "lacuna-fund-lmic-datasets",
      "title": "Lacuna Fund — Open Machine Learning Datasets for LMICs",
      "funder": "Lacuna Fund (Rockefeller, Google.org, IDRC, GIZ)",
      "funderType": "Philanthropic Consortium",
      "category": "AI Infrastructure",
      "subcategories": [
        "Open Datasets",
        "Low-Resource NLP",
        "Health Data",
        "Climate & Agriculture"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-15",
      "deadlineDisplay": "Periodic Themed RFPs (2026–2027)",
      "amountMin": 50000,
      "amountMax": 300000,
      "amountDisplay": "$50,000 – $300,000 USD",
      "nepalEligibility": "Lead organization MUST be headquartered or have substantial research operations in an LMIC such as Nepal.",
      "summary": "World's first collaborative fund mobilizing labeled, open, and ethically sourced training and evaluation ML datasets to solve urgent problems in health, underserved languages, climate, and agriculture in LMICs.",
      "naamiiStrategy": "Strong fit for curating benchmark datasets in Nepali/Maithili/Newari/Tamang NLP, annotated portable ultrasound/X-ray datasets from Nepali hospitals, or Himalayan hazard datasets.",
      "fitScore": 97,
      "url": "https://lacunafund.org/apply/"
    },
    {
      "id": "nih-fogarty-k43-2026",
      "title": "NIH Fogarty Emerging Global Leader Award (K43)",
      "funder": "NIH / Fogarty International Center (USA)",
      "funderType": "Public Research Council",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Career Development",
        "Biomedical AI",
        "Global Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-12-03",
      "deadlineDisplay": "Est. Dec 2027 (Last cycle closed 2026-12-03)",
      "amountMin": 300000,
      "amountMax": 500000,
      "amountDisplay": "Up to $100,000/yr for 3–5 years (Salary + Research)",
      "nepalEligibility": "Restricted exclusively to citizens/residents of LMICs holding a junior faculty or research scientist position at an LMIC institution (NAAMII qualifies with eRA Commons/SAM registration).",
      "summary": "Provides 3–5 years of intensively mentored research career development support and project funding for early-career LMIC health scientists transitioning to research independence.",
      "naamiiStrategy": "Ideal for early-career PhD researchers in NAAMII's TOGAI or TrAI labs. Requires one primary LMIC mentor in Nepal and one US collaborator mentor.",
      "fitScore": 96,
      "url": "https://www.fic.nih.gov/Programs/Pages/emerging-global-leader.aspx"
    },
    {
      "id": "horizon-hlth-2027-biomarkers",
      "title": "Horizon Europe: AI Predictive Biomarkers for Chronic NCDs (HORIZON-HLTH-2027-02-TOOL-01)",
      "funder": "European Commission (Horizon Europe Cluster 1)",
      "funderType": "Multilateral / EU",
      "category": "Healthcare AI",
      "subcategories": [
        "Predictive Biomarkers",
        "Medical Imaging",
        "Multi-Modal AI",
        "NCDs"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Open Now",
      "deadline": "2027-02-17",
      "deadlineDisplay": "Feb 17, 2027 (Stage 1; Opened Oct 29, 2026)",
      "amountMin": 6500000,
      "amountMax": 8500000,
      "amountDisplay": "€6,000,000 – €8,000,000 per consortium (NAAMII share €250K–€600K)",
      "nepalEligibility": "Nepal is classified as a Low-to-Middle-Income Country automatically eligible for direct European Commission funding in Horizon Europe consortia.",
      "summary": "Two-stage Horizon Europe Health call supporting development and clinical validation of AI methodologies for predictive biomarkers of disease progression and treatment response in chronic non-communicable diseases.",
      "naamiiStrategy": "Join a European-led consortium (minimum 3 EU/Associated partners) as the South Asian AI & clinical validation partner to boost cross-population generalizability and equity scores.",
      "fitScore": 95,
      "url": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/"
    },
    {
      "id": "horizon-hlth-2027-polypharmacy",
      "title": "Horizon Europe: AI & Data Analytics to Reduce Polypharmacy Risks (HORIZON-HLTH-2027-01-CARE-02)",
      "funder": "European Commission (Horizon Europe Cluster 1)",
      "funderType": "Multilateral / EU",
      "category": "Healthcare AI",
      "subcategories": [
        "Clinical Decision Support",
        "Patient Safety",
        "Health Data Analytics"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Open Now",
      "deadline": "2027-02-17",
      "deadlineDisplay": "Feb 17, 2027 (Single-Stage; Opened Oct 29, 2026)",
      "amountMin": 6000000,
      "amountMax": 7500000,
      "amountDisplay": "€6,000,000 – €7,000,000 per consortium",
      "nepalEligibility": "Legal entities established in Nepal are automatically eligible for EU funding as full beneficiaries in Horizon Europe consortia.",
      "summary": "Funds personalized, data-driven, and AI-assisted clinical decision-support tools to prevent adverse drug reactions from multi-medication administration.",
      "naamiiStrategy": "Offer expertise in clinical workflow translation (TrAI Lab) and low-resource EHR/prescription safety testing across diverse patient cohorts.",
      "fitScore": 91,
      "url": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/"
    },
    {
      "id": "uk-nihr-global-health-south-asia",
      "title": "NIHR Global Health Research (RIGHT / Groups / Units — South Asia Priority)",
      "funder": "National Institute for Health and Care Research (NIHR, UK)",
      "funderType": "Public Research Council",
      "category": "Healthcare AI",
      "subcategories": [
        "Health Systems",
        "Primary Care Triage",
        "AMR",
        "Climate & Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome",
        "Climate & Remote Sensing"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-03-31",
      "deadlineDisplay": "Recurring Calls (2026–2027 South Asia Priority Focus)",
      "amountMin": 1250000,
      "amountMax": 6000000,
      "amountDisplay": "£1,000,000 – £5,000,000 (3–5 years)",
      "nepalEligibility": "High priority! Starting 2026, NIHR narrowed Global Health Research to South Asia and Sub-Saharan Africa. Requires joint UK Lead + Nepal Co-Lead.",
      "summary": "Large-scale ODA-funded applied health research tackling NCDs, antimicrobial resistance, maternal care, and health system strengthening—including digital health, mHealth triage, and portable diagnostics.",
      "naamiiStrategy": "Co-design bids with existing UK academic collaborators (Oxford, King's College London, UCL, Imperial, Warwick). NIHR strongly rewards capacity building (PhDs/Postdocs hosted in Nepal).",
      "fitScore": 96,
      "url": "https://www.nihr.ac.uk/research-funding/global-health"
    },
    {
      "id": "twas-research-grants-equipment",
      "title": "TWAS Research Grants Programme in Basic Sciences (Individuals & Units)",
      "funder": "The World Academy of Sciences (TWAS / UNESCO) & Sida",
      "funderType": "Multilateral / Science Academy",
      "category": "AI Infrastructure",
      "subcategories": [
        "Scientific Equipment",
        "Compute Hardware",
        "Lab Capacity",
        "MSc Support"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Bioinformatics & Microbiome",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-04-15",
      "deadlineDisplay": "Annual Spring Call (~April 2027)",
      "amountMin": 15000,
      "amountMax": 54000,
      "amountDisplay": "Up to $30,000 (Individuals) / $54,000 (Research Units)",
      "nepalEligibility": "Top priority! Restricted to 66 Science & Technology Lagging Countries (STLCs) — Nepal is explicitly listed.",
      "summary": "One of the few international grants dedicated specifically to purchasing scientific equipment (compute workstations, imaging/sequencing hardware, sensors), consumables, and training MSc students at STLC research institutes.",
      "naamiiStrategy": "Apply as a NAAMII Research Unit to acquire dedicated local GPU servers, edge diagnostic hardware, or bioinformatics lab equipment without heavy consortium overhead.",
      "fitScore": 96,
      "url": "https://twas.org/opportunities/research-grants"
    },
    {
      "id": "isif-asia-apnic-grants",
      "title": "ISIF Asia — Information Society Innovation Fund Grants",
      "funder": "APNIC Foundation",
      "funderType": "Regional Tech Foundation",
      "category": "AI Infrastructure",
      "subcategories": [
        "Digital Infrastructure",
        "Network & Compute",
        "Digital Inclusion",
        "Open Source"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-04-20",
      "deadlineDisplay": "Annual Q1/Q2 Concept Note Window (2027)",
      "amountMin": 30000,
      "amountMax": 150000,
      "amountDisplay": "$30,000 – $150,000 USD (Inclusion, Infrastructure & Impact)",
      "nepalEligibility": "Directly eligible for registered non-profit and research organizations in Nepal (APNIC Asia-Pacific service region).",
      "summary": "Funds technical research, open-source infrastructure deployments, network security, community connectivity, and digital inclusion innovations across developing Asia-Pacific economies.",
      "naamiiStrategy": "Propose edge-compute tele-health connectivity for rural Nepali municipalities or open-source regional AI/network infrastructure benchmarks.",
      "fitScore": 94,
      "url": "https://apnic.foundation/projects/isif-asia/"
    },
    {
      "id": "nvidia-academic-grant-program",
      "title": "NVIDIA Academic Grant Program (GPU Hardware & Cloud Hours)",
      "funder": "NVIDIA",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "GPU Hardware",
        "H100 Cloud Compute",
        "Medical Imaging",
        "Robotics & Edge AI"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "TOGAI / TrAI (Health AI)",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rotating Quarterly Topic Portals (2026–2027)",
      "amountMin": 15000,
      "amountMax": 100000,
      "amountDisplay": "RTX / Jetson Hardware Grants or up to 32,000+ H100 GPU Hours",
      "nepalEligibility": "Open internationally to full-time faculty/researchers (pair with degree-granting Nepali or international co-PI where portal specifies PhD-granting affiliation).",
      "summary": "Provides physical NVIDIA GPUs (RTX PRO, Jetson edge kits) and Brev/Cloud H100 cluster hours for frontier research in AI training/inference, medical imaging, simulation, and autonomous systems.",
      "naamiiStrategy": "Submit focused proposals on low-bit medical imaging foundation models or Jetson-deployed portable ultrasound triage; co-apply with TU/KU faculty if degree-granting host status is required.",
      "fitScore": 95,
      "url": "https://www.nvidia.com/en-us/industries/higher-education-research/academic-grant-program/"
    },
    {
      "id": "aws-cloud-credit-research",
      "title": "AWS Cloud Credit for Research Program",
      "funder": "Amazon Web Services (AWS)",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "Cloud GPU Credits",
        "Open Datasets",
        "Science-as-a-Service"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling / Always Open (Reviewed quarterly)",
      "amountMin": 5000,
      "amountMax": 50000,
      "amountDisplay": "$5,000 – $50,000+ in AWS Promotional Compute Credits",
      "nepalEligibility": "Open globally to full-time researchers and faculty at accredited academic and non-profit research institutions.",
      "summary": "Supports researchers building cloud-hosted scientific pipelines, training ML/bioinformatics models on EC2 GPU instances, or hosting open medical/climate benchmarks.",
      "naamiiStrategy": "Apply per-project across NAAMII labs to offload heavy GPU training runs and host open Nepali NLP or medical imaging benchmarks without burning cash grant budgets.",
      "fitScore": 93,
      "url": "https://aws.amazon.com/government-education/research-and-technical-computing/cloud-credit-for-research/"
    },
    {
      "id": "google-cloud-research-credits",
      "title": "Google Cloud Research Credits Program",
      "funder": "Google Research / Google Cloud",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "TPU / GPU Compute",
        "Vertex AI",
        "Earth Engine"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision",
        "Climate & Remote Sensing",
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling / Always Open",
      "amountMin": 1000,
      "amountMax": 5000,
      "amountDisplay": "Up to $5,000 GCP Credits (PIs) / $1,000 (PhD Students)",
      "nepalEligibility": "Open to researchers at recognized non-profit research institutes and universities in supported countries.",
      "summary": "Fast-turnaround Google Cloud credits for GPU/TPU compute, BigQuery, Earth Engine climate analysis, and Vertex AI experimentation.",
      "naamiiStrategy": "Stack multiple PI and student credit awards across ANAIS fellows and research groups for rapid prototyping before scaling to larger grants.",
      "fitScore": 92,
      "url": "https://cloud.google.com/edu/researchers"
    },
    {
      "id": "wellcome-discovery-rolling",
      "title": "Wellcome Discovery Research Schemes (Early-Career, Career Dev & Discovery)",
      "funder": "Wellcome Trust (UK)",
      "funderType": "Philanthropic Foundation",
      "category": "Healthcare AI",
      "subcategories": [
        "Biomedical Data Science",
        "Infectious Disease",
        "Pathogen Genomics",
        "Global Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Always Open / Rolling Submissions (2026+ Policy)",
      "amountMin": 500000,
      "amountMax": 4000000,
      "amountDisplay": "£400,000 – £3,500,000+ (Up to 8 years)",
      "nepalEligibility": "Under Wellcome's 2026 rules, Nepal institutions participate strongly as funded Co-Applicant sites in Discovery Awards led by UK or eligible LMIC hub institutions.",
      "summary": "Wellcome transitioned its flagship Discovery Research schemes to always-open rolling deadlines, funding bold, foundational, and methodological breakthroughs in human health, computational biology, and AI diagnostics.",
      "naamiiStrategy": "Team up as a funded Co-Applicant with UK universities (e.g., Oxford/OUCRU network, Imperial, Sanger) to fund multi-year AI/genomics teams and equipment in Kathmandu.",
      "fitScore": 93,
      "url": "https://wellcome.org/grant-funding/schemes"
    },
    {
      "id": "wellcome-climate-infectious-targeted",
      "title": "Wellcome Targeted Calls: Climate & Health / Digital Infectious Disease Tools",
      "funder": "Wellcome Trust (UK)",
      "funderType": "Philanthropic Foundation",
      "category": "Healthcare AI",
      "subcategories": [
        "Climate & Health",
        "Dengue & Vector Surveillance",
        "Open-Source Health Software"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-30",
      "deadlineDisplay": "Periodic Targeted RFPs (2026–2027)",
      "amountMin": 500000,
      "amountMax": 2200000,
      "amountDisplay": "£500,000 – £2,000,000",
      "nepalEligibility": "Targeted global programmes (Mental Health, Climate & Health, Infectious Disease) explicitly allow direct Lead Applicants from LMICs including Nepal.",
      "summary": "Mission-driven calls funding open-source digital public health modeling, AI-driven vector-borne outbreak forecasting, and living evidence synthesis hubs in high-burden regions.",
      "naamiiStrategy": "Nepal's steep altitudinal climate gradient (Terai to Himalayas) makes it a sentinel site for dengue/malaria expansion—combine remote sensing ML with epidemiological modeling.",
      "fitScore": 95,
      "url": "https://wellcome.org/grant-funding"
    },
    {
      "id": "grand-challenges-equitable-ai",
      "title": "Global Grand Challenges — Catalyzing Equitable AI for Global Health",
      "funder": "Gates Foundation & Grand Challenges Network",
      "funderType": "Philanthropic Foundation",
      "category": "Healthcare AI",
      "subcategories": [
        "LLMs in Healthcare",
        "Frontline Health Workers",
        "Maternal & Neonatal Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-03-15",
      "deadlineDisplay": "Periodic Open RFPs (Watch Q1/Q2 2027)",
      "amountMin": 100000,
      "amountMax": 500000,
      "amountDisplay": "$100,000 (Seed) – $500,000 (Scale)",
      "nepalEligibility": "Directly open to LMIC non-profits, research institutes, and universities; typically 80%+ of awards go directly to LMIC-led organizations.",
      "summary": "Backs locally owned AI/LLM and multimodal decision-support pilots improving Female Community Health Volunteer (FCHV) workflows, clinical triage, and public health communication in local languages.",
      "naamiiStrategy": "Combine Nepali voice/NLP interfaces with TrAI Lab's clinical triage protocols tailored for Nepal's Female Community Health Volunteers (FCHVs).",
      "fitScore": 97,
      "url": "https://gcgh.grandchallenges.org/"
    },
    {
      "id": "grand-challenges-canada-climate-health",
      "title": "Grand Challenges Canada — Stars in Global Health & Transition to Scale",
      "funder": "Grand Challenges Canada (Funded by Government of Canada)",
      "funderType": "Bilateral Innovation Fund",
      "category": "Healthcare AI",
      "subcategories": [
        "Climate-Responsive Care",
        "Youth Mental Health",
        "Point-of-Care Diagnostics"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-04-10",
      "deadlineDisplay": "Periodic Calls via Fluxx Portal (2026–2027)",
      "amountMin": 100000,
      "amountMax": 1500000,
      "amountDisplay": "CAD $100,000 – $250,000 (Seed) / up to $2M (Scale)",
      "nepalEligibility": "Legally incorporated non-profits and research institutes in Nepal are directly eligible across Global Health and Climate-Health streams.",
      "summary": "Supports bold, locally led health innovations integrating scientific/AI breakthroughs with social and clinical delivery—particularly climate-health early warning, maternal care, and youth mental health.",
      "naamiiStrategy": "Strong avenue to take validated NAAMII prototypes (e.g., low-cost ophthalmic/chest screening or heat/air-quality health alerts) from lab validation into district hospital deployment.",
      "fitScore": 94,
      "url": "https://www.grandchallenges.ca/funding-opportunities/"
    },
    {
      "id": "mozilla-fellowships-2027",
      "title": "Mozilla Foundation Fellowships (2027–2028 Cohort)",
      "funder": "Mozilla Foundation",
      "funderType": "Tech Philanthropy",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Trustworthy AI",
        "Public-Interest Tech",
        "AI Governance & Health Equity"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Education & ANAIS"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-12-20",
      "deadlineDisplay": "Est. Dec 2027 (Last cycle closed 2026-12-20)",
      "amountMin": 100000,
      "amountMax": 125000,
      "amountDisplay": "Up to $125,000 USD (Stipend + Research Supplements)",
      "nepalEligibility": "Open globally with strong representation from the Global South across Embedded (with civil society hosts) and Independent tracks.",
      "summary": "Supports tech leaders, researchers, and builders working on open-source AI auditing, dataset equity, health data governance, and public-interest AI tools.",
      "naamiiStrategy": "NAAMII researchers can apply individually on the Independent track, or NAAMII can explore serving as a Global South research host organization.",
      "fitScore": 93,
      "url": "https://foundation.mozilla.org/en/fellowships/"
    },
    {
      "id": "gsma-innovation-fund-ai",
      "title": "GSMA Innovation Fund (AI-Enabled Impact & Digital Inclusion)",
      "funder": "GSMA Mobile for Development & UK FCDO",
      "funderType": "Bilateral / Industry Fund",
      "category": "AI Infrastructure",
      "subcategories": [
        "Mobile & Edge AI",
        "Digital Inclusion",
        "Socio-Economic Resilience"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-12-15",
      "deadlineDisplay": "Est. Dec 2027 (Last cycle closed 2026-12-15)",
      "amountMin": 125000,
      "amountMax": 315000,
      "amountDisplay": "£100,000 – £250,000 GBP",
      "nepalEligibility": "Nepal is an ODA-eligible country explicitly covered by UK FCDO-backed GSMA Innovation Fund rounds (requires enterprise/social-venture lead or implementation partner).",
      "summary": "Funds mobile-delivered AI, voice/NLP, and data-driven solutions improving climate resilience, health/financial inclusion, and digital access for underserved populations in LMICs.",
      "naamiiStrategy": "Partner as the core AI R&D partner alongside a Nepali fintech, agri-tech, or digital health enterprise (e.g., eSewa/F1Soft/YoungInnovations ecosystem).",
      "fitScore": 88,
      "url": "https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/gsma-innovation-fund/"
    },
    {
      "id": "nih-fogarty-mhealth-ai",
      "title": "NIH Fogarty: Mobile Health & AI Innovations for LMICs (R21/R33)",
      "funder": "NIH / Fogarty International Center, NIBIB & NIMH",
      "funderType": "Public Research Council",
      "category": "Healthcare AI",
      "subcategories": [
        "mHealth",
        "Point-of-Care Imaging",
        "Clinical Triage"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-02-21",
      "deadlineDisplay": "Annual Cycles (Check active PAR notices for 2027)",
      "amountMin": 275000,
      "amountMax": 750000,
      "amountDisplay": "Up to $275K (R21 Phase) + $500K+ (R33 Scale Phase)",
      "nepalEligibility": "Eligible as Foreign Lead Institution on select Fogarty FOAs or as Multiple-PI (MPI) partner with a US university; adhere to NIH foreign subaward guidelines.",
      "summary": "Supports milestone-driven R21/R33 engineering and clinical validation of smartphone-based diagnostics, portable imaging AI, and behavioral/clinical mHealth tools in LMICs.",
      "naamiiStrategy": "Strong fit for NAAMII's low-cost ophthalmology, fetal/point-of-care ultrasound, and chest radiography AI tools co-developed with Nepali teaching hospitals and US academic partners.",
      "fitScore": 95,
      "url": "https://www.fic.nih.gov/Programs/Pages/mhealth.aspx"
    },
    {
      "id": "who-tdr-implementation-grants",
      "title": "WHO / TDR Implementation Research & Digital Health Small Grants",
      "funder": "WHO Special Programme for Research & Training in Tropical Diseases (TDR) / SEARO",
      "funderType": "UN / Multilateral",
      "category": "Healthcare AI",
      "subcategories": [
        "Implementation Science",
        "Tropical Diseases",
        "AMR",
        "Rural Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-01",
      "deadlineDisplay": "Periodic Regional SEARO / Global Calls (2026–2027)",
      "amountMin": 15000,
      "amountMax": 50000,
      "amountDisplay": "$15,000 – $50,000 USD",
      "nepalEligibility": "Exclusively open to researchers and institutions based in LMICs within the relevant WHO region (Nepal is in WHO SEARO).",
      "summary": "Targeted implementation research grants addressing infectious diseases of poverty (TB, dengue, visceral leishmaniasis, AMR) and digital health integration in primary care.",
      "naamiiStrategy": "Builds directly on NAAMII's existing Project Collaboration Agreement with WHO SEARO; great mechanism for junior PIs to lead independent field validation studies.",
      "fitScore": 95,
      "url": "https://tdr.who.int/grants"
    },
    {
      "id": "owsd-early-career-fellowship",
      "title": "OWSD Early Career Fellowship (Women Scientists in STLCs)",
      "funder": "Organization for Women in Science for the Developing World (UNESCO / IDRC)",
      "funderType": "Multilateral / Science Academy",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Women in STEM",
        "Lab Equipment",
        "Research Group Leadership"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome",
        "Fundamental ML, NLP & Vision",
        "AI Infra & Compute"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-04-30",
      "deadlineDisplay": "Monitor 2027 Intake Window",
      "amountMin": 40000,
      "amountMax": 50000,
      "amountDisplay": "Up to $50,000 USD (Includes Equipment & Local Lab Setup)",
      "nepalEligibility": "Nepal is an eligible Science & Technology Lagging Country (STLC). Open to women PhDs in STEM employed at Nepali research/academic institutes.",
      "summary": "Prestigious 2–3 year award enabling women PhD scientists in STLCs to establish local research groups, purchase workstation/laboratory hardware, and build industry/clinical links.",
      "naamiiStrategy": "High-impact grant for women PhD researchers at NAAMII—funds physical GPU/lab equipment that stays permanently at the host institute in Nepal.",
      "fitScore": 96,
      "url": "https://owsd.net/career-development/early-career-fellowship"
    },
    {
      "id": "google-org-ai-science-impact",
      "title": "Google.org Impact Challenges (AI for Science & Global Goals)",
      "funder": "Google.org",
      "funderType": "Corporate Philanthropy",
      "category": "Healthcare AI",
      "subcategories": [
        "AI for Science",
        "Public Health",
        "Climate Resilience",
        "Engineering Pro-Bono"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing",
        "Bioinformatics & Microbiome",
        "AI Infra & Compute"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-06-15",
      "deadlineDisplay": "Periodic Global Open Calls (2026–2027)",
      "amountMin": 500000,
      "amountMax": 3000000,
      "amountDisplay": "$500,000 – $3,000,000 USD + Google Cloud Credits & Fellows",
      "nepalEligibility": "Registered non-profit research institutes and NGOs in Nepal are directly eligible.",
      "summary": "Multi-million dollar philanthropic challenges backing organizations using AI to achieve scientific breakthroughs in life sciences, global health diagnostics, and climate/disaster resilience.",
      "naamiiStrategy": "Highlight NAAMII's track record as Nepal's premier non-profit AI research institute and prior Google ecosystem engagement; propose open-source South Asian health or Himalayan cryosphere models.",
      "fitScore": 94,
      "url": "https://www.google.org/"
    },
    {
      "id": "amazon-research-awards",
      "title": "Amazon Research Awards (ARA)",
      "funder": "Amazon Science",
      "funderType": "Corporate Tech / Compute",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Computer Vision",
        "Agentic AI",
        "AI Safety & Fairness",
        "Sustainability"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "AI Infra & Compute",
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-07",
      "deadlineDisplay": "Biannual Calls (Spring ~May 2027 & Fall ~Nov 2027)",
      "amountMin": 80000,
      "amountMax": 120000,
      "amountDisplay": "Up to $80,000 Unrestricted Gift + $40,000 AWS Credits",
      "nepalEligibility": "Open to full-time faculty and principal investigators at academic institutions and recognized non-profit research organizations worldwide.",
      "summary": "Provides unrestricted cash gifts plus AWS promotional credits for 1-year open-source research across computer vision, fairness/auditing, ML theory, healthcare/sustainability, and automated reasoning.",
      "naamiiStrategy": "Target Spring/Fall tracks aligned with NAAMII's strengths in robust computer vision under domain shift, low-resource fairness, or medical ML.",
      "fitScore": 91,
      "url": "https://www.amazon.science/research-awards"
    },
    {
      "id": "microsoft-ai-for-good-lab",
      "title": "Microsoft AI for Good Lab — Azure Compute & Collaborative Research",
      "funder": "Microsoft Philanthropies / AI for Good Research Lab",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "Azure GPU Credits",
        "AI for Health",
        "AI for Earth",
        "Glacier & Flood ML"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling / Periodic Thematic RFPs",
      "amountMin": 15000,
      "amountMax": 150000,
      "amountDisplay": "Substantial Azure GPU Compute Credits + Joint Engineering",
      "nepalEligibility": "Open to non-profit research institutes, NGOs, and universities worldwide.",
      "summary": "Couples high-end Azure GPU cloud compute with joint collaboration alongside Microsoft AI for Good data scientists on retinopathy/radiology screening, maternal health, biodiversity, and glacier/flood risk.",
      "naamiiStrategy": "Strong fit for both TOGAI (ophthalmic/radiology screening) and Himalayan glacial lake outburst flood (GLOF) / Earth observation ML.",
      "fitScore": 92,
      "url": "https://www.microsoft.com/en-us/research/group/ai-for-good-research-lab/"
    },
    {
      "id": "meta-llama-impact-grants",
      "title": "Meta Llama Impact Grants & APAC Innovation Awards",
      "funder": "Meta AI",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "Open-Weights LLMs",
        "Nepali NLP",
        "Public Health & Education"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-06-30",
      "deadlineDisplay": "Periodic Global & APAC Cycles (2026–2027)",
      "amountMin": 50000,
      "amountMax": 500000,
      "amountDisplay": "$50,000 – $500,000 USD",
      "nepalEligibility": "Non-profits, academic/research institutions, and organizations in eligible APAC countries are eligible.",
      "summary": "Supports organizations fine-tuning and deploying open-source Llama models for high-impact social applications in healthcare, education, agriculture, and underserved languages.",
      "naamiiStrategy": "Pitch fine-tuned Nepali/Maithili Llama clinical communication assistants or AI tutoring infrastructure building on NAAMII's UDAAN & ANAIS reach.",
      "fitScore": 91,
      "url": "https://ai.meta.com/llama/llama-impact-grants/"
    },
    {
      "id": "royal-society-international-exchanges",
      "title": "Royal Society International Exchanges (Global Round)",
      "funder": "The Royal Society (UK)",
      "funderType": "Science Academy",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Seed Collaboration",
        "Bilateral Travel",
        "Computer Science & Bio-AI"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Open Now",
      "deadline": "2027-03-11",
      "deadlineDisplay": "3 Rounds/Year (March, June, Autumn)",
      "amountMin": 15000,
      "amountMax": 15500,
      "amountDisplay": "Up to £12,000 (2 years travel & consumables)",
      "nepalEligibility": "Open to any overseas non-profit/academic research co-applicant partnering with a UK-based scientist.",
      "summary": "Flexible bilateral seed grant funding research visits, student/postdoc exchanges, and exploratory experiments across mathematics, computer science, engineering, and biological sciences.",
      "naamiiStrategy": "High success-rate seed mechanism to bring UK collaborators to Kathmandu (e.g., around ANAIS) and co-author pilot papers ahead of £1M+ NIHR or Wellcome bids.",
      "fitScore": 90,
      "url": "https://royalsociety.org/grants/international-exchanges/"
    },
    {
      "id": "hfsp-research-grants-2027",
      "title": "Human Frontier Science Program (HFSP) — Research Grants",
      "funder": "International Human Frontier Science Program Organization",
      "funderType": "Multilateral Science Org",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Computational Biology",
        "Complex Systems",
        "Bio-AI & Neuroscience"
      ],
      "naamiiGroups": [
        "Bioinformatics & Microbiome",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-03-18",
      "deadlineDisplay": "LOI ~March 2027 (Full Proposal Sept 2027)",
      "amountMin": 900000,
      "amountMax": 1500000,
      "amountDisplay": "$300,000 – $500,000/yr per team for 3 years",
      "nepalEligibility": "Principal Applicant must be in an HFSP member country (e.g., India, EU, UK, US, Japan, Switzerland), while Co-PIs can be based in ANY country including Nepal with full budget share.",
      "summary": "Prestigious basic-science grants supporting novel, intercontinental teams combining mathematics, physics, and machine learning with fundamental biology and microbiome/neuroscience.",
      "naamiiStrategy": "Join a 3-country interdisciplinary team (e.g., Switzerland/Japan/India + NAAMII Nepal) bringing mathematical modeling and ML to frontier biological questions.",
      "fitScore": 89,
      "url": "https://www.hfsp.org/funding/hfsp-funding/research-grants"
    },
    {
      "id": "pfizer-global-health-innovation",
      "title": "The Pfizer Foundation — Global Health Innovation Grants (GHIG)",
      "funder": "The Pfizer Foundation & Innovations in Healthcare",
      "funderType": "Corporate Philanthropy",
      "category": "Healthcare AI",
      "subcategories": [
        "Primary Care Delivery",
        "Infectious Diseases & AMR",
        "Oncology & Maternal Health"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-20",
      "deadlineDisplay": "Annual Cycle (Watch Spring 2027)",
      "amountMin": 100000,
      "amountMax": 100000,
      "amountDisplay": "$100,000 USD (1 year + Accelerator Capacity Support)",
      "nepalEligibility": "Directly open to non-profit organizations and social enterprises operating in Low- and Lower-Middle-Income Countries including Nepal.",
      "summary": "Supports locally driven healthcare delivery innovations—including AI triage, digital diagnostics, and AMR tracking—that strengthen primary care quality in LMICs.",
      "naamiiStrategy": "Focus on deployment-stage tools inside Nepali community hospitals with measurable patient throughput and diagnostic accuracy metrics.",
      "fitScore": 91,
      "url": "https://innovationsinhealthcare.org/"
    },
    {
      "id": "czi-biomedical-imaging-open-science",
      "title": "Chan Zuckerberg Initiative (CZI) — Biomedical Imaging & AI Biology RFAs",
      "funder": "Chan Zuckerberg Initiative",
      "funderType": "Tech Philanthropy",
      "category": "Healthcare AI",
      "subcategories": [
        "Medical & Microscopy Imaging",
        "Open-Source Bio Software",
        "Single-Cell AI"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome",
        "AI Infra & Compute"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-06-01",
      "deadlineDisplay": "Periodic Targeted RFAs (2026–2027)",
      "amountMin": 150000,
      "amountMax": 500000,
      "amountDisplay": "$150,000 – $500,000 USD",
      "nepalEligibility": "Global non-profit research institutions (foreign equivalents to 501(c)(3)) are eligible on CZI's international Science & Imaging RFAs.",
      "summary": "Funds open-source biomedical imaging tools, low-cost microscopy AI, single-cell computational biology, and expanding global bioimaging expertise in underrepresented regions.",
      "naamiiStrategy": "Strong match for NAAMII's medical imaging & computational biology groups—especially open-source Python packages and LMIC imaging hub capacity.",
      "fitScore": 90,
      "url": "https://chanzuckerberg.com/grants-ventures/resources/"
    },
    {
      "id": "wellcome-leap-challenge-programs",
      "title": "Wellcome Leap — Breakthrough Health & Bio-AI Challenge Programs",
      "funder": "Wellcome Leap",
      "funderType": "ARPA-Style Health Fund",
      "category": "Healthcare AI",
      "subcategories": [
        "High-Risk Bio-AI",
        "Human Microbiome",
        "Women's Health",
        "Surgical & Clinical AI"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-04-01",
      "deadlineDisplay": "Rolling Program Announcements (30-day Abstract Windows)",
      "amountMin": 500000,
      "amountMax": 3000000,
      "amountDisplay": "$500,000 – $3,000,000+ (Milestone-based R&D contract)",
      "nepalEligibility": "Open globally to universities, non-profit research institutes, and companies willing to sign the Wellcome Leap Master Academic Research Funding Agreement.",
      "summary": "ARPA-style, fast-contracting multi-million dollar programs funding unconventional, quantitative, and AI-enabled breakthroughs in women's health, resilient microbiomes, and clinical care.",
      "naamiiStrategy": "Pre-review Wellcome Leap's standard Master Research Agreement so NAAMII can respond rapidly within the 30-day abstract window when relevant bio-AI topics drop.",
      "fitScore": 89,
      "url": "https://wellcomeleap.org/programs/"
    },
    {
      "id": "jpal-paie-ai-evidence",
      "title": "J-PAL Project AI Evidence (PAIE) — LMIC Scholars & Pilot RCT Grants",
      "funder": "Abdul Latif Jameel Poverty Action Lab (J-PAL)",
      "funderType": "Academic Evaluation Network",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "AI Impact Evaluation",
        "Randomized Controlled Trials",
        "Health & Education AI"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-03-30",
      "deadlineDisplay": "Periodic Cohort & Pilot Calls (2026–2027)",
      "amountMin": 10000,
      "amountMax": 75000,
      "amountDisplay": "$10,000 – $75,000 Seed/Pilot Grants + J-PAL Mentorship",
      "nepalEligibility": "Designed specifically for PhD researchers residing and holding research appointments in LMICs in Asia and Africa.",
      "summary": "Supports LMIC-based researchers with training, J-PAL affiliate mentorship, and pilot funding to run randomized evaluations (RCTs) measuring real-world impacts of social-good AI deployments.",
      "naamiiStrategy": "Evaluate the causal real-world impact of NAAMII's UDAAN AI education tracks on youth employment or TrAI clinical decision tools on patient outcomes.",
      "fitScore": 92,
      "url": "https://www.povertyactionlab.org/"
    },
    {
      "id": "openai-researcher-access",
      "title": "OpenAI Researcher Access Program",
      "funder": "OpenAI",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "API Credits",
        "Multilingual Safety",
        "Clinical LLM Benchmarking"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling / Reviewed Quarterly",
      "amountMin": 1000,
      "amountMax": 5000,
      "amountDisplay": "Up to $1,000+ in Subsidized OpenAI API Credits",
      "nepalEligibility": "Open globally to academic and non-profit researchers.",
      "summary": "Provides free API credits to study responsible AI deployment, multilingual fairness, safety evaluations, and societal/clinical impacts in underrepresented contexts.",
      "naamiiStrategy": "Use for benchmarking frontier model hallucinations and cultural/clinical safety in Nepali and South Asian medical queries.",
      "fitScore": 87,
      "url": "https://openai.com/form/researcher-access-program/"
    },
    {
      "id": "anthropic-researcher-access-science",
      "title": "Anthropic External Researcher Access & Claude for Science",
      "funder": "Anthropic",
      "funderType": "Corporate Tech / Compute",
      "category": "AI Infrastructure",
      "subcategories": [
        "API Credits",
        "AI Safety & Alignment",
        "AI for Science"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Fundamental ML, NLP & Vision",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Compute / Hardware",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling (Reviewed 1st Monday of every month)",
      "amountMin": 1000,
      "amountMax": 10000,
      "amountDisplay": "$1,000+ API Credits (Scale tiers for AI-for-Science PIs)",
      "nepalEligibility": "Open to verified non-profit and academic research investigators.",
      "summary": "Monthly-reviewed API credit awards supporting AI safety, interpretability, alignment, and scientific discovery in biology and medicine.",
      "naamiiStrategy": "Fast monthly review makes it ideal for student/fellow thesis benchmarks in mechanistic interpretability and low-resource alignment.",
      "fitScore": 87,
      "url": "https://www.anthropic.com/research"
    },
    {
      "id": "unicef-venture-fund-open-ai",
      "title": "UNICEF Venture Fund (Open-Source Frontier Tech & AI)",
      "funder": "UNICEF Office of Innovation",
      "funderType": "UN / Multilateral",
      "category": "Healthcare AI",
      "subcategories": [
        "Open-Source AI",
        "Child & Maternal Health",
        "FemTech",
        "EdTech"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Education & ANAIS"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-04-25",
      "deadlineDisplay": "Periodic Themed Cohorts (2026–2027)",
      "amountMin": 50000,
      "amountMax": 100000,
      "amountDisplay": "Up to $100,000 USD (Equity-Free)",
      "nepalEligibility": "Nepal is a UNICEF programme country. Lead applicant must be a locally registered for-profit startup committed to open-source licensing (NAAMII can partner or spin out).",
      "summary": "Equity-free seed funding and mentorship for open-source AI, data science, and digital public goods improving maternal/child health, assistive tech, and youth learning.",
      "naamiiStrategy": "Co-apply with a Nepali spin-out or tech implementation partner to commercialize/scale open-source child health or learning tools developed at NAAMII.",
      "fitScore": 86,
      "url": "https://www.unicefventurefund.org/"
    },
    {
      "id": "giz-fair-forward-dpg",
      "title": "BMZ / GIZ FAIR Forward & Digital Public Goods Partnerships",
      "funder": "BMZ / GIZ Germany & Digital Public Goods Ecosystem",
      "funderType": "Bilateral Development Agency",
      "category": "AI Infrastructure",
      "subcategories": [
        "Open Voice & NLP",
        "Digital Public Infrastructure",
        "Ethical AI Policy"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "AI Infra & Compute",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-05-15",
      "deadlineDisplay": "Periodic Tenders & Ecosystem Calls (2026–2027)",
      "amountMin": 50000,
      "amountMax": 250000,
      "amountDisplay": "€50,000 – €250,000 (Grants & Technical Tenders)",
      "nepalEligibility": "Open to Asian and African open-source AI builders, research institutes, and digital public goods maintainers.",
      "summary": "Backs open, non-discriminatory AI training data, local-language voice tech (e.g., Common Voice ecosystems), climate/agri AI, and sovereign AI capacity in developing economies.",
      "naamiiStrategy": "Register open-source NAAMII health and NLP tools on the Digital Public Goods Registry (DPGA) to unlock DPG-aligned philanthropic and bilateral tenders.",
      "fitScore": 90,
      "url": "https://www.bmz-digital.global/en/overview-of-initiatives/fair-forward/"
    },
    {
      "id": "google-gara-academic-awards",
      "title": "Google Academic Research Awards (GARA)",
      "funder": "Google Research",
      "funderType": "Corporate Tech / Compute",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Trustworthy AI",
        "Climate & Health",
        "Computing Frontiers"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-07-30",
      "deadlineDisplay": "Annual Summer Cycle (~July/Aug 2027)",
      "amountMin": 60000,
      "amountMax": 100000,
      "amountDisplay": "Up to $100,000 USD Unrestricted Gift",
      "nepalEligibility": "Requires PI at a degree-granting institution (co-apply jointly with Tribhuvan Univ., Kathmandu Univ., or international university co-PIs).",
      "summary": "Global annual RFP funding fundamental and applied computing research aligned with societal impact, health equity, sustainability, and ML security.",
      "naamiiStrategy": "Pair a NAAMII research lead with a joint faculty appointment or Co-PI at KU/TU or an international partner university.",
      "fitScore": 87,
      "url": "https://research.google/programs-and-events/google-academic-research-awards/"
    },
    {
      "id": "apnic-research-fellowships",
      "title": "APNIC Foundation — Internet & Digital Infrastructure Research Fellowships",
      "funder": "APNIC Foundation",
      "funderType": "Regional Tech Foundation",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Digital Infrastructure Policy",
        "Compute & Connectivity",
        "Cybersecurity"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Education & ANAIS"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-05-10",
      "deadlineDisplay": "Periodic Calls (2026–2027)",
      "amountMin": 10000,
      "amountMax": 10000,
      "amountDisplay": "$10,000 USD Stipend (4–8 months)",
      "nepalEligibility": "Directly open to researchers based in APNIC Asia-Pacific economies including Nepal.",
      "summary": "Supports 4–8 month empirical technical and policy research mapping internet resilience, local data center/compute readiness, and rural connectivity in Asia-Pacific.",
      "naamiiStrategy": "Great focused grant for a NAAMII researcher to publish an authoritative whitepaper on Nepal's Sovereign AI Compute & Healthcare Data Infrastructure readiness.",
      "fitScore": 89,
      "url": "https://apnic.foundation/"
    },
    {
      "id": "fondation-botnar-youth-digital-health",
      "title": "Fondation Botnar — AI, Digital Health & Adolescent Wellbeing",
      "funder": "Fondation Botnar (Switzerland)",
      "funderType": "Philanthropic Foundation",
      "category": "Healthcare AI",
      "subcategories": [
        "Youth Mental Health",
        "Urban Digital Health",
        "Participatory AI"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Education & ANAIS"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-06-30",
      "deadlineDisplay": "Strategic & Intermediary Network Calls (2026–2027)",
      "amountMin": 200000,
      "amountMax": 1000000,
      "amountDisplay": "CHF 200,000 – CHF 1,000,000+",
      "nepalEligibility": "Funds LMIC initiatives via regional consortia and global intermediary calls (e.g., Being Initiative, Grand Challenges, WHO/UNICEF youth partnerships).",
      "summary": "Invests at the intersection of AI, digital transformation, human rights, and young people's physical and mental wellbeing in growing LMIC cities.",
      "naamiiStrategy": "Connect NAAMII's youth network (UDAAN / ANAIS) with mental health and digital wellbeing researchers in Nepal and Switzerland.",
      "fitScore": 86,
      "url": "https://www.fondationbotnar.org/"
    },
    {
      "id": "mcgovern-foundation-ai-social-good",
      "title": "Patrick J. McGovern Foundation — Data & AI Accelerator / Grants",
      "funder": "Patrick J. McGovern Foundation",
      "funderType": "Tech Philanthropy",
      "category": "AI Infrastructure",
      "subcategories": [
        "Non-Profit Data Infra",
        "Health Equity",
        "Climate & Crisis AI"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-07-15",
      "deadlineDisplay": "Annual Data & Society Accelerator Open Call + Strategic Grants",
      "amountMin": 100000,
      "amountMax": 750000,
      "amountDisplay": "Accelerator Cohort + Technical/Cloud Grants ($100K–$750K+)",
      "nepalEligibility": "Global non-profits (with 501(c)(3) equivalency) are eligible for the open Data & Society Accelerator and strategic grantmaking.",
      "summary": "Backs public-purpose AI infrastructure, ethical data engineering, health equity diagnostics, and climate crisis readiness for mission-driven non-profits.",
      "naamiiStrategy": "Enter via the open Data & Society Accelerator cohort to build direct donor relationship for larger multi-year institutional infrastructure grants.",
      "fitScore": 88,
      "url": "https://www.mcgovern.org/"
    },
    {
      "id": "schmidt-sciences-ai2050",
      "title": "Schmidt Sciences — AI2050 & Trustworthy AI Solicitations",
      "funder": "Schmidt Sciences",
      "funderType": "Tech Philanthropy",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Beneficial AI",
        "Global South AI Equity",
        "Interpretability & Science"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-06-01",
      "deadlineDisplay": "Periodic Solicitations & Virtual Institute RFPs (2026–2027)",
      "amountMin": 100000,
      "amountMax": 1000000,
      "amountDisplay": "$100,000 – $1,000,000+",
      "nepalEligibility": "Global researchers and non-profit research institutes are eligible on open Schmidt Sciences RFPs (check individual solicitation rules).",
      "summary": "Supports ambitious technical and multidisciplinary research ensuring AI benefits society by 2050—including solving hard problems in global health access, scientific discovery, and model reliability.",
      "naamiiStrategy": "Monitor Schmidt Sciences' open RFPs in Trustworthy AI, Climate, and AI in Science, emphasizing real-world deployment challenges unique to LMICs.",
      "fitScore": 86,
      "url": "https://www.schmidtsciences.org/"
    },
    {
      "id": "nhrc-nepal-health-grants",
      "title": "Nepal Health Research Council (NHRC) — National Health Research Grants",
      "funder": "Nepal Health Research Council (Government of Nepal)",
      "funderType": "National Government Body",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "National Health Priority",
        "Clinical Digital Pilots",
        "IRB / ERB Ecosystem"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-08-15",
      "deadlineDisplay": "Annual Nepali Fiscal Year Calls (Provincial, Postgrad & National)",
      "amountMin": 1500,
      "amountMax": 12000,
      "amountDisplay": "NPR 200,000 – NPR 1,500,000",
      "nepalEligibility": "Exclusively for Nepali citizens and Nepal-registered health/research institutions.",
      "summary": "Provides national seed funding for priority public health, NCD, infectious disease, and digital health studies in Nepal, alongside national Ethical Review Board (ERB) governance.",
      "naamiiStrategy": "Use NHRC grants for junior researchers to gather local clinical baseline data in Nepali hospitals, strengthening subsequent $500K+ EVAH, NIHR, or Fogarty proposals.",
      "fitScore": 90,
      "url": "https://nhrc.gov.np/"
    },
    {
      "id": "nast-ugc-nepal-innovation-grants",
      "title": "NAST Young Scientist / Innovation & UGC Nepal Collaborative Research Grants",
      "funder": "NAST & University Grants Commission (UGC) Nepal",
      "funderType": "National Government Body",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Young Scientists",
        "National S&T Innovation",
        "University Collaboration"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Upcoming",
      "deadline": "2027-09-01",
      "deadlineDisplay": "Annual Nepali FY Cycles (FY 2083/84 & 2084/85)",
      "amountMin": 3500,
      "amountMax": 22000,
      "amountDisplay": "NPR 500,000 – NPR 3,000,000",
      "nepalEligibility": "Exclusively for Nepali scientists, innovators, and constituent/affiliated university collaborations.",
      "summary": "NAST funds Young Scientist Research Support, Brain Pooling Fellowships, and Technology Innovation Grants; UGC Nepal funds multi-disciplinary Collaborative Research Grants across Engineering, S&T, and Health.",
      "naamiiStrategy": "Young NAAMII researchers (<40 yrs) can apply directly to NAST Innovation Grants; co-apply with TU/KU departments for UGC Collaborative Research Grants.",
      "fitScore": 89,
      "url": "https://www.nast.gov.np/"
    },
    {
      "id": "spencer-foundation-ai-education",
      "title": "Spencer Foundation — Research Grants on Education & AI",
      "funder": "The Spencer Foundation",
      "funderType": "Philanthropic Foundation",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "AI in Education",
        "Digital Literacy",
        "STEM Pedagogy"
      ],
      "naamiiGroups": [
        "Education & ANAIS",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Direct Lead",
      "status": "Paused / Watch",
      "deadline": "2027-06-30",
      "deadlineDisplay": "Paused Jan–Jun 2027 for Strategic Refresh; Relaunches June 2027",
      "amountMin": 50000,
      "amountMax": 500000,
      "amountDisplay": "$50,000 (Small) – $500,000 (Large)",
      "nepalEligibility": "Non-U.S. non-profit research organizations and universities in Nepal are directly eligible as Lead Institutions (budgets paid in USD).",
      "summary": "Leading global funder of education research, actively supporting empirical studies on AI literacy, equitable computing education, and youth learning ecosystems.",
      "naamiiStrategy": "Status Alert: Competitions are paused Jan–Jun 2027 while Spencer redesigns its grantmaking. Prepare a rigorous study around NAAMII's ANAIS & UDAAN AI education cohorts ready for the June 2027 relaunch!",
      "fitScore": 88,
      "url": "https://www.spencer.org/grant_types/"
    },
    {
      "id": "humboldt-georg-forster-restructure",
      "title": "Georg Forster Research Fellowship (Developing Countries)",
      "funder": "Alexander von Humboldt Foundation (Germany)",
      "funderType": "Public Foundation",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Postdoc & Experienced Mobility",
        "SDG Research",
        "Return Equipment Subsidies"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing",
        "Fundamental ML, NLP & Vision"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Paused / Watch",
      "deadline": null,
      "deadlineDisplay": "Program Restructuring in Progress — Monitor 2027 Relaunch",
      "amountMin": 35000,
      "amountMax": 90000,
      "amountDisplay": "€2,670–€3,170/mo + Return Lab Equipment Subsidies",
      "nepalEligibility": "Designed specifically for researchers from developing countries including Nepal partnering with a German host.",
      "summary": "Supports SDG-aligned research stays in Germany plus long-term alumni return fellowships and institutional equipment subsidies in the researcher's home country.",
      "naamiiStrategy": "Status Alert: Temporarily paused due to German BMZ program redesign. Bookmark and watch the Humboldt portal in 2027 for the successor developing-country fellowship launch.",
      "fitScore": 84,
      "url": "https://www.humboldt-foundation.de/en/apply/sponsorship-programmes/georg-forster-research-fellowship"
    },
    {
      "id": "horizon-cluster4-digital-ai-2027",
      "title": "Horizon Europe Cluster 4: Trustworthy AI, Data & GenAI4EU (2026–2027 Calls)",
      "funder": "European Commission (Horizon Europe Cluster 4 — Digital)",
      "funderType": "Multilateral / EU",
      "category": "AI Infrastructure",
      "subcategories": [
        "Trustworthy AI",
        "Multilingual Foundation Models",
        "Edge & Green AI",
        "Robotics"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "AI Infra & Compute",
        "Climate & Remote Sensing"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Open Now",
      "deadline": "2027-03-18",
      "deadlineDisplay": "2027 Digital Work Programme Windows (Spring & Autumn 2027)",
      "amountMin": 4000000,
      "amountMax": 10000000,
      "amountDisplay": "€4,000,000 – €10,000,000 per consortium (NAAMII share €200K–€500K)",
      "nepalEligibility": "Nepal is automatically eligible for direct European Commission funding as an LMIC beneficiary in Horizon Europe Research & Innovation Actions (RIA).",
      "summary": "Funds frugal/energy-efficient AI, multilingual & culturally diverse LLM evaluation, human-centric robotics, and international AI safety/governance cooperation.",
      "naamiiStrategy": "Leverage NAAMII's existing EU grant execution experience (EU UDAAN project) to reassure European coordinators of NAAMII's financial & audit readiness (PIC registration).",
      "fitScore": 94,
      "url": "https://ec.europa.eu/info/funding-tenders/opportunities/portal/"
    },
    {
      "id": "ukri-british-council-ispf-oda",
      "title": "UK International Science Partnerships Fund (ISPF) — ODA Research & Fellowships",
      "funder": "UKRI, British Council & UK Department for Science, Innovation and Technology",
      "funderType": "Bilateral / Public Research Council",
      "category": "Fundamental & Consortium",
      "subcategories": [
        "Health Tech",
        "Resilient Planet",
        "Transformative AI Tech",
        "Early Career"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing",
        "Education & ANAIS"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Upcoming",
      "deadline": "2027-03-25",
      "deadlineDisplay": "Rolling Bilateral & South Asia Regional Calls (2026–2027)",
      "amountMin": 50000,
      "amountMax": 600000,
      "amountDisplay": "£40,000 (Early Career / Going Global) – £500,000+ (Research Collaborations)",
      "nepalEligibility": "Nepal is an ODA-eligible South Asian country covered across British Council ISPF Early Career Fellowships and UKRI ODA challenge calls.",
      "summary": "Supports UK–LMIC research partnerships and early-career fellowships across four pillars: Resilient Planet, Transformative Technologies (AI/Quantum/Bio), Healthy People, and Tomorrow's Talent.",
      "naamiiStrategy": "Monitor British Council Nepal & UKRI Funding Finder for South Asia ODA cohorts; excellent pathway for joint UK-NAAMII postdoc exchanges and workshops.",
      "fitScore": 91,
      "url": "https://www.ukri.org/what-we-do/international/international-science-partnerships-fund-ispf/"
    },
    {
      "id": "cifar-azrieli-global-scholars",
      "title": "CIFAR Azrieli Global Scholars Program",
      "funder": "CIFAR (Canadian Institute for Advanced Research) & Azrieli Foundation",
      "funderType": "Research Institute / Philanthropy",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Unrestricted Research Support",
        "Learning in Machines & Brains",
        "Healthy Microbiomes"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-11-01",
      "deadlineDisplay": "Annual Autumn Call (~Sept–Nov 2027 for 2028–2030 Cohort)",
      "amountMin": 72000,
      "amountMax": 75000,
      "amountDisplay": "CAD $100,000 Unrestricted Research Support (2 years)",
      "nepalEligibility": "Open to early-career PhD researchers worldwide within the first 5 years of a full-time independent research/academic position.",
      "summary": "Embeds rising research leaders into CIFAR's elite global research programs (including Learning in Machines & Brains, Multiscale Human, and Future Flourishing) with CAD $100K in flexible research funding.",
      "naamiiStrategy": "2027–2029 cohort closed Nov 4, 2026; early-career PIs at NAAMII should prepare applications in Summer 2027 for the next intake.",
      "fitScore": 90,
      "url": "https://cifar.ca/next-generation/global-scholars/"
    },
    {
      "id": "schlumberger-faculty-for-the-future",
      "title": "Schlumberger Foundation — Faculty for the Future (Women in STEM)",
      "funder": "Schlumberger Foundation",
      "funderType": "Corporate Philanthropy",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Women in AI & STEM",
        "PhD & Postdoc Mobility",
        "Brain Circulation"
      ],
      "naamiiGroups": [
        "Fundamental ML, NLP & Vision",
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome",
        "Education & ANAIS"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Upcoming",
      "deadline": "2027-11-05",
      "deadlineDisplay": "Annual Sept–Nov Window (Next opens Sept 1, 2027)",
      "amountMin": 40000,
      "amountMax": 150000,
      "amountDisplay": "Up to $50,000/yr (PhD) or $40,000/yr (Postdoc)",
      "nepalEligibility": "Specifically restricted to women citizens of developing and emerging economies (including Nepal) committed to returning to strengthen STEM research at home.",
      "summary": "Funds PhD and postdoctoral research in computer science, AI, mathematics, and bioengineering at top host universities abroad for women committed to building research capacity in their home countries.",
      "naamiiStrategy": "Strong pipeline for female NAAMII research associates and fellows pursuing doctoral/postdoctoral training abroad with a formal commitment to return as NAAMII PIs.",
      "fitScore": 91,
      "url": "https://www.facultyforthefuture.net/"
    },
    {
      "id": "elsevier-foundation-inclusive-health-awards",
      "title": "The Elsevier Foundation — OWSD Women in Science & Evidence-to-Impact Awards",
      "funder": "The Elsevier Foundation & OWSD / The Lancet",
      "funderType": "Corporate Philanthropy",
      "category": "Fellowships & Capacity",
      "subcategories": [
        "Inclusive Health",
        "Climate Action",
        "Women in Science"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Climate & Remote Sensing"
      ],
      "pathway": "Individual / Fellowship",
      "status": "Open Now",
      "deadline": "2027-02-28",
      "deadlineDisplay": "Annual Q1 Deadlines (~Feb/March 2027 across themed awards)",
      "amountMin": 5000,
      "amountMax": 25000,
      "amountDisplay": "$5,000 – $25,000 USD Cash Awards + Global Visibility",
      "nepalEligibility": "Nepal is explicitly eligible under the Asia-Pacific Developing Country / STLC categories.",
      "summary": "Recurring competitive awards and targeted SDG partnerships recognizing Global South researchers translating health, climate, and computational evidence into policy and clinical impact.",
      "naamiiStrategy": "Track annual Q1 nominations for OWSD-Elsevier Women in Science and Lancet-Elsevier Evidence-to-Impact tracks.",
      "fitScore": 85,
      "url": "https://elsevierfoundation.org/"
    },
    {
      "id": "adb-digital-health-technical-assistance",
      "title": "Asian Development Bank (ADB) — Digital Health & Regional AI Technical Assistance",
      "funder": "Asian Development Bank (ADB) / Digital Technology for Development",
      "funderType": "Multilateral Development Bank",
      "category": "Healthcare AI",
      "subcategories": [
        "National Digital Health",
        "Public Sector AI",
        "Telemedicine Infrastructure"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "AI Infra & Compute",
        "Climate & Remote Sensing"
      ],
      "pathway": "Direct Lead",
      "status": "Rolling",
      "deadline": null,
      "deadlineDisplay": "Rolling CMS Consulting & Technical Assistance Notices",
      "amountMin": 50000,
      "amountMax": 500000,
      "amountDisplay": "$50,000 – $500,000+ (TA Research & Pilot Contracts)",
      "nepalEligibility": "Nepal is an ADB Developing Member Country; Nepali research institutes can register on ADB's Consultant Management System (CMS) as national/regional technical entities.",
      "summary": "Finances sovereign digital transformation, national electronic health architecture, AI diagnostic pilots, and disaster-risk modeling across South Asia.",
      "naamiiStrategy": "Register NAAMII on ADB's CMS portal to bid on Technical Assistance (TA) packages for Nepal Ministry of Health & Population digital health and climate-risk AI studies.",
      "fitScore": 88,
      "url": "https://www.adb.org/what-we-do/themes/digital-technology"
    },
    {
      "id": "ggov-par-26-040-advancing-bioinformatics-translat",
      "title": "Advancing Bioinformatics, Translational Bioinformatics and Computational Biology Research (R01 Clinical Trial Optional)",
      "funder": "U.S. Federal Agency",
      "funderType": "Public Agency (Grants.gov)",
      "category": "Healthcare AI",
      "subcategories": [
        "Global Health & Tech",
        "Auto-Discovered"
      ],
      "naamiiGroups": [
        "TOGAI / TrAI (Health AI)",
        "Bioinformatics & Microbiome"
      ],
      "pathway": "Consortium / Co-PI",
      "status": "Open Now",
      "deadline": "2029-03-05",
      "deadlineDisplay": "2029-03-05",
      "amountMin": 100000,
      "amountMax": 750000,
      "amountDisplay": "See Grants.gov Synopsis",
      "nepalEligibility": "Verify foreign organization eligibility in Section III of the Grants.gov synopsis (direct LMIC award vs. subaward).",
      "summary": "Live federal funding opportunity (PAR-26-040) posted by U.S. Federal Agency matching global health / AI search criteria.",
      "naamiiStrategy": "Auto-discovered via weekly Grants.gov API scan. Ensure SAM.gov UEI registration is active before applying.",
      "fitScore": 86,
      "url": "https://www.grants.gov/search-results-detail/359003",
      "autoDiscovered": true,
      "discoveredAt": "2026-11-16"
    },
    {
      "id": "apnic-announcing-the-2026-isif-asia-grants",
      "title": "Announcing the 2026 ISIF Asia grants",
      "funder": "APNIC Foundation / ISIF Asia",
      "funderType": "Regional Tech Foundation",
      "category": "AI Infrastructure",
      "subcategories": [
        "Asia-Pacific",
        "Digital Infrastructure",
        "Auto-Discovered"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Open Now",
      "deadline": null,
      "deadlineDisplay": "Open Call Announced (See APNIC Foundation post)",
      "amountMin": 30000,
      "amountMax": 150000,
      "amountDisplay": "$10,000 – $150,000 USD (See Call Tier)",
      "nepalEligibility": "Nepal is an eligible APNIC Asia-Pacific economy; registered non-profits and researchers in Nepal can apply directly.",
      "summary": "The APNIC Foundation is pleased to announce the recipients of the 2026 Information Society Innovation Fund (ISIF Asia) grants. Nine projects have been selected, from all over the Asia Pacific. The post Announcing the 2026 ISIF Asia grants appeared first on APNIC Foundation .",
      "naamiiStrategy": "Auto-discovered via weekly APNIC Foundation scan. High fit for NAAMII digital infrastructure and regional research.",
      "fitScore": 92,
      "url": "https://apnic.foundation/announcing-the-2026-isif-asia-grants/",
      "autoDiscovered": true,
      "discoveredAt": "2026-11-23"
    },
    {
      "id": "apnic-announcing-isif-asia-s-2026-ipv6-grants",
      "title": "Announcing ISIF Asia’s 2026 IPv6 grants",
      "funder": "APNIC Foundation / ISIF Asia",
      "funderType": "Regional Tech Foundation",
      "category": "AI Infrastructure",
      "subcategories": [
        "Asia-Pacific",
        "Digital Infrastructure",
        "Auto-Discovered"
      ],
      "naamiiGroups": [
        "AI Infra & Compute",
        "Education & ANAIS"
      ],
      "pathway": "Direct Lead",
      "status": "Open Now",
      "deadline": null,
      "deadlineDisplay": "Open Call Announced (See APNIC Foundation post)",
      "amountMin": 30000,
      "amountMax": 150000,
      "amountDisplay": "$10,000 – $150,000 USD (See Call Tier)",
      "nepalEligibility": "Nepal is an eligible APNIC Asia-Pacific economy; registered non-profits and researchers in Nepal can apply directly.",
      "summary": "The APNIC Foundation is pleased to announce a new round of ISIF Asia IPv6 Deployment grants, following the initial round of 2026 ISIF Asia grants. The post Announcing ISIF Asia’s 2026 IPv6 grants appeared first on APNIC Foundation .",
      "naamiiStrategy": "Auto-discovered via weekly APNIC Foundation scan. High fit for NAAMII digital infrastructure and regional research.",
      "fitScore": 92,
      "url": "https://apnic.foundation/announcing-isif-asias-2026-ipv6-grants/",
      "autoDiscovered": true,
      "discoveredAt": "2026-12-21"
    }
  ]
};
