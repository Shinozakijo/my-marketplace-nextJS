```markdown
# my-marketplace (MVP)

Stack:
- Next.js (App Router) + TypeScript + Tailwind
- PostgreSQL (Docker) + Prisma
- NextAuth (Credentials)

Quick start:
1. Copy .env.example → .env and set NEXTAUTH_SECRET
2. docker compose up -d
3. npm install
4. npx prisma migrate dev --name init
5. npx prisma generate
6. node prisma/seed.js
7. npm run dev
```