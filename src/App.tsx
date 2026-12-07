import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HomePage } from './pages/HomePage';
import { ResumePage } from './pages/ResumePage';
import { AiAgentPage } from './pages/AiAgentPage';
import { CodeBlockPage } from './pages/CodeBlockPage';
import { MobilePage } from './pages/MobilePage';
import { CraftPage } from './pages/CraftPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/case/ai-agent" element={<AiAgentPage />} />
          <Route path="/case/code-block" element={<CodeBlockPage />} />
          <Route path="/case/mobile" element={<MobilePage />} />
          <Route path="/craft" element={<CraftPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
