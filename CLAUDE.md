# codap-guides

Quarto website guides to CODAP, by Tim Erickson. Each guide is its own folder (`arcana/`, `simulate-tests/`, `testimate-guide/`, …) with its own `_quarto.yml`, and they all deploy under https://codap.xyz/guides/<folder>/. The root `index.html` is the hub page that links to them.

## Starting a new guide

Copy the skeleton from `arcana/` (the reference for look and feel): `_quarto.yml` (change the title and sidebar; keep `page-navigation: true` for Previous/Next links), `styles.css`, `.gitignore`, `deploy-ftp.sh`. In the copied `deploy-ftp.sh`, change `REMOTE_DIR` to `public_html/guides/<new-folder>`, matching the local folder name. Add the folder to `GUIDES` in `sync-shared.sh` and run `./sync-shared.sh <new-folder>` to bring in the shared files. Add a link to the new guide in the root `index.html`.

## Shared files

`_shared/` holds the master copies of files that every guide uses: `_awash-setup.qmd` and `src/awash-functions.js`. Each guide keeps its own copy, because Quarto needs them inside the guide's folder.

- Edit the master in `_shared/`, never a guide's copy. Then run `./sync-shared.sh` from the repo root to update every guide, or let each guide's `deploy-ftp.sh` do it before rendering.
- `sync-shared.sh` won't overwrite a guide's copy that is newer than the master. It shows the difference and stops. Move the change into `_shared/` (or rerun with `--force` to discard it).
- `styles.css` is still per guide.

## Page conventions

- One `.qmd` per topic, numbered by hundreds (`100-…`, `200-…`) so new pages can be slotted in between. Add each page to the sidebar in `_quarto.yml`.
- Keep the numbered pages in `_quarto.yml` in the same order as their filenames sort, so the file explorer shows the chapter order. Quarto itself takes the order from the `.yml` list, not the filenames. After adding or renaming a page, check that the list is still in filename order; if it isn't, ask the author whether to rename the file or reorder the list.
- Each page has a YAML `title:`, then `{{< include _awash-setup.qmd >}}`. Don't add a `# Heading` that repeats the title.
- Voice: short, friendly, second person. Bulleted click-by-click steps for CODAP actions, with **bold** UI names and `code` for attribute names and formulas.
- Callouts (`::: {.callout-note}` / `{.callout-tip}`) hold prompts to copy and side remarks. Small screenshots go in `::: {.column-margin}`. Images live in `art/`.
- Link to *Awash in Data* (https://codap.xyz/awash) for deeper treatment.
- Live CODAP windows go in a `::: {.column-page-right}` block containing a `<script>` that calls one of these:
  - `awash.liveFromCode("<code>")` for a shared document. The code is the part of the shared URL between `org%2F` and `%2Ffile.json`.
  - `awash.liveDemoAt("https://codap.concord.org/app/")` for an empty CODAP.
  The iFrames are a fixed 888px wide: they start in the main column and extend into the right margin. Don't make them resize to fit their container.
- Claude: describe CODAP features from memory only as a draft, and ask the author to confirm formulas and menu names in a live CODAP.

## Render and deploy

From a guide's folder: `source ~/.zprofile && ./deploy-ftp.sh`. The script runs `sync-shared.sh` for that guide, then `quarto render`, then mirrors `_site/` to the server with `lftp mirror --delete`.

- `~/.zprofile` holds only the FTP host, username and password. Never print them, so don't `cat` or `grep` that file.
- Each script hard-codes its own `REMOTE_DIR`. Because of `--delete`, a wrong folder would wipe another guide, so never read the upload folder from an environment variable.
- The "mkdir … File exists" line in the output is harmless.
- codap.xyz is behind Cloudflare, which keeps serving its saved copy of an image for days after a deploy. When you change an image that has already been deployed, give it a new filename and update the page. Check the live image at its plain URL: adding `?x=…` skips the cache and hides the problem.
- Quarto *books* (e.g. `before-the-CART`) build into `_book/`, not `_site/`, and their deploy script uploads from there.
- lftp's `--dry-run` output and error messages include the login in its URLs. Never show them raw: count lines or strip the `ftp://…@` part.

## Git

- One repository for all the guides. `_site/` is committed and `.quarto/` is ignored.
- Commit only the folder you're working in (`git commit -- <folder>`). Other guides often have unrelated work in progress, some of it already staged.
