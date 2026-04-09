//lint-staged.config.mjs
export default {
  "*.{mjs,js,jsx,ts,tsx}": ["oxlint", "oxfmt --check"],
  // Lint Yaml files with yamllint
  "!(pnpm-lock.yaml|.github/**)*.{yml,yaml}": "pnpm exec yamllint-ts -- ",
  "*.hbs": "pnpm exec ember-template-lint -- ",
  "*.rs": () => "cargo fmt --check",
};
