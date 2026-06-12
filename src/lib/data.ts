export const siteConfig = {
  name: "Vahan Rakshak",
  domain: "vahanrakshak.in",
  url: "https://vahanrakshak.in",
  tagline: "One Stop Solution For Commercial Vehicles",
  description: "Insurance, GPS, Fastag, Passing, Fitness and Permit Services Across Pune District & Maharashtra.",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "info@vahanrakshak.in",
  address: "Office No. 12, 2nd Floor, Rahul Plaza, Near Swargate Bus Stand, Pune — 411037, Maharashtra, India.",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.065534299885!2d73.8567!3d18.5196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEwLjYiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890",
  social: {
    facebook: "https://facebook.com/vahanrakshak",
    instagram: "https://instagram.com/vahanrakshak",
    youtube: "https://youtube.com/@vahanrakshak",
    linkedin: "https://linkedin.com/company/vahanrakshak",
  },
  zohoCrmUrl: "https://crm.zoho.com/crm/WebToLeadForm",
  zohoCrmOrgId: "YOUR_ORG_ID",
};

export const services = [
  {
    slug: "commercial-vehicle-insurance",
    title: "Commercial Vehicle Insurance",
    shortTitle: "Vehicle Insurance",
    description: "Comprehensive and third-party insurance for all commercial vehicles — trucks, tempos, buses, autos, and more. Get instant quotes and quick policy issuance.",
    icon: "Shield",
    color: "#059669",
    features: ["Comprehensive Coverage", "Third-Party Liability", "Fleet Insurance", "Instant Policy Issuance", "Claim Assistance", "Renewal Reminders"],
    process: ["Share vehicle details & requirements", "Compare quotes from top insurers", "Choose best plan & make payment", "Get policy document instantly"],
    faqs: [
      { q: "What types of commercial vehicles do you insure?", a: "We insure all types of commercial vehicles including trucks, tempos, buses, minibuses, autos, tankers, trailers, and heavy commercial vehicles across all RTOs in Maharashtra." },
      { q: "How long does it take to get an insurance policy?", a: "For most standard commercial vehicles, we issue policies within 30-60 minutes after receiving complete documents and payment." },
      { q: "Do you offer fleet insurance?", a: "Yes, we provide fleet insurance packages for businesses with 5 or more vehicles. Fleet policies come with significant discounts and simplified management." },
      { q: "What documents are required for insurance?", a: "You need RC copy, previous policy (for renewal), driving license, and vehicle fitness certificate. For new vehicles, the delivery note and invoice are sufficient." },
    ],
    seo: { title: "Commercial Vehicle Insurance in Pune | Vahan Rakshak", metaDescription: "Get the best commercial vehicle insurance in Pune. Compare quotes from top insurers for trucks, buses, tempos & more. Instant policy issuance at Vahan Rakshak." },
  },
  {
    slug: "vehicle-passing",
    title: "Vehicle Passing",
    shortTitle: "Vehicle Passing",
    description: "Hassle-free vehicle passing and inspection services. We handle RTO passing procedures for commercial vehicles so you can focus on your business.",
    icon: "ClipboardCheck",
    color: "#059669",
    features: ["RTO Passing Assistance", "Document Preparation", "Inspection Scheduling", "End-to-End Support", "All Vehicle Types", "Quick Processing"],
    process: ["Submit vehicle details and documents", "We prepare all RTO paperwork", "Schedule and attend inspection", "Collect passing certificate"],
    faqs: [
      { q: "What is vehicle passing?", a: "Vehicle passing is the mandatory fitness and roadworthiness inspection conducted by the RTO for commercial vehicles. It ensures your vehicle meets all safety and emission standards." },
      { q: "How often does a commercial vehicle need passing?", a: "New commercial vehicles need their first passing after 2 years. Subsequently, passing is required every year for vehicles older than 8 years, and every 6 months for vehicles older than 15 years." },
      { q: "Can you handle the entire passing process?", a: "Yes, we provide end-to-end passing services including document preparation, RTO appointment scheduling, and representing you at the RTO for the inspection." },
      { q: "What if my vehicle fails the passing test?", a: "If your vehicle fails the initial inspection, we will help you identify the issues, get them rectified, and re-schedule the inspection at no extra service charge." },
    ],
    seo: { title: "Commercial Vehicle Passing in Pune | RTO Passing Service | Vahan Rakshak", metaDescription: "Professional vehicle passing and RTO inspection services in Pune. Complete document preparation and end-to-end support for all commercial vehicles at Vahan Rakshak." },
  },
  {
    slug: "fitness-certificate",
    title: "Fitness Certificate",
    shortTitle: "Fitness Certificate",
    description: "Get your commercial vehicle fitness certificate renewed on time. We handle all documentation and RTO procedures to ensure your vehicle stays road-legal.",
    icon: "FileCheck",
    color: "#059669",
    features: ["FC Renewal", "Document Verification", "RTO Liaison", "Expired FC Handling", "All Commercial Vehicles", "Doorstep Service"],
    process: ["Share vehicle & FC details", "Verify and prepare documents", "Submit to RTO for processing", "Receive renewed fitness certificate"],
    faqs: [
      { q: "What is a fitness certificate?", a: "A Fitness Certificate (FC) is a mandatory document issued by the RTO certifying that a commercial vehicle is fit to be driven on public roads. It is different from passing and focuses on overall vehicle condition." },
      { q: "When should I renew my fitness certificate?", a: "You should start the renewal process at least 30 days before the expiry date. Operating a commercial vehicle with an expired fitness certificate can result in heavy fines and vehicle seizure." },
      { q: "What documents are needed for FC renewal?", a: "RC copy, insurance copy, emission test certificate, previous FC, vehicle inspection report, and tax payment receipt are required for fitness certificate renewal." },
      { q: "How long does FC renewal take?", a: "Typically, FC renewal takes 3-7 working days from the date of document submission at the RTO, depending on the RTO workload and vehicle type." },
    ],
    seo: { title: "Fitness Certificate Renewal in Pune | Commercial Vehicle FC | Vahan Rakshak", metaDescription: "Quick fitness certificate renewal for commercial vehicles in Pune. Complete documentation and RTO liaison services. Stay road-legal with Vahan Rakshak." },
  },
  {
    slug: "school-bus-gps-installation",
    title: "School Bus GPS Installation",
    shortTitle: "GPS Installation",
    description: "RTO-compliant GPS tracking system installation for school buses and commercial vehicles. Real-time tracking, route monitoring, and safety alerts for parents and fleet managers.",
    icon: "MapPin",
    color: "#059669",
    features: ["RTO Approved GPS", "Real-Time Tracking", "Speed Alerts", "Route Monitoring", "Parent App Access", "Annual Maintenance"],
    process: ["Select GPS package as per RTO norms", "Schedule installation at your location", "Professional installation & testing", "RTO compliance certificate issued"],
    faqs: [
      { q: "Is GPS mandatory for school buses?", a: "Yes, as per Supreme Court guidelines and RTO rules, all school buses must be equipped with government-approved GPS tracking systems. Non-compliance can result in cancellation of the bus permit." },
      { q: "Which GPS systems do you install?", a: "We install only RTO-approved and AIS-140 certified GPS tracking systems from reputed manufacturers. These meet all government compliance requirements for commercial vehicles." },
      { q: "Can parents track the school bus?", a: "Yes, our GPS systems come with a parent mobile app that shows real-time bus location, estimated arrival time, and route information. Parents also receive notifications when the bus is near." },
      { q: "Do you provide maintenance and support?", a: "Yes, we provide annual maintenance contracts including software updates, hardware replacement (if needed), 24/7 customer support, and on-site troubleshooting." },
    ],
    seo: { title: "School Bus GPS Installation in Pune | RTO Approved GPS | Vahan Rakshak", metaDescription: "RTO-approved GPS installation for school buses in Pune. Real-time tracking, parent app, speed alerts & route monitoring. Professional installation by Vahan Rakshak." },
  },
  {
    slug: "fastag-services",
    title: "Fastag Services",
    shortTitle: "Fastag Services",
    description: "Quick and easy Fastag procurement and recharge for commercial vehicles. Avoid toll queue delays and keep your fleet moving efficiently across India.",
    icon: "CreditCard",
    color: "#059669",
    features: ["New Fastag Issuance", "Fastag Recharge", "Tag Replacement", "Fleet Fastag Management", "All NPCI Banks", "Instant Activation"],
    process: ["Provide vehicle RC & KYC details", "Select Fastag bank and plan", "Make payment and submit documents", "Receive and activate Fastag"],
    faqs: [
      { q: "Is Fastag mandatory for commercial vehicles?", a: "Yes, FASTag has been made mandatory for all commercial vehicles by the Ministry of Road Transport and Highways. Vehicles without a valid FASTag are charged double at toll plazas." },
      { q: "Can I get Fastag for my entire fleet?", a: "Yes, we offer fleet Fastag management services where we can issue and manage Fastag for multiple vehicles under a single corporate account with consolidated billing." },
      { q: "What if my Fastag gets damaged?", a: "We provide Fastag replacement services. Simply bring your vehicle to our office or schedule a visit, and we will replace the damaged tag within 24 hours." },
      { q: "How do I recharge my Fastag?", a: "You can recharge through the FASTag issuer bank app, UPI, net banking, or through us. We also offer auto-recharge facility for fleet customers." },
    ],
    seo: { title: "Fastag Services for Commercial Vehicles in Pune | Vahan Rakshak", metaDescription: "Get new Fastag, recharge, replacement & fleet management for commercial vehicles in Pune. All NPCI banks, instant activation. Visit Vahan Rakshak." },
  },
  {
    slug: "permit-renewal",
    title: "Permit Renewal",
    shortTitle: "Permit Renewal",
    description: "Navigate complex permit renewal processes with ease. We handle national permit, state permit, and contract carriage permit renewals for all commercial vehicle categories.",
    icon: "FileText",
    color: "#059669",
    features: ["National Permit", "State Permit", "Contract Carriage Permit", "Stage Carriage Permit", "Permit Transfer", "All RTO Jurisdictions"],
    process: ["Share existing permit and vehicle details", "We verify eligibility and documents", "Submit application at concerned RTO", "Receive renewed permit certificate"],
    faqs: [
      { q: "What types of permits do you handle?", a: "We handle National Permit, State Permit, Temporary Permit, Special Permit, Contract Carriage Permit, and Stage Carriage Permit renewals for all categories of commercial vehicles." },
      { q: "How long before expiry should I apply for renewal?", a: "We recommend starting the renewal process at least 60 days before the permit expiry date to avoid any lapses and penalties." },
      { q: "Can I operate my vehicle while renewal is pending?", a: "If you have applied for renewal before the expiry date, you can operate with the receipt of the renewal application. However, operating with an expired permit without applying for renewal is illegal." },
      { q: "What is the difference between national and state permit?", a: "A state permit allows operation within a specific state, while a national permit allows operation across India (except J&K and North Eastern states). National permits cost more but offer pan-India access." },
    ],
    seo: { title: "Commercial Vehicle Permit Renewal in Pune | Vahan Rakshak", metaDescription: "Hassle-free permit renewal for commercial vehicles in Pune. National, state, contract carriage & stage carriage permits. Expert RTO liaison by Vahan Rakshak." },
  },
  {
    slug: "rc-transfer",
    title: "RC Transfer",
    shortTitle: "RC Transfer",
    description: "Smooth and quick ownership transfer of commercial vehicles. We handle all RTO paperwork for RC transfer when buying or selling commercial vehicles in Maharashtra.",
    icon: "ArrowRightLeft",
    color: "#059669",
    features: ["Ownership Transfer", "Inter-State Transfer", "RTO Documentation", "Buyer-Seller Coordination", "HP Termination", "No Objection Processing"],
    process: ["Submit sale/purchase documents", "We prepare transfer application", "Visit RTO for transfer processing", "New RC issued to new owner"],
    faqs: [
      { q: "What documents are needed for RC transfer?", a: "For seller: RC, insurance, NOC from financier (if HP), and ID proof. For buyer: ID proof, address proof, form 29, 30, and passport-size photographs." },
      { q: "How long does RC transfer take?", a: "In Maharashtra, RC transfer typically takes 15-30 working days depending on the RTO. We ensure all documents are properly submitted to avoid delays." },
      { q: "Can you handle inter-state RC transfer?", a: "Yes, we handle inter-state RC transfers. This involves obtaining NOC from the original RTO, re-registering the vehicle in the new state RTO, and getting a new RC with the new state number." },
      { q: "What if there is a hypothecation (loan) on the vehicle?", a: "We handle HP termination by coordinating with the financing company, obtaining NOC, and then proceeding with the RC transfer. This process adds approximately 7-10 days." },
    ],
    seo: { title: "Commercial Vehicle RC Transfer in Pune | Ownership Transfer | Vahan Rakshak", metaDescription: "Professional RC transfer services for commercial vehicles in Pune. Intra-state & inter-state transfer, HP termination, complete RTO documentation by Vahan Rakshak." },
  },
  {
    slug: "noc-services",
    title: "NOC Services",
    shortTitle: "NOC Services",
    description: "No Objection Certificate services for commercial vehicles — for inter-state transfer, permit changes, or any RTO requirement. We ensure quick NOC issuance.",
    icon: "Stamp",
    color: "#059669",
    features: ["RTO NOC", "Inter-State NOC", "Financier NOC", "Permit NOC", "Tax Clearance NOC", "Fast Processing"],
    process: ["Provide vehicle and requirement details", "We check for any dues or objections", "Prepare and submit NOC application", "Collect NOC from RTO"],
    faqs: [
      { q: "What is a No Objection Certificate?", a: "A No Objection Certificate (NOC) is a legal document issued by the RTO or financing company stating they have no objection to the transfer or relocation of a vehicle to another jurisdiction or owner." },
      { q: "When do I need an NOC?", a: "You need an NOC when transferring a vehicle to another state, changing the vehicle's registration, selling a financed vehicle, or applying for a new permit on an existing vehicle." },
      { q: "How long does it take to get an NOC?", a: "RTO NOC typically takes 7-15 working days. Financier NOC can be obtained in 3-7 working days depending on the financing company's process." },
      { q: "What is the validity of an NOC?", a: "An RTO NOC is typically valid for 6 months from the date of issue. You must complete the vehicle re-registration or transfer within this validity period." },
    ],
    seo: { title: "NOC Services for Commercial Vehicles in Pune | Vahan Rakshak", metaDescription: "Quick NOC services for commercial vehicles in Pune. RTO NOC, inter-state NOC, financier NOC, and more. Professional documentation by Vahan Rakshak." },
  },
];

