import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { resolve } from "node:path";

import { chromium } from "@playwright/test";

const port = 3101;
const origin = `http://127.0.0.1:${port}`;
const output = resolve("public/resume/Otshepeng-Setuke-Resume.pdf");
const server = spawn(
  "npm",
  ["run", "dev", "--", "--hostname", "127.0.0.1", "--port", String(port)],
  { stdio: "ignore" },
);

let browser;

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error("Next.js exited before the résumé route was ready.");
    }

    try {
      const response = await fetch(`${origin}/resume`);
      ready = response.ok;
      if (ready) break;
    } catch {
      await delay(500);
    }
  }

  if (!ready) {
    throw new Error("Timed out waiting for the local résumé route.");
  }

  await mkdir(resolve("public/resume"), { recursive: true });
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${origin}/resume`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: output,
    tagged: true,
    outline: true,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`Generated ${output}`);
} finally {
  await browser?.close();
  server.kill("SIGTERM");
}
