import React from 'react';
import { Soup, BookOpen, Sprout, CookingPot } from 'lucide-react';

export type PageKey = 'calculator' | 'origin' | 'ingredients' | 'cooking';

export const PAGES: { key: PageKey; label: string; icon: typeof Soup }[] = [
  { key: 'calculator', label: '臘八粥的試算', icon: Soup },
  { key: 'origin', label: '臘八粥的由來', icon: BookOpen },
  { key: 'ingredients', label: '臘八粥的食材', icon: Sprout },
  { key: 'cooking', label: '臘八粥的料理', icon: CookingPot },
];

interface SiteHeaderProps {
  current: PageKey;
}

/** 佛光山台北道場頁首：左側 Logo、右側四個分頁按鈕（以網址 #hash 切換頁面） */
const SiteHeader: React.FC<SiteHeaderProps> = ({ current }) => (
  <header className="fgs-header">
    <div className="fgs-header-inner">
      <a className="fgs-brand" href="#calculator" aria-label="佛光山台北道場・臘八粥的試算">
        <img
          src="/images/logo-orange-hd.svg"
          alt="佛光山台北道場 FO GUANG SHAN TAIPEI VIHARA"
          width={330}
          height={111}
        />
      </a>
      <nav className="fgs-nav" aria-label="臘八粥主選單">
        {PAGES.map((p) => (
          <a
            key={p.key}
            href={`#${p.key}`}
            className="fgs-nav-btn"
            aria-current={current === p.key ? 'page' : undefined}
          >
            <p.icon aria-hidden="true" />
            <span>{p.label}</span>
          </a>
        ))}
      </nav>
    </div>
  </header>
);

export default SiteHeader;
