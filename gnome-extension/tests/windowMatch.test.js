import System from 'system';

import {isBlishHudWindow, isGw2Window} from '../windowMatch.js';

const cases = [
    [isBlishHudWindow, 'Blish HUD', true],
    [isBlishHudWindow, 'Guild Wars 2', false],
    [isBlishHudWindow, 'Blish HUD — Mozilla Firefox', false],
    [isBlishHudWindow, 'Blish HUD docs - Chromium', false],
    [isBlishHudWindow, '', false],
    [isBlishHudWindow, null, false],
    [isGw2Window, 'Guild Wars 2', true],
    [isGw2Window, 'Blish HUD', false],
    [isGw2Window, 'Guild Wars 2 Wiki — Mozilla Firefox', false],
    [isGw2Window, null, false],
];

let failures = 0;
for (const [matcher, title, expected] of cases) {
    const actual = matcher(title);
    if (actual !== expected) {
        failures++;
        printerr(`FAIL ${matcher.name}(${JSON.stringify(title)}): expected ${expected}, got ${actual}`);
    }
}

print(`${cases.length - failures}/${cases.length} passed`);
if (failures > 0)
    System.exit(1);
