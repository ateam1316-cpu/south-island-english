# Working on South Island English

This repository is a static Traditional Chinese travel-English learning site.
It targets mobile Safari, including iPhone 17 and iPhone 17 Pro. Keep the site
simple, with no frontend build, paid APIs, database, server functions or accounts.

## Project files

- `site/` is the only deployment directory. Use plain HTML, CSS and JavaScript.
- `site/course-data.js` contains the roadmap and current sample lessons.
- `site/speech.js` allows only local English voices (`localService === true`).
  Do not add remote TTS or silently fall back to an unspecified browser voice.
- Learning data stays in the browser; preserve storage compatibility and backup import.
- The 90-day roadmap is a plan. Keep unfinished lessons clearly marked. Do not
  claim all lessons exist, or that real iPhone audio was tested without testing it.

## Cloud setup and checks

Use Node.js 24 LTS where available (Node.js 20+ is required). No npm installation
is necessary for the site or the dependency-free checks:

```sh
node scripts/cloud-setup.cjs
```

For a browser preview, run `node scripts/preview.cjs` on port 3000. It serves only
`site/` and needs no secret. Use the cloud environment's configured HTTP preview.
Do not run the Windows-specific `scripts/verify*.cjs` scripts on Linux; they use
the local desktop's bundled Playwright and Chrome paths. Use the cloud browser
tools for visual checks when available, and report the scope of testing honestly.

## Publishing changes

The live site is updated by `.github/workflows/deploy.yml` when website files are
pushed to `main`. For a user request to update the live site, run the checks,
commit and push the requested changes when repository permissions allow it.
If a pull request is required, open it and explain that deployment waits for its
merge into `main`. Never force-push or overwrite unrelated changes.

Cloudflare credentials belong only in GitHub Actions Secrets. The cloud coding
environment does not need a Cloudflare token. Never print tokens, put them in
files, or request that the user paste them in chat.

Use Pages Direct Upload. Do not enable Cloudflare Git builds, Worker scripts,
paid services, paid GitHub runners or automatic credit purchases. Do not modify
other Cloudflare projects or cloud environments. If an operation needs user
authentication, pause and explain the exact required step.

The user works on their own computer at the same time. Do not operate their
mouse, keyboard, clipboard, browser windows or desktop. Use background APIs and
repository tools, or ask the user to complete necessary UI steps themselves.
