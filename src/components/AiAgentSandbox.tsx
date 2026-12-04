import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Info, Send, Sparkles, Stop } from 'kubai-icons-react';

type DemoMode = 'onboarding' | 'control' | 'multiagent';
type PromptTab = '推荐' | '提问' | '创建' | '数据';

interface Hotspot {
  id: string;
  num: string;
  title: string;
  body: string;
  top: string;
  left: string;
}

const PROMPT_TABS: Record<PromptTab, string[]> = {
  推荐: [
    '帮我生成一个客户线索管理的表单',
    '快速录入一条采购申请数据',
    '生成一个销售数据大屏',
    '分析总结本月回款数据',
  ],
  提问: [
    '如何设置条件分支工作流？',
    '表单字段权限怎么按角色控制？',
    '如何把数据推送到企业微信？',
  ],
  创建: [
    '搭建一套进销存管理应用',
    '新建客户拜访记录表单',
    '创建员工请假审批流程',
  ],
  数据: [
    '统计各区域本季度成交额',
    '找出近 7 天未跟进的重点线索',
    '对比本月与上月客单价变化',
  ],
};

const HOTSPOTS: Record<DemoMode, Hotspot[]> = {
  onboarding: [
    {
      id: 'h-ip',
      num: '1',
      title: '情感化设计',
      body: '使用公司 IP 形象「机器人小Q」作为 Agent 载体，让 AI 像同事一样有亲切感，而非冷冰冰的工具。',
      top: '14%',
      left: '58%',
    },
    {
      id: 'h-tabs',
      num: '2',
      title: '多场景提示词分类',
      body: '用 Tab 区分「推荐 / 提问 / 创建 / 数据」四类场景，帮用户快速定位需求，减少空白输入框带来的选择焦虑。',
      top: '51%',
      left: '34%',
    },
    {
      id: 'h-rec',
      num: '3',
      title: '场景化推荐',
      body: '自动读取当前页面上下文生成推荐词。不需要用户绞尽脑汁想「我该问什么」，点一下就能立刻开始。',
      top: '68%',
      left: '72%',
    },
  ],
  control: [
    {
      id: 'h-struct',
      num: '1',
      title: '回复结构化',
      body: '表单名称、用途、字段类型用表格呈现，信息一目了然，不用读大段难懂的纯文本。',
      top: '30%',
      left: '82%',
    },
    {
      id: 'h-adopt',
      num: '2',
      title: '采纳门禁 · 用户决策',
      body: '涉及数据或结构写入操作，Agent 只提供方案预览，必须由用户明确点击「采纳」才真正执行。',
      top: '68%',
      left: '74%',
    },
    {
      id: 'h-stop',
      num: '3',
      title: '随时可终止',
      body: '生成过程随时可点击停止，输入框保留草稿内容，让用户始终掌控会话节奏。',
      top: '87%',
      left: '86%',
    },
  ],
  multiagent: [
    {
      id: 'h-role1',
      num: '1',
      title: '多角色分工协作',
      body: '复杂需求自动拆解给「应用搭建助手」与「页面搭建助手」等专职 Agent，各司其职保证输出质量。',
      top: '28%',
      left: '78%',
    },
    {
      id: 'h-card',
      num: '2',
      title: '进程卡片化透明呈现',
      body: '每一步结果都以可点击卡片即时呈现，用户不需要等到最后才知道发生了什么——过程可见、进度可控。',
      top: '64%',
      left: '74%',
    },
  ],
};

