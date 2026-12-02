import json
import sys
from html import escape
from pathlib import Path


def render(comments):
    if not comments:
        return '<p class="feedback-status">还没有留言。</p>'

    items = []
    for entry in sorted(comments, key=lambda row: row["id"], reverse=True)[:10]:
        author = escape((entry.get("user") or {}).get("login") or "GitHub 用户")
        body = escape(entry["body"] or "")
        created = escape(entry["created_at"])
        url = f'https://github.com/nOBS1/nOBS1.github.io/issues/1#issuecomment-{int(entry["id"])}'
        items.append(
            f'<li><strong>{author}</strong><a href="{url}">'
            f'<time datetime="{created}">{created[:10]}</time></a><p>{body}</p></li>'
        )
    return '<ul class="comments" aria-label="最近玩家留言">' + "".join(items) + "</ul>"


if __name__ == "__main__":
    page, snapshot = map(Path, sys.argv[1:])
    pages = json.loads(snapshot.read_text(encoding="utf-8"))
    comments = [entry for batch in pages for entry in batch]
    start, end = "<!-- player-comments -->", "<!-- /player-comments -->"
    before, original = page.read_text(encoding="utf-8").split(start)
    _, after = original.split(end)
    page.write_text(before + start + "\n      " + render(comments) + "\n      " + end + after,
                    encoding="utf-8")
