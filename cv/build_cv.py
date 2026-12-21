"""
ATS-friendly CV for Mahmoud Mokhtar.
Single column, real selectable text, standard section headings, no tables or images.
Run: python cv/build_cv.py  ->  writes cv/Mahmoud_Mokhtar_CV.pdf
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (HRFlowable, KeepTogether, ListFlowable, ListItem,
                                Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle)

OUT = Path(__file__).with_name("Mahmoud_Mokhtar_CV.pdf")
FONTS = Path("C:/Windows/Fonts")
pdfmetrics.registerFont(TTFont("Cal", str(FONTS / "calibri.ttf")))
pdfmetrics.registerFont(TTFont("Cal-B", str(FONTS / "calibrib.ttf")))
pdfmetrics.registerFont(TTFont("Cal-I", str(FONTS / "calibrii.ttf")))
pdfmetrics.registerFont(TTFont("Cal-BI", str(FONTS / "calibriz.ttf")))
pdfmetrics.registerFontFamily("Cal", normal="Cal", bold="Cal-B", italic="Cal-I", boldItalic="Cal-BI")

NAVY = HexColor("#1F3A68")
TEXT = HexColor("#1A1A1A")
LINK = HexColor("#1F4E9C")

BASE = 9.2
s_name = ParagraphStyle("name", fontName="Cal-B", fontSize=20, leading=23, textColor=NAVY, alignment=TA_CENTER)
s_role = ParagraphStyle("role", fontName="Cal-B", fontSize=11.5, leading=14, textColor=TEXT, alignment=TA_CENTER)
s_contact = ParagraphStyle("contact", fontName="Cal", fontSize=9, leading=11.6, textColor=TEXT, alignment=TA_CENTER)
s_h = ParagraphStyle("h", fontName="Cal-B", fontSize=11.2, leading=13.5, textColor=NAVY, spaceBefore=4.5)
s_body = ParagraphStyle("body", fontName="Cal", fontSize=BASE, leading=11.4, textColor=TEXT, alignment=TA_JUSTIFY)
s_bullet = ParagraphStyle("bullet", parent=s_body, alignment=0)
s_job = ParagraphStyle("job", fontName="Cal-B", fontSize=10, leading=12.5, textColor=TEXT)
s_date = ParagraphStyle("date", fontName="Cal-B", fontSize=10, leading=12.5, textColor=NAVY, alignment=2)
s_sub = ParagraphStyle("sub", fontName="Cal-I", fontSize=BASE, leading=11.2, textColor=TEXT)

PAGE_W = A4[0] - 2 * 15 * mm - 12  # frame padding


def link(url, label=None):
    return f'<link href="{url}" color="#1F4E9C"><u>{label or url.split("://", 1)[-1].rstrip("/")}</u></link>'


def heading(title):
    return [Paragraph(title.upper(), s_h),
            HRFlowable(width="100%", thickness=0.9, color=NAVY, spaceBefore=1, spaceAfter=3)]


def bullets(items, style=s_bullet):
    return ListFlowable(
        [ListItem(Paragraph(t, style), leftIndent=11, bulletColor=TEXT) for t in items],
        bulletType="bullet", start="\u2022", bulletFontName="Cal", bulletFontSize=8.5,
        leftIndent=11, bulletOffsetY=-0.5, spaceBefore=1, spaceAfter=1)


def title_row(left, right):
    t = Table([[Paragraph(left, s_job), Paragraph(right, s_date)]], colWidths=[PAGE_W * 0.72, PAGE_W * 0.28])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    return t


PLAY = "https://play.google.com/store/apps/details?id="
story = [
    Paragraph("MAHMOUD MOKHTAR", s_name),
    Paragraph("Full-Stack Mobile Developer | Flutter &amp; Python (FastAPI)", s_role),
    Spacer(1, 2),
    Paragraph("10th of Ramadan City, Sharqia, Egypt &nbsp;|&nbsp; +20 101 790 0067 &nbsp;|&nbsp; "
              + link("mailto:Mahmoudmokhtar2001@gmail.com", "Mahmoudmokhtar2001@gmail.com"), s_contact),
    Paragraph(link("https://eng-mahmoud-mokhtar.github.io/Portfolio/")
              + " &nbsp;|&nbsp; " + link("https://www.linkedin.com/in/mahmoud-mokhtar-817836436/", "linkedin.com/in/mahmoud-mokhtar-817836436")
              + " &nbsp;|&nbsp; " + link("https://github.com/Eng-Mahmoud-Mokhtar", "github.com/Eng-Mahmoud-Mokhtar"), s_contact),
    Spacer(1, 0),
]

story += heading("Professional Summary")
story.append(Paragraph(
    "Full-stack mobile developer with 3+ years of experience shipping production apps with Flutter and Dart, and "
    "REST APIs with Python, FastAPI, MySQL, and PostgreSQL. Founder of HULK FITNESS, my own fitness business, where I "
    "built the app, admin dashboard, backend, billing, and AI features end to end. Apps live on Google Play, former "
    "Flutter team lead, B.Sc. in Artificial Intelligence.", s_body))

story += heading("Work Experience")
story += [
    title_row("Flutter Developer", "Aug 2025 – Present"),
    Paragraph("Comma | Egypt", s_sub),
    bullets(["Develop and optimize Flutter apps integrated with REST APIs, improving performance and fixing critical bugs.",
             "Collaborate with backend and design teams to deliver new features and stable releases."]),
    Spacer(1, 2),
    title_row("Team Lead – Flutter Development", "Oct 2023 – Apr 2025"),
    Paragraph("Trend Social | Egypt", s_sub),
    bullets(["Led a Flutter team delivering scalable, high-performance apps for multiple clients.",
             "Reviewed code and set Clean Architecture and state management standards; improved UI/UX and performance."]),
    Spacer(1, 2),
    title_row("Founder &amp; Full-Stack Developer – HULK FITNESS", "Own Business | Egypt"),
    bullets([
        "Own and run HULK FITNESS, a fitness coaching business, and built the entire product myself. Coming soon on Google Play.",
        "<b>Mobile app (Flutter):</b> calories and macros (BMR / TDEE), AI food recognition and meal logging, coach-built "
        "workout and nutrition plans, smart training engine, progress reports, referrals, and Arabic / English.",
        "<b>Admin dashboard (Flutter Web):</b> users and memberships, revenue and finance reports, analytics, ads, "
        "referrals and rewards, AI settings, feature access, app content, and system health.",
        "<b>Backend (Python, FastAPI, MySQL):</b> REST API with SQLAlchemy, JWT and OTP auth, rate limiting, Google Play "
        "Billing for Prime subscriptions, server-verified memberships, and offline-first multi-device sync with automated tests.",
    ]),
    Spacer(1, 2),
    title_row("Flutter Developer &amp; Python Backend Developer", "Freelance | Remote"),
    bullets(["Built custom mobile apps and Python FastAPI backends for clients, including AI-driven features.",
             "Publish and maintain live apps on Google Play: app signing, AAB / APK release builds, internal and closed "
             "testing tracks, store listings, and Google Play policy compliance."]),
]

story += heading("Projects")
story.append(bullets([
    "<b>Manarah</b> – " + link(PLAY + "com.mahmoud.manarah2", "Live on Google Play") + ". Islamic app: offline Quran, "
    "prayer times, Qibla, Azkar, and native Kotlin Adhan alerts.",
    "<b>My Tasks</b> – " + link(PLAY + "com.mahmoudmokhtar.mytasks", "Live on Google Play") + ". Ad-free daily task "
    "manager with a daily goal tracker and light / dark themes.",
    "<b>Shakalista</b> – " + link("https://shakalista.com/", "Live website") + ". Bilingual (Arabic / English) brand "
    "website and landing pages with an interactive Egypt travel map.",
    "<b>Tawq Al-Najah</b> – Multi-vendor marketplace for vendors, shops, and charities with inventory, orders, and online payments.",
    "<b>Kayan &amp; Manager</b> – Sports platform for field booking, gyms, and trainers, plus a business app for sales and ads.",
    "<b>OEMDOC</b> – Car spare parts marketplace (Syria, Lebanon, Jordan): chassis number checks, parts trading, and delivery tracking.",
    "<b>Building Knowledge (BK)</b> – Real estate super app connecting customers with brokers, contractors, and engineers.",
    "<b>Cashier</b> – Café POS and management desktop system, deployed on-site: orders, tables, inventory, and reports.",
    "<b>YIACO</b> – Valet parking platform with customer and driver apps, barcode car tracking, and real-time status updates.",
    "<b>Tamanena</b> – Islamic app with Quran text and audio, location-based prayer times, Hadith, Azkar, and Tasbih.",
    "<b>Skin Scan Tech</b> – Graduation project. AI-assisted skin image analysis with a medical chatbot.",
    "<b>Lumpy Skin Disease</b> – Graduation project. AI-assisted detection of Lumpy Skin Disease in cattle from images.",
]))

story += heading("Technical Skills")
story.append(bullets([
    "<b>Mobile:</b> Flutter, Dart, Flutter Web, Flutter Desktop, Kotlin (native modules), Firebase, Push Notifications, Localization",
    "<b>Architecture &amp; State:</b> Clean Architecture, MVVM, Bloc / Cubit, Provider, GetX, GoRouter, offline-first sync",
    "<b>Backend:</b> Python, FastAPI, REST API design, SQLAlchemy, Pydantic, JWT &amp; OTP authentication, Swagger / OpenAPI",
    "<b>Databases:</b> MySQL, PostgreSQL, SQLite, Firebase Firestore, ERD modeling and normalization",
    "<b>AI:</b> AI food and image recognition, AI chat assistants, AI API integration",
    "<b>Payments &amp; Publishing:</b> Google Play Billing, payment gateways, Google Play Console, release management",
    "<b>Web &amp; Tools:</b> HTML5, CSS3, JavaScript, Git, GitHub, Postman, Figma, Android Studio, VS Code",
]))

story += heading("Education")
story += [
    title_row("B.Sc. in Artificial Intelligence Science", "2020 – 2024"),
    Paragraph("Faculty of Artificial Intelligence, Kafr El Sheikh University | Grade: Very Good", s_sub),
]

story += heading("Languages &amp; Soft Skills")
story.append(Paragraph("<b>Languages:</b> Arabic (Native), English (Intermediate) &nbsp;|&nbsp; "
                       "<b>Soft Skills:</b> Team Leadership, Problem Solving, Communication, Teamwork", s_body))

doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm,
                        topMargin=10 * mm, bottomMargin=9 * mm,
                        title="Mahmoud Mokhtar - Full-Stack Mobile Developer CV", author="Mahmoud Mokhtar",
                        subject="Flutter, Python, FastAPI, Full-Stack Mobile Developer",
                        keywords="Flutter, Dart, Python, FastAPI, MySQL, PostgreSQL, Mobile Developer, Backend Developer")
doc.build(story)
print(OUT)
