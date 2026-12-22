// Single source of truth for site-wide content. Edit here; every page updates.

export const site = {
  name: 'MII Foundation',
  legalName: 'Medicaps Innovation and Incubation Foundation',
  tagline: 'The startup incubator of Medicaps University, Indore',
  url: 'https://www.miifoundation.com',
  email: 'info@miifoundation.com',
  phones: ['+91-0731-3111481', '+91-7723019451'],
  address: {
    street: 'AB Road, Pigdamber, Rau',
    city: 'Indore',
    region: 'Madhya Pradesh',
    postal: '453331',
    country: 'IN',
  },
  hours: 'Monday to Saturday, 8:30 AM to 8:30 PM',
  mapsUrl: 'https://www.google.com/maps?q=AB+Road+Pigdamber,+Rau,+Indore,+Madhya+Pradesh+-453331',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.8782186897715!2d75.80101577603034!3d22.621022379457248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962f958dcb7169d%3A0xd877c12078e50f0f!2sMedicaps%20University!5e0!3m2!1sen!2sin!4v1752045912743!5m2!1sen!2sin',
  cohortUrl: 'https://cohort.miifoundation.com/',
  universityUrl: 'https://www.medicaps.ac.in/',
  // Logo lives in /public. Photos are still served from Cloudinary.
  logoWhite: '/mii-logo-white.png',
  ogImage: 'https://res.cloudinary.com/dfeztpkqj/image/upload/f_auto,q_auto,w_1200,h_630,c_fill/v1781168009/mii/slideimgs/slide_image_0_1781168006589.jpg',
  social: {
    LinkedIn: 'https://www.linkedin.com/company/mii-foundation/',
    Instagram: 'https://www.instagram.com/miifoundation/',
    Facebook: 'https://www.facebook.com/people/MIIFoundation/100090336772621/',
    YouTube: 'https://www.youtube.com/@MIIFoundation',
  },
  // Forms post to the existing MII backend, so enquiries keep arriving where they do today.
  api: {
    contact: 'https://mii-backend.onrender.com/api/contactdemo/create_contact_form',
    subscribe: 'https://mii-backend.onrender.com/api/newsdemo/add_subscriber',
  },
};

export const nav = [
  { label: 'Programs', href: '/programs/' },
  { label: 'Startups', href: '/startups/' },
  { label: 'Investors', href: '/investors/' },
  { label: 'Mentors', href: '/mentors/' },
  { label: 'News', href: '/news/' },
  { label: 'About', href: '/about/' },
];

/** Cloudinary helper: serve a right-sized, modern-format image. */
export const cld = (url: string, w: number, extra = '') =>
  url.includes('/upload/') ? url.replace('/upload/', `/upload/f_auto,q_auto,w_${w}${extra ? ',' + extra : ''}/`) : url;

export const stats = [
  { value: '500+', label: 'Entrepreneurs supported' },
  { value: '₹10 Cr+', label: 'In incubation and startup funding' },
  { value: '₹5 Cr+', label: 'In seed and grant funding distributed' },
];

export const process = [
  { title: 'Ideation', text: 'Bring a problem worth solving. We help you sharpen the idea and test whether real customers care.' },
  { title: 'Pre-incubation', text: 'Validate demand, shape the business model and build the first version with mentor guidance.' },
  { title: 'Demo selection', text: 'Pitch to the selection panel. Startups with a scalable, sustainable plan move forward.' },
  { title: 'Incubation', text: 'Milestone-driven support: workspace, labs, mentors, market entry and access to seed funding.' },
];

export const support = [
  { title: 'Workspace', text: 'Co-working cabins, shared workstations, meeting lounges and a conference room with AV.' },
  { title: 'Mentorship', text: 'Sector and domain guidance from industry experts, government officials and academicians.' },
  { title: 'Funding access', text: 'Seed support, grant assistance and introductions to investors and funding agencies.' },
  { title: 'Fab lab', text: 'In-house prototype development with 3D printers, a 3D scanner and precision fabrication.' },
  { title: 'Network', text: 'Investors, entrepreneurs and corporates who can open doors to customers and partners.' },
  { title: 'Capacity building', text: 'Bootcamps, workshops, rigorous training and business consultation.' },
];

export const eligibility = [
  { label: 'Startup stage', text: 'Technical and non-technical ventures at the Prototype, MVP or Market Ready stage.' },
  { label: 'Company type', text: 'Registered as a Private Limited Company, Partnership Firm or Limited Liability Partnership (LLP).' },
  { label: 'Company age', text: 'Less than 10 years from the date of incorporation.' },
  { label: 'Annual turnover', text: 'Revenue has not exceeded ₹10 crore in any financial year.' },
  { label: 'Scalability', text: 'Clear potential for significant growth, market impact and long-term sustainability.' },
];

