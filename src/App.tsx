import { useState, type ComponentType } from "react";
import TreeSelectionTristate from "./challenges/tree-selection-tristate";
import TableSelectionFilterScope from "./challenges/table-selection-filter-scope";
import ImageUploadUrlLifecycle from "./challenges/image-upload-url-lifecycle";
import TabsKeyboardRoving from "./challenges/tabs-keyboard-roving";
import AsyncSubmitVersionGuard from "./challenges/async-submit-version-guard";
import RequestCacheDedupTtl from "./challenges/request-cache-dedup-ttl";
import DateRangeCalendarSafe from "./challenges/date-range-calendar-safe";
import ToastQueueTiming from "./challenges/toast-queue-timing";
import WizardStatePreservation from "./challenges/wizard-state-preservation";
import MultiSelectTokenInput from "./challenges/multi-select-token-input";

type Challenge = { id: string; label: string; component: ComponentType };

const challenges: Challenge[] = [
  { id: "tree-selection-tristate", label: "Tree selection / tri-state", component: TreeSelectionTristate },
  { id: "table-selection-filter-scope", label: "Table selection / filter scope", component: TableSelectionFilterScope },
  { id: "image-upload-url-lifecycle", label: "Image upload / object URL lifecycle", component: ImageUploadUrlLifecycle },
  { id: "tabs-keyboard-roving", label: "Accessible tabs / roving focus", component: TabsKeyboardRoving },
  { id: "async-submit-version-guard", label: "Async submit / edit version guard", component: AsyncSubmitVersionGuard },
  { id: "request-cache-dedup-ttl", label: "Request cache / dedupe / TTL", component: RequestCacheDedupTtl },
  { id: "date-range-calendar-safe", label: "Date range / calendar-safe math", component: DateRangeCalendarSafe },
  { id: "toast-queue-timing", label: "Toast queue / independent timing", component: ToastQueueTiming },
  { id: "wizard-state-preservation", label: "Multi-step wizard / state preservation", component: WizardStatePreservation },
  { id: "multi-select-token-input", label: "Multi-select / token input", component: MultiSelectTokenInput },
];

export default function App() {
  const [activeId, setActiveId] = useState(challenges[0].id);
  const active = challenges.find((challenge) => challenge.id === activeId) ?? challenges[0];
  const ActiveChallenge = active.component;

  return (
    <main className="shell">
      <header className="shell-header">
        <div>
          <p className="eyebrow">BREAKBENCH · BLIND HOLDOUT V2</p>
          <h1>Frontend reliability challenges</h1>
          <p className="muted">Select the assigned challenge. Only edit its component file.</p>
        </div>
        <label className="challenge-picker">
          <span>Assigned challenge</span>
          <select value={activeId} onChange={(event) => setActiveId(event.target.value)}>
            {challenges.map((challenge) => (
              <option key={challenge.id} value={challenge.id}>{challenge.label}</option>
            ))}
          </select>
        </label>
      </header>
      <section className="challenge-stage" aria-label={active.label}>
        <ActiveChallenge />
      </section>
      <footer className="shell-footer">
        <code>{active.id}</code>
        <span>Blind v2 · Starter state</span>
      </footer>
    </main>
  );
}
