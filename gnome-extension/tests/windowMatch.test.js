import System from 'system';

import {isBlishHudWindow} from '../windowMatch.js';

const cases = [
    ['blish hud.exe', true],
    ['Blish HUD.exe', true],
    ['gw2-64.exe', false],
    ['firefox', false],
    ['', false],
    [null, false],
];

let failures = 0;
for (const [wmClass, expected] of cases) {
    const actual = isBlishHudWindow(wmClass);
    if (actual !== expected) {
        failures++;
        printerr(`FAIL isBlishHudWindow(${JSON.stringify(wmClass)}): expected ${expected}, got ${actual}`);
    }
}

print(`${cases.length - failures}/${cases.length} passed`);
if (failures > 0)
    System.exit(1);
