// Minimal "build": copies src/ into dist/ and writes build metadata.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'src'), path.join(dist, 'src'), { recursive: true });
fs.copyFileSync(path.join(root, 'package.json'), path.join(dist, 'package.json'));
fs.copyFileSync(path.join(root, 'package-lock.json'), path.join(dist, 'package-lock.json'));
fs.writeFileSync(
  path.join(dist, 'build-info.json'),
  JSON.stringify(
    {
      commit: process.env.GITHUB_SHA || 'local',
      runId: process.env.GITHUB_RUN_ID || 'local',
      builtAt: new Date().toISOString(),
    },
    null,
    2
  )
);
console.log('Built to', dist);
