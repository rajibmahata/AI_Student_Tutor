# Design System — AI Student Tutor

**Version:** 1.0  
**Platform:** React Native + Expo (iOS, Android, Web)  
**Component Library:** Tamagui  
**Status:** Phase 1 Foundation  

---

## 1. Color Palette

### Brand Colors

| Token | Hex | Description |
|-------|-----|-------------|
| `primary50` | #EEF2FF | Primary lightest |
| `primary100` | #E0E7FF | Primary lighter |
| `primary200` | #C7D2FE | Primary light |
| `primary300` | #A5B4FC | Primary medium-light |
| `primary400` | #818CF8 | Primary medium |
| `primary500` | #4F46E5 | **Primary base** |
| `primary600` | #4338CA | Primary dark |
| `primary700` | #3730A3 | Primary darker |
| `primary800` | #312E81 | Primary darkest |
| `primary900` | #1E1B4B | Primary darkest |

### Secondary Colors

| Token | Hex | Description |
|-------|-----|-------------|
| `secondary50` | #F5F3FF | Secondary lightest |
| `secondary100` | #EDE9FE | Secondary lighter |
| `secondary200` | #DDD6FE | Secondary light |
| `secondary300` | #C4B5FD | Secondary medium-light |
| `secondary400` | #A78BFA | Secondary medium |
| `secondary500` | #7C3AED | **Secondary base** |
| `secondary600` | #6D28D9 | Secondary dark |
| `secondary700` | #5B21B6 | Secondary darker |
| `secondary800` | #4C1D95 | Secondary darkest |
| `secondary900` | #2E1065 | Secondary darkest |

### Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `success500` | #10B981 | Success, completion, positive |
| `success600` | #059669 | Success dark (text on light) |
| `warning500` | #F59E0B | Warning, pending, attention |
| `warning600` | #D97706 | Warning dark |
| `error500` | #EF4444 | Error, destructive, alert |
| `error600` | #DC2626 | Error dark |
| `info500` | #3B82F6 | Info, neutral alert |
| `info600` | #2563EB | Info dark |

### Neutral Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `neutral50` | #FAFAFA | Page background light |
| `neutral100` | #F5F5F5 | Card background light |
| `neutral200` | #E5E5E5 | Border light, divider |
| `neutral300` | #D4D4D4 | Disabled state |
| `neutral400` | #A3A3A3 | Placeholder text |
| `neutral500` | #737373 | Secondary text |
| `neutral600` | #525252 | Body text light mode |
| `neutral700` | #404040 | Subtitle text |
| `neutral800` | #262626 | Heading text |
| `neutral900` | #171717 | Primary text light |

### Semantic Tokens (Light Mode)

| Token | Value | Usage |
|-------|-------|-------|
| `bgPrimary` | `neutral50` | Main screen background |
| `bgSecondary` | #FFFFFF | Card surfaces |
| `bgTertiary` | `neutral100` | Elevated surfaces, modals |
| `textPrimary` | `neutral900` | Headings, body |
| `textSecondary` | `neutral500` | Captions, metadata |
| `textDisabled` | `neutral400` | Disabled text |
| `textInverse` | #FFFFFF | Text on primary/secondary backgrounds |
| `borderDefault` | `neutral200` | Card borders, inputs |
| `borderFocus` | `primary500` | Focus ring |
| `shadowColor` | rgba(0,0,0,0.08) | Card shadows |

### Dark Mode Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `bgPrimary` | `neutral900` | Main screen background |
| `bgSecondary` | #1F1F1F | Card surfaces |
| `bgTertiary` | #2A2A2A | Elevated surfaces, modals |
| `textPrimary` | #F5F5F5 | Headings, body |
| `textSecondary` | `neutral400` | Captions, metadata |
| `textDisabled` | `neutral500` | Disabled text |
| `textInverse` | `neutral900` | Text on primary/secondary |
| `borderDefault` | #333333 | Card borders, inputs |
| `borderFocus` | `primary400` | Focus ring |
| `shadowColor` | rgba(0,0,0,0.30) | Card shadows (reduced) |

---

## 2. Typography

