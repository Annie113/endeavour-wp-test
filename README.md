# Frontend Developer Test — Custom Gutenberg Block

Welcome! This is the starting point for your developer test assignment. The project is based on our standard Bedrock setup, so you'll find the folder structure and tooling familiar to what we use on real client projects.

---

## The Assignment

**Build a custom Gutenberg block called `Team Member Card`.**

The block should display a single team member and support the following editable fields:

| Field | Type | Notes |
|---|---|---|
| Name | Text (RichText) | Editable directly in the editor |
| Job title | Text (RichText) | Editable directly in the editor |
| Photo | Image (MediaUpload) | Selectable from the media library |
| Background colour | Colour picker | Applied to the card background |

### Requirements

- Register the block using `block.json` (the stub is already in place at `web/app/themes/eds-theme/src/blocks/team-member-card/`)
- Use `@wordpress/scripts` as the build tool (already configured)
- Implement the block as a **dynamic block** — the frontend output is rendered by a PHP `render_callback`, not a `save()` function
- The block must render correctly on the **frontend** (not just in the editor)
- Style the block so it looks like a reasonable card component — it doesn't need to be pixel-perfect, but it should be presentable

### What we are looking for

- Clean, readable code
- Sensible use of block attributes and their types in `block.json`
- Proper separation of editor styles (`editor.scss`) and frontend styles (`style.scss`)
- A PHP render callback that outputs safe, well-structured HTML
- A brief explanation of your choices in this `README.md` (see section below)

---

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/) (for `wp-env`)
- [Node.js](https://nodejs.org/) >= 20
- [Composer](https://getcomposer.org/) >= 2
- [PHP](https://www.php.net/) >= 8.2

### Setup

```bash
# 1. Install PHP dependencies
composer install

# 2. Install Node dependencies
npm install

# 3. Start the local WordPress environment
npm run wp-env:start

# 4. Start the asset watcher
npm run watch
```

WordPress will be available at **http://localhost:7755**
Admin login: **http://localhost:7755/wp/wp-admin** (user: `admin` / password: `password`)

### Useful commands

```bash
npm run build         # Production build
npm run watch         # Watch mode
npm run wp-env:stop   # Stop the local environment
npm run wp-env:logs   # View container logs
```

---

## Project Structure (relevant parts)

```
web/app/themes/eds-theme/
├── inc/functions/
│   ├── enqueue.php           # Asset enqueuing
│   ├── register-blocks.php   # Block registration ← your block is wired here
│   └── setup-theme.php       # Theme setup
├── src/
│   ├── blocks/
│   │   └── team-member-card/ ← your block lives here
│   │       ├── block.json
│   │       ├── index.js
│   │       ├── edit.js
│   │       ├── render.php
│   │       ├── editor.scss
│   │       └── style.scss
│   ├── js/
│   │   └── index.js          # Theme JS entry point
│   └── scss/
│       └── index.scss        # Theme SCSS entry point
└── functions.php
```

---

## Your Notes

_Use this section to explain your implementation choices, any trade-offs you made, or things you would do differently with more time._

