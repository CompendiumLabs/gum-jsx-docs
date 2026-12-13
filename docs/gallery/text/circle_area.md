---
category: geometry
description: "A three-step proof doubles as a slide deck."
---

# The area of a circle

In Studio, open **Params** and advance `page` from 1 to 3. Increase `pairs`
on the last page. The curved edges flatten as the sectors get thinner, giving
a rectangle of width πr and height r.

The [Interact](../../elements/text/Interact.md) shows one step at a time.
For a three-page PDF or PPTX, replace `return story` with the following code.
Each call returns an ordinary [Page](../../elements/text/Page.md), so the
[Document](../../elements/text/Document.md) keeps the same sector count
on every slide.

```jsx
return (
  <Document title="The area of a circle">
    {[1, 2, 3].map(page => story.render({ page }))}
  </Document>
)
```