export function AiAgentSandbox() {
  const [mode, setMode] = useState<DemoMode>('onboarding');
  const [showHotspots, setShowHotspots] = useState(true);
  const [openHotspot, setOpenHotspot] = useState<string | null>('h-ip');

  // Interactive states for onboarding
  const [promptTab, setPromptTab] = useState<PromptTab>('推荐');
  const [sentPrompt, setSentPrompt] = useState<string | null>(null);

  // Interactive states for control
  const [adopted, setAdopted] = useState(false);
  const [generating, setGenerating] = useState(true);
  const [draftInput, setDraftInput] = useState('');

  // Interactive states for multi-agent
  const [multiStep, setMultiStep] = useState(3);

  useEffect(() => {
    const first = HOTSPOTS[mode][0]?.id ?? null;
    setOpenHotspot(showHotspots ? first : null);
  }, [mode, showHotspots]);

  const handleSelectPrompt = (prompt: string) => {
    setSentPrompt(prompt);
  };

  const handleStopGenerating = () => {
    setGenerating(false);
    setDraftInput('帮我再增加一个「预计成交金额」字段');
  };

  const replayMultiAgent = () => {
    setMultiStep(1);
    setTimeout(() => setMultiStep(2), 700);
    setTimeout(() => setMultiStep(3), 1500);
  };

  const activeHotspotObj = HOTSPOTS[mode].find((h) => h.id === openHotspot) ?? null;

  return (
    <div className="sandbox-wrapper">
      {/* Top Toolbar */}
      <div className="sandbox-toolbar">
        <div className="sandbox-mode-tabs" role="tablist" aria-label="交互场景切换">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'onboarding'}
            className={`sandbox-tab ${mode === 'onboarding' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('onboarding');
              setSentPrompt(null);
            }}
          >
            <span>01</span> 降低门槛 · 快速上手
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'control'}
            className={`sandbox-tab ${mode === 'control' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('control');
              setAdopted(false);
              setGenerating(true);
              setDraftInput('');
            }}
          >
            <span>02</span> 可控感受 · 采纳与终止
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'multiagent'}
            className={`sandbox-tab ${mode === 'multiagent' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('multiagent');
              replayMultiAgent();
            }}
          >
            <span>03</span> 多 Agent 协作拆解
          </button>
        </div>

        <button
          type="button"
          className={`sandbox-anno-toggle ${showHotspots ? 'is-on' : ''}`}
          onClick={() => setShowHotspots((v) => !v)}
        >
          <Info size={15} />
          <span>{showHotspots ? '隐藏设计气泡' : '显示设计气泡'}</span>
        </button>
      </div>

      {/* Interactive Simulated Browser + Agent Panel */}
      <div className="sandbox-stage">
        {/* Left: Blurred Qingflow Host App Context */}
        <div className="sandbox-host-app" aria-hidden="true">
          <div className="host-topbar">
            <span className="host-dot" />
            <span className="host-dot" />
            <span className="host-dot" />
            <span className="host-url">轻流 · 客户与项目管理工作台</span>
          </div>
          <div className="host-grid">
            <div className="host-sidebar">
              <div className="host-logo">Q</div>
              <span className="host-nav-dot is-active" />
              <span className="host-nav-dot" />
              <span className="host-nav-dot" />
              <span className="host-nav-dot" />
            </div>
            <div className="host-canvas">
              <div className="host-bar-row">
                <span className="host-pill">待办</span>
                <span className="host-pill">报表</span>
                <span className="host-pill">数据</span>
                <span className="host-cta">+ 发起新的</span>
              </div>
              <div className="host-table-skeleton">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="host-row">
                    <span className="sk-w1" />
                    <span className="sk-tag" />
                    <span className="sk-w2" />
                    <span className="sk-w3" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Real Interactive AI Agent Drawer */}
        <div className="sandbox-agent-drawer">
          <div className="agent-drawer-head">
            <span className="agent-drawer-title">
              <Sparkles size={15} />
              <span>新对话</span>
            </span>
            <span className="agent-live-badge">可交互体验</span>
          </div>

          <div className="agent-drawer-body">
            {/* MODE 1: ONBOARDING */}
            {mode === 'onboarding' && (
              <div className="agent-onboarding">
                <div className="xiaoq-avatar">
                  <Bot size={26} />
                </div>
                <div className="xiaoq-greeting">我能帮你做什么？</div>

                {sentPrompt ? (
                  <motion.div
                    className="agent-sim-reply"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="user-bubble">{sentPrompt}</div>
                    <div className="bot-bubble">
                      <strong>应用搭建助手</strong>
                      <p>
                        已读取当前页面上下文，正在为你规划「{sentPrompt}」的结构方案……
                      </p>
                      <button
                        type="button"
                        className="sim-link-btn"
                        onClick={() => setMode('control')}
                      >
                        查看结构化输出与「采纳」确认 →
                      </button>
                    </div>
                    <button
                      type="button"
                      className="sim-reset-btn"
                      onClick={() => setSentPrompt(null)}
                    >
                      返回推荐词
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="prompt-tab-row">
                      {(Object.keys(PROMPT_TABS) as PromptTab[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          className={`prompt-tab-btn ${promptTab === tab ? 'is-active' : ''}`}
                          onClick={() => setPromptTab(tab)}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                    <div className="prompt-suggestions">
                      {PROMPT_TABS[promptTab].map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="prompt-chip"
                          onClick={() => handleSelectPrompt(item)}
                        >
                          <span>{item}</span>
                          <span className="chip-arrow">→</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* MODE 2: CONTROL */}
            {mode === 'control' && (
              <div className="agent-control-flow">
                <div className="user-bubble">帮我生成一个客户线索管理的表单</div>
                <div className="bot-bubble">
                  <div className="bot-role-tag">
                    <Bot size={14} /> 应用搭建助手
                  </div>
                  <p className="bot-lead">我将根据你的需求生成客户线索管理表单：</p>
                  <div className="mini-schema-table">
                    <div className="schema-row is-head">
                      <span>字段名称</span>
                      <span>字段类型</span>
                    </div>
                    <div className="schema-row">
                      <span>客户名称</span>
                      <span>单行文本</span>
                    </div>
                    <div className="schema-row">
                      <span>线索来源渠道</span>
                      <span>单项选择</span>
                    </div>
                    <div className="schema-row">
                      <span>最近跟进时间</span>
                      <span>时间字段</span>
                    </div>
                    <div className="schema-row">
                      <span>负责人</span>
                      <span>成员</span>
                    </div>
                  </div>
                  <div className="adopt-action-row">
                    <button
                      type="button"
                      className={`adopt-btn ${adopted ? 'is-done' : ''}`}
                      onClick={() => setAdopted((v) => !v)}
                    >
                      {adopted ? '✓ 已采纳并创建表单（点击撤销）' : '✓ 采纳'}
                    </button>
                  </div>
                </div>

                {generating ? (
                  <div className="generating-card">
                    <span className="gen-dot" />
                    <span>页面生成中… 按你的要求构建进销存首页</span>
                    <button
                      type="button"
                      className="stop-gen-btn"
                      onClick={handleStopGenerating}
                      title="随时终止生成"
                    >
                      <Stop size={13} /> 停止
                    </button>
                  </div>
                ) : (
                  <div className="stopped-card">
                    <span>已终止生成，草稿内容已为你保留。</span>
                    <button
                      type="button"
                      className="sim-reset-btn"
                      onClick={() => {
                        setGenerating(true);
                        setDraftInput('');
                      }}
                    >
                      继续生成
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MODE 3: MULTI-AGENT */}
            {mode === 'multiagent' && (
              <div className="agent-control-flow">
                <div className="user-bubble">帮我搭建一个进销存应用并配一个首页</div>

                <motion.div
                  className="bot-bubble"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bot-role-tag">
                    <Bot size={14} /> 应用搭建助手
                  </div>
                  <p className="bot-lead">搭建完成，请点击卡片查看：</p>
                  <div className="result-app-card">
                    <span className="app-badge">商</span>
                    <span>商品进销存应用</span>
                    <span className="app-status">已完成 ✓</span>
                  </div>
                </motion.div>

                {multiStep >= 2 && (
                  <motion.div
                    className="bot-bubble"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="bot-role-tag is-purple">
                      <Sparkles size={14} /> 页面搭建助手
                    </div>
                    <p className="bot-lead">
                      {multiStep >= 3
                        ? '已根据进销存字段生成数据门户首页：'
                        : '正在自动布局核心指标与趋势图…'}
                    </p>
                    <div className="result-app-card">
                      <span className="app-badge is-blue">页</span>
                      <span>进销存数据门户</span>
                      <span className="app-status">
                        {multiStep >= 3 ? '可预览 →' : '生成中…'}
                      </span>
                    </div>
                  </motion.div>
                )}

                <button
                  type="button"
                  className="sim-reset-btn"
                  onClick={replayMultiAgent}
                >
                  ↻ 重新演示多 Agent 协作
                </button>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="agent-input-bar">
            <input
              type="text"
              value={draftInput}
              onChange={(e) => setDraftInput(e.target.value)}
              placeholder="输入命令体验交互…"
              aria-label="模拟 AI 命令输入框"
            />
            <button
              type="button"
              className="agent-send-btn"
              onClick={() => {
                if (draftInput.trim()) {
                  setMode('onboarding');
                  setSentPrompt(draftInput.trim());
                  setDraftInput('');
                }
              }}
              aria-label="发送模拟命令"
            >
              <Send size={15} />
            </button>
          </div>

          {/* Interactive Design Annotation Hotspots */}
          {showHotspots &&
            HOTSPOTS[mode].map((spot) => {
              const isOpen = openHotspot === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`sandbox-hotspot ${isOpen ? 'is-open' : ''}`}
                  style={{ top: spot.top, left: spot.left }}
                  onClick={() => setOpenHotspot(isOpen ? null : spot.id)}
                  aria-label={`设计说明 ${spot.num}：${spot.title}`}
                >
                  <span>{spot.num}</span>
                </button>
              );
            })}
        </div>

        {/* Active Hotspot Popover Card */}
        <AnimatePresence mode="wait">
          {showHotspots && activeHotspotObj && (
            <motion.aside
              key={activeHotspotObj.id}
              className="hotspot-popover"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="hotspot-popover-head">
                <span className="hotspot-num-pill">设计说明 {activeHotspotObj.num}</span>
                <button
                  type="button"
                  className="hotspot-close"
                  onClick={() => setOpenHotspot(null)}
                  aria-label="关闭标注说明"
                >
                  ✕
                </button>
              </div>
              <h4>{activeHotspotObj.title}</h4>
              <p>{activeHotspotObj.body}</p>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
