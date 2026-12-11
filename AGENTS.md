# Website visual review

After implementing and verifying each website change, delegate a read-only review to `website_visual_reviewer` and wait for the result before reporting completion. Pass the current diff scope, the user's visual references, and the local preview URL or fresh desktop and mobile screenshots. Address confirmed regressions caused by the change and verify the fix. Report unrelated findings as context. The reviewer itself does not delegate another review.

The project agent is defined in `.codex/agents/website-visual-reviewer.toml`. When the session can spawn agents but cannot select a named profile, use that file's instructions to launch the reviewer.
