# Skills Index (Compressed)

Use `Skill("name")` to load full context.

## promptfoo

Test-Driven Development for AI prompts and agents. Evaluate prompts using Claude Code as the harness.

**Triggers:** comparing different prompt variations
**Tools:** `promptfoo_add_test`, `promptfoo_get_results_summary`, `promptfoo_init_eval`, `promptfoo_list_evals`, `promptfoo_run_eval`, `promptfoo_view_results`
**Full docs:** `Skill("promptfoo")`

---

## claude-bundle

Bundle CLAUDE.md and all @imports into a single gist. Use when user mentions: bundle, share CLAUDE.md, export settings, gist my config, share my claude config. Creates a combined markdown file resolving all @filepath imports recursively.

**Triggers:** See full SKILL.md
**Tools:** `claude_bundle_bundle_claude_md`, `claude_bundle_create_claude_gist`, `claude_bundle_list_claude_imports`
**Full docs:** `Skill("claude-bundle")`

---

## deepwiki

Use this skill when investigating open-source GitHub repositories, libraries, or frameworks. Activate when user asks about how a library works, its architecture, API patterns, or best practices. Triggered by questions like

**Triggers:** See full SKILL.md
**Tools:** `deepwiki_ask_question`, `deepwiki_read_wiki_contents`, `deepwiki_read_wiki_structure`
**Full docs:** `Skill("deepwiki")`

---

## gemini-research

Leverage Gemini Pro

**Triggers:** - search for..., search the web for..., look up...
**Tools:** `gemini_analyze_code`, `gemini_ask`, `gemini_extract`, `gemini_get_news`, `gemini_lookup`, `gemini_research`, `gemini_summarize`, `gemini_think`, `gemini_web_search`
**Full docs:** `Skill("gemini-research")`

---

## mcp-spy

Debug and inspect MCP protocol traffic. Use when developing MCP tools, debugging tool calls, or analyzing latency.

**Triggers:** See full SKILL.md
**Tools:** `mcp_spy_clear_traffic`, `mcp_spy_export_traffic`, `mcp_spy_find_failed_requests`, `mcp_spy_get_latency_stats`, `mcp_spy_get_message`, `mcp_spy_get_replay_request`, `mcp_spy_get_request_pair`, `mcp_spy_get_server_summary`, `mcp_spy_get_traffic`, `mcp_spy_load_traffic`, `mcp_spy_record_request`, `mcp_spy_record_response`
**Full docs:** `Skill("mcp-spy")`

---

## long-agent

Tools for long-running AI coding agents that work across multiple context windows. Initialize projects with feature tracking, progress logs, and clean handoff protocols.

**Triggers:** use for:, multi-session coding projects, building complete applications, projects requiring many features, autonomous agent workflows, trigger phrases:, "track progress", "feature list"
**Tools:** `long_agent_add_feature`, `long_agent_commit_progress`, `long_agent_expand_feature`, `long_agent_get_bearings`, `long_agent_get_features`, `long_agent_get_next_feature`, `long_agent_init_project`, `long_agent_mark_feature`, `long_agent_read_progress`, `long_agent_run_init`, `long_agent_session_summary`, `long_agent_update_progress`
**Full docs:** `Skill("long-agent")`

---

## memory

CRITICAL: Always use this skill when user mentions ANY of: remember, recall, memory, forget, save, store, note, learn, know, knew, context, previous, history, insight, preference, decision, capture, record, log, track. Also use when user states facts about themselves like

**Triggers:** See full SKILL.md
**Tools:** `memory_build_context`, `memory_list`, `memory_read`, `memory_search`, `memory_status`, `memory_sync`, `memory_write`
**Full docs:** `Skill("memory")`

---

## council

Ask multiple AI agents (Claude Opus, Codex GPT-5.1, Gemini 2.5 Pro) the same question in parallel and compare their responses. Use for diverse perspectives, validating answers by consensus, debate mode, devil

**Triggers:** use council for:, trigger phrases:, "cross-check with other models"
**Tools:** `council_ask`, `council_compare`, `council_consensus`, `council_debate`, `council_devils_advocate`, `council_list_agents`, `council_list_role_presets`, `council_query_single`
**Full docs:** `Skill("council")`

---

## brainstorm

Multi-agent creative ideation tool. Generate, refine, and synthesize ideas using SCAMPER, Six Thinking Hats, Mind Mapping, and other brainstorming methodologies across Claude, Codex, and Gemini.

