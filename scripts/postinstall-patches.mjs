#!/usr/bin/env node
/**
 * Bruker lokal patch-package når den er hel; ellers `npm exec` med isolert patch-package@8.0.1.
 * Vanlig `npx patch-package` kan fortsatt treffe ødelagt kopi i ./node_modules — derfor eksplisitt --package.
 */
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const cwd = process.cwd();
const patchesDir = `${cwd}/patches`;

if (!existsSync(patchesDir)) process.exit(0);

const localCli = `${cwd}/node_modules/patch-package/dist/index.js`;

function runLocal() {
  if (!existsSync(localCli)) return 127;
  const r = spawnSync(process.execPath, [localCli], {
    cwd,
    stdio: "inherit",
    env: process.env,
  });
  return r.status ?? 1;
}

/** Isolert runner — ignorerer ødelagt patch-package under prosjektets node_modules */
function runIsolatedPatchPackage() {
  console.warn(
    "[postinstall] Bruker isolert patch-package@8.0.1 (lokal patch-package mangler dist/ eller feilet).",
  );
  const r = spawnSync(
    "npm",
    ["exec", "--yes", "--package=patch-package@8.0.1", "--", "patch-package"],
    {
      cwd,
      stdio: "inherit",
      env: process.env,
      shell: process.platform === "win32",
    },
  );
  return r.status ?? 1;
}

let code = runLocal();
if (code !== 0) code = runIsolatedPatchPackage();
process.exit(code);
