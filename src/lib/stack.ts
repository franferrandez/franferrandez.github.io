/** Helpers puros de marcado para la sección Stack. */

const BASE = [
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs",
  "shadow-2xs transition-transform hover:-translate-y-0.5",
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
  "motion-reduce:focus-visible:transition-none",
].join(" ");

const CORE = "border-core/40 bg-core/10 text-core";
const NORMAL = "border-line bg-surface text-muted";

/** Clases del pill según el Core_Flag. */
export function pillClasses(core: boolean): string {
  return `${BASE} ${core ? CORE : NORMAL}`;
}

/** Id único del tooltip a partir de los índices de capa y tecnología. */
export function tipId(l: number, t: number): string {
  return `stack-tip-${l}-${t}`;
}
