# AI Product Build Plan — AI Agent Quality Harness

Redrawn 14 Dec 2026. Runs in parallel with the job search — applications do not pause for building.

## The aim
Become pro in AI and eligible for AI roles, by building one real product end to end while on the bench at PALO IT — proving himself to his company and to future employers with a demoable app, not certificates.

## The product
**AI Agent Quality Harness** — Playwright-style quality and security regression tests for AI chatbots/agents.
Companies ship agents that read data and call tools, but testing them is ad-hoc. Scanners probe the model; this tests the app's rules. One tool, five test modules:

1. **Security** — prompt injection, cross-customer data leak, system-prompt leak, refund/action without approval, hidden instructions in documents. (OWASP LLM + Agentic Top 10)
2. **Task completion** — give the agent a job; check right steps, right order, finished, no loops.
3. **Answer quality** — correctness, hallucination, consistency, "I don't know" instead of guessing.
4. **RAG / document checks** — answer really from the document; no cross-customer document leakage.
5. **Cost and speed** — token and latency budgets per task; fail the build if exceeded.

Output: pass/fail report card with evidence, runs in CI as a gate on every release.

## Two halves, one build
- **Manager's stack list = how to build and ship** (FE, BE, CI/CD, cloud, telemetry; QA is already his SME area).
- **AI learning = what the app does** (LLM APIs, evaluation, RAG, agents, security).
- Pick one stack, not the whole menu: **Next.js + Tailwind (FE), NestJS (BE), TypeScript everywhere.** Azure (existing AKS exposure) over AWS. Architecture starts simple — one backend + a separate case-runner worker; microservices/event-driven only when a real need appears.

## Phase 1 — AI core + backend
- AI: LLM APIs and prompt engineering — messages/roles, temperature, structured JSON output, function/tool calling, few-shot prompting.
- Build: harness engine that sends security cases to a target agent and checks reply + tool calls. NestJS API skeleton storing runs/results.
- Proper example to start: the mock banking-agent proof of concept (6 cases, vulnerable vs safe) — swap the mock for a real LLM API.
- Done when: security module runs against a real LLM-backed demo agent and produces a pass/fail report.

## Phase 2 — Evaluation + frontend
- AI: LLM evaluation — deterministic assertions first, LLM-as-judge where needed, false-positive control (legitimate-request guard cases).
- Build: answer-quality module; Next.js + Tailwind dashboard for runs, cases and reports.
- Done when: dashboard shows a full run with evidence per case.

## Phase 3 — RAG + CI/CD
- AI: RAG basics — embeddings, retrieval, grounding checks, abstention ("I don't know") scoring.
- Build: RAG/document module; GitHub Actions pipeline for the harness itself; harness usable as a CI gate for a target agent.
- Done when: a pull request that breaks an agent rule fails the build.

## Phase 4 — Agents + cloud + telemetry
- AI: agent frameworks — build a small tool-using agent as a test target; task-completion/trajectory module; cost/speed budgets.
- Build: deploy on Azure AKS with Terraform + Helm; OpenTelemetry + Prometheus metrics (run latency, token cost).
- Done when: the harness is live on a URL, demoable in 10 minutes to PALO IT.

## Rules
- Learn by building with proper examples — no theory-only study blocks.
- Small v1 first (security module, 30–50 cases), demo early, iterate. Each phase stands alone if a project lands.
- Only finished, demonstrable work goes on the resume. No claiming skills before they are built.
- Job applications continue in parallel; salary floor S$8,650/month and S Pass/Employment Pass sponsorship need unchanged.
- Weekly check-in: Sundays ~19:35 Asia/Singapore.

## Open items
- Daily build time: 8–10 hours/day on the bench (confirmed 14 Dec 2026); roadmap compresses to about 4 weeks.
- OpenAI/Anthropic API key: does he have one, or walkthrough needed? Key stays in environment variables, never in chat or code.
- Backend choice NestJS recommended; Spring Boot alternative if he prefers Java.
