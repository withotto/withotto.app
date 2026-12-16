---
name: With Otto
description: The marketing site for With Otto's bookkeeping tools, styled like a well-kept ledger.
colors:
  primary: "#02ac8a"
  primary-strong: "#105e59"
  primary-soft: "#e9f2e1"
  primary-accent: "#e4eddb"
  primary-medium: "#a1b58f"
  default: "#2c3b2a"
  default-soft: "#696969"
  surface: "#ffffff"
  muted-soft: "#f9fafb"
  muted-strong: "#e5e7eb"
  terracotta: "#e67d5f"
  terracotta-strong: "#a84f35"
  terracotta-soft: "#faf3f0"
typography:
  display:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
  display-compact:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "2rem"
  lead:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body-lg:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: "1.75rem"
  body:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Rethink Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter: "20px"
  grid-gap: "24px"
  card: "24px"
  card-lg: "32px"
  section: "64px"
  feature-band: "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "rgb(16 94 89 / 0.85)"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-outline-hover:
    backgroundColor: "{colors.primary-soft}"
  button-inverted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-inverted-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.surface}"
  button-subtle:
    backgroundColor: "{colors.muted-soft}"
    textColor: "{colors.default}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-subtle-hover:
    backgroundColor: "{colors.muted-strong}"
  input-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.default}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.default}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card-lg}"
  section-chip:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    size: "80px"
  item-chip:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.xl}"
    size: "48px"
  aside:
    backgroundColor: "{colors.terracotta-soft}"
    textColor: "{colors.default}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card}"
---

# Design System: With Otto

## Overview

**Creative North Star: "The Well-Kept Ledger"**

The site should feel like a set of books kept by someone careful. Pages are pale green and white, sections follow each other in plain bands, and figures line up so they can be checked. Nothing hurries the reader. They are accountants and bookkeepers, so a page earns trust by being easy to check.

The warmth comes from Otto's illustration, the rounded typeface and small touches of terracotta. It sits around the facts and never covers them. Pricing, security and comparisons are the plainest pages on the site.

Most of this file describes a lean, not a law. One departure with a reason behind it is fine. The thing to avoid is several at once, because that is when a page stops looking like With Otto. Only two things are firm: accessibility (contrast, visible focus, keyboard use) and the brand assets `PRODUCT.md` lists as fixed. Where the site and this file differ, this file is the target.

**Key Characteristics:**

- Alternating white and pale green bands, with an occasional deep green one
- One typeface, with size and weight doing the work
- Deep green for headings, links and buttons, so green text always means something
- Thin borders and faint shadows
- Real product screenshots and worked figures as the main imagery

## Colors

A green family on white, with one warm accent. The names match the published brand kit at `/brand-kit/`, and the token names match `src/styles/global.css`.

### Primary

