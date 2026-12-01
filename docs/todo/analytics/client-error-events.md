---
title: "Emit browser error events for Traffic Report"
status: now
area: analytics
due: null
updated: 2026-12-01
owner: agent
brief: "Instrument the two event types and verify the first full post-release period."
refs: []
test: null
---

## Original checklist

- [ ] Emit GA4 events named `JS Error` and `Unhandled Rejection` with event category `Error` on `freddys-game.fly.dev` (property `freddys-game`, GA4 property `551671984`). Register an event-scoped custom dimension `event_category` if the Data API rejects `customEvent:event_category`. The 2026-10-26 21:08 CT traffic-report collect stored this property's 7-day `clientErrors` series as `error` (GA4 report failed (InvalidArgument); other reports remain available.). That is not a measured zero. Coffee Explorer is the working reference from that same collect: status `available`, 14 rows, host `mycoffeeexplorer.com`. Done when a later collect shows `errorDaily.status` `available` for this property. A complete empty series counts as a measured zero. `InvalidArgument` stays a gap. Do not copy Coffee route recovery, 404s, or per-day error labels. No application code was changed when this note was added. <!-- client-error-events-20261026 -->
