import "dotenv/config";
import dotenv from "dotenv";
dotenv.config();
import SeedService from "./index";

// pnpm tsx  seed/run.ts
export const resetDb = async () => {
  const { spawnSync } = await import("node:child_process");

  const result = spawnSync(
    "pnpm",
    ["exec", "payload", "migrate:fresh"],
    {
      stdio: ["pipe", "inherit", "inherit"],
      env: process.env,
      input: "yes\n",
      shell: process.platform === "win32",
    }
  );

  if (result.status !== 0) {
    throw new Error("Database reset failed");
  }
};

async function run() {
  await resetDb();
  await new SeedService("seed").run();

  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
