# Contributing to the BladeKeep NWN Preservation Archive

Thank you for helping preserve the history of the original AOL *Neverwinter Nights* and the recovered BladeKeep collection.

This repository is an independent, non-commercial preservation project. Contributions are welcome when they improve accuracy, accessibility, navigation, attribution, provenance, or long-term preservation without unnecessarily rewriting the historical record.

## Useful contributions

Helpful contributions include:

- Reporting broken links, missing assets, or unreadable pages.
- Repairing static-site navigation and rendering problems.
- Correcting transcription, attribution, or cataloguing errors.
- Providing reliable historical context or provenance.
- Improving the modern archive interface without altering preserved material.
- Documenting additional recovered artifacts.
- Improving accessibility while retaining the archive’s visual character.
- Identifying privacy, security, or rights concerns.

## Preservation principles

### Preserve before modernizing

Recovered pages should remain as visually and textually faithful as practical. Period terminology, spelling, formatting, and presentation are part of the historical record.

Do not rewrite historical content merely to make it sound contemporary.

### Keep repairs minimal

Changes inside `original-site/` should address a specific preservation need, such as:

- Broken relative paths.
- Missing static-host replacements for obsolete services.
- Invalid markup that prevents recovered content from appearing.
- Navigation that no longer works outside its original host.
- Security issues introduced by obsolete web behavior.

When a historical file must be changed, preserve its wording and appearance wherever possible and keep the repair narrowly scoped.

### Separate history from interpretation

New explanations, warnings, corrections, or contextual notes generally belong in the modern archive layer rather than inside recovered historical pages.

If historical information is uncertain, describe the uncertainty rather than presenting an assumption as fact.

### Preserve sources

Changes to `preservation-data/`, artifact descriptions, dates, attribution, or source records should be supported by evidence. Include the source or reasoning in the issue or pull request.

Do not remove source information merely because a source is incomplete or unavailable.

## Repository areas

- `original-site/` — repaired static reconstruction of the recovered BladeKeep site.
- `preservation-data/` — recovery and source records.
- `library/`, `news/`, `screenshots/`, `downloads/`, and `guestbook/` — modern archive presentation.
- `assets/` — shared modern styles and scripts.
- `NOTICE.md` — rights and preservation notice.

Please avoid broad formatting passes across recovered files. Large mechanical rewrites can obscure differences and make preservation history harder to review.

## Historical corrections and attribution

When proposing a historical correction, please include as much of the following as possible:

- The page or artifact involved.
- The current text or attribution.
- The proposed correction.
- Supporting evidence or source.
- Whether the correction should alter a historical page or appear as a modern archival note.

Firsthand recollections are welcome. Please identify them as recollections when they cannot be independently verified.

## Rights and stewardship

Recovered historical material is not relicensed by this repository. Copyright, trademark, software, artwork, and other rights remain with their respective owners.

Only submit material you created, have permission to share, or can lawfully provide for preservation. A contribution does not change the rights status of third-party historical material.

Rights holders, original BladeKeep administrators or contributors, authors, and artists should use the archive’s [Preservation & Stewardship page](https://bottlemagic.github.io/bladekeep-nwn/preservation/) for attribution, correction, removal, or stewardship requests.

Please avoid placing sensitive personal information or private rights correspondence in a public issue.

## Recovered software and binaries

Do not add executables, archives, disk images, or other software binaries without prior discussion.

A proposed binary contribution should include:

- Original filename and source.
- File size.
- SHA-256 hash.
- Known provenance.
- Redistribution or rights information.
- A description of any safety concerns.

Metadata-only preservation may be preferred when redistribution rights or file safety are uncertain.

## Reporting a problem

Before opening an issue:

1. Confirm that the problem still occurs on the deployed archive.
2. Include the affected page URL.
3. Describe how you reached the page.
4. Include a screenshot when the problem is visual.
5. Note whether refreshing or navigating back changes the behavior.
6. Distinguish a broken restoration from historically preserved behavior when possible.

Security vulnerabilities should not be disclosed in a public issue. Follow the repository’s `SECURITY.md` reporting instructions.

## Making a pull request

1. Create a focused feature branch from the current `main` branch.
2. Keep the change limited to one repair or closely related set of repairs.
3. Explain why the change is necessary.
4. Identify any recovered historical files modified.
5. Describe how historical wording and presentation were preserved.
6. Test the affected paths before submitting.
7. Open a pull request rather than committing directly to `main`.

## Testing changes

This is a static HTML, CSS, and JavaScript archive with no build step.

Before submitting a pull request, verify that:

- Links use relative, case-correct paths.
- Pages work under the GitHub project path `/bladekeep-nwn/`.
- Modern Archive Library links retain the complete restored frameset.
- The Neverwinter Nights logo and NWN’er panels appear where expected.
- Recovered text remains readable.
- Navigation works both within the restored site and back to the modern archive.
- No credentials, private information, or unnecessary external resources were added.
- Visual changes were checked at a normal desktop viewport.
- `git diff --check` reports no whitespace errors.

## Pull-request description

Please include:

- A concise summary of the change.
- The preservation problem being addressed.
- Files or archive areas affected.
- Testing performed.
- Screenshots for visible changes.
- Sources for historical or attribution corrections.
- Any remaining uncertainty or follow-up work.

## Community expectations

Be respectful of former players, contributors, rights holders, researchers, and other visitors.

Historical material may preserve period language or viewpoints for documentary reasons. Its preservation is not an endorsement. Current contributions and community discussions must follow the repository’s `CODE_OF_CONDUCT.md`.

## A final note

Careful, well-documented contributions help ensure that this small piece of online-game history remains understandable and available.
