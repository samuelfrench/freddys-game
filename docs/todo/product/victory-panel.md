---
title: "Show results after defeating Storm Shogun"
status: next
area: product
due: null
updated: 2026-12-01
owner: agent
brief: "Local desktop and mobile checks passed. Verify the panel on the deployed Fly revision."
refs: []
test: null
---

## Original checklist

- [ ] Add a short victory/retry results panel after defeating Storm Shogun.

## December 1 implementation

The victory dialog freezes the finished round, shows the score and focuses the checkpoint retry. The second action restarts at Moonlit Castle. Local desktop Playwright verified both buttons and the full real-input campaign. Local 390 × 844 Chrome verified touch retry, restored boss health and zero console errors. The Fly release and exact served bundle remain the final check.
