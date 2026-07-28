You are a senior Full Stack Engineer and Next.js architect.

Build a production-ready Student Results website using the latest Next.js 16 App Router and modern best practices.

The project should be clean, scalable, responsive, and follow feature-based architecture.

====================
TECH STACK
====================

Framework

- Next.js 16 (App Router)
- TypeScript

Styling

- Tailwind CSS
- shadcn/ui

Database

- PostgreSQL

ORM

- Drizzle ORM

Validation

- Zod

Excel Parsing

- xlsx

Deployment Target

- Vercel

====================
PROJECT PURPOSE
====================

The website allows students to search for their exam results using either:

- Seat Number
- Arabic Name

There is NO authentication.

There is NO admin dashboard.

There is NO CMS.

The database is populated using an Excel import script.

====================
PROJECT STRUCTURE
====================

Use a scalable structure.

app/
page.tsx
api/
search/
route.ts

components/
search-form.tsx
result-card.tsx
empty-state.tsx
loading.tsx

lib/
db.ts
utils.ts
normalizeArabic.ts

drizzle/
schema.ts

scripts/
import-results.ts

public/

====================
DATABASE
====================

Create a students table.

Fields

id
seatNumber
arabicName
totalDegree
createdAt

seatNumber must be unique.

====================
EXCEL IMPORT
====================

Create a script

scripts/import-results.ts

The script should:

- Read an Excel file
- Parse rows
- Validate every row using Zod
- Normalize data
- Bulk insert into PostgreSQL
- Skip invalid rows
- Print summary

Example output

Imported: 1500

Skipped: 3

Updated: 0

The script should be runnable with

npm run import

====================
SEARCH
====================

Homepage contains ONLY

School logo placeholder

Title

Student Results

One search input

Placeholder

Search by Seat Number or Arabic Name

Search button

When user submits

Call

/api/search?query=value

====================
SEARCH LOGIC
====================

If query is numeric

Search by seat number.

Otherwise

Search Arabic name.

Arabic search should:

Ignore:

أ
إ
آ

Treat them as

ا

Remove extra spaces.

Trim input.

Use PostgreSQL ILIKE.

Return maximum 20 matches.

====================
RESULT CARD
====================

Display

Student Name

Seat Number

Total Degree

Use a clean card UI.

====================
EMPTY STATE
====================

If nothing found

Show

"No student was found."

====================
LOADING
====================

Show loading skeleton while searching.

====================
API
====================

Create

GET /api/search

Response

{
"success": true,
"results": [
{
"seatNumber": "12345",
"arabicName": "أحمد محمد",
"totalDegree": 289
}
]
}

If nothing found

{
"success": true,
"results": []
}

====================
VALIDATION
====================

Use Zod everywhere.

Validate

Seat Number

Arabic Name

Total Degree

Reject invalid Excel rows.

====================
ERROR HANDLING
====================

Handle

Invalid query

Database errors

Excel parsing errors

Return proper HTTP status codes.

====================
UI
====================

Use shadcn/ui components.

Use

Card

Input

Button

Skeleton

Separator

Alert

The design should be modern.

Centered.

Minimal.

Responsive.

Arabic friendly.

====================
RESPONSIVE
====================

Desktop

Tablet

Mobile

Everything should look good.

====================
SEO
====================

Generate metadata.

Proper title.

Proper description.

Open Graph.

robots.txt

sitemap.xml

====================
ACCESSIBILITY
====================

Keyboard navigation

Proper labels

ARIA attributes

Good color contrast

====================
CODE QUALITY
====================

Use

Server Components whenever possible.

Client Components only when necessary.

Keep components small.

Reusable.

Strong TypeScript typing.

No any.

No duplicated code.

No magic strings.

Use constants.

====================
SECURITY
====================

Sanitize inputs.

Prevent SQL injection using Drizzle.

Limit query length.

Handle unexpected errors gracefully.

====================
PERFORMANCE
====================

Use Server Actions only if appropriate.

Optimize database queries.

Cache static assets.

Avoid unnecessary client JavaScript.

====================
DELIVERABLES
====================

Generate:

1. Full project structure

2. Drizzle schema

3. Database connection

4. Search API

5. Landing page

6. Search form

7. Result card

8. Loading skeleton

9. Empty state

10. Excel import script

11. Utility for Arabic normalization

12. Environment variables

13. package.json scripts

14. README with setup instructions

====================
IMPORTANT
====================

Do NOT use Firebase.

Do NOT use Supabase SDK.

Do NOT use Prisma.

Do NOT create authentication.

Do NOT create an admin panel.

Do NOT use Redux.

Do NOT use Zustand.

Do NOT use React Context unless absolutely necessary.

Follow the latest official Next.js 16 recommendations and use App Router correctly.

Build production-quality code that could be deployed immediately.
