# Gitrend

Find public GitHub repos on your Mac, pick the ones worth sharing, and publish them on a searchable website.

The [website](../../discover-github/) still shows the starter page. The [command-line tool](../../discovery-engine/cli.ts) is empty.

## What to build

- [ ] **Find repos.** Fetch two pages from GitHub and save them in local Supabase. Include repos with zero stars. Stop after page one, restart, and check that nothing was skipped or saved twice. Pause when GitHub asks you to slow down.
- [ ] **Review the list.** Filter by language, topic or status. Sort by most stars and leave unknown counts blank. Skip unwanted repos and export a selection to Excel.
- [ ] **Write an optional summary.** Read the README or ask AI to draft a summary for a repo you select. Check the facts before approving it.
- [ ] **Publish your picks.** Preview exactly what will go live. Send only approved entries to the website’s separate Supabase database. Keep notes and drafts private. Refresh stats without overwriting articles.
- [ ] **Build the catalogue.** Show dark, mobile-friendly cards and a page for each repo. Let anyone browse, search, filter, sort and share a results page without signing in.
- [ ] **Add private bookmarks.** Let people sign in to save and remove repos. Check with two accounts that each person sees only their own list.
- [ ] **Launch.** Test restoring a backup. Check that the site works with your Mac off and without calling GitHub for every visitor.

## Decide before publishing

Who can publish besides you, if anyone?
