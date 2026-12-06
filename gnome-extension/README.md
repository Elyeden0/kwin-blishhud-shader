# Blish HUD Shader for GNOME

GNOME Shell (51) port of the KWin effect: makes the black background of the Blish HUD window transparent and keeps it above other windows.

## Install

```bash
gnome-extensions pack --force --extra-source=blackKeyEffect.js --extra-source=windowMatch.js
gnome-extensions install --force blishhud-shader@elyeden0.github.io.shell-extension.zip
```

On Wayland, log out and back in, then:

```bash
gnome-extensions enable blishhud-shader@elyeden0.github.io
```

Run Guild Wars 2 in windowed mode, not fullscreen.

## Test

```bash
gjs -m tests/windowMatch.test.js
```
