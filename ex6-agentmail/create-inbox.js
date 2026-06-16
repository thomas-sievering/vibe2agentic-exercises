#!/usr/bin/env node
// One-time helper: create an AgentMail inbox and print its inbox_id.
// Copy the printed inbox_id into .env as AGENTMAIL_INBOX_ID.
import { readFileSync } from "node:fs";

try {
  const raw = readFileSync(new URL("./.env", import.meta.url), "utf8");
  for (const line of raw.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
  }
} catch {
  /* no .env — rely on the environment */
}

const apiKey = process.env.AGENTMAIL_API_KEY;
if (!apiKey) {
  console.error("Missing AGENTMAIL_API_KEY. Set it in .env (see .env.example).");
  process.exit(1);
}

const res = await fetch("https://api.agentmail.to/inboxes", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ client_id: `workshop-inbox-${process.pid}` }),
});

const body = await res.text();
console.log(`Status ${res.status}`);
console.log(body);
console.log("\n→ Copy the inbox_id above into .env as AGENTMAIL_INBOX_ID");
