import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const npm = process.env.npm_execpath;
if (!npm) throw new Error('Run npm run release:pack from the design-system directory.');
const destination = resolve('releases');
mkdirSync(destination, { recursive: true });
const [packed] = JSON.parse(execFileSync(process.execPath,
  [npm, 'pack', '--json', '--cache', resolve('.npm-cache'), '--pack-destination', destination], { encoding: 'utf8' }));
const archive = join(destination, packed.filename);
const sha256 = createHash('sha256').update(readFileSync(archive)).digest('hex');
writeFileSync(join(destination, packed.filename + '.sha256'), sha256 + '  ' + packed.filename + '\n');
console.log('Created '+archive);
