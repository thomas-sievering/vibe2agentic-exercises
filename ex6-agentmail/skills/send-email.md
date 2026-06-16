# Skill: send-email

Send an email on the user's behalf using the AgentMail tool in this folder.

## When to use
When the user asks to email someone, send a message, or notify someone by mail.

## How
Run this via the bash tool:

```
node send-email.js --to <recipient> --subject "<subject>" --text "<body>"
```

## Rules
- Confirm recipient, subject, and a one-line summary of the body with the user **before** sending.
- Send only what the user asked for. Do not invent content.
- After sending, report the recipient and the AgentMail status line back to the user.
- Never include API keys or `.env` contents in an email.
