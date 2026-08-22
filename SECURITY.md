# Security Policy

## Supported Project Areas

This is a static historical archive rather than versioned software. Security fixes apply to the current `main` branch and deployed GitHub Pages site.

|           Project area                            |          Supported        |
|                ---                                |            :---:          |
| Current `main` branch deployment                  |             Yes           |
| Modern archive pages and scripts                  |             Yes           |
| Restored-site navigation and preservation bridges |             Yes           |
| Guestbook and giscus integration                  |             Yes           |
| Files actively offered for download               |             Yes           |
| Unmerged branches and third-party forks           |             No            |
| Retired websites, software, and online services   |             No            |

## Reporting a Vulnerability

Do not report vulnerabilities through a public issue, pull request, Discussion, or guestbook entry.

Use GitHub's private vulnerability reporting feature:

1. Open the repository's **Security and quality** tab.
2. Select **Report a vulnerability**.
3. Submit the report privately.

If private reporting is unavailable, use the private contact method listed on the maintainer's GitHub profile.

Please include:

- The affected page, file, or URL.
- A description of the vulnerability and its potential impact.
- Reproduction steps.
- Browser or operating-system details when relevant.
- A safe proof of concept or screenshot, if available.
- Any suggested mitigation.

Do not access information that does not belong to you, disrupt the site, modify data, or expose the issue publicly before it can be investigated.

## Response

This is a volunteer-run preservation project without a guaranteed service level.

The maintainer will make a reasonable effort to acknowledge reports within seven days, confirm whether the issue is reproducible, and coordinate a repair and appropriate disclosure.

Reports may be declined if they cannot be reproduced, affect only an unsupported third-party service, or concern preserved historical behavior without a current security impact.

## Scope

Relevant security issues include:

- Untrusted external content loading inside the archive.
- Script injection or unsafe URL handling.
- Exposed credentials or private information.
- Unsafe redirects or navigation.
- Guestbook integration vulnerabilities.
- Malicious or substituted downloadable files.
- Repository automation with excessive permissions.
- Historical features that create an active risk for current visitors.

The following are generally not security vulnerabilities:

- Broken historical links.
- Obsolete HTML, framesets, or browser compatibility.
- Period content retained as part of the historical record.
- Problems in retired third-party services.
- Automated scanner results without a reproducible impact.
- Public repository identifiers used by giscus.
- Missing headers that GitHub Pages does not permit the repository to configure.

## Preserved Downloads

If you believe an actively downloadable file is unsafe, corrupted, substituted, or incorrectly identified, report it privately and include its SHA-256 hash.

Do not post suspected malware in a public issue.

## Good-Faith Research

Use only the minimum testing necessary to demonstrate an issue. Avoid collecting personal information, causing disruption, establishing persistence, or affecting third-party services.

Please allow reasonable time for investigation and repair before publishing vulnerability details. Reporters may be credited or remain anonymous upon request.

## Other Requests

Use public issues for ordinary broken links, rendering problems, transcription corrections, and archival questions.

Rights holders and original contributors should use the archive's [Preservation & Stewardship page](https://bottlemagic.github.io/bladekeep-nwn/preservation/) for attribution, correction, removal, or stewardship requests.
