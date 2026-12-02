"""XTRA Construction - Flask application."""
import re

from flask import Flask, jsonify, render_template, request

from config import Config
from database.db import save_form
from home3_data import (
    HOME3_BLOG,
    HOME3_PRICING,
    HOME3_PROCESS,
    HOME3_PROJECTS,
    HOME3_SERVICES,
    HOME3_TEAM,
    HOME3_TESTIMONIALS,
    HOME3_WCU_STEPS,
)

app = Flask(__name__)
app.config.from_object(Config)

# make the SVG icon macro available in every template
app.jinja_env.globals["icon"] = app.jinja_env.get_template("partials/_icons.html").module.icon

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

# ---------------------------------------------------------------------------
# Content shown on the pages
# ---------------------------------------------------------------------------
SERVICES_MAIN = [
    {"icon": "house", "title": "House Construction",
     "text": "Incisive guidance that creates measurable, sustainable value and profitable business decisions"},
    {"icon": "road", "title": "Road Construction",
     "text": "As a leading provider of credit data and identity management solutions for the businesses construction"},
    {"icon": "hammer", "title": "Maintenance Mode",
     "text": "Maintenance mode refers to a point in a program's life when it has reached all of its goals is considered"},
    {"icon": "tools", "title": "Modern Building",
     "text": "Experian Data Quality is a recognized industry leader of data quality and business healthy construction"},
]

SERVICES_DETAIL = [
    {"icon": "building", "title": "Building",
     "text": "A building, or edifice, is a structure with a roof and walls standing of building."},
    {"icon": "drill", "title": "Maintenance",
     "text": "All are assigned responsibilities relate to the maintenance mode and construction."},
]

TIPS = [
    {"title": "Building Engineering", "image": "tip-engineer.svg",
     "text": "A Building Engineer is recognised as being expert in the use of technology for the design, construction, assessment and maintenance of the built environment."},
    {"title": "Safety First", "image": "tip-safety.svg",
     "text": "Safety First explores the challenges at the heart of needlestick and sharps safety and highlights promising efforts to ensure patient and health care worker safety in hospitals."},
    {"title": "Road Construction", "image": "tip-crane.svg",
     "text": "Road construction covers the planning, grading, paving and finishing of safe and durable roads for every community."},
]

STEPS = [
    {"no": "01", "title": "Agency / Bidding", "text": "Ensure design documents are reviewed and permitted"},
    {"no": "02", "title": "Construction", "text": "Helps to coordinate furnishings and move-in process"},
    {"no": "03", "title": "Project Execution", "text": "Client directs move in of equipment, operations & staff"},
]

CHECKLIST = [
    "Limited liability for shareholders.", "Well understood and accepted.",
    "Able to raise significant capital.", "Offset against future profits.",
]

DEPARTMENTS = ["Business Departemant", "Residential Departemant",
               "Commercial Departemant", "Maintenance Departemant"]

FAQS = [
    ("How long does a construction project take?",
     "It depends on the size and type of the project. After the site visit we share a clear timeline with every milestone."),
    ("Do you offer a free quote?",
     "Yes. Use the quote form on our website and our team will reply with a free and fair estimate."),
    ("Are your workers insured and certified?",
     "All our site teams are certified, insured and trained in safety-first practices."),
    ("Can you handle maintenance after the building is complete?",
     "Yes. Our maintenance department can look after your building long after hand-over."),
]

POSTS = [
    ("Safety First on every site", "Jan 12, 2026", "Why a strong safety culture protects people and projects."),
    ("How to plan a home build", "Feb 03, 2026", "Five steps to take before the first brick is laid."),
    ("Maintenance mode explained", "Mar 21, 2026", "What it means when a building reaches its goals."),
]


@app.context_processor
def inject_globals():
    return {"departments": DEPARTMENTS, "phone": "+1 (818) 23 45 678"}


# ---------------------------------------------------------------------------
# Pages
# ---------------------------------------------------------------------------
@app.route("/")
def home():
    return render_template(
        "index.html",
        page="home",
        h3_services=HOME3_SERVICES,
        h3_wcu=HOME3_WCU_STEPS,
        h3_process=HOME3_PROCESS,
        h3_team=HOME3_TEAM,
        h3_projects=HOME3_PROJECTS,
        h3_pricing=HOME3_PRICING,
        h3_testimonials=HOME3_TESTIMONIALS,
        h3_blog=HOME3_BLOG,
    )


@app.route("/about")
def about():
    return render_template("about.html", page="about", checklist=CHECKLIST)


@app.route("/services")
def services():
    return render_template("services.html", page="services", cards=SERVICES_MAIN,
                           tips=TIPS, services=SERVICES_DETAIL, steps=STEPS)


@app.route("/faq")
def faq():
    return render_template("faq.html", page="faq", faqs=FAQS)


@app.route("/blog")
def blog():
    return render_template("blog.html", page="blog", posts=POSTS)


@app.route("/contact")
def contact():
    return render_template("contact.html", page="contact")


@app.errorhandler(404)
def not_found(_e):
    return render_template("404.html", page="404"), 404


# ---------------------------------------------------------------------------
# Form handlers (AJAX - JSON in, JSON out)
# ---------------------------------------------------------------------------
def clean_form(data):
    return {
        "name": (data.get("name") or "").strip()[:120],
        "email": (data.get("email") or "").strip()[:160],
        "subject": (data.get("subject") or "").strip()[:200],
        "department": (data.get("department") or "").strip()[:80],
        "message": (data.get("message") or "").strip()[:5000],
    }


def handle_form(table):
    payload = request.get_json(silent=True) or request.form
    data = clean_form(payload)
    errors = {}
    if not data["name"]:
        errors["name"] = "Please enter your name."
    if not EMAIL_RE.match(data["email"]):
        errors["email"] = "Please enter a valid email address."
    if not data["message"]:
        errors["message"] = "Please write a message."
    if errors:
        return jsonify(ok=False, errors=errors), 400
    try:
        save_form(app.config, table, data)
    except Exception as exc:  # database down / wrong password etc.
        app.logger.error("Database error: %s", exc)
        return jsonify(ok=False, errors={"form": "Sorry, we could not save your message. Please try again later."}), 500
    return jsonify(ok=True, message="Thank you! Your message has been sent.")


@app.post("/api/contact")
def api_contact():
    return handle_form("contact_messages")


@app.post("/api/quote")
def api_quote():
    return handle_form("quote_requests")


if __name__ == "__main__":
    app.run(debug=True)
