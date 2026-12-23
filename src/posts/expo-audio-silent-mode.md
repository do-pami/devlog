---
title: "expo-audio: no sound in silent mode, and sounds that skip"
description: "Two expo-audio bugs with the same symptom: silence. The iPhone mute switch, and calling play() before seekTo() is done. Causes and fixes."
topic: "Audio bug"
work: "December 2026"
date: 2026-12-23
order: 2
---
Our games answer you with sound: one when you are right, another when you are not. Except that sometimes they said nothing. There were two separate bugs.

## Bug 1: the iPhone is in silent mode

By default, `expo-audio` leaves the iOS audio session in a mode that respects the silent switch. For many apps that is right. For us it was confusing: many people keep their phone on silent all day, then open a game whose sounds are turned on in the settings, and hear nothing.

We set the audio mode once, when the app starts:

```ts
import { setAudioModeAsync } from "expo-audio";

setAudioModeAsync({
  playsInSilentMode: true,
  interruptionMode: "mixWithOthers",
}).catch(() => {});
```

`mixWithOthers` matters as much as the first line. Without it, a half-second chime could stop the music someone was using to concentrate.

**This is a choice, not a default to copy.** An app that ignores the silent switch must have its own sound setting, easy to find. Ours does, and it is now the only switch that counts.

## Bug 2: a reused sound does not play

We keep one player per sound and reuse it. In Stroop, a sound that had already played could go missing the next time it was needed. The code looked harmless:

```ts
player.seekTo(0);
player.play();
```

`seekTo` is asynchronous and `play` is not. When `play` ran first, the player was still sitting at the end of its previous playback. It started, reached the end at once, and stopped.

```ts
player
  .seekTo(0)
  .then(() => player.play())
  .catch(() => {});
```

Waiting for the rewind fixed it.

## What we keep from it

- **"No sound" is a symptom with several causes.** Fixing one does not rule out the other.
- **Check what is asynchronous** when you reuse a player for short effects.
- **Test with the silent switch on**, with music playing, and with fast repeated answers.

These fixes are ready for the next version of the app. They are listed in the [release notes](/releases/).
