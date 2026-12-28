# Restaurant Menu Template — Demo

A mobile-friendly Hindi restaurant QR menu starter.

## Files
- `index.html`: customer menu
- `style.css`: responsive styling
- `app.js`: demo menu data and category filters
- `admin.html` / `admin.js`: browser-local demo editor

## Run
Open `index.html` in a browser, or upload the folder to a Cloudflare Pages project using Direct Upload / connect a Git repository.

## Important limitations
This is a front-end demonstration. Admin edits use this browser's `localStorage`; they do not update a public website for every visitor. QR image generation, secure multi-restaurant accounts, database, owner login, subscription payments, automatic overdue suspension, and tenant-specific domains are not implemented yet. Those require a backend/database and a payment provider account (for India, for example, a supported recurring-payment setup with a provider such as Razorpay, subject to account approval and current terms). Do not collect real payments with this demo.
