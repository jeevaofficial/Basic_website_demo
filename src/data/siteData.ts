import type { GalleryItem } from '../types';

export const STUDIO_IMAGES = {
  heroStudio: '/src/assets/images/hero_studio_1798777956211.jpg',
  aboutTeam: '/src/assets/images/about_team_1798777955569.jpg',
  galleryCoding: '/src/assets/images/gallery_coding_1798777956498.jpg',
  galleryMath: '/src/assets/images/gallery_math_1798777956191.jpg',
  galleryNook: '/src/assets/images/gallery_nook_1798777956830.jpg',
  galleryDesign: '/src/assets/images/gallery_design_1798777956762.jpg',
} as const;

export const STUDIO_CONTACT = {
  phoneDisplay: '+1 (503) 555-0194',
  phoneHref: 'tel:+15035550194',
  email: 'hello@lumenlearninghub.com',
  emailHref: 'mailto:hello@lumenlearninghub.com',
  addressShort: '418 Alder Grove Lane, Portland',
  addressFooter: '418 Alder Grove Lane, Suite 204, Portland, OR',
  addressFull: '418 Alder Grove Lane, Suite 204, Portland, OR 97205',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  studioName: 'Alder Grove Studio',
  directionsHint: '2 mins from Central Library · Free street parking',
} as const;

export interface ProgramItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'calculate' | 'code' | 'palette' | 'menu_book' | 'science' | 'assignment' | 'psychology';
  contactServiceName: string;
}

export const HOME_PROGRAMS: ProgramItem[] = [
  {
    id: 'math-mastery',
    title: 'Mathematics Mastery',
    subtitle: 'Grades 4–11',
    description:
      'Visual problem-solving, algebra foundations, and step-by-step reasoning without rote memorization.',
    icon: 'calculate',
    contactServiceName: 'Secondary School Tuition',
  },
  {
    id: 'applied-coding',
    title: 'Applied Coding Studio',
    subtitle: 'Ages 11–17',
    description:
      'Hands-on Python, web fundamentals, and logic projects built from scratch in small guided cohorts.',
    icon: 'code',
    contactServiceName: 'Secondary School Tuition',
  },
  {
    id: 'design-craft',
    title: 'Design & Digital Craft',
    subtitle: 'Ages 12–17',
    description:
      'Visual composition, typography, and beginner UI prototyping using paper wireframes and modern tools.',
    icon: 'palette',
    contactServiceName: 'Personalised Learning Support',
  },
  {
    id: 'exam-prep',
    title: 'Exam Prep & Study Skills',
    subtitle: 'Term & Finals',
    description:
      'Timed practice papers, note-taking systems, and calm test-day strategies that reduce exam anxiety.',
    icon: 'menu_book',
    contactServiceName: 'Exam Preparation',
  },
];

export const TUITION_PROGRAMMES: ProgramItem[] = [
  {
    id: 'primary-tuition',
    title: 'Primary School Tuition',
    subtitle: 'Grades 1–6 · Core Subjects',
    description:
      'Strong foundations in reading comprehension, writing fluency, and visual mathematics through gentle guided practice.',
    icon: 'menu_book',
    contactServiceName: 'Primary School Tuition',
  },
  {
    id: 'secondary-tuition',
    title: 'Secondary School Tuition',
    subtitle: 'Grades 7–11 · STEM & English',
    description:
      'Deep concept clarity in algebra, geometry, sciences, and analytical essay writing with weekly problem sets.',
    icon: 'science',
    contactServiceName: 'Secondary School Tuition',
  },
  {
    id: 'exam-preparation',
    title: 'Exam Preparation',
    subtitle: 'Finals & Entrance',
    description:
      'Timed mock papers, marking-scheme walkthroughs, and calm pacing techniques to build exam-day composure.',
    icon: 'assignment',
    contactServiceName: 'Exam Preparation',
  },
  {
    id: 'personalised-support',
    title: 'Personalised Learning Support',
    subtitle: '1-on-1 & Study Skills',
    description:
      'Individualised study plans, executive-function coaching, and targeted catch-up support tailored to each learner.',
    icon: 'psychology',
    contactServiceName: 'Personalised Learning Support',
  },
];

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'award'
    | 'wallet'
    | 'smile'
    | 'headset'
    | 'user_check'
    | 'graduation'
    | 'leaf'
    | 'trending';
}

