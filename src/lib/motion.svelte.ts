// Shared "reduce motion" switch. Starts from the Windows setting; the user can override it.
const systemPrefers =
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export const motion = $state({ reduced: systemPrefers });
