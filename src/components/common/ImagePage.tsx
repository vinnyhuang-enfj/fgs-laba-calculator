import React from 'react';

interface ImagePageProps {
  title: string;
  src: string;
  alt: string;
}

/** 圖文頁：整張資訊圖隨螢幕寬度縮放 */
const ImagePage: React.FC<ImagePageProps> = ({ title, src, alt }) => (
  <main className="ds-container fgs-image-page">
    <h1 className="sr-only">{title}</h1>
    <figure className="content-card fgs-image-card">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  </main>
);

export default ImagePage;
