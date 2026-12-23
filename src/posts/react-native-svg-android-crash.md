---
title: "The 416 MB brain: a react-native-svg crash on Android"
description: "Scaling a large SVG crashed our app on Android. Why react-native-svg turned it into a 416 MB bitmap, and the small change that fixed it."
topic: "Android bug"
work: "November 2026"
date: 2026-12-23
order: 1
---
When you start a game in Dopamind, a brain grows from the button you pressed until it fills the screen. On Android, it crashed the app.

## What we had

To cover the whole screen from any starting point, the brain had to be huge. So we drew it huge, 3,400 dp wide, and animated its scale from 0 to 1.

```tsx
const SIZE = 3400;

<Animated.View style={{ transform: [{ scale }] }}>
  <Svg width={SIZE} height={SIZE} viewBox="0 0 400 400">
    <Path d={outline} fill={color} />
  </Svg>
</Animated.View>
```

An SVG is a few lines of text, so the size felt free. It is not.

## Why it crashed

On Android, `react-native-svg` draws the SVG into a bitmap **the size of its view**. The scale is applied afterwards, so it does not matter that the brain starts invisible: the bitmap is full size from the first frame.

On a phone with a pixel density of 3:

- 3,400 dp × 3 = 10,200 pixels per side
- 10,200 × 10,200 × 4 bytes = **416 MB**

Android refuses to draw a bitmap that large. The limit we hit was 100 MB.

## The fix

Draw it four times smaller, and let the transform do the rest.

```tsx
const SIZE = 850;
const GROW = 4;

const grow = scale.interpolate({ inputRange: [0, 1], outputRange: [0, GROW] });
```

The brain covers the same area on screen. The bitmap is now 2,550 pixels per side, about 26 MB: sixteen times less, because memory follows the square of the size.

The edges are a little softer at full scale. It is a flat shape that crosses the screen in a moment, so nobody sees it.

## What we keep from it

- **The layout size of an SVG has a memory cost on Android**, whatever its scale.
- **Do the math in pixels, not in dp.** Multiply by the density, square it, then by 4 bytes.
- **Test big transitions on a dense Android screen**, not only on the simulator at hand.

This was with `react-native-svg` 15. If a later version behaves differently, tell us in the issues and we will update this note.
