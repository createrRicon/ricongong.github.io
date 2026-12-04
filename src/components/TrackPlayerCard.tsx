import { useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'kubai-icons-react';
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

const WAVE_BARS = [
  16, 26, 40, 22, 50, 34, 62, 44, 76, 52, 32, 68, 86, 56, 42, 74, 48, 30, 58, 38,
  24, 44, 28, 18,
];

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
  const [liked, setLiked] = useState(false);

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
    <div className={`music-player-card ${isPlaying ? 'is-playing' : ''}`}>
      <div className="player-header">
        <div className="player-meta">
          <span className="player-track-tag">{trackNumber}</span>
          <h1 className="player-song-title">{title}</h1>
          <p className="player-artist-desc">{description}</p>
        </div>
        <button
          type="button"
          className={`player-heart-btn ${liked ? 'is-liked' : ''}`}
          onClick={() => setLiked((v) => !v)}
          aria-label={liked ? '取消喜欢' : '喜欢这个项目'}
          aria-pressed={liked}
        >
          <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Audio Waveform */}
      <div className="player-waveform" aria-hidden="true">
        {WAVE_BARS.map((h, i) => {
          const activeRatio = i / WAVE_BARS.length;
          const isPassed = activeRatio <= Math.max(0.08, progress);
          return (
            <span
              key={i}
              className={`wave-bar ${isPassed ? 'is-active' : ''}`}
              style={{
                height: `${Math.round(h * 0.42)}px`,
                animationDelay: `${(i % 7) * 0.11}s`,
              }}
            />
          );
        })}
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

      {/* Transport Controls */}
      <div className="player-controls">
        <button
          type="button"
          className="player-icon-btn"
          onClick={handleShuffle}
          title="随机切换项目"
          aria-label="随机切换项目"
        >
          <Shuffle size={18} />
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={handlePrev}
          title="上一个项目"
          aria-label="上一个项目"
        >
          <SkipBack size={20} />
        </button>

        <button
          type="button"
          className="player-main-btn"
          onClick={togglePlay}
          title={isPlaying ? '暂停自动播放' : '开始自动下滑浏览'}
          aria-label={isPlaying ? '暂停自动播放' : '开始自动下滑浏览'}
        >
          {isPlaying ? <Pause size={22} /> : <Play size={22} />}
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={handleNext}
          title="下一个项目"
          aria-label="下一个项目"
        >
          <SkipForward size={20} />
        </button>

        <button
          type="button"
          className="player-icon-btn"
          onClick={replay}
          title="从头播放"
          aria-label="从头播放"
        >
          <Repeat size={18} />
        </button>
      </div>
    </div>
  );
}
