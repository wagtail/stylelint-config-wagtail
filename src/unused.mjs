// Inventory of rules omitted from the published config. The rule coverage check
// (`pnpm run test:rules`) reads this file alongside the rules from index.js and
// its dependencies to find unclassified, deprecated, or removed rules.
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const config = require('../index.js');

// Checks that would advance the README's quality standards. Each is a candidate
// for a change to index.js once its scope and impact have been tested.
const considerEnabling = [
  // Catch CSS that browsers ignore. Use a CSS-only override because the
  // recommended SCSS config disables these checks to allow Sass syntax.
  'at-charset-rule-no-invalid',
  'declaration-property-value-no-unknown',
  'media-feature-name-value-no-unknown',
  'media-query-no-invalid',
  'selector-no-invalid',
  'selector-no-unmatchable',

  // Catch Sass mistakes and redundant code. Check modern Sass projects for
  // false positives such as deliberate aliases for the same module.
  'scss/at-mixin-no-risky-nesting-selector',
  'scss/at-root-no-redundant',
  'scss/dimension-no-non-numeric-values',
  'scss/function-calculation-no-interpolation',
  'scss/function-color-channel',
  'scss/no-duplicate-load-rules',
  'scss/no-unused-private-members',

  // Trial value validation with Sass variables and functions. Use the SCSS
  // property-name rule as a replacement for the core rule in SCSS, so it can
  // check nested property groups such as font: { size: ... }.
  'scss/declaration-property-value-no-unknown',
  'scss/property-no-unknown',

  // Prefer flow-relative layout. Check exceptions and overlap with the existing
  // property and value lists, including their restrictions for clear and float.
  'property-layout-mappings',
  'value-keyword-layout-mappings',

  // Complement the existing property and value checks in projects that use
  // Autoprefixer to generate these prefixes.
  'at-rule-no-vendor-prefix',
  'media-feature-name-no-vendor-prefix',
  'selector-no-vendor-prefix',
];

// Checks that need project context to distinguish typos from valid references.
// Keyframes, custom media, and tokens can live in other files or packages.
// Sass can also provide unqualified functions through imports or @use ... as *.
const requiresProjectContext = [
  'no-unknown-animations',
  'no-unknown-custom-media',
  'no-unknown-custom-properties',
  'scss/function-no-unknown',
];

// Policies that depend on a project's permitted syntax, naming, or design
// choices. The shared config sets its own limits where they serve the README's
// standards, such as selector specificity and which properties use tokens.
const tooOpinionated = [
  // Project vocabularies, design systems, and asset URL policies.
  'at-rule-allowed-list',
  'at-rule-disallowed-list',
  'at-rule-property-required-list',
  'comment-pattern',
  'comment-word-disallowed-list',
  'container-name-pattern',
  'custom-media-pattern',
  'custom-property-pattern',
  'declaration-property-custom-property-allowed-list',
  'declaration-property-max-values',
  'declaration-property-unit-allowed-list',
  'declaration-property-unit-disallowed-list',
  'function-allowed-list',
  'function-disallowed-list',
  'function-url-no-scheme-relative',
  'function-url-scheme-allowed-list',
  'function-url-scheme-disallowed-list',
  'keyframes-name-pattern',
  'layer-name-pattern',
  'media-feature-name-allowed-list',
  'media-feature-name-disallowed-list',
  'media-feature-name-unit-allowed-list',
  'media-feature-name-value-allowed-list',
  'number-max-precision',
  'property-allowed-list',
  'rule-selector-property-disallowed-list',
  'time-min-milliseconds',
  'unit-allowed-list',
  'unit-disallowed-list',
  // Logical viewport units also change the axis in vertical writing modes.
  'unit-layout-mappings',

  // Extra declaration ordering can affect the cascade and how authors group
  // related properties. order/order already sets the order of node types.
  'order/custom-properties-alphabetical-order',
  'order/properties-alphabetical-order',
  'order/properties-order',

  // Extra selector limits and nesting conventions beyond the existing BEM,
  // specificity, combinator, and nesting-depth checks.
  'rule-nesting-at-rule-required-list',
  'selector-attribute-operator-allowed-list',
  'selector-attribute-operator-disallowed-list',
  'selector-combinator-allowed-list',
  'selector-combinator-disallowed-list',
  'selector-max-attribute',
  'selector-max-class',
  'selector-max-compound-selectors',
  'selector-max-pseudo-class',
  'selector-max-type',
  'selector-max-universal',
  'selector-nested-pattern',
  // Rewriting :not() can change specificity and browser support.
  'selector-not-notation',
  'selector-pseudo-class-allowed-list',
  'selector-pseudo-class-disallowed-list',
  'selector-pseudo-element-allowed-list',
  'selector-pseudo-element-disallowed-list',
  // A bare & block in native nesting can affect specificity for selector lists.
  'block-no-redundant-nested-style-rules',

  // Sass conventions that depend on a project's module, variable, and naming
  // practices. Quoting map keys can change their types, and rewriting import
  // notation can change whether Sass or the browser loads the stylesheet.
  'import-notation',
  'scss/at-each-key-value-single-line',
  'scss/at-function-named-arguments',
  'scss/at-function-pattern',
  'scss/at-mixin-named-arguments',
  'scss/at-mixin-pattern',
  'scss/at-use-no-redundant-alias',
  'scss/at-use-no-unnamespaced',
  'scss/block-no-redundant-nesting',
  'scss/comment-no-loud',
  'scss/declaration-nested-properties',
  'scss/dollar-variable-default',
  'scss/dollar-variable-no-namespaced-assignment',
  'scss/dollar-variable-pattern',
  'scss/function-disallowed-list',
  'scss/map-keys-quotes',
  'scss/no-dollar-variables',
  'scss/no-duplicate-dollar-variables',
  'scss/partial-no-import',
  'scss/percent-placeholder-pattern',
  'scss/selector-nest-combinators',
];