export const locations = [
  {
    slug: "pune",
    name: "Pune",
    fullName: "Pune City",
    description: "Comprehensive commercial vehicle services in the heart of Pune city. From Swargate to Hinjewadi, we serve the entire Pune city area with doorstep service for insurance, GPS, Fastag, passing, fitness, permits, RC transfer, and NOC.",
    areas: ["Swargate", "Shivajinagar", "Deccan", "Kothrud", "Hinjewadi", "Wakad", "Baner", "Aundh", "Viman Nagar", "Kalyani Nagar", "Hadapsar", "Magarpatta", "Pimpri", "Chinchwad", "Yerawada"],
    pinCodes: ["411001", "411004", "411005", "411038", "411057", "411045", "411061", "411007", "411014", "411006", "411028", "411013", "411018"],
  },
  {
    slug: "pimpri-chinchwad",
    name: "Pimpri Chinchwad",
    fullName: "Pimpri Chinchwad",
    description: "Professional commercial vehicle services for the industrial hub of Pimpri Chinchwad. We cater to the massive fleet requirements of PCMC's industrial areas with quick turnaround times.",
    areas: ["Pimpri", "Chinchwad", "Nigdi", "Bhosari", "Ravet", "Talegaon Dabhade", "Akurdi", "Chikhali", "Moshi", "Dapodi"],
    pinCodes: ["411017", "411019", "411044", "411026", "412101"],
  },
  {
    slug: "saswad",
    name: "Saswad",
    fullName: "Saswad",
    description: "Reliable commercial vehicle services for Saswad and surrounding rural areas. We understand the unique needs of rural commercial vehicle operators and provide personalized doorstep service.",
    areas: ["Saswad City", "Jejuri Road", "Baramati Road", "Ambi", "Nimbjhar", "Jawal"],
    pinCodes: ["412301"],
  },
  {
    slug: "baramati",
    name: "Baramati",
    fullName: "Baramati",
    description: "Complete commercial vehicle solutions for Baramati — a major agricultural and industrial center. We serve farmers, transporters, and businesses with dedicated services.",
    areas: ["Baramati City", "Morgaon", "Supa", "Nira", "Pandharpur Road", "Kurkumbh"],
    pinCodes: ["413102"],
  },
  {
    slug: "shirur",
    name: "Shirur",
    fullName: "Shirur",
    description: "Expert commercial vehicle services for Shirur and the surrounding taluka. We provide all RTO-related services with regular visits to the Shirur RTO for quick processing.",
    areas: ["Shirur City", "Belhe", "Pabal", "Karhati", "Talegaon Dhamdhere", "Ranjangaon"],
    pinCodes: ["412210"],
  },
  {
    slug: "chakan",
    name: "Chakan",
    fullName: "Chakan",
    description: "Commercial vehicle services for the rapidly growing industrial area of Chakan. We serve the numerous manufacturing units, logistics companies, and transport operators in the Chakan MIDC area.",
    areas: ["Chakan City", "Chakan MIDC", "Nighoj", "Rajangaon", "Alephata"],
    pinCodes: ["410501"],
  },
  {
    slug: "daund",
    name: "Daund",
    fullName: "Daund",
    description: "Reliable vehicle services for Daund — a key railway junction and logistics hub. We handle all commercial vehicle documentation and compliance services efficiently.",
    areas: ["Daund City", "Yavat", "Kurkumbh MIDC", "Bhigwan", "Indapur Road"],
    pinCodes: ["413103"],
  },
  {
    slug: "hadapsar",
    name: "Hadapsar",
    fullName: "Hadapsar",
    description: "Complete commercial vehicle services in the bustling Hadapsar area. From Magarpatta City to the industrial estates, we provide quick and reliable services to all vehicle operators.",
    areas: ["Hadapsar", "Magarpatta City", "Handewadi", "Loni Kalbhor", "Manjri", "Fursungi"],
    pinCodes: ["411028", "411013"],
  },
  {
    slug: "indapur",
    name: "Indapur",
    fullName: "Indapur",
    description: "Dedicated commercial vehicle services for Indapur and surrounding areas. We serve the agricultural and industrial needs of this important taluka in Pune district.",
    areas: ["Indapur City", "Baramati Road", "Kurkumbh", "Bhigwan", "Nimbgaon Ketki"],
    pinCodes: ["413106"],
  },
];

