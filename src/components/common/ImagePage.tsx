import React from 'react';

interface ImagePageProps {
  title: string;
  src: string;
  alt: string;
}

/** 圖文頁：整張資訊圖隨螢幕寬度縮放，點圖可開新分頁看原尺寸 */
const ImagePage: React.FC<ImagePageProps> = ({ title, src, alt }) => (
  <main className="ds-container fgs-image-page">
    <h1 className="sr-only">{title}</h1>
    <figure className="content-card fgs-image-card">
      <a href={src} target="_blank" rel="noopener noreferrer" title="開啟原尺寸圖片">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>點選圖片可放大檢視</figcaption>
    </figure>
  </main>
);

export default ImagePage;
