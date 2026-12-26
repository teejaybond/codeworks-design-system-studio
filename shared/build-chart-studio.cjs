const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'chart-engine.mjs'), 'utf8')
  .replace(/export const /g, 'const ').replace(/export function /g, 'function ');
fs.writeFileSync(path.join(__dirname, 'chart-engine-studio.js'),
  '(function(global) {\n' + source + '\nglobal.DSCharts = { chartMarkup, chartColors, chartTypes, chartColor };\n})(globalThis);\n');
