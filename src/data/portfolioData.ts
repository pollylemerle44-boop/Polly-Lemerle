export const PORTFOLIO_IMAGES = {
  annaShot1:
    'https://lh3.googleusercontent.com/aida/ALJJyrAXSiLbEoDh4Sgcd7Oj2W3iE7PtqM5LfcPv_sYnTADC5AA6rmBDYsz4hal-ZiXbXfXvXfcAqF-kguWFdAt5wjatpU8l9Ce1jaIZ8uYU_0kqlxnDFYuszx5Tv0t3X82R0cfBb6ENja9gkt8qqVxLpanh55rnVLsjsG2CQUdpZQfIOpMumClh6yQOVIjFTk2dIzO1389r1AcoDfleGdqddOTCoJdzvSgyxHrhJYABVnW3cIkOPfXmwp0H7F4',
  annaShoot2:
    'https://lh3.googleusercontent.com/aida/ALJJyrCkYDRvNGgPEi4Qpfmt1QPiIF3bhP8EN09O5ZuNzrwiHCTvyyoe0TT5gyCY6V_2unD8ivw0Uvva-RciO_raNaNgUdOMLz8aiEUJOohcCf82JCevPBT5TFUOlZxUZhzXiRH6W6-AtTX7ea2mnNmWEYotNpwlv1IE0HWJ-cu5vLDUyPYQ0AvkxmU1RltrQfal6oRWWH7-ptRNDdjcCYwLSNZslqtO8InsE86FVA_pzClXbUDwbS_aRJReSWo',
  runwayBackstage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBsaiq870sMjzhz0EmVflApNI94TjsDHrFzgvma6iCTgZCuUqLXi8HkZdxpp15R5n1Mh0UZrd3EYX2Vto1bVSiHpOFC1sxPM17-r34pbz0jwojWELWDYBo-wGyTzNODT3FWU1znmsze5moh0Z_dZjoAoyy1fiAfjT7FRVELI0P5dK5V-Gi3C8TMe5CQ3zhcJnlRe-qL4A3-ohnK14sI8TnUSSKmsMQW4FM5QOeYEEEQ99ZmLIIT4Cuvejs',
  runwayShowWide:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZe8EexeXrS0ZUKvESW1NOQSzsCvLO2yX390iXM8AsBa92-3fMK2_WmRbyv93LpiPonhv4Zi8tWrlweHleCXWUmXIF9Q0WB4Y9brskeDJ1EZa-7TOXWiFueKgb9fCVSQ8NSBHzv3nGgD17aPNjsPU9Ek8NwXpc9XkHI2zuw-FxbqWt3CMD8SaEaSm4CFydBA-iKSCaJjWZ6o7u8vj2-I5SlZCD7NG0s1TJMzTd8rCAVthVg-daJ7CGW84',
  annaShootLaPerle:
    'https://lh3.googleusercontent.com/aida/ALJJyrDd8EKWXDu6GEk6p7wL8YonEso47aoP1noABuG8Ywn66UDzp24l-hWvO-ptm0zkKx6Z1GD1dWH5cn9Wx2AJeh-GkC5egWL1qOBVUNlu301Dn9nHBHvMEQP7SKdDWawNf1a6j25kYm4m_5GFKcR47PDzgeaqwZxglim853l4f9OL7ZkQbAHpE5FD5nivmhv0u6wyIMJ7u_JXIHKkp37HqNOM37DtyLVDrgvlDeLBsD8Y6-_kkbTUwT9BUQ0',
  natanWorkPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSDzT25SSykfATqV6WaW3F2K7IL2xTU8qIe3tzd6oR8LTNKxyaU896dVirItJT3BPdtihG04U_9RWpLDgmU4RqhFdY9vO6AFZWJD2pAank9SmOl-4t5wMW_1X4H-SRlK4zrZL2fRUvESNoFN6xiqbgcWqn_YCMM2xaiDQU4rRd2RkxAe-bEI1f--29BBXeN6gtfLC713bLycIIwbuzrilQWqwdPmuiek7E7saARiozPqgapLr4ewaYTi0',
  yohjiRunway: '/assets/aistudio/yohji_image_4a85a1a1.jpg',
  yohjiCenterHero: '/assets/aistudio/image_2_yohji_ca24bb60.webp',
  trustPlaceLogo: '/assets/aistudio/TRUST_PLACE_LOGO_0d26a907.png',
  natanLogo: '/assets/aistudio/NATAN_LOGO_029c1398.jpg',
  showRunwaySpotlights: '/assets/aistudio/IMG_1107_2_969fccb9.jpg',
  jitroisBackstageWall: '/assets/aistudio/IMG_0920_2_da58340c.jpg',
  ringRunwayShow: '/assets/aistudio/slg_defile__da12ce6f.jpg',
} as const;

export type ProjectCategory = 'ALL' | 'SHOOTING' | 'RUNWAY' | 'BRAND';

