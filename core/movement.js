export function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }
export function moveToward(point, target, maxStep) {
  const dx = target.x - point.x, dy = target.y - point.y, distance = Math.hypot(dx, dy);
  if (!distance || distance <= maxStep) return { x: target.x, y: target.y, moving: distance > 1 };
  return { x: point.x + dx / distance * maxStep, y: point.y + dy / distance * maxStep, moving: true };
}
export function randomTarget(width, height, padding, size) {
  return { x: padding + Math.random() * Math.max(0, width - size - padding * 2),
    y: padding + Math.random() * Math.max(0, height - size - padding * 2) };
}
