# Gmail contact form setup

The contact form sends messages to `mahmoudbeneddine5@gmail.com` through Gmail SMTP. The Gmail credentials are only used by the server and must never be added to client-side code.

1. Enable 2-Step Verification on `mahmoudbeneddine5@gmail.com`.
2. Create an App Password in [Google Account security settings](https://myaccount.google.com/apppasswords).
3. Copy `.env.example` to `.env.local`, then set `GMAIL_USER` to `mahmoudbeneddine5@gmail.com` and `GMAIL_APP_PASSWORD` to its App Password (spaces may be omitted).
4. Restart the Next.js server.
5. Add the same variables to the hosting provider's server-side environment settings before deploying.

Do not use your regular Gmail password or commit `.env.local`.