export interface ProjectCaseStudy {
  id: 'project-01' | 'project-02' | 'project-03';
  indexLabel: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  cursorLabel: string;
  title: string;
  subtitle: string;
  year: string;
  location: string;
  role: string;
  coverImage: string;
  coverAlt: string;
  badgeStyle: 'burgundy' | 'obsidian';
  isFilm?: boolean;
  summary: string;
  deliverables: string[];
  credits: { label: string; value: string }[];
  gallery: { src: string; alt: string; caption: string }[];
  brandShowcase?: {
    name: string;
    logo: string;
    url: string;
    caption: string;
  }[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'project-01',
    indexLabel: '01 / SHOOTING',
    category: 'SHOOTING',
    cursorLabel: 'VIEW',
    title: 'Fashion Shooting',
    subtitle: 'Photo Editorial',
    year: '2025—2026',
    location: 'Paris, France',
    role: 'Creative Direction & Production',
    coverImage: PORTFOLIO_IMAGES.annaShootLaPerle,
    coverAlt: 'Project 01 Fashion Shooting',
    badgeStyle: 'burgundy',
    summary:
      'Curated editorial photography series captured across Paris—combining Parisian street texture, sculptural tailoring movement, and natural light direction.',
    deliverables: [
      'Creative concept & moodboarding',
      'On-set direction & casting coordination',
      'Editorial photo curation & sequencing',
      'Campaign rollout visuals',
    ],
    credits: [
      { label: 'Direction', value: 'Polly Lemerle' },
      { label: 'Location', value: 'La Perle & Le Marais, Paris' },
      { label: 'Format', value: 'Editorial Photography Series' },
    ],
    gallery: [
      {
        src: PORTFOLIO_IMAGES.annaShootLaPerle,
        alt: 'La Perle Paris editorial shoot',
        caption: 'Scene 01 — La Perle Paris exterior movement',
      },
      {
        src: PORTFOLIO_IMAGES.annaShoot2,
        alt: 'Parisian stone wall fashion portrait',
        caption: 'Scene 02 — Architectural stone contrast',
      },
      {
        src: PORTFOLIO_IMAGES.annaShot1,
        alt: 'Parisian editorial fashion movement',
        caption: 'Scene 03 — Daylight street silhouette',
      },
    ],
  },
  {
    id: 'project-02',
    indexLabel: '02 / RUNWAY',
    category: 'RUNWAY',
    cursorLabel: 'VIEW',
    title: 'Shows & Backstage',
    subtitle: 'Gallery Archive',
    year: '2026',
    location: 'Paris Fashion Week',
    role: 'Press Relations & Backstage Coordination',
    coverImage: PORTFOLIO_IMAGES.showRunwaySpotlights,
    coverAlt: 'Project 02 Fashion Shows and Backstage',
    badgeStyle: 'obsidian',
    summary:
      'Curated documentation from Paris Fashion Week showrooms, press seating, talent fittings, and backstage choreography—capturing the precision behind luxury runway moments.',
    deliverables: [
      'Guest list & VIP seating orchestration',
      'Press showroom & media loan tracking',
      'Talent & VIP fitting assistance',
      'Post-event & biannual press reporting',
    ],
    credits: [
      { label: 'House', value: 'Yohji Yamamoto — Paris' },
      { label: 'Season', value: 'PFW 2026' },
      { label: 'Scope', value: 'Press Relations & Show Production' },
    ],
    gallery: [
      {
        src: PORTFOLIO_IMAGES.showRunwaySpotlights,
        alt: 'Paris Fashion Week runway under spotlights',
        caption: 'Runway Spotlight — Industrial Venue Presentation',
      },
      {
        src: PORTFOLIO_IMAGES.yohjiCenterHero,
        alt: 'Yohji Yamamoto runway silhouette',
        caption: 'Yohji Yamamoto — Runway Presentation',
      },
      {
        src: PORTFOLIO_IMAGES.jitroisBackstageWall,
        alt: 'Jitrois Paris lookbook photo wall',
        caption: 'Jitrois Paris — Backstage Lookbook Wall',
      },
      {
        src: PORTFOLIO_IMAGES.ringRunwayShow,
        alt: 'Boxing ring runway presentation',
        caption: 'Paris Runway — Boxing Ring Staging',
      },
    ],
  },
  {
    id: 'project-03',
    indexLabel: '03 / BRAND',
    category: 'BRAND',
    cursorLabel: 'VIEW',
    title: 'Brand & Comm',
    subtitle: 'Trust Place & NATAN',
    year: '2024—2025',
    location: 'Paris, France',
    role: 'Marketing & Communication Assistant',
    coverImage: PORTFOLIO_IMAGES.trustPlaceLogo,
    coverAlt: 'Trust Place and NATAN brand logos',
    badgeStyle: 'burgundy',
    summary:
      'Brand identity redesign, digital communication architecture, and luxury retail storytelling across Trust Place rebranding (including VivaTech presence) and Maison NATAN at Le Bon Marché.',
    deliverables: [
      'Visual identity & website redesign',
      'Social media campaigns (Canva, Figma, Adobe)',
      'Press articles & magazine features',
      'In-boutique luxury client experience',
    ],
    credits: [
      { label: 'Brands', value: 'Trust Place / NATAN' },
      { label: 'Events', value: 'VivaTech Paris & Le Bon Marché' },
      { label: 'Tools', value: 'Figma, Adobe Suite, InDesign, Canva' },
    ],
    gallery: [
      {
        src: PORTFOLIO_IMAGES.trustPlaceLogo,
        alt: 'Trust Place logo',
        caption: 'Trust Place — Brand Identity & Digital Platform',
      },
      {
        src: PORTFOLIO_IMAGES.natanLogo,
        alt: 'NATAN logo',
        caption: 'NATAN — Maison Couture & Retail Communication',
      },
    ],
    brandShowcase: [
      {
        name: 'Trust Place',
        logo: PORTFOLIO_IMAGES.trustPlaceLogo,
        url: 'https://www.trust-place.com/fr',
        caption: 'Trust Place — Brand Identity & Digital Platform',
      },
      {
        name: 'NATAN',
        logo: PORTFOLIO_IMAGES.natanLogo,
        url: 'https://www.natan.be/fr',
        caption: 'NATAN — Maison Couture & Retail Communication',
      },
    ],
  },
];