- **Persian Green** (#02ac8a): the brand colour. Used for accents, borders, the rings around portraits, slider fills and decorative icons. It is 2.89:1 on white, so it never carries text.
- **Deep Sea Green** (#105e59): the working green. Used for headings, links, buttons, icons in chips, table headers, the footer and feature bands. It is 7.6:1 on white.

### Tertiary

- **Terracotta** (#e67d5f): a small warm accent, for a border or a marker. It is 2.81:1 on white, so it never carries text.
- **Deep Terracotta** (#a84f35): terracotta text on light backgrounds, such as the labels under an example address.
- **Terracotta tint** (#faf3f0): the background of a side note.

### Neutral

- **Charcoal Green** (#2c3b2a): body text. It is 11.9:1 on white and 10.3:1 on Loafer.
- **Grey** (#696969): secondary text, such as hints, captions and units. It is 5.49:1 on white and 4.77:1 on Loafer, so it has little room to go lighter.
- **Loafer** (#e9f2e1): the pale green of alternate bands, hero backgrounds, chips and notes.
- **Willow Brook** (#e4eddb): thin borders and hover fills on pale green.
- **Sage** (#a1b58f): bullets, dividers, step lines and quote marks. It is 2.21:1 on white, so it never carries text.
- **White** (#ffffff): page background, cards and fields.
- **Palest grey** (#f9fafb): a quiet panel inside a white section.
- **Border grey** (#e5e7eb): card borders and rules.

Mindaro (#d6ed89) is in the brand kit but the site doesn't use it. Warning and danger colours exist as tokens and appear only in error states.

### Named Rules

**The Two Greens Rule.** Persian Green is for looking at and Deep Sea Green is for reading. If words or an icon sit in it or on it, use Deep Sea Green.

**The Green Means Something Rule.** Green text is a heading, a link, a button or a label. Body text is Charcoal Green, so a reader can scan for the green.

## Typography

**Display Font:** Rethink Sans Variable (with ui-sans-serif and system-ui)
**Body Font:** Rethink Sans Variable (with ui-sans-serif and system-ui)
**Label/Mono Font:** the system monospace stack, for email addresses and web addresses shown as examples

Rethink Sans is round and friendly but keeps clear figures, so one family covers headings, prose and prices. Hierarchy comes from size, weight and the change from green to charcoal.

### Hierarchy

- **Display** (700, 3.75rem, line-height 1; below 768px, 2.25rem with line-height 2.5rem): the H1 on the homepage and product pages. Up to 896px wide.
- **Display compact** (700, 3rem, line-height 1.25, -0.025em; below 1024px, 2.25rem with line-height 2.5rem and normal letter spacing): the H1 everywhere else, such as the blog, legal pages, FAQs and the brand kit.
- **Headline** (700, 3rem, line-height 1; below 768px, 1.875rem with line-height 2.25rem): section H2s, centred above their section.
- **Title** (600, 1.5rem, line-height 2rem): H3s for steps, features and card groups. Use 1.25rem or 1.125rem inside small cards.
- **Lead** (400, 1.25rem, line-height 1.5): the one or two sentences under an H1.
- **Body large** (400, 1.125rem, line-height 1.75rem): prose on product pages, in a 768px column.
- **Body** (400, 1rem, line-height 1.5): text in cards, notes and tables.
- **Label** (500, 0.875rem, line-height 1.25rem): field labels, hints, units and captions.

### Named Rules

**The Two Headline Sizes Rule.** An H1 is Display on the homepage and product pages, and Display compact everywhere else. Both are Deep Sea Green.

**The Lined-Up Figures Rule.** Numbers a reader will compare are right-aligned with tabular figures, and bolder than their labels.

## Layout

Content sits in a centred container up to 1280px wide with 20px gutters. Inside it, the width depends on the job: 768px for prose, 1024px for cards and pricing, and 1152px for steps with something beside them.

Sections are full-width bands with 64px above and below. Deep green feature bands get 80px, and the homepage's bands get 96px. White and Loafer alternate. Where two white sections meet, a hairline that fades at both ends separates them.

A section opens with a round icon chip, then a centred headline, then left-aligned text. A paragraph is centred only if it fits in about three lines, so most leads are left-aligned on phones. Large headings wrap into even lines. Feature rows put text beside a screenshot and swap sides down the page.

Most layouts are one column on phones and change at 768px. The navigation collapses below 1024px, and steps gain a second column at 1280px. Card grids use 24px gaps. Space above a heading is larger than the space below it.

## Elevation & Depth

The page is mostly flat. Bands of colour and thin borders separate things, and a resting card has only a faint shadow. A stronger shadow means something has lifted: it is under the pointer, or it is open above the page.

### Shadow Vocabulary

- **Resting** (`box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): cards, buttons, fields and section chips.
- **Lifted** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): a card or screenshot on hover. Tinted with Persian Green at 30%, it also sits under the two trial buttons on `/capture/`.
- **Open** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): dialogs and enlarged screenshots.

### Named Rules

**The Page At Rest Rule.** With nothing hovered or open, the two trial buttons on `/capture/` are the only things that look lifted.

## Shapes

Corners are gently rounded and get larger with the thing they belong to: 8px for buttons, fields and images, 12px for cards, notes and screenshots, and 16px for a large panel such as a calculator. Full circles are for section chips, step numbers, portraits and status pills. Text links use 4px so their focus ring looks neat.

Borders are 1px in Border grey on white, and 1px in Willow Brook or a light Persian Green on pale green. Portraits and Otto's illustration sit in a circle with a 4px Persian Green ring.

Icons come from Hugeicons, in one line weight, and are usually inside a chip. The homepage hero has large, very faint circles with dots behind the heading. They are decoration for that one page.

## Components

### Buttons

Plain and solid, with one clear main action in a section. All come from `src/components/ui/button.astro` and `src/components/ui/link.astro`.

- **Shape:** gently rounded (8px), semibold text, 8px between text and icon.
- **Sizes:** small (8px 16px), standard (12px 24px), large (16px 32px) for hero buttons and main form submits.
- **Primary:** Deep Sea Green with white text. On hover the fill drops to 85%.
- **Outline:** a Persian Green border and Deep Sea Green text. On hover it fills with Loafer.
- **Inverted:** white with Deep Sea Green text, for coloured bands. On hover the two colours swap.
- **Subtle:** Palest grey with a Border grey edge, for moving around rather than signing up.
- **Focus:** a 2px Deep Sea Green ring with a 2px gap, for keyboard focus only.
- **Disabled:** 60% opacity and a not-allowed cursor.

### Links

Semibold Deep Sea Green with an underline 2px below the text. The underline thickens on hover. Keyboard focus shows the same ring as buttons.

### Chips

- **Section chip:** a Deep Sea Green circle (64px on phones, 80px above) with a white line icon. It opens a section.
- **Item chip:** a 48px Loafer square with 12px corners and a Deep Sea Green icon, beside an H3. On a Loafer band it turns white.
- **Status pill:** a white pill with label-sized Deep Sea Green text, for a short fact such as "Now available".

### Cards / Containers

- **Corner Style:** 12px, or 16px for a large panel.
- **Background:** white, on either kind of band.
- **Shadow Strategy:** resting only. See Elevation & Depth.
- **Border:** 1px Border grey. A 2px Persian Green border marks the one card to notice first.
- **Internal Padding:** 24px, or 32px for larger cards.

### Inputs / Fields

- **Style:** white, 8px corners and a visible border, with the label above in 0.875rem medium.
- **Focus:** the border turns Deep Sea Green with a ring.
- **Number fields:** right-aligned, semibold, tabular figures, just wide enough for the number.
- **Choices:** a bordered card around each radio button. When chosen, its border turns Deep Sea Green and its fill Loafer.
- **Disabled:** keeps full-strength text, because a calculator without JavaScript is still a worked example.

### Navigation

The header sits on Loafer with the logo on the left, medium-weight Deep Sea Green links, and a white Otto Capture button on the right. Links underline on hover, 4px below the text. Links that leave the site carry a small external-link icon. Below 1024px the links move behind a menu button.

The footer is Deep Sea Green with light white text. The newsletter panel, in Loafer, overlaps its top edge.

### Tables

A Deep Sea Green header row with white text, then rows alternating white and Loafer with Border grey rules. Row labels are medium weight and numbers are right-aligned.

### Questions and answers

Plain rows separated by thin rules, with a chevron that turns when the row opens. No boxes around each question.

### Screenshots

A white frame with a 12px corner, a thin border and 12px of padding. Selecting one opens it larger over a dark, blurred page. Phone screenshots are 280px wide.

### Side notes

Terracotta tint with a 4px Terracotta bar down the left, for a practice story beside the main text. A Loafer version with a Persian Green bar carries an honest note about the product. Keep to one or two on a page.

### Address diagram

An example address in monospace, with a coloured line and a small label under each part. Persian Green marks the client, Terracotta the practice, and grey anything Otto supplies.

### Steps

Numbered steps joined by a thin Sage line, with the number on the same baseline as the first line of text. A screenshot can sit below a step or beside it.

### Calculators

A 16px panel with the result on a Palest grey card beside the controls. It shows a finished example before anything is changed, and updates in place. Squares filled in white, light Persian Green, Persian Green and Deep Sea Green stand for individual clients.

## Do's and Don'ts

The bullets about contrast and focus are firm. Treat the rest as leanings: one exception is usually fine, and several on one page usually isn't.

### Do:

- **Do** use Deep Sea Green (#105e59) wherever green has to be read, and keep every text colour at 4.5:1 or better against its background.
- **Do** show a visible focus ring on every control: 2px Deep Sea Green with a 2px gap.
- **Do** alternate white and Loafer (#e9f2e1) bands, and save Deep Sea Green bands for one or two points a page most needs to make.
- **Do** show the product with real screenshots, worked figures and Otto's illustration.
- **Do** keep reduced-motion users in mind, and keep movement short: 150 to 200ms on hover and change.
- **Do** centre headings and short text, up to about three lines, and left-align anything longer. A lead can be centred on a wide screen and left-aligned on a phone, where it wraps to more lines. Left-align short text too when it leads straight into left-aligned text, such as a list.

### Don't:

- **Don't** set text in Persian Green, Sage or Terracotta. They are all below 3:1 on white.
- **Don't** let a page drift towards AI-product styling: purple gradients, glowing shapes, robots and decorative sparkles. A single sparkle icon where it suits the subject is fine.
- **Don't** build up sales pressure with countdowns, "most popular" ribbons, pop-up offers or oversized statistics. Otto Bank Rec's live figures are fine, because they are real and show the period they cover.
- **Don't** rely on stock photos of office life. Blog header images are the usual exception.
- **Don't** use lifted shadows on things that are neither hovered nor open, beyond the two trial buttons on `/capture/`.
- **Don't** reach for Tailwind's default greys when a token does the job.
