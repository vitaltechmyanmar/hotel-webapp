# Browser validation matrix

U1 runs Playwright against the locally installed Chromium browser using the `Desktop Chrome` device profile. This is the automated browser check available in the development workspace.

Before release, run the public home, room discovery, availability validation, guest access redirect, and staff-shell protected-route flows on the current and immediately previous evergreen versions of Chrome/Chromium, Firefox, Edge, and Safari where those platforms are supported. Include keyboard-only navigation and automated accessibility scanning for the home and guest-access flows.

The local CI configuration currently validates Chromium only; cross-browser execution is a release-pipeline responsibility once the browser matrix is provisioned.
