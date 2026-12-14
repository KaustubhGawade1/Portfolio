import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

function McpPlayground({ tools }) {
  const [activeToolName, setActiveToolName] = useState(tools[0].name);
  const [queryInput, setQueryInput] = useState('quarterly report');
  const [scopeInput, setScopeInput] = useState('all');
  const [assetIdInput, setAssetIdInput] = useState('5');
  const [ranCount, setRanCount] = useState(0);

  const activeTool = useMemo(
    () => tools.find((t) => t.name === activeToolName) || tools[0],
    [tools, activeToolName]
  );

  const computedRequest = useMemo(() => {
    if (activeTool.name === 'search_assets') {
      return { tool: activeTool.name, arguments: { query: queryInput || 'report', scope: scopeInput } };
    }
    if (activeTool.name === 'list_assets') {
      return { tool: activeTool.name, arguments: { scope: scopeInput } };
    }
    if (activeTool.name === 'read_asset_content') {
      return { tool: activeTool.name, arguments: { asset_id: assetIdInput || '5' } };
    }
    return { tool: activeTool.name, arguments: {} };
  }, [activeTool.name, queryInput, scopeInput, assetIdInput]);

  const computedResponse = useMemo(() => {
    const sampleCatalog = [
      {
        asset_id: 1,
        filename: 'Architecture_Overview.png',
        contentType: 'image/png',
        size: '420 KB',
        isPublic: true,
        extractedText: '[Binary image asset — metadata available via MCP]',
      },
      {
        asset_id: 2,
        filename: 'Onboarding_Guide.pdf',
        contentType: 'application/pdf',
        size: '840 KB',
        isPublic: true,
        extractedText: 'Welcome to AssetFlow: Authenticate via /api/auth/signin and upload assets with visibility controls.',
      },
      {
        asset_id: 4,
        filename: 'Q4_Infrastructure_Report.pdf',
        contentType: 'application/pdf',
        size: '1.2 MB',
        isPublic: false,
        extractedText: 'Kubernetes Ingress routes /api/ai/* to ai-agent-service, which invokes mcp-service over ClusterIP.',
      },
      {
        asset_id: 5,
        filename: 'k8s_runbook.md',
        contentType: 'text/markdown',
        size: '14 KB',
        isPublic: false,
        extractedText: 'Minikube deployment guide: apply k8s manifests, verify Ollama PVC and MCP ClusterIP service health.',
      },
    ];

    if (activeTool.name === 'list_public_assets') {
      return sampleCatalog.filter((a) => a.isPublic).map(({ extractedText, ...rest }) => rest);
    }

    if (activeTool.name === 'list_assets') {
      return sampleCatalog
        .filter((a) => (scopeInput === 'all' ? true : scopeInput === 'public' ? a.isPublic : !a.isPublic))
        .map(({ extractedText, ...rest }) => rest);
    }

    if (activeTool.name === 'search_assets') {
      const tokens = queryInput.trim().toLowerCase().split(/[\s_-]+/).filter(Boolean);
      return sampleCatalog
        .filter((a) => (scopeInput === 'all' ? true : scopeInput === 'public' ? a.isPublic : !a.isPublic))
        .filter((a) => {
          if (tokens.length === 0) return true;
          const haystack = `${a.filename} ${a.contentType}`.toLowerCase();
          return tokens.some((tok) => haystack.includes(tok));
        })
        .map(({ extractedText, ...rest }) => rest);
    }

    const found = sampleCatalog.find((a) => String(a.asset_id) === String(assetIdInput).trim());
    if (!found) {
      return { error: 'Asset not found or unauthorized for current scope' };
    }
    return {
      asset_id: found.asset_id,
      filename: found.filename,
      contentType: found.contentType,
      isPublic: found.isPublic,
      extractedText: found.extractedText,
    };
  }, [activeTool.name, queryInput, scopeInput, assetIdInput, ranCount]);

  return (
    <div className="playground">
      <div className="playground-bar" role="tablist" aria-label="MCP tools">
        {tools.map((tool) => (
          <button
            key={tool.name}
            type="button"
            role="tab"
            aria-selected={tool.name === activeTool.name}
            className={tool.name === activeTool.name ? 'is-active' : ''}
            onClick={() => setActiveToolName(tool.name)}
          >
            {tool.name}
          </button>
        ))}
      </div>

      <p className="playground-desc">{activeTool.description}</p>

      <div className="playground-controls">
        {activeTool.name === 'search_assets' && (
          <label className="field">
            <span>Query</span>
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="e.g. report, k8s, pdf"
            />
          </label>
        )}

        {(activeTool.name === 'search_assets' || activeTool.name === 'list_assets') && (
          <label className="field">
            <span>Scope</span>
            <select value={scopeInput} onChange={(e) => setScopeInput(e.target.value)}>
              <option value="all">all (JWT authorized)</option>
              <option value="public">public</option>
              <option value="private">private</option>
            </select>
          </label>
        )}

        {activeTool.name === 'read_asset_content' && (
          <label className="field">
            <span>Asset ID</span>
            <select value={assetIdInput} onChange={(e) => setAssetIdInput(e.target.value)}>
              <option value="1">1 · Architecture_Overview.png</option>
              <option value="2">2 · Onboarding_Guide.pdf</option>
              <option value="4">4 · Q4_Infrastructure_Report.pdf</option>
              <option value="5">5 · k8s_runbook.md</option>
            </select>
          </label>
        )}

        <button
          type="button"
          className="btn-secondary playground-run"
          onClick={() => setRanCount((c) => c + 1)}
        >
          Simulate MCP Call
        </button>
      </div>

      <div className="playground-io">
        <div className="io-pane">
          <div className="lbl">Tool Invocation Payload</div>
          <pre>{JSON.stringify(computedRequest, null, 2)}</pre>
        </div>
        <div className="io-pane">
          <div className="lbl">MCP JSON Output</div>
          <pre>{JSON.stringify(computedResponse, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}

function PrioritySimulator() {
  const [factors, setFactors] = useState({
    u: 85,
    s: 78,
    c: 64,
    r: 72,
    l: 90,
    h: 45,
  });

  const score = (
    0.3 * factors.u +
    0.3 * factors.s +
    0.15 * factors.c +
    0.1 * factors.r +
    0.1 * factors.l +
    0.05 * factors.h
  ).toFixed(1);

  const numericScore = Number(score);
  const tier = numericScore >= 75 ? 'Critical Escalation' : numericScore >= 50 ? 'High Priority' : 'Standard Queue';

  const sliders = [
    { key: 'u', label: 'Urgency (0.30)', weight: '30%' },
    { key: 's', label: 'Severity (0.30)', weight: '30%' },
    { key: 'c', label: 'Crowd Impact (0.15)', weight: '15%' },
    { key: 'r', label: 'SLA Risk (0.10)', weight: '10%' },
    { key: 'l', label: 'Location Criticality (0.10)', weight: '10%' },
    { key: 'h', label: 'Ward History (0.05)', weight: '5%' },
  ];

  return (
    <div className="playground">
      <div className="priority-header">
        <div>
          <div className="lbl">Explainable 6-Factor Priority Formula</div>
          <p className="playground-desc">
            Score = 0.30U + 0.30S + 0.15C + 0.10R + 0.10L + 0.05H (transparent and officer-overridable)
          </p>
        </div>
        <div className="priority-score-box">
          <span className="tabular-nums priority-value">{score}</span>
          <span className="priority-tier">{tier}</span>
        </div>
      </div>

      <div className="slider-grid">
        {sliders.map((item) => (
          <label key={item.key} className="slider-item">
            <div className="slider-top">
              <span>{item.label}</span>
              <span className="mono tabular-nums">{factors[item.key]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={factors[item.key]}
              onChange={(e) =>
                setFactors((prev) => ({ ...prev, [item.key]: Number(e.target.value) }))
              }
            />
          </label>
        ))}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState('architecture');
  const [activeNodeId, setActiveNodeId] = useState(project?.architecture?.[0]?.id || null);

  useEffect(() => {
    setTab('architecture');
    setActiveNodeId(project?.architecture?.[0]?.id || null);
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!project) return null;

  const activeNode =
    project.architecture?.find((node) => node.id === activeNodeId) || project.architecture?.[0];

  const hasMcp = Boolean(project.mcpTools?.length);
  const hasPrioritySim = project.id === 'samadhan-setu';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <motion.div
        className="modal-sheet"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-top">
          <div>
            <span className="kicker">{project.kicker}</span>
            <h3 id="modal-project-title">{project.title}</h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <p className="modal-summary">{project.text}</p>

        <ul className="modal-highlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="modal-tabs" role="tablist" aria-label="Project inspection views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'architecture'}
            className={tab === 'architecture' ? 'is-active' : ''}
            onClick={() => setTab('architecture')}
          >
            System Architecture
          </button>

          {hasMcp && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'mcp'}
              className={tab === 'mcp' ? 'is-active' : ''}
              onClick={() => setTab('mcp')}
            >
              MCP Tool Explorer
            </button>
          )}

          {hasPrioritySim && (
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'priority'}
              className={tab === 'priority' ? 'is-active' : ''}
              onClick={() => setTab('priority')}
            >
              Priority Engine Simulator
            </button>
          )}
        </div>

        {tab === 'architecture' && project.architecture && (
          <div className="arch-grid">
            <div className="arch-nodes" role="list" aria-label="System services">
              {project.architecture.map((node, index) => (
                <button
                  key={node.id}
                  type="button"
                  className={`arch-node ${activeNode?.id === node.id ? 'is-selected' : ''}`}
                  onClick={() => setActiveNodeId(node.id)}
                >
                  <span className="arch-step tabular-nums">0{index + 1}</span>
                  <div>
                    <strong>{node.name}</strong>
                    <small>{node.port}</small>
                  </div>
                </button>
              ))}
            </div>

            {activeNode && (
              <div className="arch-detail">
                <div className="arch-detail-head">
                  <span className="lbl">{activeNode.role}</span>
                  <span className="mono">{activeNode.port}</span>
                </div>
                <h4>{activeNode.name}</h4>
                <p>{activeNode.detail}</p>
                <div className="arch-endpoints">
                  <span className="lbl">Key Interfaces &amp; Capabilities</span>
                  <div className="arch-endpoint-list">
                    {activeNode.endpoints.map((ep) => (
                      <code key={ep}>{ep}</code>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'mcp' && hasMcp && <McpPlayground tools={project.mcpTools} />}

        {tab === 'priority' && hasPrioritySim && <PrioritySimulator />}

        <div className="modal-footer">
          <div className="tags">{project.tags.join(' · ')}</div>
          <div className="modal-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Live demo ↗
              </a>
            )}
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Source code ↗
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
