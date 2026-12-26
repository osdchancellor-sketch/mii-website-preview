// Content for the newer sections: navigation, funding schemes, labs, events, careers, extra FAQs.
import type { Faq } from './site';
import { faqs as baseFaqs } from './site';

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const navGroups = [
  { label: 'Programs', href: '/programs/', items: [
    { label: 'Programs overview', href: '/programs/', note: 'Incubation and the 12-week cohort' },
    { label: 'Funding & schemes', href: '/funding/', note: 'Grants and seed support you can apply for' },
    { label: 'Facilities & labs', href: '/facilities/', note: 'Workspace, software and advanced labs' },
    { label: 'Research commercialisation', href: '/research/', note: 'Patents, technology transfer, spin-outs' },
  ] },
  { label: 'Startups', href: '/startups/', items: [
    { label: 'Portfolio', href: '/startups/', note: 'Startups building at MII' },
    { label: 'Alumni startups', href: '/alumni/', note: 'Graduated founders and their products' },
    { label: 'Founder stories', href: '/stories/', note: 'How our founders got started' },
    { label: 'Jobs & internships', href: '/jobs/', note: 'Openings at incubated startups' },
  ] },
  { label: 'Network', href: '/mentors/', items: [
    { label: 'Mentors & partners', href: '/mentors/', note: 'The people guiding our founders' },
    { label: 'Investors', href: '/investors/', note: 'Back the next big idea' },
    { label: 'Global collaboration', href: '/global/', note: 'Partnerships, exchange, cross-border access' },
    { label: 'Team & careers', href: '/team/', note: 'Who we are and how to join' },
  ] },
  { label: 'News', href: '/news/', items: [
    { label: 'News', href: '/news/', note: 'Announcements and recaps' },
    { label: 'Events', href: '/events/', note: 'Demo days, competitions, workshops' },
  ] },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about/', items: [
    { label: 'About MII Foundation', href: '/about/', note: 'Mission, vision and leadership' },
    { label: 'Medicaps University', href: '/medicaps-university/', note: 'The campus behind the incubator' },
  ] },
];

/* ---------- Funding and schemes ---------- */
export const schemes = [
  { name: 'Startup India Seed Fund Scheme', by: 'DPIIT, Government of India', stage: 'Idea to early revenue', amount: 'Up to ₹20 lakh grant · up to ₹50 lakh investment',
    text: 'Grants for proof of concept, prototype development and product trials, and convertible debentures or debt for market entry and commercialisation. Funds are disbursed through selected incubators to DPIIT-recognised startups.', url: 'https://seedfund.startupindia.gov.in/' },
  { name: 'NIDHI PRAYAS', by: 'Department of Science & Technology', stage: 'Idea to prototype', amount: 'Up to ₹10 lakh grant',
    text: 'Supports innovators in turning an idea into a working prototype, with access to fabrication facilities and mentoring.', url: 'https://nidhi.dst.gov.in/' },
  { name: 'NIDHI Entrepreneur-in-Residence', by: 'Department of Science & Technology', stage: 'Graduating students and first-time founders', amount: 'Fellowship up to ₹30,000 a month',
    text: 'A fellowship, for up to 12 months, that lets graduates pursue a technology business idea full-time instead of taking a job.', url: 'https://nidhi.dst.gov.in/' },
  { name: 'NIDHI Seed Support', by: 'Department of Science & Technology', stage: 'Incubated startups', amount: 'Up to ₹1 crore',
    text: 'Early-stage seed funding routed through technology business incubators to startups with a promising product and team.', url: 'https://nidhi.dst.gov.in/' },
  { name: 'Madhya Pradesh Startup Policy', by: 'Government of Madhya Pradesh', stage: 'Startups registered in MP', amount: 'Multiple incentives',
    text: 'State support for startups based in Madhya Pradesh, including financial assistance, lease rental support, patent assistance and help with events. MII Foundation is recognised as an incubator under this policy.', url: 'https://startup.mp.gov.in/' },
  { name: 'MSME Innovative Scheme (Incubation)', by: 'Ministry of MSME', stage: 'Idea stage', amount: 'Up to ₹15 lakh per idea',
    text: 'Funding to develop and nurture innovative ideas through recognised host institutes, with a focus on manufacturing and service MSMEs.', url: 'https://innovative.msme.gov.in/' },
  { name: 'BIRAC Biotechnology Ignition Grant (BIG)', by: 'BIRAC, Department of Biotechnology', stage: 'Biotech proof of concept', amount: 'Up to ₹50 lakh grant',
    text: 'An 18-month grant for biotech, pharma, medtech and agri-biotech founders to validate an idea with commercial potential.', url: 'https://birac.nic.in/' },
  { name: 'iDEX', by: 'Ministry of Defence', stage: 'Defence and aerospace innovation', amount: 'Grants up to ₹1.5 crore',
    text: 'Innovations for Defence Excellence funds startups that solve problem statements posed by the armed forces, through open challenges.', url: 'https://idex.gov.in/' },
  { name: 'MeitY Startup Hub programs', by: 'Ministry of Electronics & IT', stage: 'Software, hardware and deep-tech startups', amount: 'Varies by program',
    text: 'Programs such as TIDE 2.0 and SAMRIDH support technology startups through incubators and accelerators across India.', url: 'https://msh.meity.gov.in/' },
  { name: 'SIDBI Fund of Funds for Startups', by: 'SIDBI', stage: 'Venture-fundable startups', amount: 'Indirect, via venture funds',
    text: 'SIDBI invests in SEBI-registered venture funds, which in turn invest in startups. Founders reach this capital by raising from those funds.', url: 'https://www.sidbivcf.in/' },
  { name: 'NABARD agri-startup support', by: 'NABARD', stage: 'Agriculture and rural startups', amount: 'Varies by program',
    text: 'Support for agri-business and rural innovation, including incubation centres and funds focused on the farm sector.', url: 'https://www.nabard.org/' },
];

