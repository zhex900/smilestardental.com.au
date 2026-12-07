# Blog FAQ schema

Blog posts can optionally include an `faq` array in their existing YAML
frontmatter (between the opening and closing `---` lines):

```yaml
faq:
  - question: "First question shown in the article?"
    answer: "The full answer shown in the article."
  - question: "Another question shown in the article?"
    answer: "The corresponding full answer."
```

This adds one `FAQPage` JSON-LD script to that post, alongside its existing
`BlogPosting` and breadcrumb schemas. Each item becomes a `Question` with an
`acceptedAnswer` of type `Answer`.

This field generates schema only. It does not add an FAQ section, accordion or
other visible layout. Include the same questions and answers in the normal MDX
article body and keep the body and frontmatter in sync. Do not add schema for
questions or answers that visitors cannot read on the page.

Omit `faq` (or use `faq: []`) for posts that do not need FAQ schema. Existing
posts remain unchanged. Use plain text for questions and answers, and quote
strings containing colons or other YAML punctuation. Use `answer: >-` for longer
answers that you want to write over multiple lines.
