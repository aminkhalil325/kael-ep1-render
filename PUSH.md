# Pushing this project to GitHub and rendering there

Everything needed is in the project folder. The repo is public, renders the episode, downloads the mp4, and is then
deleted. Nothing here touches the user's own accounts beyond the token they hand over.

## 0. What the token must be allowed to do

- push code, **including a workflow file**: a classic token needs the `workflow` scope as well as `repo`
- delete the repo afterwards: `delete_repo` scope

Without `workflow`, GitHub rejects the push with "refusing to allow a Personal Access Token to create or update
workflow".

## 1. Create the repo and push

The folder is already a git repo with the work committed (branch `master`, two commits), so this is all that is needed:

    cd project
    git log --oneline | head -2      # expect the two commits, nothing to commit
    gh repo create kael-ep1-render --public --source=. --remote=origin --push

If you ever need to rebuild the history from scratch instead:

    git init -b main && git add -A && git -c user.name="render" -c user.email="render@example.com" commit -m "Kael episode 1" 

Check what actually went up before spending runner time:

    git ls-files | wc -l          # expect a few hundred: src, tools, public/audio/vo, package files, docs
    git ls-files | grep -c node_modules   # must be 0
    du -sh .git                   # expect a few MB, not GB

## 2. Trigger the render

    gh workflow run render-episode.yml --repo "$(gh repo view --json nameWithOwner -q .nameWithOwner)"

    # find the run and watch it
    gh run list --workflow=render-episode.yml --limit 3
    gh run watch <run-id>

Sixteen chunk jobs run in parallel and each writes one artifact; the `assemble` job then stitches them into
`episode1`. A single job cannot render the whole episode inside GitHub's 6 hour limit, which is why it is split.

## 3. Download the episode

    gh run download <run-id> -n episode1 -D ./download
    ls -la download/episode1.mp4
    ffprobe -v error -show_entries format=duration,size -of default=nw=1 download/episode1.mp4

The duration should read about 165 s. If a chunk job failed, `assemble` fails too and nothing is uploaded: fix or re-run
the failed chunk with

    gh run rerun <run-id> --failed

## 4. Delete the repo

    gh repo delete <owner>/kael-ep1-render --yes

Confirm it is gone:

    gh repo view <owner>/kael-ep1-render    # should say "Could not resolve to a Repository"

Artifacts go with the repo. If the mp4 is needed later, keep the downloaded copy.

## Notes

- Runners are 4 vCPU / 16 GB; the workflow renders with `--concurrency=4` and `--gl=swangle` (software WebGL, which is
  what a runner without a GPU has). Locally the project uses whatever `GL` is set to.
- `out/`, `node_modules/` and any mp4 are gitignored; the voiceover files in `public/audio/vo/` are committed on
  purpose, because the render needs them.
- If a chunk job hits the 350 minute timeout, lower `chunk_frames` (the workflow input) and raise `CHUNKS`/the matrix to
  match: smaller chunks, more jobs, same total work.
