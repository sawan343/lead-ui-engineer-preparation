# Lead UI Engineer Preparation Checklist

A practical, interactive checklist for preparing for a Lead UI Engineer role.

## GitHub Page

The checklist is published through GitHub Pages from this repository.

## Features

- Organized preparation phases
- Checkbox-based progress tracking
- Progress and light/dark theme saved in a secret GitHub Gist
- Filterable preparation topics
- Responsive layout for desktop and mobile
- A visual career-journey view at [`roadmap.html`](roadmap.html)
- Expandable topics in each journey mission, sharing topic progress with the checklist
- The complete original preparation list, including data structures and algorithms

The journey's mission checkboxes and reset button are separate from the topic checkboxes.

## Connect GitHub

1. Create a GitHub personal access token with Gist read and write access. For a classic token, select only the `gist` scope. This scope grants access to all of your Gists, so use the minimum permissions and an expiration date.
2. Enter the token in the site, not in an issue, chat, or repository. It stays in the current browser tab's session storage until disconnecting or closing that tab; scripts running on the site can access it.
3. Connect on every device with a token for the **same GitHub account**. The site finds or creates a secret Gist and loads your progress. Secret Gists are not listed publicly, but anyone with their URL can view them.
4. To migrate existing progress once, choose **Import browser progress**. This merges checked topics and missions into the Gist and applies the saved browser theme. The old browser data is not deleted.

Each change is saved through the GitHub REST API. Wait for the saved confirmation before leaving; if a save fails, retry it or explicitly discard it. Progress reloads when you return to the tab, or you can select **Refresh from GitHub**. A failed refresh blocks edits until it succeeds. GitHub API rate limits apply. The site fetches the latest Gist before each change, but simultaneous edits from different tabs or devices can still overwrite each other; avoid editing concurrently. Gist revision history may retain earlier progress after a reset.

GitHub Pages is a static site: it has no authentication backend and does not receive or store your token on a server. The token must be entered again in a new tab or session. Revoke a compromised token in GitHub settings.

## Run locally

Open `index.html` in a browser, or serve the repository with any static web server.

Run the checks with `node --test tests/*.test.js`.
