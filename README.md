# Meeting Notes Workspace

Review timestamped speaker cues, select action items and export editable notes as Markdown.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

The included meeting is sample data. Cue selection displays its timestamp and speaker.

This is an independent portfolio prototype.
