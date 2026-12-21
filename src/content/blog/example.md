---
type: blog-post
visible: false
date: '2026-11-30'
title: Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit
subtitle: >-
  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim
  ad minim veniam quis nostrud exercitation.
summary: >
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dummy entry used to
  smoke-test the entries page, exercising every EntryView field: subtitle,
  author, technologies, tags, date, summary, carousel, store links, and GitHub
  link.
author: z4gon
aliases: [dummy-entry-old]
technologies: [UnityEngine, GodotEngine]
tags:
  [
    Unity,
    Godot,
    Shader,
    'Compute Shader',
    'VFX Graph',
    'Render Pipeline',
    '3D Modeling',
  ]
thumbnail:
  imageUrl: /res/images/dummy-entry.png
metaImageUrl: /res/images/dummy-entry.png
gitHubUrl: https://github.com/z4gon/z4gon.github.io
storeUrls:
  apple-app-store: https://example.com/app
  google-play-store: https://example.com/play
  itch.io: https://example.com/itch
externalLinks:
  'Foo Bar': https://google.com/
  'Alice Bob': https://google.com/
carousel:
  imagesUrls:
    - https://images.unsplash.com/photo-1506744038136-46273834b3fb
    - https://images.unsplash.com/photo-1542273917363-3b1817f69a2d
    - https://images.unsplash.com/photo-1501854140801-50d01698950b
  videosUrls:
    - https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm
    - https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm
  youtubeIds:
    - SGP6Y0Pnhe4
---

Lorem ipsum dolor sit amet, **consectetur adipiscing elit**, sed do eiusmod
tempor incididunt ut `labore et dolore magna aliqua`. Ut enim ad minim veniam,
quis nostrud exercitation `ullamco` laboris nisi ut aliquip ex ea commodo
consequat.

## Sections

---

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.

### Nested Headings

- Lorem ipsum dolor sit amet, consectetur adipiscing elit.
- Sed do eiusmod tempor incididunt ut labore:
  - Ut enim ad minim veniam.
  - Quis nostrud exercitation ullamco laboris.
- Nisi ut aliquip ex ea commodo consequat.

#### Deeper Heading

1. Lorem ipsum dolor sit amet.
2. Consectetur adipiscing elit:
   1. Sed do eiusmod tempor.
   2. Incididunt ut labore.
3. Ut enim ad minim veniam.

> Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
> dolore eu fugiat nulla pariatur.

| Technology | Language | Category |
| ---------- | -------- | -------- |
| Unity      | C#       | Game Dev |
| Unreal     | C++      | Game Dev |
| Godot      | GDScript | Game Dev |

| Size   | Class          | Alignment classes    |
| ------ | -------------- | -------------------- |
| Small  | `media-small`  | `align-left`/`right` |
| Medium | `media-medium` | `align-left`/`right` |
| Large  | `media-large`  | `align-left`/`right` |

```ts
const loremIpsum = (words: string[]): string => {
  return words.join(' ')
}

console.log(loremIpsum(['dolor', 'sit', 'amet']))
```

```cs
private void OnPan(InputValue value) => panAmount = value.Get<Vector2>();
```

## Media

---

All size and alignment combinations, using the carousel images:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="left" caption="Small, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" caption="Small, centered"}

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" caption="Small, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

::image[https://images.unsplash.com/photo-1542273917363-3b1817f69a2d]{size="medium" align="left" caption="Medium, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

::image[https://images.unsplash.com/photo-1542273917363-3b1817f69a2d]{size="medium" caption="Medium, centered"}

::image[https://images.unsplash.com/photo-1542273917363-3b1817f69a2d]{size="medium" align="right" caption="Medium, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

::image[https://images.unsplash.com/photo-1501854140801-50d01698950b]{size="large" align="left" caption="Large, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

::image[https://images.unsplash.com/photo-1501854140801-50d01698950b]{size="large" caption="Large, centered"}

::image[https://images.unsplash.com/photo-1501854140801-50d01698950b]{size="large" align="right" caption="Large, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

::clear

## Videos

---

All size and alignment combinations, using an embedded video:

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="small" align="left" caption="Small, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="small" caption="Small, centered"}

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="small" align="right" caption="Small, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="medium" align="left" caption="Medium, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="medium" caption="Medium, centered"}

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="medium" align="right" caption="Medium, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="large" align="left" caption="Large, floated left"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="large" caption="Large, centered"}

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="large" align="right" caption="Large, floated right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
cillum dolore eu fugiat nulla pariatur.

::clear

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="full" caption="Full width"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris.

::youtube[bChytx8PHvU]

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor
in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
pariatur, excepteur sint occaecat cupidatat non proident.

::youtube[p5N5oikFWE8]

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
consequat.

---

Caption, credit, alt combinations:

No caption, no alt — bare figure:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Alt only — no figcaption, alt set explicitly:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" alt="Explicit alt only"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Caption only — alt falls back to the caption:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" caption="Caption only"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Credit only — figcaption holds just the "credit" link:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" creditUrl="https://example.com"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Caption + credit — caption text, then the link:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" caption="Caption with credit" creditUrl="https://example.com"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Caption + credit + alt — all three, alt wins over caption:

::image[https://images.unsplash.com/photo-1506744038136-46273834b3fb]{size="small" align="right" caption="Caption with credit and alt" creditUrl="https://example.com" alt="Explicit alt wins"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

Video with caption + credit — same as images:

::video[https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Time_Lapse_of_New_York_City.ogv/Time_Lapse_of_New_York_City.ogv.240p.vp9.webm]{size="small" align="right" caption="Video caption with credit" creditUrl="https://example.com"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.

::clear

---

Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
deserunt mollit anim id est laborum.
