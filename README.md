# XTRA Construction - Flask + MySQL website

A recreation of the XTRA Construction demo site built with
**HTML, CSS, JavaScript, Python Flask and MySQL**.

Pages: Home, About, Services, Contact, FAQ, Blog (+ 404).

## Run it (Windows / PowerShell / VS Code)

```powershell
# 1. open the project folder
cd xtra-construction

# 2. create and activate a virtual environment
python -m venv venv
venv\Scripts\Activate.ps1

# 3. install packages
pip install -r requirements.txt

# 4. create the database (enter your MySQL root password when asked)
mysql -u root -p < database/schema.sql

# 5. create your settings file and edit the password inside it
copy .env.example .env

# 6. start the site
python app.py
```

Open http://127.0.0.1:5000

If `Activate.ps1` is blocked run this once:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

Check saved form data in MySQL:

```sql
USE xtra_construction;
SELECT * FROM contact_messages;
SELECT * FROM quote_requests;
```

## Folder structure

```
xtra-construction/
|-- app.py                  Flask routes + form API
|-- config.py               reads settings from .env
|-- requirements.txt
|-- .env.example            copy to .env
|-- database/
|   |-- schema.sql          MySQL tables
|   `-- db.py               PyMySQL helper
|-- templates/
|   |-- base.html           shared layout (head, header, footer, scripts)
|   |-- index.html  about.html  services.html  contact.html
|   |-- faq.html  blog.html  404.html
|   `-- partials/           header, topbar, banner, tips tiles, service cards,
|                           CTA band, process, quote form, logos, footer, icons
`-- static/
    |-- css/  base, header, hero, sections, forms, footer, responsive
    |-- js/   main.js (header, menus, reveal), slider.js, forms.js
    `-- img/  SVG artwork (replace with your own photos)
```

## Replacing the placeholder artwork

The original theme photos are licensed assets, so this project uses original
SVG illustrations. To use real photos put them in `static/img/` and change the
file names in `templates/index.html` (hero worker), `app.py` (`TIPS` images),
`static/css/hero.css` (slide 2 background) and `templates/partials/_process.html`.
