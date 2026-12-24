
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent.parent

INDEX = ROOT / "index.html"

PAGES = ROOT / "pages"


GLOBAL_SCRIPTS = [

    "assets/vendor/lucide/lucide.min.js",

    "assets/js/components/sidebar.js",

    "assets/js/components/dropdown.js",

    "assets/js/components/search.js",

    "assets/js/components/navbar.js",

    "assets/js/components/ui.js",

    "assets/js/components/form.js",

    "assets/js/components/modal.js",

    "assets/js/components/toast.js",
    "assets/js/components/appearance.js",

]


SCRIPT_PATTERN = re.compile(

    r'<script\b[^>]*\bsrc="([^"]+)"[^>]*>'
    r'\s*</script>',

    re.IGNORECASE

)


SIDEBAR_PATTERN = re.compile(

    r'<aside\s+id="app-sidebar".*?</aside>',

    re.DOTALL

)


NAVBAR_PATTERN = re.compile(

    r'<header\s+class="app-navbar".*?</header>',

    re.DOTALL

)


SEARCH_PATTERN = re.compile(

    r'<dialog\s+id="global-search".*?</dialog>',

    re.DOTALL

)


def extract(pattern, source, name):

    match = pattern.search(source)

    if not match:

        raise RuntimeError(

            f"Unable to find {name} in index.html"

        )

    return match.group(0)


def adjust_paths(content):

    return (

        content

        .replace('"./assets/', '"../assets/')

        .replace('"./pages/', '"./')

        .replace('"./index.html"', '"../index.html"')

    )


def normalize_path(path):

    while path.startswith("../"):

        path = path[3:]

    if path.startswith("./"):

        path = path[2:]

    return path


def sync_page(page, sidebar, navbar, search_dialog):

    content = page.read_text(encoding="utf-8")


    # Skip standalone pages.

    if 'id="app-sidebar"' not in content:

        print(f"Skipped: {page.name}")

        return


    if not SIDEBAR_PATTERN.search(content):

        print(f"Invalid sidebar: {page.name}")

        return


    if not NAVBAR_PATTERN.search(content):

        print(f"Invalid navbar: {page.name}")

        return


    # Collect page-specific scripts.

    page_scripts = []

    excluded = set(GLOBAL_SCRIPTS)

    excluded.add("assets/js/main.js")


    def remove_script(match):

        src = match.group(1)

        normalized = normalize_path(src)


        if normalized in excluded:

            return ""


        if normalized.startswith("assets/"):

            page_scripts.append(match.group(0))

            return ""


        # Preserve unrelated external scripts.

        return match.group(0)


    content = SCRIPT_PATTERN.sub(

        remove_script,

        content

    )


    # Synchronize shared layout.

    content = SIDEBAR_PATTERN.sub(

        lambda _: adjust_paths(sidebar),

        content,

        count=1

    )


    content = NAVBAR_PATTERN.sub(

        lambda _: adjust_paths(navbar),

        content,

        count=1

    )


    content = SEARCH_PATTERN.sub(

        "",

        content

    )


    # Build script order.

    global_scripts = [

        f'<script src="../{src}"></script>'

        for src in GLOBAL_SCRIPTS

    ]


    scripts = "\n".join(

        global_scripts +

        list(dict.fromkeys(page_scripts)) +

        [

            '<script src="../assets/js/main.js"></script>'

        ]

    )


    footer_content = (

        "\n\n" +

        adjust_paths(search_dialog) +

        "\n\n" +

        scripts +

        "\n\n"

    )


    if "</body>" not in content:

        print(f"Missing body closing tag: {page.name}")

        return


    content = content.replace(

        "</body>",

        footer_content + "</body>",

        1

    )


    page.write_text(

        content,

        encoding="utf-8"

    )


    print(f"Synced: {page.name}")


def main():

    source = INDEX.read_text(encoding="utf-8")


    sidebar = extract(

        SIDEBAR_PATTERN,

        source,

        "sidebar"

    )


    navbar = extract(

        NAVBAR_PATTERN,

        source,

        "navbar"

    )


    search_dialog = extract(

        SEARCH_PATTERN,

        source,

        "global search dialog"

    )


    for page in sorted(PAGES.glob("*.html")):

        sync_page(

            page,

            sidebar,

            navbar,

            search_dialog

        )


if __name__ == "__main__":

    main()
