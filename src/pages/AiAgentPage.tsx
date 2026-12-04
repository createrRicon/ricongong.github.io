import { CaseLayout, Reveal, SectionHeading, ZoomableImage } from '../components/CaseLayout';

import coverLaptop from '../assets/cases/ai-agent/cover-laptop.png';
import notion1 from '../assets/cases/ai-agent/notion-1.png';
import notion2 from '../assets/cases/ai-agent/notion-2.png';
import airtable1 from '../assets/cases/ai-agent/airtable-1.png';
import airtable2 from '../assets/cases/ai-agent/airtable-2.png';
import screenOnboarding from '../assets/cases/ai-agent/screen-onboarding.png';
import screenControl from '../assets/cases/ai-agent/screen-control.png';
import screenMultiagent from '../assets/cases/ai-agent/screen-multiagent.png';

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
            <div className="track-player-card">
              <span className="track-player-num">Track 1.</span>
              <h1 className="track-player-title">轻流 AI Agent</h1>
              <p className="track-player-desc">
                为轻流无代码平台设计全局 AI 助手，聚焦场景化引导和用户可控感，让 AI 成为懂场景的助手。
              </p>
              <div className="track-player-controls" aria-hidden="true">
                <span>⏮</span>
                <span className="play-pause">⏸</span>
                <span>⏭</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 01. Background & Process */}
      <section className="case-section">
        <SectionHeading
          id="overview"
          title="一个月，从零开始做 AI Agent"
          subtitle="Q4 启动 AI 项目，我负责 AI Agent 设计。"
          rightSlot={
            <div className="meta-callout">
              <div className="meta-callout-row">
                <span className="meta-callout-label">挑战</span>
                <p>没有 AI 产品经验，只有一个月时间</p>
              </div>
              <div className="meta-callout-row">
                <span className="meta-callout-label">策略</span>
                <p>先发散探索，快速收敛到可执行的设计目标</p>
              </div>
            </div>
          }
        />

        <Reveal delay={0.08} className="process-surface">
          <div className="process-flow" role="list" aria-label="设计流程">
            <div className="process-node" role="listitem">
              <span>AI 项目需求</span>
            </div>
            <div className="process-arrow" aria-hidden="true">
              <span className="arrow-label">发散</span>
              <span className="arrow-line">→</span>
            </div>
            <div className="process-node-stack" role="listitem">
              <div className="process-subnode">竞品研究</div>
              <div className="process-subnode">场景分析</div>
            </div>
            <div className="process-arrow" aria-hidden="true">
              <span className="arrow-label">收敛</span>
              <span className="arrow-line">→</span>
            </div>
            <div className="process-node" role="listitem">
              <span>确认设计目标</span>
            </div>
            <div className="process-arrow" aria-hidden="true">
              <span className="arrow-label">输出</span>
              <span className="arrow-line">→</span>
            </div>
            <div className="process-node is-accent" role="listitem">
              <span>AI Agent<br />设计方案</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 02. Competitive Research */}
      <section className="case-section">
        <SectionHeading
          id="research"
          title="向外看，调研竞品功能"
          subtitle="我选了两个竞品，看看别人怎么解决同样的问题。"
        />

        <Reveal delay={0.06} className="competitor-block">
          <div className="competitor-header">
            <span className="competitor-badge badge-notion">N</span>
            <h3>Notion AI</h3>
          </div>

          <div className="competitor-grid">
            <div className="competitor-card">
              <ZoomableImage
                src={notion1}
                alt="Notion AI 对话入口与上下文预设"
                className="competitor-img"
              />
              <ul className="annotation-list">
                <li>给 Agent 赋予抽象形象和动效，情感化设计赋予亲切感。</li>
                <li>调取当前页面信息作为上下文，在用户使用前先准备好。</li>
              </ul>
            </div>

            <div className="competitor-card">
              <ZoomableImage
                src={notion2}
                alt="Notion AI 思考过程与原生表格集成"
                className="competitor-img"
              />
              <ul className="annotation-list">
                <li>流式展示思考过程，缓解用户等待的焦虑。</li>
                <li>Agent 生成结果与原生的表格功能深度结合。</li>
                <li>「撤销」文案强调，给予用户可控感受。</li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="competitor-block">
          <div className="competitor-header">
            <span className="competitor-badge badge-airtable">A</span>
            <h3>Airtable Omni</h3>
          </div>

          <div className="competitor-grid">
            <div className="competitor-card">
              <ZoomableImage
                src={airtable1}
                alt="Airtable Omni 工具封装与推荐提示词"
                className="competitor-img"
              />
              <ul className="annotation-list">
                <li>封装常用工作流和提示词，保证 Agent 输出质量。</li>
                <li>根据场景推荐各种提示词模板，覆盖大部分使用场景，降低学习成本。</li>
              </ul>
            </div>

            <div className="competitor-card">
              <ZoomableImage
                src={airtable2}
                alt="Airtable Omni 可交互结果与追问推荐"
                className="competitor-img"
              />
              <ul className="annotation-list">
                <li>展示可交互的结果，直观且能够保持用户专注当前流程。</li>
                <li>想用户所想，根据场景继续生成更多提示词模板，对话流程更顺畅轻松。</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. Scenario Analysis */}
      <section className="case-section">
        <SectionHeading
          id="scenarios"
          title="向内看，从场景分析问题"
          subtitle="在用户真实使用的过程中发掘核心问题。"
        />

        <div className="tri-stage-grid">
          <Reveal delay={0.04}>
            <article className="stage-card">
              <span className="stage-phase">使用前</span>
              <div className="stage-orb">不知道如何<br />开始使用</div>
              <blockquote className="stage-quote">
                —— 我想用 Agent 帮我搭个应用，但我该怎么描述我的要求？
              </blockquote>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="stage-card">
              <span className="stage-phase">使用时</span>
              <div className="stage-orb">不放心把任<br />务交给 AI</div>
              <blockquote className="stage-quote">
                —— Agent 说要帮我创建表单，但它会不会把我的数据搞乱？
              </blockquote>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="stage-card">
              <span className="stage-phase">使用后</span>
              <div className="stage-orb">感受不到 AI<br />的价值</div>
              <blockquote className="stage-quote">
                —— Agent 能回答问题，但我查帮助文档也行，为什么要用它？
              </blockquote>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 04. Design Goals */}
      <section className="case-section">
        <SectionHeading
          id="goals"
          title="确认设计目标"
          subtitle="经过「竞品研究」和「场景分析」后，设计目标明确，也有了思路，把三个环节的问题转化为三个目标以及对应策略。"
        />

        <div className="goals-grid">
          <Reveal delay={0.04}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">✓</div>
              <span className="goal-phase">使用前</span>
              <h3>降低使用门槛</h3>
              <ul>
                <li>IP 形象结合动效设计，让用户有亲切感</li>
                <li>自动读取场景信息，提供合理建议</li>
                <li>常用提示词开箱即用，减少决策负担</li>
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">☰</div>
              <span className="goal-phase">使用时</span>
              <h3>提供可控感受</h3>
              <ul>
                <li>回复内容结构化，让用户能看懂</li>
                <li>重要决策，交给用户再次确认</li>
                <li>会话随时可终止，随时可撤回</li>
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">◎</div>
              <span className="goal-phase">使用后</span>
              <h3>有价值的结果</h3>
              <ul>
                <li>聚焦复杂和困难的场景，解决痛点</li>
                <li>输出结果可预览、可交互，直接能用</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 05. Lowering Threshold */}
      <section className="case-section">
        <SectionHeading
          id="onboarding"
          title="降低门槛，快速上手"
          subtitle="聚焦核心会话流程，无需复杂教学，用户可以立刻开始使用。"
        />

        <div className="feature-split">
          <Reveal delay={0.05} className="feature-media">
            <ZoomableImage
              src={screenOnboarding}
              alt="轻流 AI Agent 情感化形象与场景化推荐界面"
              className="feature-img"
            />
          </Reveal>
          <Reveal delay={0.14} className="feature-points">
            <article className="accent-point">
              <h3>情感化设计</h3>
              <p>
                使用公司 IP 形象「机器人小Q」作为 Agent 的形象载体。让 Agent 像同事一样有亲切感，而非冷冰冰的工具。
              </p>
            </article>
            <article className="accent-point">
              <h3>场景化推荐</h3>
              <p>
                自动读取当前页面，生成场景化推荐词。不需要用户想「我该问什么」，选一个就能开始。
              </p>
            </article>
            <article className="accent-point">
              <h3>多场景提示词</h3>
              <p>
                分类引导，用 Tab 区分「推荐 / 提问 / 创建 / 数据」四类场景。让用户快速定位需求，减少选择焦虑。
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 06. User Control */}
      <section className="case-section">
        <SectionHeading
          id="control"
          title="让一切尽在用户掌控中"
          subtitle="B 端场景用户追求精确，然而使用 AI 会带来不确定性，通过设计提供可控感，消除用户的焦虑和担忧。"
        />

        <div className="feature-split is-reversed">
          <Reveal delay={0.05} className="feature-points">
            <article className="accent-point">
              <h3>回复太长看不懂？</h3>
              <p>
                结构化输出，信息易读易懂。表单名称、用途、字段一目了然，不用读大段文字。
              </p>
            </article>
            <article className="accent-point">
              <h3>乱改数据怎么办？</h3>
              <p>
                用户决策，Agent 执行。涉及数据操作，必须点击「采纳」才执行。
              </p>
            </article>
            <article className="accent-point">
              <h3>突然想停止？</h3>
              <p>
                随时可终止，输入内容保留。继续或者停止，始终让用户掌控会话节奏。
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.14} className="feature-media">
            <ZoomableImage
              src={screenControl}
              alt="轻流 AI Agent 结构化输出、采纳确认与随时停止交互"
              className="feature-img"
            />
          </Reveal>
        </div>
      </section>

      {/* 07. Delivering Value */}
      <section className="case-section">
        <SectionHeading
          id="value"
          title="能做实事，才有价值"
          subtitle="我们希望 Agent 能帮助用户解决真实问题，这样用户才愿意用。"
        />

        <div className="feature-split is-reversed">
          <Reveal delay={0.05} className="feature-points">
            <article className="accent-point">
              <h3>聚焦适配场景</h3>
              <p>将高频场景与 AI 能力匹配，分析用户痛点。</p>

              <div className="fit-table-wrap">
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

              <p className="fit-note">
                「搭建应用」痛点最突出、AI 能力最匹配，于是我们优先打磨了这个场景——用预设提示词控制输出质量，确保生成的结果用户能直接用。
              </p>
            </article>

            <article className="accent-point">
              <h3>多角色和多任务</h3>
              <p>
                多角色协作，进程透明。将复杂任务拆分给不同 Agent 执行，每一步都以卡片形式呈现结果。用户不需要等到最后才知道发生了什么——过程可见，进度可控。
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.14} className="feature-media">
            <ZoomableImage
              src={screenMultiagent}
              alt="多 Agent 协作拆解搭建应用与自定义页面任务"
              className="feature-img"
            />
          </Reveal>
        </div>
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
              <p>
                做之前，我认为 AI 产品的核心问题是——「AI 能做什么」，做完后发现，核心问题其实是——「用户愿意让 AI 做什么」，依旧要以用户体验为中心进行设计。
              </p>
              <p className="retro-highlight">B 端用户要的不是强大，是可控。</p>
              <p>
                最终方案里，几乎每个环节都在回答同一个问题，怎么让用户觉得：「这个东西我 hold 得住」。
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="retro-card">
              <h3>
                当我们讨论竞品时，
                <br />
                我们在讨论什么
              </h3>
              <p>以前看竞品是：「它是怎么设计的」</p>
              <p>
                这次我逼着自己去想：「它为什么要这么设计」——受了什么限制，又做了什么取舍。
              </p>
              <p>这样去思考，比抄一个交互方案有用得多。</p>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="retro-card">
              <h3>
                要是能重来，
                <br />
                我要……
              </h3>
              <p>
                我会在设计过程中和前端核对落地成本，这次有几个交互方案到后期才发现实现成本过高 pass，如果第一周就拉研发一起看原型，能省掉很多返工。
              </p>
              <p>
                后续迭代中我想探索「Agent 主动推荐」——比如用户在数据门户页停留太久时，Agent 主动问：「需要我帮你分析这组数据吗？」。
              </p>
              <p>
                我们已经做到了预判用户需求，下一步可以更主动，比如用户还没开口，Agent 就先问：需要我帮忙吗？
              </p>
            </article>
          </Reveal>
        </div>
      </section>
    </CaseLayout>
  );
}
