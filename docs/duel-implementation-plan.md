# OpenKrillion two-player duel implementation plan

**MVP estimate: 3–5 developer days.** Build a private, invite-link duel on the existing Cloudflare Worker and D1. Two players use separate browsers, play the same seven questions on a shared clock, and see a winner or draw at the end. Use short polling for room updates and reuse the current answer matcher, rarity tiers, and dive visuals. [Current game server](../src/worker.mjs) · [D1 transactions](https://developers.cloudflare.com/d1/worker-api/d1-database/#batch)

## 1. Create and join a private room · ½–1 day

- Add a **Duel** entry point with **Create room**, **Copy invite link**, and **Ready**. Open the invite directly into the lobby.
- Store rooms, player seats, and submissions in separate D1 tables. Reuse the existing browser cookie to recognize each player and restore their seat on refresh.
- Claim the guest seat atomically. Once claimed, both seats are tied to their browser identities. Pin the question bank and answer lists at room creation so both players get the same content across refreshes and daily rollover.

**Verify** two cookie sessions can join and ready up, refresh restores the correct seat, and simultaneous guest joins fill only one seat.

## 2. Run the match on one server clock · 1–1½ days

- Add duel endpoints for creating, joining, readying, fetching room state, and submitting an answer. Persist the current round, phase, opening time, and deadline. Return server time so both browsers can display the countdown locally.
- Start each round with the existing three-second preview and a shared 25-second window. A valid submission locks the player in. A rejected answer can be retried while the window is open. Reveal both answers when both players lock in or the deadline passes. A missed round scores zero.
- Advance after a short reveal interval so a disconnected player can’t stall the match. On reconnect, return the current round and completed reveals. Enforce one scored submission per player per round and apply the same server deadline to both players.

**Verify** simultaneous answers, duplicate requests, stale round submissions, timeouts, and reconnects. Inspect the room response to confirm it exposes only submission status before reveal. [Shared timing and scoring constants](../public/rules.mjs)

## 3. Connect the duel UI · 1–1½ days

- Reuse the question card, input, timer, and descent animation. Add a waiting-for-opponent state, a two-player round reveal, and a final scorecard with **Win**, **Loss**, or **Draw**.
- Poll room state roughly once per second during active play. Render the timer from the server timestamps between polls. Give the room its own browser resume state and keep duel scores outside the daily logbook and statistics.
- Use the host’s question bank for the whole match. The existing Simplified Chinese sample can serve as the first Chinese duel bank.

**Verify** two browsers complete all seven rounds, agree on the result, and can reload during a round or reveal. Include a mobile-sized browser using Chinese input composition.

## 4. Run release checks · ½–1 day

Run `npm test`, `npm run build`, and the two-browser acceptance flow before deployment. Check a player disconnect, full and expired invites, a tied match, and daily and practice regressions. Use the existing sample bank for the first playtest. Its fixed questions will become familiar with repeat play.

**MVP is done when** two people on separate devices can open an invite, play all seven rounds, recover from a refresh, and see the same final result. Budget **1–2 weeks total** for a public-ready version with rematches, clearer disconnect and expiry handling, and broader device testing.
