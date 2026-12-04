import { CaseLayout, Reveal, SectionHeading, ZoomableImage } from '../components/CaseLayout';

import coverPhones from '../assets/cases/mobile/cover-phones.png';
import auditT0 from '../assets/cases/mobile/audit-t0.png';
import auditT1 from '../assets/cases/mobile/audit-t1.png';
import auditT2 from '../assets/cases/mobile/audit-t2.png';
import paradigmAfter from '../assets/cases/mobile/paradigm-after.png';
import paradigmBefore from '../assets/cases/mobile/paradigm-before.png';
import cardList from '../assets/cases/mobile/card-list.png';
import cardConfig from '../assets/cases/mobile/card-config.png';

export function MobilePage() {
  return (
    <CaseLayout
      trackLabel="Track 3"
      title="移动端体验优化"
      nextTrack={{
        label: 'Profile',
        title: '个人介绍 · Résumé',
        subtitle: '关于我、工作经历与联系方式',
        to: '/resume',
      }}
    >
      {/* Hero Cover */}
      <section className="case-hero">
        <div className="case-hero-grid">
          <Reveal immediate delay={0.04} className="case-hero-media">
            <ZoomableImage
              src={coverPhones}
              alt="轻流移动端表格视图与卡片样式界面展示"
              className="hero-phones-img"
            />
          </Reveal>

          <Reveal immediate delay={0.14}>
            <div className="track-player-card">
              <span className="track-player-num">Track 3.</span>
              <h1 className="track-player-title">移动端体验优化</h1>
              <p className="track-player-desc">
                移动端积累多年设计债务，功能堆砌、场景缺失。我选择「表格视图」作为切入点，用「卡片样式」替代「卡片视图」，以最小成本解决了 80% 的体验问题。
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

      {/* 01. Background & Challenge */}
      <section className="case-section">
        <SectionHeading
          id="bg-challenge"
          title="需求背景与设计挑战"
          subtitle="移动端虽然功能与 PC 同步，但是实际使用的用户和场景可能完全不同。"
        />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="panel-title-row">
              <h3>需求背景</h3>
            </div>
            <div className="circle-trio">
              <div className="info-circle is-compact">
                <strong>UI 风格旧</strong>
                <span>2019 年上线后从未更新过 UI</span>
              </div>
              <div className="info-circle is-compact">
                <strong>需求债务</strong>
                <span>移动端优先级低，积攒了大量需求</span>
              </div>
              <div className="info-circle is-compact">
                <strong>功能堆砌</strong>
                <span>移动端功能没有被系统整理过</span>
              </div>
            </div>
            <div className="panel-down-arrow" aria-hidden="true">↓</div>
            <div className="panel-summary">
              <strong>移动端体验优化</strong>
              <p>Q3/Q4 后端重构，有空余前端资源，我作为设计师发起了该体验优化项目。</p>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="panel-title-row">
              <h3>设计挑战</h3>
            </div>
            <div className="fit-table-wrap is-flush">
              <table className="fit-table">
                <thead>
                  <tr>
                    <th>维度</th>
                    <th>移动端</th>
                    <th>PC 端</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>使用场景</td>
                    <td>填写表单、查看数据</td>
                    <td>处理待办、管理应用</td>
                  </tr>
                  <tr>
                    <td>真实用户</td>
                    <td>普通用户</td>
                    <td>普通用户、管理员</td>
                  </tr>
                  <tr>
                    <td>典型操作</td>
                    <td>处理数据</td>
                    <td>处理数据、连接外部系统</td>
                  </tr>
                  <tr>
                    <td>核心诉求</td>
                    <td>方便快捷</td>
                    <td>功能全面</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="panel-note">
              移动端的设计应该<strong>聚焦普通用户的使用场景，追求功能的易用好用而非只聚焦在功能的完整性</strong>。
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02. Prioritizing Tasks */}
      <section className="case-section">
        <SectionHeading
          id="priority"
          title="按优先级分配设计任务"
          subtitle="移动端的遗留问题很多很杂，因此任务必须拆解并排序。"
        />

        <div className="retro-grid">
          <Reveal delay={0.04} className="surface-panel">
            <div className="tier-header">
              <span className="tier-tag">T0</span>
              <h3>功能补齐</h3>
            </div>
            <p className="tier-desc">
              走查移动端功能、整理相关需求工单，挖掘并补全缺失的核心功能。
            </p>
            <ZoomableImage
              src={auditT0}
              alt="整理移动端页面 50+ 与需求工单 100+"
              className="audit-img"
              caption="整理移动端页面 50+ / 需求工单 100+"
            />
          </Reveal>

          <Reveal delay={0.12} className="surface-panel">
            <div className="tier-header">
              <span className="tier-tag">T1</span>
              <h3>架构整合</h3>
            </div>
            <p className="tier-desc">
              梳理移动端导航架构，优化高频操作路径，更新 UI 界面。
            </p>
            <ZoomableImage
              src={auditT1}
              alt="移动端首页流程优化方案"
              className="audit-img"
              caption="移动端首页流程优化方案"
            />
          </Reveal>

          <Reveal delay={0.2} className="surface-panel">
            <div className="tier-header">
              <span className="tier-tag">T2</span>
              <h3>组件库搭建</h3>
            </div>
            <p className="tier-desc">
              整理移动端常用组件和具体规范，搭建组件库便于后续功能研发。
            </p>
            <ZoomableImage
              src={auditT2}
              alt="移动端组件库规范整理"
              className="audit-img"
              caption="移动端组件库（未推进研发）"
            />
          </Reveal>
        </div>
      </section>

      {/* 03. Resource Focus */}
      <section className="case-section">
        <SectionHeading
          id="focus"
          title="资源有限，先做哪个？"
          subtitle="从多个维度分析，确认用户当下最需要的功能。"
        />

        <div className="goals-grid">
          <Reveal delay={0.04}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">▮</div>
              <h3>需求工单</h3>
              <p className="goal-body">
                整理所有包含「移动端」关键词的工单，统计发现最频繁的需求分别是：
              </p>
              <ol className="goal-ol">
                <li><strong>「表格视图」</strong>——出现 12 次</li>
                <li>「自定义按钮」——出现 8 次</li>
                <li>「门户适配」——出现 7 次</li>
              </ol>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">▤</div>
              <h3>调研同事</h3>
              <p className="goal-body">
                约谈了几位客户成功的同事，了解到在移动端这个板块，<strong>客户最关注「数据查看和处理」</strong>，但是「表格视图」缺失，「报表」只能看但不支持处理数据，导致这块功能经常被客户吐槽。
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.2}>
            <article className="goal-card">
              <div className="goal-icon" aria-hidden="true">✓</div>
              <h3>页面走查</h3>
              <p className="goal-body">
                我们进行了页面走查，移动端的表格样式仅有「数据管理」和「报表」两个场景会出现——意味着对这两个功能<strong>无权限的普通用户是看不到任何数据的，甚至是用户自己刚提交的数据</strong>。
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="validation-takeaway">
            <strong>综合上述维度，我选择优先推进「表格视图」功能。</strong>
          </div>
        </Reveal>
      </section>

      {/* 04. Defining Mobile View Paradigm */}
      <section className="case-section">
        <SectionHeading
          id="paradigm"
          title="定义移动端的视图范式"
          subtitle="建立「应用层」「视图层」「操作层」三层结构，符合手机端「从上至下阅读」与「高频操作在屏幕底部」的习惯。"
        />

        <div className="feature-split is-reversed">
          <Reveal delay={0.05} className="feature-points">
            <article className="accent-point">
              <h3>三层页面范式</h3>
              <p>
                我定义了<strong>「应用层」「视图层」「操作层」</strong>的页面范式，可拓展为多种视图，彻底理顺旧版杂乱的层级关系：
              </p>
            </article>

            <div className="layer-stack">
              <div className="layer-card">
                <span className="layer-index">L1 · 顶部</span>
                <div>
                  <strong>应用层</strong>
                  <p>承接应用标题、收藏与分享，确立当前所在上下文。</p>
                </div>
              </div>
              <div className="layer-card is-primary">
                <span className="layer-index">L2 · 中部</span>
                <div>
                  <strong>视图层</strong>
                  <p>承载视图切换、搜索、筛选、排序及核心数据浏览区，可拓展表格、卡片等多种视图。</p>
                </div>
              </div>
              <div className="layer-card">
                <span className="layer-index">L3 · 底部</span>
                <div>
                  <strong>操作层</strong>
                  <p>将流程待办、数据管理、草稿箱及主操作「发起新的」固定在拇指热区。</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="phone-compare-grid">
            <div className="phone-compare-item">
              <span className="phone-tag is-after">After · 新视图范式</span>
              <ZoomableImage
                src={paradigmAfter}
                alt="优化后的移动端三层视图范式"
                className="phone-screen-img"
              />
            </div>
            <div className="phone-compare-item">
              <span className="phone-tag">Before · 旧版首页</span>
              <ZoomableImage
                src={paradigmBefore}
                alt="旧版移动端应用首页"
                className="phone-screen-img is-muted"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05. Tradeoff & Decoupling */}
      <section className="case-section">
        <SectionHeading
          id="tradeoff"
          title="用户体验，再好一点点"
          subtitle="表格视图在手机上“水土不服”，但后端资源有限——如何用前端方案四两拨千斤？"
        />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="accent-point">
              <h3>表格视图“水土不服”</h3>
              <p>
                表格视图的补全让普通用户也能在移动端完成查找数据的任务，但由于移动硬件的限制，单元格太小的热区操作起来有点「反人类」。
              </p>
            </div>
            <div className="compare-diagram">
              <div className="mini-phone is-good">
                <div className="mini-card-item" />
                <div className="mini-card-item" />
                <div className="mini-card-item" />
                <span>卡片样式 · 热区大易点选</span>
              </div>
              <div className="mini-phone">
                <div className="mini-grid-cells">
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <span key={idx} />
                  ))}
                </div>
                <span>表格样式 · 单元格密集易误触</span>
              </div>
            </div>
            <p className="panel-note">
              移动端用户大多是企业一线员工，其中不乏对手机使用不熟练的年长者，因此我想将「卡片视图」同步推进，保证使用体验和操作效率。
            </p>
          </Reveal>

          <Reveal delay={0.14} className="surface-panel">
            <div className="accent-point">
              <h3>资源不够，还有办法</h3>
              <p>
                研发评审时提出，完整「卡片视图」涉及多种配置和权限，后端成本超出预期，因此没能进入排期。
              </p>
            </div>
            <div className="decouple-visual">
              <div className="decouple-group">
                <span className="decouple-title">完整卡片视图（高成本）</span>
                <div className="decouple-chips">
                  <span>视图配置 · 后端</span>
                  <span>权限配置 · 后端</span>
                  <span className="is-fe">卡片样式 · 前端</span>
                </div>
              </div>
              <span className="decouple-arrow" aria-hidden="true">拆解 →</span>
              <div className="decouple-target">
                <strong>卡片样式</strong>
                <span>纯前端实现</span>
              </div>
            </div>
            <p className="panel-note">
              <strong>在和产品及前端沟通后，决定先在现有基础上实现「卡片样式」</strong>，能够让用户先使用上卡片，而不增加额外后端成本。
            </p>
          </Reveal>
        </div>
      </section>

      {/* 06. Card Style Solution */}
      <section className="case-section">
        <SectionHeading
          id="solution"
          title="换种方式，也是卡片"
          subtitle="不用争到破窗，也能有办法和解。"
        />

        <div className="feature-split is-reversed">
          <Reveal delay={0.05} className="feature-points">
            <article className="accent-point">
              <h3>新增「布局配置」</h3>
              <p>
                配置中支持用卡片形式展示表格数据，仅支持卡片布局（一列 / 两列）和字段标题显隐的调整，且权限和表格视图保持一致，研发这个功能无需额外后端资源。
              </p>
              <p className="point-sub">
                与 Web 端现有的「卡片视图」功能不冲突，绕过了处理原始逻辑后端成本高的问题，低成本实现了卡片展示数据。
              </p>
            </article>

            <article className="accent-point">
              <h3>迭代思路</h3>
              <p>
                先以低成本上线当前卡片展示功能，等待相关需求工单或者用户反馈，收集后再推进移动端完整视图的补全。
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.14} className="phone-compare-grid">
            <div className="phone-compare-item">
              <span className="phone-tag is-after">卡片样式展示</span>
              <ZoomableImage
                src={cardList}
                alt="移动端表格数据的卡片样式展示效果"
                className="phone-screen-img"
              />
            </div>
            <div className="phone-compare-item">
              <span className="phone-tag is-after">布局配置面板</span>
              <ZoomableImage
                src={cardConfig}
                alt="移动端页面布局与卡片列数配置弹窗"
                className="phone-screen-img"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07. Results & Retro */}
      <section className="case-section">
        <SectionHeading id="results" title="项目结果与复盘" />

        <div className="two-col-surface">
          <Reveal delay={0.05} className="surface-panel">
            <div className="accent-point">
              <h3>解决问题，收获好评</h3>
            </div>
            <div className="metrics-grid">
              <div className="metric-box">
                <strong className="metric-num">当季卖点</strong>
                <p>上线后，业务侧好评增加，并将移动端视图作为当季卖点宣传。</p>
              </div>
              <div className="metric-box">
                <strong className="metric-num">90%</strong>
                <p>移动端相关工单数量显著减少，客户成功同事回访好评率 90%。</p>
              </div>
              <div className="metric-box">
                <strong className="metric-num">Top 高频</strong>
                <p>「表格视图」上线后，成为移动端用户最常用的功能之一。</p>
              </div>
              <div className="metric-box">
                <strong className="metric-num">~30%</strong>
                <p>上线两个月后，用户数据显示约有 30% 的用户选择常驻卡片样式。</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="retro-card">
              <h3>设计师也能四两拨千斤</h3>
              <p>
                表格视图的「卡片展示」功能，<strong>用最小成本解决了 80% 的体验问题</strong>，比追求一个完美的方案更具效率。
              </p>
              <p>
                作为设计师，同样能够从体验角度提出解决方案，对我来说，这也是一次对用户体验的坚守。
              </p>
              <p className="retro-highlight">
                对于经常被忽视的 B 端普通用户，这次更新一定也对他们非常重要。
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </CaseLayout>
  );
}
