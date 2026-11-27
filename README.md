# Contentantra website

A responsive static website starter for Contentantra. Built with HTML, CSS and vanilla JavaScript. Designed for free hosting on Cloudflare Pages.

## Portfolio videos
The six portfolio cards use Google Drive preview embeds and thumbnail URLs. Set each Drive file's General access to **Anyone with the link – Viewer**. If thumbnails or playback do not load, check sharing permissions. The website does not download or rehost the videos.

## Before publishing
1. The contact form currently opens an email to `contentantra@gmail.com`. Replace it if your contact email changes.
2. Add the real Contentantra logo (currently a typographic placeholder mark).
3. Confirm you have client permission to publicly display each video.
4. LinkedIn company page is linked in the footer. Add other social profile URLs and a business WhatsApp number when ready.
5. Add actual client/brand names only where approved.
6. Testimonials are intentionally omitted until real approved testimonials are supplied.

## Local preview
Open `index.html` in a browser.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload all files in this folder.
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: None. Build command: leave blank. Build output directory: `/` (root).
5. Deploy.
6. In the Pages project, add `contentantra.in` under Custom domains and follow Cloudflare's DNS instructions. Keep any existing email DNS records when changing nameservers.

## Contact form
The current form opens the visitor's email app using `mailto:hello@contentantra.in`. It does not store submissions. For a real hosted form, connect Formspree, Basin, or another form backend before launch.