export interface EducationItem {
  period: string;
  institution: string;
  program: string;
  highlight?: boolean;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: 'Sept 2025 – Present',
    institution: 'EFAP Paris',
    program: 'MBA Marketing & Communication Strategy',
    highlight: true,
  },
  {
    period: 'Graduated April 2025',
    institution: 'EIML Paris',
    program: 'Bachelor in Luxury Marketing and Management',
  },
  {
    period: 'Sept – Dec 2024',
    institution: 'Florence University of the Arts',
    program: 'Fashion, Digital Marketing and International Management',
  },
  {
    period: 'Jan – April 2024',
    institution: 'London College of Fashion',
    program: 'Fashion Business Course',
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  bullets: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  imagePosition?: 'top' | 'center';
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'yohji-yamamoto',
    period: 'Paris | January 2026 – July 2026',
    company: 'Yohji Yamamoto',
    role: 'Press Relations Assistant',
    featured: true,
    image: PORTFOLIO_IMAGES.yohjiRunway,
    imageAlt: 'Yohji Yamamoto Paris runway presentation',
    imagePosition: 'center',
    bullets: [
      'Coordination of press showrooms and media loans.',
      'Participation in fashion show organization, including guest lists and guest reception.',
      'Contribution to post-event reports and biannual reports.',
      'Assistance with talent and VIP appointments and fittings.',
    ],
  },
  {
    id: 'trust-place',
    period: 'May 2025 – August 2025',
    company: 'Trust Place',
    role: 'Marketing & Communication Assistant',
    bullets: [
      'Complete redesign of visual identity and website (rebranding).',
      'Creation of social media content and visuals using Canva, Figma and Adobe.',
      'Writing press articles and magazine content.',
      'Participation in VivaTech: networking and event communication.',
    ],
  },
  {
    id: 'natan',
    period: 'Bon Marché | Jun – Aug 2024',
    company: 'NATAN',
    role: 'Communication Assistant & Sales Advisor',
    image: PORTFOLIO_IMAGES.natanWorkPhoto,
    imageAlt: 'NATAN Bon Marché boutique',
    imagePosition: 'top',
    bullets: [
      'Social media presence & website ergonomics ideas.',
      'Customer reception and personalized shopping advice.',
      'Visual communication via Canva, Adobe and InDesign.',
    ],
  },
  {
    id: 'la-reserve',
    period: 'La Baule-Escoublac | Jul–Aug 2022 & Jun–Aug 2023',
    company: 'La Réserve — Ralph Lauren Corner',
    role: 'Sales Advisor',
    bullets: [
      'Customer reception and information.',
      'Cash register management & stock management.',
      'Window display management and visual merchandising.',
    ],
  },
];

export const SKILLS_COLUMNS = [
  {
    title: 'Creative & Digital',
    items: [
      'Brand Content',
      'Visual Creation (Canva, Figma, Adobe Suite)',
      'Press Relations and Media Loans',
      'Print & Digital Writing',
      'Luxury Trends and Strategic Research',
    ],
  },
  {
    title: 'Technical',
    items: [
      'Microsoft Office',
      'Wix (Website Creation)',
      'Analysis & Reporting',
      'Launchmetrics',
    ],
  },
  {
    title: 'Languages',
    items: [
      'French — Native',
      'English — Native',
      'Spanish — Academic level',
      'Chinese — Basic knowledge',
    ],
  },
];
