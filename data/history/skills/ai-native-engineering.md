# AI-Native Engineering — Skills Profile

**Category:** Contemporary / Emerging / Active Practice
**Last Updated:** 2026-05-05

---

## Role Category Framing

The industry hasn't settled on a single term yet, but the patterns are clear. The role that's emerging sits at the intersection of senior engineering, product instinct, and AI orchestration. A few terms in active use:

| Term | Who uses it | Strengths |
|------|-------------|-----------|
| **AI Engineer** | Most companies, job boards | Broad recognition, searchable |
| **Agentic Systems Engineer** | AI-forward startups, Anthropic ecosystem | Precise — implies multi-agent, autonomous pipelines |
| **Applied AI Engineer** | Enterprise / consulting | Practical, outcome-oriented framing |
| **AI-Native Engineer** | Tech media, practitioners | Signals default workflow, not a specialty |
| **Compound AI Systems** | Berkeley BAIR Lab research framing | Academic/rigorous, growing traction |
| **Vibe Coder** | Twitter/X, Andrej Karpathy | Casual, intentional about outcome over implementation — not a job title |

**My take:** The role most accurately described is **Agentic Engineering** for the technical discipline — designing, orchestrating, and deploying systems where AI agents are first-class actors, not just autocomplete tools. For leadership framing: **AI-Native Engineering Leader** — someone who applies AI-native tooling and agentic architectures across the full engineering org as a force multiplier.

The "Outcome Engineering" concept the user referenced captures the underlying philosophy well: **the unit of work shifts from lines of code to specified outcomes**, and the practitioner's skill is in decomposing those outcomes into agent-executable tasks, evaluating results, and iterating at machine speed. It's not a widely used title yet but the concept is the right one — expect "Outcome-Driven Engineering" or similar framing to emerge in leadership job descriptions by 2026–2027.

---

## AI Tools — Active Proficiency

### Claude Code (Anthropic)
- **What it is:** Agentic CLI for software engineering — Claude in the terminal with full filesystem, shell, and tool access
- **Usage:** Primary AI pair programmer and agentic task executor for software projects
- **Depth:** Daily driver; using agentic loops, multi-file edits, subagent delegation, MCP server integrations, custom slash commands, hooks, and Claude's extended thinking mode
- **Skill signals:** Understand how to write effective prompts for code-gen at scale, how to use parallel agents for independent tasks, how to manage context windows for large codebases, and how to evaluate AI-generated code critically
- **Plugins/extensions:** Familiar with superpowers plugin ecosystem, custom skill authoring

### GitHub Copilot (Microsoft / OpenAI)
- **What it is:** AI pair programmer embedded in VS Code, JetBrains, and other IDEs
- **Usage:** Inline code completion, Copilot Chat for code explanation and refactoring, workspace-aware multi-file suggestions
- **Depth:** Used across multiple engineering roles; understand its strengths (boilerplate, test generation, refactoring) and limitations (context window, hallucination risk in unfamiliar domains)
- **Skill signals:** Knows when Copilot is trustworthy vs. when to verify; uses it to accelerate not to replace judgment

### ChatGPT / OpenAI
- **What it is:** General-purpose LLM interface; GPT-4o as primary model
- **Usage:** Architecture brainstorming, documentation drafting, debugging complex issues, prompt engineering experimentation, exploring unfamiliar domains quickly
- **API experience:** OpenAI API usage for building AI-powered features; GPT function calling / tool use; structured outputs
- **Depth:** Power user of ChatGPT interface; developer-level familiarity with OpenAI API (completions, embeddings, function calling, fine-tuning concepts)
- **Skill signals:** Prompt engineering, system prompt design, multi-turn conversation structuring for reasoning tasks

### Warp (AI Terminal)
- **What it is:** AI-native terminal replacing traditional shell UX — natural language commands, AI-generated completions, command history AI, collaborative notebooks
- **Usage:** Primary terminal; uses natural language command generation for complex shell operations, Warp Drive for reusable command workflows, AI explanations for unfamiliar commands
- **Depth:** Daily driver; appreciates the AI-native terminal paradigm shift — commands become queries, shell mastery becomes less of a gatekeeping skill
- **Skill signals:** Understands how AI-native tooling reshapes the developer workflow at the OS level