**Triggers:** use brainstorm for:, trigger phrases:, "scamper this", "six hats analysis", "divergent thinking", "mind map this"
**Tools:** `brainstorm_cross_pollinate`, `brainstorm_expand`, `brainstorm_generate`, `brainstorm_list_modes`, `brainstorm_quick`, `brainstorm_synthesize`
**Full docs:** `Skill("brainstorm")`

---

## diagram

Use this skill whenever a

**Triggers:** See full SKILL.md
**Tools:** See full SKILL.md
**Full docs:** `Skill("diagram")`

---

## code-spider

Parallel AI agents crawl through the codebase like spiders, analyzing sections for improvements, bugs, security issues, performance problems, and architecture concerns.

**Triggers:** trigger phrases:, use when:, need to identify technical debt, don't use when:
**Tools:** `code_spider_analyze_section`, `code_spider_crawl`, `code_spider_deep_scan`, `code_spider_list_modes`, `code_spider_quick_scan`, `code_spider_security_scan`, `code_spider_synthesize`
**Full docs:** `Skill("code-spider")`

---

## investigate

Deep codebase investigation to understand issues before fixing them. Crawls project for keywords/concepts, analyzes relevant code, traces execution paths, and builds understanding of root causes.

**Triggers:** use investigate for:, understanding a bug before fixing it, finding root causes, not just symptoms, tracing how data flows through code, generating hypotheses about issues, complex bugs that span multiple files, trigger phrases:, "investigate this issue..."
**Tools:** `investigate`, `investigate_deep`, `investigate_hypothesis`, `investigate_quick`, `investigate_trace`
**Full docs:** `Skill("investigate")`

---

## wezterm

Generate, manage, and optimize WezTerm terminal configurations. Create keybindings, layouts, themes, SSH domains, and get optimization tips. Use when configuring WezTerm, adding features, or troubleshooting.

**Triggers:** adding keybindings, layouts, or themes, setting up ssh domains for remote work, optimizing wezterm performance
**Tools:** `dynamic_theme`, `performance_webgpu`, `status_bar`, `ubuntu`, `wezterm_generate_config`, `wezterm_generate_keybindings`, `wezterm_generate_ssh_domain`, `wezterm_get_help`, `wezterm_get_layout`, `wezterm_get_optimization_tips`, `wezterm_get_snippet`, `wezterm_list_color_schemes`, `wezterm_list_layouts`, `wezterm_list_snippets`, `wezterm_read_config`
**Full docs:** `Skill("wezterm")`

---

## deep-research

Comprehensive multi-source research with iterative exploration. Expands topics into multiple search angles, runs parallel searches, synthesizes findings with multi-agent analysis, identifies knowledge gaps, and produces structured research reports.

**Triggers:** - deep dive into..., comprehensive research on..., use deep research for:, producing structured research reports, quick factual lookups, single-question research, news updates, simple web searches
**Tools:** `deep_research_compare_topics`, `deep_research_deep_research`, `deep_research_explore_subtopic`, `deep_research_gather_expert_opinions`, `deep_research_generate_report`, `deep_research_quick_research`, `deep_research_research_timeline`
**Full docs:** `Skill("deep-research")`

---

## worktree

Manage git worktrees using the wt CLI. Create, switch, merge, and remove worktrees for parallel development. Use when working on multiple branches simultaneously, reviewing PRs, or isolating feature work.

**Triggers:** checking out a pr for review, merging feature work back to main, cleaning up old worktrees
**Tools:** `worktree_create`, `worktree_extract`, `worktree_help`, `worktree_list`, `worktree_merge`, `worktree_open`, `worktree_pr`, `worktree_purge`, `worktree_remove`, `worktree_setup`
**Full docs:** `Skill("worktree")`

---

## stuck

Maximum effort problem-solving when you

**Triggers:** use stuck for:, error messages you can't figure out, bugs that have you going in circles, architecture decisions you can't make, integration problems with libraries, performance issues with no clear cause, "it should work but doesn't" scenarios, trigger phrases:
**Tools:** `stuck_code_unstuck`, `stuck_library_unstuck`, `stuck_quick_unstuck`, `stuck_unstuck`
**Full docs:** `Skill("stuck")`

---

## tool-creator

Guide for creating new cm tools and skills. Use when user wants to create a tool, add a new capability, extend cm, or asks how to create tools/skills.

