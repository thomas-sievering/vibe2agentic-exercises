#!/usr/bin/env node
// A custom "tool" for the agent: send an email via the AgentMail API.
// The agent calls this through its bash tool. That is all a tool is: a callable capability.
//
// Usage:
//   node send-email.js --to someone@example.com --subject "Hi" --text "Hello from my agent"
//
// Reads AGENTMAIL_API_KEY and AGENTMAIL_INBOX_ID from .env (this folder) or the environment.
import { readFileSync } from "node:fs";

function loadEnv() {
  try {
    const raw = readFileSync(new URL("./.env", import.meta.url), "utf8");
    for (const line of raw.split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* no .env file — rely on the real environment */
  }
}

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 ? process.argv[i + 1] : undefined;
}

loadEnv();

const apiKey = process.env.AGENTMAIL_API_KEY;
const inboxId = process.env.AGENTMAIL_INBOX_ID;
const to = arg("to");
const subject = arg("subject") ?? "(no subject)";
const text = arg("text") ?? "";

if (!apiKey || !inboxId) {
  console.error("Missing AGENTMAIL_API_KEY or AGENTMAIL_INBOX_ID. Set them in .env (see .env.example).");
  process.exit(1);
}
if (!to) {
  console.error('Missing --to. Example: node send-email.js --to a@b.com --subject "Hi" --text "Hello"');
  process.exit(1);
}

const res = await fetch(`https://api.agentmail.to/inboxes/${inboxId}/messages/send`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ to, subject, text }),
});

const body = await res.text();
if (!res.ok) {
  console.error(`AgentMail error ${res.status}: ${body}`);
  process.exit(1);
}
console.log(`Sent to ${to}. AgentMail responded ${res.status}: ${body}`);
