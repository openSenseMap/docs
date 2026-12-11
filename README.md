# openSenseMap Docs

Documentation for the [openSenseMap](https://opensensemap.org), built with [Docusaurus](https://docusaurus.io/).

## Installation

```bash
npm install
```

## Local development

```bash
npm run start
```

Starts a local development server at http://localhost:3000. Most changes are reflected live.

## Build

```bash
npm run build
```

Generates the static site into the `build` directory.

## Adding documentation

Add Markdown/MDX files to the `docs/` folder. The sidebar is generated automatically from the folder structure.

## Translations (de / en)

German (`de`) is the default language, English (`en`) is served under `/en/`.

- German docs: `docs/`
- English docs: `i18n/en/docusaurus-plugin-content-docs/current/` (same file names as in `docs/`)
- English UI strings (navbar, footer, homepage): `i18n/en/**/*.json`

The dev server only serves one language at a time. To preview English:

```bash
npm run start -- --locale en
```

After adding new `<Translate>` strings or navbar/footer items, run `npm run write-translations -- --locale en` and translate the new entries.

### Creating English pages for new German pages and blog posts

```bash
npm run create-en -- --dry-run   # show what would be created
npm run create-en
```

Copies every German page (`docs/`) and blog post (`blog/`) that has no English version yet into `i18n/en/docusaurus-plugin-content-docs/current/` or `i18n/en/docusaurus-plugin-content-blog/`, with a `TODO: translate` comment at the top. Translate the text and remove the comment. Existing English pages are never changed. The script also lists English pages without a German page, German pages changed after their English page, and pages still marked as untranslated.
