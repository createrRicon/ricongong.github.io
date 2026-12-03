import { useEffect, useState } from 'react';
import { SITE_META } from '../data/portfolio';
import { DesktopBento } from '../components/DesktopBento';
import { MobileBento } from '../components/MobileBento';
import headerBookIcon from '../assets/icons/header-book.svg';

const MOBILE_BREAKPOINT = 768;

export function HomePage() {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = viewportWidth < MOBILE_BREAKPOINT;
  const desktopPadding = 48;
  const scale = isMobile
    ? 1
    : Math.min(1, (viewportWidth - desktopPadding) / 1200);

  return (
    <div className={`page-shell ${isMobile ? 'is-mobile' : 'is-desktop'}`}>
      <div
        className="page-inner"
        style={
          !isMobile && scale < 1
            ? {
                width: 1200,
                transform: `scale(${scale})`,
                transformOrigin: 'top center',
                marginBottom: `${(scale - 1) * 820}px`,
              }
            : undefined
        }
      >
        <header className="site-header">
          <div className="header-brand">
            <img
              src={headerBookIcon}
              alt=""
              aria-hidden="true"
              className="header-icon"
            />
            <h1 className="header-title">{SITE_META.title}</h1>
            <p className="header-subtitle">{SITE_META.subtitle}</p>
          </div>
          <span className="header-year">{SITE_META.yearRange}</span>
        </header>

        <main>{isMobile ? <MobileBento /> : <DesktopBento />}</main>
      </div>
    </div>
  );
}