export const office = [
  'Co-working cabins and shared workstations',
  'High-speed internet and printing',
  'Conference room with AV setup',
  '24x7 secured access and surveillance',
  'Recreational area and meeting lounges',
  'Pantry and cafeteria',
];

export const software = ['Solid Edge', 'Ansys', 'MATLAB', 'AutoCAD', 'ETABS', 'Creo'];

export const labs = [
  'Industrial Manufacturing', 'Agri Plant Protection', 'Pharma Tech', '3D Printers',
  'Precision Fabrication', '3D Scanner', 'Automation Systems', 'Chemical Research',
  'Geotech & Transportation Lab', 'Sustainable Technologies', 'Microscopy & Analysis',
];

const C = 'https://res.cloudinary.com/dfeztpkqj/image/upload';

export const spaces = [
  `${C}/v1780305502/mii/aboutus/incubationimages_2_1780305502072.png`,
  `${C}/v1780305502/mii/aboutus/incubationimages_0_1780305500736.png`,
  `${C}/v1780305502/mii/aboutus/incubationimages_1_1780305501735.png`,
  `${C}/v1780305502/mii/aboutus/incubationimages_3_1780305502371.png`,
  `${C}/v1780372573/mii/aboutus/incubationimages_4_1780372570505.png`,
];

export const startups = [
  {
    name: 'PocketVendr', sector: 'B2B commerce',
    image: `${C}/v1780915959/mii/startups/startupimages_1780915958677.png`,
    text: 'A B2B commerce platform that connects wholesalers and retailers. It digitises traditional retail supply chains with smart trading, inventory management, business insights and procurement.',
  },
  {
    name: 'Noteables', sector: 'Personal branding',
    image: `${C}/v1780915837/mii/startups/startupimages_1780915836592.png`,
    text: 'A personal branding and professional growth platform. Students and young professionals showcase their skills, achievements and projects to build visibility and create career opportunities.',
  },
  {
    name: 'ILYSIANO Consultancy', sector: 'Business consulting',
    image: `${C}/v1780915907/mii/startups/startupimages_1780915907005.png`,
    text: 'A consulting and growth-enablement startup. It supports entrepreneurs and organisations with strategy, market research, branding and business development.',
  },
  {
    name: 'IQ Paths', sector: 'Technical services',
    image: `${C}/v1780375493/mii/startups/startupimages_1780375490818.png`,
    text: 'A growing startup led by Prof. Sanket Gupta that provides technical services, including web application development and technical assistance.',
  },
  {
    name: 'SDC', sector: 'Web development',
    image: `${C}/v1780375333/mii/startups/startupimages_1780375330910.jpg`,
    text: 'A young startup building real-world web applications with talented student developers.',
  },
];

export const leaders = [
  { name: 'Shri Palash Garg', role: 'Managing Director', image: `${C}/v1774068715/mii/aboutus/leaderimages_1774068710601.png` },
  { name: 'Prof. (Dr.) D. K. Patnaik', role: 'Director', image: `${C}/v1774067226/mii/aboutus/leaderimages_1774067222506.png` },
  { name: 'Mr. Ram Bansal', role: 'Manager', image: `${C}/v1780549642/mii/aboutus/leaderimages_1780549637981.png` },
  { name: 'Ms. Khushbu Pandey', role: 'Assistant Manager', image: `${C}/v1780549643/mii/aboutus/leaderimages_1780549642419.png` },
];

