import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomableImage } from './CaseLayout';

export interface CalloutPin {
  id: string;
  /** Vertical position on image in percentage (0-100) */
  yPercent: number;
  /** Horizontal anchor on image in percentage (0-100) */
  xPercent: number;
  text: string;
}

interface CompetitorShowcaseProps {
  brand: 'notion' | 'airtable';
  name: string;
  items: Array<{
    image: string;
    alt: string;
    pins: CalloutPin[];
  }>;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function NotionLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d="M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z"
        fill="#FFFFFF"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917zM25.92 19.523c-5.247 0.353 -6.437 0.433 -9.417 -1.99L8.927 11.507c-0.77 -0.78 -0.383 -1.753 1.557 -1.947l53.193 -3.887c4.467 -0.39 6.793 1.167 8.54 2.527l9.123 6.61c0.39 0.197 1.36 1.36 0.193 1.36l-54.933 3.307 -0.68 0.047zM19.803 88.3V30.367c0 -2.53 0.777 -3.697 3.103 -3.893L86 22.78c2.14 -0.193 3.107 1.167 3.107 3.693v57.547c0 2.53 -0.39 4.67 -3.883 4.863l-60.377 3.5c-3.493 0.193 -5.043 -0.97 -5.043 -4.083zm59.6 -54.827c0.387 1.75 0 3.5 -1.75 3.7l-2.91 0.577v42.773c-2.527 1.36 -4.853 2.137 -6.797 2.137 -3.107 0 -3.883 -0.973 -6.21 -3.887l-19.03 -29.94v28.967l6.02 1.363s0 3.5 -4.857 3.5l-13.39 0.777c-0.39 -0.78 0 -2.723 1.357 -3.11l3.497 -0.97v-38.3L30.48 40.667c-0.39 -1.75 0.58 -4.277 3.3 -4.473l14.367 -0.967 19.8 30.327v-26.83l-5.047 -0.58c-0.39 -2.143 1.163 -3.7 3.103 -3.89l13.4 -0.78z"
        fill="#121315"
      />
    </svg>
  );
}

export function AirtableLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 200 170" fill="none" aria-hidden="true">
      <path
        d="M90.0389 12.3675L24.0799 39.6605C18.9029 41.8015 18.9729 49.1585 24.1889 51.2005L90.4159 77.1295C96.5579 79.5345 103.38 79.5345 109.522 77.1295L175.749 51.2005C180.965 49.1585 181.035 41.8015 175.858 39.6605L109.899 12.3675C103.541 9.7365 96.3969 9.7365 90.0389 12.3675Z"
        fill="#FCB400"
      />
      <path
        d="M105.312 88.4608V153.684C105.312 158.131 109.776 161.167 113.876 159.439L185.084 129.436C187.456 128.437 188.999 126.113 188.999 123.539V59.1068C188.999 54.6968 184.599 51.6638 180.517 53.3298L109.309 82.4178C106.89 83.4058 105.312 85.8478 105.312 88.4608Z"
        fill="#18BFFF"
      />
      <path
        d="M88.0781 91.8464L66.1741 102.422L21.9701 123.765C17.8521 125.754 13.0781 122.753 13.0781 118.179V60.2964C13.0781 55.6624 17.9571 52.6584 22.0941 54.7774L88.1981 88.6364C90.6961 89.9154 90.5971 90.6294 88.0781 91.8464Z"
        fill="#F82B60"
      />
      <path
        d="M88.0781 91.8464L66.1741 102.422L14.5441 57.5894C15.9601 55.3404 18.8901 53.1354 22.0941 54.7774L88.1981 88.6364C90.6961 89.9154 90.5971 90.6294 88.0781 91.8464Z"
        fill="rgba(0,0,0,0.22)"
      />
    </svg>
  );
}

export function CompetitorShowcase({ brand, name, items }: CompetitorShowcaseProps) {
  const [activePin, setActivePin] = useState<string | null>(null);

  return (
    <div className="competitor-block">
      <div className="competitor-header">
        {brand === 'notion' ? <NotionLogo /> : <AirtableLogo />}
        <h3>{name}</h3>
      </div>

      <div className="callout-showcase-grid">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            className="callout-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: idx * 0.1, ease: EASE_OUT }}
          >
            <div className="callout-stage">
              <div className="callout-image-col">
                <ZoomableImage
                  src={item.image}
                  alt={item.alt}
                  className="callout-img"
                />
                {/* Dots and full-span horizontal leader lines positioned on the UI screenshot */}
                {item.pins.map((pin) => {
                  const isHighlighted = activePin === pin.id;
                  return (
                    <div key={pin.id}>
                      <span
                        className={`callout-leader-line ${isHighlighted ? 'is-active' : ''}`}
                        style={{
                          top: `${pin.yPercent}%`,
                          left: `${pin.xPercent}%`,
                        }}
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        className={`callout-dot ${isHighlighted ? 'is-active' : ''}`}
                        style={{ top: `${pin.yPercent}%`, left: `${pin.xPercent}%` }}
                        onMouseEnter={() => setActivePin(pin.id)}
                        onMouseLeave={() => setActivePin(null)}
                        onClick={() =>
                          setActivePin((prev) => (prev === pin.id ? null : pin.id))
                        }
                        aria-label={pin.text}
                      >
                        <span className="callout-dot-core" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="callout-notes-col">
                {item.pins.map((pin, pIdx) => {
                  const isHighlighted = activePin === pin.id;
                  return (
                    <motion.div
                      key={pin.id}
                      className={`callout-note-box ${isHighlighted ? 'is-active' : ''}`}
                      style={{ top: `${pin.yPercent}%` }}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.36,
                        delay: 0.12 + pIdx * 0.08,
                        ease: EASE_OUT,
                      }}
                      onMouseEnter={() => setActivePin(pin.id)}
                      onMouseLeave={() => setActivePin(null)}
                    >
                      {pin.text}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
