import {
  Award,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  Code2,
  FlaskConical,
  GraduationCap,
  Headset,
  Leaf,
  Palette,
  Smile,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react';
import type { AdvantageItem, ProgramItem } from '../data/siteData';

export function ProgramIcon({ icon }: { icon: ProgramItem['icon'] }) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'calculate':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'menu_book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'science':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'assignment':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'psychology':
      return <Brain className={cls} aria-hidden="true" />;
  }
}

export function AdvantageIcon({ icon }: { icon: AdvantageItem['icon'] }) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'smile':
      return <Smile className={cls} aria-hidden="true" />;
    case 'headset':
      return <Headset className={cls} aria-hidden="true" />;
    case 'user_check':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function WhatsAppGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.83 1.58 5.39L2.5 21.5l4.23-1.06A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.43 1.33-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
    </svg>
  );
}
