# Reference and reconstruction

Reference: https://vectorless.store, captured 3 December 2026.

The owner requested an exact public frontend reconstruction. Evidence includes
browser screenshots, public DOM, linked styles and font files, and browser-served
JavaScript. The implementation retains these delivered frontend artifacts and
provides a separate static hosting and navigation layer; it does not claim to
recover private server or original React source code.

Methods consulted:

- REA: https://github.com/morluto/rea and the local checkout at `C:\Users\uleje\rea`.
- Website inspection workflow: https://github.com/huaweiouba/agent-skills/blob/main/skills/clone-website/SKILL.md
- Community discussion: https://www.reddit.com/r/ClaudeAI/comments/1x0pg41/how_does_one_reverse_engineer_software/
- Screenshot comparison discussion: https://www.reddit.com/r/QualityAssurance/comments/1ib8adp/playwright_has_native_visual_comparisons_feature/

Local investigation artifacts are kept separately under
`C:\Users\uleje\output\vectorless-website-reference` so screenshots and browser
inspection files do not inflate the website deployment.

## REA execution

The existing source checkout was found at `C:\Users\uleje\rea` (6.8.0 source; no compiled runtime). An npm CLI invocation reported `rea@6.7.0`. Its `analyze-web-bundle` command was run against a separate, public-reference Chromium target through loopback CDP. The command exceeded a 150-second deadline and yielded no completed analysis result. It is not counted as successful verification. Playwright DOM, network and interaction capture supplied the completed frontend evidence. No native decompiler or client-wide MCP reconfiguration was installed.
