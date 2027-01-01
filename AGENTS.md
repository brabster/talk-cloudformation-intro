# Agent bootstrap

- If `.agent-system/agent-knowledge` is not initialized, run `git submodule update --init -- .agent-system/agent-knowledge`; stop and report if that fails.
- Before reading the shared wiki, compare the commit recorded in the consumer's `HEAD` with the submodule checkout, and check for local wiki edits. If they differ, report it and read the recorded version from Git without changing the checkout. Do not treat an unrecorded checkout as an approved trial.
- At the start of new work, prefer an up-to-date `main` pin unless this consumer branch is running an approved trial. Check GitHub only if authorized; otherwise use the cached upstream `main` and report that freshness is unverified. When local policy and task scope permit, record a verified `main` fast-forward on the consumer branch before using it. Include it in normal review rather than requiring a separate pin-update PR. If an update is blocked, report it and use the recorded pin.
- At session start, read `index.md`, `README.md`, `steering/agent-bootstrap-rules.md`, and `steering/session-workflow.md` under `.agent-system/agent-knowledge/wiki/`.
- Then read `.agent-system/local/wiki/index.md` if it exists. Local knowledge and policy take precedence over shared guidance.

# Deck

- `index.html` is the editable, dependency-free HTML5 deck. Open it directly in a browser; no install, build, or server is required. Keep runtime assets local.
- GitHub Pages must use **GitHub Actions** as its source. The Pages workflow publishes the deck and local assets on pushes to `master`; after changing the source, run the workflow manually on `master` if needed.
- Read `.agent-system/agent-knowledge/wiki/steering/html-native-decks.md` for deck work.
- Preserve the original talk's order, examples, links, and attribution. The Markdown in `slides/` is retained as historical source, not loaded at runtime. Historical AWS claims and screenshots are not current documentation; label factual updates explicitly.
- Use one named `section.slide` with a stable ID per slide. Notes are self-guided paragraphs in `.captions`, revealed manually as `.fragment` elements.
- Verify previous/next buttons, arrows, Page Up/Down, Space (Shift+Space for back), Home/End, reverse fragments, scrolling, and direct slide hashes. Shortcuts must not override links, controls, or editable content.
- Check direct-file offline use, wide/narrow/short viewports, slide overflow, keyboard focus, reduced motion, console errors, JavaScript-disabled reading, and print preview (all slides and captions, no controls).
- There is no existing automated build or test suite. Do not add runtime dependencies to render Markdown or highlight code.
