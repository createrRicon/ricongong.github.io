import { motion } from 'framer-motion';
import { Pointer, Sliders, Target } from 'kubai-icons-react/line';
import {
  CaseLayout,
  LineReveal,
  Reveal,
  SectionHeading,
  ZoomableImage,
} from '../components/CaseLayout';
import { TrackPlayerCard } from '../components/TrackPlayerCard';
import { CompetitorTabs } from '../components/CompetitorCallout';
import { AiAgentSandbox } from '../components/AiAgentSandbox';

import coverLaptop from '../assets/cases/ai-agent/cover-laptop.png';
import notion1 from '../assets/cases/ai-agent/notion-1.png';
import notion2 from '../assets/cases/ai-agent/notion-2.png';
import airtable1 from '../assets/cases/ai-agent/airtable-1.png';
import airtable2 from '../assets/cases/ai-agent/airtable-2.png';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function LongFlowArrow({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.div
      className="process-arrow-lg"
      aria-hidden="true"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.32, delay, ease: EASE_OUT }}
    >
      <span className="arrow-label-lg">{label}</span>
      <svg width="88" height="24" viewBox="0 0 88 24" fill="none">
        <line
          x1="0"
          y1="12"
          x2="82"
          y2="12"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.4"
        />
        <path
          d="M72 4L84 12L72 20"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

