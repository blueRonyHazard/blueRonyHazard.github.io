// ---------------------------------------------------------------------------
// All site content lives here. Edit this file; the pages render from it.
// After editing, run `npm run dev` to preview, then push to main to publish.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Pritam Ghosh',
  role: 'Software Engineer',
  company: 'Amazon Web Services',
  team: 'Amazon Aurora',
  location: 'London, UK',
  years: '7+',
  email: 'pritam.ghosh2411@gmail.com',
  photo: '/images/profile.webp', // 480x480 square crop; shown in a circle on the home page
  // Shown in search results and link previews.
  description:
    'Pritam Ghosh is a software engineer at Amazon Web Services in London, building backend systems, distributed cloud services and the automation around them.',
};

export const links = [
  { label: 'GitHub', href: 'https://github.com/blueRonyHazard', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bluehazard-ghosh', icon: 'linkedin' },
];

// ---------------------------------------------------------------------------
// Projects. `featured: true` puts a project on the home page.
// preview.kind:
//   'image'       -> preview.src is a file in public/images (png, jpg, webp, gif)
//   'video'       -> preview.src is an .mp4/.webm in public/images (autoplays muted)
//   'placeholder' -> an empty frame with preview.note, until you add media
// ---------------------------------------------------------------------------
export const projects = [
  {
    slug: 'tiny-lsm',
    name: 'tiny-lsm',
    period: '2026–present',
    role: 'Creator',
    summary:
      'A tiny LSM-tree storage engine in Rust with zero dependencies: a checksummed write-ahead log, a sorted memtable and crash recovery, built one milestone at a time.',
    stack: ['Rust', 'Storage engines', 'CI on 3 OSes'],
    links: [{ label: 'Source', href: 'https://github.com/blueRonyHazard/tiny-lsm' }],
    preview: { kind: 'image', src: '/images/tiny-lsm.svg', alt: 'The tiny-lsm interactive shell storing and scanning keys' },
    featured: true,
  },
  {
    slug: 'craterfall',
    name: 'Craterfall',
    period: '2026',
    role: 'Creator',
    summary:
      'A turn-based 2D artillery game for the browser, with destructible terrain, deterministic physics and nine weapons.',
    stack: ['TypeScript', 'Phaser 3', 'Vite'],
    links: [
      { label: 'Source', href: 'https://github.com/blueRonyHazard/craterfall-the-game' },
      // Uncomment once the game is published to GitHub Pages:
      // { label: 'Play', href: 'https://blueronyhazard.github.io/craterfall-the-game/' },
    ],
    // Screenshot from the repo's docs/. For motion, swap in
    // { kind: 'video', src: '/images/craterfall.mp4', alt: '...' } once recorded.
    preview: { kind: 'image', src: '/images/craterfall.webp', alt: 'Craterfall gameplay: an air strike falling on the ridge beside Player 2' },
    featured: true,
  },
  {
    slug: 'pagerank',
    name: 'PageRank',
    period: '2017–2018',
    role: 'IIT (ISM) Dhanbad, team of four',
    summary:
      "An analysis and C++ implementation of Google's PageRank, comparing the original algorithm with weighted and dynamic variants on graphs of up to 1,000 pages.",
    stack: ['C++', 'MATLAB', 'Graph theory'],
    links: [{ label: 'Source', href: 'https://github.com/blueRonyHazard/Page-Rank' }],
    preview: { kind: 'image', src: '/images/pagerank.svg', alt: 'A small link graph with node size showing rank' },
    featured: false,
  },
];

export const academic = [
  {
    name: 'Deterministic primality testing',
    period: '2019',
    summary: 'Found every prime below 10⁹ deterministically in polynomial time with the Miller–Rabin test.',
  },
  {
    name: "Shamir's Secret Sharing",
    period: '2016–2017',
    summary: 'Analysed the weaknesses of the classical scheme and designed an algorithm that identifies cheaters.',
  },
];

// ---------------------------------------------------------------------------
// Experience: jobs only, newest first. Education has its own list below.
//
// slug: short id, shown as <slug>.md in the About page's file explorer.
// highlights: one bullet per object.
//   - Fill `text` to publish a bullet.
//   - Empty `text` is never shown on the live site. In `npm run dev` it shows
//     as a dashed placeholder with `hint`, so you can see where it will go.
//   - Lines in comments are drafts taken from your resume: uncomment to use.
// ---------------------------------------------------------------------------
export const experience = [
  {
    slug: 'aws', // file name in the About page explorer
    company: 'Amazon Web Services',
    role: 'Software Development Engineer II',
    team: 'Amazon Aurora · previously Redshift Control Plane',
    location: 'London, UK',
    start: 'Mar 2023',
    end: 'Present',
    highlights: [
      { text: '', hint: 'Aurora: the biggest thing you shipped, with a number (latency, availability, cost)' },
      { text: '', hint: 'Aurora: a reliability or scale win, with a number' },
      // { text: 'Led Region Build automation for the Redshift control plane, cutting build time 3.5x (7–8 days to 1–2).' },
      // { text: 'Moved a legacy monolith to AWS-native microservices: availability 99.9% to 99.99%, latency down 50%.' },
      // { text: 'Built a Redshift-wide integration test framework that improved reliability by 40%.' },
      // { text: 'Implemented a high-throughput rate limiter for a Redshift internal service to keep API use fair across tenants.' },
    ],
  },
  {
    slug: 'microsoft', // file name in the About page explorer
    company: 'Microsoft',
    role: 'Software Engineer II',
    team: 'Azure Hybrid Networking · Network Virtual Appliances',
    location: 'Hyderabad, India',
    start: 'Jan 2022',
    end: 'Mar 2023',
    highlights: [
      { text: '', hint: 'Azure: an impact metric (traffic, reliability, partner adoption)' },
      // { text: 'Led NVA exposure improvements with Azure Marketplace partners, increasing ingress traffic by 120%.' },
      // { text: 'Designed a validation framework for partner NVA image uploads, improving image categorisation reliability by 15%.' },
      // { text: 'Built frameworks for accelerated networking, partner validation and regression automation.' },
    ],
  },
  {
    slug: 'samsung', // file name in the About page explorer
    company: 'Samsung R&D Institute',
    role: 'Senior Software Engineer',
    team: 'Networks R&D · 4G modem software',
    location: 'Bangalore, India',
    start: 'Jun 2019',
    end: 'Jan 2022',
    highlights: [
      { text: '', hint: 'Samsung: a throughput, efficiency or coverage metric' },
      // { text: 'Improved SPID-based resource allocation in 4G networks by about 20%; Samsung Citizen Award 2020.' },
      // { text: 'Developed MAC-layer scheduling (uplink CoMP, carrier aggregation), adding 5 Mbps downlink and 2 Mbps uplink throughput.' },
      // { text: 'Led the team maintaining the SATP test framework and raised code coverage to 85%.' },
    ],
  },
  {
    slug: 'samsung-intern', // file name in the About page explorer
    company: 'Samsung R&D Institute',
    role: 'Software Development Intern',
    team: 'Networks R&D · end-to-end modem software',
    location: 'Bangalore, India',
    start: 'May 2018',
    end: 'Jul 2018',
    highlights: [
      { text: '', hint: 'Internship: what you built and the result' },
      // { text: 'Built unsupervised anomaly detection for eNodeB logs, cutting analysis time from 7 hours to 55 minutes at 90% accuracy.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Education, newest first. Shown in its own section on the About page.
// ---------------------------------------------------------------------------
export const education = [
  {
    slug: 'iit-dhanbad',
    institution: 'IIT (Indian School of Mines) Dhanbad',
    degree: 'B.Tech, Computer Science and Engineering',
    location: 'Dhanbad, India',
    start: '2015',
    end: '2019',
  },
];

// ---------------------------------------------------------------------------
// Skills, shown as one compact row per group.
// ---------------------------------------------------------------------------
export const skills = [
  { group: 'Languages', items: ['C++', 'C', 'Python', 'TypeScript', 'Java', 'SQL'] },
  { group: 'AWS', items: ['ECS', 'Fargate', 'EC2', 'S3', 'DynamoDB', 'RDS', 'Aurora', 'CloudWatch', 'Athena'] },
  { group: 'Systems', items: ['Distributed systems', 'Microservices', 'Networking', '4G / LTE', 'Operating systems'] },
  { group: 'Practice', items: ['System design', 'Test automation', 'Integration testing', 'CI/CD', 'Git'] },
];

// Not shown on the site at the moment (removed from About and the terminal).
// Kept here so it's easy to bring back.
export const achievements = [
  'Winner, Samsung Bixby Hackathon at IIT Dhanbad (2018)',
  'All India Rank 4159, JEE Advanced; 908, KVPY; Rank 43, WBJEE (2015)',
  "Commendation from India's HRD Ministry for academic excellence (2015)",
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'News', href: '/news/' },
];
