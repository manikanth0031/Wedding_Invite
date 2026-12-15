# Tarun Kumar & Sridevi — Wedding Invitation

A responsive wedding invitation built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Personalize the invitation

The opening screen currently uses `public/images/wedding-photos/ganesh.jpg` and `public/images/wedding-photos/Venkateshwara.jpg`. Add bride and groom portraits to this folder when ready, then connect them to the couple section.
- Ceremony dates, descriptions, venues, and the Google Maps URL are in `src/data/weddingData.js`.
- Change each event's `time` value to an `HH:mm` time to prefill the editable calendar time field. Times are intentionally blank until confirmed.
- Replace the couple portrait image in `src/components/Couple.jsx` and the family contact labels in `src/components/Contact.jsx`. No phone numbers or addresses are included.
- Store photos for later integration in [`public/images/wedding-photos/`](./public/images/wedding-photos/). Suggested names are `bride.jpg`, `groom.jpg`, `ganesha.jpg`, and `venkateswara-padmavathi.jpg`. These photos are not displayed until connected to the website components.

The photo gallery is hidden for now; its component and placeholder data remain available to restore later.
The welcome screen displays both deity photos with “May every beginning be blessed.” Clicking **Open Invitation** starts the soft synthesized music and reveals the wedding invitation as an animated royal scroll. Browsers generally block audible autoplay until a guest interacts with the page.

## Connect RSVPs to Google Sheets

The RSVP form posts guest name, attendee count, attendance, and optional wishes to a Google Apps Script web app. Follow these steps to connect your sheet:

1. Create a Google Sheet, then choose **Extensions → Apps Script**.
2. Replace the editor contents with [`google-apps-script/Code.gs`](./google-apps-script/Code.gs), set `SPREADSHEET_ID` to the ID in your Sheet URL (`/spreadsheets/d/<ID>/edit`), and save.
3. This script targets the existing `RSVP` tab and appends columns in this order: submission ID, guest name, attendee count, RSVP response, wishes, submitted time. Confirm the tab's header order matches.
4. Choose **Deploy → Manage deployments**, edit the web app, select **New version**, and deploy. Keep **Execute as** set to yourself and **Who has access** set to **Anyone**.
5. The invitation defaults to the supplied web app URL. If `VITE_GOOGLE_SHEETS_ENDPOINT` is already set in `.env.local` or as a GitHub **Actions variable**, update it to the new URL or remove it to use the default; restart or redeploy afterward.

The endpoint URL is public in the deployed site; do not put credentials or private keys in it. The form uses a browser cross-origin request, so it can report that it sent a request but cannot verify the Google Sheet response. The web app is public to allow guest submissions; validate submissions in the sheet and rotate the deployment if it receives spam.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to the `main` branch (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).
4. Once the workflow succeeds, the public invitation URL is shown under **Settings → Pages**. For a project repository it will normally be `https://<your-github-username>.github.io/<repository-name>/`.

The workflow supplies the repository name to Vite at build time, so the correct project-page asset path is configured automatically. For a local production preview, run `npm run build` followed by `npm run preview`.
