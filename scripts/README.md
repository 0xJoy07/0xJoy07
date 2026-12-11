After editing a profile SVG, run `node scripts/version-assets.mjs` and commit
the SVG and README together. Each image URL includes a hash of its contents,
so a changed image gets a fresh cache key. Running the command again without
changing images leaves the README untouched.

The profile workflow also updates these versions on pushes to main/master and
after scheduled or manual stats refreshes. It requires Actions write access.
A normal Git push is sufficient; force-pushing does not invalidate image caches.