**Font Family:** System default — San Francisco (iOS), Roboto (Android), system-ui (Web)

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `h1` | 28px | 700 | 34px | -0.5px | Screen titles |
| `h2` | 22px | 600 | 28px | -0.3px | Section headers |
| `h3` | 18px | 600 | 24px | 0 | Card titles |
| `h4` | 16px | 600 | 22px | 0 | List item titles |
| `body` | 16px | 400 | 24px | 0 | Body text, descriptions |
| `bodySmall` | 14px | 400 | 20px | 0 | Secondary body text |
| `caption` | 12px | 400 | 16px | 0.2px | Labels, metadata, timestamps |
| `overline` | 10px | 500 | 14px | 1.5px | Section overline, ALL CAPS |
| `button` | 16px | 600 | 20px | 0.5px | Button text |
| `buttonSmall` | 14px | 600 | 18px | 0.5px | Small button text |

---

## 3. Spacing & Layout

**Base Grid:** 4px

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Icon padding, tight inline |
| `sm` | 8px | Between related items |
| `md` | 16px | Standard padding, card padding |
| `lg` | 24px | Section gutters, between groups |
| `xl` | 32px | Screen top/bottom padding |
| `2xl` | 48px | Major section spacing |
| `3xl` | 64px | Page-level spacing |

**Layout Constants:**

| Token | Value | Usage |
|-------|-------|-------|
| `screenPadding` | 16px | Horizontal screen padding (mobile) |
| `screenPaddingWeb` | 24px | Horizontal padding (tablet+) |
| `maxContentWidth` | 1200px | Max width on desktop web |
| `cardBorderRadius` | 12px | Card corner radius |
| `buttonBorderRadius` | 8px | Button corner radius |
| `inputBorderRadius` | 8px | Input corner radius |
| `modalBorderRadius` | 16px | Modal/Dialog corner radius |
| `avatarBorderRadius` | 50% | Circular avatar |
| `minTouchTarget` | 44px | Minimum touch target (iOS HIG) |

---

## 4. Component Specifications

### Button

Primary action trigger. Supports text, icon, and loading states.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `variant` | enum | `primary`, `secondary`, `outline`, `ghost`, `destructive` | `primary` |
| `size` | enum | `sm` (36h), `md` (44h), `lg` (52h) | `md` |
| `disabled` | boolean | — | `false` |
| `loading` | boolean | — | `false` |
| `icon` | ReactNode | Optional leading icon | — |
| `fullWidth` | boolean | Stretch to parent width | `false` |

**States:**
- **default**: `primary`: bg=primary500, text=white. `secondary`: bg=secondary500, text=white.
- **pressed**: Darken background by one shade (500 → 600)
- **disabled**: bg=neutral200, text=neutral400, no interaction
- **loading**: Show spinner (18px) + "Loading..." text. Button is disabled while loading.
- **destructive**: bg=error500, text=white. Used for delete/unsubscribe.

**Variants visual:**
| Variant | Background | Border | Text Color |
|---------|-----------|--------|------------|
| primary | primary500 | none | white |
| secondary | secondary500 | none | white |
| outline | transparent | primary500 | primary500 |
| ghost | transparent | none | primary500 |
| destructive | error500 | none | white |

---

### Card

Container for grouped content with optional header and footer.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `variant` | enum | `elevated`, `outlined`, `filled` | `elevated` |
| `padding` | enum | `none`, `sm`, `md`, `lg` | `md` |
| `onPress` | function | Optional tap handler | — |

**Slots:**
- `Card.Header`: Optional header with title + action
- `Card.Body`: Main content
- `Card.Footer`: Optional footer (actions, metadata)

**States:**
- **default**: elevated has shadow, outlined has border, filled has bg=neutral100
- **pressable**: Show slight scale-down (0.98) and shadow increase on press

---

### Input / TextField

Text input with label, helper, and error states.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `label` | string | Field label | required |
| `placeholder` | string | Placeholder text | — |
| `helperText` | string | Helper below input | — |
| `error` | string | Error message | — |
| `prefix` | ReactNode | Leading icon/element | — |
| `suffix` | ReactNode | Trailing icon/element | — |
| `secureTextEntry` | boolean | Password mode | `false` |
| `multiline` | boolean | Textarea mode | `false` |

**States:**
- **default**: bg=white, border=neutral200, text=textPrimary
- **focused**: border=primary500, ring=2px primary100
- **error**: border=error500, text below=error text in error color
- **disabled**: bg=neutral100, text=neutral400, no interaction

---

