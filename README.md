# Dopamind devlog

The source of **[do-pami.github.io/devlog](https://do-pami.github.io/devlog/)**, where we write about building [Dopamind](https://dopamindadhd.com/), an app of short focus games for adults with ADHD.

## Articles

- [The 416 MB brain: a react-native-svg crash on Android](https://do-pami.github.io/devlog/react-native-svg-android-crash/)
- [expo-audio: no sound in silent mode, and sounds that skip](https://do-pami.github.io/devlog/expo-audio-silent-mode/)
- [Animated views that vanish after their entrance in React Native](https://do-pami.github.io/devlog/react-native-animated-opacity-reset/)
- [One Text component for text size and high contrast](https://do-pami.github.io/devlog/text-size-high-contrast-react-native/)
- [Four browser games without a countdown](https://do-pami.github.io/devlog/designing-untimed-browser-games/)
- [Dopamind 1.0: four short games for ADHD brains](https://do-pami.github.io/devlog/dopamind-1-0/)
- [Release notes](https://do-pami.github.io/devlog/releases/)

## Add an article

Create `src/posts/my-article.md`. The file name becomes the address.

```md
---
title: "A title that says what the reader will find"
description: "One or two sentences, shown in search results."
topic: "Android bug"
work: "January 2027"
date: 2027-01-15
---
Your text in Markdown.
```

Push to `main` and the site updates by itself. To preview it first:

```sh
npm install
npm run dev
```

Found a mistake, or a better fix than ours? Open an issue.
