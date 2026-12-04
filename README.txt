FERN - put it online for you, friends and family
=================================================
Everyone gets their own account. Their data is private to them (enforced by the database, not just the app).
Cost: free for a small group on Supabase and Netlify/Cloudflare free plans.

A. Make the database (5 minutes, once)
 1. Go to supabase.com, sign up, click New project (any name, pick a region near you, save the database password).
 2. When it is ready open SQL Editor > New query, paste everything from schema.sql, click Run.
 3. Open Project Settings > API. Copy the Project URL and the anon / publishable key.
 4. Open config.js in this folder and paste them between the quotes.
 5. (Optional, easier for friends) Authentication > Providers > Email: turn OFF "Confirm email" so people can sign in straight after creating an account.

B. Put the app online
 1. Go to app.netlify.com/drop and drag this whole folder onto the page (or use Cloudflare Pages / GitHub Pages).
 2. You get an https address. Optionally rename it (Site settings > Change site name).
 3. In Supabase, Authentication > URL Configuration, set Site URL to that address (needed for password-reset emails).

C. Share it
 Send the address. On a phone: iPhone Safari Share > Add to Home Screen; Android Chrome menu > Install app.
 Each person taps More > Goals and settings > Sign in or create account.
 Your own existing data from the Claude version: download a backup there and use Restore here, then sign in.

Good to know
 - Leave config.js empty and Fern still works, saving on one device only.
 - You are the host. You can see accounts in Supabase, and entries are stored as text in the database. Be upfront with friends about that, since this is health data.
 - To stop hosting, delete the Supabase project and the site.
