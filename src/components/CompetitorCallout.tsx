import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  useDismiss,
  useFloating,
  useInteractions,
  type Placement,
} from '@floating-ui/react';
import { ZoomableImage } from './CaseLayout';

export interface CommentPin {
  id: string;
  num: string;
  xPercent: number;
  yPercent: number;
  title: string;
  text: string;
}

export interface CompetitorTabData {
  id: 'notion' | 'airtable';
  name: string;
  tagline: string;
  screens: Array<{
    image: string;
    alt: string;
    pins: CommentPin[];
  }>;
}

interface CompetitorTabsProps {
  tabs: CompetitorTabData[];
}

export function NotionLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 100 100" fill="none" aria-hidden="true">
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
    <svg width="24" height="24" viewBox="0 0 200 170" fill="none" aria-hidden="true">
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

export function FigmaCommentPin({
  pin,
  isOpen,
  isRead = false,
  onToggle,
  onClose,
  preferLeft = false,
  index,
  total,
  onPrev,
  onNext,
}: {
  pin: CommentPin;
  isOpen: boolean;
  isRead?: boolean;
  onToggle: () => void;
  onClose?: () => void;
  preferLeft?: boolean;
  index?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isPreview = hovered && !isOpen;
  const isUnread = !isRead && !isOpen;

  const initialPlacement: Placement =
    preferLeft || pin.xPercent > 58 ? 'left-start' : 'right-start';

  const { refs, floatingStyles, context, placement } = useFloating({
    open: isOpen,
    onOpenChange: (nextOpen) => {
      if (!nextOpen && isOpen) {
        if (onClose) onClose();
        else onToggle();
      }
    },
    placement: initialPlacement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(({ rects }) => ({
        mainAxis: -rects.reference.width,
      })),
      flip({
        fallbackAxisSideDirection: 'start',
        padding: 16,
      }),
      shift({ padding: 16 }),
    ],
  });

  const dismiss = useDismiss(context, {
    outsidePress: (event) => {
      const target = event.target as HTMLElement | null;
      return !target?.closest('.figma-pin-trigger');
    },
  });

  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss]);

  const expandLeft = preferLeft || pin.xPercent > 62;
  const isLeftSide = placement.startsWith('left');

  const springTransition = {
    type: 'spring' as const,
    stiffness: 460,
    damping: 36,
    mass: 0.85,
  };

  const targetBorderRadius = isPreview
    ? expandLeft
      ? '18px 18px 2px 18px'
      : '18px 18px 18px 2px'
    : expandLeft
      ? '16px 16px 2px 16px'
      : '16px 16px 16px 2px';

  return (
    <div
      className={`figma-pin-anchor ${isOpen ? 'is-open' : ''} ${
        hovered ? 'is-hovered' : ''
      } ${expandLeft ? 'expand-left' : ''}`}
      style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
    >
      <motion.button
        ref={refs.setReference}
        type="button"
        className={`figma-pin-trigger ${isOpen ? 'is-open' : ''} ${
          isUnread ? 'is-unread' : ''
        } ${isPreview ? 'is-preview' : ''} ${expandLeft ? 'expand-left' : ''}`}
        initial={false}
        animate={{
          height: isPreview ? 54 : 32,
          paddingTop: isPreview ? 9 : 2,
          paddingBottom: isPreview ? 9 : 2,
          paddingLeft: isPreview ? (expandLeft ? 16 : 10) : 2,
          paddingRight: isPreview ? (expandLeft ? 10 : 16) : 2,
          borderRadius: targetBorderRadius,
        }}
        transition={springTransition}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        {...getReferenceProps({
          onClick: (e) => {
            e.stopPropagation();
            setHovered(false);
            onToggle();
          },
        })}
        aria-expanded={isOpen}
        aria-label={`查看批注 ${pin.num}：${pin.title}`}
      >
        <span className="figma-pin-avatar">R</span>
        <motion.span
          className="figma-pin-preview"
          initial={false}
          animate={{
            width: isPreview ? 'auto' : 0,
            opacity: isPreview ? 1 : 0,
          }}
          transition={springTransition}
          aria-hidden={!isPreview}
        >
          <span className="figma-pin-preview-inner">
            <span className="figma-pin-preview-meta">
              <strong className="figma-pin-preview-author">Ricon Gong</strong>
              <span className="figma-pin-preview-time">
                {typeof index === 'number' && typeof total === 'number'
                  ? `#${index + 1}/${total}`
                  : '设计笔记'}
              </span>
            </span>
            <span className="figma-pin-preview-title">{pin.title}</span>
          </span>
        </motion.span>
      </motion.button>

      <FloatingPortal>
        <AnimatePresence>
          {isOpen && (
            <div
              ref={refs.setFloating}
              style={{ ...floatingStyles, zIndex: 9999 }}
              {...getFloatingProps()}
            >
              <motion.div
                className="figma-comment-card"
                style={{
                  transformOrigin: isLeftSide ? 'top right' : 'top left',
                }}
                initial={{ opacity: 0, scale: 0.94, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 2 }}
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="figma-comment-topbar">
                  <span className="figma-comment-label">Comment</span>
                  {typeof index === 'number' && typeof total === 'number' && total > 1 && (
                    <span className="figma-comment-count">
                      {index + 1} / {total}
                    </span>
                  )}
                  <div className="figma-comment-tools">
                    {onPrev && onNext && total && total > 1 && (
                      <>
                        <button
                          type="button"
                          className="figma-comment-tool-btn"
                          onClick={onPrev}
                          aria-label="上一条评论"
                          title="上一条"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          className="figma-comment-tool-btn"
                          onClick={onNext}
                          aria-label="下一条评论"
                          title="下一条"
                        >
                          ›
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      className="figma-comment-tool-btn"
                      onClick={() => (onClose ? onClose() : onToggle())}
                      aria-label="关闭评论"
                      title="关闭 (Esc)"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path
                          d="M2.25 2.25L9.75 9.75M9.75 2.25L2.25 9.75"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="figma-comment-thread">
                  <div className="figma-comment-head">
                    <span className="figma-comment-avatar">R</span>
                    <span className="figma-comment-author">Ricon Gong</span>
                    <span className="figma-comment-subtitle">{pin.title}</span>
                  </div>
                  <p className="figma-comment-body">{pin.text}</p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </FloatingPortal>
    </div>
  );
}

export function CompetitorTabs({ tabs }: CompetitorTabsProps) {
  const [activeTabId, setActiveTabId] = useState<CompetitorTabData['id']>(tabs[0].id);
  const currentTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const [openPinId, setOpenPinId] = useState<string | null>(null);
  const [readPins, setReadPins] = useState<Record<string, boolean>>({});

  const openAndMarkRead = (pinId: string | null) => {
    setOpenPinId(pinId);
    if (pinId) {
      setReadPins((prev) => (prev[pinId] ? prev : { ...prev, [pinId]: true }));
    }
  };

  const handleSwitchTab = (tab: CompetitorTabData) => {
    setActiveTabId(tab.id);
    setOpenPinId(null);
  };

  return (
    <div className="competitor-tabs-shell">
      <div className="competitor-tab-bar" role="tablist" aria-label="竞品调研切换">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`competitor-tab-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSwitchTab(tab)}
            >
              {tab.id === 'notion' ? <NotionLogo /> : <AirtableLogo />}
              <span>{tab.name}</span>
            </button>
          );
        })}
        <span className="competitor-hint">悬停预览 · 点击图中图钉查看拆解</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab.id}
          className="competitor-tab-stage"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24 }}
        >
          {currentTab.screens.map((screen, idx) => (
            <div key={idx} className="figma-annotated-frame">
              <ZoomableImage
                src={screen.image}
                alt={screen.alt}
                className="figma-annotated-img"
              />
              {screen.pins.map((pin, pIdx) => (
                <FigmaCommentPin
                  key={pin.id}
                  pin={pin}
                  isOpen={openPinId === pin.id}
                  isRead={Boolean(readPins[pin.id])}
                  index={pIdx}
                  total={screen.pins.length}
                  onToggle={() =>
                    openAndMarkRead(openPinId === pin.id ? null : pin.id)
                  }
                  onClose={() => setOpenPinId(null)}
                  onPrev={() => {
                    const prevPin =
                      screen.pins[(pIdx - 1 + screen.pins.length) % screen.pins.length];
                    openAndMarkRead(prevPin.id);
                  }}
                  onNext={() => {
                    const nextPin = screen.pins[(pIdx + 1) % screen.pins.length];
                    openAndMarkRead(nextPin.id);
                  }}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