const M = `${C}`;
export const mentors = [
  { name: 'Dr. Christ P. Paul', role: 'Scientist; Director, AIC RRCAT PI-HUB Foundation', image: `${M}/v1776835030/mii/mentors/p1msz62fhmgmkn6vhss6.jpg` },
  { name: 'Dr. Anurag S. D. Rai', role: 'CEO, AIC RRCAT PI-HUB Foundation', image: `${M}/v1776835207/mii/mentors/gz9u8ggnmqq5rfomiwnx.jpg` },
  { name: 'Mr. Sumesh Nair', role: 'Founder, Board Infinity', image: `${M}/v1776835411/mii/mentors/rts9pgjgbalw14ah81jj.jpg` },
  { name: 'Mr. Nilesh Trivedi', role: 'Assistant Director, Ministry of MSME, Govt. of India', image: `${M}/v1776835654/mii/mentors/n7byfpfff7dgvcxd8btq.jpg` },
  { name: 'Mr. Gaurav Goyal', role: 'Assistant Director, MSME; Incubation Mentor', image: `${M}/v1776927428/mii/mentors/jfyfit8x2w1mxr6wlpea.jpg` },
  { name: 'Mr. Sanjay Saraf', role: 'Founder, Sanjay Saraf Educational Institute (SSEI)', image: `${M}/v1776836145/mii/mentors/uzpwwnro5sh0c5cqbjbu.jpg` },
  { name: 'Mr. Shantanu Waikar', role: 'Incubation Manager, EDII Ahmedabad', image: `${M}/v1776837809/mii/mentors/ooqr2vn62vowr4sxngpf.jpg` },
  { name: 'Mr. Adesh Singh Chouhan', role: 'Senior Engineer, Akashvani, Prasar Bharati', image: `${M}/v1776841176/mii/mentors/dhu7oqhc84mtvp54qwrw.jpg` },
  { name: 'Dr. Priti Pandey', role: 'Dean, Faculty of Management Studies, Medicaps University', image: `${M}/v1776835516/mii/mentors/iyiuvq2xaxbihrqxps56.jpg` },
  { name: 'Dr. S. D. Upadhyay', role: 'Dean of Agriculture, Medicaps University', image: `${M}/v1776835814/mii/mentors/iv4evu9tcpzec87gu0oc.png` },
  { name: 'Dr. Sanjay Jain', role: 'Dean of Pharmacy, Medicaps University', image: `${M}/v1776836035/mii/mentors/ambuxhrceeu4gvbufeod.png` },
  { name: 'Dr. Hemant Khambete', role: 'Head of Department, Medicaps University', image: `${M}/v1776836307/mii/mentors/ttrlzbwxc5q3duttasi9.png` },
  { name: 'Dr. Parul Sharda', role: 'Head of Department, Faculty of Management Studies, Medicaps University', image: `${M}/v1776837588/mii/mentors/u2sl5rdbbkr0dnc4e7oo.jpg` },
  { name: 'Dr. Sumeet Prachand', role: 'Professor, Medicaps University', image: `${M}/v1776837462/mii/mentors/ekabyalokrvky1idnx6s.png` },
  { name: 'CS Dr. Dipti Sharma', role: 'Assistant Professor, Medicaps University', image: `${M}/v1776837678/mii/mentors/ofnluybzfpuolasdip5x.jpg` },
];

export const agencies = [
  { name: 'DPIIT', image: `${C}/v1780380182/mii/agencies/eho05yj9eahijogtfkkg.png` },
  { name: 'DST NIDHI', image: `${C}/v1780916790/mii/agencies/qxbhn2hrr5eocmvmnqd0.png` },
  { name: 'Startup MP', image: `${C}/v1780916854/mii/agencies/vkmpyj2qqra6kpbmfg5j.png` },
  { name: 'Department of Science & Technology', image: `${C}/v1780916898/mii/agencies/jnluqxyd6ugsy7uzbxob.png` },
  { name: 'MSME', image: `${C}/v1780916926/mii/agencies/e5f5nvfl7wkchvoaqhve.png` },
  { name: 'BIRAC', image: `${C}/v1780916951/mii/agencies/ybkep2e8qsz2lsqmowj5.jpg` },
  { name: 'iDEX', image: `${C}/v1780916972/mii/agencies/ky0aks6p1wyhdscl7a7q.png` },
  { name: 'MeitY Startup Hub', image: `${C}/v1780917011/mii/agencies/xf6fheti7cqedwd8jl6f.png` },
  { name: 'SIDBI', image: `${C}/v1780917030/mii/agencies/f2difwbpnidlwsjgmhvh.png` },
  { name: 'NABARD', image: `${C}/v1780917065/mii/agencies/guo5mfbwpq7sgokn4okx.png` },
];

export const partnerLogos = [
  'v1777656675/mii/partners/cz9l0ptuflvyyhwo9ffh.png', 'v1780305137/mii/partners/fm6ncfyuoxjuiybwjqpz.png',
  'v1780305202/mii/partners/mqllzav8gjwoebojy57f.png', 'v1780917123/mii/partners/kaydmpeack1ffm5eligh.png',
  'v1780917139/mii/partners/dlhuqhvvvvpwwwkywjyq.jpg', 'v1780917157/mii/partners/l2udzh89sjdiq6fkgso1.png',
  'v1780917177/mii/partners/xlhbevmy5lfwpqlhsscl.jpg', 'v1780917195/mii/partners/izxiuipvvih5axvujiyw.png',
  'v1780917213/mii/partners/q3yra07or6hoi4n9eqg3.png', 'v1780917236/mii/partners/bltpnh75kwtw9waikmbd.png',
].map((p) => `${C}/${p}`);

