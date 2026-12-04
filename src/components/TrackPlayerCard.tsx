import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'kubai-icons-react/line';
import { useAutoPlay } from './CaseLayout';

interface TrackPlayerCardProps {
  trackNumber: string;
  title: string;
  description: string;
  durationSec?: number;
  prevTo: string;
  nextTo: string;
  shufflePool?: string[];
}

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export function TrackPlayerCard({
  trackNumber,
  title,
  description,
  durationSec = 150,
  prevTo,
  nextTo,
  shufflePool = ['/case/ai-agent', '/case/code-block', '/case/mobile', '/resume'],
}: TrackPlayerCardProps) {
  const navigate = useNavigate();
  const { isPlaying, progress, togglePlay, stopPlay, seekTo, replay } = useAutoPlay();

  const currentSec = Math.round(progress * durationSec);

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    seekTo(ratio);
  };

  const handlePrev = () => {
    stopPlay();
    navigate(prevTo);
  };

  const handleNext = () => {
    stopPlay();
    navigate(nextTo);
  };

  const handleShuffle = () => {
    stopPlay();
    const currentPath = window.location.pathname;
    const candidates = shufflePool.filter((p) => p !== currentPath);
    const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? nextTo;
    navigate(pick);
  };

  return (
    <div className={`music-player-bare ${isPlaying ? 'is-playing' : ''}`}>
      <div className="player-meta">
        <span className="player-track-tag">{trackNumber}</span>
        <h1 className="player-song-title">{title}</h1>
        <p className="player-artist-desc">{description}</p>
      </div>

      {/* Interactive Progress Scrubber */}
      <div className="player-scrubber-wrap">
        <div
          className="player-scrubber"
          onClick={handleSeek}
          role="slider"
          aria-label="页面阅读进度"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
        >
          <div
            className="player-scrubber-fill"
            style={{ width: `${Math.max(4, progress * 100)}%` }}
          />
          <span
            className="player-scrubber-thumb"
            style={{ left: `${Math.max(4, progress * 100)}%` }}
          />
        </div>
        <div className="player-time-row">
          <span>{formatTime(currentSec)}</span>
          <span>{formatTime(durationSec)}</span>
        </div>
      </div>

      {/* Linear Transport Controls */}
      <div className="player-controls">
        <button
          type="button"
          className="player-icon-btn"
          onClick={handleShuffle}
          title="随机切换项目"
          aria-label="随机切换项目"
        >
          <Shuffle size={20} strokeWidth={1.8} color="currentColor" />
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={handlePrev}
          title="上一个项目"
          aria-label="上一个项目"
        >
          <SkipBack size={22} strokeWidth={1.8} color="currentColor" />
        </button>

        <button
          type="button"
          className="player-main-btn"
          onClick={togglePlay}
          title={isPlaying ? '暂停自动播放' : '开始自动下滑浏览'}
          aria-label={isPlaying ? '暂停自动播放' : '开始自动下滑浏览'}
        >
          {isPlaying ? (
            <Pause size={24} strokeWidth={2} color="#121315" />
          ) : (
            <Play size={24} strokeWidth={2} color="#121315" />
          )}
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={handleNext}
          title="下一个项目"
          aria-label="下一个项目"
        >
          <SkipForward size={22} strokeWidth={1.8} color="currentColor" />
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={replay}
          title="从头播放"
          aria-label="从头播放"
        >
          <Repeat size={20} strokeWidth={1.8} color="currentColor" />
        </button>
      </div>
    </div>
  );
}