function ScenarioSketch({ kind }: { kind: 'before' | 'during' | 'after' }) {
  if (kind === 'before') {
    // Minimalist hand-drawn blank prompt box + pulsing question mark
    return (
      <svg className="scenario-sketch" width="120" height="72" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <motion.rect
          x="10"
          y="22"
          width="100"
          height="32"
          rx="8"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
        />
        <motion.line
          x1="24"
          y1="31"
          x2="24"
          y2="45"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.text
          x="88"
          y="18"
          fill="#60a5fa"
          fontSize="16"
          fontWeight="700"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ?
        </motion.text>
      </svg>
    );
  }
  if (kind === 'during') {
    // Minimalist sketch: data rows trembling when AI writes
    return (
      <svg className="scenario-sketch" width="120" height="72" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <rect x="18" y="14" width="84" height="44" rx="8" stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" />
        <motion.line
          x1="30"
          y1="28"
          x2="76"
          y2="28"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ x: [0, 3, -2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.line
          x1="30"
          y1="40"
          x2="66"
          y2="40"
          stroke="#f87171"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ x: [0, -3, 3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
        <motion.circle
          cx="92"
          cy="22"
          r="9"
          fill="#1a6bff"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <text x="89" y="26" fill="#fff" fontSize="12" fontWeight="700">!</text>
      </svg>
    );
  }
  // after: chat bubbles vs doc icon drifting
  return (
    <svg className="scenario-sketch" width="120" height="72" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <rect x="14" y="18" width="44" height="34" rx="6" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" />
      <line x1="22" y1="30" x2="48" y2="30" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="22" y1="39" x2="42" y2="39" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinecap="round" />
      <motion.path
        d="M66 35H76"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.6"
        strokeDasharray="3 3"
      />
      <motion.rect
        x="82"
        y="18"
        width="26"
        height="34"
        rx="6"
        stroke="#60a5fa"
        strokeWidth="1.6"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x="90" y="39" fill="#60a5fa" fontSize="13" fontWeight="600">≈</text>
    </svg>
  );
}

export function AiAgentPage() {
  return (
    <CaseLayout
      trackLabel="Track 1"
      title="轻流 AI Agent"
      nextTrack={{
        label: 'Track 2',
        title: '代码块节点',
        subtitle: '将代码扩展能力引入无代码流程引擎',
        to: '/case/code-block',
      }}
    >
      {/* Hero Cover */}
      <section className="case-hero">
        <div className="case-hero-grid">
          <Reveal immediate delay={0.04} className="case-hero-media">
            <ZoomableImage
              src={coverLaptop}
              alt="轻流 AI Agent 桌面端全局助手界面"
              className="hero-laptop-img"
            />
          </Reveal>

          <Reveal immediate delay={0.14}>
            <TrackPlayerCard
              trackNumber="Track 1."
              title="轻流 AI Agent"
              description="为轻流无代码平台设计全局 AI 助手，聚焦场景化引导和用户可控感，让 AI 成为懂场景的助手。"
              durationSec={165}
              prevTo="/resume"
              nextTo="/case/code-block"
            />
          </Reveal>
        </div>
      </section>

      {/* 01. Background (Challenge/Strategy under left intro) & Step-by-Step Process */}
      <section className="case-section">
        <SectionHeading
          id="overview"
          title="一个月，从零开始做 AI Agent"
          subtitle="Q4 启动 AI 项目，我负责 AI Agent 设计。"
        />

        <div className="meta-callout-inline">
          <motion.div
            className="meta-callout-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
          >
            <span className="meta-callout-label">挑战</span>
            <p>没有 AI 产品经验，只有一个月时间</p>
          </motion.div>
          <motion.div
            className="meta-callout-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.18, ease: EASE_OUT }}
          >
            <span className="meta-callout-label">策略</span>
            <p>先发散探索，快速收敛到可执行的设计目标</p>
          </motion.div>
        </div>

        <div className="process-surface">
          <div className="process-flow" role="list" aria-label="设计流程">
            <motion.div
              className="process-node"
              role="listitem"
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
            >
              <span>AI 项目需求</span>
            </motion.div>

            <LongFlowArrow label="发散" delay={0.2} />

            <motion.div
              className="process-node-stack"
              role="listitem"
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: 0.34, ease: EASE_OUT }}
            >
              <div className="process-subnode">竞品研究</div>
              <div className="process-subnode">场景分析</div>
            </motion.div>

            <LongFlowArrow label="收敛" delay={0.48} />

            <motion.div
              className="process-node"
              role="listitem"
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: 0.62, ease: EASE_OUT }}
            >
              <span>确认设计目标</span>
            </motion.div>

            <LongFlowArrow label="输出" delay={0.76} />

            <motion.div
              className="process-node is-accent"
              role="listitem"
              initial={{ opacity: 0, scale: 0.85, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.9, ease: EASE_OUT }}
            >
              <span>AI Agent<br />设计方案</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. Competitive Research (Tab Switch + Figma Comment Pins) */}
      <section className="case-section">
        <SectionHeading
          id="research"
          title="向外看，调研竞品功能"
          subtitle="我选了两个竞品，看看别人怎么解决同样的问题。"
        />

        <CompetitorTabs
          tabs={[
            {
              id: 'notion',
              name: 'Notion AI',
              tagline: '情感化形象、上下文感知与可控撤销',
              screens: [
                {
                  image: notion1,
                  alt: 'Notion AI 对话入口与上下文预设',
                  pins: [
                    {
                      id: 'n1-ip',
                      num: '1',
                      xPercent: 20,
                      yPercent: 58,
                      title: '情感化形象',
                      text: '给 Agent 赋予抽象形象和动效，情感化设计赋予亲切感。',
                    },
                    {
                      id: 'n1-ctx',
                      num: '2',
                      xPercent: 48,
                      yPercent: 86,
                      title: '上下文预设',
                      text: '调取当前页面信息作为上下文，在用户使用前先准备好。',
                    },
                  ],
                },
                {
                  image: notion2,
                  alt: 'Notion AI 思考过程与原生表格集成',
                  pins: [
                    {
                      id: 'n2-think',
                      num: '3',
                      xPercent: 44,
                      yPercent: 22,
                      title: '流式思考过程',
                      text: '流式展示思考过程，缓解用户等待的焦虑。',
                    },
                    {
                      id: 'n2-table',
                      num: '4',
                      xPercent: 62,
                      yPercent: 54,
                      title: '结合原生能力',
                      text: 'Agent 生成结果与原生的表格功能深度结合。',
                    },
                    {
                      id: 'n2-undo',
                      num: '5',
                      xPercent: 34,
                      yPercent: 80,
                      title: '可控撤销',
                      text: '「撤销」文案强调，给予用户可控感受。',
                    },
                  ],
                },
              ],
            },
            {
              id: 'airtable',
              name: 'Airtable Omni',
              tagline: '场景化提示词模板与可交互结果卡片',
              screens: [
                {
                  image: airtable1,
                  alt: 'Airtable Omni 工具封装与推荐提示词',
                  pins: [
                    {
                      id: 'a1-tools',
                      num: '1',
                      xPercent: 34,
                      yPercent: 48,
                      title: '封装常用工作流',
                      text: '封装常用工作流和提示词，保证 Agent 输出质量。',
                    },
                    {
                      id: 'a1-prompts',
                      num: '2',
                      xPercent: 60,
                      yPercent: 66,
                      title: '场景化模板',
                      text: '根据场景推荐各种提示词模板，覆盖大部分使用场景，降低学习成本。',
                    },
                  ],
                },
                {
                  image: airtable2,
                  alt: 'Airtable Omni 可交互结果与追问推荐',
                  pins: [
                    {
                      id: 'a2-result',
                      num: '3',
                      xPercent: 54,
                      yPercent: 36,
                      title: '可交互结果',
                      text: '展示可交互的结果，直观且能够保持用户专注当前流程。',
                    },
                    {
                      id: 'a2-followup',
                      num: '4',
                      xPercent: 64,
                      yPercent: 68,
                      title: '追问推荐',
                      text: '想用户所想，根据场景继续生成更多提示词模板，对话流程更顺畅轻松。',
                    },
                  ],
                },
              ],
            },
          ]}
        />
      </section>

      {/* 03. Scenario Analysis: Sketch -> Converge Orb -> User Quote -> My Solution */}
      <section className="case-section">
        <SectionHeading
          id="scenarios"
          title="向内看，从场景分析问题"
          subtitle="在用户真实使用的过程中发掘核心问题，并收敛出对应解法。"
        />

        <div className="tri-stage-grid">
          {[
            {
              kind: 'before' as const,
              phase: '使用前',
              orb: ['不知道如何', '开始使用'],
              quote: '—— 我想用 Agent 帮我搭个应用，但我该怎么描述我的要求？',
              solution: '解法：小Q情感引导 + 场景化推荐词开箱即用',
            },
            {
              kind: 'during' as const,
              phase: '使用时',
              orb: ['不放心把任', '务交给 AI'],
              quote: '—— Agent 说要帮我创建表单，但它会不会把我的数据搞乱？',
              solution: '解法：结构化预览 + 采纳门禁 + 随时终止',
            },
            {
              kind: 'after' as const,
              phase: '使用后',
              orb: ['感受不到 AI', '的价值'],
              quote: '—— Agent 能回答问题，但我查帮助文档也行，为什么要用它？',
              solution: '解法：聚焦高痛点搭建应用 + 多 Agent 卡片化产出',
            },
          ].map((item, idx) => (
            <div key={item.phase} className="stage-card">
              <span className="stage-phase">{item.phase}</span>

              {/* Step 1: Minimalist sketch animation */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.14, ease: EASE_OUT }}
              >
                <ScenarioSketch kind={item.kind} />
              </motion.div>

              <span className="stage-converge-line" aria-hidden="true" />

              {/* Step 2: Converge into blue problem orb */}
              <motion.div
                className="stage-orb"
                initial={{ opacity: 0, scale: 0.72 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: 0.18 + idx * 0.14, ease: EASE_OUT }}
              >
                {item.orb[0]}
                <br />
                {item.orb[1]}
              </motion.div>

              {/* Step 3: User quote & My solution */}
              <motion.blockquote
                className="stage-quote"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.36, delay: 0.34 + idx * 0.14, ease: EASE_OUT }}
              >
                {item.quote}
              </motion.blockquote>

              <motion.div
                className="stage-solution-pill"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.36, delay: 0.46 + idx * 0.14, ease: EASE_OUT }}
              >
                {item.solution}
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Design Goals (kubai-icons-react/line consistent sizing) */}
      <section className="case-section">
        <SectionHeading
          id="goals"
          title="确认设计目标"
          subtitle="经过「竞品研究」和「场景分析」后，设计目标明确，也有了思路，把三个环节的问题转化为三个目标以及对应策略。"
        />

        <div className="goals-grid">
          <Reveal delay={0.04}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">
                <Pointer size={32} strokeWidth={1.6} color="#ffffff" />
              </div>
              <span className="goal-phase">使用前</span>
              <h3>降低使用门槛</h3>
              <LineReveal
                as="ul"
                baseDelay={0.08}
                stepDelay={0.07}
                lines={[
                  'IP 形象结合动效设计，让用户有亲切感',
                  '自动读取场景信息，提供合理建议',
                  '常用提示词开箱即用，减少决策负担',
                ]}
              />
            </article>
          </Reveal>

          <Reveal delay={0.14}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">
                <Sliders size={32} strokeWidth={1.6} color="#ffffff" />
              </div>
              <span className="goal-phase">使用时</span>
              <h3>提供可控感受</h3>
              <LineReveal
                as="ul"
                baseDelay={0.16}
                stepDelay={0.07}
                lines={[
                  '回复内容结构化，让用户能看懂',
                  '重要决策，交给用户再次确认',
                  '会话随时可终止，随时可撤回',
                ]}
              />
            </article>
          </Reveal>

          <Reveal delay={0.24}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">
                <Target size={32} strokeWidth={1.6} color="#ffffff" />
              </div>
              <span className="goal-phase">使用后</span>
              <h3>有价值的结果</h3>
              <LineReveal
                as="ul"
                baseDelay={0.24}
                stepDelay={0.07}
                lines={[
                  '聚焦复杂和困难的场景，解决痛点',
                  '输出结果可预览、可交互，直接能用',
                ]}
              />
            </article>
          </Reveal>
        </div>
      </section>

      {/* 05–07. Figma-Faithful Interactive Prototype Sandbox */}
      <section className="case-section">
        <SectionHeading
          id="interactive-solution"
          title="设计方案 · 交互体验沙盒"
          subtitle="按轻流真实界面尺寸还原——可以直接切换场景、点击提示词、点「采纳」或右上角全屏展开体验，点击评论图钉查看设计思考。"
        />

        <Reveal delay={0.06}>
          <AiAgentSandbox />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="fit-summary-band">
            <div className="accent-point">
              <h3>为什么优先打磨「搭建应用」？</h3>
              <p>
                将高频场景与 AI 能力匹配，评估痛点强度与适配度后，我们优先用预设提示词与多 Agent 协作打磨「搭建应用」，确保生成的结果用户能直接用。
              </p>
            </div>
            <div className="fit-table-wrap is-flush">
              <table className="fit-table">
                <thead>
                  <tr>
                    <th>场景</th>
                    <th>痛点</th>
                    <th>适配度</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>搭建应用</td>
                    <td>学习路径长，系统理解难</td>
                    <td className="stars" aria-label="5 星">★★★★★</td>
                  </tr>
                  <tr>
                    <td>数据分析</td>
                    <td>数据关系复杂，建立函数较难</td>
                    <td className="stars" aria-label="4 星">★★★★</td>
                  </tr>
                  <tr>
                    <td>功能问询</td>
                    <td>逐条查询帮助文档比较麻烦</td>
                    <td className="stars" aria-label="3 星">★★★</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 08. Launch & Retrospective */}
      <section className="case-section">
        <SectionHeading
          id="retro"
          title="顺利上线，复盘一下"
          subtitle="该任务在 Q4 顺利上线，公司将其作为重点功能推广，并在产品发布会上重点介绍。不过在我看来，整个项目仍有许多值得改进的地方，在后续的迭代中需要继续思考。"
        />

        <div className="retro-grid">
          <Reveal delay={0.04}>
            <article className="retro-card">
              <h3>
                AI 时代，
                <br />
                设计师不要审错题
              </h3>
              <LineReveal
                baseDelay={0.08}
                stepDelay={0.075}
                className="retro-lines"
                lines={[
                  <p key="1">
                    做之前，我认为 AI 产品的核心问题是——「AI 能做什么」，做完后发现，核心问题其实是——「用户愿意让 AI 做什么」，依旧要以用户体验为中心进行设计。
                  </p>,
                  <p key="2" className="retro-highlight">
                    B 端用户要的不是强大，是可控。
                  </p>,
                  <p key="3">
                    最终方案里，几乎每个环节都在回答同一个问题，怎么让用户觉得：「这个东西我 hold 得住」。
                  </p>,
                ]}
              />
            </article>
          </Reveal>

          <Reveal delay={0.14}>
            <article className="retro-card">
              <h3>
                当我们讨论竞品时，
                <br />
                我们在讨论什么
              </h3>
              <LineReveal
                baseDelay={0.14}
                stepDelay={0.075}
                className="retro-lines"
                lines={[
                  <p key="1">以前看竞品是：「它是怎么设计的」</p>,
                  <p key="2">
                    这次我逼着自己去想：「它为什么要这么设计」——受了什么限制，又做了什么取舍。
                  </p>,
                  <p key="3">这样去思考，比抄一个交互方案有用得多。</p>,
                ]}
              />
            </article>
          </Reveal>

          <Reveal delay={0.24}>
            <article className="retro-card">
              <h3>
                要是能重来，
                <br />
                我要……
              </h3>
              <LineReveal
                baseDelay={0.2}
                stepDelay={0.075}
                className="retro-lines"
                lines={[
                  <p key="1">
                    我会在设计过程中和前端核对落地成本，这次有几个交互方案到后期才发现实现成本过高 pass，如果第一周就拉研发一起看原型，能省掉很多返工。
                  </p>,
                  <p key="2">
                    后续迭代中我想探索「Agent 主动推荐」——比如用户在数据门户页停留太久时，Agent 主动问：「需要我帮你分析这组数据吗？」。
                  </p>,
                  <p key="3">
                    我们已经做到了预判用户需求，下一步可以更主动，比如用户还没开口，Agent 就先问：需要我帮忙吗？
                  </p>,
                ]}
              />
            </article>
          </Reveal>
        </div>
      </section>
    </CaseLayout>
  );
}
