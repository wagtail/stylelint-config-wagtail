# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.0.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v3.0.0) - 2026-12-21

### Features

- Upgrade to Stylelint 18, `stylelint-config-recommended-scss` 18, `stylelint-declaration-strict-value` 1.13 and `stylelint-order` 8.1.3.

### BREAKING CHANGES

This config now requires Stylelint 18 and Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`. See the [Stylelint 18 migration guide](https://stylelint.io/migration-guide/to-18/) for CLI changes.

Stylelint removed `declaration-block-single-line-max-declarations`. Use Prettier to put declarations on separate lines. Remove any disable comments for the deleted rule.

Design token checks now cover the `font` shorthand and colours in shorthands such as `background`, `border` and `outline`. Replace flagged literals with design tokens, for example `border: 1px solid var(--color-border)`.

#### New rules configuration

| Rule                                                                                      | Purpose                                             | Set to                            | Was set to |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------- | ---------- |
| `declaration-block-single-line-max-declarations`                                          | Limit declarations in a single-line block           | Removed                           | `1`        |
| [`selector-no-deprecated`](https://stylelint.io/user-guide/rules/selector-no-deprecated/) | Disallow deprecated selectors                       | `true`                            | Unset      |
| [`value-no-invalid`](https://stylelint.io/user-guide/rules/value-no-invalid/)             | Disallow invalid CSS values such as `calc(1px + 2)` | `true` for CSS, disabled for SCSS | New rule   |

The recommended SCSS config explicitly disables `at-charset-rule-no-invalid`, `selector-no-invalid` and `selector-no-unmatchable`.

#### New unused rules

- [`at-charset-rule-no-invalid`](https://stylelint.io/user-guide/rules/at-charset-rule-no-invalid/)
- [`declaration-property-custom-property-allowed-list`](https://stylelint.io/user-guide/rules/declaration-property-custom-property-allowed-list/)
- [`order/custom-properties-alphabetical-order`](https://github.com/hudochenkov/stylelint-order/blob/master/rules/custom-properties-alphabetical-order/README.md)
- [`value-type-custom-property-required-list`](https://stylelint.io/user-guide/rules/value-type-custom-property-required-list/) (experimental)

## [2.0.1](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/2.0.1) - 2026-10-05

### Changed

- Refine the `order/order` rule to order custom properties and block-less at-rules (such as `@include`) before declarations, while allowing at-rules with blocks (such as `@media`) anywhere in a rule. This is less strict than the previous configuration, which required `@include` to come first.
- Configure `scss/at-rule-no-unknown` to ignore the at-rules used by Tailwind CSS and its integrations (`tailwind`, `apply`, `variants`, `responsive`, `screen`, `layer`). See [#41](https://github.com/wagtail/stylelint-config-wagtail/issues/41).
- Ignore `margin` and `padding` shorthands in `declaration-block-no-redundant-longhand-properties`, so spacing longhands can be written side by side on one line. Other shorthands are still enforced. See [#42](https://github.com/wagtail/stylelint-config-wagtail/issues/42).
- Disallow the deprecated `word-wrap` property and the `word-break: break-word` value, in favour of `overflow-wrap` (and `overflow-wrap: anywhere`). See [#44](https://github.com/wagtail/stylelint-config-wagtail/issues/44).
- Allow `data-` attributes in selectors when they have a value (for example `[data-state="open"]`), while still disallowing bare `data-` attributes. This replaces the previous blanket disallowing of all `data-` attributes. See [#47](https://github.com/wagtail/stylelint-config-wagtail/issues/47).

## [2.0.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/2.0.0) - 2026-04-23

### Changed

- Upgrade to Stylelint 17, and latest version of other config/plugin packages.

#### New rules configuration

| Rule                                                                                                                                     | Purpose                                                                                        | Set to                                                                                                                        | Was set to                                |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [`scss/selector-class-pattern`](https://github.com/stylelint-scss/stylelint-scss/blob/master/src/rules/selector-class-pattern/README.md) | Replaces `selector-class-pattern`. Require or disallow a specific pattern for class selectors. | `/^[a-z]+[0-9]{0,2}(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/` with `resolveNestedSelectors: true` | `selector-class-pattern` with same config |

### BREAKING CHANGES

The configuration now mandates stylelint v17. See Stylelint's official [Migrating to 17.0.0](https://stylelint.io/migration-guide/to-17) documentation for more details.

#### Migration notes

- `selector-class-pattern` has been replaced with `scss/selector-class-pattern` because Stylelint 17 removed the `resolveNestedSelectors` option from the core rule. The SCSS plugin provides an equivalent rule with this option.
- Several rules now behave differently with CSS nesting due to Stylelint 17's changes to standard CSS nesting support:
  - `selector-max-*` rules no longer desugar nesting
  - `no-duplicate-selectors` and `selector-no-qualifying-type` now resolve selectors according to standard CSS nesting

## [1.0.1](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/1.0.1) - 2026-03-09

### Changed

- Prevent false positive with 'color' value checks applying to `color-scheme` property.

## [1.0.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/1.0.0) - 2025-12-08

### Changed

- Upgrade to Stylelint 16, and latest version of other config/plugin packages ([#45](https://github.com/wagtail/stylelint-config-wagtail/pull/45)).

## [0.8.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.8.0) - 2023-11-14

### Changed

- Upgrade to Stylelint 15.11, and latest version of `stylelint-config-recommended-scss` ([#38](https://github.com/wagtail/stylelint-config-wagtail/pull/38)).

## [0.7.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.7.0) - 2023-07-20

### Added

- Enforce [keyframe-block-no-duplicate-selectors](https://stylelint.io/user-guide/rules/keyframe-block-no-duplicate-selectors/) ([#34](https://github.com/wagtail/stylelint-config-wagtail/pull/34)).
- Enforce [selector-anb-no-unmatchable](https://stylelint.io/user-guide/rules/selector-anb-no-unmatchable/) ([#34](https://github.com/wagtail/stylelint-config-wagtail/pull/34)).
- Disallow `forced-color-adjust` ([#32](https://github.com/wagtail/stylelint-config-wagtail/issues/32), [#35](https://github.com/wagtail/stylelint-config-wagtail/pull/35)).

### Changed

- Upgrade to Stylelint 15, and latest versions of `stylelint-config-prettier-scss`, `stylelint-config-recommended-scss`, `stylelint-declaration-strict-value`, `stylelint-order` ([#34](https://github.com/wagtail/stylelint-config-wagtail/pull/34)).

## [0.6.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.6.0) - 2022-10-21

### Added

- Enforce mixin usage `@include ...` being used at the top of any declaration blocks. ([#17](https://github.com/wagtail/stylelint-config-wagtail/pull/17), [#14](https://github.com/wagtail/stylelint-config-wagtail/issues/14)).
- Enforce `scss/selector-no-union-class-name` rule ([#23](https://github.com/wagtail/stylelint-config-wagtail/pull/23), [#20](https://github.com/wagtail/stylelint-config-wagtail/issues/20)).
- Enforce basic BEM usage with `selector-class-pattern` ([#26](https://github.com/wagtail/stylelint-config-wagtail/pull/26), [#19](https://github.com/wagtail/stylelint-config-wagtail/issues/19)).
- Enforce `selector-max-combinators` and `selector-max-specificity` ([#24](https://github.com/wagtail/stylelint-config-wagtail/pull/24), [#21](https://github.com/wagtail/stylelint-config-wagtail/issues/21)).
- Block data- attributes selectors with `selector-attribute-name-disallowed-list` ([#30](https://github.com/wagtail/stylelint-config-wagtail/pull/30), [#28](https://github.com/wagtail/stylelint-config-wagtail/issues/28)).

### Changed

- Upgrade to latest `stylelint-config-recommended-scss` ([#22](https://github.com/wagtail/stylelint-config-wagtail/pull/22)).
- Allow system colors and `unset` in `declaration-strict-value` ([#29](https://github.com/wagtail/stylelint-config-wagtail/pull/29), [wagtail#8824](https://github.com/wagtail/wagtail/pull/8824)).

## [0.5.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.5.0) - 2022-03-15

### Added

- Add linting rule to block `text-transform`, see [wagtail#7624](https://github.com/wagtail/wagtail/issues/7624) for the reasoning behind this change ([#16](https://github.com/wagtail/stylelint-config-wagtail/pull/16)).

## [0.4.1](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.4.1) - 2022-02-28

### Fixed

- Allow `clear: none`, `float: none`, and `float: unset` rather than only logical values.

## [0.4.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.4.0) - 2022-02-27

### Added

- Start enforcing [logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties) so that projects can better RTL ([#10](https://github.com/wagtail/stylelint-config-wagtail/pull/10)).
- Add up [declaration-strict-value](https://github.com/AndyOGo/stylelint-declaration-strict-value) rule to enforce usage of variables ([#9](https://github.com/wagtail/stylelint-config-wagtail/pull/9)).

### Changed

- Update internal package nanoid version.

## [0.3.2](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.3.2) - 2021-12-23

### Changed

- Tweak SCSS import rules for Wagtail codebase compatibility

## [0.3.1](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.3.1) - 2021-12-23

### Changed

- Switch from `stylelint-scss` to `stylelint-config-recommended-scss`, which bundles the plugin and additionally comes with `postcss-scss`.

## [0.3.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.3.0) - 2021-12-22

### Changed

- Update `stylelint` to require a minimum of v14.1.0 (PostCSS v8).
- Update `stylelint-scss` dependency to latest version (4.0.1).
- Replace stylistic rules with [`stylelint-config-prettier-scss`](https://github.com/prettier/stylelint-config-prettier-scss), for compatibility with Prettier.
- Fix rule name, to replace with [`declaration-property-value-disallowed-list`](https://github.com/stylelint/stylelint/blob/13.7.0/lib/rules/declaration-property-value-blacklist/README.md).

## [0.2.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.2.0) - 2021-06-27

### Changed

- Update `stylelint-scss` dependency to latest version.
- Update stylelint to require a minimum of v13.5.0.
- Switch scss/media-feature-value-dollar-variable to ignore keyword values

## [0.1.1](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.1.1) - 2020-06-03

### Changed

- Readme updated, stylelint-scss is not needed as a dependency on projects that extend this config.
- Loosen `stylelint-scss` requirement to have no upper bound, as stylelint-scss supports all major versions of stylelint from v8.0.0 to v13.0.0.
- Whitelist only the needed files for published package’s content.

## [0.1.0](https://github.com/wagtail/stylelint-config-wagtail/releases/tag/v0.1.0) - 2019-05-09

- Initial release