export const blogs = [
  {
    slug: "commercial-vehicle-insurance-guide",
    title: "Complete Guide to Commercial Vehicle Insurance in India (2024)",
    excerpt: "Everything you need to know about commercial vehicle insurance — types, coverage, claim process, and how to choose the right policy for your fleet.",
    content: `
## Why Commercial Vehicle Insurance is Mandatory

In India, all commercial vehicles plying on public roads must have valid insurance as per the Motor Vehicles Act, 1988. Driving a commercial vehicle without insurance can result in fines up to ₹2,000 for the first offence and ₹4,000 for subsequent offences, along with potential imprisonment.

## Types of Commercial Vehicle Insurance

### 1. Third-Party Liability Insurance
This is the minimum legally required insurance. It covers damages and injuries caused to third parties (other vehicles, property, or people) in an accident involving your commercial vehicle. The premium is determined by the IRDAI and is standardized across insurers.

### 2. Comprehensive Insurance
Comprehensive insurance covers both third-party liability and damage to your own vehicle. This includes accidents, theft, fire, natural disasters, and vandalism. For commercial vehicle owners, this is strongly recommended as vehicle repair/replacement costs can be significant.

### 3. Fleet Insurance
If you own 5 or more commercial vehicles, fleet insurance allows you to cover all vehicles under a single policy. This simplifies management, provides discounts of 10-20% on premiums, and allows for flexible add/remove of vehicles.

## Key Factors Affecting Premium

- **Vehicle Type and Age**: Newer vehicles and heavy commercial vehicles have higher premiums
- **Engine Capacity**: Larger engines mean higher premiums
- **Usage Pattern**: Long-distance transport vehicles have different risk profiles than city buses
- **Claims History**: No-claim bonus can reduce premiums by up to 50%
- **Location**: Vehicles operating in high-traffic areas may have higher premiums
- **Driver Experience**: Experienced drivers with clean records can get better rates

## How to Choose the Right Policy

1. **Assess Your Needs**: Consider your vehicle type, usage, and risk exposure
2. **Compare Multiple Insurers**: Get quotes from at least 3-4 insurers
3. **Check IDV (Insured Declared Value)**: Higher IDV means higher premium but better coverage
4. **Look for Add-ons**: Consider engine protection, roadside assistance, and zero depreciation
5. **Check Claim Settlement Ratio**: Choose an insurer with a high claim settlement ratio (above 85%)
6. **Review Network Garages**: Ensure the insurer has cashless garages along your regular routes

## Claim Process

1. **File FIR** (if accident involves third-party injury or major damage)
2. **Inform Insurer** within 24-48 hours of the incident
3. **Document the Scene** with photos and videos
4. **Submit Documents** including claim form, RC, license, insurance copy
5. **Vehicle Inspection** by insurer's surveyor
6. **Repair & Settlement** at network garage (cashless) or reimbursement

## Common Mistakes to Avoid

- Not disclosing vehicle modifications
- Letting insurance lapse even for a day
- Not transferring insurance during vehicle sale
- Not informing insurer about driver changes
- Delaying claim filing beyond the stipulated time
    `,
    author: "Vahan Rakshak Team",
    date: "2024-12-15",
    readTime: "8 min read",
    category: "Insurance",
    image: "/blog/insurance-guide.jpg",
  },
  {
    slug: "school-bus-gps-rules",
    title: "School Bus GPS Rules in Maharashtra — Complete Compliance Guide",
    excerpt: "Understanding RTO-mandated GPS requirements for school buses in Maharashtra. Installation rules, approved devices, penalties for non-compliance, and more.",
    content: `
## GPS Mandate for School Buses

The Supreme Court of India, in its landmark judgment, made GPS installation mandatory for all school buses across India. The Maharashtra RTO has implemented strict guidelines for GPS compliance that every school bus operator must follow.

## RTO Requirements for School Bus GPS

### Technical Specifications
- **AIS-140 Certified**: The GPS device must be AIS-140 certified as per Automotive Industry Standards
- **Real-Time Tracking**: Must support real-time vehicle tracking with minimum 10-second intervals
- **Speed Monitoring**: Must generate alerts when the bus exceeds 40 km/h in city limits
- **Geofencing**: Must support geofencing around school premises and designated stops
- **Data Storage**: Minimum 90 days of historical data storage on the server
- **Emergency Button**: Must have a panic/emergency button for driver or attendant
- **Camera Integration**: Recommended to have CCTV integration capabilities

### Documentation Required
1. School registration certificate
2. Bus permit and FC copy
3. RC of the vehicle
4. Insurance copy
5. Driver's license and badge
6. GPS installation certificate from AIS-140 approved vendor

## Penalties for Non-Compliance

Operating a school bus without an approved GPS system can result in:
- **Fine**: Up to ₹25,000 per violation
- **Permit Suspension**: The school bus permit may be suspended
- **School Action**: Educational authorities may take action against the school
- **Criminal Liability**: In case of accidents without GPS, the operator may face criminal charges

## Benefits Beyond Compliance

- **Parent Trust**: Parents feel secure knowing they can track their child's bus
- **Route Optimization**: GPS data helps optimize routes and reduce fuel costs
- **Driver Behavior**: Speed monitoring improves driver discipline
- **Accident Evidence**: GPS data serves as evidence in case of disputes
- **Operational Efficiency**: Real-time tracking helps manage the fleet better

## Vahan Rakshak GPS Installation Service

At Vahan Rakshak, we provide complete GPS installation services including:
- Supply and installation of AIS-140 certified GPS devices
- Configuration of speed alerts and geofencing
- Parent mobile app setup
- Annual maintenance and support
- RTO compliance documentation
- Training for school staff and drivers
    `,
    author: "Vahan Rakshak Team",
    date: "2024-12-10",
    readTime: "6 min read",
    category: "GPS",
    image: "/blog/gps-rules.jpg",
  },
  {
    slug: "fastag-commercial-vehicles",
    title: "FASTag for Commercial Vehicles — Complete Guide & Benefits",
    excerpt: "Learn about FASTag for commercial vehicles, benefits for fleet operators, recharge options, and how to get FASTag for your trucks, buses, and tempos.",
    content: `
## What is FASTag?

FASTag is an electronic toll collection system in India that uses RFID technology to enable automatic toll payments without stopping at toll plazas. It is operated by the National Payments Corporation of India (NPCI) and is powered by the National Electronic Toll Collection (NETC) program.

## Why FASTag is Essential for Commercial Vehicles

### Mandatory Requirement
Since February 2021, FASTag has been made mandatory for all commercial vehicles as per the Ministry of Road Transport and Highways notification. Vehicles without a valid FASTag are charged double the toll fee at toll plazas.

### Benefits for Fleet Operators

1. **Time Savings**: No stopping at toll plazas saves 2-5 minutes per toll, which adds up significantly for long-distance operators
2. **Fuel Savings**: Eliminating idling at toll queues saves approximately 5-10% on fuel costs
3. **Cash Flow**: No need to carry cash for tolls improves cash management
4. **Tax Benefits**: FASTag payments qualify for business expense deductions
5. **Tracking**: Transaction history provides a record of vehicle movements
6. **Discounts**: Some toll operators offer 2.5% discount on FASTag payments

## FASTag for Different Vehicle Types

### Trucks and Heavy Commercial Vehicles
- Higher threshold limits for toll payments
- Monthly pass options for regular routes
- Fleet management integration

### Buses (State & Private)
- Student concession passes available
- Route-specific passes for state transport
- Monthly and quarterly pass options

### Tempos and Light Commercial Vehicles
- Standard FASTag with sufficient balance
- Automatic low-balance alerts
- UPI-based quick recharge

## How to Get FASTag

1. **Visit Vahan Rakshak** or any authorized point of sale
2. **Submit Documents**: RC copy, KYC (Aadhaar/PAN), photo
3. **Choose Bank**: Select from NPCI-authorized banks
4. **Make Payment**: One-time tag fee + security deposit
5. **Activation**: Tag gets activated within 24-48 hours

## Recharge Options

- **UPI**: Google Pay, PhonePe, Paytm, etc.
- **Net Banking**: Through the issuing bank's portal
- **Auto Recharge**: Set up automatic recharge when balance falls below threshold
- **Wallet**: Some FASTag providers offer wallet-based recharge
- **Through Us**: Vahan Rakshak provides recharge assistance for fleet customers
    `,
    author: "Vahan Rakshak Team",
    date: "2024-12-05",
    readTime: "7 min read",
    category: "Fastag",
    image: "/blog/fastag-guide.jpg",
  },
  {
    slug: "vehicle-fitness-certificate-process",
    title: "Vehicle Fitness Certificate Process — Step-by-Step Guide for Commercial Vehicles",
    excerpt: "Complete guide on obtaining and renewing fitness certificates for commercial vehicles in Maharashtra. Documents needed, fees, timelines, and tips.",
    content: `
## What is a Fitness Certificate?

A Fitness Certificate (FC) is an official document issued by the Regional Transport Office (RTO) certifying that a commercial vehicle is mechanically fit, safe, and meets all the prescribed emission standards to operate on public roads.

## When is FC Required?

- **New Commercial Vehicles**: Initial FC is valid for 2 years
- **Vehicles aged 2-8 years**: FC renewal every 2 years
- **Vehicles aged 8-15 years**: FC renewal every year
- **Vehicles above 15 years**: FC renewal every 6 months

## Documents Required for FC Renewal

1. **Vehicle Registration Certificate (RC)** — Original and photocopy
2. **Valid Insurance Certificate** — Must not be expired
3. **Pollution Under Control (PUC) Certificate** — Must be valid
4. **Previous Fitness Certificate** — Original for renewal
5. **Road Tax Payment Receipt** — Up to date
6. **Vehicle Inspection Report** — From authorized testing center
7. **Application Form** — Form CRA (Certificate of Registration Application)
8. **Fee Receipt** — RTO processing fee payment
9. **Vehicle Photographs** — Front, rear, and side views
10. **Driver's License** — Of the person presenting the vehicle

## Step-by-Step FC Renewal Process

### Step 1: Document Preparation
Gather all required documents and ensure they are valid. Pay special attention to insurance and PUC validity — these must not be expired at the time of FC application.

### Step 2: Vehicle Inspection
Take the vehicle to an authorized motor vehicle testing station. The inspection covers:
- Brakes and braking system
- Steering mechanism
- Suspension system
- Lights and reflectors
- Tires and wheels
- Emission levels
- Body condition and structural integrity
- Safety equipment (fire extinguisher, first aid kit, reflectors)

### Step 3: RTO Application
Submit the application form along with all documents and the inspection report to the RTO. Pay the prescribed fees.

### Step 4: Physical Inspection at RTO
The RTO inspector will physically inspect the vehicle to verify its condition. The vehicle must be presented in clean, working condition.

### Step 5: Certificate Issuance
If the vehicle passes all checks, the RTO issues the renewed fitness certificate. This typically takes 3-7 working days from application.

## Fees for FC Renewal

- **Two-wheeler/Three-wheeler**: ₹200-400
- **Light Motor Vehicle (LMV)**: ₹300-600
- **Medium Commercial Vehicle**: ₹500-1000
- **Heavy Commercial Vehicle**: ₹1000-2000
- **Late renewal penalty**: Additional ₹300 per month of delay

## Tips for Smooth FC Renewal

1. Start the process 30 days before expiry
2. Ensure all documents are up to date
3. Get the vehicle serviced before inspection
4. Keep the vehicle clean and well-maintained
5. Carry all original documents to the RTO
6. Take professional help if you're unfamiliar with the process
    `,
    author: "Vahan Rakshak Team",
    date: "2024-11-28",
    readTime: "9 min read",
    category: "Fitness Certificate",
    image: "/blog/fitness-certificate.jpg",
  },
  {
    slug: "permit-renewal-process",
    title: "Permit Renewal Process for Commercial Vehicles in Maharashtra",
    excerpt: "Detailed guide on renewing national, state, and contract carriage permits for commercial vehicles in Maharashtra. Timelines, fees, and expert tips.",
    content: `
## Understanding Commercial Vehicle Permits

A permit is an authorization granted by the Regional Transport Authority (RTA) allowing a commercial vehicle to carry goods or passengers for hire or reward. Operating without a valid permit is a serious offence under the Motor Vehicles Act.

## Types of Commercial Vehicle Permits

### 1. National Permit (NP)
- Allows operation across India (except J&K, NE states)
- Valid for 5 years
- Requires payment of national permit tax
- Essential for long-distance truck operators

### 2. State Permit
- Allows operation within a specific state
- Valid for 5 years
- Required for state transport and local commercial operations
- Lower fees compared to national permit

### 3. Contract Carriage Permit
- For vehicles operating on contract basis
- Common for school buses, corporate cabs, and tourist vehicles
- Valid for 5 years
- Requires specific route or area endorsement

### 4. Stage Carriage Permit
- For public transport buses on fixed routes
- Issued by the State Transport Authority
- Route-specific and has specific conditions

## When to Apply for Renewal

You must apply for permit renewal **at least 60 days before the expiry date**. Operating with an expired permit can result in:
- Fine of ₹5,000 to ₹10,000
- Vehicle seizure
- Permit cancellation
- Imprisonment in severe cases

## Documents Required

1. **Original Permit Certificate**
2. **Vehicle Registration Certificate (RC)**
3. **Valid Insurance Certificate**
4. **Fitness Certificate** (must be valid)
5. **PUC Certificate**
6. **Tax Payment Receipts** (up to date)
7. **Application Form** (appropriate form for permit type)
8. **Fitness Certificate Renewal** (if also due)
9. **Passport-size Photographs**
10. **Address Proof of Permit Holder**

## Renewal Process

### Step 1: Documentation
Verify all documents are valid and complete. Ensure tax payments and insurance are up to date.

### Step 2: Application Filing
File the renewal application at the concerned RTA/RTO office with all supporting documents and prescribed fees.

### Step 3: Verification
The RTA verifies the application, checks for any pending cases or violations, and processes the renewal.

### Step 4: Fee Payment
Pay the renewal fees and any applicable taxes. National permit tax varies by vehicle type and state.

### Step 5: Permit Issuance
The renewed permit is issued after verification and fee payment. Timeline: 15-30 working days.

## Fees and Taxes

- **State Permit Renewal**: ₹500-2,000 (varies by vehicle type)
- **National Permit Tax**: ₹1,000-5,000 per year
- **Contract Carriage Permit**: ₹1,000-3,000
- **Late Renewal Penalty**: ₹200-500 per month
- **Processing Fee**: ₹200-500

## Vahan Rakshak's Permit Services

We handle the entire permit renewal process including:
- Document verification and preparation
- Application filing at the correct RTA
- Fee and tax payment processing
- Follow-up with RTO/RTA
- Permit collection and delivery
- Any objections or hearing representation
    `,
    author: "Vahan Rakshak Team",
    date: "2024-11-20",
    readTime: "10 min read",
    category: "Permit",
    image: "/blog/permit-renewal.jpg",
  },
];

