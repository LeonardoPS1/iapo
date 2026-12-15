export function canActivateEditorialScene({ userRequested, webgl2, reducedMotion, saveData }) {
  return Boolean(userRequested && webgl2 && !reducedMotion && !saveData);
}

export function formatEditorialMasthead({ edition, month, year }) {
  return { edition, date: `${month} ${year}` };
}

export function foldAngleForProgress(progress) {
  const amount = Math.max(0, Math.min(1, Number(progress) || 0));
  return (Math.PI / 2) * (1 - amount);
}

export function scrollProgressForElement(rect, viewportHeight) {
  const travel = viewportHeight + rect.height;
  if (!travel) return 1;
  return Math.max(0, Math.min(1, (viewportHeight - rect.top) / travel));
}
