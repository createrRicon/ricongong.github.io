import { useState } from 'react';
import { CaseLayout, Reveal } from '../components/CaseLayout';
import portraitImg from '../assets/resume/portrait.png';

const SKILLS = [
  { name: 'Figma', badge: 'Fg', bg: 'linear-gradient(135deg, #2C2C32, #18181B)' },
  { name: 'Cursor', badge: 'Cu', bg: 'linear-gradient(135deg, #32363E, #16181C)' },
  { name: 'Rive', badge: 'Rv', bg: 'linear-gradient(135deg, #252529, #101012)' },
  { name: 'Claude Code', badge: 'CC', bg: 'linear-gradient(135deg, #4A281A, #26140D)' },
  { name: 'Adobe Suite', badge: 'Ae', bg: 'linear-gradient(135deg, #FF4D4D, #7C3AED)' },
];

const CONTACTS = [
  { id: 'phone', label: '电话', value: '158-9592-9199', icon: '☎' },
  { id: 'email', label: '邮箱', value: 'gongricon@gmail.com', icon: '✉' },
  { id: 'wechat', label: '微信', value: 'Glk0116', icon: '💬' },
];

export function ResumePage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Fallback if clipboard API unavailable
    }
  };

  return (
    <CaseLayout
      trackLabel="Profile"
      title="个人介绍 · Résumé"
      nextTrack={{
        label: 'Track 1',
        title: '轻流 AI Agent',
        subtitle: '一个月，从零开始做 AI Agent',
        to: '/case/ai-agent',
      }}
    >
      <section className="resume-hero">
        <div className="resume-grid">
          <Reveal immediate delay={0.04} className="resume-visual">
            <span className="resume-handwriting">About ME</span>
            <div className="polaroid-frame">
              <div className="polaroid-photo-wrap">
                <img
                  src={portraitImg}
                  alt="龚力康 Ricon Gong 个人照片"
                  className="polaroid-photo"
                />
              </div>
              <div className="polaroid-caption">26 years</div>
              <div className="polaroid-stamp" aria-hidden="true">
                UI/UX DESIGNER
              </div>
            </div>
          </Reveal>

          <div className="resume-content">
            <Reveal immediate delay={0.1}>
              <header className="resume-intro">
                <h1 className="resume-heading">
                  <span className="resume-hi">HI!</span>
                  <span className="resume-iam">我是</span>
                  <span className="resume-name">龚力康</span>
                </h1>
                <p className="resume-tagline">
                  我有 <strong>2.5 年的 B 端产品设计</strong>经验，是一名
                  <strong>充满好奇心、富有同理心</strong>的设计师。
                </p>
              </header>
            </Reveal>

            <Reveal immediate delay={0.18} className="resume-block">
              <h2 className="resume-section-label">工作经历</h2>
              <div className="resume-timeline">
                <article className="timeline-item">
                  <div className="timeline-date">2023/06 - 2026/02</div>
                  <div className="timeline-detail">
                    <div className="timeline-org">轻流</div>
                    <div className="timeline-role">用户体验设计师</div>
                    <ul className="timeline-bullets">
                      <li>
                        独立负责无代码/低代码产品线<strong>产品设计、设计系统、AI 功能及移动端</strong>
                        ，具备与产品团队深度共建方案并推动落地的能力
                      </li>
                      <li>负责设计系统维护，包括组件库、Design Token、图标规范</li>
                    </ul>
                  </div>
                </article>

                <article className="timeline-item">
                  <div className="timeline-date">2022/12 - 2023/03</div>
                  <div className="timeline-detail">
                    <div className="timeline-org">轻流</div>
                    <div className="timeline-role">用户体验设计实习生</div>
                    <ul className="timeline-bullets">
                      <li>负责业务组内的设计任务，配合产品经理完成调研任务</li>
                    </ul>
                  </div>
                </article>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="resume-block">
              <h2 className="resume-section-label">教育背景</h2>
              <div className="resume-timeline">
                <article className="timeline-item">
                  <div className="timeline-date">2018/09 - 2023/06</div>
                  <div className="timeline-detail">
                    <div className="timeline-org">西南交通大学 · 211 院校</div>
                    <div className="timeline-role timeline-role-muted">风景园林 · 工学学士</div>
                  </div>
                </article>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="resume-block">
              <h2 className="resume-section-label">掌握技能</h2>
              <div className="skills-row">
                {SKILLS.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <span className="skill-icon" style={{ background: skill.bg }} aria-hidden="true">
                      {skill.badge}
                    </span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.14}>
          <div className="resume-contact-bar" aria-label="联系方式">
            {CONTACTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="contact-btn"
                onClick={() => handleCopy(item.id, item.value)}
                title={`点击复制${item.label}`}
              >
                <span className="contact-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="contact-value">{item.value}</span>
                {copiedId === item.id && <span className="contact-copied">已复制</span>}
              </button>
            ))}
          </div>
        </Reveal>
      </section>
    </CaseLayout>
  );
}