### Modal / Dialog

Overlay dialog for confirmations, forms, and alerts.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `visible` | boolean | Show/hide | required |
| `title` | string | Modal title | — |
| `onClose` | function | Backdrop/close handler | required |

**Slots:**
- `Modal.Body`: Scrollable content area
- `Modal.Actions`: Footer action buttons (typically Cancel + Confirm)

**Behavior:**
- Backdrop: semi-transparent black (rgba(0,0,0,0.5)), taps close unless `persistent`
- Animation: Fade in + slide up from bottom on mobile, scale in on web
- Max height: 80vh, scrollable body if content overflows

---

### DataTable

Sortable, filterable data table for admin dashboards.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `columns` | Column[] | Column definitions | required |
| `data` | T[] | Row data | required |
| `sortable` | boolean | Enable column sorting | `true` |
| `selectable` | boolean | Enable row selection | `false` |
| `paginated` | boolean | Enable pagination | `true` |
| `pageSize` | number | Rows per page | 20 |
| `loading` | boolean | Show skeleton rows | `false` |
| `emptyMessage` | string | Text when no data | "No data" |

**Column definition:**
```ts
{ key: string; title: string; sortable?: boolean; render?: (value, row) => ReactNode; width?: number }
```

---

### Progress / Chart Components

**CircularProgress:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `progress` | number | 0–100 | required |
| `size` | number | Diameter in px | 120 |
| `strokeWidth` | number | Arc width | 8 |
| `color` | string | Arc color | primary500 |
| `label` | string | Center text (e.g., "65%") | — |

**BarChart:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `data` | {label, value, color?}[] | Bar data | required |
| `height` | number | Chart height | 200 |
| `showValues` | boolean | Show value labels | `false` |

**LineChart:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `data` | {x, y}[] | Line data points | required |
| `height` | number | Chart height | 200 |
| `color` | string | Line color | primary500 |
| `areaColor` | string | Fill below line | rgba transparent |

---

### Badge

Small label for status, count, or category.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `variant` | enum | `default`, `success`, `warning`, `error`, `info` | `default` |
| `size` | enum | `sm`, `md` | `sm` |
| `icon` | ReactNode | Leading icon | — |
| `label` | string | Badge text | required |

**Variants:**
| Variant | Background | Text |
|---------|-----------|------|
| default | neutral100 | neutral700 |
| success | #D1FAE5 | #065F46 |
| warning | #FEF3C7 | #92400E |
| error | #FEE2E2 | #991B1B |
| info | #DBEAFE | #1E40AF |

---

### Avatar

User/profile image with fallback initials.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `size` | enum | `sm`(32), `md`(40), `lg`(56), `xl`(80) | `md` |
| `source` | string | Image URI | — |
| `name` | string | For initials fallback | required |
| `badge` | number | Notification count badge | — |

**States:**
- **with image**: Display cropped circular image
- **fallback**: Show initials (max 2 chars) with bg=primary100, text=primary600
- **loading**: Skeleton circle

---

### Skeleton Loader

Placeholder while content loads. Matches the shape of the target component.

**Variants:**
- `Skeleton.Text`: Height 16px, width variable, rounded 4px
- `Skeleton.Card`: Height 120px, width 100%, rounded 12px
- `Skeleton.Chart`: Height 200px, width 100%, rounded 12px
- `Skeleton.ListItem`: Height 60px with avatar circle + text lines
- `Skeleton.Avatar`: Circle, sizes match Avatar component

**Animation:** Subtle shimmer gradient sweep (light gray → lighter gray → light gray)

---

### EmptyState

Displayed when a list or section has no data.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `icon` | string | Icon name | "inbox" |
| `title` | string | Main message | "Nothing here yet" |
| `description` | string | Sub-message | — |
| `action` | {label, onPress} | CTA button | — |

**Layout:** Centered vertically, icon (48px), title (h3), description (bodySmall), optional button.

---

### ErrorState

Displayed when content fails to load.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `message` | string | Error description | "Something went wrong" |
| `onRetry` | function | Retry callback | required |

**Layout:** Error icon (warning triangle), message text, "Try Again" button.

---

### VoiceButton

Microphone button for voice interaction. Core of the voice-first learning experience.

