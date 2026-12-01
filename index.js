/**
 * dsh-fast-open — Host half (inert).
 * All work happens in the browser client half; this row exists so the bundle
 * can be listed in the profile and the client half can be served.
 */

/** Runtime version export: kept in sync with package.json so the lifecycle engine can detect drift. */
export const SERVICE_VERSION = '1.1.5'

export const name = 'dsh-fast-open'
export function apply() {}
