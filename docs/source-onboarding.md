# Resort source onboarding

Complete this checklist for every resort before publishing a new camera or automatic conditions feed.

| Check              | Requirement                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Official ownership | Record the resort-owned page or documented provider endpoint, never a third-party re-broadcast.                                           |
| Permission         | Confirm the site terms, partner agreement, or written permission allows the intended display/use.                                         |
| Camera mode        | Test the exact source in a browser. Set `embed` only when it frames successfully and permission allows it; otherwise use `official-link`. |
| Attribution        | Save the source name, destination URL, and a source-check timestamp in `cameras`.                                                         |
| Operations adapter | Use `official-api` only for a documented endpoint that permits automated access. Otherwise use `official-link` or approved manual entry.  |
| Freshness          | Set a refresh cadence and flag records stale when the expected report is missing.                                                         |
| Release check      | Verify mobile view, external link, source label, and outage/fallback behavior.                                                            |

Never proxy a resort video stream, scrape a camera image, or cache/re-host imagery without explicit authorization.