export const fundingSteps = [
  { title: 'Match', text: 'We look at your sector, stage and registration status and shortlist the schemes you can realistically win.' },
  { title: 'Prepare', text: 'Mentors help you sharpen the proposal, budget and pitch, and get documents such as DPIIT recognition in order.' },
  { title: 'Apply', text: 'You apply through the official portal or the implementing incubator. We review the application before it goes in.' },
  { title: 'Deliver', text: 'Once funded, milestone reviews keep the project and its reporting on track.' },
];

export const fundingFaqs: Faq[] = [
  { group: 'Funding', q: 'Do I need DPIIT recognition to apply for government startup schemes?', a: 'Many central schemes, including the Startup India Seed Fund Scheme, require DPIIT recognition. Some idea-stage schemes such as NIDHI PRAYAS do not. MII Foundation helps founders apply for recognition.' },
  { group: 'Funding', q: 'Is government startup funding a grant or a loan?', a: 'It depends on the scheme. Prototype and proof-of-concept support is usually a grant. Later-stage support often comes as convertible debentures, debt or equity that must be repaid or converted.' },
  { group: 'Funding', q: 'Can a student apply for startup funding?', a: 'Yes. Schemes such as NIDHI PRAYAS and NIDHI Entrepreneur-in-Residence are designed for student innovators and recent graduates. Most later-stage schemes require a registered company.' },
  { group: 'Funding', q: 'Does MII Foundation guarantee funding?', a: 'No. Funding decisions are made by each scheme\'s own selection committee. MII Foundation helps you choose the right scheme and prepare a strong application.' },
];

/* ---------- Facilities and labs ---------- */
export const labDetails = [
  { name: '3D Printers', group: 'Fab lab', text: 'Rapid prototyping of parts, enclosures and concept models before you commit to tooling.' },
  { name: '3D Scanner', group: 'Fab lab', text: 'Capture existing objects as digital models for reverse engineering and quality checks.' },
  { name: 'Precision Fabrication', group: 'Fab lab', text: 'Machining and fabrication for functional prototypes and small pilot batches.' },
  { name: 'Industrial Manufacturing', group: 'Engineering', text: 'Workshop facilities to test manufacturing processes at a realistic scale.' },
  { name: 'Automation Systems', group: 'Engineering', text: 'Build and test control, robotics and IoT systems for hardware products.' },
  { name: 'Geotech & Transportation Lab', group: 'Engineering', text: 'Material and soil testing for construction, infrastructure and mobility ventures.' },
  { name: 'Pharma Tech', group: 'Life sciences', text: 'Formulation and analysis support for pharmaceutical and healthcare products.' },
  { name: 'Chemical Research', group: 'Life sciences', text: 'Wet-lab space for chemistry-led products and process development.' },
  { name: 'Microscopy & Analysis', group: 'Life sciences', text: 'Imaging and characterisation for materials, biological samples and quality control.' },
  { name: 'Agri Plant Protection', group: 'Agriculture', text: 'Test crop-care and plant-health solutions with agriculture faculty guidance.' },
  { name: 'Sustainable Technologies', group: 'Sustainability', text: 'Explore clean energy, waste and resource-efficiency solutions.' },
];

export const facilityFaqs: Faq[] = [
  { group: 'Facilities', q: 'Can incubated startups use Medicaps University labs?', a: 'Yes. Incubated startups get access to advanced university facilities, including 3D printing and scanning, precision fabrication, automation, pharma tech, chemical research and microscopy labs.' },
  { group: 'Facilities', q: 'What engineering software is available?', a: 'Startups can use Solid Edge, Ansys, MATLAB, AutoCAD, ETABS and Creo for design, simulation and analysis.' },
  { group: 'Facilities', q: 'Is the workspace open around the clock?', a: 'The incubation centre has 24x7 secured access and surveillance. The office team is available Monday to Saturday, 8:30 AM to 8:30 PM.' },
];