### Agentic AI Systems (Design & Architecture)
- **What it is:** Designing and deploying systems where LLM-powered agents act autonomously or semi-autonomously to complete multi-step tasks
- **Frameworks & patterns:**
  - **Claude Agents SDK / Claude Code** — multi-agent orchestration, subagent delegation, tool use
  - **Multi-agent parallelism** — spinning parallel agents for independent workstreams, aggregating results
  - **Agent loops** — plan → execute → evaluate → iterate patterns
  - **Tool use / function calling** — giving agents structured access to APIs, filesystems, databases
  - **MCP (Model Context Protocol)** — Anthropic's open standard for giving models structured context and tool access; experience integrating MCP servers into agentic workflows
  - **RAG (Retrieval-Augmented Generation)** — vector databases + LLM for domain-specific knowledge retrieval
  - **Prompt caching** — reducing token costs on repeated context (Anthropic / OpenAI)
- **Skill signals:** Can architect an agentic system end-to-end — from tool design to agent orchestration to evaluation to cost management

### Additional AI Tooling Exposure
- **Cursor** — AI-native code editor (VS Code fork); AI chat with codebase context, inline edit suggestions
- **Perplexity** — AI-native search for technical research and quick domain exploration
- **v0 (Vercel)** — AI UI generation from natural language prompts (React/Tailwind output)
- **Midjourney / DALL-E** — AI image generation for mockups, design ideation, asset creation
- **Whisper / Transcription AI** — audio/video transcription tooling familiarity

---

## Agentic Engineering — Principles & Practice

### Core Competency: Outcome Specification
The practitioner's primary skill in an AI-native workflow is **decomposing a desired outcome into agent-executable tasks** with enough precision that the agent can succeed without constant hand-holding. This requires:
- Clear success criteria definition before execution
- Knowing what context an agent needs vs. what it can infer
- Designing checkpoints for human review in long-running agentic tasks
- Evaluating AI output critically — catching hallucinations, subtle bugs, and over-engineered solutions

### Core Competency: Context Engineering
Managing what goes into the model's context window is as important as the prompt itself:
- Token budgeting for large codebases
- Structured context injection (CLAUDE.md, system prompts, MCP)
- Iterative context refinement across multi-turn sessions
- Knowing when to start fresh vs. extend a session

### Core Competency: Multi-Agent Architecture
Designing systems where multiple agents collaborate:
- Task decomposition into independent workstreams
- Agent specialization (one agent researches, one implements, one reviews)
- Result aggregation and conflict resolution
- Background vs. foreground agent execution
- Subagent isolation and worktree patterns

### Core Competency: AI-Native Team Leadership
Leading engineering teams in an AI-native environment:
- Establishing AI tooling standards and approved workflows
- Training engineers to use AI as a multiplier, not a crutch
- Evaluating AI-generated code in code review
- Measuring team velocity in AI-augmented vs. traditional modes
- Managing the risk surface of AI-generated code (security, correctness, maintainability)
- Defining what "done" means when AI is doing the heavy lifting

---

## Positioning for Resumes

### For AI Engineering / Agentic Systems Roles
> "Hands-on practitioner in agentic AI engineering — designing multi-agent systems using Claude Code, Claude Agents SDK, and MCP integrations for autonomous software delivery. Daily user of AI-native tooling (Claude Code, Copilot, Warp, ChatGPT) across the full engineering lifecycle."

### For Engineering Leadership Roles (AI-augmented teams)
> "Engineering leader with deep experience driving AI-native tooling adoption across cross-functional teams. Established AI engineering workflows, toolchain standards, and outcome-specification practices that dramatically compress design-to-delivery cycles."

### For CTO / Director Roles at AI-Forward Companies
> "AI-native engineering executive who leads from the terminal — using Claude Code, GitHub Copilot, and agentic orchestration patterns daily. Brings both the architectural depth to design compound AI systems and the organizational experience to build teams that ship at AI-augmented velocity."

---

## Skills Tags (for resume filtering)
`Claude Code` `GitHub Copilot` `ChatGPT` `OpenAI API` `Warp` `Agentic AI` `LLM Engineering` `Prompt Engineering` `Context Engineering` `Multi-Agent Systems` `MCP (Model Context Protocol)` `RAG` `AI-Native Development` `Tool Use / Function Calling` `AI Engineering Leadership` `Compound AI Systems`