| Prop | Type | Values | Default |
|------|------|--------|---------|
| `state` | enum | `idle`, `listening`, `processing`, `speaking` | `idle` |
| `size` | enum | `md`(56), `lg`(72) | `md` |
| `onPress` | function | Start/stop listening | required |
| `disabled` | boolean | Disabled state | `false` |

**State behaviors:**
- **idle**: Mic icon, bg=primary500, pulsing glow (subtle, 2s cycle)
- **listening**: Mic icon with waveform animation, bg=primary600, active pulse (1s cycle, more visible)
- **processing**: Spinner, bg=neutral400, label "Processing..."
- **speaking**: Speaker icon with waveform, bg=secondary500, label "Speaking..."

**Waveform animation:** 3-5 vertical bars animating height based on simulated audio level. Colors: primary300→primary500.

---

### Gamification Widgets

**PointsDisplay:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `points` | number | Current points | required |
| `animate` | boolean | Animate count up | `false` |
| `size` | enum | `sm`, `md`, `lg` | `md` |

Display: Star/coin icon + point count with comma formatting. Animate number counting up on mount.

**StreakCounter:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `days` | number | Current streak | required |
| `maxDays` | number | Best streak | — |

Display: Fire emoji/flame icon + "X days" + max streak below. Flame gets larger/more intense at milestones (7, 30, 100, 365).

**Leaderboard:**
| Prop | Type | Values | Default |
|------|------|--------|---------|
| `entries` | {rank, name, avatar, points}[] | Leaderboard data | required |
| `highlightUserId` | string | Highlight current user's row | — |

Display: Ranked list with rank number (gold/silver/bronze for top 3), avatar, name, points. Current user's row highlighted with primary100 background.

---

## 5. Screen Layout Templates

### Student Dashboard

```
┌────────────────────────────┐
│  Header                    │
│  "Hi, Rahul!"   [🔔] [👤] │
├────────────────────────────┤
│  ┌──────────────────────┐  │
│  │ ProgressCard         │  │
│  │  ◉ 65% Complete      │  │
│  │  🔥 12 Day Streak    │  │
│  │  📊 Today: 45 min    │  │
│  └──────────────────────┘  │
├────────────────────────────┤
│  Continue Learning    ›    │
│  ┌──────┐ ┌──────┐ ┌───→  │
│  │Math  │ │Science│ │      │  ← Horizontal scroll
│  │ 45%  │ │ 72%   │ │      │
│  └──────┘ └──────┘ └───→  │
├────────────────────────────┤
│  Upcoming Tests            │
│  ● Physics - Mock Test     │
│    Tomorrow, 10:00 AM      │
│  ● Chemistry - Final       │
│    Jun 30, 2:00 PM         │
├────────────────────────────┤
│  Achievements              │
│  ⭐ 1,250 points           │
│  [🏅] [🏅] [🏆] [+3]      │  ← Badge grid
├────────────────────────────┤
│  Subject Performance       │
│  Math     ████████░ 78%    │
│  Science  ██████░░░ 65%    │  ← Bar chart
│  English  █████████ 92%    │
│  History  ███░░░░░░ 34%    │
└────────────────────────────┘
```

### Tutor Dashboard

```
┌────────────────────────────┐
│  Header                    │
│  "Welcome, Ms. Sharma" [🔔3]│
├────────────────────────────┤
│  ┌──────┐ ┌──────┐ ┌─────┐ │
│  │  42  │ │  8   │ │ 72% │ │  ← Stat cards
│  │Students│ │Pending│ │Avg │ │
│  └──────┘ └──────┘ └─────┘ │
├────────────────────────────┤
│  Assigned Students         │
│  ┌──────────────────────┐  │
│  │ 👤 Rahul K.    65% › │  │
│  │ 👤 Priya S.    78% › │  │  ← Scrollable student cards
│  │ 👤 Amit R.     42% › │  │
│  └──────────────────────┘  │
├────────────────────────────┤
│  Pending Reviews           │
│  ● Lesson: Photosynthesis  │
│    Generated 2h ago        │
│  ● Test: Algebra MCQs      │
│    Generated 5h ago        │
├────────────────────────────┤
│  Student Performance       │
│  ┌──────────────────────┐  │
│  │ Rahul - Strengths:    │  │
│  │ Math, Weak: History   │  │
│  │ 📈 Improving in Chem  │  │
│  └──────────────────────┘  │
└────────────────────────────┘
```

