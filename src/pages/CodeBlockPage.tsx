import { motion } from 'framer-motion';
import { CaseLayout, LineReveal, Reveal, SectionHeading, ZoomableImage } from '../components/CaseLayout';
import { TrackPlayerCard } from '../components/TrackPlayerCard';

import coverLaptop from '../assets/cases/code-block/cover-laptop.png';
import v1Field from '../assets/cases/code-block/v1-field.png';
import v1Node from '../assets/cases/code-block/v1-node.png';
import objectionImg from '../assets/cases/code-block/objection.png';
import v2Write from '../assets/cases/code-block/v2-write.png';
import v2Debug from '../assets/cases/code-block/v2-debug.png';
import v2Maintain from '../assets/cases/code-block/v2-maintain.png';

export function CodeBlockPage() {
  return (
    <CaseLayout
      trackLabel="Track 2"
      title="代码块节点"
      nextTrack={{
        label: 'Track 3',
        title: '移动端体验优化',
        subtitle: '为轻流移动端系统性还债与表格视图重构',
        to: '/case/mobile',
      }}
    >
      {/* Hero Cover */}
      <section className="case-hero">
        <div className="case-hero-grid is-hero-reversed">
          <Reveal immediate delay={0.04}>
            <TrackPlayerCard
              trackNumber="Track 2."
              title="代码块节点"
              description="为无代码平台设计「代码块」功能——一个看似矛盾的需求。经过一些小插曲，最终发现了问题的本质，并交出了令人满意的方案。"
              durationSec={180}
              prevTo="/case/ai-agent"
              nextTo="/case/mobile"
            />
          </Reveal>

          <Reveal immediate delay={0.14} className="case-hero-media">
            <ZoomableImage
              src={coverLaptop}
              alt="轻流代码块节点 2.0 桌面端配置抽屉"
              className="hero-laptop-img"
            />
          </Reveal>
        </div>
      </section>

      {/* 01. Background & 1.0 Strategy */}
      <section className="case-section">
        <SectionHeading
          id="bg-strategy"
          title="需求背景与 1.0 设计策略"
          subtitle="为满足更多长尾需求场景，补足「无代码」的能力边界。"
        />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="panel-title-row">
              <h3>需求背景</h3>
            </div>
            <div className="circle-pair">
              <div className="info-circle">
                <strong>客户需求</strong>
                <span>个性化需求需要代码块能力来解决</span>
              </div>
              <div className="info-circle">
                <strong>功能补齐</strong>
                <span>代码块字段不能自动执行</span>
              </div>
            </div>
            <div className="panel-down-arrow" aria-hidden="true">↓</div>
            <div className="panel-summary">
              <strong>代码块节点</strong>
              <p>为满足更多长尾需求场景，补足「无代码」的能力边界。</p>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="panel-title-row">
              <h3>设计策略</h3>
              <span className="version-badge">1.0 版</span>
            </div>
            <div className="circle-trio">
              <div className="info-circle is-compact">
                <strong>业务压力</strong>
                <span>有客户交付压力，业务希望尽快上线</span>
              </div>
              <div className="info-circle is-compact">
                <strong>功能复杂度</strong>
                <span>需要一定代码基础，学习成本高</span>
              </div>
              <div className="info-circle is-compact">
                <strong>资源有限</strong>
                <span>已有功能可复用，节约研发成本</span>
              </div>
            </div>
            <div className="panel-down-arrow" aria-hidden="true">↓</div>
            <p className="panel-note">
              基于以上要素考虑，我选择保留原有「代码块字段」的<strong>分布式填写</strong>
              ，分步引导使用流程以降低使用门槛：
            </p>
            <ol className="chevron-steps">
              {['新建节点', '编写代码', '赋值测试', '配置回填', '配置完成'].map(
                (step, idx) => (
                  <motion.li
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.3, delay: 0.08 + idx * 0.09 }}
                  >
                    {step}
                  </motion.li>
                )
              )}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 02. V1 Design */}
      <section className="case-section">
        <SectionHeading
          id="v1-design"
          title="设计方案（1.0 版）"
          subtitle="复用既有「代码块字段」的分步弹窗交互，快速拼合节点配置。"
        />

        <div className="competitor-grid">
          <Reveal delay={0.05} className="surface-panel">
            <div className="accent-point">
              <h3>代码块字段 · 线上表现</h3>
              <p>在弹窗中按步骤完成代码块每一项的配置。</p>
            </div>
            <ZoomableImage
              src={v1Field}
              alt="线上代码块字段分步弹窗交互"
              className="feature-img"
            />
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="accent-point">
              <h3>代码块节点 · 1.0 设计方案</h3>
              <p>复用代码块字段交互，将代码编写、测试运行、回调更新使用分步引导整合。</p>
            </div>
            <ZoomableImage
              src={v1Node}
              alt="代码块节点 1.0 抽屉分步引导方案"
              className="feature-img"
            />
          </Reveal>
        </div>
      </section>

      {/* 03. Design Challenge */}
      <section className="case-section">
        <SectionHeading
          id="challenge"
          title="设计遇到了挑战！"
          subtitle="设计评审中，遇到了来自前端主管的直接反驳……"
        />

        <Reveal delay={0.06} className="objection-card">
          <ZoomableImage
            src={objectionImg}
            alt="设计评审中前端主管提出异议的插画场景"
            className="feature-img"
          />
          <div className="objection-dialogues">
            <div className="dialogue-box">
              <span className="dialogue-speaker">前端主管</span>
              <p>
                这个 <strong>IDE 窗口太小了</strong>，写代码体验太差了！
                这整个流程是按表单逻辑设计的，不是按<strong>写代码的逻辑</strong>设计的！
              </p>
            </div>
            <div className="dialogue-box is-self">
              <span className="dialogue-speaker">我</span>
              <p>
                可是<strong>线上的代码块字段</strong>就是这么设计的啊……
                难道这<strong>两个功能的用户根本不是同一群人</strong>？
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 04. Rediscovering the Problem */}
      <section className="case-section">
        <SectionHeading
          id="rediscover"
          title="发现被忽略的问题"
          subtitle="先入为主的思想影响了上一版方案，于是我和 PM 重新分析了竞品和用户场景。"
        />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="accent-point">
              <h3>写代码用户的真实需求</h3>
              <p>—— 对比竞品代码块功能和专业 IDE 产品</p>
            </div>

            <div className="tool-compare-list">
              <div className="tool-compare-row">
                <span className="tool-pill">Zapier</span>
                <span>配置流程分布式引导，<strong>代码编辑器范围随内容自适应</strong></span>
              </div>
              <div className="tool-compare-row">
                <span className="tool-pill">明道云</span>
                <span>配置分布无明确引导，<strong>代码编辑器支持大小两种尺寸</strong></span>
              </div>
              <div className="tool-compare-row">
                <span className="tool-pill">VS Code</span>
                <span>代码编辑器屏占比高，<strong>支持自定义分栏</strong></span>
              </div>
              <div className="tool-compare-row">
                <span className="tool-pill">Cursor</span>
                <span>代码编辑器屏占比高，<strong>AI 聊天侧栏随时唤起即用</strong></span>
              </div>
            </div>

            <LineReveal
              as="ul"
              className="insight-bullets"
              lines={[
                '竞品在「写代码」这个场景均有适配优化，但是更聚焦线性场景',
                'IDE 工具允许用户灵活地配置窗口，极大地满足了个性化',
                <>
                  意识到之前的问题：<strong>我用「无代码」思维设计了一个「有代码」功能</strong>
                </>,
              ]}
            />
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="accent-point">
              <h3>两个代码块功能的本质区别</h3>
              <p>—— 对比「场景 - 用户 - 目标」</p>
            </div>

            <div className="fit-table-wrap is-flush">
              <table className="fit-table">
                <thead>
                  <tr>
                    <th>维度</th>
                    <th>代码块字段</th>
                    <th>代码块节点</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>使用场景</td>
                    <td>填写、配置表单</td>
                    <td>配置业务流程</td>
                  </tr>
                  <tr>
                    <td>真实用户</td>
                    <td>普通用户、管理员</td>
                    <td>管理员、技术人员</td>
                  </tr>
                  <tr>
                    <td>功能目标</td>
                    <td>处理数据</td>
                    <td>处理数据、连接外部系统</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="insight-bullets">
              <li>比起表单的代码块字段，流程中的代码块节点面临更复杂的场景</li>
              <li>
                代码块节点对比代码块字段是高阶功能，使用上应更多考虑
                <strong>让高阶用户方便使用，而不是让普通用户快速上手</strong>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 05. Pivoting Strategy */}
      <section className="case-section">
        <SectionHeading
          id="pivot"
          title="转变思路，重新开始"
          subtitle="充足的调研后，思路也逐渐清晰了，看看我是怎么做的。"
        />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="accent-point">
              <h3>新的用户流程</h3>
              <p>
                代码块字段的线性流程，确实不适用于代码块节点。固定的流程会让用户在修改中失去灵活性，重复点击「上一步」「下一步」。
              </p>
            </div>
            <p className="panel-highlight">
              我将线性流程解耦，不限制用户操作顺序，其中「测试」将以侧栏形式承载：
            </p>
            <div className="decoupled-flow" aria-label="解耦后的非线性流程">
              <span className="flow-cap">新建节点</span>
              <div className="flow-loop">
                <div className="flow-orb">编写代码</div>
                <div className="flow-orb">配置回填</div>
                <div className="flow-orb is-side">
                  赋值测试
                  <small>侧栏常驻</small>
                </div>
              </div>
              <span className="flow-cap">配置完成</span>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="accent-point">
              <h3>新的设计策略</h3>
            </div>
            <div className="strategy-list">
              <div className="strategy-item">
                <h4>编码优先</h4>
                <p>
                  代码编辑区要有足够的屏占比，减少不需要的内容，贴近真实 IDE 体验，保证在编写代码时的沉浸感。
                </p>
              </div>
              <div className="strategy-item">
                <h4>测试随行</h4>
                <p>测试功能以侧栏形式常驻，支持边写边测，不打断编码思路。</p>
              </div>
              <div className="strategy-item">
                <h4>配置分离</h4>
                <p>
                  回填配置独立操作，和编写代码流程分离，不会写代码的管理员也能完成后续维护内容。
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06. V2 Design (3 Scenarios) */}
      <section className="case-section">
        <SectionHeading
          id="v2-design"
          title="设计方案（2.0 版）"
          subtitle="围绕「写代码 / 改代码 / 维护管理」三类真实场景，重构编辑区与可收起测试侧栏。"
        />

        <div className="scenario-stack">
          <Reveal delay={0.05} className="scenario-showcase">
            <div className="accent-point">
              <h3>场景一 · 写代码</h3>
              <p>
                用户创建一个新的代码块节点后开始编写代码，此时收起侧边栏，给予足够大的代码编辑区，保证了沉浸的代码编写体验。
              </p>
            </div>
            <ZoomableImage
              src={v2Write}
              alt="2.0 方案场景一：收起侧边栏获得沉浸式写代码空间"
              className="feature-img"
            />
          </Reveal>

          <Reveal delay={0.05} className="scenario-showcase">
            <div className="accent-point">
              <h3>场景二 · 改代码</h3>
              <p>
                代码运行后，展开侧栏的「测试结果」可以对照右侧测试结果修改代码，提升了用户修改代码的体验，也更接近真正写代码的用户习惯。
              </p>
            </div>
            <ZoomableImage
              src={v2Debug}
              alt="2.0 方案场景二：展开右侧测试结果边写边改"
              className="feature-img"
            />
          </Reveal>

          <Reveal delay={0.05} className="scenario-showcase">
            <div className="accent-point">
              <h3>场景三 · 维护管理</h3>
              <p>
                没有代码能力的管理员也可以使用代码块节点，直接收起代码编辑器，不需要看到代码。管理回调配置时，展开测试边栏对照测试结果，配置数据的回填字段。
              </p>
            </div>
            <ZoomableImage
              src={v2Maintain}
              alt="2.0 方案场景三：收起代码编辑区专注维护回调更新与回填规则"
              className="feature-img"
            />
          </Reveal>
        </div>
      </section>

      {/* 07. User Validation */}
      <section className="case-section">
        <SectionHeading
          id="validation"
          title="调研真实反馈验证方案"
          subtitle="方案完成后，我制作了两版方案的可交互原型，并与产品经理一同约见客户进行调研，让真正的用户来选择方案。"
        />

        <div className="retro-grid">
          <Reveal delay={0.04}>
            <article className="validation-card">
              <div className="validation-org">大零号湾 GRAND NEOBAY</div>
              <h3>张老师</h3>
              <p className="validation-role">负责搭业务流程和应用，也会自己写点代码。</p>
              <blockquote>
                「我更喜欢方案二，之前要对照测试结果改代码，让我来回点切页面，操作很不人性化。」
              </blockquote>
              <div className="validation-verdict is-v2">最终选择：方案二</div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="validation-card">
              <div className="validation-org">企业客户 B</div>
              <h3>W 经理</h3>
              <p className="validation-role">主管业务，几乎不懂代码。</p>
              <blockquote>
                「方案二的页面看着很舒服，用起来感觉也比较灵活，但我可能还是习惯原来的操作方式（笑）。」
              </blockquote>
              <div className="validation-verdict">最终选择：方案一</div>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="validation-card">
              <div className="validation-org">企业客户 C</div>
              <h3>S 总</h3>
              <p className="validation-role">以前写过代码，现主要管理业务。</p>
              <blockquote>
                「早该改成这样，那么小的地方怎么写代码？另外，我喜欢这个测试结果可以收起的设计！」
              </blockquote>
              <div className="validation-verdict is-v2">最终选择：方案二</div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="validation-takeaway">
            <strong>两位有代码经验的用户都选择了方案二，验证了「编码优先」的设计方向。</strong>
            <span>
              而不懂代码的 W 经理选择方案一，说明「配置分离」的策略也需要保留——两种用户都需要被照顾到。
            </span>
          </div>
        </Reveal>
      </section>

      {/* 08. Retro */}
      <section className="case-section">
        <SectionHeading
          id="retro"
          title="设计复盘"
          subtitle="方案二通过评审并进入研发，后因公司战略调整，项目未能完成上线。但这个项目给我留下的东西，比上线本身更重要。"
        />

        <div className="retro-grid">
          <Reveal delay={0.04}>
            <article className="retro-card">
              <h3>先理解用户，再考虑实现</h3>
              <p>
                一开始为了快速上线节约研发成本，我和产品经理讨论一致决定，复用线上的「代码块字段」交互。
              </p>
              <p>
                结果直到交付节点，才发现忽视了真正的用户场景，被先入为主的观点蒙蔽。
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="retro-card">
              <h3>不要把问题都留到评审</h3>
              <p>
                如果在评审前，先找前端同事交流一下方案，很多问题可以提前暴露，不至于在正式评审时被当面打回。
              </p>
              <p>写代码这类专业性很强的问题，最忌讳闭门造车。</p>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="retro-card">
              <h3>走出假设，走进场景</h3>
              <p>
                以后我会在动手设计之前，先想清楚这个功能的目标用户，尽可能地去摸清他们的习惯和需求，从他们的角度看待需求。
              </p>
              <p>
                最好能亲自去调研，去访谈，去测试，而不是凭自己的假设去设计一个我不熟悉的场景。
              </p>
            </article>
          </Reveal>
        </div>
      </section>
    </CaseLayout>
  );
}
