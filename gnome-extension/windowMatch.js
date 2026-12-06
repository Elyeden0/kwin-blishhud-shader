// Wine sets WM_CLASS to the lowercased exe name ("blish hud.exe"). Matching on it
// instead of the title avoids catching e.g. a browser tab about Blish HUD.
export function isBlishHudWindow(wmClass) {
    return wmClass?.toLowerCase().includes('blish') ?? false;
}
