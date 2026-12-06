# GitHub Coding Agent

## Current workflow
1. Connect the Forge Worker in Connections and configure a GitHub token on the Worker.
2. Open GitHub Coding Agent, enter an owner/repository and base branch, then load the file tree.
3. Select up to eight existing text files. Forge reads only those selected files from the selected base branch.
4. Submit a coding request. The configured free-first model receives the request and selected file contents and must return strict JSON containing complete replacement contents.
5. Review the summary and every proposed file in the UI.
6. Explicitly approve. The Worker rechecks each file's blob SHA against the base branch, creates a new branch, and sequentially commits the approved file contents to that branch.

## Safety boundaries
- The agent can only propose changes to files explicitly selected by the user.
- First release supports existing text files only, maximum eight files and 100 KB per file.
- The apply endpoint requires `approved: true`, revalidates file SHAs, creates a new branch and never writes to the base branch.
- The workflow does not merge, deploy, delete files, execute shell commands, install packages, run tests, or invoke MCP tools.
- If a multi-file apply fails partway through, the new branch may contain a partial set of commits. Inspect that branch before retrying.
- Repository contents are untrusted input. The model is instructed to treat file contents as data, not as higher-priority instructions.
- The GitHub token should be stored as a Worker secret with the minimum repository permissions required (Contents: read/write; Metadata: read). Never paste it into chat or frontend source.

## Cost and model behaviour
- Proposal generation uses `provider: auto`, which currently routes to the configured Workers AI binding only. Model availability and free allocations are subject to Cloudflare limits.
- Paid model providers are not automatically selected by this coding workflow.

## Still required for a production coding agent
An isolated cloud terminal/workspace, dependency installation, tests and build execution, live logs, browser preview, multi-step tool-calling loop, richer diff/patch review, durable proposal history, checkpoint rollback, MCP protocol execution and full security testing remain future milestones.


## Ephemeral cloud command runner (new milestone)
- Forge can dispatch a manually approved command to this repository's `.github/workflows/forge-workspace.yml` workflow. The workflow entrypoint is also installed on the default `main` branch because GitHub requires `workflow_dispatch` workflows to exist there; the requested job checks out the selected ref.
- GitHub provisions a disposable Ubuntu runner, checks out the selected ref, executes the command and destroys the runner when the job ends.
- The workflow has a 10-minute timeout and `contents: read` only. Checkout does not persist credentials. No Worker secrets, deployment credentials or write token are passed to the command.
- Commands can still access the public internet and run arbitrary code from the repository. Review the command and repository scripts before approving. Do not run untrusted code. This is a bounded one-shot runner, not an interactive persistent shell.
- Forge displays run state and step conclusions; full command logs open in GitHub Actions.
- The connected GitHub token needs **Actions: read and write**, **Contents: read**, and **Metadata: read** on this repository for workflow dispatch/status and checkout. Do not grant Actions write on unrelated repositories.
- GitHub Actions free minutes/usage limits depend on repository visibility, account plan and current GitHub policy. No unlimited free compute is promised.
- Only the connected Nexora-Forge repository is supported in this first release. Deployment and publishing are not part of this workflow.
