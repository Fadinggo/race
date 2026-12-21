'use strict';
const { spawnSync } = require('node:child_process');
const files = require('node:fs').readdirSync(__dirname).filter(name => name.endsWith('.test.js')).sort();
const env = { ...process.env };
delete env.NODE_TEST_CONTEXT;
const result = spawnSync(process.execPath, ['--test', ...files.map(file => require('node:path').join(__dirname, file))], { stdio: 'inherit', env });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
