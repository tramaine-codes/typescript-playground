export default {
  '*.{cjs,js,json,jsx,mjs,ts,tsx,md}':
    'biome check --write --no-errors-on-unmatched --files-ignore-unknown=true',
};
