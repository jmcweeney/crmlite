CRMLite — Sales and support CRM UI (CC Connected). Built with Next.js, **shadcn/ui**, and **Tailwind CSS** per the Phase 2 SOW and user stories.

## UX established from stories

- **Epic A — Sales Rep Dashboard** (`/dashboard`): Pipeline stage view (Contact → Lead → Qualified Lead → Referred to LCD) with counts; clicking a stage filters the queue. Assigned contact/lead queue with single-click navigation to detail.
- **Epic B — Contact/Lead Detail** (`/contacts/[id]`): B9 pipeline status at top; B7/B8 editable (children’s ages, address) with save and inline validation; B1–B6 read-only panels (Source, Community, Events, Email, Website Activity, Bookstore) with clear visual distinction and empty states for B5/B6.
- **App shell**: Sidebar (Dashboard, Contacts), header with role label, Toaster for notifications (E2-ready).

See `docs/USER-STORIES.md` and `docs/TECH-SPECS.md` for scope and acceptance criteria. Mock data lives in `lib/mock-data.ts`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
