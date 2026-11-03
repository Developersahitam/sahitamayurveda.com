# Instructions for AI coding assistants

Before making any change in this repository, read **HANDOVER.md** in the repo
root. It lists the client's requirements, past decisions, the roadmap, and the
integration points already prepared (doctor dashboard, patient-tool export,
blog publishing plan).

Rules for this project:
- Mobile first — check every change at ~390px width.
- Work on a branch; `main` auto-deploys to the live site via Vercel.
- Never commit `.env.local` or any key.
- Health content: no cure claims, no medicine or dosage advice.
- When you add a feature or a decision changes, update HANDOVER.md
  (Roadmap / Decision log) in the same commit.
