# Agent rules — AgentMail demo

This folder gives you one custom capability: sending email.

- To send email, follow `skills/send-email.md`. The tool is `send-email.js`, run via the bash tool.
- Never send an email without first confirming recipient + subject + a one-line summary with the user.
- Never put secrets (.env contents, API keys) into an email or print them.
