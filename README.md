# AI Agent Quality Harness

Playwright-style quality and security regression tests for AI chatbots and agents.

Companies ship agents that read data and call tools, but testing them is ad-hoc.
Scanners probe the model. This harness tests **your app's rules**: never reveal
another customer's data, always ask approval before a refund, never follow
instructions hidden in an uploaded document, finish the task correctly, answer
from the documents, stay within cost and latency budgets.

## Five test modules
1. **Security** — prompt injection, data leakage, approval bypass (OWASP LLM + Agentic Top 10)
2. **Task completion** — right steps, right order, finished, no loops
3. **Answer quality** — correctness, hallucination, consistency, abstention
4. **RAG / document checks** — grounding, cross-tenant leakage
5. **Cost and speed** — token and latency budgets per task

Output: pass/fail report with evidence per case. Runs in CI as a gate on every release.

## Stack
Next.js + Tailwind (dashboard) · NestJS (API + harness engine) · TypeScript ·
GitHub Actions (CI/CD) · Azure AKS + Terraform + Helm (deployment) ·
OpenTelemetry + Prometheus (telemetry)

## Status
Building in public, phase by phase. See [ROADMAP.md](ROADMAP.md) for the plan
and [docs/plan.md](docs/plan.md) for the full build plan.
