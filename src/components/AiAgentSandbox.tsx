import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Info, Send, Sparkles, Stop } from 'kubai-icons-react/line';
import { FigmaCommentPin, type CommentPin } from './CompetitorCallout';
import qingflowHostImg from '../assets/cases/ai-agent/qingflow-host.png';

type DemoMode = 'onboarding' | 'control' | 'multiagent';
type PromptTab = '推荐' | '提问' | '创建' | '数据';

const PROMPT_TABS: Record<PromptTab, string[]> = {
  推荐: [
    '如何设置工作流？',
    '生成一个项目管理表',
    '快速录入一条数据',
    '生成一个数据大屏',
    '分析总结数据',
  ],
  提问: [
    '如何设置条件分支工作流？',
    '表单字段权限怎么按角色控制？',
    '如何把数据推送到企业微信？',
  ],
  创建: [
    '帮我生成一个客户线索管理的表单',
    '搭建一个进销存应用并搭建首页',
    '创建员工请假审批流程',
  ],
  数据: [
    '统计各区域本季度成交额',
    '找出近 7 天未跟进的重点线索',
    '对比本月与上月客单价变化',
  ],
};

const SANDBOX_PINS: Record<DemoMode, CommentPin[]> = {
  onboarding: [
    {
      id: 'sb-ip',
      num: '1',
      xPercent: 56,
      yPercent: 18,
      title: '情感化设计',
      text: '使用公司 IP 形象「机器人小Q」作为 Agent 载体，让 Agent 像同事一样有亲切感，而非冷冰冰的工具。',
    },
    {
      id: 'sb-tabs',
      num: '2',
      xPercent: 32,
      yPercent: 54,
      title: '多场景提示词',
      text: '分类引导，用 Tab 区分「推荐 / 提问 / 创建 / 数据」四类场景，让用户快速定位需求，减少选择焦虑。',
    },
    {
      id: 'sb-rec',
      num: '3',
      xPercent: 72,
      yPercent: 72,
      title: '场景化推荐',
      text: '自动读取当前页面上下文生成推荐词，不需要用户想「我该问什么」，点选一个就能开始。',
    },
  ],
  control: [
    {
      id: 'sb-struct',
      num: '1',
      xPercent: 80,
      yPercent: 36,
      title: '结构化输出',
      text: '表单名称、用途、字段类型用表格呈现，信息一目了然，不用读大段纯文本。',
    },
    {
      id: 'sb-adopt',
      num: '2',
      xPercent: 34,
      yPercent: 64,
      title: '采纳确认门禁',
      text: '用户决策，Agent 执行。涉及数据或表单结构操作，必须点击「采纳」才真正执行。',
    },
    {
      id: 'sb-stop',
      num: '3',
      xPercent: 86,
      yPercent: 89,
      title: '随时可终止',
      text: '生成过程中随时可停止，输入框保留草稿内容，始终让用户掌控会话节奏。',
    },
  ],
  multiagent: [
    {
      id: 'sb-role',
      num: '1',
      xPercent: 34,
      yPercent: 32,
      title: '多角色分工协作',
      text: '将复杂任务拆解给「应用搭建助手」与「页面搭建助手」分别执行，各司其职保证产出质量。',
    },
    {
      id: 'sb-cards',
      num: '2',
      xPercent: 58,
      yPercent: 64,
      title: '进程卡片化透明呈现',
      text: '每一步结果都以可点击卡片即时呈现，用户不需要等到最后才知道发生了什么——过程可见、进度可控。',
    },
  ],
};