// The shared config already has a rule for the intended policy. The options and
// coverage can differ, so each entry names the rule that takes precedence.
const overridenByOtherRule = [
  // declaration-strict-value enforces tokens where needed and allows hex in
  // places such as token definitions. It also supports Sass variables.
  'color-no-hex',
  'value-type-custom-property-required-list',
  // scss/load-partial-extension already checks for explicit .scss extensions.
  // The older lists would add a policy for other extensions such as .sass.
  'scss/at-import-partial-extension-allowed-list',
  'scss/at-import-partial-extension-disallowed-list',
  // order/order places variables before block-less at-rules and declarations.
  'scss/dollar-variable-first-in-block',
  // scss/no-global-function-names handles legacy global Sass color functions.
  'scss/function-color-relative',
  // selector-disallowed-list permits data attributes with values. The older
  // attribute-name rule matched only the name.
  'selector-attribute-name-disallowed-list',
  // scss/selector-no-redundant-nesting-selector checks unnecessary ampersands.
  'relative-selector-nesting-notation',
  // scss/selector-class-pattern also handles SCSS names built with nesting.
  'selector-class-pattern',
  // selector-max-id disallows ID selectors entirely.
  'selector-id-pattern',
];

// Whitespace, quoting, casing, and equivalent source notation. Leave these
// choices to the formatter or the project where the formatter leaves them open.
const formatting = [
  'alpha-value-notation',
  'color-function-alias-notation',
  'color-function-notation',
  'color-hex-alpha',
  'comment-empty-line-before',
  'comment-whitespace-inside',
  'custom-property-empty-line-before',
  'declaration-empty-line-before',
  'display-notation',
  'font-family-name-quotes',
  'font-weight-notation',
  'function-name-case',
  'hue-degree-notation',
  'keyframe-selector-notation',
  'lightness-notation',
  'media-feature-range-notation',
  'scss/at-mixin-argumentless-call-parentheses',
  'scss/at-rule-conditional-no-parentheses',
  'scss/dollar-variable-colon-newline-after',
  'scss/dollar-variable-empty-line-after',
  'scss/dollar-variable-empty-line-before',
  'scss/double-slash-comment-empty-line-before',
  'scss/double-slash-comment-inline',
  'scss/double-slash-comment-whitespace-inside',
  'selector-attribute-quotes',
  'selector-pseudo-element-colon-notation',
  'selector-type-case',
  'shorthand-property-no-redundant-values',
  'value-keyword-case',
];

// Temporary upgrade queues. Add a version key such as upgrade19 with a map
// from rule names to documentation URLs, then empty the queue after review.
const toReviewUpgrades = {};

const toReview = Object.values(toReviewUpgrades).flatMap((obj) =>
  Object.keys(obj),
);

// Register disabled rules so the coverage check can find them by name.
// Explicit settings from index.js take precedence in the exported test config.
const unusedRules = Object.fromEntries(
  [
    ...considerEnabling,
    ...requiresProjectContext,
    ...tooOpinionated,
    ...overridenByOtherRule,
    ...formatting,
    ...toReview,
  ].map((rule) => [rule, null]),
);

export default {
  ...config,
  rules: { ...unusedRules, ...config.rules },
};
