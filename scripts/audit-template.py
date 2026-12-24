
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from collections import Counter


ROOT = Path(__file__).resolve().parent.parent

FILES = [
    ROOT / "index.html",
    *sorted((ROOT / "pages").glob("*.html"))
]


class TemplateParser(HTMLParser):

    def __init__(self):

        super().__init__()

        self.ids = []

        self.references = []

        self.controls = []

        self.has_lang = False

        self.has_viewport = False

        self.has_title = False

    def handle_starttag(self, tag, attrs):

        attrs = dict(attrs)

        if tag == "html":

            self.has_lang = bool(attrs.get("lang"))

        if tag == "title":

            self.has_title = True

        if tag == "meta":

            if attrs.get("name") == "viewport":

                self.has_viewport = True

        if attrs.get("id"):

            self.ids.append(attrs["id"])

        for key in ("href", "src"):

            if attrs.get(key):

                self.references.append(

                    (tag, key, attrs[key])

                )

        if attrs.get("aria-controls"):

            self.controls.extend(

                attrs["aria-controls"].split()

            )


def resolve_reference(file, value):

    url = urlsplit(value)

    if url.scheme or url.netloc:

        return None

    if not url.path:

        return None

    path = unquote(url.path)

    if path.startswith("/"):

        return ROOT / path.lstrip("/")

    return file.parent / path


def audit_file(file):

    issues = []

    parser = TemplateParser()

    parser.feed(

        file.read_text(encoding="utf-8")

    )

    if not parser.has_lang:

        issues.append("Missing html lang attribute")

    if not parser.has_viewport:

        issues.append("Missing viewport meta tag")

    if not parser.has_title:

        issues.append("Missing page title")

    counts = Counter(parser.ids)

    for value, count in counts.items():

        if count > 1:

            issues.append(

                f"Duplicate ID: {value} ({count})"

            )

    for tag, key, value in parser.references:

        try:

            target = resolve_reference(file, value)

        except ValueError:

            issues.append(f"Invalid URL: {value}")

            continue

        if target is None:

            continue

        if not target.exists():

            issues.append(

                f"Broken {key}: {value}"

            )

    for control in parser.controls:

        if control not in counts:

            issues.append(

                f"Missing aria-controls target: {control}"

            )

    return issues


def main():

    total_issues = 0

    passed = 0

    for file in FILES:

        if not file.exists():

            print(f"[MISSING] {file.name}")

            total_issues += 1

            continue

        relative = file.relative_to(ROOT)

        issues = audit_file(file)

        if not issues:

            print(f"[PASS] {relative}")

            passed += 1

            continue

        print(f"[REVIEW] {relative}")

        for issue in issues:

            print(f"  - {issue}")

        total_issues += len(issues)

    print("\n" + "=" * 45)

    print(f"Pages scanned : {len(FILES)}")

    print(f"Pages passed  : {passed}")

    print(f"Issues found  : {total_issues}")

    print("=" * 45)

    return 1 if total_issues else 0


if __name__ == "__main__":

    raise SystemExit(main())
