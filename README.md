# [@wagtail/stylelint-config-wagtail](https://www.npmjs.com/package/@wagtail/stylelint-config-wagtail) [<img src="https://raw.githubusercontent.com/wagtail/stylelint-config-wagtail/main/.github/stylelint-logo.svg?sanitize=true" alt="Stylelint" width="90" height="90" align="right">](https://stylelint.io)

[![@wagtail/stylelint-config-wagtail on npm](https://img.shields.io/npm/v/@wagtail/stylelint-config-wagtail.svg)](https://www.npmjs.com/package/@wagtail/stylelint-config-wagtail)

> Shareable stylelint config for CSS and SCSS, following [Wagtail’s code style](https://docs.wagtail.org/en/latest/contributing/ui_guidelines.html).

- [Quality standards](#quality-standards)
- [Usage](#usage)
- [Related tools](#related-tools)
  - [Complementary tools](#complementary-tools)
  - [Alternatives](#alternatives)
- [Links](#links)
- [Contribution Guidelines](#contribution-guidelines)
  - [Install](#install)
  - [Development](#development)
- [Rules](#rules)

## Quality standards

This config helps contributors write CSS and SCSS that is reliable, easy to change, and usable across a wide range of languages and display settings.

- **Catch stylesheet mistakes early.** Flag invalid or conflicting styles before they cause unexpected behaviour in the browser.
- **Keep the cascade predictable.** Use consistent naming and limit selector complexity so component styles are easy to find, reuse, and override.
- **Build on shared design tokens.** Use shared values to keep components consistent and make it easier to customise the interface across a project.
- **Support both text directions.** Write layouts that adapt to left-to-right and right-to-left languages.
- **Respect users’ contrast settings.** Preserve the browser’s ability to apply the user’s chosen colours so the interface can adapt to their needs.

Verify these goals in rendered pages as well as in the stylesheet. See [Wagtail’s UI coding guidelines](https://docs.wagtail.org/en/latest/contributing/ui_guidelines.html#css-guidelines) for practical examples.

## Usage

Install stylelint, and the config:

```sh
npm install --save-dev stylelint @wagtail/stylelint-config-wagtail
```

Then [configure stylelint to use this config](https://stylelint.io/user-guide/configuration/#extends). As a `stylelint.config.js` or `stylelint.config.mjs` in the root of your project:

```js
/** @type {import('stylelint').Config} */
export default {
  // See https://github.com/wagtail/stylelint-config-wagtail for rules.
  extends: '@wagtail/stylelint-config-wagtail',
};
```

### Tips

#### Linting setup for ongoing projects

Review our [CHANGELOG](https://github.com/wagtail/stylelint-config-wagtail/blob/main/CHANGELOG.md) for guidance on how to upgrade a project’s linting to a specific version.

More generally, when retrofitting stricter linting onto an existing project, consider [a gradual approach to linting strictness](https://thib.me/upgrading-to-stricter-eslint-config), so you can start using linting without having to change significant portions of the project’s code. Here is an example, disabling commonly hard-to-retrofit rules:

```js
// Rules which we ideally would want to enforce but are reporting too many issues currently.
const legacyRules = {
  'max-nesting-depth': null,
  'selector-max-specificity': null,
};

/** @type {import('stylelint').Config} */
export default {
  // See https://github.com/wagtail/stylelint-config-wagtail for rules.
  extends: '@wagtail/stylelint-config-wagtail',
  rules: {
    ...legacyRules,
  },
};
```

#### Agent skills

This project ships two agent skills for AI coding agents:

- `upgrading-stylelint` — for auditing or carrying out a Stylelint upgrade within a project, including checking the upgrade path, reviewing migration guides, updating dependencies or config, running QA, and reporting follow-up work.
- `upgrading-shared-stylelint-config` — for upgrading this shared Stylelint configuration itself to a new major release, including updating version constraints, reconfiguring rules, and releasing.

Install the project skills with [Vercel Lab’s Agent Skills](https://github.com/vercel-labs/agent-skills):

```sh
npx skills add wagtail/stylelint-config-wagtail
```

Example prompt:

```text
Use the upgrading-stylelint skill to upgrade this project to the latest Stylelint release and a compatible version of stylelint-config-wagtail. Update dependencies and config as needed, update as much of the styles as you can if safe.
```

#### Common CLI flags

We recommend the following `run` script to add to your `package.json`:

```json
"lint:css": "stylelint --report-needless-disables --report-unscoped-disables 'src/sass'"
```

- Use [`--report-needless-disables`](https://stylelint.io/user-guide/cli#--report-needless-disables---rd) to ensure you do not use more `stylelint-disable` comments than needed.
- Use [`--report-unscoped-disables`](https://stylelint.io/user-guide/cli#--report-unscoped-disables---rud) to prevent fully disabling linting.
- Target specific folders so Stylelint doesn’t attempt to lint other file types, say JS or HTML files.

#### `.stylelintignore`

Stylelint supports ignore patterns in a `.stylelintignore` file, however we tend not to use this since we lint all files within a given folder.

### Prettier

This config is [Prettier](https://prettier.io/)-compatible, there isn’t anything extra needed.

### Design tokens

We enforce consistent use of design tokens for values of colors, fonts, spacing, and z-index. We allow CSS-native keyword values, and external references (variables, functions, etc).

### Tailwind

This config should work with [Tailwind](https://tailwindcss.com/) with no adjustments needed. Please submit an issue if that’s not the case.

### prek for pre-commit hooks

We recommend [prek](https://prek.j178.dev/), an implementation of the pre-commit framework to manage hooks. Our sample setup uses a standard `.pre-commit-config.yaml`, so the same configuration also works with `pre-commit` if needed:

```yaml
default_language_version:
  node: system
repos:
  - repo: https://github.com/thibaudcolas/pre-commit-stylelint
    rev: v18.2.0
    hooks:
      - id: stylelint
        files: \.(css|scss)$
        additional_dependencies:
          - stylelint@18.2.0
          - '@wagtail/stylelint-config-wagtail@3.0.0'
```

## Related tools

### Complementary tools

To get the most out of this config, it is assumed that projects have the following tools set up:

- [Vite+](https://viteplus.dev/) (or another code formatter such as [Prettier](https://prettier.io/)) for automated formatting of stylesheets.
- [Browserslist](https://github.com/browserslist/browserslist) and [autoprefixer](https://github.com/postcss/autoprefixer).

### Alternatives

[Biome](https://biomejs.dev/linter/rules/#css) and ESLint’s official [`@eslint/css`](https://github.com/eslint/css) plugin cover many of the same CSS correctness checks as Stylelint. This config also enforces Wagtail’s BEM class naming, design tokens for values such as spacing and colours, and ordering of variables, at-rules, and declarations.

| Criteria                       | Stylelint with this config                                                                             | Biome                                                                                                                                                 | `@eslint/css`                                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versions compared              | [Stylelint 18.2.0](https://stylelint.io/changelog/#1820---2026-12-02)                                  | [2.6.11](https://github.com/biomejs/biome/releases/tag/%40biomejs%2Fbiome%402.6.11)                                                                   | [2.0.1](https://github.com/eslint/css/releases/tag/css-v2.0.1), with ESLint 9.15+ and flat config                                                          |
| Rule coverage                  | 72 enabled rules across CSS and SCSS, listed under [Rules](#rules)                                     | 53 stylesheet rules, 27 recommended                                                                                                                   | 15 CSS rules, 11 in `css/recommended`                                                                                                                      |
| Examples of correctness checks | Unknown units, duplicate declarations, invalid selectors                                               | Unknown properties, functions, and units                                                                                                              | Invalid properties and grid areas, duplicate imports, unmatchable selectors                                                                                |
| Examples of conventions        | BEM naming, logical properties, design token usage, declaration and at-rule ordering                   | Opt-in rules such as `useLogicalProperties` and `noHexColors`                                                                                         | Opt-in rules such as `prefer-logical-properties`, `relative-font-units`, and `use-layers`                                                                  |
| SCSS linting                   | Included via `postcss-scss` and `stylelint-scss`                                                       | CSS rules also run on SCSS. Some checks have limited coverage for loops and mixins. [SCSS support](https://biomejs.dev/blog/biome-v2-6/#scss-support) | Requires custom syntax such as [SCSSTree](https://github.com/humanwhocodes/scsstree#limitations). Some recommended CSS rules need to be disabled for SCSS. |
| Formatting                     | Separate formatter such as Vite+ or Prettier                                                           | Built-in CSS and SCSS formatter                                                                                                                       | Separate formatter such as Vite+ or Prettier                                                                                                               |
| Browser compatibility          | Optional [`stylelint-plugin-use-baseline`](https://github.com/ryo-manba/stylelint-plugin-use-baseline) | Opt-in [`useBaseline`](https://biomejs.dev/linter/rules/use-baseline/css/)                                                                            | `use-baseline` in `css/recommended`                                                                                                                        |

Biome’s `biome migrate stylelint` command reads JSON or JavaScript configs and migrates rules it implements identically by default. Use `--include-inspired` to migrate additional rules and review the result for differences in rule options and behavior. [Migration guide](https://biomejs.dev/installation/migrate-from-other-tools/#migrate-from-stylelint) · [Stylelint rule mappings](https://biomejs.dev/linter/rules/#stylelint)

Oxlint lints JavaScript and TypeScript. For stylesheets, the Oxc toolchain provides CSS and SCSS formatting through Oxfmt, which Vite+ exposes as `vp fmt`. Projects using Vite+ can pair it with Stylelint for stylesheet linting. [Oxc compatibility matrix](https://oxc.rs/compatibility) · [Oxfmt language support](https://oxc.rs/docs/guide/usage/formatter/language-support)

## What’s included

> See [`index.js`](./index.js) for the config definition. This package includes configuration from:
>
> - [stylelint-config-recommended-scss](https://github.com/stylelint-scss/stylelint-config-recommended-scss)
> - [`stylelint-order`](https://github.com/hudochenkov/stylelint-order)
> - [`stylelint-declaration-strict-value`](https://github.com/AndyOGo/stylelint-declaration-strict-value)

## Rules

<!-- AUTO GENERATED - run `pnpm run write-rules` to update - do not modify manually -->
<!-- RULES:START -->

| Rule                                                         | Config                                                                      |
| ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| [`at-rule-no-deprecated`][0]                                 | Enabled                                                                     |
| [`block-no-empty`][1]                                        | Enabled                                                                     |
| [`color-hex-length`][2]                                      | `"short"`                                                                   |
| [`color-named`][3]                                           | `"never"`                                                                   |
| [`color-no-invalid-hex`][4]                                  | Enabled                                                                     |
| [`comment-no-empty`][5]                                      | Enabled                                                                     |
| [`custom-property-no-missing-var-function`][6]               | Enabled                                                                     |
| [`declaration-block-no-duplicate-custom-properties`][7]      | Enabled                                                                     |
| [`declaration-block-no-duplicate-properties`][8]             | Enabled                                                                     |
| [`declaration-block-no-redundant-longhand-properties`][9]    | `{"ignoreShorthands":["/margin/","/padding/"]}`                             |
| [`declaration-block-no-shorthand-property-overrides`][10]    | Enabled                                                                     |
| [`declaration-no-important`][11]                             | Enabled                                                                     |
| [`declaration-property-value-allowed-list`][12]              | Enabled - [see Config][config]                                              |
| [`declaration-property-value-disallowed-list`][13]           | `{"/^border/":["none"],"word-break":["break-word"]}, {"severity":"error"}`  |
| [`declaration-property-value-keyword-no-deprecated`][14]     | Enabled                                                                     |
| [`font-family-no-duplicate-names`][15]                       | Enabled                                                                     |
| [`font-family-no-missing-generic-family-keyword`][16]        | Enabled                                                                     |
| [`function-calc-no-unspaced-operator`][17]                   | Enabled                                                                     |
| [`function-linear-gradient-no-nonstandard-direction`][18]    | Enabled                                                                     |
| [`function-url-quotes`][19]                                  | `"always"`                                                                  |
| [`keyframe-block-no-duplicate-selectors`][20]                | Enabled                                                                     |
| [`keyframe-declaration-no-important`][21]                    | Enabled                                                                     |
| [`length-zero-no-unit`][22]                                  | Enabled                                                                     |
| [`max-nesting-depth`][23]                                    | `3`                                                                         |
| [`media-feature-name-no-unknown`][24]                        | Enabled                                                                     |
| [`media-type-no-deprecated`][25]                             | Enabled                                                                     |
| [`named-grid-areas-no-invalid`][26]                          | Enabled                                                                     |
| [`nesting-selector-no-missing-scoping-root`][27]             | `{"ignoreAtRules":["mixin"]}`                                               |
| [`no-duplicate-at-import-rules`][28]                         | Enabled                                                                     |
| [`no-empty-source`][29]                                      | Enabled                                                                     |
| [`no-invalid-double-slash-comments`][30]                     | Enabled                                                                     |
| [`no-invalid-position-at-import-rule`][31]                   | `{"ignoreAtRules":["use","forward"]}`                                       |
| [`no-invalid-position-declaration`][32]                      | `{"ignoreAtRules":["mixin"]}`                                               |
| [`no-irregular-whitespace`][33]                              | Enabled                                                                     |
| [`order/order`][34]                                          | Enabled - [see Config][config]                                              |
| [`property-disallowed-list`][35]                             | `["/forced-color-adjust/","/left/","/right/","text-transform","word-wrap"]` |
| [`property-no-deprecated`][36]                               | Enabled                                                                     |
| [`property-no-unknown`][37]                                  | Enabled                                                                     |
| [`property-no-vendor-prefix`][38]                            | Enabled                                                                     |
| [`rule-empty-line-before`][39]                               | `"always", {"except":["after-single-line-comment","first-nested"]}`         |
| [`scale-unlimited/declaration-strict-value`][40]             | Enabled - [see Config][config]                                              |
| [`scss/at-extend-no-missing-placeholder`][41]                | Enabled                                                                     |
| [`scss/at-if-no-null`][42]                                   | Enabled                                                                     |
| [`scss/at-rule-no-unknown`][43]                              | Enabled - [see Config][config]                                              |
| [`scss/comment-no-empty`][44]                                | Enabled                                                                     |
| [`scss/declaration-nested-properties-no-divided-groups`][45] | Enabled                                                                     |
| [`scss/dollar-variable-no-missing-interpolation`][46]        | Enabled                                                                     |
| [`scss/function-quote-no-quoted-strings-inside`][47]         | Enabled                                                                     |
| [`scss/function-unquote-no-unquoted-strings-inside`][48]     | Enabled                                                                     |
| [`scss/load-no-partial-leading-underscore`][49]              | Enabled                                                                     |
| [`scss/load-partial-extension`][50]                          | `"never"`                                                                   |
| [`scss/media-feature-value-dollar-variable`][51]             | `"always", {"ignore":["keywords"]}`                                         |
| [`scss/no-duplicate-mixins`][52]                             | Enabled                                                                     |
| [`scss/no-global-function-names`][53]                        | Enabled                                                                     |
| [`scss/selector-class-pattern`][54]                          | `{}, {"resolveNestedSelectors":true}`                                       |
| [`scss/selector-no-redundant-nesting-selector`][55]          | Enabled                                                                     |
| [`scss/selector-no-union-class-name`][56]                    | Enabled                                                                     |
| [`selector-anb-no-unmatchable`][57]                          | Enabled                                                                     |
| [`selector-disallowed-list`][58]                             | `["/\\[\\s*data-[^=\\]]*\\]/"]`                                             |
| [`selector-max-combinators`][59]                             | `3`                                                                         |
| [`selector-max-id`][60]                                      | `0`                                                                         |
| [`selector-max-specificity`][61]                             | `"0,3,3"`                                                                   |
| [`selector-no-deprecated`][62]                               | Enabled                                                                     |
| [`selector-no-qualifying-type`][63]                          | `{"ignore":["attribute","class"]}`                                          |
| [`selector-pseudo-class-no-unknown`][64]                     | Enabled                                                                     |
| [`selector-pseudo-element-no-unknown`][65]                   | Enabled                                                                     |
| [`selector-type-no-unknown`][66]                             | Enabled                                                                     |
| [`string-no-newline`][67]                                    | Enabled                                                                     |
| [`syntax-string-no-invalid`][68]                             | Enabled                                                                     |
| [`unit-no-unknown`][69]                                      | Enabled                                                                     |
| [`value-no-invalid`][70]                                     | Enabled                                                                     |
| [`value-no-vendor-prefix`][71]                               | Enabled                                                                     |

[config]: https://github.com/wagtail/stylelint-config-wagtail/blob/main/index.js
[0]: https://stylelint.io/user-guide/rules/list/at-rule-no-deprecated/
[1]: https://stylelint.io/user-guide/rules/list/block-no-empty/
[2]: https://stylelint.io/user-guide/rules/list/color-hex-length/
[3]: https://stylelint.io/user-guide/rules/list/color-named/
[4]: https://stylelint.io/user-guide/rules/list/color-no-invalid-hex/
[5]: https://stylelint.io/user-guide/rules/list/comment-no-empty/
[6]: https://stylelint.io/user-guide/rules/list/custom-property-no-missing-var-function/
[7]: https://stylelint.io/user-guide/rules/list/declaration-block-no-duplicate-custom-properties/
[8]: https://stylelint.io/user-guide/rules/list/declaration-block-no-duplicate-properties/
[9]: https://stylelint.io/user-guide/rules/list/declaration-block-no-redundant-longhand-properties/
[10]: https://stylelint.io/user-guide/rules/list/declaration-block-no-shorthand-property-overrides/
[11]: https://stylelint.io/user-guide/rules/list/declaration-no-important/
[12]: https://stylelint.io/user-guide/rules/list/declaration-property-value-allowed-list/
[13]: https://stylelint.io/user-guide/rules/list/declaration-property-value-disallowed-list/
[14]: https://stylelint.io/user-guide/rules/list/declaration-property-value-keyword-no-deprecated/
[15]: https://stylelint.io/user-guide/rules/list/font-family-no-duplicate-names/
[16]: https://stylelint.io/user-guide/rules/list/font-family-no-missing-generic-family-keyword/
[17]: https://stylelint.io/user-guide/rules/list/function-calc-no-unspaced-operator/
[18]: https://stylelint.io/user-guide/rules/list/function-linear-gradient-no-nonstandard-direction/
[19]: https://stylelint.io/user-guide/rules/list/function-url-quotes/
[20]: https://stylelint.io/user-guide/rules/list/keyframe-block-no-duplicate-selectors/
[21]: https://stylelint.io/user-guide/rules/list/keyframe-declaration-no-important/
[22]: https://stylelint.io/user-guide/rules/list/length-zero-no-unit/
[23]: https://stylelint.io/user-guide/rules/list/max-nesting-depth/
[24]: https://stylelint.io/user-guide/rules/list/media-feature-name-no-unknown/
[25]: https://stylelint.io/user-guide/rules/list/media-type-no-deprecated/
[26]: https://stylelint.io/user-guide/rules/list/named-grid-areas-no-invalid/
[27]: https://stylelint.io/user-guide/rules/list/nesting-selector-no-missing-scoping-root/
[28]: https://stylelint.io/user-guide/rules/list/no-duplicate-at-import-rules/
[29]: https://stylelint.io/user-guide/rules/list/no-empty-source/
[30]: https://stylelint.io/user-guide/rules/list/no-invalid-double-slash-comments/
[31]: https://stylelint.io/user-guide/rules/list/no-invalid-position-at-import-rule/
[32]: https://stylelint.io/user-guide/rules/list/no-invalid-position-declaration/
[33]: https://stylelint.io/user-guide/rules/list/no-irregular-whitespace/
[34]: https://github.com/hudochenkov/stylelint-order/blob/master/rules/order/README.md
[35]: https://stylelint.io/user-guide/rules/list/property-disallowed-list/
[36]: https://stylelint.io/user-guide/rules/list/property-no-deprecated/
[37]: https://stylelint.io/user-guide/rules/list/property-no-unknown/
[38]: https://stylelint.io/user-guide/rules/list/property-no-vendor-prefix/
[39]: https://stylelint.io/user-guide/rules/list/rule-empty-line-before/
[40]: https://github.com/AndyOGo/stylelint-declaration-strict-value
[41]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/at-extend-no-missing-placeholder/README.md
[42]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/at-if-no-null/README.md
[43]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/at-rule-no-unknown/README.md
[44]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/comment-no-empty/README.md
[45]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/declaration-nested-properties-no-divided-groups/README.md
[46]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/dollar-variable-no-missing-interpolation/README.md
[47]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/function-quote-no-quoted-strings-inside/README.md
[48]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/function-unquote-no-unquoted-strings-inside/README.md
[49]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/load-no-partial-leading-underscore/README.md
[50]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/load-partial-extension/README.md
[51]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/media-feature-value-dollar-variable/README.md
[52]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/no-duplicate-mixins/README.md
[53]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/no-global-function-names/README.md
[54]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/selector-class-pattern/README.md
[55]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/selector-no-redundant-nesting-selector/README.md
[56]: https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/selector-no-union-class-name/README.md
[57]: https://stylelint.io/user-guide/rules/list/selector-anb-no-unmatchable/
[58]: https://stylelint.io/user-guide/rules/list/selector-disallowed-list/
[59]: https://stylelint.io/user-guide/rules/list/selector-max-combinators/
[60]: https://stylelint.io/user-guide/rules/list/selector-max-id/
[61]: https://stylelint.io/user-guide/rules/list/selector-max-specificity/
[62]: https://stylelint.io/user-guide/rules/list/selector-no-deprecated/
[63]: https://stylelint.io/user-guide/rules/list/selector-no-qualifying-type/
[64]: https://stylelint.io/user-guide/rules/list/selector-pseudo-class-no-unknown/
[65]: https://stylelint.io/user-guide/rules/list/selector-pseudo-element-no-unknown/
[66]: https://stylelint.io/user-guide/rules/list/selector-type-no-unknown/
[67]: https://stylelint.io/user-guide/rules/list/string-no-newline/
[68]: https://stylelint.io/user-guide/rules/list/syntax-string-no-invalid/
[69]: https://stylelint.io/user-guide/rules/list/unit-no-unknown/
[70]: https://stylelint.io/user-guide/rules/list/value-no-invalid/
[71]: https://stylelint.io/user-guide/rules/list/value-no-vendor-prefix/
