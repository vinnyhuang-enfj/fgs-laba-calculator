import React, { useEffect, useState } from 'react';
import App from './App';
import SiteHeader, { PAGES, PageKey } from './components/common/SiteHeader';
import ImagePage from './components/common/ImagePage';

const readPage = (): PageKey => {
  const key = window.location.hash.replace('#', '') as PageKey;
  return PAGES.some((p) => p.key === key) ? key : 'calculator';
};

const IMAGE_PAGES: Record<Exclude<PageKey, 'calculator'>, { title: string; src: string; alt: string }> = {
  origin: {
    title: '臘八粥的由來',
    src: '/images/臘八粥的由來.png',
    alt: '星雲大師如是說「臘八粥」的由來：1. 苦行六年、2. 體悟中道、3. 牧羊女供養乳糜、4. 臘八日睹星開悟、5. 效法供佛，溫暖流傳',
  },
  ingredients: {
    title: '臘八粥的食材',
    src: '/images/臘八粥的食材.png',
    alt: '臘八粥的食材寶庫：基底米食（蓬萊米、糯米）、鮮蔬好夥伴（青江菜、胡蘿蔔、芋頭、木耳、生薑）、口感調味隊（油條、豆腐、油、鹽、胡椒）、植物蛋白組（花生、蓮子、黃豆）',
  },
  cooking: {
    title: '臘八粥的料理',
    src: '/images/臘八粥的料理.png',
    alt: '星雲大師傳授料理「臘八粥」的秘訣：油與米的融合。1. 薑油炸至酥脆、2. 炒香胡椒、3. 爆入醬料、4. 炒米吸收油脂與醬香、5. 放入食材',
  },
};

export default function Site() {
  const [page, setPage] = useState<PageKey>(readPage);

  useEffect(() => {
    const onHash = () => {
      setPage(readPage());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const label = PAGES.find((p) => p.key === page)?.label ?? '臘八粥';
    document.title = `${label}｜佛光山台北道場`;
  }, [page]);

  return (
    <div className="fgs-site">
      <SiteHeader current={page} />

      <div className="fgs-hero" aria-hidden="true">
        <div className="fgs-hero-inner">
          <p>{PAGES.find((p) => p.key === page)?.label}</p>
        </div>
      </div>

      {/* 試算頁保持掛載，切換分頁回來時人數、勾選與計時器狀態不會重設 */}
      <div style={{ display: page === 'calculator' ? undefined : 'none' }}>
        <App />
      </div>

      {page !== 'calculator' && <ImagePage {...IMAGE_PAGES[page]} />}

      <footer className="platform-footer">
        <div className="platform-footer-inner">
          <span>
            <strong>佛光山台北道場</strong>・臘八粥的試算、由來、食材與料理
          </span>
          <span className="fgs-footer-note">核心理論相依：佛光山正統典座烹飪心法、星雲大師臘八粥講習規約</span>
        </div>
      </footer>
    </div>
  );
}
