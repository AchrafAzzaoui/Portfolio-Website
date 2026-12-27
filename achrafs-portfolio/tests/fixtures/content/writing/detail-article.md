---
title: A field guide to the reading layout
description: A test-only article for checking a long reading page in a real browser.
slug: detail-article
published: 2026-03-05
updated: 2026-11
format: article
tags: [engineering, ai]
related: [work/detail-project, work/signlingo]
---

An editorial page has several jobs. It introduces a topic, provides context for the reader, and leaves room for examples without interrupting the argument. This fixture puts a heading, figure, footnote, and long code sample into the same page so the browser can exercise their interactions. It stays outside the published collection.

## What goes in the header?

The title describes the subject, and the deck sets expectations in one or two lines. A date says when the text first appeared. An update date can indicate that the content was revised. The date is not a substitute for scope: a project description and an essay still need to say what the reader will learn.

The header stays separate from the body so links to sections can take someone directly to the material they came to read. A reader who follows one of those links should still be able to find the article title by scrolling back up or by opening the page without the fragment. When a link lands in the middle of a piece, the surrounding headings should make sense out of context.

### Text and résumé

A language may use accented letters in ordinary words. A heading with one of those letters provides a useful check that the fragment in the browser still points to the right section when it is encoded for the address bar.

## Code and evidence

Code should get its own space. The lines may be wider than the reading column, especially when they include paths, long values, or output meant to be copied. Outside code, the prose should continue to wrap at a comfortable width. A caption carries context that is useful to everyone; the image description identifies what can be seen.[^measure]

```typescript
const preview = { path: "/writing/detail-article", fragment: "section-code-and-evidence", concise: false, description: "This deliberately long line needs horizontal scrolling on a narrow device without widening the page or hiding the end of the code sample." };
```

![Portrait used by the portfolio](/profile.png "The image title is rendered as this figure caption.")

| Surface | A column with a deliberately long heading | A third column for results |
| --- | --- | --- |
| Article | `wide-value-that-fills-the-available-reading-measure` | Checked in the browser |

## What goes in the header?

This duplicated heading checks that the renderer and the outline agree on which link belongs to which section. Without unique fragments, the second section would point to the first, making the outline unreliable. This also helps distinguish link behavior from ordinary scrolling: both labels are the same, but the address should be different.

A reader might follow a section link, learn what they need, and then use the browser's Back command. The reader should return to the previous scroll position without needing to start over. On a smaller screen the contents control gets less room, so the list opens only when asked and the heading should not disappear behind the control.

Finally, an article can point to related material without mixing recommendations into the main argument. This page links to a short project overview and to a project already present on the portfolio. There is no need to duplicate those descriptions here, because each project already has a stable address that can be shared.

[^measure]: Reading measure is the width of a line of text, commonly described as an approximate number of characters.
