# Neverwinter Nights 1991–1997 · BladeKeep Preservation Archive

A static, non-commercial preservation/restoration of the recovered `bladekeep.com/nwn/` collection documenting the original AOL **Neverwinter Nights**.

## What is here

- 186 recovered BladeKeep screenshot GIFs, with a modern integer-scale viewer.
- 115 *News of the Realm* text files spanning 1993–1997.
- History, guild, event, area, character/gameplay and *Guilds of Honor* material.
- A repaired static reconstruction of the historical BladeKeep site under `original-site/`.
- Recovery/source records under `preservation-data/`.

The site is intentionally plain static HTML/CSS/JavaScript. There is no framework, package manager, database or build step.

For a local preview, run `serve-local.bat` on Windows or `./serve-local.sh` on macOS/Linux, then open `http://localhost:8000/`.

## GitHub Pages

This repository is already arranged with the website at the repository root. In GitHub:

1. Push these files to the repository's default branch.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select the default branch and **/(root)**.
5. Save.

The included `.nojekyll` file is intentional. It prevents Jekyll processing from interfering with historical paths and underscore-prefixed archive material.

All public-site navigation is relative so the archive works as either a user site (`name.github.io`) or project site (`name.github.io/repository/`).

## Guestbook

The modern `guestbook/` page preserves links to all 131 recovered historical entries and embeds the living guestbook through [giscus](https://giscus.app). New entries are stored as replies to repository Discussion #1, **Welcome to the restored BladeKeep Guestbook**, in the Guestbook category.

The giscus configuration is kept in `assets/guestbook.js`. It uses the repository’s stable GraphQL ID and maps directly to Discussion #1 so the welcome message remains the permanent opening entry.

## Public binary policy

This GitHub Pages release intentionally **does not redistribute** the recovered `NWNOffline.zip` or `moslo.exe` binaries. The Downloads section retains filenames, sizes, SHA-256 hashes and external finding aids. The complete recovered copies remain part of the separately kept preservation master.

`Mo'Slo` is directed to the software author's current site rather than mirroring BladeKeep's recovered executable.

## Rights & stewardship

This is an independent, non-commercial preservation project. Original content, trademarks, software, artwork and written material remain with their respective creators and rights holders. No ownership of the recovered historical material is claimed.

If you are Medar, an original BladeKeep administrator/contributor, an original author or artist, or another legitimate rights holder, see the site's **Preservation & Stewardship** page. Corrections, attribution updates, removal requests, and conversations about resuming stewardship or rehosting are welcome.

> **The goal of this project is preservation of the history, not ownership of it.**

## Preservation master

This public repository is not the complete evidentiary archive. Keep the full preservation package separately. The master contains untouched recovered files, the recovery manifest and restoration/build material that were intentionally omitted from the public GitHub mirror.
