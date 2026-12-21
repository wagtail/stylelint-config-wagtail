# Contribution Guidelines

We welcome all support, whether on bug reports, feature requests, code, design, reviews, tests, documentation, and more.

## Development

### Install

> Clone the project on your computer, and install [Node](https://nodejs.org), [fnm](https://github.com/Schniz/fnm), and [pnpm](https://pnpm.io/installation).

```sh
# Switch to the right version of Node.
fnm use
# Then, install all project dependencies.
pnpm install
```

Also take the time to integrate [Vite+](https://viteplus.dev/) with your code editor, for code formatting and linting.

### Working on the project

> Everything mentioned in the installation process should already be done.

```sh
# Make sure you use the right node version.
fnm use
# View available commands with:
pnpm run
# Most used commands:
pnpm run test:watch
pnpm run lint
```

Commit hooks to check staged files are set up automatically on `pnpm install`. To disable them in your clone, run `pnpm exec vp hooks disable`.

### Releasing a new version

- Make a new branch for the new release.
- Follow [stylelint’s semantic versioning policy](https://stylelint.io/about/semantic-versioning) to determine what new version to create.
- Update the [CHANGELOG](CHANGELOG.md).
- If there are breaking changes, make sure to document them separately, and add any upgrade considerations.
- Update the version number in `package.json`, following semver.
- Make sure the documentation is up-to-date (`pnpm run write-rules`)
- Make a PR and squash merge it.
- Tag the release commit with the version number prefixed with `v`.
- Push
- GitHub Actions is set up for [Trusted publishing for npm packages](https://docs.npmjs.com/trusted-publishers)

Done! Verify all is well in GitHub Actions / npm after the publish job ran.

As a last step, you may want to go update a project using this library to check that all is well in a fully separate environment.

## Documentation styleguide

Keep code and documentation changes focused. Avoid needless churn from unrelated reformatting, rewording or updating examples that still work. Review the diff before submitting.

Decide how long the information should stay useful, section by section.

- **Timeless guidance** should make sense across releases. Explain how to use the project without relying on version numbers, dates, other documents or future plans. For example, keep the README’s installation command and example upgrade prompt version-independent.
- **Time-sensitive guidance** should include the details readers need to act on it. Record versions and migration steps in the changelog. Use the roadmap for plans and link to the relevant proposals or issues. In the README, update compatibility comparisons when support changes and use published, compatible versions in examples that require pins.

Regenerate the README’s rules table with `pnpm run write-rules` when rules change. Review the generated diff separately from the prose.
