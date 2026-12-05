# Rental Zone (Bhardwaj Electricals)

Website and billing tool, built with Next.js 16 (App Router) and Supabase.

- **Public site**: Home, Products, Gallery, Services, Contact, About.
- **Admin** (`/admin`): edit every page's text, images, prices and links; create and edit invoices and quotations; list invoices with totals.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

No `.env` is needed: the Supabase project is set in `src/lib/supabase/config.js`.
To point at another project, set `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`).

## One-time Supabase setup

1. **Create the admin login**: Supabase Dashboard → Authentication → Users → Add user →
   Create new user. Enter the email and password, and tick *Auto Confirm User*.
2. **Run `supabase/migrations/001_admin_and_site_content.sql`** in the SQL Editor, after
   putting that email in its last statement. It adds the admin list, the page content table
   and the `site-media` image bucket. It is safe to run while the old site is live.
3. **Deploy** this branch (see below) and sign in at `/admin`.
4. **Run `supabase/migrations/002_lock_down_invoices.sql`**. Until you do, anyone with the
   public key can read and edit invoices. Run it only once the new site is live: the old
   site's `/bill` page stops working after it.
5. Recommended: Authentication → Sign In / Providers → turn off *Allow new users to sign up*.
   Only accounts listed in `public.admins` can change anything, but there's no reason to
   allow sign-ups.

To add another admin, create the user (step 1), then run:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'someone@example.com';
```

## Deploy (Vercel)

`vercel.json` sets the framework to Next.js, so the old Create React App build settings are
overridden. The old `REACT_APP_SUPABASE_*` environment variables are ignored and can be deleted.

## How page editing works

| Where | What |
| --- | --- |
| `src/content/defaults.js` | Original content of every page; shown until the admin saves |
| `src/content/schemas.js` | The fields the admin editor shows for each page |
| `public.site_content` | One row per page with the admin's saved copy (merged over the defaults) |
| `src/lib/content.js` | Loads a page's content on the server |
| `src/components/site/*` | Page components; they render whatever content they are given |
| `src/components/admin/fields.js` | Builds the editor forms from the schemas |

Public pages are static. Saving in the admin re-generates them immediately
(`revalidatePath`), so changes are live within seconds.

**To add an editable field:** add its default value in `defaults.js`, describe it in
`schemas.js`, and use it in the page component. Pages saved before the field existed get
the default automatically.

Text fields accept `**bold**`. Icon and colour names are stored in the database, so add new
ones to `src/content/icon-options.js` + `icons.js` or `styles.js`, but never rename existing ones.

## Security model

- Admin pages require a Supabase login (`src/proxy.js` redirects to `/admin/login`); the
  admin layout also checks the account is in `public.admins`.
- The database enforces the same rules with row-level security: anyone may read page
  content; only admins may change it, upload images or (after migration 002) touch invoices.
- The publishable key in the code is meant to be public. Never put the `service_role` key in
  this repository.

## Styling note

The public site loads Bootstrap's CSS as well as Tailwind. Bootstrap's base styles win over
Tailwind classes on plain elements (heading sizes, square buttons, link colours), and the
site's current look depends on that. The admin area uses Tailwind only.
