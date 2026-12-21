// Inspired by Donov4n's stylelint-find-new-rules.
// https://github.com/Donov4n/stylelint-find-new-rules
import stylelint from 'stylelint';

const configFile = 'src/unused.mjs';
const config = await stylelint.resolveConfig(configFile, { configFile });

if (!config?.rules) {
  throw new Error(`Could not resolve rules from ${configFile}`);
}

// Stylelint resolves and loads plugins from the entire config chain.
const availableRules = { ...stylelint.rules, ...config._pluginFunctions };
const configuredRules = new Set(Object.keys(config.rules));
const unused = [];
const deprecated = [];
const invalid = [...configuredRules].filter(
  (name) => !Object.hasOwn(availableRules, name),
);

for (const [name, implementation] of Object.entries(availableRules)) {
  const rule = await implementation;

  if (configuredRules.has(name)) {
    if (rule.meta?.deprecated) deprecated.push(name);
  } else if (!rule.meta?.deprecated) {
    unused.push(name);
  }
}

for (const [heading, rules] of Object.entries({
  'Available rules that are not configured': unused,
  'Configured rules that are deprecated': deprecated,
  'Configured rules that are no longer available': invalid,
})) {
  if (!rules.length) continue;

  console.error(
    `${heading}:\n${rules
      .sort()
      .map((name) => `  - ${name}`)
      .join('\n')}\n`,
  );
  process.exitCode = 1;
}

if (!process.exitCode) console.log('All rules are up-to-date!');
