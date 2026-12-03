import { existsSync } from "node:fs";
import { resolve } from "node:path";

export const projectEnvPath = resolve(__dirname, "../../../.env");

export function loadProjectEnv() {
  if (existsSync(projectEnvPath)) {
    process.loadEnvFile(projectEnvPath);
  }
}
