# Theme

The real values are in `src/app/globals.css`: light under `:root`, dark under
`html.dark`. If this page disagrees with it, that file is right. When a value
changes there, change it here in the same commit.

## Colours

| Name | Light | Dark | Used for |
|---|---|---|---|
| `--background` | `#d5d9e2` | `#2c2f3e` | The page, and the groove of the nav bar and scroll rail |
| `--card-bg` | `#eef0f2` | `#3a3f53` | The main panel and the cards |
| `--button-bg` | `#f0f1f4` | `#5f6478` | The nav pill, secondary buttons, the scroll rail's cap |
| `--foreground` | `#404043` | `#fafafd` | Text |
| `--border-color` | `#e0e0e3` | `#5f647855` | Thin borders |
| Accent | `#C30B4E` | `#FF90E8` | The main action, links, project tags, the scrollbar |

The accent isn't a CSS variable. It is `light-accent` and `dark-accent` in
`tailwind.config.js`, used as `text-light-accent dark:text-dark-accent`.

Use the others as variables: `bg-[var(--card-bg)]`.

### Neutral boxes

| Class | Light | Dark | Used for |
|---|---|---|---|
| `detail-box` | black at 4% | white at 5% | A flat box around details, inside a card |
| `chip` | black at 6% | white at 8% | A label that can't be clicked |
| `chip-accent` | accent at 20% | accent at 20% | Project tags |

## Shadows

Light comes from the top left. Each shadow has a light and a dark version in
`globals.css`, and a class with the same name (`shadow-panel`).

| Name | Looks | Used for |
|---|---|---|
| `--shadow-main` | Pressed in | The main panel |
| `--shadow-panel` | Raised, soft edge | Cards |
| `--shadow-panel-active` | Pressed in | An experience card while it's open |
| `--shadow-card` | Raised high | Project cards that flip |
| `--shadow-navbar` | A groove | The nav bar and the scroll rail |
| `--shadow-pill` | A raised pill | The active tab |
| `--shadow-hover` | A small lift | Things that can be clicked, on hover |

**The rule for pills:** raised or filled can be clicked, flat is information.
`pill-button` is the main action, `pill-link` a secondary one.

## Corners

| Class | Radius | Used for |
|---|---|---|
| `rounded-shell` | 1.75rem | The main panel |
| `rounded-card` | 1rem | Cards |
| `rounded-box` | 0.75rem | A flat box inside a card |
| `rounded-inset` | 0.5rem | Small things inside a box |
| `rounded-full` | | Pills, chips and round buttons |

## Type

Bricolage Grotesque, the variable font in `public/fonts`. The whole page is
**expanded** (125% width) unless something says otherwise.

| Class | Weight | Width |
|---|---|---|
| `text-hero` | 900 | 125% |
| `text-heading` | 700 | 125% |
| `text-subheading` | 600 | 100% |
| `text-body` | 400 | 100% |
| `text-caption` | 500 | 75% |

The root size is 14px up to 640px wide and 15px up to 1023px. From 1024px it
grows with the screen, from 14px to 16px.

## Light and dark

`ThemeContext.tsx` puts the class `dark` on `<html>`. It uses the choice saved
in `localStorage` under `theme`, then the system's setting.

## Colours that aren't part of the theme

| Where | Light | Dark |
|---|---|---|
| Scrollbar, on hover | `#a30b3a` | `#ff6edf` |
| Theme button: sun, moon | `#FFB74D` | `#90CAF9` |
| About: place | `#EF7D6E` | `#FFB4A9` |
| About: phone | `#5DB98A` | `#9DDBB0` |
| About: email | `#7A9EF0` | `#AFC6FF` |
| Repo stars | `#FFC107` | `#FFD54F` |
| Repo forks | `#009688` | `#4DB6AC` |
| Project: degree icon | `#3F51B5` | `#7986CB` |
| `--linkedin-blue` | `#0077B5` | `#0077B5` |
| `--linkedin-blue-light`, small text on hover | | `#4ba3d9` |
| GitHub calendar, none to most | `#ebedf0` `#9be9a8` `#40c463` `#30a14e` `#216e39` | `#30344a` `#0e4429` `#006d32` `#26a641` `#39d353` |
| Loading bird: crest | `#C30B4E` | `#D078C0` |
| Loading bird: face | `#fff2ff` | `#f5f5f5` |
| Loading bird: cheek | `#e7e7e7` | `#d0d0d0` |
| Loading bird: upper beak | `#f7ce42` | `#ffd700` |
| Loading bird: lower beak | `#f7a500` | `#ff8c00` |
| Loading bird: eye | `#18233e` | `#18233e` |

The activity graph's colours are at the top of `ActivityGraph.tsx`, and each
project picture's background is in `src/data/projects.json`.
