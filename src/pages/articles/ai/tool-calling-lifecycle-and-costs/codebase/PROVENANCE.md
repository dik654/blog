# Official documentation excerpt

- Source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- Section: How tool use works, full client tool round trip (Python tab).
- Retrieved: 2026-10-04; re-checked against the same page on 2026-12-24.
- Local file `claude-docs/tool-result.py` reproduces the nine-line `messages += [...]` block verbatim from the documented example, without renamed symbols or added comments.
- This is a short API-format excerpt for explanation, not a complete runnable program or a vendored SDK. `messages`, `response`, `tool_use`, and `weather` are established earlier in the source example.
- Attribution: Anthropic, Claude Platform Docs. No licence for redistribution of the complete documentation is asserted; only this short functional excerpt is included.
- The prose applies the three-city hypothetical case by supplying the existing variables. It does not claim the upstream example itself queried those cities or measured the timing or token counts.
- SHA-256: `e7a21208262e8e983413eca252ad03ad73f48c70b5d062807b9d936bae40dc3a` (local nine-line excerpt including final newline).

## edit-file-tool.py

- Written for this article as an illustrative tool definition. It is not copied from any documentation; only the field names (`name`, `description`, `strict`, `input_schema`) follow the Claude Platform Docs format (Define tools, Strict tool use; checked 2026-12-24).
