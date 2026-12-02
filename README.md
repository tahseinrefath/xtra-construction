# XTRA Construction - Flask + MySQL Website

A construction & engineering website built with **HTML, CSS, JavaScript, Python Flask, and MySQL**.

Pages: Home (`/`), About (`/about`), Services (`/services`), FAQ (`/faq`), Blog (`/blog`), Contact (`/contact`), and 404.

## Home Page UI Update

The home page (`/`) ports the modern **Industry Construction (`/home-3`)** layout while keeping all inner pages (`/about`, `/services`, `/faq`, `/blog`, `/contact`) on the original XTRA Construction theme:

- **Typography & Palette**: `Exo` display headings + `Public Sans` body typography, `#ff5e14` primary orange, `#0e121d` deep navy-charcoal, `#f5f5f5` light surfaces, and sharp `0px` buttons/cards.
- **Scoped Header & Footer**: `120px` split two-tone header (`#0e121d` angled brand wedge + `#ffffff` navigation), floating search modal, responsive `<1200px` offcanvas drawer, and dark `INDUSTRY CONSTRUCTION` text-knockout footer with newsletter validation.
- **10 Home Sections**:
  1. Hero (`QUALITY CONSTRUCTION` + stroke accent, inline pill image, overlapping site builders photo, rotating stamp)
  2. About Us (vertical rotated eyebrow, feature highlights, 3-wedge circular collage, spinning Play Video modal trigger)
  3. Our Construction Services (3 slanted-photo service cards with corner icon badges)
  4. Why Choose Us (3-step timeline, `SINCE 2003` history highlight, founder quote)
  5. How It Works (3 radial-halo process step circles)
  6. Meet Our Team (3 expert cards with hover/tap full-bleed portrait & social stack)
  7. Projects Showcase (50/50 split background with 3-up center-active carousel)
  8. Pricing Plans (3 construction tier cards with overhanging CTAs)
  9. Customer Reviews & Client Logos (quote slider synced with 7 clickable world-map avatars + 5-logo partner strip)
  10. Latest Blog (2 alternating zig-zag article rows with floating date badges)

## Run Locally (Windows / PowerShell)

```powershell
# 1. Open the project folder
cd xtra-construction

# 2. Create and activate a virtual environment
python -m venv venv
venv\Scripts\Activate.ps1

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create the MySQL database (optional — required for /api/contact and /api/quote form submissions)
mysql -u root -p < database/schema.sql

# 5. Configure environment variables
copy .env.example .env

# 6. Start the Flask server
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

If `Activate.ps1` is blocked by PowerShell execution policy, run once:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

Check saved form submissions in MySQL:

```sql
USE xtra_construction;
SELECT * FROM contact_messages;
SELECT * FROM quote_requests;
```

## Folder Structure

```text
xtra-construction/
|-- app.py                          Flask routes, home data wiring & form API
|-- home3_data.py                   Structured content for the home page sections
|-- config.py                       Reads database/app settings from .env
|-- requirements.txt
|-- .env.example                    Copy to .env
|-- database/
|   |-- schema.sql                  MySQL tables (contact_messages, quote_requests)
|   `-- db.py                       PyMySQL helper
|-- templates/
|   |-- base.html                   Shared layout with overridable blocks for home isolation
|   |-- index.html                  Home page (/home-3 UI port)
|   |-- about.html  services.html  contact.html  faq.html  blog.html  404.html
|   `-- partials/
|       |-- home3/                  Home-only header, 10 sections, and footer
|       `-- _*.html                 Shared partials for inner pages
`-- static/
    |-- css/
    |   |-- home3.css               Scoped styles exclusively for the home page
    |   `-- base, header, hero, sections, forms, footer, responsive.css
    |-- js/
    |   |-- home3.js                Home modals, drawer, carousels, map sync & newsletter
    |   `-- main.js, slider.js, forms.js
    `-- img/
        |-- home3/                  Local photography assets for the home page
        `-- *.svg                   SVG artwork for inner pages
```
