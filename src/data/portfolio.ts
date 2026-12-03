export type CardId =
  | 'ai'
  | 'mobile'
  | 'code'
  | 'resume'
  | 'brand'
  | 'intern';

export interface PortfolioCard {
  id: CardId;
  title: string;
  description: string;
  to?: string;
  href?: string;
  background: string;
  mobileBackground?: string;
}

export const SITE_META = {
  title: 'Ricon Portfolio',
  shortTitle: 'Ricon',
  subtitle: 'UI/UX Designer',
  yearRange: '2023-2026',
  currentYear: '2026',
} as const;

export const PORTFOLIO_CARDS: Record<CardId, PortfolioCard> = {
  ai: {
    id: 'ai',
    title: 'AI Agent',
    description: 'Create a brand new AI agent within 3 weeks.',
    to: '/case/ai-agent',
    background: 'linear-gradient(90deg, rgb(133, 100, 251) 0%, rgb(209, 100, 251) 100%)',
  },
  mobile: {
    id: 'mobile',
    title: 'Mobile',
    description: 'Improve the mobile app user experience.',
    href: 'https://smiling-panther-54a.notion.site/3237a09565d180bc830cf89d164c1d20?source=copy_link',
    background: 'linear-gradient(90deg, rgb(38, 139, 251) 0%, rgb(51, 225, 174) 87.22%)',
    mobileBackground: 'linear-gradient(90deg, rgb(250, 111, 50) 0%, rgb(251, 147, 55) 76.93%)',
  },
  code: {
    id: 'code',
    title: 'Code Block',
    description:
      'Designed the code block node to bring coding capabilities into a no-code workflow engine.',
    href: 'https://smiling-panther-54a.notion.site/3237a09565d1800fa75dea6f7e060084?source=copy_link',
    background: 'linear-gradient(90deg, rgb(250, 111, 50) 0%, rgb(251, 147, 55) 76.93%)',
    mobileBackground: 'linear-gradient(90deg, rgb(38, 139, 251) 0%, rgb(51, 225, 174) 87.22%)',
  },
  resume: {
    id: 'resume',
    title: 'Résumé',
    description: 'Have a look',
    to: '/resume',
    background: 'rgb(0, 0, 125)',
  },
  brand: {
    id: 'brand',
    title: 'Brand',
    description: "Designed Qingflow's marketing landing pages.",
    href: 'https://qingflow.com/',
    background: 'linear-gradient(91deg, rgb(17, 135, 91) 0%, rgb(50, 186, 63) 100%)',
  },
  intern: {
    id: 'intern',
    title: 'Intern Projects',
    description: 'Click to learn more',
    href: 'https://smiling-panther-54a.notion.site/Internership-Project-70903630ae0147269ea1337c5ed44c42',
    background: 'rgb(10, 0, 127)',
  },
};