export const campusBodies = ['E-Cell', 'CFI', 'TEC', 'Idea Labs'];

export const backers = [
  { name: 'Medicaps University', text: 'A leading private university in Central India with a strong focus on research, startup incubation and industry-driven education. The university backs emerging ventures with mentorship and infrastructure.' },
  { name: 'Externship', text: 'A platform that connects students with real-world internships, courses and a community of peers, bridging the gap between the classroom and the workplace.' },
  { name: 'ILYSIANO Consultancy', text: 'A consulting and research firm working across innovation support and technical consultancy.' },
  { name: 'PocketVendr', text: 'A technology startup building a digital ecosystem for local retailers, trade and supply chain efficiency.' },
];

export type Faq = { q: string; a: string; group: string };

export const faqs: Faq[] = [
  { group: 'About', q: 'What is MII Foundation?', a: 'MII Foundation (Medicaps Innovation and Incubation Foundation) is the official incubation centre of Medicaps University, Indore. It is recognised as a startup incubator under the Madhya Pradesh Startup Policy and helps founders turn ideas into viable businesses.' },
  { group: 'About', q: 'Where is MII Foundation located and when is it open?', a: 'We are on the Medicaps University campus at AB Road, Pigdamber, Rau, Indore, Madhya Pradesh 453331. The office is open Monday to Saturday, 8:30 AM to 8:30 PM.' },
  { group: 'Incubation', q: 'Who can apply for the Incubation Program?', a: 'Early-stage startups, technical or non-technical, at the Prototype, MVP or Market Ready stage. The company should be a Private Limited Company, Partnership Firm or LLP, less than 10 years old, with revenue that has not exceeded ₹10 crore in any financial year, and a scalable, sustainable business idea.' },
  { group: 'Incubation', q: 'What support do incubated startups receive?', a: 'Workspace and infrastructure, mentorship from industry experts and academicians, access to seed support and grant assistance, prototype development in the in-house fab lab, investor and corporate networking, and bootcamps and workshops.' },
  { group: 'Incubation', q: 'How does the incubation process work?', a: 'There are four stages: ideation, pre-incubation, demo selection and incubation. Each stage is milestone-driven, with training and business consultation along the way.' },
  { group: 'Incubation', q: 'What facilities and labs are available?', a: 'Co-working cabins, a conference room with AV, high-speed internet, 24x7 secured access and a cafeteria. Startups also get engineering software such as Solid Edge, Ansys, MATLAB, AutoCAD, ETABS and Creo, plus advanced labs for 3D printing and scanning, precision fabrication, automation, pharma tech, chemical research and more.' },
  { group: 'Incubation', q: 'Does MII Foundation provide funding?', a: 'We help startups access seed support and grant assistance, and we connect founders with investors and government funding agencies. Funding depends on the scheme and on your startup\'s stage and progress.' },
  { group: 'Cohort', q: 'What is the Zero-to-Company cohort?', a: 'A 12-week pre-incubation cohort that takes a founder from a raw idea to a legally incorporated, market-ready company. It covers an MVP, company formation, GST and Udyam registration, DPIIT recognition support and first customers, and ends with a Demo Day.' },
  { group: 'Cohort', q: 'I only have an idea. Which program is right for me?', a: 'Start with the Zero-to-Company cohort. It is built for founders at the idea to MVP stage. The Incubation Program is for registered startups that already have a prototype, MVP or market-ready product.' },
  { group: 'Cohort', q: 'What does the cohort cost?', a: 'There is no cash fee. The cohort works on an equity model of 2 to 5 percent, which is negotiable. Each batch selects 12 to 15 startups.' },
  { group: 'Applying', q: 'How do I apply?', a: 'Fill in the application form on the Apply page with your details and a short description of your startup. Our team reviews every application and contacts you about next steps.' },
  { group: 'Investors & mentors', q: 'How can I invest in MII Foundation startups?', a: 'Send us a note through the contact form and choose "Investor". We will share the current portfolio and introduce you to founders who match your interests.' },
  { group: 'Investors & mentors', q: 'How can I become a mentor?', a: 'We welcome industry experts, founders and academicians. Use the contact form, choose "Mentor" and tell us about your area of expertise.' },
];
