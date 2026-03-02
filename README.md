# DallasLensStudio website bundle (React-in-browser + PHP contact email)

This bundle is made for Hostinger shared hosting where you have a **public_html** folder.

## What you get
- `public_html/` : upload this entire folder to Hostinger.
  - React runs in the browser via CDN (no Node build step required)
  - Contact form posts to `/api/contact.php`

## Deploy (Hostinger)
1) In Hostinger File Manager, open your domain's `public_html/`.
2) Upload **everything inside** this bundle's `public_html/` into Hostinger's `public_html/`.
3) Edit email settings:
   - Open `public_html/api/config.php`
   - Fill SMTP details (recommended) OR allow fallback `mail()`.

## Email sending (important)
### Best: SMTP using PHPMailer
PHPMailer is a third‑party library, so it is **not included** in this zip.

Add it one of these ways:
1) **Manual (most common on shared hosting):**
   - Download PHPMailer from its official GitHub release
   - Upload these files into `public_html/api/phpmailer/src/`:
     - `Exception.php`
     - `PHPMailer.php`
     - `SMTP.php`

2) **Composer (if available):**
   - Run in `public_html/api/`:
     ```bash
     composer require phpmailer/phpmailer
     ```
   - The script auto-detects `vendor/autoload.php`.

If PHPMailer is not present, the script will fall back to PHP `mail()`.

## Pages
- Home: `/#/`
- Gallery: `/#/gallery`
- Events: `/#/events`
- Contact: `/#/contact`