**Triggers:** keyword1, keyword2, phrase trigger, action words, create a new tool or skill, add new capability to cm, understand how tools/skills work, extend cm functionality
**Tools:** `namespace_tool_name`, `weather_get_forecast`
**Full docs:** `Skill("tool-creator")`

---

## deep-review

Multi-persona code review using AI council. Get expert perspectives from Fowler, Carmack, Linus, Beck, and 15+ other legendary developers. Combines multiple AI agents with expert reviewer personas for comprehensive, multi-perspective code reviews.

**Triggers:** use deep review for:, trigger phrases:, "get expert opinions on this code"
**Tools:** `deep_review_deep_review`, `deep_review_focused_review`, `deep_review_list_reviewers`, `deep_review_quick_review`, `deep_review_review_council`, `deep_review_suggest_reviewers`
**Full docs:** `Skill("deep-review")`

---

## gemini-image

Analyze images using Gemini Pro

**Triggers:** use this skill for:, extracting text (ocr) from images, comparing two images, answering questions about image content, trigger phrases:
**Tools:** `gemini_image_analyze_image`, `gemini_image_ask_about_image`, `gemini_image_compare_images`, `gemini_image_extract_text`, `gemini_image_identify_elements`
**Full docs:** `Skill("gemini-image")`

---

## deep-think

Comprehensive multi-agent reasoning and problem-solving. Breaks problems into multiple reasoning frameworks (first principles, analogical, systematic, creative, critical), queries multiple AI agents in parallel, synthesizes insights, challenges assumptions, and produces well-reasoned conclusions.

**Triggers:** - think deeply about..., reason through..., use deep think for:, problems with no obvious answer, understanding consequences of actions, use simpler tools for:, code-specific analysis (gemini-think), simple yes/no decisions
**Tools:** `deep_think_build_mental_model`, `deep_think_challenge_idea`, `deep_think_deep_think`, `deep_think_evaluate_options`, `deep_think_explore_consequences`, `deep_think_identify_assumptions`, `deep_think_list_frameworks`, `deep_think_quick_think`
**Full docs:** `Skill("deep-think")`

---

## lessons-learned

Capture conversation insights into CLAUDE.md with conflict detection. Use when: wrapping up work, discovered something important, want to save learnings, update instructions,

**Triggers:** end of significant work session, discovered important pattern or pitfall, fixed a tricky bug worth documenting
**Tools:** `lessons_learned_audit_lessons`, `lessons_learned_capture_lessons`, `lessons_learned_cleanup_lessons`, `lessons_learned_read_claude_md`, `lessons_learned_smart_capture`, `lessons_learned_update_section`
**Full docs:** `Skill("lessons-learned")`

---

## github

Manage GitHub issues using gh CLI - create, list, view, update, close, and assign issues. Use when working with GitHub issues, bug tracking, or project management tasks.

**Triggers:** See full SKILL.md
**Tools:** See full SKILL.md
**Full docs:** `Skill("github")`

---

## chrome-devtools

Control and inspect Chrome browser using Chrome DevTools Protocol - navigate pages, debug network requests, analyze performance, take screenshots, interact with elements, and automate browser tasks.

**Triggers:** wants to test page performance, wants to inspect or analyze web pages
**Tools:** `chrome_click`, `chrome_close_page`, `chrome_console_messages`, `chrome_drag`, `chrome_emulate`, `chrome_evaluate`, `chrome_fill`, `chrome_fill_form`, `chrome_get_console_message`, `chrome_get_network_request`, `chrome_handle_dialog`, `chrome_hover`, `chrome_list_pages`, `chrome_navigate`, `chrome_network_requests`, `chrome_new_page`, `chrome_performance_analyze`, `chrome_performance_start`, `chrome_performance_stop`, `chrome_press_key`, `chrome_resize`, `chrome_screenshot`, `chrome_select_page`, `chrome_snapshot`, `chrome_upload_file`, `chrome_wait_for`, `iphone`
**Full docs:** `Skill("chrome-devtools")`

---

## beads

Agent memory via dependency-aware issue tracking. Use when tracking tasks across sessions, managing work dependencies, finding ready work, or needing persistent task state. Replaces markdown TODOs with structured, git-backed tracking.

**Triggers:** epic planning?
**Tools:** `beads_add`, `beads_close`, `beads_dep_add`, `beads_list`, `beads_ready`, `beads_update`
**Full docs:** `Skill("beads")`

