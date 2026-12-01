export function isIdle(now, lastActivity, idleAfter) { return now - lastActivity >= idleAfter; }
