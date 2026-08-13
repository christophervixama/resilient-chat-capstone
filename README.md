# Resilient & Edge-Case Guarded Chat Sandbox (Checkpoint 1)

A resilient Next.js streaming interface optimized for connection drops, rate-limiting disruptions, and framework route failures without UI structural deformation.

## 💥 Implemented Sabotage & Failure Triggers

This sandbox includes built-in quick-presets designed to walk reviewers directly through the required grading criteria scripts:

1. **Happy Path `Hello AI!`)**

   * **Behavior**: Fires a standard payload sequence. 

   * **UX Treatment**: Renders smooth custom loading states that pass 1:1 layout sizing constraints to eliminate Cumulative Layout Shift (CLS).

2. **Mid-Stream Interruption `mid-stream`)**

   * **Behavior**: Simulates an active websocket or stream dropping midway through connection execution.

   * **UX Treatment**: Displays an inline contextual system interruption card equipped with a smart, bounded **Retry Payload** trigger.

3. **HTTP 429 Rate Limiting `429`)**

   * **Behavior**: Triggers a server-rejected 429 payload drop.

   * **UX Treatment**: Catches and translates the response cleanly within the active chat stream without layout fragmentation.

---

## 🎨 Layout & Mobile Safari Compliance

* **No 100vh Layout Breakers**: Outer containers utilize flexible layout configurations instead of strict viewports to prevent iOS virtual keyboard height collision issues.

* **Onboarding Empty State**: The first run acts as an interactive onboarding surface with clickable parameters instead of presenting dead-end messages.

* **Smart Retry Buttons**: The retry action isolates and tracks *only* the specific user request context that caused the immediate failure, preventing double-clicks during execution.

