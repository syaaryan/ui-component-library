# Task Dashboard — UI Component Library

> Take-home assignment submission  
> Author: **Aaryan Hakim**  
> Repository: **https://github.com/syaaryan/ui-component-library**

---

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Project Structure](#project-structure)
4. [Component Library](#component-library)
   - [Badge](#badge)
   - [Button](#button)
   - [Input](#input)
   - [Dropdown](#dropdown)
   - [Card](#card)
   - [Modal](#modal)
5. [Demo Screen — Task Dashboard](#demo-screen--task-dashboard)
6. [Design System Decisions](#design-system-decisions)
7. [Accessibility](#accessibility)
8. [Assumptions](#assumptions)

---

## Overview

This project delivers a small reusable component library built in React, demonstrated through a fully interactive Task Dashboard. Every component is built from a shared set of CSS design tokens, ensuring visual consistency across the entire UI without any hardcoded values.

---

## Getting Started

```bash
# 1. Clone the repository
git clone [GitHub URL]
cd [repo-name]

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

**Requirements:** Node.js 18+ and npm 9+

---

## Project Structure

```
src/
├── components/
│   ├── badge/
│   │   ├── Badge.jsx
│   │   └── Badge.css
│   ├── button/
│   │   ├── Button.jsx
│   │   └── Button.css
│   ├── input/
│   │   ├── Input.jsx
│   │   └── Input.css
│   ├── dropdown/
│   │   ├── Dropdown.jsx
│   │   └── Dropdown.css
│   ├── card/
│   │   ├── Card.jsx
│   │   └── Card.css
│   └── modal/
│       ├── Modal.jsx
│       └── Modal.css
├── App.jsx          # Task Dashboard demo screen
├── App.css          # Dashboard layout styles
├── index.css        # Design tokens (single source of truth)
└── main.jsx
```

---

## Component Library

All components are located in `src/components/`. Each accepts clearly defined props, includes PropTypes validation, and references only CSS custom properties from `index.css` — never hardcoded values.

---

### Badge

Displays a contextual status or label. Supports four semantic variants.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'success' \| 'warning' \| 'error' \| 'info'` | `'info'` | Visual and semantic variant |
| `children` | `node` | — | Label text |
| `live` | `bool` | `false` | Adds `role="status"` for live region announcements |

**Usage**

```jsx
import Badge from './components/badge/Badge';

<Badge variant="success">Done</Badge>
<Badge variant="warning">Review</Badge>
<Badge variant="error">Blocked</Badge>
<Badge variant="info" live>In Progress</Badge>
```

---

### Button

The primary interactive element. Supports three variants plus loading and disabled states.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'loading'` | `'primary'` | Visual style |
| `disabled` | `bool` | `false` | Disables interaction |
| `type` | `string` | `'button'` | HTML button type |
| `onClick` | `func` | — | Click handler |
| `className` | `string` | `''` | Additional CSS classes |
| `children` | `node` | — | Button label (required unless `aria-label` is provided) |

**Usage**

```jsx
import Button from './components/button/Button';

// Variants
<Button variant="primary">Save changes</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">Disabled action</Button>

// States
<Button disabled>Not available</Button>
<Button variant="loading">Loading…</Button>

// With type for form submission
<Button type="submit" variant="primary">Sign in</Button>
```

---

### Input

A fully composed login form component with email and password fields, built-in validation, error states, and a show/hide password toggle.

> **Design note:** This component is intentionally built as a composed feature component rather than a primitive field — it encapsulates the complete login form pattern. In a larger design system, a primitive `<Field>` component would be extracted from this for use in arbitrary form contexts.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `heading` | `string` | `'Welcome back'` | Form heading text |
| `emailLabel` | `string` | `'Email'` | Label for email field |
| `passwordLabel` | `string` | `'Password'` | Label for password field |
| `emailPlaceholder` | `string` | `'you@example.com'` | Email input placeholder |
| `passwordPlaceholder` | `string` | `'••••••••'` | Password input placeholder |
| `submitLabel` | `string` | `'Sign in'` | Submit button label |
| `onSubmit` | `func` | — | Callback `(email, password)` on valid submit |

**Usage**

```jsx
import Input from './components/input/Input';

<Input
  heading="Sign in to your account"
  submitLabel="Continue"
  onSubmit={(email, password) => console.log(email, password)}
/>
```

---

### Dropdown

An accessible actions menu. Supports keyboard navigation (Arrow keys, Escape, Tab), focus management, and dividers between groups.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `'Actions'` | Trigger button label |
| `items` | `array` | `[]` | Array of item objects (see below) |

**Item object shape**

```js
{
  label: string,        // Display text
  onClick: func,        // Click handler
  disabled: bool,       // Optional — greys out the item
  dividerAbove: bool,   // Optional — renders a separator above this item
}
```

**Usage**

```jsx
import Dropdown from './components/dropdown/Dropdown';

<Dropdown
  label="Actions"
  items={[
    { label: 'Edit',   onClick: () => handleEdit()   },
    { label: 'Archive', onClick: () => handleArchive() },
    { label: 'Delete', onClick: () => handleDelete(), dividerAbove: true },
  ]}
/>
```

---

### Card

A content container with an optional call-to-action button. Fully labelled for screen readers via `aria-labelledby`.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | — | Card heading |
| `description` | `string` | — | Body text |
| `cta` | `object` | — | Optional CTA button config (see below) |

**CTA object shape**

```js
{
  label: string,       // Button text
  variant: string,     // Button variant (default: 'primary')
  size: string,        // Button size
  onClick: func,       // Click handler
  ariaLabel: string,   // Accessible label for screen readers
}
```

**Usage**

```jsx
import Card from './components/card/Card';

// Without CTA
<Card
  title="Q3 Planning"
  description="Review OKRs and assign ownership to each initiative."
/>

// With CTA
<Card
  title="Fix checkout bug"
  description="Card payments fail intermittently on Safari 17."
  cta={{
    label: 'View details',
    variant: 'secondary',
    onClick: () => openDetail(),
    ariaLabel: 'View details for Fix checkout bug',
  }}
/>
```

---

### Modal

A flexible overlay component supporting three display modes: a centered dialog, a side drawer, and a persistent sidebar panel.

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `bool` | `false` | Controls visibility |
| `onClose` | `func` | — | Called on Escape, backdrop click, or close button |
| `mode` | `'modal' \| 'drawer' \| 'sidebar'` | `'modal'` | Display mode |
| `placement` | `'left' \| 'right'` | `'right'` | Side for drawer/sidebar |
| `title` | `string` | — | Panel heading (required for accessibility) |
| `description` | `string` | — | Optional subtitle |
| `children` | `node` | — | Panel body content |
| `footer` | `node` | — | Optional footer slot (typically action buttons) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls panel width |
| `closeLabel` | `string` | `'Close'` | Accessible label for the close button |
| `hideCloseButton` | `bool` | `false` | Hides the × button |
| `preventBackdropClose` | `bool` | `false` | Disables closing on backdrop click |

**Usage**

```jsx
import { useState } from 'react';
import Modal from './components/modal/Modal';
import Button from './components/button/Button';

// Centered dialog
function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        mode="modal"
        size="md"
        title="Confirm action"
        description="This cannot be undone."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
          </>
        }
      >
        <p>Are you sure you want to proceed?</p>
      </Modal>
    </>
  );
}

// Side drawer
<Modal
  open={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  mode="drawer"
  placement="right"
  title="Task details"
>
  <p>Drawer body content goes here.</p>
</Modal>
```

---

## Demo Screen — Task Dashboard

The demo screen (`App.jsx`) satisfies all four page requirements from the assignment brief.

| Requirement | Implementation |
|---|---|
| Header / title | Sticky `<header>` with the "Task Dashboard" title and a "+ New Task" primary Button |
| Form field | New Task modal contains a full form: title, description, priority select, assignee, and due date — all with labels, validation, and error states |
| Filter / search area | Search input + two Dropdown filters (status and priority) with a live task count line below |
| Cards / list section | Responsive CSS Grid of task cards, each composed from the reusable Card component |
| Status badges | Every task card displays a status Badge and a priority Badge |
| Interactive modal state | "+ New Task" opens a centered Modal dialog; "View details" opens a side Drawer |

---

## Design System Decisions

### Token-first architecture

All visual values — colours, spacing, typography, border radius, shadows, and transitions — are defined once as CSS custom properties in `index.css`. No component file contains a hardcoded colour, pixel value, or magic number. This means the entire visual language can be updated in a single file.

```css
/* Example: changing the brand colour updates every component at once */
--color-primary: #143694;
--color-primary-hover: #1e40af;
```

### Colour palette

The palette uses a Slate and Electric Blue theme. Every colour pairing was validated to meet **WCAG AA (4.5:1 contrast ratio)** for normal text and **3:1** for large text and UI components. Semantic colour tokens (`--color-success`, `--color-warning`, `--color-danger`, `--color-info`) ensure status meaning is applied consistently across Badge, Input error states, and form validation feedback.

### Spacing scale

Spacing follows a 4px base unit (`--space-1: 4px`) scaled in consistent increments. Semantic aliases (`--padding-button`, `--padding-input`, `--gap-md`) are used inside components so spacing intent is named, not guessed.

### Typography

The font stack uses `"Segoe UI", system-ui, -apple-system, sans-serif` — a system font stack that requires no external font loading, renders crisply on all platforms, and respects the user's OS preferences. Font sizes follow a 1.25 major-third scale from a 16px base.

### Component boundaries: primitive vs. composed

The library intentionally distinguishes between **primitive components** (Badge, Button) and **composed feature components** (Input as a login form). Primitives expose a minimal, flexible API. Composed components encapsulate a specific interaction pattern. The dashboard itself is a third layer — a page that wires composed components together into a working product.

### Responsive layout

The task grid uses `repeat(auto-fill, minmax(220px, 1fr))` — a single CSS rule that adapts from one column on mobile to four columns on desktop with no media queries needed. Breakpoints at 900px and 600px handle the filter bar and page padding.

---

## Accessibility

Accessibility was treated as a first-class requirement, not an afterthought.

### Semantic HTML
All interactive elements use the correct native HTML elements — `<button>` for actions, `<a>` for navigation, `<label>` with `htmlFor` for every form field, `<dl>` for label/value pairs (assignee, due date), and `<time>` with a `dateTime` attribute for dates.

### ARIA usage
ARIA attributes are used only where native HTML semantics are insufficient:
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`
- Dropdown: `aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, `role="menuitem"`
- Button loading state: `aria-busy="true"`
- Input error states: `aria-invalid="true"`, `aria-describedby` pointing to the error message
- Live regions: `aria-live="polite"` on the task grid and toast notification

### Focus management
- The Modal implements a **manual focus trap** — Tab and Shift+Tab cycle only through focusable elements inside the open panel, never leaking to the page behind it
- On open, focus moves to the first focusable element inside the Modal
- On close, focus returns to the element that triggered the Modal
- The Dropdown moves focus to the first menu item on open and supports Arrow key navigation within the menu

### Keyboard navigation
Every interactive element is fully operable by keyboard. The Dropdown supports ArrowUp, ArrowDown, Escape, and Tab. The Modal closes on Escape. All focus states use a visible `box-shadow` focus ring (`--shadow-focus`) — `outline: none` is never used without a replacement.

### Colour and contrast
Meaning is never conveyed by colour alone — every Badge includes a text label alongside its colour. Error states combine a red border colour with an explicit error message beneath the field. All text colours were verified against their backgrounds using the WCAG contrast ratio formula.

### Motion
A `@media (prefers-reduced-motion: reduce)` block disables all CSS animations and transitions for users who have requested reduced motion at the OS level.

### Skip link
A visually hidden skip link is the first focusable element on the page, allowing keyboard users to jump directly to the main content area.

---

## Assumptions

- **Browser support:** Modern evergreen browsers (Chrome, Firefox, Safari, Edge). No IE11 support was targeted.
- **No external UI library:** All components are built from scratch. The only dependency used for accessibility is the focus trap logic, which is implemented manually in Modal.jsx.
- **JavaScript over TypeScript**.
- **Input component scope:** The Input component was scoped to a login form pattern for this demo. A production design system would extract a primitive `<Field>` component from it, exposing `label`, `value`, `onChange`, `error`, and `helperText` props for use in arbitrary form contexts such as the task creation form.
- **No backend:** All task data is managed in React state. The simulated async delay on task creation (`setTimeout`) represents where a real API call would go.