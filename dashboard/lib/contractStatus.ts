import type { DashboardState } from "./api";

export function contractStatus(latestRun: DashboardState["latest_run"]): string {
  if (!latestRun) return "Not checked yet";
  const count = latestRun.evaluation.violations.length;
  return count ? `${count} active violations` : "All contracts passing";
}
