# Diary authoring rules

## Article files

- Save diary articles under `src/diary/YYYY/MMDD.md`, encoded as UTF-8 without a BOM.
- Start the file with YAML front matter; do not put blank lines or other text before the opening `---`.
- New articles need only `title` and an ISO-formatted `date`. The directory default supplies the layout; do not add a `layout` field.

```yaml
---
title: "記事のタイトル"
date: 2026-06-02
---
```

- Write the body in Markdown. Avoid adding layout markup, inline CSS, or JavaScript.

## Images

- Store image files under `src/images/diary/YYYY/MMDD/`.
- Reference images explicitly in the article using their public path:

```markdown
![画像の説明](/images/diary/2026/0602/photo.jpg)
```

- Do not add placeholder or nonexistent numbered image paths. The diary layout displays existing folder images that are not already referenced in the article.
- Image sizing belongs to `src/diary/diary.css`; keep images within their content width with `max-width: 100%` and `height: auto`.

## Scope and review

- Do not modify other diary entries as part of adding or editing one entry unless specifically requested.
- Preview the generated page with `npm run build` before publishing.
