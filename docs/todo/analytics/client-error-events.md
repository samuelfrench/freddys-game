---
title: "Emit browser error events for Traffic Report"
status: scheduled
area: analytics
due: 2026-12-04
updated: 2026-12-01
owner: agent
brief: "Read the existing Traffic Report once it includes the first full post-release day."
refs: []
test: null
---

## Original checklist

- [ ] Emit GA4 events named `JS Error` and `Unhandled Rejection` with event category `Error` on `freddys-game.fly.dev` (property `freddys-game`, GA4 property `551671984`). Register an event-scoped custom dimension `event_category` if the Data API rejects `customEvent:event_category`. The 2026-10-26 21:08 CT traffic-report collect stored this property's 7-day `clientErrors` series as `error` (GA4 report failed (InvalidArgument); other reports remain available.). That is not a measured zero. Coffee Explorer is the working reference from that same collect: status `available`, 14 rows, host `mycoffeeexplorer.com`. Done when a later collect shows `errorDaily.status` `available` for this property. A complete empty series counts as a measured zero. `InvalidArgument` stays a gap. Do not copy Coffee route recovery, 404s, or per-day error labels. No application code was changed when this note was added. <!-- client-error-events-20261026 -->

## December 1 implementation

The game sends the two existing Traffic Report event names with the fixed category `Error`. It sends no exception text, stack, URL or rejection value. Browser QA intercepted analytics requests and checked the actual data-layer entries. Coffee’s November 23–29 report returned these exact two event names across 14 rows. Freddy’s same-window baseline returned `available` with zero rows before capture shipped. The portable daily collector queries by host and these two event names, so there is no custom-dimension change here.

Read Freddy’s `.ga4.clientErrors.windows["7d"].errorDaily` in the existing Traffic Report snapshot once the dates cover the first full post-release day. Record source status, date range, and event rows. An empty complete series means no events were recorded for the covered dates.

Fly v12 deployed `8357544` on December 1. Live desktop and mobile browsers each queued the two expected event names with only `event_category: 'Error'`. Analytics calls were intercepted for these tests. Use the December 4 daily report or the next ordinary run covering December 2 for provider-side measurement.
