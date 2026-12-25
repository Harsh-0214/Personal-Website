export const personal = {
  name: 'Harsh Tamakuwala',
  firstName: 'Harsh',
  lastName: 'Tamakuwala',
  initials: 'HT',
  role: 'Software Engineer',
  eyebrow: 'Python Backend · Cloud · Automation',
  tagline: "I'm a software engineer specializing in Python backend development and automation. I've built network provisioning tools at CBC-Radio Canada, and I co-founded Strive Web Design.",
  location: 'Toronto, ON, Canada',
  email: 'harshtamakuwala03@gmail.com',
  phone: '647-333-0353',
  github: 'https://github.com/harsh-0214',
  linkedin: 'https://www.linkedin.com/in/harshtamakuwala/',
  education: 'B.Eng. (Honours), Software Engineering',
  school: 'Ontario Tech University',
  graduation: 'April 2026',
  status: 'Open to software engineering roles',
};

export const stats = [
  { value: '80%', label: 'Less Config Time' },
  { value: '1,000+', label: 'Devices Tracked' },
  { value: '30+', label: 'Websites Delivered' },
];

export const skillCategories = ['All', 'Languages', 'Frameworks', 'Cloud & DevOps', 'Data', 'Automation & AI', 'Tools'] as const;
export type SkillCategory = typeof skillCategories[number];

export const skills: Record<string, string[]> = {
  Languages:         ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL', 'PowerShell'],
  Frameworks:        ['React', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'Django', 'REST APIs'],
  'Cloud & DevOps':  ['GCP', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Grafana', 'Linux'],
  Data:              ['PostgreSQL', 'MySQL', 'SQLite', 'BigQuery', 'Pub/Sub', 'Dataflow'],
  'Automation & AI': ['Ansible', 'NetBox', 'Cisco Catalyst Center', 'Anthropic API', 'Claude Code', 'n8n', 'HubSpot'],
  Tools:             ['Git', 'Jira', 'Postman', 'PyTest', 'JUnit'],
};

export const marqueeRow1 = ['Python', 'FastAPI', 'Django', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Java', 'Spring Boot', 'C++', 'REST APIs'];

export const marqueeRow2 = ['GCP', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'BigQuery', 'GitHub Actions', 'Jenkins', 'Grafana', 'Linux', 'Ansible', 'NetBox'];

export const experience = [
  {
    role: 'Co-Founder & Lead Engineer',
    company: 'Strive Web Design',
    period: 'Mar 2026 – Present',
    location: 'Remote',
    bullets: [
      'Delivered **30+ websites**, from landing pages to e-commerce stores, using Next.js and REST APIs deployed through Vercel.',
      'Expanded the agency into AI automation by building client workflows with **n8n** and **HubSpot**.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'CBC-Radio Canada',
    period: 'Sep 2024 – Aug 2025',
    location: 'Toronto, ON',
    bullets: [
      'Cut configuration time by **80%** for WTI out-of-band servers with a Zero Touch Provisioning script in Python and NetBox.',
      'Replaced manual IP address and VLAN assignment with a **Python/Django** NetBox plugin.',
      'Built Python tooling on the Cisco Catalyst Center API that automated deployment of **100+ devices** in a data center build.',
      'Built inventory automation in Google Apps Script that tracks **1,000+ networking devices** across Ontario.',
    ],
  },
  {
    role: 'Director of Web Operations',
    company: 'Ontario Tech Engineering Society',
    period: 'Sep 2023 – Apr 2024',
    location: 'Oshawa, ON',
    bullets: [
      'Led a team of **5+ engineers** through a revamp of the society website.',
      'Improved delivery speed by **40%** with Agile/Scrum, Jira and structured Git code review.',
      'Grew organic traffic by **20%** through performance work and monitoring.',
    ],
  },
];

export const certifications = [
  { name: 'Cisco Certified Network Associate (CCNA)', abbr: 'CCNA', issuer: 'Cisco' },
  { name: 'AWS Certified Cloud Practitioner', abbr: 'AWS', issuer: 'Amazon Web Services' },
  {
    name: 'Intro to Machine Learning on AWS',
    abbr: 'AWS',
    issuer: 'Coursera',
    description: 'Hands-on exercises with Amazon Rekognition, Textract, Comprehend, Transcribe and Translate.',
  },
];
