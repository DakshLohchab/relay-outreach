# Relay

[Open the live dashboard](https://dakshlohchab.github.io/relay-outreach/) · [Set up a private email agent](https://dakshlohchab.github.io/relay-outreach/setup.html)

A personal summer internship outreach dashboard for a third-year Electrical Engineering student entering fourth year. It prepares separate introductions for company recruiters, public-sector training offices and university labs across VLSI, power systems, renewable energy, electronics, control and automation.

## Use the app

The GitHub Pages build runs in a browser. It supports profiles, PDF résumés, contact import and export, customized drafts and opening Gmail or LinkedIn. The public site never has Gmail authority. Use the owner-only Google deployment for unattended email delivery. Data entered on one origin does not appear automatically on another.

1. On the public site, choose **Email agent** and **Set up Google hosting**. The [installation page](https://dakshlohchab.github.io/relay-outreach/setup.html) has copy buttons when opened from Pages. You can also copy [the bundle](docs/Relay.gs) and [the manifest](docs/appsscript.json) from this repository.
2. In a new [Apps Script](https://script.google.com/home) project, replace Code.gs with the entire bundle. In Project Settings, show appsscript.json in the editor. Replace that file with the manifest. Save both files. The manifest enables Drive v3 for the temporary attachment. For a custom Google Cloud project, also enable its Drive API.
3. Choose **Deploy → New deployment → Web app**. Execute as **Me**, with access set to **Only myself**. Review Google's permissions. Bookmark the URL ending in /exec. Keep the project private. Never paste passwords, tokens, contacts, uploaded résumés or private deployment details into this repository.
4. Open the private dashboard. Complete the profile and add a PDF up to 5 MB. Import the relevant contacts. Use your own address in a test campaign before starting outreach. Verify sender, text and attachment.
5. Under Outreach, select contacts, then open Email agent. Without a selection, the agent offers all eligible contacts. Verify the recipient list, daily limit and example before starting. Once started, individual sends require no further clicks. Reopen Email agent to refresh, pause, resume, exclude an address or clear a campaign.

The schedule checks every 15 minutes around the clock. One message per run, up to 75 people per campaign. Default 10 per day, adjustable from 1 to 30, resetting at midnight in India. Google quotas and trigger scheduling apply. A completed campaign stops its timer. New campaigns require a new recipient list. No automatic discovery or repeated follow-ups.

## Contacts and LinkedIn

Use Google Contacts CSV, LinkedIn Connections.csv or a CSV with Name, Company, Email, LinkedIn, Position, Type, Field and Connected. Set Type to Company, PSU or University. Enter Yes for an existing connection. Review any inferred fields before starting. Suggestions are research leads, with no guarantee of current vacancies. Use official application portals when required.

LinkedIn profile links and connection exports drive the invitation, pending and connected states. Mark connections accepted or refresh the export to prepare follow-up drafts. Use LinkedIn to submit invitations and DMs. This version has no partner messaging authorization and never uses LinkedIn passwords, cookies or browser bots.

## Data and recovery

- The browser uses IndexedDB. Use one tab and export contact CSVs as needed. Exports include personal information and statuses, without the PDF or full message history.
- Gmail delivery uses MailApp. Google stores the pending message snapshot in private script user properties. The Drive file scope covers files created or opened by the app. A campaign PDF is uploaded to Drive and deleted on completion or clearing. Resume file ownership and permissions stay with the Google account. Stopping the timer alone retains the PDF.
- A campaign is a snapshot. Editing or deleting a contact locally does not retract queued mail. Exclude the address in the agent or clear and rebuild the queue. Record replies manually. No inbox is read. Only contact relevant professionals and honor requests to stop.
- The agent reserves hashed recipient addresses before sending. A prior attempt or exclusion blocks later sends in this project. A failed request with an unknown outcome pauses the queue. Check Gmail before resuming. Uncertain attempts are skipped. Clearing the queue retains suppression records.
- Clearing browser data does not stop a Google timer. For an emergency stop, remove the relayTick_ trigger in Apps Script and clear the queue in the private deployment.
- Google Apps Script user properties are limited. The agent bounds campaign payloads and is designed for individual use. Do not publish a web app that sends as you to other visitors.

## Development

Requires Node.js 20 or newer and no installed packages.

```sh
node build.mjs
node --test tests/*.test.mjs
```

Edit src/ and backend/. The build creates a static site in docs/ and packages the same interface into docs/Relay.gs. Publish the main branch's /docs folder on GitHub Pages. An existing Apps Script deployment needs a new version after changes. The tests simulate Google services and send no real mail.