/* ---------- Events ---------- */
export const eventFormats = [
  { name: 'Demo Day', when: 'Annual', text: 'Incubated startups present their products and progress to investors, mentors and industry guests.' },
  { name: 'Vision X', when: 'Annual competition', text: 'An inter and intra institutional startup competition run with E-Cell, Medicaps University. Each edition has a theme.' },
  { name: 'Bootcamps and workshops', when: 'Through the year', text: 'Hands-on capacity building on business fundamentals, product, sales, compliance and fundraising.' },
  { name: 'Cohort flagship sessions', when: 'Weekly during a cohort', text: 'Expert speakers, investor panels and founder fireside chats for the Zero-to-Company cohort.' },
  { name: 'Investor showcases', when: 'During each cohort', text: 'Curated sessions where founders get structured feedback from investors and operators.' },
];

/* ---------- Team and careers ---------- */
export const waysToJoin = [
  { title: 'Internships', who: 'Students', text: 'Work with the MII team or an incubated startup on real projects in operations, marketing, design and technology.' },
  { title: 'Work at a startup', who: 'Graduates and professionals', text: 'Our startups hire early team members. Tell us your skills and we will pass your profile to founders who are hiring.' },
  { title: 'Volunteer at events', who: 'Students', text: 'Help run demo days, competitions and workshops, and meet founders, mentors and investors along the way.' },
  { title: 'Join the MII team', who: 'Ecosystem builders', text: 'We welcome people who want to build the startup ecosystem in Central India. Share your CV and how you would contribute.' },
];

export const values = [
  { title: 'Founders first', text: 'Every program decision starts with what helps a founder move faster.' },
  { title: 'Build, then talk', text: 'We value working prototypes and paying customers over slides.' },
  { title: 'Open doors', text: 'Our network of mentors, labs and agencies exists to be used.' },
];

/* ---------- Extra FAQs (general knowledge and program questions) ---------- */
export const extraFaqs: Faq[] = [
  { group: 'Startup basics', q: 'What is a startup incubator?', a: 'A startup incubator is an organisation that helps early-stage founders build a company. It typically provides workspace, mentoring, training, access to labs and introductions to funding, usually over many months.' },
  { group: 'Startup basics', q: 'What is the difference between an incubator and an accelerator?', a: 'An incubator supports very early ideas over a longer period and helps shape the business. An accelerator runs a short, intensive program for startups that already have a product and want to grow quickly, often ending in a demo day.' },
  { group: 'Startup basics', q: 'What is pre-incubation?', a: 'Pre-incubation is the stage before formal incubation. Founders validate the problem, talk to customers, build a first version and register the company. The Zero-to-Company cohort at MII Foundation is a pre-incubation program.' },
  { group: 'Startup basics', q: 'What is DPIIT startup recognition?', a: 'It is a certificate from the Department for Promotion of Industry and Internal Trade that recognises a company as a startup. It opens access to tax benefits, faster patent processing, fee rebates and eligibility for several government funding schemes.' },
  { group: 'Startup basics', q: 'What is an MVP?', a: 'A minimum viable product is the simplest version of a product that real users can try. Its purpose is to test whether customers want the product before more time and money are spent.' },
  { group: 'Startup basics', q: 'What is seed funding?', a: 'Seed funding is the first significant capital a startup raises, used to finish the product, reach early customers and prove the business model. It can come from grants, incubator seed funds, angel investors or venture funds.' },
  { group: 'Startup basics', q: 'Should I register a Private Limited Company or an LLP?', a: 'A Private Limited Company is usually better if you plan to raise equity investment, because investors can be issued shares. An LLP has lighter compliance and suits service businesses that do not plan to raise venture capital.' },
  { group: 'Incubation', q: 'Can non-technical founders apply?', a: 'Yes. The Incubation Program is open to both technical and non-technical ventures. What matters is a scalable, sustainable business idea.' },
  { group: 'Incubation', q: 'Do I need a registered company to apply?', a: 'For the Incubation Program, yes: a Private Limited Company, Partnership Firm or LLP. If you are not registered yet, the Zero-to-Company cohort helps you incorporate during the program.' },
  { group: 'Incubation', q: 'Which sectors does MII Foundation support?', a: 'Startups from all sectors are welcome. University labs give an advantage to ventures in manufacturing, automation, pharma, agriculture, chemical research and sustainable technology, alongside software and services.' },
  { group: 'Cohort', q: 'How much time does the Zero-to-Company cohort need?', a: 'Founders should commit at least 20 hours a week. There is one flagship event and one or two cohort sessions each week, with flexible campus access the rest of the time.' },
  { group: 'Cohort', q: 'What happens at Demo Day?', a: 'Founders pitch their startup to a room of investors, mentors and guests. For the Zero-to-Company cohort, Demo Day takes place in week 12 with 30 to 50 investors.' },
  { group: 'Applying', q: 'Can I apply as a team?', a: 'Yes. Apply once on behalf of the team and name the lead founder as the contact person.' },
  { group: 'Events', q: 'How do I hear about upcoming events?', a: 'Subscribe to the newsletter at the bottom of any page, or follow MII Foundation on LinkedIn and Instagram. Event recaps are published in the News section.' },
];

export const allFaqs: Faq[] = [...baseFaqs, ...extraFaqs, ...fundingFaqs, ...facilityFaqs];
export const faqGroupOrder = ['About', 'Startup basics', 'Incubation', 'Cohort', 'Funding', 'Facilities', 'Applying', 'Events', 'Investors & mentors'];
