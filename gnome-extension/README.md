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

## Blish HUD crashes on start under Proton

Blish HUD 1.3.0 crashes on start under Wine/Proton while GW2 is running (NAudio hits unimplemented audio session calls in Wine, [WineHQ 58889](https://bugs.winehq.org/show_bug.cgi?id=58889)). Disable Wine's audio drivers for the Blish process only; GW2 keeps its sound, Blish loses its UI sounds:

```bash
WINEDLLOVERRIDES="winepulse.drv,winealsa.drv=d" \
STEAM_COMPAT_DATA_PATH=/path/to/steamapps/compatdata/1284210 \
STEAM_COMPAT_CLIENT_INSTALL_PATH=$HOME/.local/share/Steam \
"/path/to/steamapps/common/Proton 11.0/proton" run "/path/to/Blish HUD.exe"
```

## Test

```bash
gjs -m tests/windowMatch.test.js
```

## License

Apache-2.0, same as the original repo. See [LICENSE](../LICENSE).
