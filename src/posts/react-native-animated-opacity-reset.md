---
title: "Animated views that vanish after their entrance in React Native"
description: "Our onboarding blocks faded in, then disappeared. How a native-driver animation and a React commit disagreed about opacity, and how we settled it."
topic: "Animation bug"
work: "December 2026"
date: 2026-12-23
order: 3
---
In our onboarding, cards slide in and fade from transparent to visible. Sometimes a card arrived, then was gone. The screen showed an empty space where the question should have been.

## Two owners for one value

The entrance was a classic: an `Animated.Value` from 0 to 1 that drives the opacity, with `useNativeDriver: true`.

With the native driver, the animation runs on the native side and React does not follow along. As far as React knows, the style still holds the starting value: opacity 0.

Most of the time that is fine. But when something else on the screen re-rendered after the animation, a commit from Fabric, React Native's renderer, could apply the style React knew about. Opacity went back to 0, and nothing was left to animate it.

## The fix: give the value back to React

When the entrance ends, we render the view without the animated style at all.

```tsx
function FadeIn({ delay = 0, style, children }) {
  const [v] = useState(() => new Animated.Value(0));
  const [done, setDone] = useState(false);

  useEffect(() => {
    Animated.timing(v, {
      toValue: 1, duration: 520, delay, useNativeDriver: true,
    }).start(() => setDone(true));
  }, [v, delay]);

  return (
    <Animated.View style={done ? style : [style, { opacity: v }]}>
      {children}
    </Animated.View>
  );
}
```

Two details matter:

- **The callback also fires when the animation is interrupted.** That is what we want: whatever happened, the card ends up visible.
- **The final state is the default state.** Once `done` is true, no animation value can hide the content.

## What we keep from it

An entrance animation should never be the only thing that makes content visible for good. Let it play, then get it out of the way.

This matters more than polish for us. A blank screen in an onboarding is a reason to close the app, and people with ADHD do not owe us a second try.

The fix is ready for the next version, listed in the [release notes](/releases/).