export const reviews = [
  { name: "Rajesh Patil", role: "Truck Owner, Pune", text: "Vahan Rakshak made my truck insurance renewal so easy. Their team handled everything from documentation to policy issuance. Saved me 3 trips to the RTO! Highly recommend their services.", rating: 5 },
  { name: "Sunita Deshmukh", role: "School Bus Operator, PCMC", text: "Excellent GPS installation service for my school buses. The parent tracking app is fantastic, and the RTO compliance documentation was spot on. My parents are very happy with the tracking system.", rating: 5 },
  { name: "Amit Sharma", role: "Transport Business, Hinjewadi", text: "I got all my 12 vehicles insured through Vahan Rakshak. Their fleet insurance package saved me almost 20% compared to individual policies. Their team is professional and responsive.", rating: 5 },
  { name: "Priya Kulkarni", role: "Tempo Owner, Saswad", text: "Fastag service was quick and hassle-free. They also helped me with my fitness certificate renewal. One stop solution indeed! I don't go anywhere else for my vehicle paperwork.", rating: 4 },
  { name: "Vikram Jadhav", role: "Bus Operator, Baramati", text: "Permit renewal was giving me nightmares until I contacted Vahan Rakshak. They handled the entire process smoothly. Very professional team with good knowledge of RTO procedures.", rating: 5 },
  { name: "Meera Joshi", role: "Logistics Company, Chakan MIDC", text: "We use Vahan Rakshak for all our fleet management needs — insurance, GPS, Fastag, passing, everything. Their doorstep service saves us a lot of time and effort. Truly reliable partner.", rating: 5 },
];