### Principal Dashboard

```
┌────────────────────────────┐
│  Header                    │
│  "Springfield Academy" [📅]│  ← Date range picker
├────────────────────────────┤
│  ┌──────┐ ┌──────┐ ┌─────┐ │
│  │ 1,200│ │  35  │ │ 88% │ │  ← Overview stats
│  │Students│ │Tutors │ │Approval│ │
│  └──────┘ └──────┘ └─────┘ │
├────────────────────────────┤
│  Student Overview     [🔍] │
│  ┌──────────────────────┐  │
│  │ Name    │Grade│Tutor  │  │
│  │─────────│─────│───────│  │  ← DataTable with sort
│  │ Rahul K.│ 10  │Sharma │  │
│  │ Priya S.│ 9   │Verma  │  │
│  └──────────────────────┘  │
├────────────────────────────┤
│  Tutor Performance         │
│  ┌──────┐ ┌──────┐ ┌─────┐ │
│  │Sharma │ │Verma  │ │Gupta │ │  ← Tutor cards
│  │35 std │ │28 std │ │42 std│ │
│  │92% app│ │85% app│ │78% app│ │
│  └──────┘ └──────┘ └─────┘ │
├────────────────────────────┤
│  Platform Analytics        │
│  📈 Usage Trend (line)     │
│  📊 Performance by Grade   │
└────────────────────────────┘
```

### Super Admin Dashboard

```
┌────────────────────────────┐
│  Header                    │
│  "AI Student Tutor"    [🌐]│  ← Global filter
├────────────────────────────┤
│  ┌──────┐ ┌──────┐ ┌─────┐ │
│  │  5   │ │15,000│ │ 92% │ │
│  │Institutions│Users│Engaged│ │
│  └──────┘ └──────┘ └─────┘ │
├────────────────────────────┤
│  User Management           │
│  [Principals][Tutors][Students]│  ← Tabs
│  ┌──────────────────────┐  │
│  │ Name    │Role  │Status│  │
│  │─────────│──────│──────│  │
│  │ R. Kumar│Prncp│Active│  │  ← DataTable with search
│  └──────────────────────┘  │
├────────────────────────────┤
│  Approval Queue            │
│  ● Ms. Sharma - Tutor      │
│    Verification Complete   │
│    [Approve] [Reject]      │
│  ● Escalation: Content flag│
│    Springfield Academy     │
├────────────────────────────┤
│  Organization Analytics    │
│  📊 Multi-institution view │
└────────────────────────────┘
```

---

## 6. Responsive Breakpoints

| Breakpoint | Min Width | Max Width | Columns | Layout |
|------------|-----------|-----------|---------|--------|
| **mobile** | 320px | 480px | 1 | Stacked cards, full-width, bottom tabs |
| **tablet** | 481px | 768px | 2 | Side-by-side cards, collapsible sidebar |
| **desktop** | 769px | 1024px | 3 | Multi-column grid, persistent sidebar |
| **wide** | 1025px | — | 3-4 | Max-width container (1200px), comfortable whitespace |

**Web-specific adaptations:**
- Hover states on interactive elements
- Table rows highlight on hover
- Sidebar navigation instead of bottom tabs
- Date pickers and dropdowns use native web controls where available
- Keyboard navigation support (Tab, Enter, Escape)

---

## 7. Dark Mode

All components support dark mode via Tamagui's theme system. Key mappings:

| Light Token | Dark Token |
|-------------|------------|
| bgPrimary: neutral50 | bgPrimary: #121212 |
| bgSecondary: #FFFFFF | bgSecondary: #1F1F1F |
| bgTertiary: neutral100 | bgTertiary: #2A2A2A |
| textPrimary: neutral900 | textPrimary: #F5F5F5 |
| textSecondary: neutral500 | textSecondary: neutral400 |
| borderDefault: neutral200 | borderDefault: #333333 |
| shadowColor: rgba(0,0,0,0.08) | shadowColor: rgba(0,0,0,0.40) |

**Card in dark mode:** bg=#1F1F1F, subtle border instead of shadow.  
**Inputs in dark mode:** bg=#2A2A2A, border=#444444.  
**Charts in dark mode:** Brighter color variants, grid lines subdued.  
**Skeleton in dark mode:** Shimmer from #2A2A2A → #3A3A3A.
