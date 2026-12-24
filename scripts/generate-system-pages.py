
from pathlib import Path
from html import escape
import argparse


# ==========================================
# PROJECT CONFIGURATION
# ==========================================

ROOT = Path(__file__).resolve().parent.parent
PAGES_DIR = ROOT / "pages"


# ==========================================
# SYSTEM PAGE CONFIGURATION
# ==========================================

PAGES = {

    "403.html": {
        "code": "403",
        "title": "Access Forbidden",
        "icon": "shield-ban",
        "description": (
            "You don't have permission to access this page. "
            "Please contact your administrator if you believe "
            "this is a mistake."
        ),
        "action": "back",
        "status": "",
    },

    "404.html": {
        "code": "404",
        "title": "Page Not Found",
        "icon": "file-question",
        "description": (
            "The page you are looking for might have been "
            "removed, renamed, or is temporarily unavailable."
        ),
        "action": "back",
        "status": "",
    },

    "500.html": {
        "code": "500",
        "title": "Internal Server Error",
        "icon": "server-crash",
        "description": (
            "Something went wrong on our end. "
            "Please try again later."
        ),
        "action": "retry",
        "status": "",
    },

    "503.html": {
        "code": "503",
        "title": "Service Unavailable",
        "icon": "cloud-off",
        "description": (
            "Our service is temporarily unavailable. "
            "Please try again in a few moments."
        ),
        "action": "retry",
        "status": "",
    },

    "maintenance.html": {
        "code": "",
        "label": "Scheduled Maintenance",
        "title": "We'll be back soon",
        "icon": "wrench",
        "description": (
            "We're performing scheduled maintenance "
            "to improve your experience. "
            "Thank you for your patience."
        ),
        "action": "retry",
        "status": "Maintenance in progress",
    },

    "coming-soon.html": {
        "code": "",
        "label": "Coming Soon",
        "title": "Something new is coming",
        "icon": "rocket",
        "description": (
            "We're working on something new. "
            "Check back soon for updates."
        ),
        "action": "back",
        "status": "Under development",
    },

}


# ==========================================
# SHARED THEME SCRIPT
# ==========================================

THEME_SCRIPT = """
<script>
    (() => {

        let theme;

        try {

            theme = localStorage.getItem(
                'admin-template-theme'
            );

        } catch {}

        if (theme !== 'light' && theme !== 'dark') {

            theme = window.matchMedia(
                '(prefers-color-scheme: dark)'
            ).matches ? 'dark' : 'light';

        }

        document.documentElement.classList.toggle(
            'dark',
            theme === 'dark'
        );

    })();
</script>
"""


# ==========================================
# COMPONENT GENERATORS
# ==========================================

def render_code(config):

    code = config.get("code", "")

    if code:

        return f"""
        <p class="system-code" aria-hidden="true">
            {escape(code)}
        </p>
        """

    return f"""
    <p class="system-label">
        {escape(config.get("label", ""))}
    </p>
    """


def render_status(config):

    status = config.get("status", "")

    if not status:
        return ""

    dot_class = "system-status-dot"

    if config.get("label") == "Coming Soon":
        dot_class += " is-info"

    return f"""
    <div class="system-status">

        <span class="{dot_class}"
              aria-hidden="true"></span>

        <span>{escape(status)}</span>

    </div>
    """


def render_secondary_action(config):

    if config["action"] == "retry":

        return """
        <button type="button"
                class="btn ui-secondary btn-outline"
                data-system-retry>

            <i data-lucide="refresh-cw"
               aria-hidden="true"></i>

            <span>Try Again</span>

        </button>
        """

    return """
    <button type="button"
            class="btn ui-secondary btn-outline"
            data-system-back>

        <i data-lucide="arrow-left"
           aria-hidden="true"></i>

        <span>Go Back</span>

    </button>
    """


# ==========================================
# HTML PAGE GENERATOR
# ==========================================

def render_page(config):

    title = escape(config["title"])
    description = escape(config["description"])
    icon = escape(config["icon"])

    code = config.get("code", "")

    page_title = (
        f"{code} - {title}"
        if code else title
    )

    accessible_code = (
        f'<span class="sr-only">'
        f'Error {escape(code)}: '
        f'</span>'
        if code else ""
    )

    return f"""<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <meta name="robots"
          content="noindex, follow">

    <meta name="description"
          content="{description}">

    <title>{page_title} | AdminPanel</title>

    {THEME_SCRIPT}

    <link rel="stylesheet"
          href="../assets/css/style.css">

</head>

<body>

    <div class="system-layout">

        <!-- Header -->

        <header class="system-header">

            <a href="../index.html"
               class="system-brand">

                <span class="system-logo"
                      aria-hidden="true">
                    A
                </span>

                <span class="system-brand-name">
                    AdminPanel
                </span>

            </a>

            <button type="button"
                    class="system-theme-toggle navbar-icon-button"
                    data-theme-toggle
                    aria-label="Switch theme"
                    aria-pressed="false">

                <i data-lucide="moon"
                   class="size-5"
                   aria-hidden="true"></i>

            </button>

        </header>

        <!-- Main Content -->

        <main id="main-content"
              class="system-content"
              tabindex="-1">

            <div class="system-container">

                <div class="system-icon"
                     aria-hidden="true">

                    <i data-lucide="{icon}"></i>

                </div>

                {render_code(config)}

                <div class="space-y-3">

                    <h1 class="system-title">
                        {accessible_code}{title}
                    </h1>

                    <p class="system-description">
                        {description}
                    </p>

                </div>

                {render_status(config)}

                <div class="system-actions">

                    <a href="../index.html"
                       class="btn ui-primary">

                        <i data-lucide="house"
                           aria-hidden="true"></i>

                        <span>Back to Dashboard</span>

                    </a>

                    {render_secondary_action(config)}

                </div>

                <p class="system-support">

                    Need assistance?

                    <a href="./help.html">
                        Help Center
                    </a>

                </p>

            </div>

        </main>

        <!-- Footer -->

        <footer class="system-footer">

            &copy;
            <span data-current-year>2026</span>
            AdminPanel. All rights reserved.

        </footer>

    </div>

    <script src="../assets/vendor/lucide/lucide.min.js"></script>
    <script src="../assets/js/pages/system.js"></script>
    <script src="../assets/js/main.js"></script>

</body>

</html>
"""


# ==========================================
# FILE GENERATION
# ==========================================

def main():

    parser = argparse.ArgumentParser(
        description="Generate AdminPanel system pages."
    )

    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite existing system pages."
    )

    args = parser.parse_args()

    PAGES_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    generated = 0
    skipped = 0

    for filename, config in PAGES.items():

        destination = PAGES_DIR / filename

        if destination.exists() and not args.force:

            print(f"[SKIPPED] {filename}")

            skipped += 1

            continue

        destination.write_text(
            render_page(config),
            encoding="utf-8"
        )

        print(f"[CREATED] {filename}")

        generated += 1

    print(
        f"\nCompleted: "
        f"{generated} generated, "
        f"{skipped} skipped."
    )


if __name__ == "__main__":

    main()