export const faqs = [
  { q: "What services does Vahan Rakshak provide?", a: "Vahan Rakshak is a one-stop solution for all commercial vehicle needs including Insurance, GPS Installation, Fastag, Vehicle Passing, Fitness Certificate, Permit Renewal, RC Transfer, and NOC Services. We serve across Pune district and all of Maharashtra." },
  { q: "Do you provide doorstep service?", a: "Yes, for most services like GPS installation, document collection, and Fastag, we provide doorstep service across Pune and PCMC areas. For RTO-related services, we handle all visits on your behalf." },
  { q: "What areas do you serve?", a: "We primarily serve Pune district including Pune City, Pimpri Chinchwad, Saswad, Baramati, Shirur, Chakan, Daund, Hadapsar, and Indapur. However, our services are available across all of Maharashtra." },
  { q: "How do I get started?", a: "Simply call us at +91 98765 43210, WhatsApp us, or fill the contact form on our website. Our team will get back to you within 30 minutes during business hours." },
  { q: "Do you handle the complete RTO process?", a: "Yes, we handle the complete RTO process for all services. From document preparation to submission and collection, our experienced team manages everything so you don't have to visit the RTO." },
  { q: "Are your prices competitive?", a: "Absolutely. We offer the most competitive prices in the market. For insurance, we compare quotes from multiple insurers to get you the best deal. Our service charges are transparent with no hidden fees." },
  { q: "What payment methods do you accept?", a: "We accept all payment methods including UPI (GPay, PhonePe, Paytm), bank transfer (NEFT/IMPS), cash, and cheque. For insurance premiums, we also support EMI options." },
  { q: "How long does each service take?", a: "Timelines vary: Insurance — 30 min to 1 day, GPS Installation — 2-4 hours, Fastag — 24-48 hours, Passing — 3-7 days, Fitness Certificate — 3-7 days, Permit Renewal — 15-30 days, RC Transfer — 15-30 days, NOC — 7-15 days." },
];