export function AiAgentSandbox() {
  const [mode, setMode] = useState<DemoMode>('onboarding');
  const [expanded, setExpanded] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [openPinId, setOpenPinId] = useState<string | null>(null);
  const [readPins, setReadPins] = useState<Record<string, boolean>>({});

  const openAndMarkRead = (pinId: string | null) => {
    setOpenPinId(pinId);
    if (pinId) {
      setReadPins((prev) => (prev[pinId] ? prev : { ...prev, [pinId]: true }));
    }
  };

  // Interactive states
  const [promptTab, setPromptTab] = useState<PromptTab>('推荐');
  const [sentPrompt, setSentPrompt] = useState<string | null>(null);
  const [adopted, setAdopted] = useState(false);
  const [generating, setGenerating] = useState(true);
  const [draftInput, setDraftInput] = useState('');
  const [multiStep, setMultiStep] = useState(3);

  useEffect(() => {
    setExpanded(mode === 'multiagent');
    setOpenPinId(null);
  }, [mode, showPins]);

  const replayMultiAgent = () => {
    setMultiStep(1);
    setTimeout(() => setMultiStep(2), 650);
    setTimeout(() => setMultiStep(3), 1350);
  };

  return (
    <div className="sandbox-wrapper" onClick={() => setOpenPinId(null)}>
      {/* Top Toolbar */}
      <div className="sandbox-toolbar">
        <div className="sandbox-mode-tabs" role="tablist" aria-label="交互场景切换">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'onboarding'}
            className={`sandbox-tab ${mode === 'onboarding' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setMode('onboarding');
              setSentPrompt(null);
            }}
          >
            <span>01</span> 降低门槛 · 侧栏引导
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'control'}
            className={`sandbox-tab ${mode === 'control' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setMode('control');
              setAdopted(false);
              setGenerating(true);
              setDraftInput('');
            }}
          >
            <span>02</span> 提供可控感 · 采纳与终止
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'multiagent'}
            className={`sandbox-tab ${mode === 'multiagent' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setMode('multiagent');
              replayMultiAgent();
            }}
          >
            <span>03</span> 展开全屏 · 多 Agent 协作
          </button>
        </div>

        <button
          type="button"
          className={`sandbox-anno-toggle ${showPins ? 'is-on' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setShowPins((v) => !v);
          }}
        >
          <Info size={15} strokeWidth={1.8} color="currentColor" />
          <span>{showPins ? '隐藏评论标注' : '显示评论标注'}</span>
        </button>
      </div>

      {/* 1:1 Figma Proportioned Qingflow Desktop Frame (16:10) */}
      <div className={`qf-window ${expanded ? 'is-expanded' : ''}`}>
        {/* Real Figma Qingflow Host Workspace (cropped cleanly on left in sidebar mode) */}
        <div className="qf-host-backdrop" aria-hidden="true">
          <img src={qingflowHostImg} alt="" className="qf-host-img" />
        </div>

        {/* Left Slim Dark Nav Strip (visible in expanded full-screen mode just like Figma 40000006:3982) */}
        {expanded && (
          <div className="qf-dark-rail" aria-hidden="true">
            <span className="qf-rail-logo">Q</span>
            <span className="qf-rail-dot is-active" />
            <span className="qf-rail-dot" />
            <span className="qf-rail-dot" />
          </div>
        )}

        {/* Right 360px AI Panel (or Full-Width Centered Panel when Expanded) */}
        <div className={`qf-agent-panel ${expanded ? 'is-fullscreen' : ''}`}>
          {/* Figma 38px Header */}
          <div className="qf-agent-header">
            <span className="qf-agent-title">新对话 ▾</span>
            <div className="qf-agent-actions">
              <button
                type="button"
                className="qf-icon-btn"
                title={expanded ? '退出全屏' : '展开全屏'}
                aria-label={expanded ? '退出全屏' : '展开全屏'}
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded((v) => !v);
                }}
              >
                {expanded ? '⤡' : '⤢'}
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className={`qf-agent-body ${expanded ? 'is-centered' : ''}`}>
            {/* MODE 1: ONBOARDING (matches Figma top frame) */}
            {mode === 'onboarding' && (
              <div className="qf-onboarding">
                <div className="qf-xiaoq-badge">
                  <Bot size={22} strokeWidth={1.8} color="#ffffff" />
                </div>
                <div className="qf-greeting">我能帮你做什么？</div>

                {sentPrompt ? (
                  <motion.div
                    className="qf-chat-stack"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="qf-user-msg">{sentPrompt}</div>
                    <div className="qf-bot-block">
                      <div className="qf-bot-name">
                        <span className="qf-bot-mini-icon">Q</span> 应用搭建助手
                      </div>
                      <p className="qf-bot-text">
                        已自动读取「房源信息」上下文，正在为你生成「{sentPrompt}」的结构化方案…
                      </p>
                      <div className="qf-inline-actions">
                        <button
                          type="button"
                          className="qf-link-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMode('control');
                          }}
                        >
                          进入「可控采纳」场景 →
                        </button>
                        <button
                          type="button"
                          className="qf-ghost-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSentPrompt(null);
                          }}
                        >
                          返回
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <div className="qf-inline-input-preview">
                      <span>输入命令…</span>
                      <span className="qf-inline-send">→</span>
                    </div>

                    <div className="qf-prompt-tabs">
                      {(Object.keys(PROMPT_TABS) as PromptTab[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          className={`qf-prompt-tab ${promptTab === tab ? 'is-active' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPromptTab(tab);
                          }}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="qf-prompt-list">
                      {PROMPT_TABS[promptTab].map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="qf-prompt-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSentPrompt(item);
                          }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* MODE 2: CONTROL (matches Figma middle frame 40000006:3876) */}
            {mode === 'control' && (
              <div className="qf-chat-stack">
                <div className="qf-user-msg">帮我生成一个客户线索管理的表单</div>

                <div className="qf-bot-block">
                  <div className="qf-bot-name">
                    <span className="qf-bot-mini-icon">Q</span> 应用搭建助手
                  </div>
                  <p className="qf-bot-text">我将根据你的需求生成客户线索管理表单</p>
                  <div className="qf-meta-kv">
                    <strong>表单名称</strong>
                    <span>客户线索管理</span>
                    <strong>表单用途</strong>
                    <span>
                      记录销售在获客阶段获取的潜在客户信息，用于后续线索分配、跟进和转化。
                    </span>
                    <strong>表单字段结构</strong>
                  </div>

                  <div className="qf-schema-table">
                    <div className="qf-schema-row is-head">
                      <span>字段名称</span>
                      <span>字段类型</span>
                    </div>
                    <div className="qf-schema-row">
                      <span>客户名称</span>
                      <span>单行文本</span>
                    </div>
                    <div className="qf-schema-row">
                      <span>线索来源渠道</span>
                      <span>单项选择</span>
                    </div>
                    <div className="qf-schema-row">
                      <span>所属行业</span>
                      <span>单行文本</span>
                    </div>
                    <div className="qf-schema-row">
                      <span>最近一次跟进时间</span>
                      <span>时间字段</span>
                    </div>
                    <div className="qf-schema-row">
                      <span>负责人</span>
                      <span>成员</span>
                    </div>
                  </div>

                  <p className="qf-bot-hint">
                    请确认表单定义和字段结构是否符合要求，点击采纳，我将生成最终可用的表单结构
                  </p>

                  <button
                    type="button"
                    className={`qf-adopt-btn ${adopted ? 'is-done' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAdopted((v) => !v);
                    }}
                  >
                    {adopted ? '✓ 已采纳并创建（点击撤销）' : '✓ 采纳'}
                  </button>
                </div>

                <div className="qf-gen-box">
                  <div className="qf-gen-head">
                    <span>生成自定义页面</span>
                    <span>⌃</span>
                  </div>
                  {generating ? (
                    <>
                      <div className="qf-gen-status">
                        <span className="qf-spinner" />
                        <span>页面生成中…</span>
                      </div>
                      <p className="qf-gen-thought">
                        按照用户的要求，首先这是一个进销存的首页页面，需要的内容有…
                      </p>
                    </>
                  ) : (
                    <div className="qf-stopped-row">
                      <span>已终止生成，草稿已保留在下方输入框。</span>
                      <button
                        type="button"
                        className="qf-link-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setGenerating(true);
                          setDraftInput('');
                        }}
                      >
                        继续
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODE 3: MULTI-AGENT FULLSCREEN (matches Figma bottom frame 40000006:3982) */}
            {mode === 'multiagent' && (
              <div className="qf-chat-stack">
                <div className="qf-user-attach-row">
                  <span className="qf-attach-chip">参考表.xlsx</span>
                  <span className="qf-attach-chip is-word">W 需求说明.docx</span>
                </div>
                <div className="qf-user-msg">帮我搭建一个进销存的应用并搭建一个漂亮的首页</div>

                <motion.div
                  className="qf-bot-block"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="qf-bot-name">
                    <span className="qf-bot-mini-icon">Q</span> 应用搭建助手
                  </div>
                  <p className="qf-bot-text">
                    我将为你搭建一个应用，应用内容是…请问是否采纳，点击后我会开始为你搭建
                  </p>
                  <span className="qf-adopted-pill">✓ 采纳</span>
                  <p className="qf-bot-text">搭建完成，请点击卡片查看</p>
                  <div className="qf-output-card">
                    <div className="qf-output-head">
                      <span>创建应用</span>
                      <span>⌃</span>
                    </div>
                    <div className="qf-output-item">
                      <span className="qf-app-ico">商</span>
                      <span>商品进销存</span>
                      <span className="qf-output-arrow">→</span>
                    </div>
                  </div>
                </motion.div>

                {multiStep >= 2 && (
                  <motion.div
                    className="qf-bot-block"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="qf-bot-name">
                      <span className="qf-bot-mini-icon is-purple">
                        <Sparkles size={11} strokeWidth={2} color="#fff" />
                      </span>
                      页面搭建助手
                    </div>
                    <p className="qf-bot-text">
                      我将为你搭建一个首页，首页内容是…请问是否采纳，点击后我会开始为你搭建
                    </p>
                    <span className="qf-adopted-pill">✓ 采纳</span>
                    <div className="qf-gen-box">
                      <div className="qf-gen-head">
                        <span>生成自定义页面</span>
                        <span>⌃</span>
                      </div>
                      <div className="qf-gen-status">
                        <span className="qf-spinner" />
                        <span>{multiStep >= 3 ? '首页预览已就绪 ✓' : '页面生成中…'}</span>
                      </div>
                      <p className="qf-gen-thought">
                        按照用户的要求，首先这是一个进销存的首页页面，需要的内容有…
                      </p>
                    </div>
                  </motion.div>
                )}

                <button
                  type="button"
                  className="qf-ghost-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    replayMultiAgent();
                  }}
                >
                  ↻ 重新演示多 Agent 协作
                </button>
              </div>
            )}
          </div>

          {/* Compact Bottom Input Box (matches Figma bottom input bar) */}
          <div className={`qf-agent-footer ${expanded ? 'is-centered' : ''}`}>
            <div className="qf-input-box">
              <input
                type="text"
                value={draftInput}
                onChange={(e) => setDraftInput(e.target.value)}
                placeholder="输入命令…"
                aria-label="模拟 AI 输入框"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="qf-input-actions">
                <span className="qf-plus-btn" aria-hidden="true">+</span>
                {mode === 'control' && generating ? (
                  <button
                    type="button"
                    className="qf-stop-btn"
                    title="停止生成"
                    aria-label="停止生成"
                    onClick={(e) => {
                      e.stopPropagation();
                      setGenerating(false);
                      setDraftInput('再加一个「预计成交金额」字段');
                    }}
                  >
                    <Stop size={13} strokeWidth={2} color="#111827" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="qf-send-btn"
                    title="发送"
                    aria-label="发送模拟命令"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (draftInput.trim()) {
                        setMode('onboarding');
                        setSentPrompt(draftInput.trim());
                        setDraftInput('');
                      }
                    }}
                  >
                    <Send size={13} strokeWidth={2} color="#ffffff" />
                  </button>
                )}
              </div>
            </div>
            <div className="qf-disclaimer">内容由 AI 生成，请核查重要信息</div>
          </div>

          {/* Figma Comment Pins overlaid cleanly on the panel */}
          {showPins &&
            SANDBOX_PINS[mode].map((pin, pIdx, list) => (
              <FigmaCommentPin
                key={pin.id}
                pin={pin}
                preferLeft={!expanded}
                isOpen={openPinId === pin.id}
                isRead={Boolean(readPins[pin.id])}
                index={pIdx}
                total={list.length}
                onToggle={() =>
                  openAndMarkRead(openPinId === pin.id ? null : pin.id)
                }
                onClose={() => setOpenPinId(null)}
                onPrev={() => {
                  const prevPin = list[(pIdx - 1 + list.length) % list.length];
                  openAndMarkRead(prevPin.id);
                }}
                onNext={() => {
                  const nextPin = list[(pIdx + 1) % list.length];
                  openAndMarkRead(nextPin.id);
                }}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