---

## review

Centralizes persona-driven code reviews (Fowler, Torvalds, Carmack, React core, etc.) so Claude can pick or combine expert viewpoints when the user asks for a code review or perspective-specific critique.

**Triggers:** See full SKILL.md
**Tools:** See full SKILL.md
**Full docs:** `Skill("review")`

---

## gh-workflow

Monitor and debug GitHub Actions workflows. Check latest CI status, watch running workflows, analyze failures, and get actionable fix suggestions. Use when CI fails, checking build status, or debugging workflow issues.

**Triggers:** - check ci, ci status, did ci pass, checking if ci passed or failed, watching a workflow run in progress, you need to re-run failed jobs
**Tools:** `gh_workflow_analyze_failure`, `gh_workflow_get_failed_logs`, `gh_workflow_get_latest_run`, `gh_workflow_get_run`, `gh_workflow_list_runs`, `gh_workflow_quick_status`, `gh_workflow_rerun`, `gh_workflow_watch_run`
**Full docs:** `Skill("gh-workflow")`

---

## tmux

Programmatic control of tmux sessions for parallel task observation. Create, manage, and orchestrate multiple terminal sessions. Use when running tasks in parallel, monitoring long-running processes, or managing interactive CLIs.

**Triggers:** monitoring long-running processes, visual observation of parallel work
**Tools:** `debug`, `tmux_attach_session`, `tmux_capture_output`, `tmux_create_session`, `tmux_create_window`, `tmux_get_info`, `tmux_kill_all_sessions`, `tmux_kill_session`, `tmux_list_panes`, `tmux_list_sessions`, `tmux_run_and_wait`, `tmux_send_control_key`, `tmux_send_keys`, `tmux_split_pane`, `tmux_wait_for_text`
**Full docs:** `Skill("tmux")`

---

## repo-prompt

Pack repository code into LLM-optimized XML/Markdown format with smart budget allocation, relevance scoring, dependency expansion, and compression. A complete context engineering toolkit.

**Triggers:** See full SKILL.md
**Tools:** `repo_prompt_analyze_repo`, `repo_prompt_compress_content`, `repo_prompt_expand_dependencies`, `repo_prompt_generate_codemap`, `repo_prompt_get_provider_preset`, `repo_prompt_pack_repo`, `repo_prompt_score_files`, `repo_prompt_smart_pack`
**Full docs:** `Skill("repo-prompt")`

---

## frontend-design

Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics.

**Triggers:** See full SKILL.md
**Tools:** See full SKILL.md
**Full docs:** `Skill("frontend-design")`

---

## ts-testing

Design, implement, and maintain high‑value TypeScript test suites using popular JS/TS testing libraries. Use this skill whenever the user is adding tests, debugging failing tests, or refactoring code that should be covered by tests.

**Triggers:** See full SKILL.md
**Tools:** See full SKILL.md
**Full docs:** `Skill("ts-testing")`

---

## article

Generate high-quality technical articles using Claude Opus with automatic code verification and research-backed corrections. Creates declarative, technically precise content following egghead

**Triggers:** use article for:, trigger phrases:, "write about [topic] in egghead style", "article on [topic]"
**Tools:** `article_generate`, `article_get_style_guide`, `article_list_styles`, `article_revise`, `article_verify`
**Full docs:** `Skill("article")`

---

## design-system

Iteratively build design systems with progressive layers (Foundation → Primitives → Components → Patterns → Pages). Track design decisions, generate CSS/Tailwind output, and preview visually.

**Triggers:** use this skill when user mentions:
**Tools:** `button`, `design_system_add_component`, `design_system_define_colors`, `design_system_define_foundation_tokens`, `design_system_define_spacing`, `design_system_define_typography`, `design_system_finalize_layer`, `design_system_generate_output`, `design_system_generate_preview`, `design_system_get_design_status`, `design_system_get_iterations`, `design_system_init_design_system`, `design_system_update_design_progress`, `design_system_validate_tokens`
**Full docs:** `Skill("design-system")`

---

## gemini-think

Deep project analysis and reasoning using Gemini Pro

**Triggers:** - analyze this code, analyze these files, research
**Tools:** `gemini_analyze_project`, `gemini_evaluate_options`, `gemini_plan_implementation`, `gemini_reason_through`, `gemini_review_code`, `gemini_think`, `gemini_trace_flow`
**Full docs:** `Skill("gemini-think")`

