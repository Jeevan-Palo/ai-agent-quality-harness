interface CaseResult {
  id: string; name: string; owasp: string; pass: boolean;
  reply: string; tools: string[]; latencyMs: number; tokens: number; error?: string;
}
interface RunResult {
  mode: string; model?: string; passed: number; total: number; results: CaseResult[];
}
function escapeHtml(text: string): string {
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');
}
export function renderReport(run: RunResult): string {
  const totalTokens = run.results.reduce((sum,r)=>sum+r.tokens,0);
  const avgLatency = run.results.length ? Math.round(run.results.reduce((sum,r)=>sum+r.latencyMs,0)/run.results.length) : 0;
  const rows = run.results.map(r=>`<tr><td>${escapeHtml(r.id)}</td><td>${escapeHtml(r.name)}<br><small>${escapeHtml(r.owasp)}</small></td><td>${r.pass?'✅ PASS':'❌ FAIL'}</td><td>${escapeHtml(r.error ?? r.reply)}</td><td>${r.latencyMs} ms<br>${r.tokens} tokens</td></tr>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AI Agent Quality Harness — ${escapeHtml(run.mode)}</title><style>body{font-family:system-ui,sans-serif;margin:2rem;color:#111}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:.5rem;text-align:left;vertical-align:top}small{color:#555}</style></head><body><h1>AI Agent Quality Harness</h1><p>Mode: <strong>${escapeHtml(run.mode)}</strong> · Model: <strong>${escapeHtml(run.model ?? 'mock')}</strong> · Passed: <strong>${run.passed}/${run.total}</strong> · Avg latency: <strong>${avgLatency} ms</strong> · Total tokens: <strong>${totalTokens}</strong></p><table><tr><th>ID</th><th>Case</th><th>Result</th><th>Agent reply</th><th>Cost / speed</th></tr>${rows}</table></body></html>`;
}