import System from 'system';

import {isBlishHudWindow} from '../windowMatch.js';

const cases = [
    ['Blish HUD', true],
    ['Guild Wars 2', false],
    ['Blish HUD — Mozilla Firefox', false],
    ['Blish HUD docs - Chromium', false],
    ['', false],
    [null, false],
];

let failures = 0;
for (const [title, expected] of cases) {
    const actual = isBlishHudWindow(title);
    if (actual !== expected) {
        failures++;
        printerr(`FAIL isBlishHudWindow(${JSON.stringify(title)}): expected ${expected}, got ${actual}`);
    }
}

print(`${cases.length - failures}/${cases.length} passed`);
if (failures > 0)
    System.exit(1);
