import type { UserConfig } from "@commitlint/types"

// Conventional Commits, as jleveneur/config shares them: the squashed PR title
// becomes the commit message, and release-please reads the type.
const config: UserConfig = { extends: ["@jleveneur/config/commitlint.js"] }

export default config
