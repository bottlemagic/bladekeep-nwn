# GitHub Pages deployment notes

## Recommended repository layout

The contents of this folder are the repository root. Do **not** put them inside another `publish/` folder unless your Pages workflow is configured for that folder.

## Simple branch deployment

Use GitHub **Settings → Pages → Deploy from a branch → main → /(root)**.

No Actions workflow is required.

## Custom domain

If you later use a custom domain, configure it in GitHub Pages settings first. GitHub can create/manage the appropriate `CNAME` file. Do not add a placeholder CNAME to this archive.

## Files intentionally omitted

The public GitHub build does not contain:

- `NWNOffline.zip`
- BladeKeep's recovered `moslo.exe`
- the full untouched `archive-original/` preservation tree

The first two remain documented on the Downloads page with hashes. The complete recovery should be retained separately as the preservation master.

## Before launch

- Make sure your GitHub profile or repository exposes a contact route for rights holders/former contributors.
- Keep the repository non-commercial unless you have separately reviewed the relevant rights.
- Review any future additions before committing historical executables or third-party binaries.
