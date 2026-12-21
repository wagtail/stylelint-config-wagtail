import { createRequire } from 'module';

import stylelint from 'stylelint';
import { describe, it, expect } from 'vite-plus/test';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

describe('semver - should those tests break, consider releasing a new major version of the package', () => {
  it('dependencies', () => {
    expect(pkg.dependencies).toMatchInlineSnapshot(`
          {
            "stylelint-config-prettier-scss": "^1.0.0",
            "stylelint-config-recommended-scss": "^18.0.0",
            "stylelint-declaration-strict-value": "^1.13.0",
            "stylelint-order": "^8.1.3",
          }
        `);
  });

  it('peerDependencies', () => {
    expect(pkg.peerDependencies).toMatchInlineSnapshot(`
          {
            "stylelint": "^18.0.0",
          }
        `);
  });

  it('config contents', async () => {
    const config = await stylelint.resolveConfig('.', {
      configFile: 'index.js',
    });
    expect(config.rules).toMatchSnapshot();
  });
});
