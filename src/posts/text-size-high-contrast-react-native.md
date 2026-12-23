---
title: "One Text component for text size and high contrast"
description: "How we added a text size setting and a high contrast mode to every screen of a React Native app, by replacing a single component."
topic: "Accessibility"
work: "November 2026"
date: 2026-12-23
order: 4
---
Dopamind has a dark interface with soft grey secondary text. It is calm, and for some people it is hard to read. We wanted two settings, text size and high contrast, that work everywhere, not on the three screens we would remember to update.

## Replace the component, not the styles

Our screens imported `Text` from React Native in about forty files. We wrote our own `Text`, with the same props, and changed the imports.

```tsx
import { StyleSheet, Text as RNText } from "react-native";

const SCALE = { normal: 1, large: 1.15, xlarge: 1.3 };
const MAX_SCALED = 24;

export function Text({ style, ...props }) {
  const { textSize, contrast } = useA11y();
  const flat = StyleSheet.flatten(style) ?? {};
  const extra = {};

  if (flat.fontSize && flat.fontSize < MAX_SCALED) {
    extra.fontSize = flat.fontSize * SCALE[textSize];
    if (flat.lineHeight) extra.lineHeight = flat.lineHeight * SCALE[textSize];
  }
  if (contrast && LIGHTER[flat.color]) extra.color = LIGHTER[flat.color];

  return <RNText {...props} style={[style, extra]} />;
}
```

This is a simplified version of ours, but the idea is all there: read the final style, adjust two things, pass the rest through.

## Three decisions

**We do not enlarge everything.** Titles and the big numbers in the games are already easy to read. Scaling them breaks layouts and helps nobody, so anything at 24 or above stays as it is.

**Line height follows font size.** Forget it and larger text overlaps itself, which is worse than small text.

**High contrast changes the greys, not the design.** Only the secondary greys get lighter. The colors that carry meaning in a game stay put, because in Stroop the color *is* the question.

## What we keep from it

- Wrap `Text` on day one. We did it later, and the commit touched about forty files.
- A setting that works on most screens is a bug report waiting to happen.
- Accessibility settings are also comfort settings. A tired brain at 11 p.m. likes larger text too.