export const HOME_ADVANTAGES: AdvantageItem[] = [
  {
    id: 'professional',
    title: 'Professional Service',
    description:
      'Experienced subject mentors following structured weekly lesson plans and clear learning goals.',
    icon: 'award',
  },
  {
    id: 'pricing',
    title: 'Affordable Pricing',
    description:
      'Simple monthly tuition with printed materials included and zero hidden registration fees.',
    icon: 'wallet',
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    description:
      'Bi-weekly parent summaries keep families informed on strengths, attendance, and next steps.',
    icon: 'smile',
  },
  {
    id: 'support',
    title: 'Reliable Support',
    description:
      'Drop-in homework clinic twice a week plus flexible makeup sessions when schedules shift.',
    icon: 'headset',
  },
];

export const ABOUT_ADVANTAGES: AdvantageItem[] = [
  {
    id: 'personalised',
    title: 'Personalised Attention',
    description:
      'Maximum six students per table so every question is heard and every concept is checked in real time.',
    icon: 'user_check',
  },
  {
    id: 'educators',
    title: 'Experienced Educators',
    description:
      'Dedicated subject specialists with classroom teaching backgrounds who explain complex ideas simply.',
    icon: 'graduation',
  },
  {
    id: 'environment',
    title: 'Supportive Learning Environment',
    description:
      'Sunlit, distraction-free study rooms where students feel safe to ask questions and learn from mistakes.',
    icon: 'leaf',
  },
  {
    id: 'progress',
    title: 'Progress-Focused Teaching',
    description:
      'Clear term milestones and bi-weekly parent updates so families always see steady, measurable growth.',
    icon: 'trending',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'coding-table',
    src: STUDIO_IMAGES.galleryCoding,
    alt: 'Students collaborating at oak tables during a coding workshop',
    caption: 'Collaborative coding table',
    detail:
      'Small cohorts of up to six learners pair-program Python and web projects side by side with a mentor guiding logic and debugging.',
  },
  {
    id: 'math-workbooks',
    src: STUDIO_IMAGES.galleryMath,
    alt: 'Grid-paper math workbooks and brass ruler on a limestone desk',
    caption: 'Structured math workbooks',
    detail:
      'Printed diagnostic workbooks let students sketch visual proofs, annotate steps by hand, and build durable recall.',
  },
  {
    id: 'reading-nook',
    src: STUDIO_IMAGES.galleryNook,
    alt: 'Sunlit reading corner with sage chairs and oak shelving',
    caption: 'Quiet reading & study nook',
    detail:
      'A calm corner for reading comprehension check-ins, independent revision, or waiting comfortably before a session begins.',
  },
  {
    id: 'design-sprints',
    src: STUDIO_IMAGES.galleryDesign,
    alt: 'Paper wireframes and color swatches arranged for a student design session',
    caption: 'Tactile design sprints',
    detail:
      'Students begin every digital project on paper—exploring layout grids, typography hierarchy, and color contrast before opening a screen.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'meera',
    quote:
      '“My son went from dreading algebra homework to explaining equations at the dinner table. The small-group pace made all the difference.”',
    name: 'Meera Krishnan',
    role: 'Parent of Grade 8 student',
    rating: 5,
  },
  {
    id: 'david',
    quote:
      '“Clear communication, fair pricing, and mentors who genuinely care. Our daughter built her first Python project within six weeks.”',
    name: 'David Alvarez',
    role: 'Parent of Grade 10 student',
    rating: 5,
  },
  {
    id: 'hannah',
    quote:
      '“The studio feels calm and welcoming—never stressful. The weekly study-skills check-ins helped me raise two full letter grades.”',
    name: 'Hannah Lim',
    role: 'Grade 11 student',
    rating: 5,
  },
];

export const STUDENT_CLASS_OPTIONS = [
  'Primary (Grades 1–3)',
  'Upper Primary (Grades 4–6)',
  'Lower Secondary (Grades 7–8)',
  'Upper Secondary (Grades 9–11)',
] as const;

export const INTERESTED_SERVICE_OPTIONS = [
  'Primary School Tuition',
  'Secondary School Tuition',
  'Exam Preparation',
  'Personalised Learning Support',
] as const;
