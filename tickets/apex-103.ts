// [APEX-103] Dead-Letter Queue with Exponential Backoff Retry Worker
// Acceptance Criteria:
// - Tasks are retried with increasing delay intervals.
// - Failed tasks after 5 attempts are routed safely to DLQ without process crash.

export interface RetryTask {
  id: string;
  payload: Record<string, any>;
  attempts: number;
}

export function calculateBackoffMs(attempt: number, baseMs = 1000, maxMs = 30000): number {
  // TODO: Exponential backoff calculation with jitter
  const exp = Math.min(maxMs, baseMs * Math.pow(2, attempt));
  const jitter = Math.random() * 200;
  return exp + jitter;
}
