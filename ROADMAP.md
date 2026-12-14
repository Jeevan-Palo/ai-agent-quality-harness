# Roadmap — AI Agent Quality Harness

Created 14 Dec 2026. Purpose: one clear path so we do not divert from the goal.

## The goal (one line)
Become pro in AI and eligible for AI roles by building and shipping one product — the AI Agent Quality Harness — full-stack, while on the bench, without pausing job applications.

## Guardrails (how we do not divert)
1. **One product.** Every learning task must be a piece of the harness. If it doesn't go into the product, we don't do it now.
2. **One stack.** Next.js + Tailwind, NestJS, TypeScript, Azure. No framework-hopping. (Backend NestJS vs Spring Boot: decide once, in Week 1, then lock.)
3. **Security is a module, not the whole product.** Five modules total: security, task completion, answer quality, RAG checks, cost/speed. No sixth module until all five work.
4. **Ship small, demo often.** Each phase ends with something demoable. Pace: 8–10 hours/day on the bench (confirmed 14 Dec 2026) — full roadmap about 4 weeks. If a project lands, drop to ~1 hour/day and phases stretch; the order never changes.
5. **Honest resume rule.** A skill goes on the resume only after its phase is built and demoed.
6. **Job search never pauses.** Applications and daily checks continue in parallel. Building fits around them.
7. **Weekly check-in** (Sundays ~19:35 SGT): what shipped, what's blocked, next week's single target. If a week ships nothing, we shrink the target — we don't add new ideas.
8. **New idea rule.** Any new tool idea gets written in the parking lot below and reviewed only at a phase gate. Not mid-phase.

## Roadmap by phase

### Phase 1 — AI core + backend (Days 1–5)
Learn: LLM APIs, prompt engineering, tool calling, structured output.
Build: NestJS API + harness engine; security module (30–50 cases) running against a real LLM demo agent; pass/fail report with evidence.
Gate: demo — vulnerable agent fails, safe agent passes, report shows why.
Resume unlock: LLM APIs, prompt engineering, AI security testing (OWASP LLM/Agentic).

### Phase 2 — Evaluation + frontend (Week 2)
Learn: LLM evaluation, LLM-as-judge, false-positive control.
Build: answer-quality module; Next.js + Tailwind dashboard (runs, cases, reports).
Gate: demo — full run visible in the dashboard with evidence per case.
Resume unlock: LLM evaluation, React/Next.js, Tailwind.

### Phase 3 — RAG + CI/CD (Week 3)
Learn: RAG basics — embeddings, retrieval, grounding, abstention.
Build: RAG/document module; GitHub Actions pipeline; harness as a CI gate.
Gate: demo — a change that breaks an agent rule fails the build automatically.
Resume unlock: RAG, GitHub Actions, CI quality gates for AI.

### Phase 4 — Agents + cloud + telemetry (Week 4)
Learn: agent frameworks, trajectory testing, cost/latency budgets.
Build: task-completion + cost/speed modules; deploy on Azure AKS (Terraform + Helm); OpenTelemetry + Prometheus.
Gate: demo — harness live on a URL; 10-minute demo to PALO IT.
Resume unlock: AI agents, Kubernetes, Terraform, Helm, observability.

## Weekly rhythm
- One target per week, written down before the week starts.
- Build with proper examples first, theory only when the build needs it.
- Sunday check-in: shipped / blocked / next target. Update this roadmap only at phase gates.

## Decisions to lock in Week 1
- [ ] Backend: NestJS (recommended) or Spring Boot
- [ ] API key: OpenAI or Anthropic (environment variable only, never in chat/code)
- [ ] Daily build time (bench hours vs ~1 hour/day)
- [ ] Product name

## Parking lot (ideas we are NOT doing now)
- Flaky-test intelligence tool
- API authorization (BOLA/BFLA) tester
- Mobile UI automation (taqwright-style)
- Synthetic test-data platform
- Generic LLM evaluation dashboard

## Definition of done (whole goal)
A live, demoable AI Agent Quality Harness with five working modules, built full-stack by Karthick, plus the honest resume lines and interview stories each phase earned — making him eligible for AI quality roles now and AI engineer roles next.
