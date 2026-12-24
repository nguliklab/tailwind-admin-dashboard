
from pathlib import Path
from datetime import datetime
from html import escape
import json
import re


# ==========================================
# CONFIGURATION
# ==========================================

ROOT = Path(__file__).resolve().parent.parent

PAGES_DIR = ROOT / "pages"

PACKAGE_FILE = ROOT / "package.json"

PRODUCT_NAME = "AdminPanel"

CREDIT_NAME = "NgulikLab"

CREDIT_URL = "https://nguliklab.com"

CURRENT_YEAR = datetime.now().year


# ==========================================
# VERSION
# ==========================================

def get_version():

    package = json.loads(
        PACKAGE_FILE.read_text(encoding="utf-8")
    )

    return escape(str(package.get("version", "1.0.0")))


# ==========================================
# FOOTER TEMPLATE
# ==========================================

def render_footer(footer_class, version):

    layout_class = (
        "footer-content"
        if footer_class == "app-footer"
        else "footer-centered"
    )

    return f"""<footer class="{footer_class}">

    <div class="{layout_class}">

        <p class="footer-copyright">
            &copy; <span data-current-year>{CURRENT_YEAR}</span>
            {PRODUCT_NAME}. Developed by

            <a
                href="{CREDIT_URL}"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-credit"
            >{CREDIT_NAME}</a>.
        </p>

        <span class="footer-version">
            Version {version}
        </span>

    </div>

</footer>"""


# ==========================================
# DETECT PAGE TYPE
# ==========================================

def detect_footer_class(content):

    if re.search(
        r'class=["\'][^"\']*\bauth-layout\b',
        content
    ):
        return "auth-footer"

    if re.search(
        r'class=["\'][^"\']*\bsystem-layout\b',
        content
    ):
        return "system-footer"

    if re.search(
        r'id=["\']app-sidebar["\']',
        content
    ):
        return "app-footer"

    return "footer-centered"


# ==========================================
# UPDATE PAGE
# ==========================================

def update_page(file, version):

    content = file.read_text(encoding="utf-8")

    footer_class = detect_footer_class(content)

    footer = render_footer(
        footer_class,
        version
    )

    pattern = re.compile(
        r"<footer\b[^>]*>.*?</footer\s*>",
        re.IGNORECASE | re.DOTALL
    )

    matches = list(pattern.finditer(content))

    if len(matches) > 1:

        print(
            f"[REVIEW] {file.relative_to(ROOT)}"
            " — Multiple footer elements found."
        )

        return False

    if not matches:

        print(
            f"[REVIEW] {file.relative_to(ROOT)}"
            " — No footer element found."
        )

        return False

    updated_content = pattern.sub(
        lambda match: footer,
        content,
        count=1
    )

    if updated_content == content:

        print(
            f"[UNCHANGED] {file.relative_to(ROOT)}"
        )

        return True

    file.write_text(
        updated_content,
        encoding="utf-8"
    )

    print(
        f"[UPDATED] {file.relative_to(ROOT)}"
    )

    return True


# ==========================================
# MAIN
# ==========================================

def main():

    version = get_version()

    files = [
        ROOT / "index.html",
        *sorted(PAGES_DIR.glob("*.html"))
    ]

    successful = 0

    print("=" * 50)
    print("AdminPanel Footer Synchronization")
    print(f"Version : {version}")
    print(f"Credit  : {CREDIT_NAME}")
    print(f"Website : {CREDIT_URL}")
    print("=" * 50)

    for file in files:

        if update_page(file, version):

            successful += 1

    review = len(files) - successful

    print("=" * 50)

    print(f"Total pages : {len(files)}")
    print(f"Successful  : {successful}")
    print(f"Need review : {review}")

    print("=" * 50)

    if review:

        raise SystemExit(1)


if __name__ == "__main__":

    main()
